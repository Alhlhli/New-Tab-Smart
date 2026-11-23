    // --- 1. QURANIC TADABBUR DATABASE ---
    
    // --- خريطة السور الـ114: [الاسم، رقم النزول، عدد الآيات، مكية=1/مدنية=0] (المصدر: Tanzil) ---
    const SURAH_DATA = [
      ["الفاتحة", 5, 7, 1],
      ["البقرة", 87, 286, 0],
      ["آل عمران", 89, 200, 0],
      ["النساء", 92, 176, 0],
      ["المائدة", 112, 120, 0],
      ["الأنعام", 55, 165, 1],
      ["الأعراف", 39, 206, 1],
      ["الأنفال", 88, 75, 0],
      ["التوبة", 113, 129, 0],
      ["يونس", 51, 109, 1],
      ["هود", 52, 123, 1],
      ["يوسف", 53, 111, 1],
      ["الرعد", 96, 43, 0],
      ["ابراهيم", 72, 52, 1],
      ["الحجر", 54, 99, 1],
      ["النحل", 70, 128, 1],
      ["الإسراء", 50, 111, 1],
      ["الكهف", 69, 110, 1],
      ["مريم", 44, 98, 1],
      ["طه", 45, 135, 1],
      ["الأنبياء", 73, 112, 1],
      ["الحج", 103, 78, 0],
      ["المؤمنون", 74, 118, 1],
      ["النور", 102, 64, 0],
      ["الفرقان", 42, 77, 1],
      ["الشعراء", 47, 227, 1],
      ["النمل", 48, 93, 1],
      ["القصص", 49, 88, 1],
      ["العنكبوت", 85, 69, 1],
      ["الروم", 84, 60, 1],
      ["لقمان", 57, 34, 1],
      ["السجدة", 75, 30, 1],
      ["الأحزاب", 90, 73, 0],
      ["سبإ", 58, 54, 1],
      ["فاطر", 43, 45, 1],
      ["يس", 41, 83, 1],
      ["الصافات", 56, 182, 1],
      ["ص", 38, 88, 1],
      ["الزمر", 59, 75, 1],
      ["غافر", 60, 85, 1],
      ["فصلت", 61, 54, 1],
      ["الشورى", 62, 53, 1],
      ["الزخرف", 63, 89, 1],
      ["الدخان", 64, 59, 1],
      ["الجاثية", 65, 37, 1],
      ["الأحقاف", 66, 35, 1],
      ["محمد", 95, 38, 0],
      ["الفتح", 111, 29, 0],
      ["الحجرات", 106, 18, 0],
      ["ق", 34, 45, 1],
      ["الذاريات", 67, 60, 1],
      ["الطور", 76, 49, 1],
      ["النجم", 23, 62, 1],
      ["القمر", 37, 55, 1],
      ["الرحمن", 97, 78, 0],
      ["الواقعة", 46, 96, 1],
      ["الحديد", 94, 29, 0],
      ["المجادلة", 105, 22, 0],
      ["الحشر", 101, 24, 0],
      ["الممتحنة", 91, 13, 0],
      ["الصف", 109, 14, 0],
      ["الجمعة", 110, 11, 0],
      ["المنافقون", 104, 11, 0],
      ["التغابن", 108, 18, 0],
      ["الطلاق", 99, 12, 0],
      ["التحريم", 107, 12, 0],
      ["الملك", 77, 30, 1],
      ["القلم", 2, 52, 1],
      ["الحاقة", 78, 52, 1],
      ["المعارج", 79, 44, 1],
      ["نوح", 71, 28, 1],
      ["الجن", 40, 28, 1],
      ["المزمل", 3, 20, 1],
      ["المدثر", 4, 56, 1],
      ["القيامة", 31, 40, 1],
      ["الانسان", 98, 31, 0],
      ["المرسلات", 33, 50, 1],
      ["النبإ", 80, 40, 1],
      ["النازعات", 81, 46, 1],
      ["عبس", 24, 42, 1],
      ["التكوير", 7, 29, 1],
      ["الإنفطار", 82, 19, 1],
      ["المطففين", 86, 36, 1],
      ["الإنشقاق", 83, 25, 1],
      ["البروج", 27, 22, 1],
      ["الطارق", 36, 17, 1],
      ["الأعلى", 8, 19, 1],
      ["الغاشية", 68, 26, 1],
      ["الفجر", 10, 30, 1],
      ["البلد", 35, 20, 1],
      ["الشمس", 26, 15, 1],
      ["الليل", 9, 21, 1],
      ["الضحى", 11, 11, 1],
      ["الشرح", 12, 8, 1],
      ["التين", 28, 8, 1],
      ["العلق", 1, 19, 1],
      ["القدر", 25, 5, 1],
      ["البينة", 100, 8, 0],
      ["الزلزلة", 93, 8, 0],
      ["العاديات", 14, 11, 1],
      ["القارعة", 30, 11, 1],
      ["التكاثر", 16, 8, 1],
      ["العصر", 13, 3, 1],
      ["الهمزة", 32, 9, 1],
      ["الفيل", 19, 5, 1],
      ["قريش", 29, 4, 1],
      ["الماعون", 17, 7, 1],
      ["الكوثر", 15, 3, 1],
      ["الكافرون", 18, 6, 1],
      ["النصر", 114, 3, 0],
      ["المسد", 6, 5, 1],
      ["الإخلاص", 22, 4, 1],
      ["الفلق", 20, 5, 1],
      ["الناس", 21, 6, 1],
    ];

    // --- خريطة الاسم→رقم السورة (تطبيع يوحّد الهمزات والتشكيل والتاء المربوطة) ---
    function normalizeSurahName(value) {
      return String(value || '')
        .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // التشكيل والتطويل
        .replace(/سور[هة]/g, '')                     // كلمة «سورة»
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/[ؤئء]/g, '')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .replace(/\s+/g, ' ')
        .trim();
    }

    const SURAH_NAME_MAP = {};
    SURAH_DATA.forEach((row, index) => {
      SURAH_NAME_MAP[normalizeSurahName(row[0])] = index + 1;
    });
    SURAH_NAME_MAP[normalizeSurahName('الانشراح')] = 94; // اسم بديل لسورة الشرح

    function lookupSurahNumber(text) {
      const key = normalizeSurahName(text);
      if (!key) return null;
      if (SURAH_NAME_MAP[key]) return SURAH_NAME_MAP[key];
      // بحث مرن بالتضمين للنصوص الأطول من 3 أحرف (يتجاهل الأسماء القصيرة مثل «ص» و«ق»)
      if (key.length >= 3) {
        for (const name in SURAH_NAME_MAP) {
          if (name.length >= 3 && (name.includes(key) || key.includes(name))) {
            return SURAH_NAME_MAP[name];
          }
        }
      }
      return null;
    }

    // تحويل سطر المصدر مثل «سورة الفرقان : 58» أو «سورة الطلاق : 2-3» إلى أرقام قابلة للتشغيل
    function parseAyahSourceRef(raw) {
      const text = String(raw || '');
      const splitIdx = text.lastIndexOf(':');
      if (splitIdx === -1) return null;
      const surahNum = lookupSurahNumber(text.slice(0, splitIdx));
      if (!surahNum) return null;
      const maxAyah = SURAH_DATA[surahNum - 1][2];
      const numbers = (text.slice(splitIdx + 1).match(/\d+/g) || [])
        .map(Number)
        .filter((n) => n >= 1 && n <= maxAyah);
      if (!numbers.length) return null;
      const start = numbers[0];
      const end = numbers.length > 1 ? Math.max(start, Math.min(numbers[1], maxAyah)) : start;
      return { surahNum, start, end };
    }

    const AYAH_AUDIO_BASE = 'https://everyayah.com/data/Minshawy_Mujawwad_192kbps';
    const pad3 = (n) => String(n).padStart(3, '0');

    function buildAyahAudioUrls(ref) {
      const urls = [];
      for (let ayah = ref.start; ayah <= ref.end; ayah++) {
        urls.push(`${AYAH_AUDIO_BASE}/${pad3(ref.surahNum)}${pad3(ayah)}.mp3`);
      }
      return urls.slice(0, 4); // لا تتجاوز 4 مقاطع متتابعة لكل آية
    }

    // --- حسّم الصوت الموحد: يمنع تشغيل أكثر من صوتٍ واحد (تلاوة/أذان/تنبيه) في الوقت نفسه ---
    const audioBus = { key: null, element: null, onStolen: {} };

    function claimAudio(key, element) {
      if (key === 'remind' && audioBus.key === 'kahf') return; // تنبيه الربع لا يقطع التلاوة
      if (audioBus.key && audioBus.key !== key) {
        try { audioBus.element.pause(); } catch (e) { /* لا صوت نشط */ }
        const stolen = audioBus.key;
        if (typeof audioBus.onStolen[stolen] === 'function') audioBus.onStolen[stolen]();
      }
      audioBus.key = key;
      audioBus.element = element || null;
    }

    function releaseAudio(key) {
      if (audioBus.key === key) {
        audioBus.key = null;
        audioBus.element = null;
      }
    }

    // --- تشغيل الآية المعروضة بصوت المنشاوي مرّتلاً (بمقاطع متتابعة أوتوماتيكياً) ---
    let ayahQueue = [];
    let ayahQueuePos = 0;
    let ayahAudioElement = null;
    let ayahPlaying = false;

    function setAyahPlayIcon(state) {
      const icon = $('ayahPlayIcon');
      if (icon) {
        icon.className = `fa-solid ${state === 'playing' ? 'fa-stop' : 'fa-play'} text-xs`;
      }
    }

    function resetAyahPlayer() {
      ayahPlaying = false;
      releaseAudio('ayah');
      if (ayahAudioElement) {
        try { ayahAudioElement.pause(); } catch (e) { /* غير مُحمَّل بعد */ }
      }
      setAyahPlayIcon('idle');
    }

    audioBus.onStolen.ayah = resetAyahPlayer;

    function toggleAyahAudio() {
      if (ayahPlaying) {
        resetAyahPlayer();
        return;
      }
      const ref = parseAyahSourceRef((tadabburDatabase[currentAyahIdx] || {}).surah || '');
      if (!ref) {
        showNoticeToast('تعذّر التعرّف على رقم السورة والآية.', 'fa-circle-exclamation', 6000);
        return;
      }
      ayahQueue = buildAyahAudioUrls(ref);
      ayahQueuePos = 0;
      if (!ayahAudioElement) {
        ayahAudioElement = new Audio();
        ayahAudioElement.addEventListener('ended', () => {
          if (!ayahPlaying) return;
          ayahQueuePos += 1;
          if (ayahQueuePos >= ayahQueue.length) {
            resetAyahPlayer();
            showNoticeToast('تمّت قراءة الآية كاملة.', 'fa-book-open-reader', 4000);
          } else {
            playCurrentAyahPart();
          }
        });
        ayahAudioElement.addEventListener('error', () => {
          resetAyahPlayer();
          showNoticeToast('تعذّر تحميل تلاوة الآية، تأكد من الاتصال بالإنترنت.', 'fa-triangle-exclamation', 7000);
        });
      }
      playCurrentAyahPart();
    }

    function playCurrentAyahPart() {
      if (!ayahQueue.length || !ayahAudioElement) {
        resetAyahPlayer();
        return;
      }
      ayahAudioElement.src = ayahQueue[ayahQueuePos];
      ayahAudioElement.volume = 1;
      claimAudio('ayah', ayahAudioElement);
      ayahPlaying = true;
      setAyahPlayIcon('playing');
      ayahAudioElement.play().catch(() => {
        resetAyahPlayer();
        showNoticeToast('منع المتصفح التشغيل الأول، انقر زر التلاوة مرة أخرى.', 'fa-hand-pointer', 7000);
      });
    }

    // ===== يوم الجمعة: سورة الكهف بصوت 10 قرّاء (تبديل أسبوعي كل جمعة بتوقيت المدينة) =====
    const KAHF_KEY = 'tv_kahf';
    const KAHF_RECITER_KEY = 'tv_kahf_reciter';
    const KAHF_NOTICE_KEY = 'tv_kahf_notice';
    const KAHF_WEEK_KEY = 'tv_kahf_week';
    const KAHF_POS_KEY = 'tv_kahf_pos';
    const KAHF_RECITERS = [
      { name: 'أحمد العجمي', url: 'https://server10.mp3quran.net/ajm/128/018.mp3' },
      { name: 'سعد الغامدي', url: 'https://server7.mp3quran.net/s_gmd/018.mp3' },
      { name: 'سعود الشريم', url: 'https://server7.mp3quran.net/shur/018.mp3' },
      { name: 'عبد الرحمن السديس', url: 'https://server11.mp3quran.net/sds/018.mp3' },
      { name: 'علي الحذيفي', url: 'https://server9.mp3quran.net/hthfi/018.mp3' },
      { name: 'ماهر المعيقلي', url: 'https://server12.mp3quran.net/maher/018.mp3' },
      { name: 'محمود خليل الحصري', url: 'https://server13.mp3quran.net/husr/018.mp3' },
      { name: 'مشاري العفاسي', url: 'https://server8.mp3quran.net/afs/018.mp3' },
      { name: 'ناصر القطامي', url: 'https://server6.mp3quran.net/qtm/018.mp3' },
      { name: 'ياسر الدوسري', url: 'https://server11.mp3quran.net/yasser/018.mp3' }
    ];
    let lastSavedKahfSec = -1;
    let kahfCfg = { on: true, always: false };
    let kahfAudio = null;
    let kahfIdx = -1;
    let kahfWeeklyIdx = 0;
    let kahfSeeking = false;

    function getCityDateParts(date = new Date()) {
      const city = citiesDatabase[activeCityKey];
      try {
        const parts = new Intl.DateTimeFormat('en-CA', {
          timeZone: city ? city.tz : undefined,
          year: 'numeric',
          month: '2-digit',
          day: '2-digit'
        }).formatToParts(date);
        const y = Number(parts.find((p) => p.type === 'year').value);
        const m = Number(parts.find((p) => p.type === 'month').value);
        const d = Number(parts.find((p) => p.type === 'day').value);
        if (Number.isFinite(y) && Number.isFinite(m) && Number.isFinite(d)) {
          return { y, m, d };
        }
      } catch (e) {}
      return { y: date.getFullYear(), m: date.getMonth() + 1, d: date.getDate() };
    }

    // رقم الأسبوع الهجري/الميلادي الذي يبدأ كل يوم جمعة 00:00 بتوقيت المدينة النشطة
    // 1970-01-01 كان يوم الخميس (dayNum = 0)، و1970-01-02 أول جمعة (dayNum = 1)
    function getKahfWeekNumber(date = new Date()) {
      const { y, m, d } = getCityDateParts(date);
      const dayNum = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
      return Math.floor((dayNum - 1) / 7);
    }

    function getWeeklyKahfReciterIdx(weekNum = getKahfWeekNumber()) {
      const len = KAHF_RECITERS.length;
      return ((weekNum % len) + len) % len;
    }

    function isFridayInCity() {
      const city = citiesDatabase[activeCityKey];
      try {
        return new Intl.DateTimeFormat('en-US', { timeZone: city ? city.tz : undefined, weekday: 'short' }).format(new Date()) === 'Fri';
      } catch (e) {
        return new Date().getDay() === 5;
      }
    }

    function fmtAudioTime(sec) {
      if (!Number.isFinite(sec) || sec < 0) return '0:00';
      const total = Math.floor(sec);
      const h = Math.floor(total / 3600);
      const m = Math.floor((total % 3600) / 60);
      const ss = pad2(total % 60);
      return h ? `${h}:${pad2(m)}:${ss}` : `${m}:${ss}`;
    }

    function setKahfStatus(text) {
      const el = $('kahfStatus');
      if (el) el.textContent = text || '';
    }

    function syncKahfWeeklyReciter() {
      const weekNum = getKahfWeekNumber();
      const weekStr = String(weekNum);
      const weeklyIdx = getWeeklyKahfReciterIdx(weekNum);
      kahfWeeklyIdx = weeklyIdx;

      const savedWeek = store.get(KAHF_WEEK_KEY, null);
      const playing = Boolean(kahfAudio && !kahfAudio.paused && !kahfAudio.ended);

      // أول تشغيل بعد التحديث (savedWeek === null) أو دخول جمعة أسبوع جديد
      if (savedWeek !== weekStr) {
        if (playing) {
          // لا نقطع تلاوة جارية عند تغيّر الأسبوع؛ نحدّث فقط مؤشر قارئ هذا الأسبوع في الواجهة
          return;
        }
        kahfIdx = weeklyIdx;
        lastSavedKahfSec = 0;
        store.set(KAHF_WEEK_KEY, weekStr);
        store.set(KAHF_RECITER_KEY, String(weeklyIdx));
        store.set(KAHF_POS_KEY, '0');
        if (kahfAudio) {
          kahfAudio.removeAttribute('src');
          try { kahfAudio.load(); } catch (e) {}
        }
        const cur = $('kahfCur'); if (cur) cur.textContent = '0:00';
        const dur = $('kahfDur'); if (dur) dur.textContent = '0:00';
        const seek = $('kahfSeek'); if (seek) seek.value = '0';
      }
    }

    function renderKahf() {
      const playing = Boolean(kahfAudio && !kahfAudio.paused && !kahfAudio.ended);
      const btn = $('kahfBtn');
      if (btn) btn.classList.toggle('is-playing', playing);
      const icon = $('kahfToggleIcon');
      if (icon) icon.className = `fa-solid ${playing ? 'fa-pause' : 'fa-play'}`;
      const weeklyEl = $('kahfWeeklyName');
      if (weeklyEl && KAHF_RECITERS[kahfWeeklyIdx]) {
        weeklyEl.textContent = KAHF_RECITERS[kahfWeeklyIdx].name;
      }
      const now = $('kahfNow');
      if (now) {
        if (kahfIdx >= 0 && KAHF_RECITERS[kahfIdx]) {
          const savedPos = (!kahfAudio || !kahfAudio.src) ? (parseFloat(store.get(KAHF_POS_KEY, '0')) || 0) : 0;
          now.textContent = `${KAHF_RECITERS[kahfIdx].name}${savedPos > 0 ? ` (${fmtAudioTime(savedPos)})` : ''}`;
        } else {
          now.textContent = 'اختر قارئاً';
        }
      }
      document.querySelectorAll('.kahf-reciter').forEach((b) => {
        const idx = Number(b.dataset.arg);
        b.classList.toggle('is-active', idx === kahfIdx);
        b.classList.toggle('is-weekly', idx === kahfWeeklyIdx);
      });
      if (kahfAudio && kahfAudio.src) {
        const cur = $('kahfCur'); if (cur) cur.textContent = fmtAudioTime(kahfAudio.currentTime);
        const dur = $('kahfDur'); if (dur) dur.textContent = fmtAudioTime(kahfAudio.duration);
        const seek = $('kahfSeek');
        if (seek && !kahfSeeking && kahfAudio.duration > 0) seek.value = String(Math.round((kahfAudio.currentTime / kahfAudio.duration) * 1000));

        // حفظ موضع القراءة والاستماع تلقائياً عند إغلاق التبويب أو كل ثانيتين
        if (!kahfSeeking && kahfAudio.currentTime > 0) {
          const sec = Math.floor(kahfAudio.currentTime);
          if (Math.abs(sec - lastSavedKahfSec) >= 2) {
            lastSavedKahfSec = sec;
            store.set(KAHF_POS_KEY, String(sec));
          }
        }
      }
    }

    function updateKahfVisibility() {
      syncKahfWeeklyReciter();
      renderKahf();
      const btn = $('kahfBtn');
      if (!btn) return;
      const playing = Boolean(kahfAudio && !kahfAudio.paused);
      const friday = isFridayInCity();
      const show = playing || (kahfCfg.on && (kahfCfg.always || friday));
      btn.classList.toggle('hidden', !show);
      btn.classList.toggle('flex', show);
      const pulse = $('kahfPulse');
      if (pulse) pulse.classList.toggle('hidden', !friday);
      // تذكير لطيف مرة واحدة كل جمعة
      if (kahfCfg.on && friday) {
        const day = localDateKey();
        if (store.get(KAHF_NOTICE_KEY) !== day) {
          store.set(KAHF_NOTICE_KEY, day);
          showNoticeToast('يوم الجمعة — يُستحب قراءة سورة الكهف. اضغط «سورة الكهف» للاستماع.', 'fa-book-quran', 15000);
        }
      }
    }

    function ensureKahfAudio() {
      if (kahfAudio) return kahfAudio;
      kahfAudio = new Audio();
      kahfAudio.preload = 'none';
      kahfAudio.addEventListener('timeupdate', renderKahf);
      kahfAudio.addEventListener('loadedmetadata', renderKahf);
      kahfAudio.addEventListener('play', () => { claimAudio('kahf', kahfAudio); renderKahf(); });
      kahfAudio.addEventListener('pause', () => { releaseAudio('kahf'); renderKahf(); });
      kahfAudio.addEventListener('ended', () => {
        releaseAudio('kahf');
        lastSavedKahfSec = 0;
        store.set(KAHF_POS_KEY, '0');
        setKahfStatus('تمّت تلاوة سورة الكهف. تقبّل الله منك.');
        renderKahf();
      });
      kahfAudio.addEventListener('waiting', () => setKahfStatus('جارٍ التحميل...'));
      kahfAudio.addEventListener('playing', () => setKahfStatus(''));
      kahfAudio.addEventListener('error', () => {
        setKahfStatus('تعذّر تحميل هذا القارئ، جرّب قارئاً آخر أو تحقق من الاتصال.');
        renderKahf();
      });
      return kahfAudio;
    }

    function kahfPlayReciter(index) {
      const i = Number(index);
      if (!Number.isInteger(i) || i < 0 || i >= KAHF_RECITERS.length) return;
      const audio = ensureKahfAudio();
      if (i === kahfIdx && audio.src && !audio.error) { kahfToggle(); return; }

      const switchedReciter = (i !== kahfIdx);
      kahfIdx = i;
      store.set(KAHF_RECITER_KEY, String(i));
      store.set(KAHF_WEEK_KEY, String(getKahfWeekNumber()));

      let resumePos = 0;
      if (switchedReciter) {
        // التبديل اليدوي لقارئ آخر يبدأ من البداية بدل نقل موضع قارئ مختلف
        lastSavedKahfSec = 0;
        store.set(KAHF_POS_KEY, '0');
      } else {
        resumePos = parseFloat(store.get(KAHF_POS_KEY, '0')) || 0;
      }

      audio.src = KAHF_RECITERS[i].url;
      audio.volume = (Number($('kahfVolume') ? $('kahfVolume').value : 80) || 80) / 100;
      if (resumePos > 0) {
        audio.currentTime = resumePos;
        setKahfStatus(`استئناف من الموضع المحفوظ (${fmtAudioTime(resumePos)})`);
      } else {
        audio.currentTime = 0;
        setKahfStatus('جارٍ التحميل...');
      }
      renderKahf();
      audio.play().catch(() => setKahfStatus('تعذّر التشغيل التلقائي، اضغط زر التشغيل.'));
    }

    function kahfToggle() {
      if (kahfIdx < 0 || kahfIdx >= KAHF_RECITERS.length) {
        kahfPlayReciter(kahfWeeklyIdx);
        return;
      }
      const audio = ensureKahfAudio();
      if (!audio.src || audio.error) {
        kahfPlayReciter(kahfIdx);
        return;
      }
      if (audio.paused) audio.play().catch(() => setKahfStatus('تعذّر التشغيل، تحقق من الاتصال.'));
      else audio.pause();
    }

    function setupKahf() {
      const saved = store.getJSON(KAHF_KEY, null) || {};
      kahfCfg = { on: saved.on !== false, always: Boolean(saved.always) };

      const list = $('kahfList');
      if (list) {
        setSafeHtml(list, KAHF_RECITERS.map((r, i) => (
          `<button type="button" data-action="kahfPlayReciter" data-arg="${i}" class="kahf-reciter">` +
          `<span class="kahf-reciter-name">${r.name}</span>` +
          `<i class="fa-solid fa-star kahf-weekly-star" aria-hidden="true" title="قارئ هذا الأسبوع"></i>` +
          `</button>`
        )).join(''));
      }
      const on = $('kahfEnabledToggle'); if (on) on.checked = kahfCfg.on;
      const always = $('kahfAlwaysToggle'); if (always) always.checked = kahfCfg.always;
      const save = () => { store.setJSON(KAHF_KEY, kahfCfg); updateKahfVisibility(); };
      if (on) on.addEventListener('change', () => { kahfCfg.on = on.checked; save(); });
      if (always) always.addEventListener('change', () => { kahfCfg.always = always.checked; save(); });

      const seek = $('kahfSeek');
      if (seek) {
        seek.addEventListener('input', () => { kahfSeeking = true; });
        seek.addEventListener('change', () => {
          kahfSeeking = false;
          if (kahfAudio && kahfAudio.duration > 0) kahfAudio.currentTime = (Number(seek.value) / 1000) * kahfAudio.duration;
        });
      }
      const vol = $('kahfVolume');
      if (vol) vol.addEventListener('input', () => { if (kahfAudio) kahfAudio.volume = Number(vol.value) / 100; });

      audioBus.onStolen.kahf = () => { setKahfStatus('تم إيقاف التلاوة مؤقتاً لتشغيل صوت آخر.'); renderKahf(); };
      setInterval(() => { if (!document.hidden) updateKahfVisibility(); }, 60000);
      // حفظ موضع القراءة عند إغلاق التبويب
      const saveKahfPlaybackPos = () => {
        if (kahfAudio && kahfAudio.src && kahfAudio.currentTime > 0) {
          store.set(KAHF_POS_KEY, String(Math.floor(kahfAudio.currentTime)));
        }
      };
      window.addEventListener('beforeunload', saveKahfPlaybackPos);
      window.addEventListener('pagehide', saveKahfPlaybackPos);

      // تحديد قارئ الأسبوع الحالي (مع إعادة تصفير الموضع في أول تشغيل بعد التحديث أو عند تغيّر الجمعة)
      const currentWeekStr = String(getKahfWeekNumber());
      const savedWeek = store.get(KAHF_WEEK_KEY, null);
      if (savedWeek === currentWeekStr) {
        const savedReciterIdx = Number(store.get(KAHF_RECITER_KEY, '-1'));
        if (savedReciterIdx >= 0 && savedReciterIdx < KAHF_RECITERS.length) {
          kahfIdx = savedReciterIdx;
        } else {
          kahfIdx = getWeeklyKahfReciterIdx();
        }
      }
      syncKahfWeeklyReciter();
      updateKahfVisibility();
    }

const tadabburDatabase = [
      {
        verse: "﴿ وَتَوَكَّلْ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ وَسَبِّحْ بِحَمْدِهِ ﴾",
        surah: "سورة الفرقان : 58",
        reflection: "كلُّ سندٍ في هذه الدنيا يزول، وكلُّ ركنٍ يتداعى، إلا ركنَ الله الحيّ الباقي؛ فإذا أودعت أمرك عنده فلن تضلّ ولن تخيب."
      },
      {
        verse: "﴿ لَا تَدْرِي لَعَلَّ اللَّهَ يُحْدِثُ بَعْدَ ذَٰلِكَ أَمْرًا ﴾",
        surah: "سورة الطلاق : 1",
        reflection: "حين تستحكم الحِلقات وتضيق الدروب، يأتيك اللطف الإلهي من زاوية لم تكن تخطر لك على بال، فاطمئن لتدبير ربك."
      },
      {
        verse: "﴿ وَاصْبِرْ لِحُكْمِ رَبِّكَ فَإِنَّكَ بِأَعْيُنِنَا ﴾",
        surah: "سورة الطور : 48",
        reflection: "يا لها من رعاية ويا له من أمان! ما أعظم أن يعلم المؤمن أن معاناته وصبره كلها بمرأى من الله ورعايته."
      },
      {
        verse: "﴿ فَنَادَىٰ فِي الظُّلُمَاتِ أَن لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ ﴾",
        surah: "سورة الأنبياء : 87",
        reflection: "ظلمة الليل، وظلمة البحر، وظلمة بطن الحوت؛ فبدّدها نور التوحيد والاعتراف بالتقصير. ما كُرِب مكروبٌ ولجأ بها إلا فرّج الله عنه."
      },
      {
        verse: "﴿ أَلَيْسَ اللَّهُ بِكَافٍ عَبْدَهُ ﴾",
        surah: "سورة الزمر : 36",
        reflection: "استفهامٌ يملأ القلب طمأنينة ويقيناً.. إذا تولّاك الله برعايته وكفايته فممّن تخاف؟ وبمن تستوحش؟"
      },
      {
        verse: "﴿ إِنَّ مَعَ الْعُسْرِ يُسْرًا ﴾",
        surah: "سورة الشرح : 6",
        reflection: "لم يقل بعد العسر، بل قال 'معه'! في طيّات المحنة تولد المنحة، ومع كل ضيق مفتاحُ فرجٍ قد اقترب."
      },
      {
        verse: "﴿ وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ ﴾",
        surah: "سورة غافر : 60",
        reflection: "الملكُ الجليل يأمرك بسؤاله ويعدك بالعطاء؛ فلا تجعل بينك وبينه حاجزاً، وابسط كفّ الرجاء بيقين."
      },
      {
        verse: "﴿ وَاخْفِضْ لَهُمَا جَنَاحَ الذُّلِّ مِنَ الرَّحْمَةِ وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا ﴾",
        surah: "سورة الإسراء : 24",
        reflection: "الذلّ للوالدين عزٌّ ورِفعة، والدعاء لهما وفاءٌ لأيامٍ سهروا فيها لترتاح، وتألّموا فيها لتسعد."
      },
      {
        verse: "﴿ وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ﴾",
        surah: "سورة البقرة : 186",
        reflection: "لم يقل سبحانه 'فقل لهم'، بل تولّى الإجابة مباشرةً بلا واسطة، ليدلّك على شدة قربه وسرعة إجابته."
      },
      {
        verse: "﴿ فَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَيَجْعَلَ اللَّهُ فِيهِ خَيْرًا كَثِيرًا ﴾",
        surah: "سورة النساء : 19",
        reflection: "كم من أمرٍ ساءك في بدايته فكانت فيه نجاتك ورفعتك! حكمة الله أوسع من إدراكنا القاصر."
      },
      {
        verse: "﴿ قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ﴾",
        surah: "سورة الزمر : 53",
        reflection: "نداء تفيض منه الرأفة والمغفرة؛ مهما عظمت ذنوبك فإن عفو الله أعظم، فلا تيأس وأقبل على التوبة."
      },
      {
        verse: "﴿ وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ ﴾",
        surah: "سورة الحديد : 4",
        reflection: "معيّة توجب الحياء وتسكب الأنس في الروح؛ لن تشعر بالوحشة أبداً ما دام ربك يراك ويسمعك ويعلم سرك."
      },
      {
        verse: "﴿ وَمَا كَانَ رَبُّكَ نَسِيًّا ﴾",
        surah: "سورة مريم : 64",
        reflection: "دعواتك الصادقة، دموعك الخفية، ونياتك الطيبة.. لم يُنسَ منها شيء، بل لها أوانٌ محتوم يُشرق فيه العطاء."
      },
      {
        verse: "﴿ إِنَّ رَبِّي لَطِيفٌ لِّمَا يَشَاءُ ﴾",
        surah: "سورة يوسف : 100",
        reflection: "قالها يوسف بعد الجُبّ والسجن والابتلاء؛ لأن اللطف الإلهي يسري في الخفاء ليصنع أعظم النهايات الجميلة."
      },
      {
        verse: "﴿ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ﴾",
        surah: "سورة البقرة : 286",
        reflection: "كل ثقلٍ تحمله على كتفك، قد قدّر الله أن لديك القوة والقدرة على تجاوزه، فاستعن به ولا تعجز."
      },
      {
        verse: "﴿ وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ ﴾",
        surah: "سورة الطلاق : 2-3",
        reflection: "التقوى هي المفتاح السري لكل الأبواب المغلقة، وتفتح آفاق الرزق من حيث لم يخطر ببالك."
      },
      {
        verse: "﴿ الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾",
        surah: "سورة الرعد : 28",
        reflection: "لا راحة للروح التائهة ولا سكون للفؤاد القلق إلا بالرجوع الدائم إلى ذكر من خلقه وسوّاه."
      },
      {
        verse: "﴿ وَعَسَىٰ أَن تُحِبُّوا شَيْئًا وَهُوَ شَرٌّ لَّكُمْ ۗ وَاللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ ﴾",
        surah: "سورة البقرة : 216",
        reflection: "سلّم زمام أمرك لله، فكم من أمنية حرصنا عليها لو تحققت لكانت شقاءً، والله يعلم عواقب الأمور."
      },
      {
        verse: "﴿ إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ ﴾",
        surah: "سورة يوسف : 86",
        reflection: "الشكوى إلى الناس تشتيت، والشكوى إلى الله عزٌّ وعبادة وتفريجٌ سريع لكل كرب."
      },
      {
        verse: "﴿ وَأُفَوِّضُ أَمْرِي إِلَى اللَّهِ ۚ إِنَّ اللَّهَ بَصِيرٌ بِالْعِبَادِ ﴾",
        surah: "سورة غافر : 44",
        reflection: "التفويض راحة البال؛ تلقي حمولك كلها بين يدي بصيرٍ عليم لا تخفى عليه خافية."
      },
      {
        verse: "﴿ وَقُل رَّبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ ﴾",
        surah: "سورة الإسراء : 80",
        reflection: "دعاءٌ يجمع لك التوفيق في كل بداياتك ونهاياتك؛ لتكون خطواتك كلها لله وبالله."
      },
      {
        verse: "﴿ وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ ۖ إِنَّهُ لَا يَيْأَسُ مِن رَّوْحِ اللَّهِ إِلَّا الْقَوْمُ الْكَافِرُونَ ﴾",
        surah: "سورة يوسف : 87",
        reflection: "مهما طال ليل الأحزان، فإن نسائم روح الله وفرجه قادمة لا محالة؛ فاستبشر خيراً."
      },
      {
        verse: "﴿ وَمَا تَفْعَلُوا مِنْ خَيْرٍ يَعْلَمْهُ اللَّهُ ﴾",
        surah: "سورة البقرة : 197",
        reflection: "أعمالك الصالحة، إحسانك الخفي، وإماطتك للأذى.. لا تضيع ذرة منها في سجلّ العليم الخبير."
      },
      {
        verse: "﴿ وَقُولُوا لِلنَّاسِ حُسْنًا ﴾",
        surah: "سورة البقرة : 83",
        reflection: "الكلمة الطيبة بلسمٌ للقلوب وصدقة جارية؛ اترك أثراً حسناً في كل مجلسٍ تحلّ به."
      },
      {
        verse: "﴿ وَمَا كَانَ اللَّهُ لِيُضِيعَ إِيمَانَكُمْ ۚ إِنَّ اللَّهَ بِالنَّاسِ لَرَءُوفٌ رَّحِيمٌ ﴾",
        surah: "سورة البقرة : 143",
        reflection: "صلاتك، صبرك، وحرصك على الخير لن يذهب سدى، فرأفة الله بالمؤمنين تسبق كل شيء."
      },
      {
        verse: "﴿ وَأَحْسِنُوا ۛ إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ ﴾",
        surah: "سورة البقرة : 195",
        reflection: "الإحسان في العبادة وفي التعامل مع الخلق هو أسرع الطرق لمحبة الرحمن ورضوانه."
      },
      {
        verse: "﴿ رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ ﴾",
        surah: "سورة القصص : 24",
        reflection: "تجرّد موسى عليه السلام من حوله وقوته وأعلن افتقاره لله، فرُزق الأمان والزوجة والعمل والنبوة."
      },
      {
        verse: "﴿ وَجَزَاهُم بِمَا صَبَرُوا جَنَّةً وَحَرِيرًا ﴾",
        surah: "سورة الإنسان : 12",
        reflection: "مرارة الصبر في الدنيا أيامٌ معدودة، وحلاوة الجزاء في جنات النعيم خلودٌ لا ينقطع."
      },
      {
        verse: "﴿ هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ ﴾",
        surah: "سورة الرحمن : 60",
        reflection: "قاعدة ربانية راسخة؛ أحسِن إلى عباد الله يحسن الله إليك، وقدّم المعروف تلقَ أضعافه."
      },
      {
        verse: "﴿ سَيَجْعَلُ اللَّهُ بَعْدَ عُسْرٍ يُسْرًا ﴾",
        surah: "سورة الطلاق : 7",
        reflection: "وعدٌ حقٌّ لا يتخلف؛ فكل كربة في نهايتها انفراج، وكل دمعة حزن سيعقبها ضحكٌ ورضا."
      },

      {
        verse: "﴿ وَاصْبِرْ وَمَا صَبْرُكَ إِلَّا بِاللَّهِ ۚ وَلَا تَحْزَنْ عَلَيْهِمْ وَلَا تَكُ فِي ضَيْقٍ مِّمَّا يَمْكُرُونَ ﴾",
        surah: "سورة النحل : 127",
        reflection: "الصبر معونةٌ من الله يمدّ بها قلبك، واليقين بأن مكر الخلق لا يضرّ مع رعاية الخالق وكفايته."
      },
      {
        verse: "﴿ أَلَمْ يَعْلَم بِأَنَّ اللَّهَ يَرَىٰ ﴾",
        surah: "سورة العلق : 14",
        reflection: "آيةٌ تهزّ الوجدان، وتردع النفس عند الغفلة، وتبعث الأنس في الطاعة الخفية التي لا يراها أحد سواه."
      },
      {
        verse: "﴿ وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ ﴾",
        surah: "سورة الأعراف : 156",
        reflection: "سعةٌ إلهية لا يحدّها قنوط؛ مهما بلغت ذنوبك أو عظمت آلامك، فأنت داخلٌ في دائرة رحمته التي لا تنتهي."
      },
      {
        verse: "﴿ ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ فَإِذَا الَّذِي بَيْنَكَ وَبَيْنَهُ عَدَاوَةٌ كَأَنَّهُ وَلِيٌّ حَمِيمٌ ﴾",
        surah: "سورة فصلت : 34",
        reflection: "قوة الإحسان تذيب جليد الخصومة، وتحوّل القلوب القاسية إلى أوفى وأنصح الأصدقاء."
      },
      {
        verse: "﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾",
        surah: "سورة طه : 114",
        reflection: "لم يأمر الله نبيه بالاستزادة من شيء في الدنيا إلا من العلم؛ فبالعلم تنير البصيرة وتزكو النفوس."
      },
      {
        verse: "﴿ فَاسْتَجَبْنَا لَهُ وَنَجَّيْنَاهُ مِنَ الْغَمِّ ۚ وَكَذَٰلِكَ نُنجِي الْمُؤْمِنِينَ ﴾",
        surah: "سورة الأنبياء : 88",
        reflection: "'وكذلك ننجي المؤمنين' وعدٌ دائمٌ إلى يوم القيامة؛ فالنجاة من الكروب ليست خاصة بالأنبياء وحدهم."
      },
      {
        verse: "﴿ إِنَّ رَبِّي قَرِيبٌ مُّجِيبٌ ﴾",
        surah: "سورة هود : 61",
        reflection: "قريبٌ يسمع نبضات قلبك الخافقة قبل أن تبوح بها، مجيبٌ قادرٌ على إعطائك فوق ما تسأل وترجو."
      },
      {
        verse: "﴿ وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ ﴾",
        surah: "سورة الضحى : 4",
        reflection: "عزاءٌ لكل محروم في دنياه؛ فما أعدّه الله لك في المآل أعظم وأبقى من كل ما فاتك في هذه الدار."
      },
      {
        verse: "﴿ وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ ﴾",
        surah: "سورة الضحى : 5",
        reflection: "عطاءٌ ليس بعده حزن؛ لن يتركك الله في ألمك، بل سيفيض عليك من فضله حتى ترضى نفسك ويطيب خاطرك."
      },
      {
        verse: "﴿ أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ ﴾",
        surah: "سورة الضحى : 6",
        reflection: "تذكّر كم من مضيقٍ مررت به فكفاك، وكم من همٍّ أثقلك فأزال؛ فكما كان معك بالأمس، لن يخذلك اليوم."
      },
      {
        verse: "﴿ وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ ﴾",
        surah: "سورة هود : 88",
        reflection: "كل نجاحٍ أو بركةٍ إنما هي محضُ فضلٍ من الله، فتبرأ من حولك وقوتك واعتمد على توفيقه وتيسيره."
      },
      {
        verse: "﴿ كَلَّا إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ ﴾",
        surah: "سورة الشعراء : 62",
        reflection: "البحر أمامهم والعدو خلفهم، ولكن يقين موسى شقّ البحر أمامه؛ فاليقين بالله يفتح المستحيل."
      },
      {
        verse: "﴿ وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ﴾",
        surah: "سورة الطلاق : 3",
        reflection: "حسبه: أي كافيه ومغنيه عن كل أحد؛ فإذا كفاك الله فمن ذا الذي يستطيع أن يضرك أو يمنع رزقك؟"
      },
      {
        verse: "﴿ إِنَّ اللَّهَ مَعَ الَّذِينَ اتَّقَوا وَّالَّذِينَ هُم مُّحْسِنُونَ ﴾",
        surah: "سورة النحل : 128",
        reflection: "معيةٌ خاصةٌ للنصر والتأييد والحفظ؛ مفتاحها تقوى السر وحسن الخلق والإحسان إلى الناس."
      },
      {
        verse: "﴿ قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا هُوَ مَوْلَانَا ﴾",
        surah: "سورة التوبة : 51",
        reflection: "قال 'كتب لنا' ولم يقل 'علينا'؛ لأن كل قضاء للمؤمن يؤول إلى خيره ورفعته وإن ظاهره المشقة."
      },
      {
        verse: "﴿ رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ﴾",
        surah: "سورة آل عمران : 8",
        reflection: "الثبات على الحق نعمة عظيمة لا تُنال إلا بطلب المعونة الدائمة من مقلّب القلوب والأبصار."
      },
      {
        verse: "﴿ وَمَا كَانَ اللَّهُ مُعَذِّبَهُمْ وَهُمْ يَسْتَغْفِرُونَ ﴾",
        surah: "سورة الأنفال : 33",
        reflection: "الاستغفار أمانٌ باقٍ في الأرض؛ يرفع البلاء ويجلب الأرزاق ويمحو الأوزار ويشرح الصدور."
      },
      {
        verse: "﴿ فَاصْبِرْ صَبْرًا جَمِيلًا ﴾",
        surah: "سورة المعارج : 5",
        reflection: "الصبر الجميل هو صبرٌ هادئ بلا شكوى لغير الله، ورضا لا يشوبه سخط، وثقة بأن القادم أجمل."
      },
      {
        verse: "﴿ أَمَّن يُجِيبُ الْمُضْطَرَّ إِذَا دَعَاهُ وَيَكْشِفُ السُّوءَ ﴾",
        surah: "سورة النمل : 62",
        reflection: "حين تنقطع الأسباب الأرضية وتنسد الأبواب، يبقى باب السماء مفتوحاً يسمع دعاء المضطر ويجبر كسره."
      },
      {
        verse: "﴿ وَاللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ ﴾",
        surah: "سورة البقرة : 232",
        reflection: "قاعدةٌ لطرد القلق والحسرة؛ سلّم لتقدير الحكيم العليم، فما منعه عنك إلا ليدفع عنك شراً خفياً."
      },
      {
        verse: "﴿ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ﴾",
        surah: "سورة إبراهيم : 7",
        reflection: "الشكر قيدُ النعم الموجودة، وصيدُ النعم المفقودة؛ كلما لهج لسانك بالحمد، اتسع عطاء ربك وفضله."
      },
      {
        verse: "﴿ وَاسْجُدْ وَاقْتَرِب ﴾",
        surah: "سورة العلق : 19",
        reflection: "أقصر مسافة بين همومك وحلولها، وبين دعواتك وإجابتها، هي وضع جبهتك على الأرض خاشعاً لله."
      },
      {
        verse: "﴿ ادْعُوا رَبَّكُمْ تَضَرُّعًا وَخُفْيَةً ﴾",
        surah: "سورة الأعراف : 55",
        reflection: "دعاء الخفاء أبلغ في الإخلاص، وأرجى في الإجابة، وأقرب إلى رحمة الله ولطفه."
      },
      {
        verse: "﴿ وَمَا أَنفَقْتُم مِّن شَيْءٍ فَهُوَ يُخْلِفُهُ ۖ وَهُوَ خَيْرُ الرَّازِقِينَ ﴾",
        surah: "سورة سبأ : 39",
        reflection: "ما نقص مالٌ من صدقة، وعوض الله في الدنيا والآخرة أوسع وأكرم مما بذلت وأنفق بكثير."
      },
      {
        verse: "﴿ فَسَبِّحْ بِحَمْدِ رَبِّكَ وَكُن مِّنَ السَّاجِدِينَ ﴾",
        surah: "سورة الحجر : 98",
        reflection: "دواء ضيق الصدر وكدر الخاطر وتسلية القلب: كثرة التسبيح والارتماء في رحاب السجود."
      },
      {
        verse: "﴿ إِنَّ اللَّهَ يَدْفَعُ عَنِ الَّذِينَ آمَنُوا ﴾",
        surah: "سورة الحج : 38",
        reflection: "كم من كيدٍ ومكروه صُرف عنك في الغيب وأنت لا تدري؛ لأن الله يتولى الدفاع عن أوليائه."
      },
      {
        verse: "﴿ سَلَامٌ قَوْلًا مِّن رَّبٍّ رَّحِيمٍ ﴾",
        surah: "سورة يس : 58",
        reflection: "أعظم أمنيات أهل الجنة؛ سلامٌ مباشر من الرحمن الرحيم يملأ أرواحهم سكينةً ورضواناً أبدياً."
      },
      {
        verse: "﴿ يَمْحُو اللَّهُ مَا يَشَاءُ وَيُثْبِتُ ۖ وَعِندَهُ أُمُّ الْكِتَابِ ﴾",
        surah: "سورة الرعد : 39",
        reflection: "الدعاء يردّ القضاء، والصدقة تدفع البلاء، وصلة الرحم تزيد في البركة؛ فألحّ في سؤال الخير."
      },
      {
        verse: "﴿ وَمَا كَانَ رَبُّكَ لِيُهْلِكَ الْقُرَىٰ بِظُلْمٍ وَأَهْلُهَا مُصْلِحُونَ ﴾",
        surah: "سورة هود : 117",
        reflection: "الإصلاح صمام أمان للأمم والمجتمعات؛ لم يقل صالحون بل قال مصلحون يبثون الخير والعدل."
      },
      {
        verse: "﴿ وَأَيُّوبَ إِذْ نَادَىٰ رَبَّهُ أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ ﴾",
        surah: "سورة الأنبياء : 83",
        reflection: "بعد سنوات طويلة من الابتلاء والمرض، ما زاد أدبه مع ربه إلا إشراقاً، فكان كشف الضر أسرع مما يظن."
      },
      {
        verse: "﴿ فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ ﴾",
        surah: "سورة البقرة : 152",
        reflection: "علاقةٌ تبادلية بين العبد وربّه: كلما ذَكَرتَه ذَكَرَك، وكلما شَكَرتَه زادَك؛ فالشكرُ صيانةُ النعمَة، والتذكُّر نورُ القلب."
      },
      {
        verse: "﴿ يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ ﴾",
        surah: "سورة البقرة : 153",
        reflection: "الصبرُ سلاحٌ تطلب به عونَ الله، والصلاة صلةٌ تثبت القلب عند الحاجة؛ فمن جمع بينهما وجد العون الذي يرجوه."
      },
      {
        verse: "﴿ يَا أَيُّهَا الَّذِينَ آمَنُوا اصْبِرُوا وَصَابِرُوا وَرَابِطُوا وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُفْلِحُونَ ﴾",
        surah: "سورة آل عمران : 200",
        reflection: "صبرٌ على الفرائض، وصبرٌ على مشقَّاتها، وربَاطٌ عليها؛ فمن اجتمعت عنده فلح بالمفلحين."
      },
      {
        verse: "﴿ وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ ﴾",
        surah: "سورة آل عمران : 139",
        reflection: "العزّة بالإيمان لا بكثرة الأعوان ولا المال؛ فمن فرط في اليقين هُزم، ومن ثبت عليه لم يُهنَّ."
      },
      {
        verse: "﴿ مَن جَاءَ بِالْحَسَنَةِ فَلَهُ عَشْرُ أَمْثَالِهَا وَمَن جَاءَ بِالسَّيِّئَةِ فَلَا يُجْزَىٰ إِلَّا مِثْلَهَا وَهُمْ لَا يُظْلَمُونَ ﴾",
        surah: "سورة الأنعام : 160",
        reflection: "عدلٌ وفضلٌ معًا: الحسنات تُضاعَف رحمةً، ومن جاء بالسيئات لا يُجزى إلا مثلَها عدلًا؛ فابتهل إلى الفضل لا إلى الحساب."
      },
      {
        verse: "﴿ قَالَا رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ ﴾",
        surah: "سورة الأعراف : 23",
        reflection: "أولُ دعاءٍ في الكتاب: اعترافٌ بالذنب ومسألةُ العفو والرحمة؛ فمن سلك هذا الطريق نجا، ومن أضاعه خسر."
      },
      {
        verse: "﴿ وَإِن يَمْسَسْكَ اللَّهُ بِضُرٍّ فَلَا كَاشِفَ لَهُ إِلَّا هُوَ وَإِن يُرِدْكَ بِخَيْرٍ فَلَا رَادَّ لِفَضْلِهِ يُصِيبُ بِهِ مَن يَشَاءُ مِنْ عِبَادِهِ وَهُوَ الْغَفُورُ الرَّحِيمُ ﴾",
        surah: "سورة يونس : 107",
        reflection: "لا كاشف للضرِّ إلا هو، ولا رادٍّ لفضله؛ فكلُّ عافيةٍ من عنده، فليكن القلب شاكراً لا مشغولًا بالأسباب."
      },
      {
        verse: "﴿ أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ ﴾",
        surah: "سورة يونس : 62",
        reflection: "الولاءُ لله يصون القلب من الخوف والحزن؛ فمن ثبت في المحبة نال من الرضا ما لا يُلقَى في سواها."
      },
      {
        verse: "﴿ وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ ﴾",
        surah: "سورة العنكبوت : 69",
        reflection: "من جاهد في طاعة الله هداه سبيلاً بعد سبيل؛ فمن صدَق الجدَّ لم يُغَرَّه ولم يُقَصَّر الفضل عنه."
      },
      {
        verse: "﴿ إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ ﴾",
        surah: "سورة الحجر : 9",
        reflection: "نزّله الله وحَفِظَه حفظاً؛ فمن حاول أن يُحرِّفه فقد قارب الخسارة، والكتاب باقٍ في الصدور."
      },
      {
        verse: "﴿ إِذْ أَوَى الْفِتْيَةُ إِلَى الْكَهْفِ فَقَالُوا رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا ﴾",
        surah: "سورة الكهف : 10",
        reflection: "الفتية اختاروا الوحدة مع الإيمان وطلبوا الرحمة من عنده؛ فحفظهم الله وهداهم، فمن أراد الرشد فليسأله إياه."
      },
      {
        verse: "﴿ قَالَ رَبِّ اشْرَحْ لِي صَدْرِي ﴾",
        surah: "سورة طه : 25",
        reflection: "طلب موسى شرحَ الصدر قبل كلامه؛ فمن فُتح للقلب فتحاً سهّل الله عليه البلاغ."
      },
      {
        verse: "﴿ وَإِنِّي لَغَفَّارٌ لِّمَن تَابَ وَآمَنَ وَعَمِلَ صَالِحًا ثُمَّ اهْتَدَىٰ ﴾",
        surah: "سورة طه : 82",
        reflection: "التوبة ليست ندمًا فحسب؛ بل إصلاحٌ للطريق: من تاب وعمل صالحاً ثم اهتدى فقد لقي غفراناً."
      },
      {
        verse: "﴿ وَالَّذِينَ كَفَرُوا أَعْمَالُهُمْ كَسَرَابٍ بِقِيعَةٍ يَحْسَبُهُ الظَّمْآنُ مَاءً حَتَّىٰ إِذَا جَاءَهُ لَمْ يَجِدْهُ شَيْئًا وَوَجَدَ اللَّهَ عِندَهُ فَوَفَّاهُ حِسَابَهُ وَاللَّهُ سَرِيعُ الْحِسَابِ ﴾",
        surah: "سورة النور : 39",
        reflection: "الأعمال بلا إيمان كالسراب: يستظنه الظَّمآن ماءً فيوصله فلا يجد؛ فمن عمل سوى الله فقد خسر."
      },
      {
        verse: "﴿ وَعِبَادُ الرَّحْمَٰنِ الَّذِينَ يَمْشُونَ عَلَى الْأَرْضِ هَوْنًا وَإِذَا خَاطَبَهُمُ الْجَاهِلُونَ قَالُوا سَلَامًا ﴾",
        surah: "سورة الفرقان : 63",
        reflection: "لهم شيمتان جميلتان: يمشون على الأرض هونًا، وإذا خاطبهم الجاهلون قالوا سلامًا؛ فلنجعلها شيمتنا أيضًا."
      },
      {
        verse: "﴿ وَالَّذِينَ يَقُولُونَ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا ﴾",
        surah: "سورة الفرقان : 74",
        reflection: "دعاءٌ يصلح البيت: أن تجعل الأهل قرة عين لصاحبه، ويهيئه الله ليكون إماماً للمتقين؛ فبيت التقوى يُبنى بهذا الدعاء."
      },
      {
        verse: "﴿ وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ ﴾",
        surah: "سورة الشعراء : 80",
        reflection: "الشفاءُ بيد الله؛ فليكن الدواء سبباً لا فاعلاً."
      },
      {
        verse: "﴿ وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ ﴾",
        surah: "سورة الأنبياء : 107",
        reflection: "رسالته رحمةً للعالمين؛ فمَن آمن به دخل في سكون الرحمة وحسن الجزاء، وكل الخير في اقتفاء أثره."
      },
      {
        verse: "﴿ مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً وَلَنَجْزِيَنَّهُمْ أَجْرَهُم بِأَحْسَنِ مَا كَانُوا يَعْمَلُونَ ﴾",
        surah: "سورة النحل : 97",
        reflection: "الحياة الطيبة ثمرة العمل الصالح بإيمان، ولا فرق بين ذكرٍ وأنثى في الأجر؛ فالفضل كل الفضل لإحسان الله."
      },
      {
        verse: "﴿ ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ إِنَّ رَبَّكَ هُوَ أَعْلَمُ بِمَن ضَلَّ عَن سَبِيلِهِ وَهُوَ أَعْلَمُ بِالْمُهْتَدِينَ ﴾",
        surah: "سورة النحل : 125",
        reflection: "الدعوة إلى سبيل ربك بالحكمة والموعظة الحسنة وجدلٍ بالتي هي أحسن؛ فالهدى ينال الناس بلطفٍ لا بعنف."
      },
      {
        verse: "﴿ إِنَّ الْإِنسَانَ خُلِقَ هَلُوعًا ﴾",
        surah: "سورة المعارج : 19",
        reflection: "الإنسان خُلق هلوعاً عند الشدّ؛ فمن لزم الذكر والصبر نجا من جزاع القلب."
      },
      {
        verse: "﴿ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ﴾",
        surah: "سورة الشرح : 5",
        reflection: "مع كل عُسر يُسر وعدٌ من ربّك؛ فليكن القلب مطمئناً لأن بعد العسر فسحة."
      },
      {
        verse: "﴿ وَالْعَصْرِ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ ﴾",
        surah: "سورة العصر : 1-3",
        reflection: "كلُّ إنسانٍ في خسار إلا من جمع الإيمان والعمل الصالح والتواصي بالحق والصبر؛ فمعيارُ النجاة هذا لا طولُ الدهر."
      },
      {
        verse: "﴿ لَهُ مُعَقِّبَاتٌ مِّن بَيْنِ يَدَيْهِ وَمِنْ خَلْفِهِ يَحْفَظُونَهُ مِنْ أَمْرِ اللَّهِ إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ وَإِذَا أَرَادَ اللَّهُ بِقَوْمٍ سُوءًا فَلَا مَرَدَّ لَهُ وَمَا لَهُم مِّن دُونِهِ مِن وَالٍ ﴾",
        surah: "سورة الرعد : 11",
        reflection: "الملائكة تحفظ الإنسان من حوله، ولا تغييرَ لمُقادير قومٍ حتى يغيّروا ما بأنفسهم؛ فالتغيير يبدأ من الداخل ثم يظهر في الأحوال."
      },
      {
        verse: "﴿ فَإِذَا فَرَغْتَ فَانصَبْ ﴾",
        surah: "سورة الشرح : 7",
        reflection: "فإذا فرغتَ فانصب: فالفراغ مدخلٌ لعملٍ جديد لا ضياعٌ له."
      },
      {
        verse: "﴿ مَّا يَفْعَلُ اللَّهُ بِعَذَابِكُمْ إِن شَكَرْتُمْ وَآمَنتُمْ وَكَانَ اللَّهُ شَاكِرًا عَلِيمًا ﴾",
        surah: "سورة النساء : 147",
        reflection: "ما يفعَل الله بعذابكم إن شَكرتُم؛ فليكن الشكر أماناً من العذاب."
      },
      {
        verse: "﴿ وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ ﴾",
        surah: "سورة القلم : 4",
        reflection: "وصفه الله بخُلُقٍ عظيم؛ فيه قدوةٌ للأخلاق يُقتدى بها، فمن حَسُن خُلقه نال الرضا ومحبة الناس."
      },
      {
        verse: "﴿ يَا أَيُّهَا الَّذِينَ آمَنُوا إِن تَنصُرُوا اللَّهَ يَنصُرْكُمْ وَيُثَبِّتْ أَقْدَامَكُمْ ﴾",
        surah: "سورة محمد : 7",
        reflection: "إن نصرتم الله بنصرة دينه نصرَكم وثبت أقدامكم؛ فمن أعان دين الله أعانه الله."
      },
      {
        verse: "﴿ قُلِ اللَّهُمَّ مَالِكَ الْمُلْكِ تُؤْتِي الْمُلْكَ مَن تَشَاءُ وَتَنزِعُ الْمُلْكَ مِمَّن تَشَاءُ وَتُعِزُّ مَن تَشَاءُ وَتُذِلُّ مَن تَشَاءُ بِيَدِكَ الْخَيْرُ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ﴾",
        surah: "سورة آل عمران : 26",
        reflection: "المُلك والعزّة كلها بيده؛ فمن أراد العز فليرجع إلى الله لا إلى الوسائط."
      },
      {
        verse: "﴿ يَا أَيُّهَا الَّذِينَ آمَنُوا تُوبُوا إِلَى اللَّهِ تَوْبَةً نَّصُوحًا عَسَىٰ رَبُّكُمْ أَن يُكَفِّرَ عَنكُمْ سَيِّئَاتِكُمْ وَيُدْخِلَكُمْ جَنَّاتٍ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ يَوْمَ لَا يُخْزِي اللَّهُ النَّبِيَّ وَالَّذِينَ آمَنُوا مَعَهُ نُورُهُمْ يَسْعَىٰ بَيْنَ أَيْدِيهِمْ وَبِأَيْمَانِهِمْ يَقُولُونَ رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ ﴾",
        surah: "سورة التحريم : 8",
        reflection: "توبوا توبةً نصوحاً؛ فليكن الندمُ فتحةً لنورٍ من الله."
      },
];

