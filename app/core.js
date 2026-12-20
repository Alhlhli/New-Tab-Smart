    // --- 2. CITIES DATABASE (مواقيت الصلاة تُحسب فلكياً من الإحداثيات والمنطقة الزمنية وطريقة الحساب) ---
    const SAUDI_TZ = 'Asia/Riyadh';
    const DEFAULT_CITY = 'makkah';

    const citiesDatabase = Object.assign({}, globalThis.NEW_TAB_SHARED_DATA.cities);

    let activeCityKey = DEFAULT_CITY;

    // --- 3. HELPERS ---
    const $ = (id) => document.getElementById(id);
    const ARABIC_DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const pad2 = (n) => String(n).padStart(2, '0');

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, (ch) => (
        { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
      ));
    }

    const domParser = new DOMParser();
    function setSafeHtml(el, htmlStr) {
      if (!el) return;
      if (!htmlStr) {
        el.replaceChildren();
        return;
      }
      const tag = (el.tagName || '').toUpperCase();
      if (tag === 'TR') {
        const doc = domParser.parseFromString(`<table><tbody><tr>${htmlStr}</tr></tbody></table>`, 'text/html');
        const tr = doc.querySelector('tr');
        el.replaceChildren(...(tr ? Array.from(tr.childNodes) : []));
        return;
      }
      if (tag === 'TBODY' || tag === 'THEAD') {
        const doc = domParser.parseFromString(`<table><tbody>${htmlStr}</tbody></table>`, 'text/html');
        const tb = doc.querySelector('tbody');
        el.replaceChildren(...(tb ? Array.from(tb.childNodes) : []));
        return;
      }
      if (tag === 'SELECT') {
        const doc = domParser.parseFromString(`<select>${htmlStr}</select>`, 'text/html');
        const sel = doc.querySelector('select');
        el.replaceChildren(...(sel ? Array.from(sel.childNodes) : []));
        return;
      }
      const doc = domParser.parseFromString(String(htmlStr), 'text/html');
      el.replaceChildren(...Array.from(doc.body.childNodes));
    }

    // مصدر البيانات الدائم هو chrome.storage.local. تبقى localStorage طبقة توافق
    // متزامنة للقراءة الفورية، وتُستخدم مرة واحدة فقط لترحيل بيانات الإصدارات السابقة.
    // التخزين الهجين (Tiered Storage):
    // - chrome.storage.sync: للإعدادات الخفيفة فقط (< 4KB) لمزامنتها تلقائياً عبر حساب المتصفح
    // - chrome.storage.local: للمهام والمفكرة والعدادات والمدن المخصصة
    // - IndexedDB: للملفات الصوتية المخصصة
    // A narrow window can have its own overrides without changing synced desktop preferences.
    const DESKTOP_VIEW = { compact: 'tv_compact_labels', mode: 'tv_view_mode' };
    const MOBILE_VIEW = { compact: 'tv_mobile_compact_labels', mode: 'tv_mobile_view_mode' };
    const VIEW_KEYS = [...Object.values(DESKTOP_VIEW), ...Object.values(MOBILE_VIEW)];
    const SYNC_KEYS = new Set([
      'tv_active_city', 'tv_theme_preset', 'tv_custom_color', 'tv_lang',
      'tv_clock_style', 'tv_clock_numerals', 'tv_date_focus',
      'tv_clock_lite_marks', 'tv_digital_clock_art', ...Object.values(DESKTOP_VIEW), 'tv_ui_scale', 'tv_shortcut_hints', 'tv_open_links_mode',
      'tv_vibrate_enabled', 'tv_tasbih_reset_mode', 'tv_prayer_adv', 'tv_kahf',
      'tv_tasks_pinned', 'tv_dock_smart_sort', 'tv_shortcuts_enabled'
    ]);
    const SYNC_MAX_ITEM_BYTES = 7500;
    const hasChromeStorage = typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local;
    const hasChromeSync = typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync;
    const memStoreCache = new Map();
    const storeSubscribers = new Set();
    let storageWriteQueue = Promise.resolve();

    function utf8ByteLen(str) {
      try { return new TextEncoder().encode(String(str)).byteLength; } catch (e) { return String(str).length * 2; }
    }

    function notifyStoreSubscribers(changedKeys) {
      if (!changedKeys || !changedKeys.length) return;
      const keySet = new Set(changedKeys);
      storeSubscribers.forEach((sub) => {
        try {
          if (!sub.keys || sub.keys.some((k) => keySet.has(k))) {
            sub.fn(changedKeys);
          }
        } catch (e) {
          console.error('[New Tab Smart] Store subscriber failed:', e);
        }
      });
    }

    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k) memStoreCache.set(k, localStorage.getItem(k));
      }
    } catch (e) { /* localStorage may be unavailable in restricted contexts */ }

    let storageErrorNoticeTimer = null;
    function reportStorageFailure(error, operation) {
      console.error(`[New Tab Smart] Storage ${operation} failed:`, error);
      try {
        window.dispatchEvent(new CustomEvent('tv-storage-error', {
          detail: { operation, message: String(error && error.message || error || 'Unknown storage error') }
        }));
        let notice = document.getElementById('tvStorageErrorNotice');
        if (!notice) {
          notice = document.createElement('div');
          notice.id = 'tvStorageErrorNotice';
          notice.setAttribute('role', 'alert');
          notice.style.cssText = 'position:fixed;z-index:10000;inset-inline:16px;bottom:16px;margin-inline:auto;max-width:460px;padding:12px 16px;border-radius:12px;background:#7f1d1d;color:#fff;font:600 13px/1.6 system-ui,sans-serif;text-align:center;box-shadow:0 8px 28px rgba(0,0,0,.25)';
          document.body.appendChild(notice);
        }
        notice.textContent = 'تعذر تأكيد حفظ البيانات. لا تغلق الصفحة قبل إعادة المحاولة.';
        notice.hidden = false;
        if (storageErrorNoticeTimer) clearTimeout(storageErrorNoticeTimer);
        storageErrorNoticeTimer = setTimeout(() => { notice.hidden = true; }, 7000);
      } catch (e) {}
    }

    function chromeAreaCall(area, method, value) {
      return new Promise((resolve, reject) => {
        try {
          area[method](value, (result) => {
            const error = chrome.runtime && chrome.runtime.lastError;
            if (error) reject(new Error(error.message || `chrome.storage.${method} failed`));
            else resolve(result);
          });
        } catch (error) { reject(error); }
      });
    }

    function chromeStorageCall(method, value) {
      return chromeAreaCall(chrome.storage.local, method, value);
    }

    function withTaskStorageLock(work) {
      return navigator.locks ? navigator.locks.request('new-tab-smart-task-storage', work) : work();
    }

    function mirrorToSync(method, payload) {
      if (!hasChromeSync) return;
      try {
        if (method === 'set' && payload && typeof payload === 'object') {
          const syncPayload = {};
          Object.keys(payload).forEach((k) => {
            if (SYNC_KEYS.has(k) && typeof payload[k] === 'string' && utf8ByteLen(payload[k]) <= SYNC_MAX_ITEM_BYTES) {
              syncPayload[k] = payload[k];
            }
          });
          if (Object.keys(syncPayload).length) {
            chromeAreaCall(chrome.storage.sync, 'set', syncPayload).catch(() => {});
          }
        } else if (method === 'remove' && Array.isArray(payload)) {
          const syncKeys = payload.filter((k) => SYNC_KEYS.has(k));
          if (syncKeys.length) {
            chromeAreaCall(chrome.storage.sync, 'remove', syncKeys).catch(() => {});
          }
        }
      } catch (e) {}
    }

    function queueStorageWrite(method, value) {
      const write = storageWriteQueue.catch(() => {}).then(() => chromeStorageCall(method, value));
      write.then(() => mirrorToSync(method, value), () => {});
      storageWriteQueue = write.catch((error) => {
        reportStorageFailure(error, method);
      });
      return write;
    }

    const store = {
      subscribe(keys, fn) {
        const entry = { keys: Array.isArray(keys) ? keys : (keys ? [keys] : null), fn };
        storeSubscribers.add(entry);
        return () => storeSubscribers.delete(entry);
      },
      get(key, fallback = null) {
        if (memStoreCache.has(key)) {
          const val = memStoreCache.get(key);
          return val === null || val === undefined ? fallback : val;
        }
        try {
          const value = localStorage.getItem(key);
          if (value !== null) memStoreCache.set(key, value);
          return value === null ? fallback : value;
        } catch (e) { return fallback; }
      },
      set(key, value) {
        const strVal = String(value);
        memStoreCache.set(key, strVal);
        try { localStorage.setItem(key, strVal); } catch (e) { /* in-memory cache remains available */ }
        if (!hasChromeStorage) return Promise.resolve(true);
        return queueStorageWrite('set', { [key]: strVal }).then(() => true).catch(() => false);
      },
      async setMany(values) {
        const safeValues = {};
        Object.keys(values || {}).forEach((key) => {
          safeValues[key] = String(values[key]);
        });
        if (hasChromeStorage) await queueStorageWrite('set', safeValues);
        Object.keys(safeValues).forEach((key) => {
          memStoreCache.set(key, safeValues[key]);
          try { localStorage.setItem(key, safeValues[key]); } catch (e) {}
        });
        return true;
      },
      async removeMany(keys) {
        const uniqueKeys = [...new Set((Array.isArray(keys) ? keys : []).filter((key) => typeof key === 'string' && key.length > 0))];
        if (!uniqueKeys.length) return true;
        if (hasChromeStorage) {
          try {
            await queueStorageWrite('remove', uniqueKeys);
          } catch (error) {
            return false;
          }
        }
        uniqueKeys.forEach((key) => {
          memStoreCache.delete(key);
          try { localStorage.removeItem(key); } catch (e) {}
        });
        return true;
      },
      remove(key) {
        return this.removeMany([key]);
      },
      getJSON(key, fallback = null) {
        try {
          const raw = this.get(key, null);
          if (raw === null) return fallback;
          const parsed = JSON.parse(raw);
          return parsed === null || parsed === undefined ? fallback : parsed;
        } catch (e) { return fallback; }
      },
      setJSON(key, value) { return this.set(key, JSON.stringify(value)); },
      async hydrate() {
        if (!hasChromeStorage) return;
        const [persisted, synced] = await Promise.all([
          chromeStorageCall('get', null).then((r) => r || {}),
          hasChromeSync
            ? chromeAreaCall(chrome.storage.sync, 'get', Array.from(SYNC_KEYS)).catch(() => ({}))
            : Promise.resolve({})
        ]);

        const legacyFallback = {};
        // Prefer existing device data when upgrading a legacy installation.
        const syncHydrated = {};
        Object.keys(synced || {}).forEach((key) => {
          if (SYNC_KEYS.has(key) && typeof synced[key] === 'string' && !Object.prototype.hasOwnProperty.call(persisted, key)) {
            syncHydrated[key] = synced[key];
          }
        });

        try {
          for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith('tv_')
                && !Object.prototype.hasOwnProperty.call(persisted, key)) {
              const value = localStorage.getItem(key);
              if (typeof value === 'string') legacyFallback[key] = value;
            }
          }
        } catch (e) {}

        const toPersistLocally = Object.assign({}, syncHydrated, legacyFallback);
        if (Object.keys(toPersistLocally).length) await queueStorageWrite('set', toPersistLocally);

        const authoritative = Object.assign({}, syncHydrated, legacyFallback, persisted);
        const seedSync = {};
        Object.keys(authoritative).forEach((key) => {
          if (key.startsWith('tv_') && typeof authoritative[key] === 'string') {
            memStoreCache.set(key, authoritative[key]);
            try { localStorage.setItem(key, authoritative[key]); } catch (e) {}
            if (SYNC_KEYS.has(key) && !Object.prototype.hasOwnProperty.call(synced || {}, key)) {
              seedSync[key] = authoritative[key];
            }
          }
        });
        if (Object.keys(seedSync).length) mirrorToSync('set', seedSync);
      },
    };

    if (hasChromeStorage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'local' && area !== 'sync') return;
        const changedKeys = [];
        Object.keys(changes).forEach((key) => {
          // Sync may fill missing preferences but must not replace a local choice.
          if (area === 'sync' && (!SYNC_KEYS.has(key) || memStoreCache.has(key))) return;
          const change = changes[key];
          const value = change && change.newValue;
          if (typeof value === 'string') {
            if (memStoreCache.get(key) === value) return;
            memStoreCache.set(key, value);
            try { localStorage.setItem(key, value); } catch (e) {}
            changedKeys.push(key);
          } else if (change && change.newValue === undefined) {
            if (!memStoreCache.has(key)) return;
            memStoreCache.delete(key);
            try { localStorage.removeItem(key); } catch (e) {}
            changedKeys.push(key);
          }
        });
        notifyStoreSubscribers(changedKeys);
      });
    }

    window.addEventListener('storage', (e) => {
      if (!e.key) return;
      if (e.newValue === null) {
        if (!memStoreCache.has(e.key)) return;
        memStoreCache.delete(e.key);
      } else {
        if (memStoreCache.get(e.key) === e.newValue) return;
        memStoreCache.set(e.key, e.newValue);
      }
      notifyStoreSubscribers([e.key]);
    });

    function localDateKey(date = new Date()) {
      return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
    }

    // --- 4. QUICK DHIKR & TASBIH ---
    const quickDhikrList = [
      { name: "سبحان الله وبحمده", text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ ، سُبْحَانَ اللَّهِ الْعَظِيمِ", virtue: "كلمتان خفيفتان على اللسان ثقيلتان في الميزان حبيبتان إلى الرحمن" },
      { name: "لا حول ولا قوة إلا بالله", text: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ", virtue: "كنزٌ من كنوز الجنة وبابٌ عظيمٌ لتفريج الهموم ورفع البلاء" },
      { name: "الاستغفار", text: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلٰهَ إِلَّا هُوَ وَأَتُوبُ إِلَيْهِ", virtue: "غُفرت ذنوبه وإن كان فرّ من الزحف، وأمانٌ باقٍ في الأرض" },
      { name: "الصلاة على النبي ﷺ", text: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَىٰ نَبِيِّنَا مُحَمَّدٍ", virtue: "من صلى عليّ صلاة صلى الله عليه بها عشراً وحُطت عنه عشر خطيئات" },
      { name: "دعوة ذي النون", text: "لَا إِلٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ", virtue: "دعوة ذي النون؛ ما دعا بها مكروبٌ إلا فرّج الله عنه كربه" },
      { name: "التسبيح الأربع", text: "سُبْحَانَ اللَّهِ ، وَالْحَمْدُ لِلَّهِ ، وَلَا إِلٰهَ إِلَّا اللَّهُ ، وَاللَّهُ أَكْبَرُ", virtue: "أحبّ الكلام إلى الله، وغراس الجنة، وأفضل ما طلعت عليه الشمس" }
    ];
    let quickDhikrIdx = 0;
    let quickDhikrCountVal = 0;
    let bigTasbihCountVal = 0;
    let lastDhikrHour = -1;

    // --- 4b. الأذكار حسب الوقت (الصباح بعد الفجر / المساء بعد العصر / النوم ليلاً) ---
    const ADHKAR_PROGRESS_KEY = 'tv_adhkar_progress_v1';
    const TIME_ADHKAR = {
      morning: {
        label: 'أذكار الصباح',
        icon: 'fa-sun',
        items: [
          { name: 'آية الكرسي', text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ...', virtue: 'من قالها حين يصبح أُجير من الجن حتى يمسي (مرة واحدة)', target: 1 },
          { name: 'المعوذات', text: 'قُلْ هُوَ اللَّهُ أَحَدٌ · قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ · قُلْ أَعُوذُ بِرَبِّ النَّاسِ', virtue: 'من قالها ثلاث مرات حين يصبح كفته من كل شيء', target: 3 },
          { name: 'سيد الاستغفار', text: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ...', virtue: 'من قالها موقناً بها حين يصبح فمات من يومه دخل الجنة', target: 1 },
          { name: 'ذكر الإصباح', text: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ', virtue: 'يُقال مرة واحدة كل صباح', target: 1 },
          { name: 'الحفظ من كل سوء', text: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ', virtue: 'لم يضره شيء في يومه ذلك (3 مرات)', target: 3 },
          { name: 'دعاء الرضا', text: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا', virtue: 'حق على الله أن يرضيه يوم القيامة (3 مرات)', target: 3 },
          { name: 'التوكل على الله', text: 'حَسْبِيَ اللَّهُ لَا إِلٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ', virtue: 'كفاه الله ما أهمّه من أمر الدنيا والآخرة (7 مرات)', target: 7 },
          { name: 'الصلاة على النبي ﷺ', text: 'اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ', virtue: 'أدركته شفاعة النبي ﷺ يوم القيامة (10 مرات)', target: 10 }
        ]
      },
      evening: {
        label: 'أذكار المساء',
        icon: 'fa-cloud-sun',
        items: [
          { name: 'آية الكرسي', text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ...', virtue: 'من قالها حين يمسي أُجير من الجن حتى يصبح (مرة واحدة)', target: 1 },
          { name: 'المعوذات', text: 'قُلْ هُوَ اللَّهُ أَحَدٌ · قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ · قُلْ أَعُوذُ بِرَبِّ النَّاسِ', virtue: 'من قالها ثلاث مرات حين يمسي كفته من كل شيء', target: 3 },
          { name: 'سيد الاستغفار', text: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ...', virtue: 'من قالها موقناً بها حين يمسي فمات من ليلته دخل الجنة', target: 1 },
          { name: 'ذكر الإمساء', text: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ', virtue: 'يُقال مرة واحدة كل مساء', target: 1 },
          { name: 'الحفظ من كل سوء', text: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ', virtue: 'لم يضره شيء في ليلته تلك (3 مرات)', target: 3 },
          { name: 'الاستعاذة بالله', text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ', virtue: 'حفظ من كل شر في المساء (3 مرات)', target: 3 },
          { name: 'دعاء الرضا', text: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا', virtue: 'حق على الله أن يرضيه يوم القيامة (3 مرات)', target: 3 },
          { name: 'التوكل على الله', text: 'حَسْبِيَ اللَّهُ لَا إِلٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ', virtue: 'كفاه الله ما أهمّه من أمر الدنيا والآخرة (7 مرات)', target: 7 }
        ]
      },
      sleep: {
        label: 'أذكار النوم',
        icon: 'fa-moon',
        items: [
          { name: 'آية الكرسي', text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ...', virtue: 'لا يزال عليك من الله حافظ ولا يقربك شيطان حتى تصبح', target: 1 },
          { name: 'النفث بالمعوذات', text: 'قُلْ هُوَ اللَّهُ أَحَدٌ · قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ · قُلْ أَعُوذُ بِرَبِّ النَّاسِ', virtue: 'يجمع كفيه وينفث فيهما ثم يمسح ما استطاع من جسده (3 مرات)', target: 3 },
          { name: 'باسمك ربي', text: 'بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا', virtue: 'يُقال عند وضع الجنب للنوم (مرة واحدة)', target: 1 },
          { name: 'الوقاية من العذاب', text: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ', virtue: 'كان النبي ﷺ يضع يده تحت خده ويقولها (3 مرات)', target: 3 },
          { name: 'تسبيح النوم', text: 'سُبْحَانَ اللَّهِ', virtue: 'خيرٌ من خادم — ثلث تسبيح المنام (33 مرة)', target: 33 },
          { name: 'تحميد النوم', text: 'الْحَمْدُ لِلَّهِ', virtue: 'تملأ الميزان — ثلث تسبيح المنام (33 مرة)', target: 33 },
          { name: 'تكبير النوم', text: 'اللَّهُ أَكْبَرُ', virtue: 'ختام تسبيح المنام (34 مرة)', target: 34 },
          { name: 'دعاء الفطرة', text: 'اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ', virtue: 'إن مات من ليلته مات على الفطرة (مرة واحدة)', target: 1 }
        ]
      }
    };

    let activeAdhkarPeriod = 'general';
    let lastAutoAdhkarPeriod = '';
    let adhkarUserOverrideGeneral = false;
    let timeAdhkarIdx = 0;
    let timeAdhkarAdvanceTimer = null;

    function getAdhkarPeriod(now = new Date()) {
      const nowTs = now.getTime();
      if (typeof prayerTimeline !== 'undefined' && Array.isArray(prayerTimeline) && prayerTimeline.length >= 12) {
        const todayEntries = prayerTimeline.slice(6, 12);
        const fajrTs = todayEntries[0] && todayEntries[0].ts;
        const dhuhrTs = todayEntries[2] && todayEntries[2].ts;
        const asrTs = todayEntries[3] && todayEntries[3].ts;
        const ishaTs = todayEntries[5] && todayEntries[5].ts;
        if (Number.isFinite(fajrTs) && Number.isFinite(dhuhrTs) && Number.isFinite(asrTs) && Number.isFinite(ishaTs)) {
          if (nowTs >= fajrTs && nowTs < dhuhrTs) return 'morning';
          if (nowTs >= asrTs && nowTs < ishaTs) return 'evening';
          if (nowTs >= ishaTs || nowTs < fajrTs) return 'sleep';
          return 'general';
        }
      }
      const h = now.getHours();
      if (h >= 4 && h < 12) return 'morning';
      if (h >= 15 && h < 19) return 'evening';
      if (h >= 20 || h < 4) return 'sleep';
      return 'general';
    }

    function readAdhkarProgress() {
      const today = localDateKey();
      const saved = store.getJSON(ADHKAR_PROGRESS_KEY, null);
      if (saved && saved.date === today && saved.periods && typeof saved.periods === 'object') {
        return saved;
      }
      return { date: today, periods: { morning: {}, evening: {}, sleep: {} } };
    }

    function saveAdhkarProgress(progress) {
      store.setJSON(ADHKAR_PROGRESS_KEY, progress);
    }

    function getTimeAdhkarCount(period, idx) {
      const progress = readAdhkarProgress();
      const counts = progress.periods[period] || {};
      const val = Number(counts[idx]);
      return Number.isFinite(val) && val >= 0 ? val : 0;
    }

    function setTimeAdhkarCount(period, idx, count) {
      const progress = readAdhkarProgress();
      if (!progress.periods[period]) progress.periods[period] = {};
      progress.periods[period][idx] = count;
      saveAdhkarProgress(progress);
    }

    function countCompletedAdhkar(period) {
      const cfg = TIME_ADHKAR[period];
      if (!cfg) return { done: 0, total: 0 };
      const progress = readAdhkarProgress();
      const counts = progress.periods[period] || {};
      let done = 0;
      cfg.items.forEach((item, i) => {
        if (Number(counts[i] || 0) >= item.target) done++;
      });
      return { done, total: cfg.items.length };
    }

    function firstIncompleteAdhkarIdx(period) {
      const cfg = TIME_ADHKAR[period];
      if (!cfg) return 0;
      const progress = readAdhkarProgress();
      const counts = progress.periods[period] || {};
      const idx = cfg.items.findIndex((item, i) => Number(counts[i] || 0) < item.target);
      return idx >= 0 ? idx : 0;
    }

    // فترات تصفير عدّاد التسبيح: يومي / أسبوعي / شهري / مستمر
    const TASBIH_MODES = {
      daily: { label: 'كل يوم', hint: 'يُصفَّر العدّاد تلقائياً في بداية كل يوم.' },
      weekly: { label: 'كل أسبوع', hint: 'يُصفَّر العدّاد تلقائياً في بداية كل أسبوع (الأحد).' },
      monthly: { label: 'كل شهر', hint: 'يُصفَّر العدّاد تلقائياً في أول كل شهر ميلادي.' },
      never: { label: 'مستمر', hint: 'لا يُصفَّر العدّاد تلقائياً، ويستمر في العد دون توقف.' }
    };

    function tasbihResetMode() {
      const mode = store.get('tv_tasbih_reset_mode', 'daily');
      return TASBIH_MODES[mode] ? mode : 'daily';
    }

    function startOfWeek(date) {
      const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      d.setDate(d.getDate() - d.getDay()); // الأسبوع يبدأ يوم الأحد
      return d;
    }

    function tasbihPeriodKey(date = new Date(), mode = tasbihResetMode()) {
      if (mode === 'never') return 'all';
      if (mode === 'weekly') return `w:${localDateKey(startOfWeek(date))}`;
      if (mode === 'monthly') return `m:${date.getFullYear()}-${pad2(date.getMonth() + 1)}`;
      return `d:${localDateKey(date)}`;
    }

    // يقرأ عدّاداً مخزناً ويعيد صفراً إذا انتهت فترته الحالية
    function readPeriodCount(storageKey) {
      const saved = store.getJSON(storageKey, null);
      if (!saved || !Number.isFinite(saved.count)) return 0;
      const savedKey = typeof saved.period === 'string' ? saved.period : `d:${saved.date || ''}`;
      return savedKey === tasbihPeriodKey() ? saved.count : 0;
    }

    function updateTasbihModeUI() {
      const mode = tasbihResetMode();
      const meta = TASBIH_MODES[mode];
      const select = $('tasbihResetMode');
      if (select && select.value !== mode) select.value = mode;
      const note = $('tasbihResetNote');
      if (note) note.textContent = meta.hint;
      const hint = $('tasbihModeHint');
      if (hint) hint.textContent = mode === 'never' ? 'مستمر بدون تصفير تلقائي' : `يُصفَّر تلقائياً ${meta.label}`;
    }

    function updateAdhkarPeriodBar() {
      const bar = $('adhkarPeriodBar');
      if (!bar) return;
      const autoPeriod = getAdhkarPeriod();
      const showBar = activeAdhkarPeriod !== 'general' || autoPeriod !== 'general';
      bar.classList.toggle('hidden', !showBar);
      bar.classList.toggle('flex', showBar);
      if (!showBar) return;

      const labelEl = $('adhkarPeriodLabel');
      const iconEl = $('adhkarPeriodIcon');
      const compEl = $('adhkarCompletionBadge');

      if (activeAdhkarPeriod !== 'general' && TIME_ADHKAR[activeAdhkarPeriod]) {
        const cfg = TIME_ADHKAR[activeAdhkarPeriod];
        if (labelEl) labelEl.textContent = cfg.label;
        if (iconEl) iconEl.className = `fa-solid ${cfg.icon} text-[10px]`;
        if (compEl) {
          const { done, total } = countCompletedAdhkar(activeAdhkarPeriod);
          compEl.classList.remove('hidden');
          compEl.textContent = `${done === total ? '✓ ' : ''}${done} / ${total}`;
          compEl.classList.toggle('is-complete', done === total && total > 0);
        }
      } else {
        if (labelEl) labelEl.textContent = 'ذكر الساعة';
        if (iconEl) iconEl.className = 'fa-solid fa-clock text-[10px]';
        if (compEl) compEl.classList.add('hidden');
      }
    }

    function renderTimeAdhkar(index = timeAdhkarIdx) {
      const cfg = TIME_ADHKAR[activeAdhkarPeriod];
      if (!cfg || !cfg.items.length) return;
      timeAdhkarIdx = ((index % cfg.items.length) + cfg.items.length) % cfg.items.length;
      const item = cfg.items[timeAdhkarIdx];
      const count = getTimeAdhkarCount(activeAdhkarPeriod, timeAdhkarIdx);
      const { done, total } = countCompletedAdhkar(activeAdhkarPeriod);

      $('quickDhikrText').textContent = item.text;
      const ctaEl = $('quickDhikrCta');
      if (ctaEl) ctaEl.textContent = item.name;
      $('quickDhikrVirtue').textContent = (done === total && count >= item.target)
        ? `ما شاء الله! أتممتَ ${cfg.label} ✓`
        : item.virtue;
      $('quickDhikrCount').textContent = `${count}/${item.target}`;
      const centerBtn = $('tasbihCenterBtn');
      if (centerBtn) centerBtn.classList.toggle('is-dhikr-done', count >= item.target);
      updateAdhkarPeriodBar();
    }

    function syncTimeAdhkar(now = new Date()) {
      const autoPeriod = getAdhkarPeriod(now);
      if (autoPeriod !== lastAutoAdhkarPeriod) {
        lastAutoAdhkarPeriod = autoPeriod;
        adhkarUserOverrideGeneral = false;
        activeAdhkarPeriod = autoPeriod;
        if (autoPeriod !== 'general') {
          timeAdhkarIdx = firstIncompleteAdhkarIdx(autoPeriod);
          renderTimeAdhkar(timeAdhkarIdx);
          return true;
        }
        setQuickDhikr(now.getHours());
        return true;
      }
      if (activeAdhkarPeriod !== 'general') {
        updateAdhkarPeriodBar();
      }
      return false;
    }

    function toggleAdhkarMode() {
      const autoPeriod = getAdhkarPeriod();
      if (activeAdhkarPeriod !== 'general') {
        adhkarUserOverrideGeneral = true;
        activeAdhkarPeriod = 'general';
        setQuickDhikr(new Date().getHours());
      } else if (autoPeriod !== 'general') {
        adhkarUserOverrideGeneral = false;
        activeAdhkarPeriod = autoPeriod;
        timeAdhkarIdx = firstIncompleteAdhkarIdx(autoPeriod);
        renderTimeAdhkar(timeAdhkarIdx);
      }
    }

    // يعرض الذكر المحدد ويصفّر عداده
    function setQuickDhikr(index) {
      if (activeAdhkarPeriod !== 'general' && TIME_ADHKAR[activeAdhkarPeriod]) {
        renderTimeAdhkar(index);
        return;
      }
      quickDhikrIdx = index % quickDhikrList.length;
      quickDhikrCountVal = 0;
      $('quickDhikrText').textContent = quickDhikrList[quickDhikrIdx].text;
      const ctaEl = $('quickDhikrCta');
      if (ctaEl) ctaEl.textContent = quickDhikrList[quickDhikrIdx].name;
      $('quickDhikrVirtue').textContent = quickDhikrList[quickDhikrIdx].virtue;
      $('quickDhikrCount').textContent = 0;
      const centerBtn = $('tasbihCenterBtn');
      if (centerBtn) centerBtn.classList.remove('is-dhikr-done');
      updateAdhkarPeriodBar();
    }

    function nextQuickDhikr() {
      if (timeAdhkarAdvanceTimer) {
        clearTimeout(timeAdhkarAdvanceTimer);
        timeAdhkarAdvanceTimer = null;
      }
      if (activeAdhkarPeriod !== 'general' && TIME_ADHKAR[activeAdhkarPeriod]) {
        renderTimeAdhkar(timeAdhkarIdx + 1);
        return;
      }
      setQuickDhikr(quickDhikrIdx + 1);
    }

    function triggerHaptic(pattern = 35) {
      if (store.get('tv_vibrate_enabled', '1') !== '1') return;
      try {
        callAndroidBridge('VIBRATE', String(Array.isArray(pattern) ? 60 : pattern));
        if (navigator.vibrate) {
          navigator.vibrate(pattern);
        }
      } catch (e) {}
    }

    function pulseTasbihButton(btnId) {
      const btn = $(btnId);
      if (!btn) return;
      btn.classList.add('is-pulsing');
      setTimeout(() => btn.classList.remove('is-pulsing'), 140);
    }

    function incrementDhikrCounter() {
      pulseTasbihButton('tasbihCenterBtn');
      if (activeAdhkarPeriod !== 'general' && TIME_ADHKAR[activeAdhkarPeriod]) {
        const cfg = TIME_ADHKAR[activeAdhkarPeriod];
        const item = cfg.items[timeAdhkarIdx];
        const prevCount = getTimeAdhkarCount(activeAdhkarPeriod, timeAdhkarIdx);
        const nextCount = prevCount + 1;
        setTimeAdhkarCount(activeAdhkarPeriod, timeAdhkarIdx, nextCount);
        const justCompleted = prevCount < item.target && nextCount >= item.target;
        triggerHaptic(justCompleted ? [75, 45, 120] : 35);
        incrementTotalDailyTasbih();
        checkTasbihAlert('dhikr', nextCount);
        renderTimeAdhkar(timeAdhkarIdx);
        if (justCompleted) {
          const { done, total } = countCompletedAdhkar(activeAdhkarPeriod);
          if (done < total) {
            if (timeAdhkarAdvanceTimer) clearTimeout(timeAdhkarAdvanceTimer);
            timeAdhkarAdvanceTimer = setTimeout(() => {
              timeAdhkarAdvanceTimer = null;
              if (activeAdhkarPeriod !== 'general') {
                renderTimeAdhkar(firstIncompleteAdhkarIdx(activeAdhkarPeriod));
              }
            }, 450);
          } else {
            showNoticeToast(`ما شاء الله! أتممتَ ${cfg.label} ✓`, 'fa-check-circle', 8000);
          }
        }
        return;
      }

      quickDhikrCountVal++;
      $('quickDhikrCount').textContent = quickDhikrCountVal;
      const isMilestone = quickDhikrCountVal % 33 === 0 || quickDhikrCountVal % 100 === 0;
      triggerHaptic(isMilestone ? [75, 45, 120] : 35);
      incrementTotalDailyTasbih();
      checkTasbihAlert('dhikr', quickDhikrCountVal);
    }

    function readBigTasbih() {
      return readPeriodCount('tv_big_tasbih');
    }

    function saveBigTasbih() {
      store.setJSON('tv_big_tasbih', { period: tasbihPeriodKey(), count: bigTasbihCountVal });
    }

    function incrementTasbih() {
      bigTasbihCountVal++;
      $('bigTasbihDisplay').textContent = bigTasbihCountVal;
      const isMilestone = bigTasbihCountVal % 33 === 0 || bigTasbihCountVal % 100 === 0;
      triggerHaptic(isMilestone ? [75, 45, 120] : 35);
      saveBigTasbih();
      incrementTotalDailyTasbih();
      checkTasbihAlert('dhikr', bigTasbihCountVal);
    }

    function resetTasbih() {
      bigTasbihCountVal = 0;
      $('bigTasbihDisplay').textContent = 0;
      saveBigTasbih();
    }

    function setTasbihZikr(text) {
      $('tasbihZikrTitle').textContent = text;
      resetTasbih();
    }

    // ===== عدّاد الفترة (يومي / أسبوعي / شهري / مستمر) =====
    function readDailyTasbih() {
      return readPeriodCount('tv_daily_tasbih');
    }

    // ===== هدف الورد اليومي: شريط تقدّم في بطاقة ذكر الساعة + تنبيه الوصول للرقم =====
    const TASBIH_TARGET_KEY = 'tv_tasbih_target';
    const TASBIH_ALERT_KEY = 'tv_tasbih_alert';

    function tasbihTargetValue() {
      const saved = Number(store.get(TASBIH_TARGET_KEY, '33'));
      return Number.isFinite(saved) && saved > 0 ? saved : 33;
    }

    // ===== تنبيه عند الوصول لرقم معيّن =====
    let tasbihAlert = { on: true, n: 33, scope: 'period', repeat: false, sound: true };

    function loadTasbihAlert() {
      const saved = store.getJSON(TASBIH_ALERT_KEY, null) || {};
      const n = Math.round(Number(saved.n));
      tasbihAlert = {
        on: saved.on !== false,
        n: Number.isFinite(n) && n >= 1 ? Math.min(100000, n) : 33,
        scope: saved.scope === 'dhikr' ? 'dhikr' : 'period',
        repeat: Boolean(saved.repeat),
        sound: saved.sound !== false
      };
    }

    function checkTasbihAlert(scope, value) {
      if (!tasbihAlert.on || tasbihAlert.scope !== scope || !(value > 0)) return;
      const hit = value === tasbihAlert.n || (tasbihAlert.repeat && value % tasbihAlert.n === 0);
      if (!hit) return;
      showNoticeToast(`وصلتَ إلى الرقم ${value}`, 'fa-bell', 12000);
      if (tasbihAlert.sound) { try { playHourlyDing(); } catch (e) { /* الصوت غير متاح */ } }
      const card = $('widgetDhikrCard');
      if (card) {
        card.animate([{ boxShadow: '0 0 0 0 var(--glow-color)' }, { boxShadow: '0 0 0 14px transparent' }], { duration: 900, iterations: 2 });
      }
      if (navigator.vibrate) { try { navigator.vibrate(120); } catch (e) { /* غير مدعوم */ } }
    }

    function setupTasbihAlert() {
      loadTasbihAlert();
      const bind = (id, apply) => {
        const el = $(id);
        if (!el) return;
        el.addEventListener('change', () => { apply(el); store.setJSON(TASBIH_ALERT_KEY, tasbihAlert); });
      };
      const t = $('tasbihAlertToggle'); if (t) t.checked = tasbihAlert.on;
      const n = $('tasbihAlertNumber'); if (n) n.value = String(tasbihAlert.n);
      const sc = $('tasbihAlertScope'); if (sc) sc.value = tasbihAlert.scope;
      const r = $('tasbihAlertRepeat'); if (r) r.checked = tasbihAlert.repeat;
      const so = $('tasbihAlertSound'); if (so) so.checked = tasbihAlert.sound;
      const updateAlertControls = () => {
        [n, sc, r, so].forEach(control => { control.disabled = !tasbihAlert.on; });
      };
      updateAlertControls();
      bind('tasbihAlertToggle', (el) => {
        tasbihAlert.on = el.checked;
        updateAlertControls();
      });
      bind('tasbihAlertNumber', (el) => {
        const v = Math.round(Number(el.value));
        tasbihAlert.n = Number.isFinite(v) && v >= 1 ? Math.min(100000, v) : tasbihAlert.n;
        el.value = String(tasbihAlert.n);
      });
      bind('tasbihAlertScope', (el) => { tasbihAlert.scope = el.value === 'dhikr' ? 'dhikr' : 'period'; });
      bind('tasbihAlertRepeat', (el) => { tasbihAlert.repeat = el.checked; });
      bind('tasbihAlertSound', (el) => { tasbihAlert.sound = el.checked; });
    }

    function renderTasbihWird() {
      const target = tasbihTargetValue();
      const total = readDailyTasbih();
      const pct = Math.min(100, Math.round((total / target) * 100));
      const bar = $('tasbihProgressBar');
      if (bar) bar.style.width = `${pct}%`;
      const count = $('tasbihProgressCount');
      if (count) count.textContent = total;
      const label = $('tasbihTargetText');
      if (label) label.textContent = target;
      const pctEl = $('tasbihPct');
      if (pctEl) pctEl.textContent = `${pct}%`;
      const wird = $('tasbihWird');
      if (wird) wird.classList.toggle('is-done', total >= target);
      const note = $('tasbihWirdNote');
      if (note) note.textContent = total >= target ? 'ما شاء الله — أتممتَ وردك اليوم' : '';
    }

    function resetTasbihWird() {
      store.setJSON('tv_daily_tasbih', { period: tasbihPeriodKey(), count: 0 });
      quickDhikrCountVal = 0;
      const qc = $('quickDhikrCount');
      if (qc) qc.textContent = 0;
      renderDailyTasbih();
    }

    function renderDailyTasbih() {
      const total = readDailyTasbih();
      const badge = $('dailyTasbihCounterBadge');
      if (badge) badge.textContent = total;
      const periodDisplay = $('tasbihPeriodCount');
      if (periodDisplay) periodDisplay.textContent = total;
      renderTasbihWird();
    }

    function incrementTotalDailyTasbih() {
      const nextCount = readDailyTasbih() + 1;
      store.setJSON('tv_daily_tasbih', { period: tasbihPeriodKey(), count: nextCount });
      renderDailyTasbih();
      checkTasbihAlert('period', nextCount);
    }

    // يحافظ على العدّاد الحالي عند تغيير المستخدم لفترة التصفير
    function setTasbihResetMode(mode) {
      if (!TASBIH_MODES[mode] || mode === tasbihResetMode()) return;
      const total = readDailyTasbih();
      const big = readBigTasbih();

      store.set('tv_tasbih_reset_mode', mode);
      store.setJSON('tv_daily_tasbih', { period: tasbihPeriodKey(new Date(), mode), count: total });
      store.setJSON('tv_big_tasbih', { period: tasbihPeriodKey(new Date(), mode), count: big });

      bigTasbihCountVal = big;
      $('bigTasbihDisplay').textContent = big;
      renderDailyTasbih();
      updateTasbihModeUI();
    }

    function setupTasbihSettings() {
      const select = $('tasbihResetMode');
      if (select) {
        select.value = tasbihResetMode();
        select.addEventListener('change', () => setTasbihResetMode(select.value));
      }

      const targetSelect = $('tasbihTargetSelect');
      if (targetSelect) {
        targetSelect.value = String(tasbihTargetValue());
        targetSelect.addEventListener('change', () => {
          store.set(TASBIH_TARGET_KEY, String(Number(targetSelect.value) || 33));
          renderTasbihWird();
        });
      }

      setupTasbihAlert();

      bigTasbihCountVal = readBigTasbih();
      $('bigTasbihDisplay').textContent = bigTasbihCountVal;
      updateTasbihModeUI();
      renderDailyTasbih();
    }

    // يعيد ضبط العدّادات عند تغيّر اليوم/الأسبوع/الشهر وعند تحميل الصفحة
    function syncTasbihCounters() {
      const storedBig = readBigTasbih();
      if (storedBig !== bigTasbihCountVal) {
        bigTasbihCountVal = storedBig;
        $('bigTasbihDisplay').textContent = storedBig;
      }
      renderDailyTasbih();
      updateTasbihModeUI();
    }

