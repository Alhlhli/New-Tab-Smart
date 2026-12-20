    // --- 17. MAIN LOOP & INITIALIZER ---
    let renderedDateKey = '';
    let mainTickTimer = null;

    // Extension alarms handle hidden tabs. Standalone pages retain the fallback timer.
    function tick() {
      if (mainTickTimer) {
        clearTimeout(mainTickTimer);
        mainTickTimer = null;
      }
      const hidden = document.hidden;
      if (hidden && hasChromeStorage) return;
      try {
        const now = new Date();
        if (!hidden) {
          renderClock(now);
        }
        renderPrayers(now);
        if (hidden) return;
        syncTimeAdhkar(now);
        renderFastingBadge(now);
        dailyTools.refresh(now);

        const dateKey = localDateKey(now);
        if (dateKey !== renderedDateKey) {
          renderedDateKey = dateKey;
          renderDates(now);
          syncTasbihCounters();
        }

        if (now.getHours() !== lastDhikrHour) {
          lastDhikrHour = now.getHours();
          if (activeAdhkarPeriod === 'general') {
            setQuickDhikr(lastDhikrHour);
          }
        }
      } finally {
        const delay = hidden ? 5000 : (1000 - (Date.now() % 1000) + 5);
        mainTickTimer = setTimeout(tick, delay);
      }
    }

    document.addEventListener('visibilitychange', () => {
      document.body.classList.toggle('tab-hidden', document.hidden);
      if (document.hidden && hasChromeStorage) clearTimeout(mainTickTimer);
      if (!document.hidden) {
        tick();
        // حدّث حالة سورة الكهف والطقس عند العودة من الخلفية؛ جلب الطقس
        // يحترم مدة صلاحية الذاكرة المؤقتة ولا يطلب الشبكة إن كانت البيانات حديثة.
        updateKahfVisibility();
        try { checkDailyTasksReset(); } catch (e) {}
        fetchWeather();
      }
    });

    // كل الأزرار تعتمد على data-action بدل onclick المضمّن، وتُربط بمستمع واحد
    const ACTIONS = {
      togglePopover, closeAllPopovers, displayRandomAyah,
      nextQuickDhikr, toggleAdhkarMode, incrementDhikrCounter, incrementTasbih, resetTasbih, setTasbihZikr,
      setThemePreset, addNewTask, addPinnedTask, toggleTask, deleteTask, toggleTasksExpand,
      setTaskFilter, toggleNewTaskOptions, selectNewTaskPriority, toggleTasksPinned,
      startEditTask, cancelEditTask, saveEditTask, moveTaskUp, moveTaskDown,
      toggleTaskSubtasks, addSubtask, toggleSubtask, deleteSubtask, clearCompletedTasks,
      startLayoutEditing: () => setLayoutEditing(true),
      finishLayoutEditing: () => setLayoutEditing(false),
      undoLayoutChange, resetCustomLayout, switchSettingsTab, applyLayoutPreset, swapDocks,
      searchCityOnline, nextClockStyle, exportSettings, importSettings,
      chooseAdhanFile, testAdhan, removeAdhanFile,
      toggleAyahAudio, chooseRemindFile, testRemind, removeRemindFile,
      showAllDockItems, resetDockOrder, dismissPrayerNotice,
      resetPreferences, resetAllSettings, uiScaleUp, uiScaleDown, togglePomodoro, pomodoroNext, pomodoroReset, openFocus, closeFocus, focusRingClick, resetTasbihWird, resetPrayerAdvanced, focusFullscreen,
      focusSetMode, focusAdjust, clearScratchpad,
      toggleAdhanNotify, setRamadanOffset, kahfToggle, kahfPlayReciter, toggleViewMode,
      shareCardImage, downloadSharedCard, copySharedCard, triggerNativeShareCard, detectUserLocationGps, openSmartStoreModal, shareExtension, copyCalendarDate
    };

    // --- 18. بحث قوقل العلوي (بين الزرّين) ---
    function setupGoogleSearch() {
      const form = $('googleSearchBar');
      const input = $('googleSearchInput');
      if (!form || !input) return;
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = input.value.trim();
        if (!query) { input.focus(); return; }
        // استخدام واجهة Chrome/Browser Search API الرسمية لاحترام محرّك البحث الافتراضي الذي اختاره المستخدم
        const disposition = openLinksMode === 'same' ? 'CURRENT_TAB' : 'NEW_TAB';
        const searchApi = (typeof chrome !== 'undefined' && chrome.search && typeof chrome.search.query === 'function')
          ? chrome.search
          : (typeof browser !== 'undefined' && browser.search && typeof browser.search.query === 'function' ? browser.search : null);
        if (searchApi) {
          searchApi.query({ text: query, disposition });
        } else if (!hasChromeStorage) {
          const url = new URL('https://www.google.com/search');
          url.searchParams.set('q', query);
          window.open(url, openLinksMode === 'same' ? '_self' : '_blank', 'noopener');
        }
        input.value = '';
        input.blur();
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { input.value = ''; input.blur(); }
      });
    }

    // --- 19. حجم الواجهة العام: تكبير محتوى كل البطاقات مع الحفاظ عليها ---
    const UI_SCALE_KEY = 'tv_ui_scale';
    let uiScale = 100;

    function applyUiScale(scale, { persist = true } = {}) {
      uiScale = Math.min(150, Math.max(80, Math.round(Number(scale) || 100)));
      const root = document.documentElement;
      if (uiScale === 100) {
        root.style.removeProperty('--ui-scale');
        root.removeAttribute('data-ui-scale');
      } else {
        // معامل محتوى موحّد: خطوط وأيقونات كل البطاقات تكبر وتظل الأطوار ثابتة
        root.style.setProperty('--ui-scale', String(uiScale / 100));
        root.setAttribute('data-ui-scale', '1');
      }
      const label = $('uiScaleLabel');
      if (label) label.textContent = `${uiScale}%`;
      const status = $('uiScaleHint');
      if (status) {
        status.textContent = uiScale === 100
          ? 'الحجم الافتراضي.'
          : (uiScale > 100
            ? `محتوى البطاقات مُكبَّر إلى ${uiScale}% مع بقاء أماكنها — وإن امتلأ اللوح يمكن تمريره.`
            : `محتوى البطاقات مُصغَّر إلى ${uiScale}% — يمنح مساحة أوسع.`);
      }
      if (persist) store.set(UI_SCALE_KEY, String(uiScale));
    }

    function loadUiScale() {
      applyUiScale(Number(store.get(UI_SCALE_KEY, '100')), { persist: false });
    }

    function uiScaleUp() { applyUiScale(uiScale + 10); }
    function uiScaleDown() { applyUiScale(uiScale - 10); }

    // --- 20. مؤقت التركيز (Pomodoro) — تحكم كامل، يعمل بالطابع الزمني ويستمر بين التبويبات ---
    const FOCUS_KEY = 'tv_focus_v2';
    const { defaults: FOCUS_DEFAULTS, clamp: clampFocusValue } = NewTabFocus;
    const FOCUS_LABELS = { focus: 'تركيز', short: 'استراحة قصيرة', long: 'استراحة طويلة' };
    const RING_LEN = 2 * Math.PI * 44;
    let focusCfg = Object.assign({}, FOCUS_DEFAULTS);
    let focusRun = null;
    let focusTimerId = null;
    let focusBaseTitle = document.title;

    const tr = (text) => (window.I18N ? window.I18N.t(text) : text);

    function newFocusRun(mode = 'focus', round = 1) {
      return NewTabFocus.createRun(focusCfg, focusRun, mode, round);
    }

    function saveFocus() {
      store.setJSON(FOCUS_KEY, { cfg: focusCfg, run: focusRun });
    }

    function loadFocus() {
      const saved = store.getJSON(FOCUS_KEY, null);
      if (saved && saved.cfg) {
        ['focus', 'short', 'long', 'rounds'].forEach((k) => { focusCfg[k] = clampFocusValue(k, saved.cfg[k]); });
        ['autoStart', 'titleTime', 'dimRest'].forEach((k) => {
          focusCfg[k] = typeof saved.cfg[k] === 'boolean' ? saved.cfg[k] : FOCUS_DEFAULTS[k];
        });
      }
      const r = saved && saved.run;
      if (r && FOCUS_LABELS[r.mode] && ['idle', 'running', 'paused'].includes(r.status)) {
        focusRun = {
          mode: r.mode, round: Math.min(focusCfg.rounds, Math.max(1, Number(r.round) || 1)),
          status: r.status, endTs: Number(r.endTs) || 0,
          remainingMs: Math.max(0, Number(r.remainingMs) || focusCfg[r.mode] * 60000),
          totalMs: Math.max(60000, Number(r.totalMs) || focusCfg[r.mode] * 60000),
          day: r.day || localDateKey(), doneToday: Number(r.doneToday) || 0, doneMinutes: Number(r.doneMinutes) || 0
        };
      } else {
        focusRun = newFocusRun();
      }
      if (focusRun.day !== localDateKey()) {
        focusRun.day = localDateKey(); focusRun.doneToday = 0; focusRun.doneMinutes = 0;
      }
    }

    function focusRemainingMs() {
      if (focusRun.status === 'running') return Math.max(0, focusRun.endTs - Date.now());
      return focusRun.remainingMs;
    }

    function fmtFocus(ms) {
      const sec = Math.ceil(ms / 1000);
      return `${pad2(Math.floor(sec / 60))}:${pad2(sec % 60)}`;
    }

    function setRing(el, fraction) {
      if (!el) return;
      el.style.strokeDasharray = String(RING_LEN);
      el.style.strokeDashoffset = String(RING_LEN * (1 - Math.min(1, Math.max(0, fraction))));
    }

    function dotsHtml() {
      let html = '';
      for (let i = 1; i <= focusCfg.rounds; i++) {
        const cls = i < focusRun.round ? 'done' : (i === focusRun.round && focusRun.mode === 'focus' ? 'now' : '');
        html += `<span class="pomo-dot ${cls}"></span>`;
      }
      return html;
    }

    let lastFocusDotsKey = '';
    function renderPomodoro() {
      if (!focusRun) return;
      const ms = focusRemainingMs();
      const running = focusRun.status === 'running';
      const text = fmtFocus(ms);
      const frac = focusRun.totalMs ? ms / focusRun.totalMs : 0;
      const label = FOCUS_LABELS[focusRun.mode];

      const widget = $('pomodoroWidget');
      if (widget) {
        widget.dataset.mode = focusRun.mode;
        widget.classList.toggle('is-running', running);
      }
      const ringEl = $('pomodoroRing');
      if (ringEl) {
        const ringTitle = tr(focusCfg.dimRest ? (focusDimOn ? 'اضغط لإلغاء التعتيم' : 'اضغط لتعتيم بقية اللوحة') : 'وضع التركيز الكامل');
        if (ringEl.title !== ringTitle) ringEl.title = ringTitle;
      }
      const display = $('pomodoroDisplay');
      if (display && display.textContent !== text) display.textContent = text;
      const modeLabel = $('pomodoroModeLabel');
      if (modeLabel && modeLabel.dataset.mode !== focusRun.mode) {
        modeLabel.dataset.mode = focusRun.mode;
        modeLabel.textContent = label;
      }
      setRing($('pomodoroBar'), frac);
      const icon = $('pomodoroToggleIcon');
      const iconCls = running ? 'fa-solid fa-pause' : 'fa-solid fa-play';
      if (icon && icon.className !== iconCls) icon.className = iconCls;
      const tbtn = $('pomodoroToggleBtn');
      if (tbtn) tbtn.title = tr(running ? 'إيقاف مؤقت' : (focusRun.status === 'paused' ? 'استئناف' : 'ابدأ'));

      const dKey = `${focusCfg.rounds}-${focusRun.round}-${focusRun.mode}`;
      if (dKey !== lastFocusDotsKey) {
        lastFocusDotsKey = dKey;
        const html = dotsHtml();
        const d1 = $('pomodoroDots'); if (d1) setSafeHtml(d1, html);
        const d2 = $('focusDots'); if (d2) setSafeHtml(d2, html);
      }

      // اللوحة الكاملة
      const overlay = $('focusOverlay');
      if (overlay && !overlay.classList.contains('hidden')) {
        $('focusPanel').dataset.mode = focusRun.mode;
        $('focusBig').textContent = text;
        setRing($('focusBar'), frac);
        const fi = $('focusToggleIcon');
        if (fi) fi.className = iconCls;
        const fb = $('focusToggleBtn'); if (fb) {
          fb.title = tr(running ? 'إيقاف مؤقت' : (focusRun.status === 'paused' ? 'استئناف' : 'ابدأ'));
          $('focusToggleText').textContent = fb.title;
        }
        document.querySelectorAll('[data-focus-tab]').forEach((b) => b.classList.toggle('is-active', b.dataset.focusTab === focusRun.mode));
        const sl = $('focusSessionLabel');
        if (sl) {
          const v = tr(focusRun.mode === 'focus' ? 'الجلسة' : label);
          const sessionText = focusRun.mode === 'focus' ? `${v} ${focusRun.round} / ${focusCfg.rounds}` : v;
          if (sl.textContent !== sessionText) sl.textContent = sessionText;
        }
        $('focusStatSessions').textContent = String(focusRun.doneToday);
        $('focusStatMinutes').textContent = String(focusRun.doneMinutes);
      }

      // عنوان التبويب
      if (running && focusCfg.titleTime) {
        document.title = `${text} · ${tr(label)}`;
      } else if (document.title !== focusBaseTitle) {
        document.title = focusBaseTitle;
      }
    }

    function focusTick() {
      if (!focusRun) return;
      if (focusRun.status === 'running' && Date.now() >= focusRun.endTs) {
        finishFocusSession(false);
      }
      if (!document.hidden || (focusRun && focusRun.status === 'running' && focusCfg.titleTime)) {
        renderPomodoro();
      }
    }

    function ensureFocusTimer() {
      if (!document.hidden && focusRun && focusRun.status === 'running') {
        if (!focusTimerId) focusTimerId = setInterval(focusTick, 1000);
      } else if (focusTimerId) {
        clearInterval(focusTimerId);
        focusTimerId = null;
      }
    }

    function startFocus() {
      if (focusCfg.dimRest) setFocusDim(true);
      const ms = focusRun.remainingMs > 0 ? focusRun.remainingMs : focusCfg[focusRun.mode] * 60000;
      focusRun.remainingMs = ms;
      focusRun.endTs = Date.now() + ms;
      focusRun.status = 'running';
      saveFocus();
      ensureFocusTimer();
    }

    function pauseFocus() {
      focusRun.remainingMs = Math.max(0, focusRun.endTs - Date.now());
      focusRun.status = 'paused';
      saveFocus();
      setFocusDim(false);
      ensureFocusTimer();
    }

    function togglePomodoro() {
      if (!focusRun) return;
      if (focusRun.status === 'running') pauseFocus(); else startFocus();
      renderPomodoro();
    }

    function pomodoroReset() {
      const ms = focusCfg[focusRun.mode] * 60000;
      focusRun.status = 'idle'; focusRun.endTs = 0; focusRun.remainingMs = ms; focusRun.totalMs = ms;
      saveFocus();
      setFocusDim(false);
      ensureFocusTimer();
      renderPomodoro();
    }

    function focusSetMode(mode) {
      if (!FOCUS_LABELS[mode]) return;
      setFocusDim(false);
      const keepRound = focusRun.round;
      focusRun = newFocusRun(mode, keepRound);
      saveFocus();
      ensureFocusTimer();
      renderPomodoro();
    }

    function focusAdjust(deltaMin) {
      const delta = Number(deltaMin) * 60000;
      if (!Number.isFinite(delta)) return;
      const cur = focusRemainingMs();
      const next = Math.min(180 * 60000, Math.max(60000, cur + delta));
      if (focusRun.status === 'running') focusRun.endTs = Date.now() + next;
      focusRun.remainingMs = next;
      if (next > focusRun.totalMs) focusRun.totalMs = next;
      saveFocus();
      renderPomodoro();
    }

    // الانتقال إلى المرحلة التالية (انتهاء الجلسة أو تخطّيها)
    function finishFocusSession(skipped) {
      // تبويبات متعددة: إن عالجها تبويب آخر فنكتفي بتبنّي حالته
      const stored = store.getJSON(FOCUS_KEY, null);
      if (!skipped && stored && stored.run && (stored.run.status !== 'running' || stored.run.endTs !== focusRun.endTs)) {
        loadFocus();
        renderPomodoro();
        return;
      }
      const finished = focusRun.mode;
      const announce = !skipped && NewTabAlertTiming.isFresh(focusRun.endTs);
      focusRun = NewTabFocus.finish(focusCfg, focusRun, skipped);

      if (announce) {
        if (alertsEnabled()) showNoticeToast(
          finished === 'focus' ? 'انتهت جلسة التركيز — استرح الآن.' : 'انتهت الاستراحة — هيا نعود لجلسة تركيز جديدة!',
          finished === 'focus' ? 'fa-hourglass-start' : 'fa-brain', 60000
        );
      }
      saveFocus();
      setFocusDim(focusRun.status === 'running' && focusCfg.dimRest);
      ensureFocusTimer();
    }

    function pomodoroNext() {
      finishFocusSession(true);
      renderPomodoro();
    }

    // تعتيم بقية اللوحة: يُفعَّل بالضغط على حلقة المؤقت ويُلغى بالضغط عليها مجدداً أو Esc
    let focusDimOn = false;
    function setFocusDim(on) {
      focusDimOn = Boolean(on) && focusCfg.dimRest;
      document.body.classList.toggle('focus-dim', focusDimOn);
      renderPomodoro();
    }

    function focusRingClick() {
      if (focusCfg.dimRest) setFocusDim(!focusDimOn);
      else openFocus();
    }

    function openFocus() {
      const o = $('focusOverlay');
      if (!o) return;
      closeAllPopovers();
      o.classList.remove('hidden');
      syncFocusInputs();
      renderPomodoro();
    }

    function closeFocus() {
      const o = $('focusOverlay');
      if (!o) return;
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      o.classList.add('hidden');
    }

    function focusFullscreen() {
      const o = $('focusOverlay');
      if (!o) return;
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else if (o.requestFullscreen) o.requestFullscreen().catch(() => {});
    }

    function syncFocusInputs() {
      document.querySelectorAll('[data-focus-cfg]').forEach((el) => {
        const k = el.dataset.focusCfg;
        if (el.type === 'checkbox') el.checked = Boolean(focusCfg[k]);
        else if (document.activeElement !== el) el.value = String(focusCfg[k]);
      });
    }

    function onFocusCfgChange(el) {
      const k = el.dataset.focusCfg;
      if (el.type === 'checkbox') {
        focusCfg[k] = el.checked;
      } else {
        focusCfg[k] = clampFocusValue(k, el.value);
        el.value = String(focusCfg[k]);
        // إن كان المؤقت متوقفاً على نفس المرحلة نحدّث مدته فوراً
        if (focusRun.status === 'idle') {
          if (k === focusRun.mode) { focusRun.remainingMs = focusRun.totalMs = focusCfg[k] * 60000; }
          if (k === 'rounds') focusRun.round = Math.min(focusRun.round, focusCfg.rounds);
        }
      }
      saveFocus();
      if (k === 'dimRest' && !focusCfg.dimRest) setFocusDim(false);
      syncFocusInputs();
      lastFocusDotsKey = '';
      renderPomodoro();
    }

    function setupPomodoro() {
      loadFocus();
      // إن انتهت جلسة أثناء إغلاق الصفحة
      if (focusRun.status === 'running' && Date.now() >= focusRun.endTs) finishFocusSession(false);
      syncFocusInputs();
      ensureFocusTimer();
      if (focusRun.status === 'running' && focusCfg.dimRest) setFocusDim(true);
      renderPomodoro();

      document.addEventListener('change', (e) => {
        const el = e.target;
        if (el && el.matches && el.matches('[data-focus-cfg]')) onFocusCfgChange(el);
      });
      // مزامنة بين تبويبات متعددة
      store.subscribe(FOCUS_KEY, () => {
        loadFocus();
        ensureFocusTimer();
        if (focusRun.status !== 'running') setFocusDim(false);
        syncFocusInputs();
        lastFocusDotsKey = '';
        renderPomodoro();
      });
      const ring = document.querySelector('.pomo-ring');
      if (ring) ring.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); focusRingClick(); }
      });
      // اختصارات اللوحة الكاملة (تُلتقط قبل اختصارات الصفحة)
      document.addEventListener('keydown', (e) => {
        const o = $('focusOverlay');
        if (!o || o.classList.contains('hidden')) return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const typing = e.target && e.target.matches && e.target.matches('input[type="number"], input[type="text"], textarea, select');
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeFocus(); return; }
        e.stopPropagation();
        if (typing) return;
        const k = e.key.toLowerCase();
        if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); togglePomodoro(); }
        else if (k === 'r') pomodoroReset();
        else if (k === 's') pomodoroNext();
        else if (k === 'f') focusFullscreen();
      }, true);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && focusDimOn) setFocusDim(false);
      });
      o_backdropClose();
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) focusTick();
        ensureFocusTimer();
      });
    }

    function o_backdropClose() {
      const o = $('focusOverlay');
      if (o) o.addEventListener('mousedown', (e) => { if (e.target === o) closeFocus(); });
    }

    // --- 21. المفكرة السريعة (Scratchpad) بجانب قائمة المهام ---
    const SCRATCH_KEY = 'tv_scratchpad';

    function setupScratchpad() {
      const area = $('scratchArea');
      if (!area) return;
      area.value = store.get(SCRATCH_KEY, '');
      area.addEventListener('input', () => store.set(SCRATCH_KEY, area.value.slice(0, 20000)));
    }

    function clearScratchpad() {
      const area = $('scratchArea');
      if (area) area.value = '';
      store.remove(SCRATCH_KEY);
      showNoticeToast('تم مسح المفكرة.', 'fa-eraser', 4000);
    }

    // --- 22. إرجاع الإعدادات الافتراضية لكل شيء ---
    let resetArmTimer = null;

    async function resetPreferences(group) {
      const appearance = ['tv_theme_preset', 'tv_custom_color', CLOCK_STYLE_KEY, CLOCK_NUMERALS_KEY,
        CLOCK_ART_KEY, CLOCK_LITE_MARKS_KEY, DATE_FOCUS_KEY, ...VIEW_KEYS, 'tv_ui_scale', FONT_SCALES_KEY];
      const alerts = [ADHAN_ENABLED_KEY, ADHAN_NOTIFY_KEY, ADHAN_VOLUME_KEY, ADHAN_SOURCE_KEY, ALERTS_KEY,
        REMIND_ENABLED_BEFORE_KEY, REMIND_ENABLED_AFTER_KEY, REMIND_TONE_KEY, REMIND_VOLUME_KEY,
        REMIND_HOURLY_KEY, REMIND_HOURLY_TONE_KEY];
      const personal = new Set(['tv_tasks_data', 'tv_scratchpad', 'tv_tasks_last_reset', 'tv_daily_tasbih',
        'tv_big_tasbih', 'tv_tasbih_reset_mode', 'tv_focus_task', ADHKAR_PROGRESS_KEY, 'tv_custom_city', 'tv_active_city', 'tv_focus_v2', 'tv_lang']);
      const choices = { appearance, alerts, preferences: [...BACKUP_KEYS.filter(key => !personal.has(key)), ...dailyTools.preferenceKeys] };
      if (!Object.hasOwn(choices, group) || !confirm(tr('تأكيد استعادة الخيارات المحددة؟'))) return;
      if (await store.removeMany(choices[group])) location.reload();
    }

    async function resetAllSettings() {
      const btn = $('resetAllBtn');
      const label = $('resetAllBtnLabel');
      if (!btn || !label) return;
      if (btn.dataset.armed !== '1') {
        btn.dataset.armed = '1';
        label.textContent = 'اضغط مرة أخرى للتأكيد';
        btn.classList.add('animate-pulse');
        resetArmTimer = setTimeout(() => {
          btn.dataset.armed = '0';
          label.textContent = 'إرجاع كل الإعدادات الافتراضية';
          btn.classList.remove('animate-pulse');
        }, 6000);
        return;
      }
      clearTimeout(resetArmTimer);
      const keys = [];
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && key.startsWith('tv_')) keys.push(key);
        }
      } catch (error) {
        console.warn('[New Tab Smart] Could not enumerate legacy settings:', error);
      }

      const removed = await store.removeMany(keys);
      if (!removed) {
        showNoticeToast('تعذر تأكيد حذف الإعدادات من التخزين. لم تتم إعادة تحميل الصفحة.', 'fa-triangle-exclamation', 8000);
        return;
      }
      localStorage.removeItem('newTabGuideOpenCount');
      try { await fileDb.clear(); }
      catch (error) { console.warn('[New Tab Smart] Could not clear custom audio files:', error); }
      showNoticeToast('أُرجعت الإعدادات الافتراضية، جارٍ إعادة تحميل الصفحة...', 'fa-rotate-left', 8000);
      setTimeout(() => location.reload(), 400);
    }

    // --- 23. إشعارات المتصفح قبل الصلاة بـ 5 دقائق ---
    const NOTIFY_5MIN_KEY = 'tv_notify_before_5m_last';
    let adhanNotifyEnabled = false;

    function hasExtNotifications() {
      return typeof chrome !== 'undefined' && Boolean(chrome.notifications && chrome.notifications.create);
    }

    function canUseNotifications() {
      return 'Notification' in window || hasExtNotifications();
    }

    function showDesktopNotification(title, body, id = `smart-newtab-${Date.now()}`) {
      if (!alertsEnabled() || !adhanNotifyEnabled || !canUseNotifications()) return;
      if (hasExtNotifications()) {
        try {
          chrome.notifications.create(id, {
            type: 'basic',
            iconUrl: chrome.runtime.getURL('icons/icon-128.png'),
            title: tr(title),
            message: tr(body)
          });
          return;
        } catch (e) {}
      }
      if ('Notification' in window && Notification.permission === 'granted') {
        const options = { body: tr(body), icon: 'icons/icon-128.png', dir: I18N.dir(), lang: I18N.lang(), tag: id };
        // On mobile, notifications are delivered through the active web app worker.
        if (navigator.serviceWorker?.controller) {
          navigator.serviceWorker.getRegistration().then(registration => registration?.showNotification(tr(title), options))
            .catch(error => console.warn('[New Tab Smart] Notification unavailable', error));
        } else {
          try { new Notification(tr(title), options); }
          catch (error) { console.warn('[New Tab Smart] Notification unavailable', error); }
        }
      }
    }

    function syncAdhanNotifyButton() {
      const btnText = $('adhanNotifyBtnText');
      const status = $('adhanNotifyStatus');
      let btnLabel = 'تفعيل';
      let statusText = 'الإشعارات موقوفة.';
      if (!alertsEnabled()) {
        statusText = tr('التنبيهات موقوفة من المفتاح العام.');
      } else if (!canUseNotifications()) {
        btnLabel = 'غير مدعوم';
        statusText = 'المتصفح لا يدعم إشعارات النظام (استخدم تنبيه ربع الساعة بالبدل).';
      } else if (!hasExtNotifications() && Notification.permission === 'denied') {
        btnLabel = 'محجوب';
        statusText = 'الحُجب من إعدادات الموقع في المتصفح — فعّله من أيقونة القفل في شريط العنوان.';
      } else if (hasExtNotifications() || Notification.permission === 'granted') {
        if (adhanNotifyEnabled) { btnLabel = 'مفعّل ✓'; statusText = 'سنُنبّهك قبل كل صلاة بـ 5 دقائق (الشروق مسنثنى).'; }
      }
      if (btnText) btnText.textContent = btnLabel;
      if (status) status.textContent = statusText;
    }

    async function toggleAdhanNotify() {
      if (!alertsEnabled() || !canUseNotifications()) { syncAdhanNotifyButton(); return; }
      if (!hasExtNotifications() && Notification.permission === 'default') {
        const perm = await Notification.requestPermission();
        if (perm !== 'granted') {
          syncAdhanNotifyButton();
          showNoticeToast('لم تُمنح صلاحية الإشعارات — المستخدم رفض الطلب.', 'fa-bell-slash', 6000);
          return;
        }
      }
      adhanNotifyEnabled = !adhanNotifyEnabled;
      store.set(ADHAN_NOTIFY_KEY, adhanNotifyEnabled ? '1' : '0');
      if (adhanNotifyEnabled) {
        showDesktopNotification('تم تفعيل إشعارات الصلاة', 'سنُنبّهك قبل كل صلاة بـ 5 دقائق بإذن الله.');
        showNoticeToast('الإشعارات مفعّلة: تنبيه قبل كل صلاة بـ 5 دقائق.', 'fa-bell', 6000);
      } else {
        showNoticeToast('أُوقفت إشعارات الصلاة.', 'fa-bell-slash', 5000);
      }
      syncAdhanNotifyButton();
    }

    function setupAdhanNotifications() {
      adhanNotifyEnabled = store.get(ADHAN_NOTIFY_KEY, '0') === '1';
      syncAdhanNotifyButton();
    }

    // تنبيه 5 دقائق كخطوة إضافية داخل حلقة التذكير (تعمل والإشعارات مفعّلة فقط)
    function checkAdhanNotify5min(next, nowTs) {
      if (hasChromeStorage || !adhanNotifyEnabled || !next || PRAYERS[next.index].key === 'sunrise') return;
      const marker = `${activeCityKey}|n5|${next.ts}`;
      const due = NewTabAlertTiming.isPrayerReminderFresh(next.ts - 5 * 60 * 1000, nowTs);
      if (!due || store.get(NOTIFY_5MIN_KEY) === marker) return;
      store.set(NOTIFY_5MIN_KEY, marker);
      const when = new Date(next.ts).toLocaleTimeString(I18N.lang() === 'ar' ? 'ar-SA' : I18N.locale(), { hour: '2-digit', minute: '2-digit' });
      showDesktopNotification(`بقيت 5 دقائق لصلاة ${entryPrayerName(next)}`, `الأذان عند ${when} — استعد للصلاة.`, `pre5-${next.ts}`);
    }

    // --- 24. اختصارات لوحة المفاتيح وتلميحاتها ---
    const SHORTCUT_HINTS_KEY = 'tv_shortcut_hints';
    const SHORTCUTS_ENABLED_KEY = 'tv_shortcuts_enabled';

    function isShortcutsEnabled() {
      return store.get(SHORTCUTS_ENABLED_KEY, '1') === '1';
    }

    function applyShortcutsEnabledPref(enabled) {
      const sToggle = $('shortcutsEnabledToggle');
      if (sToggle && sToggle.checked !== enabled) sToggle.checked = enabled;
      const pToggle = $('shortcutsPopoverEnabledToggle');
      if (pToggle && pToggle.checked !== enabled) pToggle.checked = enabled;
    }

    function toggleViewMode() {
      $('calmModeToggle').click();
      triggerHaptic(25);
    }

    function setupViewMode() {
      const smallScreen = matchMedia('(max-width: 640px), (max-width: 960px) and (pointer: coarse)');
      const deviceScreen = matchMedia('(max-width: 1023px)');
      const preferences = () => smallScreen.matches || (mobileDevice && deviceScreen.matches)
        ? MOBILE_VIEW : DESKTOP_VIEW;
      const compact = $('compactLabelsToggle');
      const calm = $('calmModeToggle');
      const button = $('viewModeBtn');
      const label = button.querySelector('.vm-label');

      function apply() {
        const keys = preferences();
        const mobile = keys === MOBILE_VIEW;
        document.body.classList.toggle('mobile-layout', mobile);
        compact.checked = store.get(keys.compact, mobile ? '1' : '0') === '1';
        calm.checked = store.get(keys.mode, mobile ? 'calm' : 'full') === 'calm';
        document.body.classList.toggle('compact-labels', compact.checked);
        document.body.classList.toggle('view-mode-calm', calm.checked);
        $('guideCompact').checked = compact.checked;
        $('guideCalm').checked = calm.checked;
        button.title = tr(calm.checked ? 'التبديل إلى الوضع الكامل' : 'التبديل إلى الوضع الهادئ (إخفاء البطاقات الثانوية)');
        button.setAttribute('aria-label', button.title);
        label.textContent = tr(calm.checked ? 'الوضع الكامل' : 'وضع هادئ');
      }

      compact.addEventListener('change', () => {
        store.set(preferences().compact, compact.checked ? '1' : '0');
        apply();
      });
      calm.addEventListener('change', () => {
        store.set(preferences().mode, calm.checked ? 'calm' : 'full');
        apply();
      });
      smallScreen.addEventListener('change', apply);
      if (mobileDevice) deviceScreen.addEventListener('change', apply);
      document.addEventListener('tv-lang-change', apply);
      store.subscribe(VIEW_KEYS, apply);
      apply();
    }

    function hasOpenModalOrPopover() {
      if (document.querySelector('dialog[open], .popover-card:not(.hidden)')) return true;
      for (const id of ['shareCardModal', 'smartStoreModal', 'focusOverlay']) {
        const el = $(id);
        if (el && !el.classList.contains('hidden')) return true;
      }
      return false;
    }
    const SHORTCUT_TITLE_STRIP_RE = /\s*\((?:اختصار|Shortcut|Raccourci)\s*:\s*[^)]+\)\s*/gi;
    const SHORTCUT_ENTER_STRIP_RE = /\s*\(Enter\)\s*/gi;
    const PURE_SHORTCUT_TITLE_RE = /^(?:اضغط\s*\/\s*للبحث السريع|Press\s*\/\s*for quick search|Appuyez sur\s*\/\s*pour rechercher|اختصار التركيز على البحث|Focus search shortcut|Raccourci de recherche)$/i;

    function isShortcutHintsEnabled() {
      return !document.body.classList.contains('hide-shortcut-hints');
    }

    function stripShortcutFromTitle(text) {
      if (!text) return '';
      const trimmed = String(text).trim();
      if (PURE_SHORTCUT_TITLE_RE.test(trimmed)) return '';
      return trimmed
        .replace(SHORTCUT_TITLE_STRIP_RE, ' ')
        .replace(SHORTCUT_ENTER_STRIP_RE, ' ')
        .replace(/\s{2,}/g, ' ')
        .trim();
    }

    function syncShortcutTooltips(enabled) {
      // مزامنة التلميحات المنبثقة عبر محرك الترجمة (إن وُجد) وعلى جميع العناصر ذات title
      document.querySelectorAll('[title], [data-orig-title]').forEach((el) => {
        if (el.closest('#shortcutsPopover')) return;
        const cur = el.getAttribute('title');
        if (enabled) {
          if (el.dataset.origTitle !== undefined) {
            el.setAttribute('title', el.dataset.origTitle);
            delete el.dataset.origTitle;
          }
        } else {
          if (cur !== null) {
            const cleaned = stripShortcutFromTitle(cur);
            if (cleaned !== cur) {
              if (el.dataset.origTitle === undefined) el.dataset.origTitle = cur;
              if (cleaned) el.setAttribute('title', cleaned);
              else el.removeAttribute('title');
            }
          }
        }
      });
    }

    function renderAiDockShortcutBadges() {
      const links = Array.from(document.querySelectorAll('#widgetAiToolsDock a'));
      const hintsOn = isShortcutHintsEnabled();
      let visibleIdx = 0;
      links.forEach((a) => {
        const oldBadge = a.querySelector('.ai-kbd-hint');
        if (oldBadge) oldBadge.remove();
        if (a.classList.contains('dock-item-hidden')) return;
        visibleIdx += 1;
        if (visibleIdx <= 9) {
          const kbd = document.createElement('kbd');
          kbd.className = 'kbd-hint ai-kbd-hint';
          kbd.textContent = String(visibleIdx);
          a.appendChild(kbd);
          const nameSpan = a.querySelector('span');
          const toolName = nameSpan ? nameSpan.textContent.trim() : '';
          const fullTitle = `${toolName} (اختصار: ${visibleIdx})`;
          const translated = (window.I18N && window.I18N.t) ? window.I18N.t(fullTitle) : fullTitle;
          if (hintsOn) {
            delete a.dataset.origTitle;
            a.title = translated;
          } else {
            a.dataset.origTitle = translated;
            a.title = toolName;
          }
        }
      });
    }

    function applyShortcutHintsPref(enabled) {
      document.body.classList.toggle('hide-shortcut-hints', !enabled);
      const toggle = $('shortcutHintsToggle');
      if (toggle && toggle.checked !== enabled) toggle.checked = enabled;
      const popToggle = $('shortcutsPopoverHintsToggle');
      if (popToggle && popToggle.checked !== enabled) popToggle.checked = enabled;
      if (window.I18N && typeof window.I18N.refreshTooltips === 'function') {
        window.I18N.refreshTooltips();
      }
      syncShortcutTooltips(enabled);
      renderAiDockShortcutBadges();
    }

    function setupShortcutHints() {
      const enabled = store.get(SHORTCUT_HINTS_KEY, '1') === '1';
      applyShortcutHintsPref(enabled);

      const bindToggle = (el) => {
        if (!el) return;
        el.checked = enabled;
        el.addEventListener('change', () => {
          const next = el.checked;
          store.set(SHORTCUT_HINTS_KEY, next ? '1' : '0');
          applyShortcutHintsPref(next);
        });
      };
      bindToggle($('shortcutHintsToggle'));
      bindToggle($('shortcutsPopoverHintsToggle'));

      const shortcutsOn = isShortcutsEnabled();
      applyShortcutsEnabledPref(shortcutsOn);
      const bindEnabledToggle = (el) => {
        if (!el) return;
        el.checked = shortcutsOn;
        el.addEventListener('change', () => {
          const next = el.checked;
          store.set(SHORTCUTS_ENABLED_KEY, next ? '1' : '0');
          applyShortcutsEnabledPref(next);
        });
      };
      bindEnabledToggle($('shortcutsEnabledToggle'));
      bindEnabledToggle($('shortcutsPopoverEnabledToggle'));

      const aiDock = $('widgetAiToolsDock');
      if (aiDock && 'MutationObserver' in window) {
        new MutationObserver(() => renderAiDockShortcutBadges()).observe(aiDock, {
          attributes: true, attributeFilter: ['class'], subtree: true
        });
      }
    }

    function openSocialShortcut(shortcutKey) {
      const link = document.querySelector(`#widgetSocialDock a[data-social-shortcut="${shortcutKey}"]`);
      if (link) link.click();
    }

    function setupKeyboardShortcuts() {
      document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const target = e.target;
        if (target && (target.matches && target.matches('input, textarea, select') || (target.isContentEditable))) return;

        const code = e.code || '';
        const key = e.key || '';

        if (target === $('dayOfWeekName') && (code === 'Space' || key === ' ')) return;
        if (document.querySelector('dialog[open]')) return;
        if (key === '?' || key === '؟') {
          e.preventDefault();
          togglePopover('shortcutsPopover');
          return;
        }
        if (e.shiftKey || !isShortcutsEnabled()) return;
        // حماية: تعطيل اختصارات الحرف الواحد أثناء فتح أي نافذة منبثقة لمنع الفتح العرضي
        if (hasOpenModalOrPopover()) return;

        if (key === ' ' || key === 'Spacebar' || code === 'Space') {
          e.preventDefault();
          incrementDhikrCounter();
        } else if (key === '/' || code === 'Slash') {
          const searchInput = $('googleSearchInput');
          if (searchInput) {
            e.preventDefault();
            searchInput.focus();
          }
        } else if (key === 'l' || key === 'L' || code === 'KeyL') {
          togglePopover('tasksPopover');
        } else if (key === 'n' || key === 'N' || code === 'KeyN') {
          togglePopover('scratchPopover');
        } else if (key === 's' || key === 'S' || code === 'KeyS') {
          togglePopover('settingsPopover');
        } else if (key === 'm' || key === 'M' || code === 'KeyM') {
          togglePopover('azkarPopover');
        } else if (key === 'g' || key === 'G' || code === 'KeyG') {
          togglePopover('googlePopover');
        } else if (key === 'c' || key === 'C' || code === 'KeyC') {
          togglePopover('cityPopover');
        } else if (key === 'v' || key === 'V' || code === 'KeyV') {
          togglePopover('themePopover');
        } else if (key === 'a' || key === 'A' || code === 'KeyA') {
          displayRandomAyah();
        } else if (key === 'p' || key === 'P' || code === 'KeyP') {
          toggleAyahAudio();
        } else if (key === 'k' || key === 'K' || code === 'KeyK') {
          kahfToggle();
        } else if (key === 'z' || key === 'Z' || code === 'KeyZ') {
          nextQuickDhikr();
        } else if (key === 'u' || key === 'U' || code === 'KeyU') {
          const fs = $('fullscreenBtn');
          if (fs) fs.click();
        } else if (key === 'f' || key === 'F' || code === 'KeyF') {
          openSocialShortcut('f');
        } else if (key === 'x' || key === 'X' || code === 'KeyX') {
          openSocialShortcut('x');
        } else if (key === 'w' || key === 'W' || code === 'KeyW') {
          openSocialShortcut('w');
        } else if (key === 't' || key === 'T' || code === 'KeyT') {
          openSocialShortcut('t');
        } else if (key === 'e' || key === 'E' || code === 'KeyE') {
          openSocialShortcut('e');
        } else if (key === 'y' || key === 'Y' || code === 'KeyY') {
          openSocialShortcut('y');
        } else if (key === 'd' || key === 'D' || code === 'KeyD') {
          openSocialShortcut('d');
        } else if (key >= '1' && key <= '9') {
          const links = Array.from(document.querySelectorAll('#widgetAiToolsDock a'))
            .filter((a) => !a.classList.contains('dock-item-hidden'));
          const link = links[Number(key) - 1];
          if (link) link.click();
        }
      });
    }


    function setupEventListeners() {
      document.addEventListener('click', (e) => {
        const el = e.target.closest('[data-action]');
        const action = el && ACTIONS[el.dataset.action];
        if (action) action(el.dataset.arg);
      });

      $('widgetAnalogClock').addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          nextClockStyle();
        }
      });

      $('newTaskInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') addNewTask();
      });
      const pinnedTaskInput = $('pinnedTaskInput');
      if (pinnedTaskInput) {
        pinnedTaskInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') addPinnedTask();
        });
      }

      $('citySearchInput').addEventListener('input', (e) => {
        filterCities(e.target.value);
        const results = $('citySearchResults');
        if (results) results.replaceChildren();
      });
      $('citySearchInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          searchCityOnline();
        }
      });

      $('customColorPicker').addEventListener('change', (e) => applyCustomColor(e.target.value));

      const settings = $('settingsPopover');
      if (settings) {
        settings.addEventListener('input', (event) => {
          const target = event.target;
          if (target.matches('input[data-widget-font]')) {
            applyWidgetFontScale(target.dataset.widgetFont, target.value);
          } else if (target.matches('input[data-widget-scale]')) {
            applyWidgetScale(target.dataset.widgetScale, target.value);
          } else if (target.matches('input[data-dock-width]')) {
            setDockWidth(target.value);
          }
        });
      }

      widgetToggles().forEach((chk) => {
        chk.addEventListener('change', () => toggleWidget(chk.id.slice('toggle_'.length), chk.checked));
      });
    }

    // خطوة تهيئة معزولة: فشل أي خطوة لا يعطّل بقية الواجهة والأزرار
    function runStep(step) {
      try { step(); } catch (e) { console.error('init step failed:', e); }
    }


    // --- 26. بطاقة التواصل: تكيّف ذكي مع حجم اللوح وتكبير/تصغير الصفحة ---
    function setupSocialDockFit() {
      const dock = $('widgetSocialDock');
      if (!dock) return;
      let raf = 0;

      function fit() {
        raf = 0;
        const items = Array.from(dock.querySelectorAll('a')).filter((a) => !a.classList.contains('dock-item-hidden'));
        const n = items.length;
        if (!n) return;
        const cs = getComputedStyle(dock);
        const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
        const wfs = parseFloat(dock.style.getPropertyValue('--wfs')) || 1;
        const MAX = Math.round(Math.min(64, 44 * wfs));
        const MIN = 24;
        const gapFor = (size) => Math.max(3, Math.round(size * 0.2));
        // أصغر عرض مريح لعرض كل الأيقونات في سطر واحد: يتقلّص شريط الذكاء ليفسح له المجال
        const COMFY = window.innerWidth >= 1600 ? MAX : 30;
        const needed = Math.ceil(n * COMFY + (n - 1) * gapFor(COMFY) + padX);
        dock.style.minWidth = `min(${needed}px, 100%)`;
        const avail = dock.clientWidth - padX;
        if (avail <= 0) return;
        const fitRow = (count, size) => count * size + (count - 1) * gapFor(size) <= avail;

        let rows = 1;
        let size = MAX;
        while (size > MIN && !fitRow(n, size)) size -= 1;

        if (!fitRow(n, size)) {
          // لا يتسع في سطر واحد: نوزّع على سطرين أو ثلاثة بحجم متوازن
          for (rows = 2; rows <= 3; rows++) {
            const per = Math.ceil(n / rows);
            let s = Math.min(MAX, 34);
            while (s > MIN && !fitRow(per, s)) s -= 1;
            if (fitRow(per, s)) { size = s; break; }
            size = s;
          }
        }
        const scroll = !fitRow(Math.ceil(n / Math.min(rows, 3)), size);
        dock.classList.toggle('is-wrapped', rows > 1 && !scroll);
        dock.classList.toggle('is-scroll', scroll);
        dock.classList.toggle('is-compact', size <= 30);
        dock.style.setProperty('--soc-size', `${size}px`);
        dock.style.setProperty('--soc-gap', `${gapFor(size)}px`);
      }

      const schedule = () => { if (!raf) raf = requestAnimationFrame(fit); };
      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(schedule);
        ro.observe(dock);
        if (dock.parentElement) ro.observe(dock.parentElement);
      }
      window.addEventListener('resize', schedule);               // تكبير/تصغير المتصفح يطلق resize
      if (window.visualViewport) window.visualViewport.addEventListener('resize', schedule);
      new MutationObserver(schedule).observe(dock, { attributes: true, attributeFilter: ['class', 'style'], subtree: true });
      document.addEventListener('tv-lang-change', schedule);
      schedule();
    }

    // --- 27. اللغة: إعادة رسم ما يعتمد على اللغة عند التبديل ---
    function setupLanguage() {
      document.addEventListener('tv-lang-change', () => {
        renderedDateKey = '';
        try { renderDates(new Date()); renderPrayers(new Date()); } catch (e) { /* تُحدَّث عند النبضة التالية */ }
        lastFocusDotsKey = '';
        const ml = $('pomodoroModeLabel'); if (ml) ml.dataset.mode = '';
        renderPomodoro();
        // v1.6.4: ترجمة الآية المعروضة بحسب اللغة الجديدة (أو استرجاع العربية)
        try { applyAyahTranslation(currentAyahItem); } catch (e) { /* لا آية معروضة بعد */ }
        try { applyShortcutHintsPref(isShortcutHintsEnabled()); } catch (e) {}
      });
    }

    // --- 28. شريط الذكاء الذكي (v3.1.1): سحب وترتيب، تمرير بالعجلة والإمساك، وترتيب حسب الاستخدام ---
    const DOCK_ORDER_KEY = 'tv_dock_order_v1';
    const DOCK_USAGE_KEY = 'tv_dock_usage_v1';
    const DOCK_SMART_KEY = 'tv_dock_smart_sort';
    const DOCK_DRAG_THRESHOLD = 6;      // بكسل: أقل حركة تُعدّ سحباً لا نقرة
    const DOCK_LONGPRESS_MS = 320;      // اللمس: الضغط المطوّل يبدأ الترتيب، والسحب السريع يمرّر
    const DOCK_EDGE_ZONE = 44;          // منطقة التمرير التلقائي عند حافتي الشريط أثناء السحب
    const DOCK_FLIP_MS = 190;

    let dockOrder = [];                 // روابط أدوات الذكاء بترتيب المستخدم
    let dockUsage = {};                 // رابط → عدد مرات الفتح
    let dockSmartSort = false;
    let dockDefaultRank = new Map();    // الترتيب الأصلي في الصفحة (للأدوات غير المحفوظة)
    let dockJustDragged = false;

    function dockScroller() { return $('aiToolsScroll'); }
    function dockAnchors() {
      const sc = dockScroller();
      return sc ? Array.from(sc.querySelectorAll(':scope > a')) : [];
    }
    function dockVisibleAnchors() {
      return dockAnchors().filter((a) => !a.classList.contains('dock-item-hidden'));
    }
    function dockHref(a) { return a.getAttribute('href') || ''; }
    function dockIsRtl() { return document.documentElement.dir === 'rtl'; }

    function loadDockSmartState() {
      const savedOrder = store.getJSON(DOCK_ORDER_KEY, null);
      dockOrder = Array.isArray(savedOrder)
        ? savedOrder.filter((x) => typeof x === 'string').slice(0, 200)
        : [];
      const usage = store.getJSON(DOCK_USAGE_KEY, null);
      dockUsage = {};
      if (usage && typeof usage === 'object' && !Array.isArray(usage)) {
        Object.keys(usage).slice(0, 200).forEach((k) => {
          const n = Number(usage[k]);
          if (Number.isFinite(n) && n > 0) dockUsage[k] = Math.min(Math.floor(n), 1000000);
        });
      }
      dockSmartSort = store.get(DOCK_SMART_KEY, '0') === '1';
    }

    function sortedDockAnchors() {
      const rank = new Map(dockOrder.map((href, i) => [href, i]));
      const rankOf = (a) => {
        const k = dockHref(a);
        return rank.has(k) ? rank.get(k) : 100000 + (dockDefaultRank.get(k) || 0);
      };
      return dockAnchors().sort((a, b) => {
        if (dockSmartSort) {
          const diff = (dockUsage[dockHref(b)] || 0) - (dockUsage[dockHref(a)] || 0);
          if (diff) return diff;
        }
        return rankOf(a) - rankOf(b);
      });
    }

    // يطبّق الترتيب المحفوظ (أو الذكي) على عناصر الشريط في الصفحة
    function applyDockOrder() {
      const sc = dockScroller();
      if (!sc) return;
      const wanted = sortedDockAnchors();
      const current = dockAnchors();
      if (wanted.every((a, i) => a === current[i])) return;
      wanted.forEach((a) => sc.appendChild(a));
    }

    // بعد أي تغيير في الترتيب: تحديث القائمة في الإعدادات وشارات الاختصارات 1-9
    function refreshAfterDockReorder() {
      collectDockItems();
      renderDockItemsManager();
      renderAiDockShortcutBadges();
      updateDockEdgeFade();
    }

    function saveDockOrder() {
      dockOrder = dockAnchors().map(dockHref).filter(Boolean);
      store.setJSON(DOCK_ORDER_KEY, dockOrder);
    }

    function setDockSmartSort(on, { silent = false } = {}) {
      dockSmartSort = Boolean(on);
      store.set(DOCK_SMART_KEY, dockSmartSort ? '1' : '0');
      const toggle = $('dockSmartSortToggle');
      if (toggle && toggle.checked !== dockSmartSort) toggle.checked = dockSmartSort;
      if (dockSmartSort) {
        applyDockOrder();
        refreshAfterDockReorder();
        if (!silent) showNoticeToast('الأدوات الأكثر استخداماً ستتقدم في الشريط.', 'fa-wand-magic-sparkles', 5000);
      }
    }

    function resetDockOrder() {
      dockOrder = [];
      dockUsage = {};
      store.remove(DOCK_ORDER_KEY);
      store.remove(DOCK_USAGE_KEY);
      setDockSmartSort(false, { silent: true });
      const sc = dockScroller();
      if (sc) {
        const byDefault = dockAnchors().sort((a, b) => (dockDefaultRank.get(dockHref(a)) || 0) - (dockDefaultRank.get(dockHref(b)) || 0));
        dockFlip(byDefault, () => byDefault.forEach((a) => sc.appendChild(a)));
      }
      refreshAfterDockReorder();
      showNoticeToast('أُعيد ترتيب شريط الذكاء إلى الوضع الافتراضي.', 'fa-rotate-left', 5000);
    }

    function countDockUse(href) {
      if (!href) return;
      dockUsage[href] = Math.min((dockUsage[href] || 0) + 1, 1000000);
      store.setJSON(DOCK_USAGE_KEY, dockUsage);
    }

    // انزلاق ناعم (FLIP): يسجّل المواضع قبل التغيير ثم يحرّك كل عنصر من موضعه القديم إلى الجديد
    function dockFlip(items, mutate) {
      const first = new Map(items.map((a) => [a, a.getBoundingClientRect().left]));
      mutate();
      const moved = [];
      items.forEach((a) => {
        const dx = first.get(a) - a.getBoundingClientRect().left;
        if (Math.abs(dx) < 1) return;
        a.style.transition = 'none';
        a.style.transform = `translateX(${dx}px)`;
        moved.push(a);
      });
      if (!moved.length) return;
      void document.body.offsetWidth; // إجبار إعادة حساب التخطيط قبل بدء الانتقال
      requestAnimationFrame(() => {
        moved.forEach((a) => {
          a.style.transition = `transform ${DOCK_FLIP_MS}ms cubic-bezier(.2,.8,.2,1)`;
          a.style.transform = '';
        });
      });
      setTimeout(() => moved.forEach((a) => { a.style.transition = ''; }), DOCK_FLIP_MS + 60);
    }

    // تظليل حافتي الشريط عند وجود أدوات خارج الإطار (يعمل في الاتجاهين RTL/LTR)
    function updateDockEdgeFade() {
      const sc = dockScroller();
      if (!sc) return;
      const max = sc.scrollWidth - sc.clientWidth;
      positionDockEdgeButtons(max > 1);
      if (max <= 1) {
        // toggle(…, false) لا يعدّل الخاصية إن لم تتغير، فلا يستفز MutationObserver في حلقة
        sc.classList.toggle('fade-l', false);
        sc.classList.toggle('fade-r', false);
        return;
      }
      const fromLeft = dockIsRtl() ? max + sc.scrollLeft : sc.scrollLeft; // المسافة المقطوعة من الحافة اليسرى
      sc.classList.toggle('fade-l', fromLeft > 2);
      sc.classList.toggle('fade-r', max - fromLeft > 2);
      if (dockEdgeBtns) {
        dockEdgeBtns.l.classList.toggle('is-on', fromLeft > 2);
        dockEdgeBtns.r.classList.toggle('is-on', max - fromLeft > 2);
      }
    }

    let dockEdgeBtns = null;
    function positionDockEdgeButtons(scrollable) {
      if (!dockEdgeBtns) return;
      const sc = dockScroller();
      const w = 30;
      dockEdgeBtns.l.style.left = `${sc.offsetLeft + 2}px`;
      dockEdgeBtns.r.style.left = `${sc.offsetLeft + sc.offsetWidth - w - 2}px`;
      if (!scrollable) {
        dockEdgeBtns.l.classList.toggle('is-on', false);
        dockEdgeBtns.r.classList.toggle('is-on', false);
      }
    }

    // أسهم عند طرفي الشريط: المرور بالماوس يمرّر تلقائياً، والنقر يقفز بمقدار أكبر
    function setupDockEdgeButtons() {
      const dock = $('widgetAiToolsDock');
      const sc = dockScroller();
      if (!dock || !sc) return;
      const buildSvg = (d) => {
        const ns = 'http://www.w3.org/2000/svg';
        const el = document.createElementNS(ns, 'svg');
        el.setAttribute('viewBox', '0 0 24 24');
        el.setAttribute('fill', 'none');
        el.setAttribute('stroke', 'currentColor');
        el.setAttribute('stroke-width', '3');
        el.setAttribute('stroke-linecap', 'round');
        el.setAttribute('stroke-linejoin', 'round');
        const p = document.createElementNS(ns, 'path');
        p.setAttribute('d', d);
        el.appendChild(p);
        return el;
      };
      const make = (dir, label, path) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'dock-edge-btn';
        b.setAttribute('aria-label', label);
        b.appendChild(buildSvg(path));
        let raf = 0;
        const run = () => { sc.scrollLeft += dir * 9; raf = requestAnimationFrame(run); };
        const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };
        b.addEventListener('pointerenter', () => {
          if (sc.dockCancelSmooth) sc.dockCancelSmooth();
          if (!raf) raf = requestAnimationFrame(run);
        });
        b.addEventListener('pointerleave', stop);
        b.addEventListener('click', () => {
          stop();
          sc.scrollBy({ left: dir * Math.max(200, sc.clientWidth * 0.7), behavior: 'smooth' });
        });
        dock.appendChild(b);
        return b;
      };
      dockEdgeBtns = {
        l: make(-1, 'تمرير لليسار', 'M15 5l-7 7 7 7'),
        r: make(1, 'تمرير لليمين', 'M9 5l7 7-7 7')
      };
      updateDockEdgeFade();
    }

    function setupDockWheel() {
      const sc = dockScroller();
      if (!sc) return;
      let target = null;
      let raf = 0;

      const bounds = () => {
        const max = Math.max(0, sc.scrollWidth - sc.clientWidth);
        return dockIsRtl() ? [-max, 0] : [0, max];
      };
      const step = () => {
        if (target === null) { raf = 0; return; }
        const diff = target - sc.scrollLeft;
        if (Math.abs(diff) < 0.6) {
          sc.scrollLeft = target;
          target = null;
          raf = 0;
          return;
        }
        sc.scrollLeft += diff * 0.24;
        raf = requestAnimationFrame(step);
      };
      sc.dockCancelSmooth = () => { target = null; };

      sc.addEventListener('wheel', (e) => {
        if (e.ctrlKey || sc.scrollWidth <= sc.clientWidth + 1) return;
        if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; // الإيماءة الأفقية تعمل أصلاً
        e.preventDefault();
        let dy = e.deltaY;
        if (e.deltaMode === 1) dy *= 16;
        else if (e.deltaMode === 2) dy *= sc.clientWidth;
        // العجلة للأسفل = التقدم نحو نهاية الشريط (يسار في العربية، يمين في اللغات الأخرى)
        const delta = dockIsRtl() ? -dy : dy;
        const [lo, hi] = bounds();
        const base = target === null ? sc.scrollLeft : target;
        target = Math.max(lo, Math.min(hi, base + delta));
        if (!raf) raf = requestAnimationFrame(step);
      }, { passive: false });

      sc.addEventListener('scroll', updateDockEdgeFade, { passive: true });
      window.addEventListener('resize', updateDockEdgeFade);
      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(updateDockEdgeFade);
        ro.observe(sc);
      }
      document.addEventListener('tv-lang-change', () => setTimeout(updateDockEdgeFade, 60));
      updateDockEdgeFade();
    }

    // تمرير بالإمساك على الفراغات (بين الأدوات وعلى أيقونة الشريط) مع زخم خفيف
    function setupDockGrabScroll() {
      const dock = $('widgetAiToolsDock');
      const sc = dockScroller();
      if (!dock || !sc) return;
      let g = null;

      dock.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        if (e.target.closest('a')) return; // السحب على الأداة نفسها يعيد ترتيبها
        if (sc.scrollWidth <= sc.clientWidth + 1) return;
        if (sc.dockCancelSmooth) sc.dockCancelSmooth();
        g = { id: e.pointerId, x: e.clientX, sl: sc.scrollLeft, lastX: e.clientX, lastT: performance.now(), v: 0, moved: false };
      });
      document.addEventListener('pointermove', (e) => {
        if (!g || e.pointerId !== g.id) return;
        const dx = e.clientX - g.x;
        if (!g.moved && Math.abs(dx) < DOCK_DRAG_THRESHOLD) return;
        if (!g.moved) {
          g.moved = true;
          dock.classList.add('is-grabbing');
          try { dock.setPointerCapture(g.id); } catch (err) { /* لا يضر */ }
        }
        const now = performance.now();
        const dt = Math.max(1, now - g.lastT);
        g.v = 0.8 * g.v + 0.2 * ((e.clientX - g.lastX) / dt);
        g.lastX = e.clientX;
        g.lastT = now;
        sc.scrollLeft = g.sl - dx;
      });
      const end = (e) => {
        if (!g || e.pointerId !== g.id) return;
        const wasMoved = g.moved;
        let v = g.v * 16; // بكسل لكل إطار
        g = null;
        dock.classList.remove('is-grabbing');
        try { dock.releasePointerCapture(e.pointerId); } catch (err) { /* لا يضر */ }
        if (!wasMoved || Math.abs(v) < 1) return;
        const glide = () => {
          if (g || Math.abs(v) < 0.5) return;
          sc.scrollLeft -= v;
          v *= 0.93;
          requestAnimationFrame(glide);
        };
        requestAnimationFrame(glide);
      };
      document.addEventListener('pointerup', end);
      document.addEventListener('pointercancel', end);
    }

    // سحب الأدوات لإعادة ترتيبها: بالفأرة فوراً، وباللمس بعد ضغط مطوّل
    function setupDockDrag() {
      const sc = dockScroller();
      if (!sc) return;
      let st = null;
      let autoRaf = 0;

      sc.addEventListener('dragstart', (e) => { e.preventDefault(); });
      sc.addEventListener('touchmove', (e) => { if (st && st.active && e.cancelable) e.preventDefault(); }, { passive: false });

      const detach = () => {
        document.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerup', onUp);
        document.removeEventListener('pointercancel', onCancel);
        document.removeEventListener('keydown', onKey, true);
      };

      function activate() {
        if (!st || st.active) return;
        const item = st.item;
        st.active = true;
        st.tx = 0;
        st.initial = dockAnchors();
        item.classList.add('dock-dragging');
        sc.classList.add('dock-sorting');
        document.body.classList.add('dock-sorting-active');
        item.style.transition = 'none';
        item.style.transform = 'translate(0px, -3px)';
        const rect = item.getBoundingClientRect();
        st.grab = Math.max(0, Math.min(rect.width, st.x - rect.left));
        try { item.setPointerCapture(st.id); } catch (err) { /* لا يضر */ }
        if (sc.dockCancelSmooth) sc.dockCancelSmooth();
        if (!autoRaf) autoRaf = requestAnimationFrame(autoScroll);
      }

      function update() {
        if (!st || !st.active) return;
        const item = st.item;
        const rect = item.getBoundingClientRect();
        const layoutLeft = rect.left - st.tx;
        const sr = sc.getBoundingClientRect();
        let desired = st.x - st.grab;
        desired = Math.max(sr.left - rect.width * 0.4, Math.min(sr.right - rect.width * 0.6, desired));
        st.tx = desired - layoutLeft;
        item.style.transform = `translate(${st.tx}px, -3px)`;

        if (performance.now() < st.lockUntil) return; // ننتظر انتهاء انزلاق التبديل السابق
        const cx = desired + rect.width / 2;
        const others = dockVisibleAnchors().filter((a) => a !== item);
        const over = others.find((a) => {
          const r = a.getBoundingClientRect();
          return cx >= r.left && cx <= r.right;
        });
        if (!over) return;
        const list = dockAnchors();
        const after = list.indexOf(over) > list.indexOf(item);
        dockFlip(others, () => sc.insertBefore(item, after ? over.nextSibling : over));
        st.lockUntil = performance.now() + DOCK_FLIP_MS;
        // الموضع الجديد للعنصر المسحوب في التخطيط تغيّر: نعيد حساب الإزاحة ليبقى تحت المؤشر
        const r2 = item.getBoundingClientRect();
        st.tx = desired - (r2.left - st.tx);
        item.style.transform = `translate(${st.tx}px, -3px)`;
      }

      function autoScroll() {
        if (!st || !st.active) { autoRaf = 0; return; }
        const sr = sc.getBoundingClientRect();
        let v = 0;
        if (st.x < sr.left + DOCK_EDGE_ZONE) v = -Math.ceil((sr.left + DOCK_EDGE_ZONE - st.x) / 4);
        else if (st.x > sr.right - DOCK_EDGE_ZONE) v = Math.ceil((st.x - (sr.right - DOCK_EDGE_ZONE)) / 4);
        v = Math.max(-18, Math.min(18, v));
        if (v) {
          const before = sc.scrollLeft;
          sc.scrollLeft += v;
          if (sc.scrollLeft !== before) update();
        }
        autoRaf = requestAnimationFrame(autoScroll);
      }

      function finish(cancelled) {
        if (!st) return;
        const s = st;
        st = null;
        clearTimeout(s.timer);
        detach();
        if (!s.active) return;
        const item = s.item;
        try { item.releasePointerCapture(s.id); } catch (err) { /* لا يضر */ }
        sc.classList.remove('dock-sorting');
        document.body.classList.remove('dock-sorting-active');
        item.classList.remove('dock-dragging');
        item.style.transition = `transform ${DOCK_FLIP_MS}ms cubic-bezier(.2,.8,.2,1), box-shadow .2s ease`;
        item.style.transform = '';
        setTimeout(() => { item.style.transition = ''; }, DOCK_FLIP_MS + 60);

        if (cancelled && s.initial) s.initial.forEach((a) => sc.appendChild(a));
        const changed = dockAnchors().some((a, i) => a !== s.initial[i]);
        if (!cancelled && changed) {
          saveDockOrder();
          if (dockSmartSort) {
            setDockSmartSort(false, { silent: true });
            showNoticeToast('أُوقف الترتيب الذكي لأنك رتّبت الأدوات يدوياً.', 'fa-hand', 5000);
          }
        }
        refreshAfterDockReorder();
        dockJustDragged = true;
        setTimeout(() => { dockJustDragged = false; }, 120);
      }

      function onMove(e) {
        if (!st || e.pointerId !== st.id) return;
        st.x = e.clientX;
        st.y = e.clientY;
        if (!st.active) {
          const dist = Math.hypot(st.x - st.startX, st.y - st.startY);
          if (st.type === 'mouse') {
            if (dist > DOCK_DRAG_THRESHOLD) activate();
          } else if (dist > 10) {
            finish(true); // اللمس: حركة قبل الضغط المطوّل = تمرير عادي
            return;
          }
          if (!st || !st.active) return;
        }
        e.preventDefault();
        update();
      }
      function onUp(e) { if (st && e.pointerId === st.id) finish(false); }
      function onCancel(e) { if (st && e.pointerId === st.id) finish(true); }
      function onKey(e) {
        if (e.key === 'Escape' && st && st.active) {
          e.preventDefault();
          e.stopPropagation();
          finish(true);
        }
      }

      sc.addEventListener('pointerdown', (e) => {
        if (st) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        const item = e.target.closest('a');
        if (!item || item.parentElement !== sc) return;
        if (dockVisibleAnchors().length < 2) return;
        st = {
          item, id: e.pointerId, type: e.pointerType,
          startX: e.clientX, startY: e.clientY, x: e.clientX, y: e.clientY,
          active: false, tx: 0, grab: 0, lockUntil: 0, initial: null, timer: 0
        };
        if (e.pointerType !== 'mouse') st.timer = setTimeout(activate, DOCK_LONGPRESS_MS);
        document.addEventListener('pointermove', onMove);
        document.addEventListener('pointerup', onUp);
        document.addEventListener('pointercancel', onCancel);
        document.addEventListener('keydown', onKey, true);
      });

      // الضغط المطوّل باللمس يفتح قائمة السياق: لا نُخفي الأداة بالخطأ أثناء الترتيب
      document.addEventListener('contextmenu', (e) => {
        if (st && st.active) { e.preventDefault(); e.stopImmediatePropagation(); }
      }, true);
    }

    // نقل الأداة المحددة من لوحة المفاتيح: Ctrl+Shift+←/→ (بحسب الاتجاه البصري)
    function setupDockKeyboardMove() {
      const sc = dockScroller();
      if (!sc) return;
      sc.addEventListener('keydown', (e) => {
        if (!(e.ctrlKey || e.metaKey) || !e.shiftKey) return;
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        const item = e.target.closest ? e.target.closest('a') : null;
        if (!item || item.parentElement !== sc) return;
        e.preventDefault();
        e.stopPropagation();
        const visible = dockVisibleAnchors();
        const idx = visible.indexOf(item);
        const visualStep = e.key === 'ArrowRight' ? 1 : -1;
        const step = dockIsRtl() ? -visualStep : visualStep;
        const neighbour = visible[idx + step];
        if (!neighbour) return;
        dockFlip(visible.filter((a) => a !== item), () => {
          sc.insertBefore(item, step > 0 ? neighbour.nextSibling : neighbour);
        });
        saveDockOrder();
        if (dockSmartSort) setDockSmartSort(false, { silent: true });
        refreshAfterDockReorder();
        item.focus({ preventScroll: true });
        item.scrollIntoView({ inline: 'nearest', block: 'nearest' });
      });
    }

    function setupDockSmartBar() {
      const sc = dockScroller();
      if (!sc) return;
      dockDefaultRank = new Map(dockAnchors().map((a, i) => [dockHref(a), i]));
      dockAnchors().forEach((a) => a.setAttribute('draggable', 'false'));
      loadDockSmartState();
      applyDockOrder();
      refreshAfterDockReorder();

      const toggle = $('dockSmartSortToggle');
      if (toggle) {
        toggle.checked = dockSmartSort;
        toggle.addEventListener('change', () => setDockSmartSort(toggle.checked));
      }

      // يُلغي النقرة التي تعقب السحب مباشرة، ويحصي مرات فتح كل أداة للترتيب الذكي
      document.addEventListener('click', (e) => {
        if (dockJustDragged && e.target.closest && e.target.closest('#aiToolsScroll a')) {
          e.preventDefault();
          e.stopImmediatePropagation();
          return;
        }
        const link = e.target.closest ? e.target.closest('#aiToolsScroll a') : null;
        if (link) countDockUse(dockHref(link));
      }, true);
      document.addEventListener('auxclick', (e) => {
        if (e.button !== 1) return;
        const link = e.target.closest ? e.target.closest('#aiToolsScroll a') : null;
        if (link) countDockUse(dockHref(link));
      }, true);

      setupDockEdgeButtons();
      setupDockWheel();
      setupDockGrabScroll();
      setupDockDrag();
      setupDockKeyboardMove();
      // الإخفاء/الإظهار يغيّر عرض المحتوى: نحدّث التظليل
      if ('MutationObserver' in window) {
        new MutationObserver(updateDockEdgeFade).observe(sc, { attributes: true, attributeFilter: ['class'], subtree: true });
      }
    }

    // --- 28b. التهيئة الكسولة للنوافذ الثقيلة عند أول فتح لتحسين سرعة الإقلاع ---
    const lazyInitDone = new Set();
    const LAZY_POPOVER_INITS = {
      prayerScheduleModal: () => { setupPrayerSchedule(); },
      settingsPopover: () => { setupBackup(); }
    };

    function runLazyInitForPopover(popoverId) {
      const fn = LAZY_POPOVER_INITS[popoverId];
      if (!fn || lazyInitDone.has(popoverId)) return;
      lazyInitDone.add(popoverId);
      fn();
    }

    // --- 29. مزامنة التبويبات المفتوحة لحظياً عبر chrome.storage.onChanged ---
    function setupMultiTabSync() {
      if (!store || typeof store.subscribe !== 'function') return;
      store.subscribe(['tv_tasks_data', 'tv_tasks_pinned'], () => {
        try { loadTasks(); } catch (e) {}
      });
      store.subscribe(['tv_daily_tasbih', 'tv_big_tasbih', 'tv_tasbih_reset_mode'], () => {
        try { loadTasbihCounts(); } catch (e) {}
      });
      store.subscribe(['tv_theme_preset', 'tv_custom_color'], () => {
        try { loadSavedTheme(); } catch (e) {}
      });
      store.subscribe(CLOCK_ART_KEY, applyDigitalClockArtwork);
      store.subscribe(['tv_active_city', 'tv_custom_city', 'tv_prayer_adv'], () => {
        try {
          const savedCustom = store.getJSON('tv_custom_city', null);
          if (isValidCustomCity(savedCustom)) citiesDatabase.user_custom = savedCustom;
          const savedCity = store.get('tv_active_city');
          if (savedCity && citiesDatabase[savedCity]) selectCity(savedCity, { persist: false });
          else { renderPrayers(new Date()); renderPrayerAdvUI(); }
        } catch (e) {}
      });
      store.subscribe(['tv_shortcut_hints'], () => {
        try { applyShortcutHintsPref(store.get(SHORTCUT_HINTS_KEY, '1') === '1'); } catch (e) {}
      });
      store.subscribe(['tv_shortcuts_enabled'], () => {
        try { applyShortcutsEnabledPref(isShortcutsEnabled()); } catch (e) {}
      });
      store.subscribe(['tv_scratchpad'], () => {
        const area = $('scratchArea');
        if (area && document.activeElement !== area) {
          area.value = store.get('tv_scratchpad', '');
        }
      });
      store.subscribe(['tv_lang'], () => {
        if (window.I18N && typeof window.I18N.setLang === 'function') {
          window.I18N.setLang(store.get('tv_lang', 'ar'));
        }
      });
    }

    async function setupQuickGuide() {
      $('releaseVersion').textContent = globalThis.chrome?.runtime?.getManifest?.()?.version || document.querySelector('meta[name=application-version]')?.content || '';
      if (window.top !== window) return;
      const claimGuide = () => {
        const key = 'newTabGuideOpenCount';
        const opens = Number(localStorage.getItem(key));
        if (opens >= 2) return false;
        localStorage.setItem(key, '2');
        return true;
      };
      const show = navigator.locks ? await navigator.locks.request('new-tab-guide', claimGuide) : claimGuide();
      if (!show) return;
      const city = $('guideCity');
      for (const [key, item] of Object.entries(citiesDatabase)) {
        if (cityVisibleByDefault(key)) city.add(new Option(item.name, key));
      }
      city.value = activeCityKey;
      city.onchange = () => selectCity(city.value);
      const theme = $('guideTheme');
      theme.replaceChildren(...Array.from($('themePresetSelect').options, option => option.cloneNode(true)));
      theme.value = $('themePresetSelect').value;
      theme.onchange = () => setThemePreset(theme.value, false);
      for (const [guideId, settingId] of [['guideAlerts', 'alertsEnabledToggle'], ['guideAdhan', 'adhanEnabledToggle'],
        ['guideLog', 'enablePrayerLog'], ['guideEvents', 'enableOccasions'], ['guideCompact', 'compactLabelsToggle'],
        ['guideCalm', 'calmModeToggle'], ['guideClockArt', 'digitalClockArtToggle']]) {
        const control = $(guideId);
        const setting = $(settingId);
        control.checked = setting.checked;
        control.onchange = () => {
          setting.checked = control.checked;
          setting.dispatchEvent(new Event('change', { bubbles: true }));
        };
      }
      $('quickGuide').addEventListener('keydown', event => event.stopPropagation());
      $('quickGuide').showModal();
    }

    async function init() {
      try {
        await withTaskStorageLock(async () => {
          await store.hydrate();
          await NewTabMigrations.runMigrations(store);
        });
        ayahTranslationCache = store.getJSON(AYAH_TRANS_CACHE_KEY, {}) || {};
      } catch (error) { reportStorageFailure(error, 'initial hydration'); }
      runStep(buildCustomizationControls);
      runStep(setupEventListeners);
      runStep(setupFooterHeightSync);
      runStep(setupSettingsNavigation);
      runStep(setupThemeControls);
      runStep(setupShareSettings);
      runStep(loadSavedTheme);
      runStep(loadUiScale);
      runStep(setupDisplaySettings);
      runStep(setupGoogleSearch);
      runStep(setupScratchpad);
      runStep(setupPrayerAdvanced);
      runStep(setupAdhan);
      runStep(setupReminders);
      runStep(setupAdhanNotifications);
      runStep(setupKahf);
      runStep(setupShortcutHints);
      runStep(setupKeyboardShortcuts);
      runStep(setupWeatherTooltips);
      runStep(setupFocusExtras);
      runStep(setupPomodoro);
      runStep(setupTafsir);
      runStep(setupSocialDockFit);
      runStep(setupLanguage);
      runStep(setupDockItemsManager);
      runStep(setupDockSmartBar);
      runStep(setupOpenLinksMode);
      runStep(setupViewMode);
      runStep(() => {
        const savedCity = store.getJSON('tv_custom_city', null);
        if (isValidCustomCity(savedCity)) {
          const city = NewTabMigrations.normalizeLegacyCity(savedCity);
          if (city !== savedCity) store.setJSON('tv_custom_city', city);
          citiesDatabase.user_custom = city;
        }
      });
      runStep(loadTasks);
      runStep(loadTasksLayout);
      runStep(setupTasbihSettings);
      runStep(loadWidgetVisibility);
      runStep(setupLayoutCustomization);
      runStep(setupHapticToggle);
      runStep(setupMultiTabSync);
      runStep(() => {
        $('ayahCountNote').textContent = `تتجدد تلقائياً (${tadabburDatabase.length} آية وتدبر)`;
        displayRandomAyah();
      });
      runStep(() => {
        const savedCity = store.get('tv_active_city');
        selectCity(citiesDatabase[savedCity] ? savedCity : DEFAULT_CITY, { persist: false });
      });
      runStep(() => {
        // تفعيل الأيقونات المحلية الاحتياطية عند انقطاع الإنترنت أو تعذر تحميل خط FontAwesome
        const updateOfflineIcons = () => {
          let faLoaded = false;
          try {
            if (document.fonts && document.fonts.forEach) {
              document.fonts.forEach((f) => {
                if (f.family && f.family.includes('Font Awesome') && f.status === 'loaded') faLoaded = true;
              });
            }
          } catch (e) {}
          document.body.classList.toggle('offline-icons', !faLoaded);
        };
        updateOfflineIcons();
        window.addEventListener('online', updateOfflineIcons);
        window.addEventListener('offline', updateOfflineIcons);
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(updateOfflineIcons).catch(() => {});
        }
      });
      runStep(() => { if (hasChromeStorage && chrome.runtime && chrome.runtime.sendMessage) chrome.runtime.sendMessage({ action: 'SYNC_ALARMS' }).catch(() => {}); });
      runStep(dailyTools.setup);
      await setupQuickGuide();
      runStep(tick);
      setInterval(() => { if (!document.hidden && !ayahPlaying) displayRandomAyah(); }, 300000);
      setInterval(() => { if (!document.hidden) checkDailyTasksReset(); }, 60000);
      setInterval(() => { if (!document.hidden) fetchWeather(); }, 3600000);
      window.addEventListener('online', fetchWeather);
    }

    init().catch((error) => console.error('[New Tab Smart] Initialization failed:', error));
