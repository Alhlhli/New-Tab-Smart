    function refreshFocusTasks() {
      const saved = store.get('tv_focus_task', '');
      const choices = myTasks.filter(task => !task.done);
      const selected = choices.some(task => String(task.id) === saved) ? saved : '';
      for (const select of document.querySelectorAll('[data-focus-task]')) {
        select.replaceChildren(new Option('اختر مهمة للتركيز', ''), ...choices.map(task => new Option(task.text, String(task.id))));
        select.value = selected;
      }
    }

    function setupFocusExtras() {
      for (const select of document.querySelectorAll('[data-focus-task]')) {
        select.onchange = () => {
          store.set('tv_focus_task', select.value);
          refreshFocusTasks();
        };
      }
      store.subscribe('tv_focus_task', refreshFocusTasks);
      refreshFocusTasks();
    }

    function setupTafsir() {
      $('openTafsir').onclick = () => {
        const badge = $('ayahSurahBadge');
        const ref = parseAyahSourceRef(badge.dataset.reference || badge.textContent);
        const verses = [];
        if (ref) {
          for (let n = ref.start; n <= ref.end; n++) verses.push(muyassarVerses[ref.surahNum + '/' + n]);
        }
        $('tafsirRef').textContent = badge.textContent;
        $('tafsirBody').textContent = verses.length && verses.every(Boolean) ? verses.join('\n\n') : 'تعذّر عرض التفسير.';
        $('tafsirDialog').showModal();
      };
      $('tafsirDialog').addEventListener('keydown', event => event.stopPropagation());
    }
