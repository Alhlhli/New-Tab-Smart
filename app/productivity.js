    // --- 5. TO-DO TASKS (مطوّرة: أولويات، فلاتر، تكرار يومي، مواعيد، مهام فرعية، ملاحظات، تعديل، ترتيب، وتثبيت على اللوحة) ---
    const TASKS_DATA_KEY = 'tv_tasks_data';
    const TASKS_RESET_KEY = 'tv_tasks_last_reset';
    const TASKS_PINNED_KEY = 'tv_tasks_pinned';
    const TASK_PRIORITIES = ['high', 'medium', 'normal'];

    const defaultTasks = [
      { id: 1, text: 'قراءة ورد القرآن اليومي وتدبر آياته', done: false, priority: 'high', daily: true, dueDate: '', dueTime: '', note: '', subtasks: [] },
      { id: 2, text: 'أذكار الصباح والمساء والاستغفار', done: true, priority: 'medium', daily: true, dueDate: '', dueTime: '', note: '', subtasks: [] },
      { id: 3, text: 'صلاة الوتر وركعتي الضحى', done: false, priority: 'normal', daily: true, dueDate: '', dueTime: '', note: '', subtasks: [] }
    ];
    let myTasks = defaultTasks;
    let activeTaskFilter = 'all';
    let editingTaskId = null;
    const expandedSubtaskIds = new Set();
    let draggedTaskId = null;

    function decodeTasks(raw) {
      try {
        const tasks = JSON.parse(raw);
        if (Array.isArray(tasks)) return tasks.map(NewTabMigrations.normalizeLegacyTask).filter(Boolean);
      } catch (error) {
        if (raw != null) console.warn('[New Tab Smart] Could not read saved tasks:', error);
      }
      return defaultTasks;
    }

    function checkDailyTasksReset() {
      if (store.get(TASKS_RESET_KEY) === localDateKey()) return;
      return updateTasks((tasks, saved, updates) => {
        const today = localDateKey();
        const lastReset = saved[TASKS_RESET_KEY];
        if (lastReset === today) return tasks;
        updates[TASKS_RESET_KEY] = today;
        if (lastReset == null || !tasks.some((t) => t.daily && (t.done || t.subtasks.some((st) => st.done)))) {
          return tasks;
        }
        return tasks.map((task) => task.daily ? {
          ...task,
          done: false,
          subtasks: task.subtasks.map((subtask) => ({ ...subtask, done: false }))
        } : task);
      });
    }

    function isTaskOverdue(task) {
      if (task.done || (!task.dueDate && !task.dueTime)) return false;
      const now = new Date();
      const todayStr = localDateKey(now);
      const targetDate = task.dueDate || todayStr;
      if (targetDate < todayStr) return true;
      if (targetDate > todayStr) return false;
      if (!task.dueTime) return false;
      const [hh, mm] = task.dueTime.split(':').map(Number);
      if (!Number.isFinite(hh) || !Number.isFinite(mm)) return false;
      const dueMinutes = hh * 60 + mm;
      const nowMinutes = now.getHours() * 60 + now.getMinutes();
      return nowMinutes > dueMinutes;
    }

    function formatTaskDue(task) {
      if (!task.dueDate && !task.dueTime) return '';
      const todayStr = localDateKey();
      const parts = [];
      if (task.dueDate) {
        if (task.dueDate === todayStr) {
          parts.push('اليوم');
        } else {
          const [y, m, d] = task.dueDate.split('-').map(Number);
          if (y && m && d) parts.push(`${d}/${m}`);
          else parts.push(task.dueDate);
        }
      }
      if (task.dueTime) {
        const [hh, mm] = task.dueTime.split(':').map(Number);
        if (Number.isFinite(hh) && Number.isFinite(mm)) {
          const suffix = hh >= 12 ? 'م' : 'ص';
          const h12 = hh % 12 || 12;
          parts.push(`${h12}:${pad2(mm)} ${suffix}`);
        } else {
          parts.push(task.dueTime);
        }
      }
      return parts.join(' • ');
    }

    function priorityLabel(p) {
      if (p === 'high') return 'عاجل';
      if (p === 'medium') return 'متوسط';
      return 'عادي';
    }

    function loadTasks() {
      myTasks = decodeTasks(store.get(TASKS_DATA_KEY));
      checkDailyTasksReset();
      applyTasksPinned(store.get(TASKS_PINNED_KEY, '0') === '1', { persist: false });
      renderTasks();
    }

    function updateTasks(update) {
      return withTaskStorageLock(async () => {
        const keys = [TASKS_DATA_KEY, TASKS_RESET_KEY];
        const saved = hasChromeStorage
          ? await chromeStorageCall('get', keys)
          : Object.fromEntries(keys.map((key) => [key, store.get(key)]));
        const tasks = decodeTasks(saved[TASKS_DATA_KEY]);
        const updates = {};
        const next = update(tasks, saved, updates);
        if (next !== tasks) updates[TASKS_DATA_KEY] = JSON.stringify(next);
        if (Object.keys(updates).length) await store.setMany(updates);
        myTasks = next;
        renderTasks();
        return true;
      }).catch((error) => {
        reportStorageFailure(error, 'tasks');
        return false;
      });
    }

    function nextTaskId(items) {
      let id = Date.now();
      while (items.some((item) => item.id === id)) id++;
      return id;
    }

    function setTaskFilter(filter) {
      if (!['all', 'active', 'done', 'daily'].includes(filter)) return;
      activeTaskFilter = filter;
      renderTasks();
    }

    function toggleNewTaskOptions() {
      const panel = $('newTaskOptions');
      const btn = $('taskOptionsToggleBtn');
      if (!panel) return;
      const open = panel.classList.toggle('hidden') === false;
      if (btn) btn.classList.toggle('is-active', open);
    }

    function selectNewTaskPriority(priority) {
      if (!TASK_PRIORITIES.includes(priority)) return;
      const hidden = $('newTaskPriority');
      if (hidden) hidden.value = priority;
      document.querySelectorAll('[data-new-priority]').forEach((b) => {
        b.classList.toggle('is-selected', b.dataset.newPriority === priority);
      });
    }

    function applyTasksPinned(pinned, { persist = true } = {}) {
      const card = $('widgetPinnedTasksCard');
      if (card) card.classList.toggle('hidden', !pinned);
      const pinBtn = $('tasksPinBtn');
      if (pinBtn) {
        pinBtn.classList.toggle('is-pinned', pinned);
        pinBtn.title = pinned ? 'إلغاء تثبيت البطاقة على اللوحة' : 'تثبيت قائمة المهام كبطاقة على اللوحة';
      }
      if (persist) store.set(TASKS_PINNED_KEY, pinned ? '1' : '0');
    }

    function toggleTasksPinned() {
      const card = $('widgetPinnedTasksCard');
      const next = card ? card.classList.contains('hidden') : false;
      applyTasksPinned(next);
      if (next) closeAllPopovers();
    }

    function renderPinnedTasksCard() {
      const list = $('pinnedTasksList');
      if (!list) return;
      const total = myTasks.length;
      const doneCount = myTasks.filter((t) => t.done).length;
      const pct = total ? Math.round((doneCount / total) * 100) : 0;

      const pctEl = $('pinnedTasksPct');
      if (pctEl) pctEl.textContent = `${pct}%`;
      const fill = $('pinnedTasksProgressFill');
      if (fill) {
        fill.style.width = `${pct}%`;
        fill.classList.toggle('is-complete', pct === 100 && total > 0);
      }

      list.replaceChildren();
      if (!total) {
        setSafeHtml(list, '<p class="text-[11px] opacity-60 text-center py-3 font-tajawal">لا توجد مهام بعد — أضف مهمتك الأولى أدناه.</p>');
        return;
      }

      // عرض المهام غير المنجزة أولاً ثم المنجزة
      const ordered = [...myTasks.filter((t) => !t.done), ...myTasks.filter((t) => t.done)];
      ordered.forEach((task) => {
        const overdue = isTaskOverdue(task);
        const dueStr = formatTaskDue(task);
        const stTotal = (task.subtasks || []).length;
        const stDone = (task.subtasks || []).filter((st) => st.done).length;
        const row = document.createElement('div');
        row.className = `task-pinned-row task-prio-${task.priority} ${task.done ? 'is-done' : ''}`;
        setSafeHtml(row, `
          <button type="button" data-action="toggleTask" data-arg="${task.id}" class="task-check-btn ${task.done ? 'is-done' : ''}" aria-label="إنجاز المهمة">
            ${task.done ? '<i class="fa-solid fa-check"></i>' : ''}
          </button>
          <div class="min-w-0 flex-1 cursor-pointer" data-action="toggleTask" data-arg="${task.id}">
            <div class="text-[11px] font-bold font-tajawal truncate ${task.done ? 'line-through opacity-50' : ''}">${escapeHtml(task.text)}</div>
            ${(task.daily || dueStr || stTotal > 0) ? `
              <div class="flex items-center flex-wrap gap-1 mt-0.5">
                ${task.daily ? '<span class="task-chip task-chip-daily"><i class="fa-solid fa-arrows-rotate"></i> يومية</span>' : ''}
                ${dueStr ? `<span class="task-chip ${overdue ? 'task-chip-overdue' : 'task-chip-due'}"><i class="fa-regular fa-clock"></i> ${overdue ? 'متأخرة • ' : ''}${escapeHtml(dueStr)}</span>` : ''}
                ${stTotal > 0 ? `<span class="task-chip task-chip-sub"><i class="fa-solid fa-list-check"></i> ${stDone}/${stTotal}</span>` : ''}
              </div>
            ` : ''}
          </div>
        `);
        list.appendChild(row);
      });
    }

    function renderTasks() {
      refreshFocusTasks();
      const container = $('tasksListContainer');
      if (!container) return;
      container.replaceChildren();

      const total = myTasks.length;
      const doneCount = myTasks.filter((t) => t.done).length;
      const pendingCount = total - doneCount;
      const dailyCount = myTasks.filter((t) => t.daily).length;
      const pct = total ? Math.round((doneCount / total) * 100) : 0;

      // تحديث شارة العدد وشريط التقدّم
      if ($('pendingTasksBadge')) $('pendingTasksBadge').textContent = pendingCount;
      if ($('tasksCountSummary')) $('tasksCountSummary').textContent = `${doneCount}/${total}`;
      if ($('tasksProgressPct')) $('tasksProgressPct').textContent = `${pct}%`;
      const progBar = $('tasksProgressFill');
      if (progBar) {
        progBar.style.width = `${pct}%`;
        progBar.classList.toggle('is-complete', pct === 100 && total > 0);
      }

      // تحديث أزرار الفلاتر
      const counts = { all: total, active: pendingCount, done: doneCount, daily: dailyCount };
      document.querySelectorAll('[data-task-filter]').forEach((btn) => {
        const key = btn.dataset.taskFilter;
        btn.classList.toggle('is-active', key === activeTaskFilter);
        const badge = btn.querySelector('.tf-count');
        if (badge) badge.textContent = String(counts[key] ?? 0);
      });

      const clearBtn = $('clearCompletedTasksBtn');
      const clearableCount = myTasks.filter((t) => t.done && !t.daily).length;
      if (clearBtn) {
        clearBtn.disabled = clearableCount === 0;
        clearBtn.classList.toggle('opacity-40', clearableCount === 0);
        clearBtn.classList.toggle('cursor-not-allowed', clearableCount === 0);
      }

      // تصفية المهام حسب الفلتر النشط
      const filtered = myTasks.filter((t) => {
        if (activeTaskFilter === 'active') return !t.done;
        if (activeTaskFilter === 'done') return t.done;
        if (activeTaskFilter === 'daily') return t.daily;
        return true;
      });

      if (!filtered.length) {
        const emptyMsg = activeTaskFilter === 'done'
          ? 'لا توجد مهام منجزة بعد.'
          : activeTaskFilter === 'daily'
            ? 'لا توجد مهام يومية متكررة بعد.'
            : activeTaskFilter === 'active'
              ? 'أحسنت! أتممت جميع مهامك الحالية.'
              : 'قائمة المهام فارغة — أضف مهمة جديدة أعلاه.';
        setSafeHtml(container, `<div class="text-center py-6 text-xs opacity-60 font-tajawal">${emptyMsg}</div>`);
        renderPinnedTasksCard();
        return;
      }

      filtered.forEach((task) => {
        const realIdx = myTasks.findIndex((t) => t.id === task.id);
        const isEditing = editingTaskId === task.id;
        const overdue = isTaskOverdue(task);
        const dueStr = formatTaskDue(task);
        const subtasks = task.subtasks || [];
        const stTotal = subtasks.length;
        const stDone = subtasks.filter((st) => st.done).length;
        const showSubtasks = expandedSubtaskIds.has(task.id);

        const item = document.createElement('div');
        item.className = `task-item task-prio-${task.priority} ${task.done ? 'is-done' : ''} ${overdue ? 'is-overdue' : ''}`;
        item.dataset.taskId = String(task.id);

        if (isEditing) {
          setSafeHtml(item, `
            <div class="w-full space-y-2 p-0.5">
              <input type="text" id="editTaskText_${task.id}" value="${escapeHtml(task.text)}" class="w-full bg-black/25 border border-accent/50 rounded-lg px-2.5 py-1.5 text-xs font-tajawal focus:outline-none focus:border-accent" placeholder="عنوان المهمة">
              <input type="text" id="editTaskNote_${task.id}" value="${escapeHtml(task.note || '')}" class="w-full bg-black/20 border border-white/10 rounded-lg px-2.5 py-1 text-[11px] font-tajawal focus:outline-none focus:border-accent" placeholder="ملاحظة قصيرة (اختياري)">
              <div class="grid grid-cols-2 gap-1.5 text-[10px]">
                <select id="editTaskPriority_${task.id}" class="theme-select rounded-lg px-2 py-1 font-bold">
                  <option value="normal" ${task.priority === 'normal' ? 'selected' : ''}>أولوية عادية</option>
                  <option value="medium" ${task.priority === 'medium' ? 'selected' : ''}>أولوية متوسطة</option>
                  <option value="high" ${task.priority === 'high' ? 'selected' : ''}>أولوية عاجلة</option>
                </select>
                <label class="flex items-center justify-between gap-1.5 px-2 py-1 rounded-lg bg-white/5 border border-white/10 cursor-pointer">
                  <span>مهمة يومية</span>
                  <input type="checkbox" id="editTaskDaily_${task.id}" ${task.daily ? 'checked' : ''} class="w-3.5 h-3.5 accent-accent">
                </label>
                <input type="date" id="editTaskDate_${task.id}" value="${escapeHtml(task.dueDate || '')}" class="bg-black/20 border border-white/10 rounded-lg px-2 py-1 text-[10px]" aria-label="تاريخ الاستحقاق">
                <input type="time" id="editTaskTime_${task.id}" value="${escapeHtml(task.dueTime || '')}" class="bg-black/20 border border-white/10 rounded-lg px-2 py-1 text-[10px]" aria-label="وقت الاستحقاق">
              </div>
              <div class="flex items-center justify-end gap-1.5 pt-1">
                <button type="button" data-action="cancelEditTask" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold transition">إلغاء</button>
                <button type="button" data-action="saveEditTask" data-arg="${task.id}" class="px-3 py-1 rounded-lg bg-accent text-slate-950 text-[11px] font-black hover:opacity-90 transition">حفظ</button>
              </div>
            </div>
          `);
          container.appendChild(item);
          const editInput = $(`editTaskText_${task.id}`);
          if (editInput) {
            editInput.focus();
            editInput.select();
            editInput.addEventListener('keydown', (e) => {
              if (e.key === 'Enter') { e.preventDefault(); saveEditTask(task.id); }
              else if (e.key === 'Escape') { e.preventDefault(); cancelEditTask(); }
            });
          }
          return;
        }

        // السحب والإفلات لإعادة الترتيب
        item.draggable = true;
        item.addEventListener('dragstart', (e) => {
          draggedTaskId = task.id;
          item.classList.add('is-dragging');
          if (e.dataTransfer) {
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', String(task.id));
          }
        });
        item.addEventListener('dragend', () => {
          draggedTaskId = null;
          item.classList.remove('is-dragging');
          container.querySelectorAll('.task-item.drag-over').forEach((el) => el.classList.remove('drag-over'));
        });
        item.addEventListener('dragover', (e) => {
          if (draggedTaskId === null || draggedTaskId === task.id) return;
          e.preventDefault();
          item.classList.add('drag-over');
        });
        item.addEventListener('dragleave', () => item.classList.remove('drag-over'));
        item.addEventListener('drop', (e) => {
          e.preventDefault();
          item.classList.remove('drag-over');
          if (draggedTaskId !== null && draggedTaskId !== task.id) {
            reorderTasksById(draggedTaskId, task.id);
          }
        });

        const subtasksHtml = showSubtasks ? `
          <div class="task-subtasks-box mt-2 pt-2 border-t border-white/10 space-y-1">
            ${subtasks.map((st) => `
              <div class="flex items-center justify-between gap-1.5 text-[11px] py-0.5">
                <div class="flex items-center gap-1.5 min-w-0 flex-1 cursor-pointer" data-action="toggleSubtask" data-arg="${task.id}:${st.id}">
                  <span class="w-3.5 h-3.5 rounded border ${st.done ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-white/30'} flex items-center justify-center text-[8px] flex-shrink-0">
                    ${st.done ? '<i class="fa-solid fa-check"></i>' : ''}
                  </span>
                  <span class="truncate font-tajawal ${st.done ? 'line-through opacity-50' : 'opacity-90'}">${escapeHtml(st.text)}</span>
                </div>
                <button type="button" data-action="deleteSubtask" data-arg="${task.id}:${st.id}" title="حذف المهمة الفرعية" class="opacity-45 hover:opacity-100 hover:text-red-400 px-1 text-[10px]">
                  <i class="fa-solid fa-xmark"></i>
                </button>
              </div>
            `).join('')}
            <div class="flex items-center gap-1 pt-1">
              <input type="text" id="subtaskInput_${task.id}" data-subtask-input="${task.id}" placeholder="أضف خطوة فرعية..." class="flex-1 min-w-0 bg-black/20 border border-white/10 rounded-lg px-2 py-1 text-[11px] font-tajawal focus:outline-none focus:border-accent">
              <button type="button" data-action="addSubtask" data-arg="${task.id}" title="إضافة" class="w-6 h-6 rounded-lg bg-accent-subtle hover:bg-accent text-accent hover:text-slate-950 flex items-center justify-center text-[10px] transition flex-shrink-0">
                <i class="fa-solid fa-plus"></i>
              </button>
            </div>
          </div>
        ` : '';

        setSafeHtml(item, `
          <div class="flex items-start gap-2 w-full">
            <span class="task-drag-grip opacity-35 hover:opacity-80 cursor-grab pt-0.5 text-[10px] flex-shrink-0" title="اسحب لإعادة الترتيب">
              <i class="fa-solid fa-grip-vertical"></i>
            </span>
            <button type="button" data-action="toggleTask" data-arg="${task.id}" class="task-check-btn mt-0.5 ${task.done ? 'is-done' : ''}" aria-label="إنجاز المهمة">
              ${task.done ? '<i class="fa-solid fa-check"></i>' : ''}
            </button>
            <div class="min-w-0 flex-1">
              <div class="task-title-text text-xs font-bold font-tajawal leading-snug break-words cursor-pointer ${task.done ? 'line-through opacity-50' : 'opacity-95'}" data-task-dblclick="${task.id}" data-action="toggleTask" data-arg="${task.id}" title="انقر للتبديل • انقر مرتين للتعديل">
                ${escapeHtml(task.text)}
              </div>
              ${task.note ? `<p class="text-[10px] opacity-65 font-tajawal mt-0.5 leading-snug break-words">${escapeHtml(task.note)}</p>` : ''}
              ${(task.priority !== 'normal' || task.daily || dueStr || stTotal > 0) ? `
                <div class="flex items-center flex-wrap gap-1 mt-1">
                  ${task.priority !== 'normal' ? `<span class="task-chip task-chip-${task.priority}">${priorityLabel(task.priority)}</span>` : ''}
                  ${task.daily ? '<span class="task-chip task-chip-daily"><i class="fa-solid fa-arrows-rotate"></i> يومية</span>' : ''}
                  ${dueStr ? `<span class="task-chip ${overdue ? 'task-chip-overdue' : 'task-chip-due'}"><i class="fa-regular fa-clock"></i> ${overdue ? 'متأخرة • ' : ''}${escapeHtml(dueStr)}</span>` : ''}
                  ${stTotal > 0 ? `<button type="button" data-action="toggleTaskSubtasks" data-arg="${task.id}" class="task-chip task-chip-sub cursor-pointer"><i class="fa-solid fa-list-check"></i> ${stDone}/${stTotal}</button>` : ''}
                </div>
              ` : ''}
            </div>
            <div class="task-actions flex items-center gap-0.5 flex-shrink-0">
              <button type="button" data-action="moveTaskUp" data-arg="${task.id}" title="نقل لأعلى" class="task-act-btn ${realIdx <= 0 ? 'opacity-25 pointer-events-none' : ''}">
                <i class="fa-solid fa-chevron-up"></i>
              </button>
              <button type="button" data-action="moveTaskDown" data-arg="${task.id}" title="نقل لأسفل" class="task-act-btn ${realIdx >= myTasks.length - 1 ? 'opacity-25 pointer-events-none' : ''}">
                <i class="fa-solid fa-chevron-down"></i>
              </button>
              <button type="button" data-action="toggleTaskSubtasks" data-arg="${task.id}" title="المهام الفرعية" class="task-act-btn ${showSubtasks ? 'text-accent opacity-100' : ''}">
                <i class="fa-solid fa-list-ul"></i>
              </button>
              <button type="button" data-action="startEditTask" data-arg="${task.id}" title="تعديل المهمة" class="task-act-btn">
                <i class="fa-solid fa-pen"></i>
              </button>
              <button type="button" data-action="deleteTask" data-arg="${task.id}" title="حذف المهمة" class="task-act-btn hover:text-red-400">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </div>
          ${subtasksHtml}
        `);

        const titleEl = item.querySelector('[data-task-dblclick]');
        if (titleEl) {
          titleEl.addEventListener('dblclick', (e) => {
            e.stopPropagation();
            startEditTask(task.id);
          });
        }
        const subInput = item.querySelector('[data-subtask-input]');
        if (subInput) {
          subInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addSubtask(task.id);
            }
          });
        }

        container.appendChild(item);
      });

      renderPinnedTasksCard();
    }

    function toggleTask(id) {
      id = Number(id);
      try { triggerHaptic(25); } catch (e) {}
      return updateTasks((tasks) => tasks.map((t) => t.id === id ? { ...t, done: !t.done } : t));
    }

    function deleteTask(id) {
      id = Number(id);
      if (editingTaskId === id) editingTaskId = null;
      expandedSubtaskIds.delete(id);
      return updateTasks((tasks) => tasks.filter((t) => t.id !== id));
    }

    function startEditTask(id) {
      editingTaskId = Number(id);
      renderTasks();
    }

    function cancelEditTask() {
      editingTaskId = null;
      renderTasks();
    }

    async function saveEditTask(id) {
      id = Number(id);
      const textEl = $(`editTaskText_${id}`);
      const text = textEl ? textEl.value.trim() : '';
      if (!text) return;
      const noteEl = $(`editTaskNote_${id}`);
      const prioEl = $(`editTaskPriority_${id}`);
      const dailyEl = $(`editTaskDaily_${id}`);
      const dateEl = $(`editTaskDate_${id}`);
      const timeEl = $(`editTaskTime_${id}`);
      const fields = { text };
      if (noteEl) fields.note = noteEl.value.trim();
      if (prioEl && TASK_PRIORITIES.includes(prioEl.value)) fields.priority = prioEl.value;
      if (dailyEl) fields.daily = dailyEl.checked;
      if (dateEl) fields.dueDate = dateEl.value;
      if (timeEl) fields.dueTime = timeEl.value;
      const saved = await updateTasks((tasks) => tasks.map((task) => task.id === id ? { ...task, ...fields } : task));
      if (saved && editingTaskId === id) {
        editingTaskId = null;
        renderTasks();
      }
    }

    function moveTaskUp(id) {
      return moveTask(id, -1);
    }

    function moveTaskDown(id) {
      return moveTask(id, 1);
    }

    function moveTask(id, direction) {
      return updateTasks((tasks) => {
        const index = tasks.findIndex((task) => task.id === Number(id));
        const target = index + direction;
        if (index < 0 || target < 0 || target >= tasks.length) return tasks;
        const ordered = [...tasks];
        [ordered[index], ordered[target]] = [ordered[target], ordered[index]];
        return ordered;
      });
    }

    function reorderTasksById(fromId, toId) {
      return updateTasks((tasks) => {
        const fromIdx = tasks.findIndex((task) => task.id === Number(fromId));
        const toIdx = tasks.findIndex((task) => task.id === Number(toId));
        if (fromIdx < 0 || toIdx < 0 || fromIdx === toIdx) return tasks;
        const ordered = [...tasks];
        const [moved] = ordered.splice(fromIdx, 1);
        ordered.splice(toIdx, 0, moved);
        return ordered;
      });
    }

    function toggleTaskSubtasks(id) {
      id = Number(id);
      if (expandedSubtaskIds.has(id)) expandedSubtaskIds.delete(id);
      else expandedSubtaskIds.add(id);
      renderTasks();
    }

    async function addSubtask(taskId) {
      taskId = Number(taskId);
      const input = $(`subtaskInput_${taskId}`);
      const text = input ? input.value.trim() : '';
      if (!text) return;
      expandedSubtaskIds.add(taskId);
      const saved = await updateSubtasks(taskId, (items) => [...items, { id: nextTaskId(items), text, done: false }]);
      if (saved) $(`subtaskInput_${taskId}`)?.focus();
    }

    function updateSubtasks(taskId, update) {
      return updateTasks((tasks) => tasks.map((task) => task.id === taskId
        ? { ...task, subtasks: update(task.subtasks) }
        : task));
    }

    function toggleSubtask(arg) {
      const [tid, sid] = String(arg || '').split(':').map(Number);
      try { triggerHaptic(20); } catch (e) {}
      return updateSubtasks(tid, (items) => items.map((st) => st.id === sid ? { ...st, done: !st.done } : st));
    }

    function deleteSubtask(arg) {
      const [tid, sid] = String(arg || '').split(':').map(Number);
      return updateSubtasks(tid, (items) => items.filter((st) => st.id !== sid));
    }

    function clearCompletedTasks() {
      return updateTasks((tasks) => tasks.filter((task) => !task.done || task.daily));
    }

    async function addNewTask() {
      const input = $('newTaskInput');
      const text = input ? input.value.trim() : '';
      if (!text) return;
      const prioEl = $('newTaskPriority');
      const dailyEl = $('newTaskDaily');
      const dateEl = $('newTaskDueDate');
      const timeEl = $('newTaskDueTime');
      const noteEl = $('newTaskNote');

      const saved = await insertTask(text, {
        priority: prioEl && TASK_PRIORITIES.includes(prioEl.value) ? prioEl.value : 'normal',
        daily: dailyEl ? Boolean(dailyEl.checked) : false,
        dueDate: dateEl ? dateEl.value : '',
        dueTime: timeEl ? timeEl.value : '',
        note: noteEl ? noteEl.value.trim() : ''
      });

      if (!saved || input.value.trim() !== text) return;
      input.value = '';
      if (noteEl) noteEl.value = '';
      if (dateEl) dateEl.value = '';
      if (timeEl) timeEl.value = '';
      if (dailyEl) dailyEl.checked = false;
      selectNewTaskPriority('normal');
    }

    async function addPinnedTask() {
      const input = $('pinnedTaskInput');
      const text = input ? input.value.trim() : '';
      if (!text) return;
      const saved = await insertTask(text);
      if (saved && input.value.trim() === text) input.value = '';
    }

    function insertTask(text, fields = {}) {
      return updateTasks((tasks) => [{
        id: nextTaskId(tasks),
        text,
        done: false,
        priority: 'normal',
        daily: false,
        dueDate: '',
        dueTime: '',
        note: '',
        subtasks: [],
        ...fields
      }, ...tasks]);
    }

    // --- 5b. TASKS POPOVER EXPAND / RESIZE ---
    function applyTasksExpanded(expanded, { persist = true } = {}) {
      const popover = $('tasksPopover');
      if (!popover) return;
      popover.classList.toggle('is-expanded', expanded);
      popover.classList.remove('is-resized');
      popover.style.height = '';
      popover.style.maxHeight = '';

      const icon = $('tasksExpandIcon');
      if (icon) {
        icon.className = `fa-solid ${expanded ? 'fa-compress' : 'fa-up-right-and-down-left-from-center'} text-sm`;
      }
      const btn = $('tasksExpandBtn');
      if (btn) btn.title = expanded ? 'إرجاع القائمة لحجمها الطبيعي' : 'توسيع القائمة لأعلى الشاشة';

      if (persist) {
        store.set('tv_tasks_expanded', expanded ? '1' : '0');
        if (expanded) store.remove('tv_tasks_height');
      }
    }

    function toggleTasksExpand() {
      const popover = $('tasksPopover');
      if (!popover) return;
      applyTasksExpanded(!popover.classList.contains('is-expanded'));
    }

    // سحب المقبض العلوي يمدّ القائمة لأعلى الشاشة بحرية
    function setupTasksResize() {
      const popover = $('tasksPopover');
      const handle = $('tasksResizeHandle');
      if (!popover || !handle) return;

      let startY = 0;
      let startHeight = 0;
      let dragging = false;
      const MIN_HEIGHT = 220;

      // أقصى ارتفاع ممكن دون تجاوز أعلى الشاشة، مبني على ارتفاع الشريط السفلي
      const maxHeight = () => {
        const footerVar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--footer-h'));
        const reserve = Number.isFinite(footerVar) ? footerVar + 20 : 94;
        return Math.max(MIN_HEIGHT, window.innerHeight - reserve);
      };

      const applyHeight = (height) => {
        const value = Math.max(MIN_HEIGHT, Math.min(maxHeight(), height));
        popover.style.height = `${value}px`;
        popover.style.maxHeight = `${value}px`;
      };

      handle.addEventListener('pointerdown', (event) => {
        dragging = true;
        startY = event.clientY;
        startHeight = popover.getBoundingClientRect().height;
        popover.style.height = `${startHeight}px`;
        popover.style.maxHeight = `${startHeight}px`;
        popover.classList.remove('is-expanded');
        popover.classList.add('is-resized');
        try { handle.setPointerCapture(event.pointerId); } catch (e) { /* ignore */ }
        document.body.style.cursor = 'ns-resize';
        event.preventDefault();
      });

      handle.addEventListener('pointermove', (event) => {
        if (!dragging) return;
        applyHeight(startHeight + (startY - event.clientY));
      });

      const stopDragging = (event) => {
        if (!dragging) return;
        dragging = false;
        document.body.style.cursor = '';
        try { handle.releasePointerCapture(event.pointerId); } catch (e) { /* ignore */ }
        store.set('tv_tasks_height', String(Math.round(popover.getBoundingClientRect().height)));
        store.set('tv_tasks_expanded', '0');
      };

      handle.addEventListener('pointerup', stopDragging);
      handle.addEventListener('pointercancel', stopDragging);

      window.addEventListener('resize', () => {
        if (popover.classList.contains('is-expanded') || !popover.style.height) return;
        applyHeight(popover.getBoundingClientRect().height);
      });
    }

    function loadTasksLayout() {
      const expanded = store.get('tv_tasks_expanded', '0') === '1';
      applyTasksExpanded(expanded, { persist: false });

      if (!expanded) {
        const savedHeight = Number(store.get('tv_tasks_height', ''));
        const popover = $('tasksPopover');
        const footerVar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--footer-h'));
        const reserve = Number.isFinite(footerVar) ? footerVar + 20 : 94;
        const limit = Math.max(220, window.innerHeight - reserve);
        if (popover && Number.isFinite(savedHeight) && savedHeight >= 220) {
          const value = Math.min(savedHeight, limit);
          popover.classList.add('is-resized');
          popover.style.height = `${value}px`;
          popover.style.maxHeight = `${value}px`;
        }
      }
      setupTasksResize();
    }

    // --- 5c. CARD LAYOUT CUSTOMIZER (free move / resize + per-card enlargement) ---
    const LAYOUT_STORAGE_KEY = 'tv_custom_layout_v1';
    const LAYOUT_MIN_WIDTH = 1024;
    const LAYOUT_MIN_CARD_WIDTH = 170;
    const LAYOUT_MIN_CARD_HEIGHT = 80;
    const LAYOUT_WIDGETS = [
      { id: 'widgetCityHeader', name: 'بطاقة المدينة', icon: 'fa-location-dot' },
      { id: 'widgetRamadanCountdown', name: 'عدّاد رمضان', icon: 'fa-moon' },
      { id: 'widgetDatesCalendar', name: 'التاريخ واليوم', icon: 'fa-calendar-check' },
      { id: 'widgetDigitalClock', name: 'الساعة الرقمية', icon: 'fa-clock' },
      { id: 'widgetAnalogClockCard', name: 'الساعة التناظرية', icon: 'fa-clock-rotate-left' },
      { id: 'widgetPomodoroCard', name: 'مؤقت التركيز', icon: 'fa-hourglass-half' },
      { id: 'widgetPrayerStatusCards', name: 'الصلاة القادمة والسابقة', icon: 'fa-kaaba' },
      { id: 'widgetAyahCard', name: 'تدبّر آية', icon: 'fa-book-open-reader' },
      { id: 'widgetDhikrCard', name: 'المسبحة وذكر الساعة', icon: 'fa-fingerprint' },
      { id: 'widgetWeatherCard', name: 'توقعات الطقس', icon: 'fa-cloud-sun' },
      { id: 'widgetPrayerRowBar', name: 'شريط مواقيت الصلاة', icon: 'fa-mosque' }
    ];

    // عناصر تبويب «العناصر»: الإظهار + السحب + حجم البطاقة + حجم الخط (كل بطاقة مستقلة تماماً)
    const WIDGET_CONTROLS = [
      { id: 'widgetCityHeader', name: 'بطاقة المدينة', icon: 'fa-location-dot', size: true, font: true },
      { id: 'widgetRamadanCountdown', name: 'عدّاد رمضان', icon: 'fa-moon', size: true, font: true },
      { id: 'widgetDatesCalendar', name: 'التاريخ واليوم', icon: 'fa-calendar-check', size: true, font: true },
      { id: 'widgetDigitalClock', name: 'الساعة الرقمية', icon: 'fa-clock', size: true, font: true },
      { id: 'widgetAnalogClockCard', name: 'الساعة التناظرية', icon: 'fa-clock-rotate-left', size: true, font: true },
      { id: 'widgetPomodoroCard', name: 'مؤقت التركيز', icon: 'fa-hourglass-half', size: true, font: true },
      { id: 'widgetPrayerStatusCards', name: 'الصلاة القادمة والسابقة', icon: 'fa-kaaba', size: true, font: true },
      { id: 'widgetAyahCard', name: 'تدبّر آية', icon: 'fa-book-open-reader', size: true, font: true },
      { id: 'widgetDhikrCard', name: 'المسبحة وذكر الساعة (الوسط)', icon: 'fa-fingerprint', size: true, font: true },
      { id: 'widgetWeatherCard', name: 'توقعات الطقس', icon: 'fa-cloud-sun', size: true, font: true },
      { id: 'widgetPrayerRowBar', name: 'شريط مواقيت الصلاة', icon: 'fa-mosque', size: true, font: true }
    ];

    const DOCK_CONTROLS = [
      { id: 'widgetAiToolsDock', name: 'أدوات الذكاء الاصطناعي', icon: 'fa-brain', width: true },
      { id: 'widgetSocialDock', name: 'رموز التواصل الاجتماعي', icon: 'fa-share-nodes', width: false }
    ];

    const FONT_SCALES_KEY = 'tv_widget_font_scales_v1';
    const DOCK_SETTINGS_KEY = 'tv_dock_settings_v1';
    const FONT_MIN = 80;
    const FONT_MAX = 160;
    const DOCK_WIDTH_MIN = 35;
    const DOCK_WIDTH_MAX = 85;
    let widgetFontScales = {};
    let dockSettings = { aiWidth: 50, swapped: false, v: 2 };

    let layoutData = null;       // { widgets: {id: rect}, base: {id: rect}, scale: {id: number} }
    let layoutEditing = false;
    let layoutDrag = null;       // state of the active drag/resize gesture
    let layoutResizeTimer = 0;

    const layoutDashboard = () => $('dashboardMain');
    const layoutIsAllowed = () => window.innerWidth >= LAYOUT_MIN_WIDTH;

    function isValidLayoutRect(rect) {
      if (!rect || typeof rect !== 'object') return false;
      return ['x', 'y', 'w', 'h'].every((key) => Number.isFinite(Number(rect[key])))
        && Number(rect.w) > 0 && Number(rect.h) > 0;
    }

    function saveLayoutData() {
      if (layoutData) store.setJSON(LAYOUT_STORAGE_KEY, layoutData);
    }

    function loadLayoutData() {
      const saved = store.getJSON(LAYOUT_STORAGE_KEY, null);
      if (!saved || typeof saved !== 'object' || !saved.widgets) return;

      const data = { widgets: {}, base: {}, scale: {} };
      LAYOUT_WIDGETS.forEach(({ id }) => {
        const rect = saved.widgets[id];
        if (!isValidLayoutRect(rect)) return;
        const clean = { x: Number(rect.x), y: Number(rect.y), w: Number(rect.w), h: Number(rect.h) };
        data.widgets[id] = clean;
        data.base[id] = isValidLayoutRect(saved.base && saved.base[id])
          ? {
              x: Number(saved.base[id].x), y: Number(saved.base[id].y),
              w: Number(saved.base[id].w), h: Number(saved.base[id].h)
            }
          : { ...clean };
        const savedScale = saved.scale && Number(saved.scale[id]);
        data.scale[id] = Number.isFinite(savedScale) ? Math.min(200, Math.max(50, savedScale)) : 100;
      });

      if (saved.preset) data.preset = saved.preset;
      if (saved.relativeToHeight || (saved.preset && saved.preset !== 'classic')) {
        data.relativeToHeight = true;
      }
      if (saved.preset && saved.preset !== 'classic' && !saved.relativeToHeight) {
        const upgraded = generateSmartPresetGeometry(saved.preset);
        if (upgraded) {
          LAYOUT_WIDGETS.forEach(({ id }) => {
            if (upgraded[id]) {
              data.widgets[id] = { ...upgraded[id] };
              data.base[id] = { ...upgraded[id] };
            }
          });
          data.relativeToHeight = true;
        }
      }

      if (Object.keys(data.widgets).length) layoutData = data;
    }

    function clearLayoutInlineGeometry() {
      LAYOUT_WIDGETS.forEach(({ id }) => {
        const el = $(id);
        if (!el) return;
        el.style.removeProperty('--card-scale');
        el.style.left = '';
        el.style.top = '';
        el.style.width = '';
        el.style.height = '';
        el.style.zIndex = '';
      });
      const spacer = $('layoutSpacer');
      if (spacer) spacer.style.height = '0px';
    }

    // Measures the normal responsive layout. Hidden cards are measured too so their
    // saved spots are ready when the user shows them again.
    function captureResponsiveLayout() {
      const dash = layoutDashboard();
      if (!dash) return null;

      dash.classList.remove('custom-layout');
      clearLayoutInlineGeometry();
      dash.scrollTop = 0;

      const hidden = [];
      LAYOUT_WIDGETS.forEach(({ id }) => {
        const el = $(id);
        if (el && el.classList.contains('widget-hidden')) {
          hidden.push(el);
          el.classList.remove('widget-hidden');
        }
      });

      const width = dash.clientWidth || 1;
      const origin = dash.getBoundingClientRect();
      const widgets = {};
      const base = {};
      const scale = {};

      LAYOUT_WIDGETS.forEach(({ id }) => {
        const el = $(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const normalized = {
          x: (rect.left - origin.left) / width,
          y: (rect.top - origin.top) / (dash.clientHeight || width),
          w: rect.width / width,
          h: rect.height / (dash.clientHeight || width)
        };
        widgets[id] = normalized;
        base[id] = { ...normalized };
        scale[id] = 100;
      });

      hidden.forEach((el) => el.classList.add('widget-hidden'));

      layoutData = { v: 1, widgets, base, scale, relativeToHeight: true };
      saveLayoutData();
      syncScaleControls();
      return layoutData;
    }

    function ensureCustomLayout() {
      if (!layoutIsAllowed()) return false;
      if (!layoutData) captureResponsiveLayout();
      if (!layoutData) return false;
      const dash = layoutDashboard();
      if (!dash) return false;
      dash.classList.add('custom-layout');
      applyLayoutGeometry();
      return true;
    }

    function applyLayoutGeometry() {
      const dash = layoutDashboard();
      if (!layoutData || !dash || !dash.classList.contains('custom-layout')) return;

      dash.classList.toggle('quiet-preset', layoutData.preset?.startsWith('quiet-') === true);
      const width = dash.clientWidth;
      const height = dash.clientHeight || 800;
      if (!width) return;

      const useHeight = !!layoutData.relativeToHeight;

      let maxBottom = 0;
      LAYOUT_WIDGETS.forEach(({ id }) => {
        const el = $(id);
        const rect = layoutData.widgets[id];
        if (!el || !rect) return;

        const factor = (layoutData.scale[id] || 100) / 100;
        el.style.setProperty('--card-scale', String(factor));
        el.style.left = `${rect.x * width}px`;
        el.style.width = `${Math.max(0, rect.w * width / factor)}px`;

        const topPx = rect.y * (useHeight ? height : width);
        const heightPx = rect.h * (useHeight ? height : width);

        el.style.top = `${topPx}px`;
        el.style.height = `${Math.max(0, heightPx / factor)}px`;

        if (!el.classList.contains('widget-hidden')) {
          maxBottom = Math.max(maxBottom, topPx + heightPx);
        }
      });

      const spacer = $('layoutSpacer');
      if (spacer) {
        const styles = getComputedStyle(dash);
        const padTop = parseFloat(styles.paddingTop) || 0;
        const padBottom = parseFloat(styles.paddingBottom) || 0;
        spacer.style.height = `${Math.max(0, Math.round(maxBottom + 14 - padTop - padBottom))}px`;
      }
    }

    function syncLayoutState() {
      const dash = layoutDashboard();
      if (!dash) return;

      if (!layoutData || !layoutIsAllowed()) {
        dash.classList.remove('custom-layout');
        clearLayoutInlineGeometry();
        if (!layoutIsAllowed()) setLayoutEditing(false);
        return;
      }

      dash.classList.add('custom-layout');
      applyLayoutGeometry();
    }

    function scaledLayoutRect(base, scale) {
      const factor = Math.min(200, Math.max(50, Number(scale) || 100)) / 100;
      const w = Math.min(1, base.w * factor);
      const h = base.h * factor;
      let x = base.x + (base.w - w);
      x = Math.max(0, Math.min(x, 1 - w));
      return { x, y: Math.max(0, base.y), w, h };
    }

    function refreshScaleControl(id) {
      const input = document.querySelector(`input[data-widget-scale="${id}"]`);
      const label = $(`scaleLabel_${id}`);
      const value = layoutData && layoutData.scale[id] ? layoutData.scale[id] : 100;
      if (input) input.value = String(value);
      if (label) label.textContent = `${Math.round(value)}%`;
    }

    function syncScaleControls() {
      LAYOUT_WIDGETS.forEach(({ id }) => refreshScaleControl(id));
    }

    function clampFontScale(value) {
      return Math.min(FONT_MAX, Math.max(FONT_MIN, Math.round(Number(value) || 100)));
    }

    function applyWidgetFontScale(id, value, { persist = true } = {}) {
      const scale = clampFontScale(value);
      widgetFontScales[id] = scale;

      const el = $(id);
      if (el) el.style.setProperty('--wfs', String(scale / 100));

      const input = document.querySelector(`input[data-widget-font="${id}"]`);
      if (input) input.value = String(scale);
      const label = document.querySelector(`[data-font-label="${id}"]`);
      if (label) label.textContent = `${scale}%`;

      if (persist) store.setJSON(FONT_SCALES_KEY, widgetFontScales);
    }

    function loadFontScales() {
      const saved = store.getJSON(FONT_SCALES_KEY, {});
      widgetFontScales = {};
      if (saved && typeof saved === 'object') {
        Object.keys(saved).forEach((id) => {
          const value = Number(saved[id]);
          if (Number.isFinite(value)) widgetFontScales[id] = clampFontScale(value);
        });
      }

      WIDGET_CONTROLS.filter((item) => item.font).forEach(({ id }) => {
        applyWidgetFontScale(id, widgetFontScales[id] || 100, { persist: false });
      });
      DOCK_CONTROLS.forEach(({ id }) => {
        applyWidgetFontScale(id, widgetFontScales[id] || 100, { persist: false });
      });
    }

    function applyDockSettings() {
      const footer = $('mainFooter');
      if (footer) {
        footer.style.setProperty('--ai-dock-width', `${dockSettings.aiWidth}%`);
        footer.classList.toggle('docks-swapped', dockSettings.swapped);
      }

      const widthInput = document.querySelector('input[data-dock-width]');
      if (widthInput) widthInput.value = String(dockSettings.aiWidth);
      const widthLabel = document.querySelector('[data-dock-width-label]');
      if (widthLabel) widthLabel.textContent = `${Math.round(dockSettings.aiWidth)}%`;

      syncFooterHeight();
    }

    function loadDockSettings() {
      const saved = store.getJSON(DOCK_SETTINGS_KEY, null);
      dockSettings = { aiWidth: 50, swapped: false, v: 2 };
      if (saved && typeof saved === 'object') {
        const width = Number(saved.aiWidth);
        if (Number.isFinite(width)) {
          dockSettings.aiWidth = Math.min(DOCK_WIDTH_MAX, Math.max(DOCK_WIDTH_MIN, width));
        }
        dockSettings.swapped = Boolean(saved.swapped);
        // ترحيل العرض الافتراضي القديم (68%) إلى الجديد (50%)
        if (saved.v !== 2 && Number(saved.aiWidth) === 68) dockSettings.aiWidth = 50;
        dockSettings.v = 2;
      }
      applyDockSettings();
    }

    function setDockWidth(value) {
      dockSettings.aiWidth = Math.min(DOCK_WIDTH_MAX, Math.max(DOCK_WIDTH_MIN, Math.round(Number(value) || 50)));
      store.setJSON(DOCK_SETTINGS_KEY, dockSettings);
      applyDockSettings();
    }

    function swapDocks() {
      dockSettings.swapped = !dockSettings.swapped;
      store.setJSON(DOCK_SETTINGS_KEY, dockSettings);
      applyDockSettings();
    }

    // --- إدارة عناصر الشرائط: إخفاء/إظهار أي موقع أو أداة ---
    const DOCK_HIDDEN_KEY = 'tv_dock_hidden_v1';
    // v1.6.4: روابط أدوات الذكاء التي تُخفى افتراضياً في أول تشغيل (تظهر من الإعدادات باختيار المستخدم)
    const EXTRA_AI_TOOLS_HIDDEN = [
      'https://poe.com',
      'https://www.krea.ai',
      'https://elevenlabs.io',
      'https://www.midjourney.com',
      'https://runwayml.com',
      'https://suno.com',
      'https://huggingface.co/chat',
      'https://notebooklm.google.com',
      'https://chat.mistral.ai',
      'https://firefly.adobe.com',
      'https://aistudio.google.com',
      'https://labs.google',
      'https://cloud.google.com/products/ai'
    ];
    let dockHiddenItems = {};
    let dockItems = [];

    function collectDockItems() {
      dockItems = [];
      document.querySelectorAll('#widgetAiToolsDock a, #widgetSocialDock a').forEach((link) => {
        const key = link.getAttribute('href') || '';
        if (!key) return;
        const textEl = link.querySelector('span');
        const name = textEl
          ? textEl.textContent.trim()
          : (link.getAttribute('title') || key).trim();
        dockItems.push({
          key,
          name,
          dock: link.closest('#widgetSocialDock') ? 'social' : 'ai',
          el: link
        });
      });
    }

    function applyDockItemsVisibility() {
      dockItems.forEach((item) => {
        item.el.classList.toggle('dock-item-hidden', Boolean(dockHiddenItems[item.key]));
      });
    }

    function hideDockItem(key) {
      const item = dockItems.find((row) => row.key === key);
      if (!item) return;
      dockHiddenItems[key] = true;
      store.set(DOCK_HIDDEN_KEY, JSON.stringify(dockHiddenItems));
      applyDockItemsVisibility();
      renderDockItemsManager();
      showNoticeToast(`تم إخفاء «${item.name}»، استعدها من الإعدادات › العناصر.`, 'fa-eye-slash', 7000);
    }

    function showAllDockItems() {
      dockHiddenItems = {};
      store.set(DOCK_HIDDEN_KEY, JSON.stringify(dockHiddenItems));
      applyDockItemsVisibility();
      renderDockItemsManager();
      showNoticeToast('أُعيدت جميع عناصر الشرائط إلى الظهور.', 'fa-eye', 5000);
    }

    function renderDockItemsManager() {
      const list = $('dockItemsList');
      if (!list) return;
      const dockLabels = { ai: 'أدوات', social: 'تواصل' };
      setSafeHtml(list, dockItems.map((item) => {
        const hidden = Boolean(dockHiddenItems[item.key]);
        return `<label class="flex items-center justify-between gap-2 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition">
          <span class="flex items-center gap-1.5 min-w-0 ${hidden ? 'opacity-45' : ''}">
            <span class="text-[9px] opacity-60 bg-black/20 rounded px-1 flex-shrink-0">${dockLabels[item.dock]}</span>
            <span class="font-bold text-[10px] truncate">${escapeHtml(item.name)}</span>
          </span>
          <span class="flex items-center gap-1.5 flex-shrink-0">
            <span class="text-[9px] ${hidden ? 'text-red-400' : 'opacity-50'} font-bold">${hidden ? 'مخفي' : 'ظاهر'}</span>
            <input type="checkbox" data-dock-item-key="${escapeHtml(item.key)}" class="w-3.5 h-3.5 accent-accent" ${hidden ? '' : 'checked'}>
          </span>
        </label>`;
      }).join(''));
    }

    function setupDockItemsManager() {
      collectDockItems();
      const saved = store.getJSON(DOCK_HIDDEN_KEY, null);
      if (saved && typeof saved === 'object') dockHiddenItems = saved;
      else {
        // v1.6.4: بذرة أول تشغيل فقط (لا خيارات للمستخدم بعد) — الأدوات الـ13 مخفية وبدون علامة صح في الإعدادات
        EXTRA_AI_TOOLS_HIDDEN.forEach((href) => { dockHiddenItems[href] = true; });
        store.set(DOCK_HIDDEN_KEY, JSON.stringify(dockHiddenItems));
      }
      applyDockItemsVisibility();
      renderDockItemsManager();

      // إخفاء فوري بالزر الأيمن داخل الشرائط
      document.addEventListener('contextmenu', (e) => {
        const link = e.target.closest('#widgetAiToolsDock a, #widgetSocialDock a');
        if (!link) return;
        e.preventDefault();
        hideDockItem(link.getAttribute('href'));
      });

      // تفعيل التغييرات من قائمة الإعدادات
      const list = $('dockItemsList');
      if (list) {
        list.addEventListener('change', (e) => {
          const checkbox = e.target.closest('input[data-dock-item-key]');
          if (!checkbox) return;
          const key = checkbox.dataset.dockItemKey;
          if (checkbox.checked) delete dockHiddenItems[key];
          else dockHiddenItems[key] = true;
          store.set(DOCK_HIDDEN_KEY, JSON.stringify(dockHiddenItems));
          applyDockItemsVisibility();
          renderDockItemsManager();
        });
      }
    }

    // --- فتح المواقع والأدوات: نفس التبويب (الافتراضي) أم صفحة جديدة ---
    const OPEN_LINKS_KEY = 'tv_open_links_mode';
    let openLinksMode = 'same';

    function setupOpenLinksMode() {
      openLinksMode = store.get(OPEN_LINKS_KEY, 'same') === 'new' ? 'new' : 'same';
      const select = $('openLinksSelect');
      if (select) {
        select.value = openLinksMode;
        select.addEventListener('change', () => {
          openLinksMode = select.value;
          store.set(OPEN_LINKS_KEY, openLinksMode);
          showNoticeToast(
            openLinksMode === 'same'
              ? 'ستُفتح المواقع والأدوات في نفس التبويب.'
              : 'ستُفتح المواقع والأدوات في صفحة جديدة.',
            'fa-external-link-alt', 5000
          );
        });
      }
      document.addEventListener('click', (e) => {
        if (openLinksMode !== 'same') return;
        const link = e.target.closest('#widgetAiToolsDock a, #widgetSocialDock a, #googlePopover a');
        if (!link) return;
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        location.href = link.href;
      });
    }

    function switchSettingsTab(tab) {
      const tabs = $('settingsTabs');
      if (!Array.from(tabs.children).some((button) => button.dataset.settingsTab === tab)) return;
      Array.from(tabs.children).forEach((button) => {
        const active = button.dataset.settingsTab === tab;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-selected', String(active));
        button.tabIndex = active ? 0 : -1;
      });
      document.querySelectorAll('[data-settings-panel]').forEach((panel) => {
        panel.classList.toggle('hidden', panel.dataset.settingsPanel !== tab);
      });
      const popover = $('settingsPopover');
      if (popover) popover.scrollTop = 0;
      if (tab === 'prayer') renderPrayerAdvUI();
    }

    function setupSettingsSearch() {
      const input = $('settingsSearch');
      const results = $('settingsMatches');
      const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
      function search() {
        results.replaceChildren();
        const query = normalize(input.value);
        if (!query) return;
        const seen = new Set();
        const walker = document.createTreeWalker($('settingsPopover'), NodeFilter.SHOW_TEXT);
        while (walker.nextNode() && seen.size < 8) {
          const node = walker.currentNode;
          const panel = node.parentElement.closest('[data-settings-panel]');
          const label = node.textContent.trim();
          if (!panel || !normalize(label).includes(query) || seen.has(label)) continue;
          seen.add(label);
          const button = document.createElement('button');
          button.type = 'button';
          button.textContent = $(panel.getAttribute('aria-labelledby')).textContent.trim() + ' · ' + label;
          button.onclick = () => {
            switchSettingsTab(panel.dataset.settingsPanel);
            input.value = '';
            results.replaceChildren();
            const target = node.parentElement.closest('select, button, label') || node.parentElement;
            target.scrollIntoView({ block: 'center' });
            target.animate([{ backgroundColor: 'var(--card-subtle-bg)' }, { backgroundColor: 'transparent' }], 900);
          };
          results.append(button);
        }
        if (!seen.size) results.textContent = tr('لا توجد نتائج مطابقة');
      }
      input.addEventListener('input', search);
      document.addEventListener('tv-lang-change', search);
    }

    function setupSettingsNavigation() {
      setupSettingsSearch();
      const tablist = $('settingsTabs');
      const tabs = Array.from(tablist.children);
      for (const button of tabs) {
        const key = button.dataset.settingsTab;
        const panel = document.querySelector(`[data-settings-panel="${key}"]`);
        button.id = `settings-tab-${key}`;
        panel.id = `settings-panel-${key}`;
        button.setAttribute('role', 'tab');
        button.setAttribute('aria-controls', panel.id);
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', button.id);
      }
      switchSettingsTab(tabs[0].dataset.settingsTab);
      tablist.addEventListener('keydown', (event) => {
        const from = tabs.indexOf(event.target);
        if (from < 0) return;
        const rtl = getComputedStyle(tablist).direction === 'rtl';
        let index = from;
        if (event.key === 'Home') index = 0;
        else if (event.key === 'End') index = tabs.length - 1;
        else if (event.key === 'ArrowRight') index += rtl ? -1 : 1;
        else if (event.key === 'ArrowLeft') index += rtl ? 1 : -1;
        else return;
        event.preventDefault();
        const target = tabs[(index + tabs.length) % tabs.length];
        switchSettingsTab(target.dataset.settingsTab);
        target.focus({ preventScroll: true });
      });
    }

    // Each row specifies its height and the relative widths of its cards.
    const layoutRows = {
      grid: [
        [.12, 'CityHeader:2 DatesCalendar:3 RamadanCountdown:2'],
        [.25, 'DigitalClock:3 PrayerStatusCards:3 AnalogClockCard:2 PomodoroCard:2'],
        [.18, 'PrayerRowBar:1'],
        [.45, 'WeatherCard:3 AyahCard:4 DhikrCard:3']
      ],
      focus: [
        [.12, 'DatesCalendar:3 CityHeader:2 RamadanCountdown:2'],
        [.38, 'PomodoroCard:5 DigitalClock:3 AnalogClockCard:2'],
        [.19, 'PrayerStatusCards:2 PrayerRowBar:5'],
        [.31, 'DhikrCard:3 WeatherCard:3 AyahCard:4']
      ],
      quran: [
        [.12, 'RamadanCountdown:2 CityHeader:2 DatesCalendar:3'],
        [.44, 'AyahCard:6 DhikrCard:4'],
        [.18, 'PrayerRowBar:3 PrayerStatusCards:1'],
        [.26, 'DigitalClock:3 PomodoroCard:3 AnalogClockCard:2 WeatherCard:3']
      ]
    };

    function generateSmartPresetGeometry(preset) {
      const rows = layoutRows[preset === 'quiet-reading' ? 'quran' : preset === 'quiet-work' ? 'focus' : preset];
      if (!rows) return null;
      const result = {};
      let top = 0;
      for (const [height, spec] of rows) {
        const cards = spec.split(' ').map(pair => pair.split(':'));
        const total = cards.reduce((sum, card) => sum + Number(card[1]), 0);
        let left = 0;
        for (const [name, weight] of cards) {
          const width = Number(weight) / total;
          result['widget' + name] = { x: left + .004, y: top + .006, w: width - .008, h: height - .012 };
          left += width;
        }
        top += height;
      }
      return result;
    }

    let previousLayout = null;
    function rememberLayout() {
      previousLayout = { data: structuredClone(layoutData), wide: layoutDashboard().classList.contains('previous-layout') };
      document.querySelectorAll('[data-action="undoLayoutChange"]').forEach(button => button.disabled = false);
    }

    function undoLayoutChange() {
      if (!previousLayout || layoutDrag) return;
      const saved = previousLayout;
      resetCustomLayout();
      if (saved.wide) {
        layoutDashboard().classList.add('previous-layout');
        store.set('tv_previous_layout', '1');
      }
      layoutData = saved.data;
      saveLayoutData();
      syncLayoutState();
      syncScaleControls();
      previousLayout = null;
      document.querySelectorAll('[data-action="undoLayoutChange"]').forEach(button => button.disabled = true);
    }

    function applyLayoutPreset(preset) {
      if (!layoutIsAllowed()) return;
      if (preset === 'classic' || preset === 'previous') {
        resetCustomLayout();
        if (preset === 'previous') {
          layoutDashboard().classList.add('previous-layout');
          store.set('tv_previous_layout', '1');
        }
        closeAllPopovers();
        displayRandomAyah();
        fetchWeather();
        return;
      }

      const generated = generateSmartPresetGeometry(preset);
      if (!generated) return;

      rememberLayout();
      layoutDashboard().classList.remove('previous-layout');
      store.remove('tv_previous_layout');
      layoutData = { v: 1, widgets: {}, base: {}, scale: {}, preset, relativeToHeight: true };
      LAYOUT_WIDGETS.forEach(({ id }) => {
        const rect = generated[id];
        if (!rect) return;
        layoutData.widgets[id] = { ...rect };
        layoutData.base[id] = { ...rect };
        layoutData.scale[id] = 100;
      });

      saveLayoutData();
      ensureCustomLayout();
      syncScaleControls();
      const dash = layoutDashboard();
      if (dash) dash.scrollTop = 0;
      closeAllPopovers();
      setTimeout(() => {
        displayRandomAyah();
        fetchWeather();
      }, 50);
    }

    function renderWidgetControlRow(item) {
      const { id, name, icon, size = true, font = true, nested = false } = item;
      const fontControl = font ? `
        <label class="flex items-center gap-1.5 min-w-0" title="حجم خط ${name}">
          <i class="fa-solid fa-text-height text-[10px] opacity-55 flex-shrink-0"></i>
          <input type="range" min="${FONT_MIN}" max="${FONT_MAX}" step="5" value="100"
                 data-widget-font="${id}" class="tv-range" aria-label="حجم خط ${name}">
          <span data-font-label="${id}" class="text-[9px] opacity-60 font-mono w-7 text-center flex-shrink-0" dir="ltr">100%</span>
        </label>` : '';
      const sizeControl = size ? `
        <label class="flex items-center gap-1.5 min-w-0" title="حجم بطاقة ${name}">
          <i class="fa-solid fa-up-right-and-down-left-from-center text-[10px] opacity-55 flex-shrink-0"></i>
          <input type="range" min="50" max="200" step="5" value="100"
                 data-widget-scale="${id}" class="tv-range" aria-label="حجم ${name}">
          <span class="text-[9px] opacity-50 font-mono flex-shrink-0" dir="ltr">↔</span>
        </label>` : '';
      const controls = (fontControl || sizeControl)
        ? `<div class="grid grid-cols-2 gap-2 mt-1.5 items-center">${fontControl}${sizeControl}</div>`
        : '<div class="mt-1 text-[9px] opacity-50">الحجم والخط يتبعان بطاقة الساعة الرقمية.</div>';

      return `
        <div class="widget-setting-row p-2 rounded-xl bg-white/5 border border-white/5">
          <div class="flex items-center gap-1.5">
            <label class="relative flex items-center cursor-pointer flex-shrink-0" title="إظهار/إخفاء ${name}">
              <input type="checkbox" id="toggle_${id}" checked class="peer sr-only">
              <span class="w-5 h-5 rounded-md border border-white/20 bg-black/20 flex items-center justify-center text-transparent peer-checked:bg-accent peer-checked:text-slate-950 peer-checked:border-accent transition">
                <i class="fa-solid fa-check text-[9px]"></i>
              </span>
            </label>
            <span class="text-accent/60 flex-shrink-0" title="اسحب البطاقة من مقبضها في وضع التخصيص">
              <i class="fa-solid fa-grip-vertical text-[11px]"></i>
            </span>
            <i class="fa-solid ${icon} text-accent w-3.5 text-center flex-shrink-0"></i>
            <span class="font-bold text-[11px] flex-grow truncate">${name}${nested ? ' <span class="opacity-45 text-[9px]">(داخل الساعة)</span>' : ''}</span>
            ${size ? `<span id="scaleLabel_${id}" class="text-[9px] font-black text-accent font-mono flex-shrink-0" dir="ltr">100%</span>` : ''}
          </div>
          ${controls}
        </div>`;
    }

    function renderDockControlRow(item) {
      const { id, name, icon, width = false } = item;
      return `
        <div class="widget-setting-row p-2 rounded-xl bg-white/5 border border-white/5">
          <div class="flex items-center gap-1.5">
            <label class="relative flex items-center cursor-pointer flex-shrink-0" title="إظهار/إخفاء ${name}">
              <input type="checkbox" id="toggle_${id}" checked class="peer sr-only">
              <span class="w-5 h-5 rounded-md border border-white/20 bg-black/20 flex items-center justify-center text-transparent peer-checked:bg-accent peer-checked:text-slate-950 peer-checked:border-accent transition">
                <i class="fa-solid fa-check text-[9px]"></i>
              </span>
            </label>
            <i class="fa-solid ${icon} text-accent w-3.5 text-center flex-shrink-0"></i>
            <span class="font-bold text-[11px] flex-grow truncate">${name}</span>
            <span data-font-label="${id}" class="text-[9px] opacity-60 font-mono flex-shrink-0" dir="ltr">100%</span>
          </div>
          <div class="grid grid-cols-2 gap-2 mt-1.5 items-center">
            <label class="flex items-center gap-1.5 min-w-0" title="حجم خط ${name}">
              <i class="fa-solid fa-text-height text-[10px] opacity-55 flex-shrink-0"></i>
              <input type="range" min="${FONT_MIN}" max="${FONT_MAX}" step="5" value="100"
                     data-widget-font="${id}" class="tv-range" aria-label="حجم خط ${name}">
            </label>
            ${width ? `
              <label class="flex items-center gap-1.5 min-w-0" title="عرض شريط الأدوات">
                <i class="fa-solid fa-arrows-left-right text-[10px] opacity-55 flex-shrink-0"></i>
                <input type="range" min="${DOCK_WIDTH_MIN}" max="${DOCK_WIDTH_MAX}" step="1" value="50"
                       data-dock-width class="tv-range" aria-label="عرض شريط الأدوات">
                <span data-dock-width-label class="text-[9px] opacity-60 font-mono w-7 text-center flex-shrink-0" dir="ltr">50%</span>
              </label>` : `
              <span class="text-[9px] opacity-50 leading-tight">يأخذ المساحة المتبقية تلقائياً</span>`}
          </div>
        </div>`;
    }

    function buildCustomizationControls() {
      const widgetList = $('widgetCustomizationList');
      const dockList = $('dockCustomizationList');
      if (widgetList) setSafeHtml(widgetList, WIDGET_CONTROLS.map(renderWidgetControlRow).join(''));
      if (dockList) setSafeHtml(dockList, DOCK_CONTROLS.map(renderDockControlRow).join(''));

      loadFontScales();
      loadDockSettings();
      syncScaleControls();
      switchSettingsTab('widgets');
    }

    function applyWidgetScale(id, value) {
      const input = document.querySelector(`input[data-widget-scale="${id}"]`);
      const scale = Math.min(200, Math.max(50, Number(value) || 100));

      if (!layoutIsAllowed()) {
        if (input) input.value = '100';
        return;
      }
      if (!ensureCustomLayout() || !layoutData || !layoutData.base[id]) return;

      rememberLayout();
      layoutData.scale[id] = scale;
      layoutData.widgets[id] = scaledLayoutRect(layoutData.base[id], scale);
      saveLayoutData();
      applyLayoutGeometry();
      refreshScaleControl(id);
    }

    function syncLayoutControlsAvailability() {
      const allowed = layoutIsAllowed();
      const note = $('layoutUnavailableNote');
      if (note) note.classList.toggle('hidden', allowed);

      const editBtn = $('layoutEditBtn');
      if (editBtn) {
        editBtn.disabled = !allowed;
        editBtn.classList.toggle('opacity-40', !allowed);
        editBtn.classList.toggle('cursor-not-allowed', !allowed);
      }

      document.querySelectorAll('#widgetCustomizationList input[data-widget-scale]').forEach((input) => {
        input.disabled = !allowed;
      });
      document.querySelectorAll('[data-action="applyLayoutPreset"]').forEach((btn) => {
        btn.disabled = !allowed;
        btn.classList.toggle('opacity-40', !allowed);
        btn.classList.toggle('cursor-not-allowed', !allowed);
      });
    }

    function createLayoutHandles(widget) {
      if (!widget || widget.querySelector('.layout-handle')) return;

      const dragHandle = document.createElement('button');
      dragHandle.type = 'button';
      dragHandle.className = 'layout-handle layout-drag-handle';
      dragHandle.title = 'اسحب لتحريك البطاقة';
      dragHandle.setAttribute('aria-label', 'تحريك البطاقة');
      setSafeHtml(dragHandle, '<i class="fa-solid fa-up-down-left-right"></i>');

      const resizeHandle = document.createElement('button');
      resizeHandle.type = 'button';
      resizeHandle.className = 'layout-handle layout-resize-handle';
      resizeHandle.title = 'اسحب من الزاوية لتكبير أو تصغير البطاقة';
      resizeHandle.setAttribute('aria-label', 'تغيير حجم البطاقة');
      setSafeHtml(resizeHandle, '<i class="fa-solid fa-maximize"></i>');

      dragHandle.addEventListener('pointerdown', (event) => startLayoutPointer(event, widget, 'move'));
      resizeHandle.addEventListener('pointerdown', (event) => startLayoutPointer(event, widget, 'resize'));

      const shape = resizeHandle.cloneNode(false);
      shape.className = 'layout-handle layout-shape-handle';
      shape.title = 'تشكيل البطاقة أفقياً وعمودياً؛ انقر مرتين لاستعادة تناسبها';
      shape.setAttribute('aria-label', shape.title);
      setSafeHtml(shape, '<i class="fa-solid fa-up-right-and-down-left-from-center"></i>');
      shape.addEventListener('pointerdown', event => startLayoutPointer(event, widget, 'shape'));
      shape.addEventListener('dblclick', () => {
        layoutData.widgets[widget.id] = scaledLayoutRect(layoutData.base[widget.id], layoutData.scale[widget.id]);
        applyLayoutGeometry();
        saveLayoutData();
      });
      widget.append(dragHandle, resizeHandle, shape);
    }

    function setLayoutEditing(enabled) {
      const dash = layoutDashboard();
      const toolbar = $('layoutToolbar');
      if (!dash) return;

      if (enabled) {
        if (!layoutIsAllowed()) return;
        closeAllPopovers();
        if (!ensureCustomLayout()) return;
        layoutEditing = true;
        dash.classList.add('layout-editing');
        if (toolbar) toolbar.classList.remove('hidden');
        LAYOUT_WIDGETS.forEach(({ id }) => createLayoutHandles($(id)));
        syncScaleControls();
        syncLayoutControlsAvailability();
      } else {
        layoutEditing = false;
        layoutDrag = null;
        dash.classList.remove('layout-editing');
        if (toolbar) toolbar.classList.add('hidden');
        document.body.style.cursor = '';
        LAYOUT_WIDGETS.forEach(({ id }) => {
          const el = $(id);
          if (el) el.classList.remove('layout-active');
        });
      }
    }

    function startLayoutPointer(event, widget, mode) {
      if (!layoutEditing || !layoutData || !widget) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;

      const rect = layoutData.widgets[widget.id];
      const dash = layoutDashboard();
      if (!rect || !dash) return;

      rememberLayout();
      layoutDrag = {
        id: widget.id,
        mode,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        rect: { ...rect },
        slot: { ...rect },
        startScale: layoutData.scale[widget.id] || 100,
        width: dash.clientWidth || 1,
        moved: false
      };

      widget.classList.add('layout-active');
      try { event.currentTarget.setPointerCapture(event.pointerId); } catch (e) { /* ignore */ }
      document.body.style.cursor = mode === 'move' ? 'move' : 'nwse-resize';
      event.preventDefault();
      event.stopPropagation();
    }

    function onLayoutPointerMove(event) {
      if (!layoutDrag || !layoutData) return;
      if (event.pointerId !== layoutDrag.pointerId) return;

      const dash = layoutDashboard();
      if (!dash) return;

      const width = dash.clientWidth || layoutDrag.width;
      const height = dash.clientHeight || (layoutData && layoutData.relativeToHeight ? 800 : width);
      const useHeight = !!(layoutData && layoutData.relativeToHeight);
      const dx = (event.clientX - layoutDrag.startX) / width;
      const dy = (event.clientY - layoutDrag.startY) / (useHeight ? height : width);

      if (Math.abs(dx) > 0.0005 || Math.abs(dy) > 0.0005) layoutDrag.moved = true;

      let next;
      if (layoutDrag.mode === 'move') {
        next = {
          x: Math.max(0, Math.min(1 - layoutDrag.rect.w, layoutDrag.rect.x + dx)),
          y: Math.max(0, layoutDrag.rect.y + dy),
          w: layoutDrag.rect.w,
          h: layoutDrag.rect.h
        };
      } else if (layoutDrag.mode === 'shape') {
        next = { ...layoutDrag.rect, w: Math.min(1 - layoutDrag.rect.x, Math.max(60 / width, layoutDrag.rect.w + dx)),
          h: Math.max(42 / (useHeight ? height : width), layoutDrag.rect.h + dy) };
      } else {
        const base = layoutData.base[layoutDrag.id];
        const delta = Math.abs(dx / base.w) >= Math.abs(dy / base.h) ? -dx / base.w : dy / base.h;
        const requested = Math.round(layoutDrag.startScale + delta * 100);
        const scale = Math.max(50, Math.min(200, requested));
        layoutData.scale[layoutDrag.id] = scale;
        next = scaledLayoutRect(base, scale);
        refreshScaleControl(layoutDrag.id);
      }

      if (layoutDrag.mode === 'move') {
        const peers = Object.entries(layoutData.widgets).filter(([id]) =>
          id !== layoutDrag.id && !$(id)?.classList.contains('widget-hidden'));
        const bounds = dash.getBoundingClientRect();
        const px = (event.clientX - bounds.left + dash.scrollLeft) / width;
        const py = (event.clientY - bounds.top + dash.scrollTop) / (useHeight ? height : width);
        const target = peers.find(([, r]) => Math.abs(px - r.x - r.w / 2) < r.w * .32 &&
          Math.abs(py - r.y - r.h / 2) < r.h * .32);
        if (target && layoutDrag.moved) {
          const [id, slot] = target;
          layoutData.widgets[id] = layoutData.base[id] = { ...layoutDrag.slot };
          layoutData.scale[id] = 100;
          refreshScaleControl(id);
          layoutData.scale[layoutDrag.id] = 100;
          layoutData.base[layoutDrag.id] = { ...slot };
          next = { ...slot };
          Object.assign(layoutDrag, { slot: { ...slot }, rect: { ...slot }, startX: event.clientX, startY: event.clientY });
        } else {
          const snap = (value, edges, unit) => edges.reduce((best, edge) =>
            Math.abs(edge - value) < Math.min(10 / unit, Math.abs(best - value)) ? edge : best, Infinity);
          const x = snap(next.x, peers.flatMap(([, r]) => [r.x, r.x + r.w + 6 / width, r.x - next.w - 6 / width]), width);
          const yUnit = useHeight ? height : width;
          const y = snap(next.y, peers.flatMap(([, r]) => [r.y, r.y + r.h + 6 / yUnit, r.y - next.h - 6 / yUnit]), yUnit);
          if (Number.isFinite(x)) next.x = Math.max(0, Math.min(1 - next.w, x));
          if (Number.isFinite(y)) next.y = Math.max(0, y);
        }
      }
      layoutData.widgets[layoutDrag.id] = next;
      applyLayoutGeometry();
      event.preventDefault();
    }

    function endLayoutPointer(event) {
      if (!layoutDrag) return;
      if (event && event.pointerId !== undefined && event.pointerId !== layoutDrag.pointerId) return;

      const finished = layoutDrag;
      layoutDrag = null;
      document.body.style.cursor = '';

      const widget = $(finished.id);
      if (widget) widget.classList.remove('layout-active');

      if (finished.moved && layoutData && layoutData.widgets[finished.id]) {
        const current = layoutData.widgets[finished.id];
        if (finished.mode === 'move') {
          const base = layoutData.base[finished.id];
          layoutData.base[finished.id] = { ...base, x: current.x + current.w - base.w, y: current.y };
        }
        saveLayoutData();
        refreshScaleControl(finished.id);
      }
    }

    function resetCustomLayout() {
      rememberLayout();
      setLayoutEditing(false);
      layoutData = null;
      layoutDrag = null;
      store.remove(LAYOUT_STORAGE_KEY);
      store.remove('tv_previous_layout');
      layoutDashboard()?.classList.remove('previous-layout');

      const dash = layoutDashboard();
      if (dash) {
        dash.classList.remove('custom-layout', 'layout-editing');
        dash.scrollTop = 0;
      }
      clearLayoutInlineGeometry();
      syncScaleControls();
    }

    function setupLayoutCustomization() {
      layoutDashboard().classList.toggle('previous-layout', store.get('tv_previous_layout') === '1');
      loadLayoutData();
      for (const button of document.querySelectorAll('[data-action="applyLayoutPreset"]')) {
        const geometry = generateSmartPresetGeometry(button.dataset.arg);
        if (!geometry) continue;
        const preview = document.createElement('span');
        preview.className = 'layout-preview';
        preview.setAttribute('aria-hidden', 'true');
        for (const rect of Object.values(geometry)) {
          const cell = document.createElement('i');
          cell.style.left = rect.x * 100 + '%';
          cell.style.top = rect.y * 100 + '%';
          cell.style.width = rect.w * 100 + '%';
          cell.style.height = rect.h * 100 + '%';
          preview.append(cell);
        }
        button.prepend(preview);
      }
      syncLayoutControlsAvailability();
      syncLayoutState();
      syncScaleControls();

      document.addEventListener('pointermove', onLayoutPointerMove, { passive: false });
      document.addEventListener('pointerup', endLayoutPointer);
      document.addEventListener('pointercancel', endLayoutPointer);

      window.addEventListener('resize', () => {
        clearTimeout(layoutResizeTimer);
        layoutResizeTimer = setTimeout(() => {
          syncLayoutControlsAvailability();
          syncLayoutState();
        }, 120);
      });

      const dash = layoutDashboard();
      if (dash && window.ResizeObserver) {
        let lastWidth = Math.round(dash.clientWidth);
        let lastHeight = Math.round(dash.clientHeight);
        new ResizeObserver(() => {
          const width = Math.round(dash.clientWidth);
          const height = Math.round(dash.clientHeight);
          if (width === lastWidth && height === lastHeight) return;
          lastWidth = width;
          lastHeight = height;
          syncLayoutState();
        }).observe(dash);
      }

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (layoutData && layoutIsAllowed()) applyLayoutGeometry();
        }).catch(() => {});
      }
    }

