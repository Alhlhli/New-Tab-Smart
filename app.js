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

    // ===== يوم الجمعة: سورة الكهف بصوت 10 قرّاء =====
    const KAHF_KEY = 'tv_kahf';
    const KAHF_RECITER_KEY = 'tv_kahf_reciter';
    const KAHF_NOTICE_KEY = 'tv_kahf_notice';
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
    const KAHF_POS_KEY = 'tv_kahf_pos';
    let lastSavedKahfSec = -1;
    let kahfCfg = { on: true, always: false };
    let kahfAudio = null;
    let kahfIdx = -1;
    let kahfSeeking = false;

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

    function positionKahfBtn() { /* الزر داخل شريط أزرار الزاوية في هذا الدمج */ }

    function setKahfStatus(text) {
      const el = $('kahfStatus');
      if (el) el.textContent = text || '';
    }

    function renderKahf() {
      const playing = Boolean(kahfAudio && !kahfAudio.paused && !kahfAudio.ended);
      const btn = $('kahfBtn');
      if (btn) btn.classList.toggle('is-playing', playing);
      const icon = $('kahfToggleIcon');
      if (icon) icon.className = `fa-solid ${playing ? 'fa-pause' : 'fa-play'}`;
      const now = $('kahfNow');
      if (now) now.textContent = kahfIdx >= 0 ? KAHF_RECITERS[kahfIdx].name : 'اختر قارئاً';
      document.querySelectorAll('.kahf-reciter').forEach((b) => b.classList.toggle('is-active', Number(b.dataset.arg) === kahfIdx));
      if (kahfAudio) {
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
      const btn = $('kahfBtn');
      if (!btn) return;
      const playing = Boolean(kahfAudio && !kahfAudio.paused);
      const friday = isFridayInCity();
      const show = playing || (kahfCfg.on && (kahfCfg.always || friday));
      btn.classList.toggle('hidden', !show);
      btn.classList.toggle('flex', show);
      const pulse = $('kahfPulse');
      if (pulse) pulse.classList.toggle('hidden', !friday);
      if (show) positionKahfBtn();
      // تذكير لطيف مرة واحدة كل جمعة
      if (kahfCfg.on && isFridayInCity()) {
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
      kahfAudio.addEventListener('ended', () => { releaseAudio('kahf'); setKahfStatus('تمّت تلاوة سورة الكهف. تقبّل الله منك.'); renderKahf(); });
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
      kahfIdx = i;
      store.set(KAHF_RECITER_KEY, String(i));
      audio.src = KAHF_RECITERS[i].url;
      audio.volume = (Number($('kahfVolume') ? $('kahfVolume').value : 80) || 80) / 100;
      // استعادة موضع القراءة المحفوظ إن وجد
      const savedPos = parseFloat(store.get(KAHF_POS_KEY, '0')) || 0;
      if (savedPos > 0) {
        audio.currentTime = savedPos;
      }
      setKahfStatus(savedPos > 0 ? `استئناف من الموضع المحفوظ (${fmtAudioTime(savedPos)})` : 'جارٍ التحميل...');
      renderKahf();
      audio.play().catch(() => setKahfStatus('تعذّر التشغيل التلقائي، اضغط زر التشغيل.'));
    }

    function kahfToggle() {
      if (kahfIdx < 0) { kahfPlayReciter(Number(store.get(KAHF_RECITER_KEY, '0')) || 0); return; }
      const audio = ensureKahfAudio();
      if (audio.paused) audio.play().catch(() => setKahfStatus('تعذّر التشغيل، تحقق من الاتصال.'));
      else audio.pause();
    }

    function setupKahf() {
      const saved = store.getJSON(KAHF_KEY, null) || {};
      kahfCfg = { on: saved.on !== false, always: Boolean(saved.always) };

      const list = $('kahfList');
      if (list) {
        setSafeHtml(list, KAHF_RECITERS.map((r, i) => `<button type="button" data-action="kahfPlayReciter" data-arg="${i}" class="kahf-reciter">${r.name}</button>`).join(''));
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
      window.addEventListener('resize', positionKahfBtn);
      document.addEventListener('tv-lang-change', () => setTimeout(positionKahfBtn, 50));
      setInterval(updateKahfVisibility, 60000);
      // حفظ موضع القراءة عند إغلاق التبويب
      const saveKahfPlaybackPos = () => {
        if (kahfAudio && kahfAudio.currentTime > 0) {
          store.set(KAHF_POS_KEY, String(Math.floor(kahfAudio.currentTime)));
        }
      };
      window.addEventListener('beforeunload', saveKahfPlaybackPos);
      window.addEventListener('pagehide', saveKahfPlaybackPos);

      // استعادة القارئ والموضع المحفوظين
      const savedReciterIdx = Number(store.get(KAHF_RECITER_KEY, '-1'));
      if (savedReciterIdx >= 0 && savedReciterIdx < KAHF_RECITERS.length) {
        kahfIdx = savedReciterIdx;
        const savedPos = parseFloat(store.get(KAHF_POS_KEY, '0')) || 0;
        const nowEl = $('kahfNow');
        if (nowEl) nowEl.textContent = `${KAHF_RECITERS[kahfIdx].name}${savedPos > 0 ? ` (الموضع: ${fmtAudioTime(savedPos)})` : ''}`;
      }

      updateKahfVisibility();
      renderKahf();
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

    // --- 2. CITIES DATABASE (مواقيت الصلاة تُحسب فلكياً من الإحداثيات والمنطقة الزمنية وطريقة الحساب) ---
    const SAUDI_TZ = 'Asia/Riyadh';
    const DEFAULT_CITY = 'makkah';

    const citiesDatabase = {
      buraidah: { name: 'بريدة', region: 'منطقة القصيم • توقيت أم القرى', lat: 26.3592, lon: 43.9818, tz: SAUDI_TZ, method: 'ummalqura' },
      unaizah: { name: 'عنيزة', region: 'منطقة القصيم • توقيت أم القرى', lat: 26.0843, lon: 43.9936, tz: SAUDI_TZ, method: 'ummalqura' },
      riyadh: { name: 'الرياض', region: 'العاصمة • توقيت أم القرى', lat: 24.7136, lon: 46.6753, tz: SAUDI_TZ, method: 'ummalqura' },
      makkah: { name: 'مكة المكرمة', region: 'البلد الحرام • توقيت أم القرى', lat: 21.3891, lon: 39.8579, tz: SAUDI_TZ, method: 'ummalqura' },
      madinah: { name: 'المدينة المنورة', region: 'طيبة الطيبة • توقيت أم القرى', lat: 24.5247, lon: 39.5692, tz: SAUDI_TZ, method: 'ummalqura' },
      jeddah: { name: 'جدة', region: 'عروس البحر الأحمر', lat: 21.5433, lon: 39.1728, tz: SAUDI_TZ, method: 'ummalqura' },
      dammam: { name: 'الدمام والخبر', region: 'المنطقة الشرقية', lat: 26.4207, lon: 50.0888, tz: SAUDI_TZ, method: 'ummalqura' },
      ahsa: { name: 'الأحساء (الهفوف)', region: 'واحة النخيل • الشرقية', lat: 25.3648, lon: 49.5876, tz: SAUDI_TZ, method: 'ummalqura' },
      taif: { name: 'الطائف', region: 'عروس المصايف', lat: 21.2854, lon: 40.4222, tz: SAUDI_TZ, method: 'ummalqura' },
      tabuk: { name: 'تبوك', region: 'منطقة تبوك الشمالية', lat: 28.3835, lon: 36.5662, tz: SAUDI_TZ, method: 'ummalqura' },
      abha: { name: 'أبها وعسير', region: 'منطقة عسير الجنوبية', lat: 18.2164, lon: 42.5053, tz: SAUDI_TZ, method: 'ummalqura' },
      hail: { name: 'حائل', region: 'عروس الشمال', lat: 27.5114, lon: 41.7208, tz: SAUDI_TZ, method: 'ummalqura' },
      jazan: { name: 'جازان', region: 'لؤلؤة الجنوب', lat: 16.8892, lon: 42.5511, tz: SAUDI_TZ, method: 'ummalqura' },
      najran: { name: 'نجران', region: 'جنوب المملكة', lat: 17.4924, lon: 44.1277, tz: SAUDI_TZ, method: 'ummalqura' },
      jouf: { name: 'سكاكا والجوف', region: 'منطقة الجوف', lat: 29.9697, lon: 40.2064, tz: SAUDI_TZ, method: 'ummalqura' },
      yanbu: { name: 'ينبع البحر', region: 'الساحل الغربي', lat: 24.0900, lon: 38.0600, tz: SAUDI_TZ, method: 'ummalqura' },
      dubai: { name: 'دبي', region: 'دولة الإمارات العربية', lat: 25.2048, lon: 55.2708, tz: 'Asia/Dubai', method: 'uae' },
      abudhabi: { name: 'أبوظبي', region: 'دولة الإمارات العربية', lat: 24.4539, lon: 54.3773, tz: 'Asia/Dubai', method: 'uae' },
      manama: { name: 'المنامة', region: 'مملكة البحرين', lat: 26.2285, lon: 50.5860, tz: 'Asia/Bahrain', method: 'mwl' },
      kuwait: { name: 'مدينة الكويت', region: 'دولة الكويت الشقيقة', lat: 29.3759, lon: 47.9774, tz: 'Asia/Kuwait', method: 'kuwait' },
      doha: { name: 'الدوحة', region: 'دولة قطر', lat: 25.2854, lon: 51.5310, tz: 'Asia/Qatar', method: 'qatar' },
      muscat: { name: 'مسقط', region: 'سلطنة عُمان', lat: 23.5880, lon: 58.3829, tz: 'Asia/Muscat', method: 'mwl' },
      cairo: { name: 'القاهرة', region: 'جمهورية مصر العربية', lat: 30.0444, lon: 31.2357, tz: 'Africa/Cairo', method: 'egypt' },
      amman: { name: 'عمّان', region: 'المملكة الأردنية الهاشمية', lat: 31.9454, lon: 35.9284, tz: 'Asia/Amman', method: 'mwl' },
      baghdad: { name: 'بغداد', region: 'جمهورية العراق', lat: 33.3152, lon: 44.3661, tz: 'Asia/Baghdad', method: 'mwl' },
      jerusalem: { name: 'القدس الشريف', region: 'فلسطين المحتلة', lat: 31.7683, lon: 35.2137, tz: 'Asia/Jerusalem', method: 'mwl' }
    };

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

    // محرك التخزين الهجين فائق السرعة (v2.0.0):
    // 1) قراءة فورية (0ms) من ذاكرة الكاش لتجنب حجز الـ Main Thread عبر localStorage في كل ثانية.
    // 2) مزامنة غير متزامنة مع chrome.storage.local (لخدمة الـ Service Worker في الخلفية).
    // 3) مزامنة سحابية عبر chrome.storage.sync للمهام والإعدادات بين أجهزة المستخدم.
    const SYNCABLE_KEYS = new Set([
      'tv_active_city', 'tv_custom_city', 'tv_prayer_adv', 'tv_theme_preset', 'tv_custom_color',
      'tv_ui_scale', 'tv_lang', 'tv_clock_24h', 'tv_clock_style', 'tv_clock_numerals',
      'tv_clock_lite_marks', 'tv_date_focus', 'tv_tasks_data', 'tv_scratchpad',
      'tv_tasbih_target', 'tv_tasbih_alert', 'tv_tasbih_reset_mode', 'tv_adhan_enabled',
      'tv_adhan_volume', 'tv_adhan_source', 'tv_adhan_notify', 'tv_remind_before',
      'tv_remind_after', 'tv_remind_hourly', 'tv_remind_tone', 'tv_remind_hourly_tone',
      'tv_remind_volume', 'tv_burn_in', 'tv_open_links_mode', 'tv_shortcut_hints'
    ]);
    const ALARM_KEYS = new Set([
      'tv_active_city', 'tv_custom_city', 'tv_prayer_adv', 'tv_adhan_enabled',
      'tv_adhan_notify', 'tv_remind_before', 'tv_remind_after', 'tv_remind_hourly',
      'tv_focus_v2', 'tv_lang', 'tv_clock_24h'
    ]);
    const hasChromeStorage = typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local;
    const memStoreCache = new Map();
    const syncDebounceTimers = new Map();
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k) memStoreCache.set(k, localStorage.getItem(k));
      }
    } catch (e) { /* localStorage غير متاح */ }

    function scheduleCloudSync(key, strVal) {
      if (!hasChromeStorage || !chrome.storage.sync || !SYNCABLE_KEYS.has(key) || strVal.length >= 7000) return;
      if (syncDebounceTimers.has(key)) clearTimeout(syncDebounceTimers.get(key));
      syncDebounceTimers.set(key, setTimeout(() => {
        syncDebounceTimers.delete(key);
        try { chrome.storage.sync.set({ [key]: strVal }); } catch (e) {}
      }, 1200));
    }

    const store = {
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
        try { localStorage.setItem(key, strVal); } catch (e) { /* التخزين غير متاح */ }
        if (hasChromeStorage) {
          try {
            chrome.storage.local.set({ [key]: strVal });
            scheduleCloudSync(key, strVal);
            if (ALARM_KEYS.has(key) && chrome.runtime && chrome.runtime.sendMessage) {
              const p = chrome.runtime.sendMessage({ action: 'SYNC_ALARMS' });
              if (p && typeof p.catch === 'function') p.catch(() => {});
            }
          } catch (e) { /* خارج سياق الإضافة */ }
        }
      },
      remove(key) {
        memStoreCache.delete(key);
        if (syncDebounceTimers.has(key)) {
          clearTimeout(syncDebounceTimers.get(key));
          syncDebounceTimers.delete(key);
        }
        try { localStorage.removeItem(key); } catch (e) { /* التخزين غير متاح */ }
        if (hasChromeStorage) {
          try {
            chrome.storage.local.remove(key);
            if (SYNCABLE_KEYS.has(key) && chrome.storage.sync) chrome.storage.sync.remove(key);
          } catch (e) {}
        }
      },
      getJSON(key, fallback = null) {
        try {
          const raw = this.get(key, null);
          if (raw === null) return fallback;
          const parsed = JSON.parse(raw);
          return parsed === null || parsed === undefined ? fallback : parsed;
        } catch (e) { return fallback; }
      },
      setJSON(key, value) { this.set(key, JSON.stringify(value)); },
      syncAllToBackground() {
        if (!hasChromeStorage) return;
        try {
          const mergeAndPush = (cloudData) => {
            chrome.storage.local.get(null, (localData) => {
              if (chrome.runtime && chrome.runtime.lastError) { /* تجاهل خطأ القراءة غير الحرج */ }
              let restored = false;
              const sources = [cloudData || {}, localData || {}];
              sources.forEach((src) => {
                Object.keys(src).forEach((k) => {
                  if (k.startsWith('tv_') && !memStoreCache.has(k) && typeof src[k] === 'string') {
                    memStoreCache.set(k, src[k]);
                    try { localStorage.setItem(k, src[k]); } catch (e) {}
                    restored = true;
                  }
                });
              });
              const payload = {};
              memStoreCache.forEach((v, k) => {
                if (k.startsWith('tv_')) payload[k] = v;
              });
              const merged = Object.assign({}, localData || {}, payload);
              chrome.storage.local.set(merged, () => {
                if (chrome.runtime && chrome.runtime.sendMessage) {
                  const p = chrome.runtime.sendMessage({ action: 'SYNC_ALARMS' });
                  if (p && typeof p.catch === 'function') p.catch(() => {});
                }
              });
              if (restored) {
                try {
                  loadSavedTheme();
                  loadUiScale();
                  loadTasks();
                  setupScratchpad();
                  const savedCustomCity = store.getJSON('tv_custom_city', null);
                  if (isValidCustomCity(savedCustomCity)) citiesDatabase.user_custom = savedCustomCity;
                  const savedCity = store.get('tv_active_city');
                  if (savedCity && citiesDatabase[savedCity]) selectCity(savedCity, { persist: false });
                  renderPrayers(new Date());
                } catch (e) {}
              }
            });
          };
          if (chrome.storage.sync) {
            chrome.storage.sync.get(null, (syncData) => {
              if (chrome.runtime && chrome.runtime.lastError) { mergeAndPush({}); return; }
              mergeAndPush(syncData || {});
            });
          } else {
            mergeAndPush({});
          }
        } catch (e) {}
      }
    };

    if (hasChromeStorage && chrome.storage.onChanged) {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area === 'local' || area === 'sync') {
          Object.keys(changes).forEach((k) => {
            const nv = changes[k].newValue;
            if (typeof nv === 'string') {
              memStoreCache.set(k, nv);
              try { localStorage.setItem(k, nv); } catch (e) {}
            }
          });
        }
      });
    }
    window.addEventListener('storage', (e) => {
      if (e.key) {
        if (e.newValue === null) memStoreCache.delete(e.key);
        else memStoreCache.set(e.key, e.newValue);
      }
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

    // يعرض الذكر المحدد ويصفّر عداده
    function setQuickDhikr(index) {
      quickDhikrIdx = index % quickDhikrList.length;
      quickDhikrCountVal = 0;
      $('quickDhikrText').textContent = quickDhikrList[quickDhikrIdx].text;
      const ctaEl = $('quickDhikrCta');
      if (ctaEl) ctaEl.textContent = quickDhikrList[quickDhikrIdx].name;
      $('quickDhikrVirtue').textContent = quickDhikrList[quickDhikrIdx].virtue;
      $('quickDhikrCount').textContent = 0;
    }

    function nextQuickDhikr() {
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
      quickDhikrCountVal++;
      $('quickDhikrCount').textContent = quickDhikrCountVal;
      pulseTasbihButton('tasbihCenterBtn');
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
      const saved = Number(store.get(TASBIH_TARGET_KEY, '100'));
      return Number.isFinite(saved) && saved > 0 ? saved : 100;
    }

    // ===== تنبيه عند الوصول لرقم معيّن =====
    let tasbihAlert = { on: false, n: 100, scope: 'period', repeat: false, sound: true };

    function loadTasbihAlert() {
      const saved = store.getJSON(TASBIH_ALERT_KEY, null) || {};
      const n = Math.round(Number(saved.n));
      tasbihAlert = {
        on: Boolean(saved.on),
        n: Number.isFinite(n) && n >= 1 ? Math.min(100000, n) : 100,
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
      bind('tasbihAlertToggle', (el) => { tasbihAlert.on = el.checked; });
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
          store.set(TASBIH_TARGET_KEY, String(Number(targetSelect.value) || 100));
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

    // --- 5. TO-DO TASKS ---
    let myTasks = [
      { id: 1, text: 'قراءة ورد القرآن اليومي وتدبر آياته', done: false },
      { id: 2, text: 'أذكار الصباح والمساء والاستغفار', done: true },
      { id: 3, text: 'صلاة الوتر وركعتي الضحى', done: false }
    ];

    function loadTasks() {
      const saved = store.getJSON('tv_tasks_data', null);
      if (Array.isArray(saved)) {
        myTasks = saved
          .filter((t) => t && Number.isFinite(Number(t.id)) && typeof t.text === 'string')
          .map((t) => ({ id: Number(t.id), text: t.text, done: Boolean(t.done) }));
      }
      renderTasks();
    }

    function saveTasks() {
      store.setJSON('tv_tasks_data', myTasks);
      renderTasks();
    }

    function renderTasks() {
      const container = $('tasksListContainer');
      container.replaceChildren();
      let pendingCount = 0;

      myTasks.forEach((task) => {
        if (!task.done) pendingCount++;
        const item = document.createElement('div');
        item.className = 'flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/10 transition hover:border-accent/40';
        setSafeHtml(item, `
          <div class="flex items-center gap-2 cursor-pointer" data-action="toggleTask" data-arg="${task.id}">
            <div class="w-4 h-4 rounded-md border ${task.done ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-slate-500'} flex items-center justify-center text-[10px]">
              ${task.done ? '<i class="fa-solid fa-check"></i>' : ''}
            </div>
            <span class="text-xs ${task.done ? 'line-through opacity-50' : 'opacity-90'} font-tajawal">${escapeHtml(task.text)}</span>
          </div>
          <button data-action="deleteTask" data-arg="${task.id}" title="حذف المهمة" class="opacity-50 hover:opacity-100 hover:text-red-400 p-1 text-xs">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        `);
        container.appendChild(item);
      });

      $('pendingTasksBadge').textContent = pendingCount;
    }

    function toggleTask(id) {
      id = Number(id);
      myTasks = myTasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
      saveTasks();
    }

    function deleteTask(id) {
      id = Number(id);
      myTasks = myTasks.filter((t) => t.id !== id);
      saveTasks();
    }

    function addNewTask() {
      const input = $('newTaskInput');
      const text = input.value.trim();
      if (!text) return;
      myTasks.push({ id: Date.now(), text, done: false });
      input.value = '';
      saveTasks();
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

      const width = dash.clientWidth;
      const height = dash.clientHeight || 800;
      if (!width) return;

      const useHeight = !!layoutData.relativeToHeight;

      let maxBottom = 0;
      LAYOUT_WIDGETS.forEach(({ id }) => {
        const el = $(id);
        const rect = layoutData.widgets[id];
        if (!el || !rect) return;

        el.style.left = `${rect.x * width}px`;
        el.style.width = `${Math.max(0, rect.w * width)}px`;

        const topPx = rect.y * (useHeight ? height : width);
        const heightPx = rect.h * (useHeight ? height : width);

        el.style.top = `${topPx}px`;
        el.style.height = `${Math.max(0, heightPx)}px`;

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
      if (!['widgets', 'layout', 'appearance', 'prayer', 'adhan'].includes(tab)) return;
      document.querySelectorAll('[data-settings-tab]').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.settingsTab === tab);
      });
      document.querySelectorAll('[data-settings-panel]').forEach((panel) => {
        panel.classList.toggle('hidden', panel.dataset.settingsPanel !== tab);
      });
      const popover = $('settingsPopover');
      if (popover) popover.scrollTop = 0;
      if (tab === 'prayer') renderPrayerAdvUI();
    }

    // تقسيمات جاهزة هندسية متناسقة (تُطبّق كنسب من عرض اللوحة)
    const LAYOUT_PRESETS = {
      // 1) نمط التوازن والتركيز الروحي
      focus: {
        widgetCityHeader: { x: 0.006, y: 0.008, w: 0.28, h: 0.038 },
        widgetRamadanCountdown: { x: 0.292, y: 0.008, w: 0.28, h: 0.038 },
        widgetDatesCalendar: { x: 0.578, y: 0.008, w: 0.416, h: 0.038 },
        widgetDigitalClock: { x: 0.006, y: 0.052, w: 0.58, h: 0.125 },
        widgetPrayerStatusCards: { x: 0.592, y: 0.052, w: 0.402, h: 0.125 },
        widgetPrayerRowBar: { x: 0.006, y: 0.183, w: 0.988, h: 0.058 },
        widgetAyahCard: { x: 0.006, y: 0.247, w: 0.454, h: 0.155 },
        widgetDhikrCard: { x: 0.466, y: 0.247, w: 0.264, h: 0.155 },
        widgetWeatherCard: { x: 0.736, y: 0.247, w: 0.258, h: 0.155 }
      },
      // 2) النمط الشبكي المنظم بأبعاد متوازنة ومتساوية
      grid: {
        widgetCityHeader: { x: 0.006, y: 0.008, w: 0.24, h: 0.038 },
        widgetRamadanCountdown: { x: 0.252, y: 0.008, w: 0.24, h: 0.038 },
        widgetDatesCalendar: { x: 0.498, y: 0.008, w: 0.496, h: 0.038 },
        widgetDigitalClock: { x: 0.006, y: 0.052, w: 0.49, h: 0.13 },
        widgetPrayerStatusCards: { x: 0.504, y: 0.052, w: 0.49, h: 0.13 },
        widgetPrayerRowBar: { x: 0.006, y: 0.188, w: 0.988, h: 0.058 },
        widgetAyahCard: { x: 0.006, y: 0.252, w: 0.325, h: 0.155 },
        widgetDhikrCard: { x: 0.337, y: 0.252, w: 0.325, h: 0.155 },
        widgetWeatherCard: { x: 0.668, y: 0.252, w: 0.326, h: 0.155 }
      },
      // 3) نمط المصحف والتدبر (مساحة فسيحة بارزة للآية الكريمة)
      quran: {
        widgetCityHeader: { x: 0.006, y: 0.008, w: 0.28, h: 0.038 },
        widgetRamadanCountdown: { x: 0.292, y: 0.008, w: 0.28, h: 0.038 },
        widgetDatesCalendar: { x: 0.578, y: 0.008, w: 0.416, h: 0.038 },
        widgetAyahCard: { x: 0.006, y: 0.052, w: 0.52, h: 0.21 },
        widgetDigitalClock: { x: 0.532, y: 0.052, w: 0.462, h: 0.10 },
        widgetPrayerStatusCards: { x: 0.532, y: 0.158, w: 0.462, h: 0.104 },
        widgetPrayerRowBar: { x: 0.006, y: 0.268, w: 0.988, h: 0.058 },
        widgetDhikrCard: { x: 0.006, y: 0.332, w: 0.49, h: 0.135 },
        widgetWeatherCard: { x: 0.504, y: 0.332, w: 0.49, h: 0.135 }
      }
    };

    // بناء إحداثيات هندسية ذكية تملأ كامل ارتفاع الشاشة بدون أي تداخل إطلاقاً
    function generateSmartPresetGeometry(presetName) {
      if (presetName === 'focus' || presetName === 'grid') {
        return {
          widgetCityHeader: { x: 0.008, w: 0.24, y: 0.012, h: 0.07 },
          widgetRamadanCountdown: { x: 0.258, w: 0.32, y: 0.012, h: 0.07 },
          widgetDatesCalendar: { x: 0.588, w: 0.404, y: 0.012, h: 0.07 },
          widgetDigitalClock: { x: 0.008, w: 0.32, y: 0.095, h: 0.23 },
          widgetAnalogClockCard: { x: 0.338, w: 0.17, y: 0.095, h: 0.23 },
          widgetPomodoroCard: { x: 0.518, w: 0.23, y: 0.095, h: 0.23 },
          widgetPrayerStatusCards: { x: 0.758, w: 0.234, y: 0.095, h: 0.23 },
          widgetAyahCard: { x: 0.008, w: 0.32, y: 0.34, h: 0.46 },
          widgetDhikrCard: { x: 0.338, w: 0.324, y: 0.34, h: 0.46 },
          widgetWeatherCard: { x: 0.672, w: 0.32, y: 0.34, h: 0.46 },
          widgetPrayerRowBar: { x: 0.008, w: 0.984, y: 0.815, h: 0.17 }
        };
      } else if (presetName === 'quran') {
        return {
          widgetCityHeader: { x: 0.008, w: 0.24, y: 0.012, h: 0.07 },
          widgetRamadanCountdown: { x: 0.258, w: 0.32, y: 0.012, h: 0.07 },
          widgetDatesCalendar: { x: 0.588, w: 0.404, y: 0.012, h: 0.07 },
          widgetDigitalClock: { x: 0.008, w: 0.32, y: 0.095, h: 0.22 },
          widgetAnalogClockCard: { x: 0.338, w: 0.17, y: 0.095, h: 0.22 },
          widgetPomodoroCard: { x: 0.518, w: 0.23, y: 0.095, h: 0.22 },
          widgetPrayerStatusCards: { x: 0.758, w: 0.234, y: 0.095, h: 0.22 },
          widgetAyahCard: { x: 0.008, w: 0.42, y: 0.33, h: 0.47 },
          widgetDhikrCard: { x: 0.438, w: 0.28, y: 0.33, h: 0.47 },
          widgetWeatherCard: { x: 0.728, w: 0.264, y: 0.33, h: 0.47 },
          widgetPrayerRowBar: { x: 0.008, w: 0.984, y: 0.815, h: 0.17 }
        };
      }
      return null;
    }

    function applyLayoutPreset(preset) {
      if (!layoutIsAllowed()) return;
      if (preset === 'classic') {
        resetCustomLayout();
        closeAllPopovers();
        displayRandomAyah();
        fetchWeather();
        return;
      }

      const generated = generateSmartPresetGeometry(preset);
      if (!generated) return;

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

      widget.append(dragHandle, resizeHandle);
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

      layoutDrag = {
        id: widget.id,
        mode,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        rect: { ...rect },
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
      } else {
        const minWidth = Math.min(layoutDrag.rect.w, LAYOUT_MIN_CARD_WIDTH / width);
        const minHeight = Math.min(layoutDrag.rect.h, LAYOUT_MIN_CARD_HEIGHT / width);

        let newWidth = layoutDrag.rect.w - dx;
        let newX = layoutDrag.rect.x + dx;

        if (newWidth < minWidth) {
          newWidth = minWidth;
          newX = layoutDrag.rect.x + layoutDrag.rect.w - minWidth;
        }
        if (newX < 0) {
          newX = 0;
          newWidth = layoutDrag.rect.x + layoutDrag.rect.w;
        }
        newWidth = Math.min(newWidth, 1 - newX);

        next = {
          x: newX,
          y: layoutDrag.rect.y,
          w: Math.max(minWidth, newWidth),
          h: Math.max(minHeight, layoutDrag.rect.h + dy)
        };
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
        layoutData.base[finished.id] = { ...current };
        layoutData.scale[finished.id] = 100;
        saveLayoutData();
        refreshScaleControl(finished.id);
      }
    }

    function resetCustomLayout() {
      setLayoutEditing(false);
      layoutData = null;
      layoutDrag = null;
      store.remove(LAYOUT_STORAGE_KEY);

      const dash = layoutDashboard();
      if (dash) {
        dash.classList.remove('custom-layout', 'layout-editing');
        dash.scrollTop = 0;
      }
      clearLayoutInlineGeometry();
      syncScaleControls();
    }

    function setupLayoutCustomization() {
      loadLayoutData();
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

    // --- 6. POPOVERS ---
    function closeAllPopovers() {
      document.querySelectorAll('.popover-card').forEach((el) => {
        el.classList.add('hidden');
      });
      const shareModal = $('shareCardModal');
      if (shareModal) shareModal.classList.add('hidden');
      const ssModal = $('screensaverModal');
      if (ssModal) ssModal.classList.add('hidden');
      const stModal = $('smartStoreModal');
      if (stModal) stModal.classList.add('hidden');
      $('popoverBackdrop').classList.add('hidden');
    }

    function togglePopover(id) {
      const target = $(id);
      if (!target) return;
      const wasOpen = !target.classList.contains('hidden');
      closeAllPopovers();
      if (!wasOpen) {
        target.classList.remove('hidden');
        if (id === 'prayerScheduleModal') {
          try { renderPrayerSchedule(); } catch (e) {}
        }
        $('popoverBackdrop').classList.remove('hidden');
      }
    }

    // --- 7. THEMES & COLOR ENGINE ---
    function hexToRgb(hex) {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result
        ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
        : null;
    }

    function applyThemeClass(themeClass) {
      const classes = document.body.classList;
      Array.from(classes).filter((c) => c.startsWith('theme-')).forEach((c) => classes.remove(c));
      classes.add(themeClass);
    }

    // المتغيرات المخصصة تُكتب على body لأن كلاس الثيم يعرّف المتغيرات عليه أيضاً
    function applyCustomColor(hex) {
      const rgb = hexToRgb(hex);
      if (!rgb) return;
      const style = document.body.style;
      style.setProperty('--accent-color', hex);
      style.setProperty('--accent-rgb', `${rgb.r} ${rgb.g} ${rgb.b}`);
      style.setProperty('--glow-color', `rgb(${rgb.r} ${rgb.g} ${rgb.b} / 0.35)`);
      store.set('tv_custom_color', hex);
    }

    function clearCustomColor() {
      ['--accent-color', '--accent-rgb', '--glow-color'].forEach((prop) => document.body.style.removeProperty(prop));
      store.remove('tv_custom_color');
    }

    function syncColorPicker() {
      const hex = getComputedStyle(document.body).getPropertyValue('--accent-color').trim();
      if (/^#[0-9a-f]{6}$/i.test(hex)) $('customColorPicker').value = hex;
    }

    function setThemePreset(themeClass) {
      applyThemeClass(themeClass);
      clearCustomColor();
      store.set('tv_theme_preset', themeClass);
      syncColorPicker();
      closeAllPopovers();
    }

    function loadSavedTheme() {
      const savedTheme = store.get('tv_theme_preset', 'theme-beige');
      applyThemeClass(/^theme-[a-z]+$/.test(savedTheme) ? savedTheme : 'theme-beige');
      const savedColor = store.get('tv_custom_color', '');
      if (savedColor) applyCustomColor(savedColor);
      syncColorPicker();
    }

    // --- 8. CITY SELECTION & GPS ---
    const METHOD_BY_COUNTRY = {
      sa: 'ummalqura', ye: 'ummalqura', bh: 'ummalqura', om: 'ummalqura',
      qa: 'qatar', ae: 'uae', kw: 'kuwait',
      eg: 'egypt', sd: 'egypt', ly: 'egypt',
      pk: 'karachi', in: 'karachi', bd: 'karachi', af: 'karachi',
      us: 'isna', ca: 'isna', tr: 'turkey',
      sg: 'singapore', my: 'singapore', id: 'singapore', bn: 'singapore',
      ir: 'tehran',
      jo: 'mwl', ps: 'mwl', sy: 'mwl', lb: 'mwl', iq: 'mwl',
      dz: 'mwl', ma: 'mwl', tn: 'mwl', mr: 'mwl',
      gb: 'mwl', fr: 'mwl', de: 'mwl', es: 'mwl', it: 'mwl', nl: 'mwl', se: 'mwl'
    };

    const COUNTRY_DEFAULT_TZ = {
      sa: 'Asia/Riyadh', qa: 'Asia/Qatar', ae: 'Asia/Dubai', kw: 'Asia/Kuwait',
      bh: 'Asia/Bahrain', om: 'Asia/Muscat', ye: 'Asia/Aden', eg: 'Africa/Cairo',
      jo: 'Asia/Amman', ps: 'Asia/Jerusalem', sy: 'Asia/Damascus', lb: 'Asia/Beirut',
      iq: 'Asia/Baghdad', sd: 'Africa/Khartoum', ly: 'Africa/Tripoli', tn: 'Africa/Tunis',
      dz: 'Africa/Algiers', ma: 'Africa/Casablanca', mr: 'Africa/Nouakchott',
      tr: 'Europe/Istanbul', ir: 'Asia/Tehran', pk: 'Asia/Karachi', in: 'Asia/Kolkata',
      bd: 'Asia/Dhaka', af: 'Asia/Kabul', my: 'Asia/Kuala_Lumpur', sg: 'Asia/Singapore',
      bn: 'Asia/Brunei', gb: 'Europe/London', fr: 'Europe/Paris', de: 'Europe/Berlin',
      it: 'Europe/Rome', es: 'Europe/Madrid', nl: 'Europe/Amsterdam', se: 'Europe/Stockholm',
      no: 'Europe/Oslo', ch: 'Europe/Zurich', at: 'Europe/Vienna', be: 'Europe/Brussels',
      jp: 'Asia/Tokyo', kr: 'Asia/Seoul', cn: 'Asia/Shanghai'
    };

    // توسيع قاعدة المدن المرجعية المدمجة (إحداثيات WGS84 رسمية دقيقة)
    Object.assign(citiesDatabase, {
      rass: { name: 'الرس', region: 'منطقة القصيم • توقيت أم القرى', lat: 25.8694, lon: 43.4973, tz: SAUDI_TZ, method: 'ummalqura' },
      bukayriyah: { name: 'البكيرية', region: 'منطقة القصيم • توقيت أم القرى', lat: 26.1442, lon: 43.6593, tz: SAUDI_TZ, method: 'ummalqura' },
      badaya: { name: 'البدائع', region: 'منطقة القصيم • توقيت أم القرى', lat: 25.9936, lon: 43.7221, tz: SAUDI_TZ, method: 'ummalqura' },
      mithnab: { name: 'المذنب', region: 'منطقة القصيم • توقيت أم القرى', lat: 25.8601, lon: 44.2223, tz: SAUDI_TZ, method: 'ummalqura' },
      zulfi: { name: 'الزلفي', region: 'منطقة الرياض • توقيت أم القرى', lat: 26.2995, lon: 44.8154, tz: SAUDI_TZ, method: 'ummalqura' },
      majmaah: { name: 'المجمعة', region: 'منطقة الرياض • توقيت أم القرى', lat: 25.9038, lon: 45.3437, tz: SAUDI_TZ, method: 'ummalqura' },
      kharj: { name: 'الخرج', region: 'منطقة الرياض • توقيت أم القرى', lat: 24.1556, lon: 47.3120, tz: SAUDI_TZ, method: 'ummalqura' },
      dawadmi: { name: 'الدوادمي', region: 'منطقة الرياض • توقيت أم القرى', lat: 24.5077, lon: 44.3924, tz: SAUDI_TZ, method: 'ummalqura' },
      hafar: { name: 'حفر الباطن', region: 'المنطقة الشرقية • توقيت أم القرى', lat: 28.4328, lon: 45.9708, tz: SAUDI_TZ, method: 'ummalqura' },
      jubail: { name: 'الجبيل', region: 'المنطقة الشرقية • توقيت أم القرى', lat: 27.0174, lon: 49.6225, tz: SAUDI_TZ, method: 'ummalqura' },
      khamis: { name: 'خميس مشيط', region: 'منطقة عسير • توقيت أم القرى', lat: 18.3060, lon: 42.7289, tz: SAUDI_TZ, method: 'ummalqura' },
      bisha: { name: 'بيشة', region: 'منطقة عسير • توقيت أم القرى', lat: 20.0005, lon: 42.6052, tz: SAUDI_TZ, method: 'ummalqura' },
      baha: { name: 'الباحة', region: 'منطقة الباحة • توقيت أم القرى', lat: 20.0129, lon: 41.4677, tz: SAUDI_TZ, method: 'ummalqura' },
      arar: { name: 'عرعر', region: 'الحدود الشمالية • توقيت أم القرى', lat: 30.9753, lon: 41.0381, tz: SAUDI_TZ, method: 'ummalqura' },
      qurayyat: { name: 'القريات', region: 'منطقة الجوف • توقيت أم القرى', lat: 31.3318, lon: 37.3428, tz: SAUDI_TZ, method: 'ummalqura' },
      ula: { name: 'العلا', region: 'منطقة المدينة المنورة • توقيت أم القرى', lat: 26.6085, lon: 37.9232, tz: SAUDI_TZ, method: 'ummalqura' },
      alexandria: { name: 'الإسكندرية', region: 'مصر • الهيئة المصرية العامة', lat: 31.2001, lon: 29.9187, tz: 'Africa/Cairo', method: 'egypt' },
      sanaa: { name: 'صنعاء', region: 'اليمن • توقيت أم القرى', lat: 15.3694, lon: 44.1910, tz: 'Asia/Aden', method: 'ummalqura' },
      aden: { name: 'عدن', region: 'اليمن • توقيت أم القرى', lat: 12.7855, lon: 45.0187, tz: 'Asia/Aden', method: 'ummalqura' },
      damascus: { name: 'دمشق', region: 'سوريا • رابطة العالم الإسلامي', lat: 33.5138, lon: 36.2765, tz: 'Asia/Damascus', method: 'mwl' },
      beirut: { name: 'بيروت', region: 'لبنان • رابطة العالم الإسلامي', lat: 33.8938, lon: 35.5018, tz: 'Asia/Beirut', method: 'mwl' },
      khartoum: { name: 'الخرطوم', region: 'السودان • الهيئة المصرية', lat: 15.5007, lon: 32.5599, tz: 'Africa/Khartoum', method: 'egypt' },
      tripoli: { name: 'طرابلس', region: 'ليبيا • الهيئة المصرية', lat: 32.8872, lon: 13.1913, tz: 'Africa/Tripoli', method: 'egypt' },
      tunis: { name: 'تونس العاصمة', region: 'تونس • رابطة العالم الإسلامي', lat: 36.8065, lon: 10.1815, tz: 'Africa/Tunis', method: 'mwl' },
      algiers: { name: 'الجزائر العاصمة', region: 'الجزائر • رابطة العالم الإسلامي', lat: 36.7538, lon: 3.0588, tz: 'Africa/Algiers', method: 'mwl' },
      casablanca: { name: 'الدار البيضاء', region: 'المغرب • رابطة العالم الإسلامي', lat: 33.5731, lon: -7.5898, tz: 'Africa/Casablanca', method: 'mwl' },
      rabat: { name: 'الرباط', region: 'المغرب • رابطة العالم الإسلامي', lat: 34.0209, lon: -6.8416, tz: 'Africa/Casablanca', method: 'mwl' },
      istanbul: { name: 'إسطنبول', region: 'تركيا • رئاسة الشؤون الدينية', lat: 41.0082, lon: 28.9784, tz: 'Europe/Istanbul', method: 'turkey' },
      ankara: { name: 'أنقرة', region: 'تركيا • رئاسة الشؤون الدينية', lat: 39.9334, lon: 32.8597, tz: 'Europe/Istanbul', method: 'turkey' },
      kualalumpur: { name: 'كوالالمبور', region: 'ماليزيا • معيار ماليزيا وسنغافورة', lat: 3.1390, lon: 101.6869, tz: 'Asia/Kuala_Lumpur', method: 'singapore' },
      jakarta: { name: 'جاكرتا', region: 'إندونيسيا • معيار جنوب شرق آسيا', lat: -6.2088, lon: 106.8456, tz: 'Asia/Jakarta', method: 'singapore' },
      london: { name: 'لندن (London)', region: 'المملكة المتحدة • رابطة العالم الإسلامي', lat: 51.5074, lon: -0.1278, tz: 'Europe/London', method: 'mwl' },
      paris: { name: 'باريس (Paris)', region: 'فرنسا • رابطة العالم الإسلامي', lat: 48.8566, lon: 2.3522, tz: 'Europe/Paris', method: 'mwl' },
      berlin: { name: 'برلين (Berlin)', region: 'ألمانيا • رابطة العالم الإسلامي', lat: 52.5200, lon: 13.4050, tz: 'Europe/Berlin', method: 'mwl' },
      newyork: { name: 'نيويورك (New York)', region: 'الولايات المتحدة • ISNA', lat: 40.7128, lon: -74.0060, tz: 'America/New_York', method: 'isna' },
      toronto: { name: 'تورنتو (Toronto)', region: 'كندا • ISNA', lat: 43.6532, lon: -79.3832, tz: 'America/Toronto', method: 'isna' }
    });

    function normalizeArabicQuery(str) {
      return String(str || '')
        .trim()
        .toLowerCase()
        .replace(/[ً-ٰٟ]/g, '')
        .replace(/[أإآ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي');
    }

    function setupCityPicker(filterText = '') {
      const container = $('cityButtonsGrid');
      container.replaceChildren();

      const normQ = normalizeArabicQuery(filterText);
      const keys = Object.keys(citiesDatabase).filter((key) => {
        if (!normQ) return true;
        const c = citiesDatabase[key];
        return normalizeArabicQuery(c.name).includes(normQ) || normalizeArabicQuery(c.region).includes(normQ) || key.includes(normQ);
      });

      keys.forEach((key) => {
        const c = citiesDatabase[key];
        const isActive = key === activeCityKey;
        const btn = document.createElement('button');
        btn.className = `p-2.5 rounded-xl text-right transition border ${
          isActive
            ? 'bg-accent-subtle border-accent text-accent font-bold'
            : 'bg-white/5 border-white/10 opacity-90 hover:border-accent/40'
        }`;
        setSafeHtml(btn, `
          <div class="flex items-center justify-between">
            <span class="text-xs font-black">${escapeHtml(c.name)}</span>
            <i class="fa-solid ${isActive ? 'fa-circle-check text-accent' : 'fa-circle opacity-20'} text-[10px]"></i>
          </div>
          <span class="text-[10px] opacity-60 block mt-0.5 truncate">${escapeHtml(c.region)}</span>
        `);
        btn.onclick = () => selectCity(key);
        container.appendChild(btn);
      });

      if (keys.length === 0) {
        setSafeHtml(container, `
          <div class="col-span-2 text-center py-4 opacity-70">
            <span>لم يتم العثور على مدينة مطابقة في القائمة.</span>
          </div>
        `);
      }
    }

    function filterCities(value) {
      setupCityPicker(value.trim());
    }

    function clearCitySearchResults() {
      const results = $('citySearchResults');
      if (results) results.replaceChildren();
    }

    function setCitySearchHint(text) {
      const hint = $('citySearchHint');
      if (hint) hint.textContent = text;
    }

    async function resolveTimezoneForCoords(lat, lon, countryCode) {
      const cc = String(countryCode || '').toLowerCase();
      if (COUNTRY_DEFAULT_TZ[cc] && isValidTimeZone(COUNTRY_DEFAULT_TZ[cc])) {
        return COUNTRY_DEFAULT_TZ[cc];
      }
      try {
        const res = await fetchWithTimeout(
          `https://api.open-meteo.com/v1/forecast?latitude=${Number(lat).toFixed(4)}&longitude=${Number(lon).toFixed(4)}&current=temperature_2m&timezone=auto`,
          {},
          3500
        );
        if (res.ok) {
          const d = await res.json();
          if (d && isValidTimeZone(d.timezone)) return d.timezone;
        }
      } catch (e) {}
      return Intl.DateTimeFormat().resolvedOptions().timeZone || SAUDI_TZ;
    }

    async function fetchFromNominatim(query, lang) {
      try {
        const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&addressdetails=1&limit=10&accept-language=${lang},ar,en`;
        const res = await fetchWithTimeout(url, { headers: { 'Accept': 'application/json' } }, 5000);
        if (!res.ok) return [];
        const items = await res.json();
        if (!Array.isArray(items)) return [];
        const mapped = [];
        for (const item of items) {
          const lat = Number(item.lat);
          const lon = Number(item.lon);
          if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
          const addr = item.address || {};
          const cc = String(addr.country_code || '').toUpperCase();
          const name = addr.city || addr.town || addr.village || addr.municipality || addr.county || addr.state || item.name || String(item.display_name || '').split(',')[0].trim();
          const admin1 = addr.state || addr.region || addr.province || '';
          const country = addr.country || '';
          const tz = await resolveTimezoneForCoords(lat, lon, cc);
          mapped.push({
            name,
            admin1,
            country,
            country_code: cc,
            latitude: lat,
            longitude: lon,
            timezone: tz,
            feature_code: 'PPL',
            population: Number(item.importance ? Math.round(item.importance * 100000) : 0)
          });
        }
        return mapped;
      } catch (e) {
        return [];
      }
    }

    async function fetchFromOpenMeteoGeo(query, lang) {
      try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=12&language=${lang}&format=json`;
        const res = await fetchWithTimeout(url, {}, 4500);
        if (!res.ok) return [];
        const data = await res.json();
        return Array.isArray(data.results) ? data.results : [];
      } catch (e) {
        return [];
      }
    }

    async function searchCityOnline() {
      const input = $('citySearchInput');
      if (!input) return;
      const query = input.value.trim();
      if (query.length < 2) {
        clearCitySearchResults();
        setCitySearchHint('اكتب حرفين على الأقل من اسم المدينة ثم اضغط «تعرّف».');
        return;
      }

      // تحديث التصفية الفورية في القائمة المدمجة أولاً
      setupCityPicker(query);

      const btn = $('citySearchBtn');
      const originalNodes = btn ? Array.from(btn.childNodes).map((n) => n.cloneNode(true)) : [];
      if (btn) {
        btn.disabled = true;
        setSafeHtml(btn, '<i class="fa-solid fa-spinner fa-spin"></i><span>جارٍ...</span>');
      }
      clearCitySearchResults();
      setCitySearchHint('جارٍ البحث في المرجع الجغرافي العالمي (OpenStreetMap & GeoNames)...');

      try {
        const lang = (window.I18N && I18N.apiLang) ? I18N.apiLang() : 'ar';
        const altQuery = query.replace(/ة/g, 'ه');
        const [omResults, nomResults, omAlt] = await Promise.all([
          fetchFromOpenMeteoGeo(query, lang),
          fetchFromNominatim(query, lang),
          altQuery !== query ? fetchFromOpenMeteoGeo(altQuery, lang) : Promise.resolve([])
        ]);

        const combined = [...nomResults, ...omResults, ...omAlt];
        const list = cleanGeocodeResults(combined);
        if (!list.length) {
          setCitySearchHint(`لم يُعثر على نتائج إضافية عبر الإنترنت لـ «${query}» — يمكنك الاختيار من المدن المدمجة أدناه.`);
          return;
        }
        setCitySearchHint(`نتائج المرجع الجغرافي العالمي (${list.length} مدينة مطابقة):`);
        renderCitySearchResults(list);
      } catch (e) {
        setCitySearchHint('تعذر الاتصال بالشبكة الآن — اختر من قائمة المدن المدمجة أدناه.');
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.replaceChildren(...originalNodes);
        }
      }
    }

    async function detectUserLocationGps() {
      if (!('geolocation' in navigator)) {
        setCitySearchHint('تحديد الموقع (GPS) غير مدعوم في هذا الجهاز.');
        return;
      }
      setCitySearchHint('جارٍ تحديد موقعك الجغرافي الدقيق عبر GPS...');
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = Number(pos.coords.latitude.toFixed(4));
          const lon = Number(pos.coords.longitude.toFixed(4));
          let cityName = 'موقعي الحالي';
          let regionName = `${lat}°, ${lon}°`;
          let countryCode = 'SA';
          try {
            const lang = (window.I18N && I18N.apiLang) ? I18N.apiLang() : 'ar';
            const res = await fetchWithTimeout(
              `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=${lang},ar,en`,
              {},
              4500
            );
            if (res.ok) {
              const data = await res.json();
              const addr = (data && data.address) || {};
              cityName = addr.city || addr.town || addr.village || addr.municipality || addr.county || addr.state || 'موقعي الحالي';
              countryCode = String(addr.country_code || 'SA').toUpperCase();
              regionName = [addr.state || addr.region, addr.country].filter(Boolean).join(' • ') || regionName;
            }
          } catch (e) {}
          const tz = await resolveTimezoneForCoords(lat, lon, countryCode);
          applyGeocodedCity({
            name: cityName,
            admin1: regionName,
            country: '',
            country_code: countryCode,
            latitude: lat,
            longitude: lon,
            timezone: tz
          });
          setCitySearchHint(`تم تحديد موقعك بنجاح: ${cityName} (${lat}°, ${lon}°).`);
        },
        () => {
          setCitySearchHint('تعذر الحصول على إشارة GPS — تأكد من تفعيل الموقع أو ابحث باسم المدينة.');
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
      );
    }

    // تنقية نتائج البحث: مدن وبلدات فقط، إحداثيات ومنطقة زمنية صالحة، دون تكرار
    function isValidTimeZone(tz) {
      if (typeof tz !== 'string' || !tz) return false;
      try { new Intl.DateTimeFormat('en', { timeZone: tz }); return true; } catch (e) { return false; }
    }

    function cleanGeocodeResults(results) {
      const valid = results.filter((p) => {
        const lat = Number(p.latitude);
        const lon = Number(p.longitude);
        return Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180 && p.name && isValidTimeZone(p.timezone);
      });
      const places = valid.filter((p) => /^(PPL|ADM)/.test(String(p.feature_code || '')));
      const pool = places.length ? places : valid;
      const seen = new Set();
      return pool.filter((p) => {
        const key = `${p.name}|${p.admin1 || ''}|${p.country_code || ''}|${Math.round(p.latitude)}|${Math.round(p.longitude)}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      }).slice(0, 8);
    }

    function geocodedMethodKey(place) {
      return METHOD_BY_COUNTRY[String(place.country_code || '').toLowerCase()] || 'mwl';
    }

    function localTimeIn(tz) {
      try {
        return new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date());
      } catch (e) { return ''; }
    }

    function renderCitySearchResults(results) {
      const container = $('citySearchResults');
      if (!container) return;
      container.replaceChildren();

      results.forEach((place) => {
        const tz = isValidTimeZone(place.timezone) ? place.timezone : '';
        const region = [place.admin1, place.country].filter(Boolean).join(' • ');
        const methodKey = prayerAdv && prayerAdv.method !== 'auto' ? prayerAdv.method : geocodedMethodKey(place);
        const pop = Number(place.population) > 0 ? ` • ${Number(place.population).toLocaleString('en-US')}` : '';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'city-result-btn w-full text-right p-2 rounded-xl flex items-center justify-between gap-2';
        setSafeHtml(btn, `
          <span class="min-w-0">
            <span class="block font-black text-[11px] truncate">${escapeHtml(place.name || 'مدينة')}</span>
            <span class="block text-[9px] opacity-70 truncate">${escapeHtml(region || 'بدون تفاصيل')}</span>
            <span dir="ltr" class="block text-[9px] opacity-60 truncate font-mono">${Number(place.latitude).toFixed(2)}°, ${Number(place.longitude).toFixed(2)}°${tz ? ` • ${escapeHtml(tz)} • ${localTimeIn(tz)}` : ''}${pop}</span>
            <span class="block text-[9px] opacity-60 truncate">${escapeHtml(PRAYER_METHOD_LABELS[methodKey] || PRAYER_METHOD_LABELS.mwl)}</span>
          </span>
          <i class="fa-solid fa-location-arrow text-accent text-[10px] flex-shrink-0"></i>
        `);
        btn.addEventListener('click', () => applyGeocodedCity(place));
        container.appendChild(btn);
      });
    }

    function applyGeocodedCity(place) {
      const lat = Number(place.latitude);
      const lon = Number(place.longitude);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;

      const countryCode = String(place.country_code || '').toLowerCase();
      const custom = {
        name: String(place.name || 'مدينة مخصصة'),
        region: [place.admin1, place.country].filter(Boolean).join(' • ') || 'مدينة مخصصة',
        lat,
        lon,
        tz: isValidTimeZone(place.timezone) ? place.timezone : Intl.DateTimeFormat().resolvedOptions().timeZone,
        method: METHOD_BY_COUNTRY[countryCode] || 'mwl'
      };

      citiesDatabase.user_custom = custom;
      store.setJSON('tv_custom_city', custom);
      selectCity('user_custom');
      setCitySearchHint(`تم اختيار ${custom.name} بنجاح. اكتب اسم مدينة آخر في أي وقت.`);
    }

    function selectCity(key, { persist = true } = {}) {
      const city = citiesDatabase[key];
      if (!city) return;
      activeCityKey = key;
      if (persist) store.set('tv_active_city', key);

      $('currentCityName').textContent = city.name;
      $('currentRegionSubtitle').textContent = city.region;
      $('citySearchInput').value = '';
      clearCitySearchResults();
      setupCityPicker();
      closeAllPopovers();
      fetchWeather();
      renderPrayers(new Date());
      renderPrayerAdvUI();
      const schedModal = $('prayerScheduleModal');
      if (schedModal && !schedModal.classList.contains('hidden')) {
        try { renderPrayerSchedule(); } catch (e) {}
      }
    }

    function isValidCustomCity(c) {
      return Boolean(c) && typeof c.name === 'string' && typeof c.region === 'string'
        && Number.isFinite(c.lat) && Number.isFinite(c.lon)
        && typeof c.tz === 'string' && typeof c.method === 'string' && c.method in PRAYER_METHODS;
    }

    // --- 9. WIDGET VISIBILITY & BURN-IN PROTECTION ---
    const widgetToggles = () => document.querySelectorAll('input[id^="toggle_"]');

    function setWidgetVisible(id, isVisible) {
      const el = $(id);
      if (el) el.classList.toggle('widget-hidden', !isVisible);
    }

    function saveWidgetVisibility() {
      const states = {};
      widgetToggles().forEach((chk) => { states[chk.id.slice('toggle_'.length)] = chk.checked; });
      store.setJSON('tv_widget_visibility', states);
    }

    function toggleWidget(id, isVisible) {
      setWidgetVisible(id, isVisible);
      saveWidgetVisibility();
      syncFooterHeight();
      if (layoutData && $('dashboardMain').classList.contains('custom-layout')) {
        applyLayoutGeometry();
      }
    }

    function loadWidgetVisibility() {
      const states = store.getJSON('tv_widget_visibility', {});
      widgetToggles().forEach((chk) => {
        const id = chk.id.slice('toggle_'.length);
        if (typeof states[id] === 'boolean') {
          chk.checked = states[id];
          setWidgetVisible(id, states[id]);
        }
      });
      syncFooterHeight();
    }

    // --- جسر التواصل مع نظام أندرويد الأصلي (Android Native Bridge via BridgeChromeClient) ---
    // لا يعمل جسر أندرويد إلا داخل WebView الخاص بتطبيق الـ APK حصراً (وليس عند فتح الملف في المتصفح العادي)
    const IS_ANDROID_APK = location.search.includes('apk=1') && location.href.includes('android_asset') && /Android/i.test(navigator.userAgent || '');
    let androidBridgeAvailable = IS_ANDROID_APK;

    function callAndroidBridge(command, payload = '') {
      if (!androidBridgeAvailable) return false;
      try {
        const res = window.prompt(`__ANDROID_BRIDGE__:${command}`, String(payload || ''));
        if (res !== 'ok') {
          androidBridgeAvailable = false;
          return false;
        }
        return true;
      } catch (e) {
        androidBridgeAvailable = false;
        return false;
      }
    }

    // تحريك البكسلات (Pixel Shifting): لا يعمل إلا إذا كانت اللوحة تعمل كشاشة توقف فعلياً
    const BURN_IN_ORBIT = [
      [5, 3], [-5, 4], [7, -3], [-7, -4],
      [4, -5], [-4, 5], [6, 2], [-6, -2]
    ];
    let burnInStepIdx = 0;
    let screensaverActive = location.search.includes('mode=screensaver');
    let screensaverIdleTimer = 0;
    let wakeLockSentinel = null;

    function applyBurnInShift() {
      if (document.hidden) return;
      const main = $('dashboardMain');
      const toggle = $('burnInToggle');
      const hint = $('burnInStatusHint');

      // شرط أساسي بطلب المستخدم: لا يعمل تحريك البكسلات إلا عند تفعيل شاشة التوقف
      if (!screensaverActive) {
        if (main && main.style.transform) main.style.transform = '';
        if (hint) {
          hint.textContent = (toggle && toggle.checked)
            ? 'جاهز — يعمل تحريك البكسلات تلقائياً فور تشغيلها كشاشة توقف.'
            : 'متوقف حالياً.';
        }
        return;
      }

      if (!toggle || !toggle.checked) {
        if (main && main.style.transform) main.style.transform = '';
        if (hint) hint.textContent = 'متوقف حالياً — يُنصح بتفعيله لحماية شاشات OLED.';
        return;
      }
      const [dx, dy] = BURN_IN_ORBIT[burnInStepIdx % BURN_IN_ORBIT.length];
      burnInStepIdx += 1;
      if (main) main.style.transform = `translate(${dx}px, ${dy}px)`;
      if (hint) hint.textContent = `تحريك البكسلات نشط في شاشة التوقف (${dx > 0 ? '+' : ''}${dx}px, ${dy > 0 ? '+' : ''}${dy}px)`;
    }

    function setupBurnInToggle() {
      const toggle = $('burnInToggle');
      if (!toggle) return;
      const enabled = store.get('tv_burn_in', '1') === '1';
      toggle.checked = enabled;
      if (store.get('tv_burn_in') === null) store.set('tv_burn_in', '1');
      toggle.addEventListener('change', () => {
        store.set('tv_burn_in', toggle.checked ? '1' : '0');
        applyBurnInShift();
      });

      const vibToggle = $('vibrateToggle');
      if (vibToggle) {
        vibToggle.checked = store.get('tv_vibrate_enabled', '1') === '1';
        vibToggle.addEventListener('change', () => {
          store.set('tv_vibrate_enabled', vibToggle.checked ? '1' : '0');
          if (vibToggle.checked) triggerHaptic(45);
        });
      }
    }

    async function requestScreenWakeLock() {
      try {
        if ('wakeLock' in navigator && navigator.wakeLock.request) {
          wakeLockSentinel = await navigator.wakeLock.request('screen');
        }
      } catch (e) {}
    }

    function resetScreensaverIdleTimer() {
      document.body.classList.remove('screensaver-idle');
      if (screensaverIdleTimer) clearTimeout(screensaverIdleTimer);
      if (!screensaverActive) return;
      screensaverIdleTimer = setTimeout(() => {
        if (screensaverActive) document.body.classList.add('screensaver-idle');
      }, 5000);
    }

    let autoScreensaverTimer = 0;

    function resetAutoScreensaverIdleTimer() {
      if (autoScreensaverTimer) clearTimeout(autoScreensaverTimer);
      if (screensaverActive) return;
      const mins = parseInt(store.get('tv_screensaver_auto_mins', '0'), 10) || 0;
      if (mins <= 0) return;
      autoScreensaverTimer = setTimeout(() => {
        if (!screensaverActive && !document.hidden) {
          startScreensaverNow({ fromIdle: true });
        }
      }, mins * 60 * 1000);
    }

    function startScreensaverNow(opts = {}) {
      triggerHaptic(30);
      closeAllPopovers();
      screensaverActive = true;
      document.body.classList.add('screensaver-active');
      requestScreenWakeLock();
      if (!opts.fromIdle && !document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
      resetScreensaverIdleTimer();
      applyBurnInShift();
      showNoticeToast('تم تفعيل وضع شاشة التوقف وبدء تحريك البكسلات تلقائياً.', 'fa-tv', 4500);
    }

    function stopScreensaverNow() {
      screensaverActive = false;
      document.body.classList.remove('screensaver-active', 'screensaver-idle');
      if (screensaverIdleTimer) clearTimeout(screensaverIdleTimer);
      applyBurnInShift();
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      resetAutoScreensaverIdleTimer();
      showNoticeToast('تم إيقاف شاشة التوقف وإعادة البطاقات لموضعها الثابت.', 'fa-tv', 3500);
    }

    function openSystemScreensaverSettings() {
      triggerHaptic(30);
      closeAllPopovers();
      if (callAndroidBridge('OPEN_DREAM_SETTINGS')) {
        return;
      }
      // في متصفح Edge و Chrome على نظام Windows: فتح إعدادات شاشة التوقف / شاشة القفل للنظام
      try {
        window.open('ms-settings:lockscreen', '_blank');
      } catch (e) {}
      showNoticeToast('تم طلب فتح إعدادات شاشة التوقف في النظام — أو يمكنك تشغيلها مباشرة داخل المتصفح.', 'fa-tv', 5000);
    }

    // عند الضغط على زر «شاشة توقف»: فتح إعدادات شاشة التوقف لضبطها (أو إيقافها إذا كانت نشطة)
    function toggleScreensaverMode() {
      triggerHaptic(30);
      if (callAndroidBridge('OPEN_DREAM_SETTINGS')) {
        return;
      }
      if (screensaverActive) {
        stopScreensaverNow();
        return;
      }
      const modal = $('screensaverModal');
      if (modal) {
        dismissPrayerNotice();
        closeAllPopovers();
        const sel = $('screensaverAutoMinutes');
        if (sel) sel.value = store.get('tv_screensaver_auto_mins', '0');
        const burnToggle = $('screensaverBurnInModalToggle');
        const mainBurnToggle = $('burnInToggle');
        if (burnToggle) burnToggle.checked = mainBurnToggle ? mainBurnToggle.checked : (store.get('tv_burn_in', '1') === '1');
        modal.classList.remove('hidden');
        $('popoverBackdrop').classList.remove('hidden');
        return;
      }
      startScreensaverNow();
    }

    function setupScreensaver() {
      requestScreenWakeLock();
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) requestScreenWakeLock();
      });

      const autoSel = $('screensaverAutoMinutes');
      if (autoSel) {
        autoSel.value = store.get('tv_screensaver_auto_mins', '0');
        autoSel.addEventListener('change', () => {
          store.set('tv_screensaver_auto_mins', autoSel.value);
          resetAutoScreensaverIdleTimer();
          const mins = parseInt(autoSel.value, 10) || 0;
          if (mins > 0) {
            showNoticeToast(`سيتم تشغيل شاشة التوقف وتحريك البكسلات تلقائياً بعد ${mins} دقيقة من الخمول.`, 'fa-tv', 4000);
          }
        });
      }

      const burnModalToggle = $('screensaverBurnInModalToggle');
      if (burnModalToggle) {
        burnModalToggle.addEventListener('change', () => {
          store.set('tv_burn_in', burnModalToggle.checked ? '1' : '0');
          const mainToggle = $('burnInToggle');
          if (mainToggle) mainToggle.checked = burnModalToggle.checked;
          applyBurnInShift();
        });
      }

      ['pointerdown', 'pointermove', 'keydown', 'touchstart'].forEach((evt) => {
        window.addEventListener(evt, () => {
          if (screensaverActive) resetScreensaverIdleTimer();
          else resetAutoScreensaverIdleTimer();
        }, { passive: true });
      });

      if (location.search.includes('mode=screensaver')) {
        screensaverActive = true;
        document.body.classList.add('screensaver-active');
        resetScreensaverIdleTimer();
        applyBurnInShift();
      } else {
        resetAutoScreensaverIdleTimer();
      }
    }

    // --- 10c. محرك رسم ومشاركة البطاقات وجدول المواقيت الكامل كصور عالية الدقة ---
    let currentShareCardType = 'ayah';

    function wrapCanvasText(ctx, text, maxWidth) {
      const words = String(text || '').trim().split(/\s+/);
      const lines = [];
      let current = '';
      for (const word of words) {
        const test = current ? `${current} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && current) {
          lines.push(current);
          current = word;
        } else {
          current = test;
        }
      }
      if (current) lines.push(current);
      return lines;
    }

    function drawRoundedRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function buildScheduleRowsForShare(city) {
      const now = new Date();
      const { year: curYear, month: curMonth, day: curDay } = zonedDate(city.tz, now.getTime());
      const todayStr = `${curYear}-${pad2(curMonth)}-${pad2(curDay)}`;
      const daysList = [];

      if (prayerScheduleMode === 'past15_next15') {
        for (let i = -15; i <= 15; i++) {
          const d = new Date(Date.UTC(curYear, curMonth - 1, curDay + i));
          daysList.push({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() });
        }
      } else if (prayerScheduleMode === 'month') {
        const y = prayerScheduleYear;
        const m = prayerScheduleMonth;
        const totalDays = new Date(Date.UTC(y, m, 0)).getUTCDate();
        for (let day = 1; day <= totalDays; day++) {
          daysList.push({ year: y, month: m, day });
        }
      } else {
        for (let i = 0; i < 30; i++) {
          const d = new Date(Date.UTC(curYear, curMonth - 1, curDay + i));
          daysList.push({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() });
        }
      }

      const hijriLocale = (window.I18N && window.I18N.hijriLocale) ? window.I18N.hijriLocale() : 'ar-SA';
      let hijriFmt = null;
      try {
        hijriFmt = new Intl.DateTimeFormat(`${hijriLocale}-u-ca-islamic-umalqura`, {
          day: 'numeric', month: 'short', year: 'numeric'
        });
      } catch (e) {}

      return daysList.map(({ year, month, day }) => {
        const dateUtc = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
        const dayOfWeek = ARABIC_DAYS[dateUtc.getUTCDay()];
        const dateStr = `${year}-${pad2(month)}-${pad2(day)}`;
        let hijriStr = '--';
        try { if (hijriFmt) hijriStr = hijriFmt.format(dateUtc); } catch (e) {}
        const times = computePrayerTimes(year, month, day, city);
        return {
          isToday: dateStr === todayStr,
          dayOfWeek,
          greg: `${year}/${pad2(month)}/${pad2(day)}`,
          hijri: hijriStr,
          fajr: formatClockTime(times.fajr, city.tz),
          sunrise: formatClockTime(times.sunrise, city.tz),
          dhuhr: formatClockTime(times.dhuhr, city.tz),
          asr: formatClockTime(times.asr, city.tz),
          maghrib: formatClockTime(times.maghrib, city.tz),
          isha: formatClockTime(times.isha, city.tz)
        };
      });
    }

    function renderShareCardCanvas(cardType) {
      const canvas = $('shareCardCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const isSchedule = cardType === 'schedule';
      const W = isSchedule ? 1320 : 1080;
      const H = isSchedule ? 1960 : 1080;
      canvas.width = W;
      canvas.height = H;

      const cs = getComputedStyle(document.body);
      const accent = (cs.getPropertyValue('--accent-color') || '#f59e0b').trim();
      const textMain = (cs.getPropertyValue('--text-main') || '#f8fafc').trim();
      const isLight = document.body.classList.contains('theme-light') || document.body.classList.contains('theme-beige');

      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      if (document.body.classList.contains('theme-beige')) {
        bgGrad.addColorStop(0, '#f5ebd6');
        bgGrad.addColorStop(1, '#ead8b8');
      } else if (document.body.classList.contains('theme-light')) {
        bgGrad.addColorStop(0, '#f8fafc');
        bgGrad.addColorStop(1, '#e2e8f0');
      } else if (document.body.classList.contains('theme-emerald')) {
        bgGrad.addColorStop(0, '#022c22');
        bgGrad.addColorStop(1, '#064e3b');
      } else if (document.body.classList.contains('theme-sapphire')) {
        bgGrad.addColorStop(0, '#09152b');
        bgGrad.addColorStop(1, '#172554');
      } else if (document.body.classList.contains('theme-amethyst')) {
        bgGrad.addColorStop(0, '#1e0b36');
        bgGrad.addColorStop(1, '#3b0764');
      } else {
        bgGrad.addColorStop(0, '#090d16');
        bgGrad.addColorStop(1, '#111827');
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = accent;
      ctx.lineWidth = 4;
      drawRoundedRect(ctx, 28, 28, W - 56, H - 56, 36);
      ctx.stroke();

      ctx.direction = 'rtl';
      ctx.textAlign = 'center';

      const city = citiesDatabase[activeCityKey] || citiesDatabase[DEFAULT_CITY];
      const cityName = (city && city.name) || 'مكة المكرمة';
      const hijriDate = ($('hijriDateFull') && $('hijriDateFull').textContent) || '';
      const gregDate = ($('gregorianDateFull') && $('gregorianDateFull').textContent) || '';
      const dayName = ($('dayOfWeekName') && $('dayOfWeekName').textContent) || '';

      if (isSchedule) {
        const rows = buildScheduleRowsForShare(city);
        const modeTitle = prayerScheduleMode === 'month'
          ? `جدول شهر ${ARABIC_MONTHS[prayerScheduleMonth - 1]} ${prayerScheduleYear}`
          : (prayerScheduleMode === 'past15_next15' ? 'جدول 15 يوماً ماضية و15 قادمة' : 'جدول مواقيت الصلاة لـ 30 يوماً');

        ctx.fillStyle = accent;
        ctx.font = '900 38px Cairo, Tajawal, sans-serif';
        ctx.fillText(`🕋 ${modeTitle} — ${cityName}`, W / 2, 92);

        ctx.fillStyle = textMain;
        ctx.font = '700 22px Tajawal, Cairo, sans-serif';
        ctx.fillText(`${city.region || ''} • ${hijriDate} (${gregDate})`, W / 2, 132);

        const tableX = 52;
        const tableY = 160;
        const tableW = W - 104;
        const headerH = 54;
        const rowH = Math.floor((H - tableY - headerH - 70) / Math.max(rows.length, 30));

        // أعمدة الجدول من اليمين إلى اليسار: اليوم | الميلادي | الهجري | الفجر | الشروق | الظهر | العصر | المغرب | العشاء
        const cols = [
          { label: 'اليوم', w: 0.10, key: 'dayOfWeek' },
          { label: 'الميلادي', w: 0.11, key: 'greg' },
          { label: 'الهجري', w: 0.15, key: 'hijri' },
          { label: 'الفجر', w: 0.106, key: 'fajr' },
          { label: 'الشروق', w: 0.106, key: 'sunrise' },
          { label: 'الظهر', w: 0.106, key: 'dhuhr' },
          { label: 'العصر', w: 0.106, key: 'asr' },
          { label: 'المغرب', w: 0.108, key: 'maghrib' },
          { label: 'العشاء', w: 0.108, key: 'isha' }
        ];

        // رسم ترويسة الجدول
        ctx.fillStyle = accent;
        drawRoundedRect(ctx, tableX, tableY, tableW, headerH, 14);
        ctx.fill();

        ctx.fillStyle = '#0f172a';
        ctx.font = '900 22px Cairo, Tajawal, sans-serif';
        let curRight = tableX + tableW;
        cols.forEach((col) => {
          const cw = tableW * col.w;
          const cx = curRight - cw / 2;
          ctx.fillText(col.label, cx, tableY + 35);
          curRight -= cw;
        });

        // رسم صفوف الأيام
        rows.forEach((r, idx) => {
          const ry = tableY + headerH + idx * rowH;
          if (r.isToday) {
            ctx.fillStyle = isLight ? 'rgba(217, 119, 6, 0.22)' : 'rgba(245, 158, 11, 0.24)';
            ctx.fillRect(tableX, ry, tableW, rowH);
          } else if (idx % 2 === 1) {
            ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.04)' : 'rgba(255, 255, 255, 0.04)';
            ctx.fillRect(tableX, ry, tableW, rowH);
          }

          ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.09)' : 'rgba(255, 255, 255, 0.08)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(tableX, ry + rowH);
          ctx.lineTo(tableX + tableW, ry + rowH);
          ctx.stroke();

          let rRight = tableX + tableW;
          cols.forEach((col) => {
            const cw = tableW * col.w;
            const cx = rRight - cw / 2;
            ctx.fillStyle = r.isToday ? accent : textMain;
            ctx.font = r.isToday ? '900 20px Cairo, monospace' : '700 19px Cairo, monospace';
            ctx.fillText(String(r[col.key] || ''), cx, ry + Math.round(rowH * 0.68));
            rRight -= cw;
          });
        });

        ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.65)' : 'rgba(255, 255, 255, 0.65)';
        ctx.font = '700 20px Tajawal, Cairo, sans-serif';
        ctx.fillText(`اللوحة الذكية • مواقيت الصلاة الفلكية لمدينة ${cityName}`, W / 2, H - 42);
        return;
      }

      // ترويسة البطاقات المربعة (1080x1080)
      ctx.fillStyle = accent;
      ctx.font = '900 34px Cairo, Tajawal, sans-serif';
      const titles = {
        ayah: '🕌 تَدَبُّرُ آيَةٍ كَرِيمَة',
        dhikr: '📿 ذِكرُ السَّاعَةِ وَالاسْتِغْفَار',
        prayers: `🕋 مَوَاقِيتُ الصَّلَاةِ — ${cityName}`,
        dates: '🌙 التَّقْوِيمُ الهِجْرِيُّ وَعَدَّادُ رَمَضَان'
      };
      ctx.fillText(titles[cardType] || titles.ayah, W / 2, 130);
      ctx.fillRect(W / 2 - 140, 155, 280, 3);

      if (cardType === 'ayah') {
        const surah = ($('ayahSurahBadge') && $('ayahSurahBadge').textContent) || '';
        const ayahText = ($('ayahQuranicText') && $('ayahQuranicText').textContent) || '';
        const tadabbur = ($('ayahTadabburText') && $('ayahTadabburText').textContent) || '';

        ctx.fillStyle = isLight ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.08)';
        drawRoundedRect(ctx, W / 2 - 170, 185, 340, 56, 20);
        ctx.fill();
        ctx.fillStyle = accent;
        ctx.font = '800 28px Cairo, Tajawal, sans-serif';
        ctx.fillText(surah, W / 2, 223);

        ctx.fillStyle = textMain;
        ctx.font = '700 44px "Amiri Quran", Amiri, Cairo, serif';
        const ayahLines = wrapCanvasText(ctx, ayahText, W - 180).slice(0, 6);
        const startY = 340 + Math.max(0, (4 - ayahLines.length) * 32);
        ayahLines.forEach((line, idx) => {
          ctx.fillText(line, W / 2, startY + idx * 74);
        });

        const boxY = 710;
        ctx.fillStyle = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(0,0,0,0.34)';
        drawRoundedRect(ctx, 90, boxY, W - 180, 220, 28);
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.font = '900 28px Cairo, Tajawal, sans-serif';
        ctx.fillText('🌱 لَطِيفَةٌ وَتَدَبُّر:', W / 2, boxY + 50);

        ctx.fillStyle = textMain;
        ctx.font = '600 26px Tajawal, Cairo, sans-serif';
        const tadLines = wrapCanvasText(ctx, tadabbur, W - 240).slice(0, 3);
        tadLines.forEach((line, idx) => {
          ctx.fillText(line, W / 2, boxY + 102 + idx * 44);
        });
      } else if (cardType === 'dhikr') {
        const dhikrText = ($('quickDhikrText') && $('quickDhikrText').textContent) || '';
        const virtueText = ($('quickDhikrVirtue') && $('quickDhikrVirtue').textContent) || '';
        const progressCount = ($('tasbihProgressCount') && $('tasbihProgressCount').textContent) || '0';
        const targetText = ($('tasbihTargetText') && $('tasbihTargetText').textContent) || '100';

        ctx.fillStyle = accent;
        ctx.font = '900 50px Cairo, Tajawal, sans-serif';
        const dLines = wrapCanvasText(ctx, dhikrText, W - 180).slice(0, 4);
        const startY = 340 + Math.max(0, (3 - dLines.length) * 35);
        dLines.forEach((line, idx) => {
          ctx.fillText(line, W / 2, startY + idx * 80);
        });

        ctx.fillStyle = textMain;
        ctx.font = '600 32px Tajawal, Cairo, sans-serif';
        const vLines = wrapCanvasText(ctx, virtueText, W - 200).slice(0, 3);
        vLines.forEach((line, idx) => {
          ctx.fillText(line, W / 2, 650 + idx * 50);
        });

        ctx.fillStyle = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(0,0,0,0.34)';
        drawRoundedRect(ctx, 180, 790, W - 360, 120, 28);
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.font = '900 34px Cairo, Tajawal, sans-serif';
        ctx.fillText(`وِرد التسبيح اليومي: ${progressCount} / ${targetText}`, W / 2, 862);
      } else if (cardType === 'prayers') {
        const nextName = ($('nextPrayerName') && $('nextPrayerName').textContent) || '--';
        const nextTime = ($('nextPrayerTime') && $('nextPrayerTime').textContent) || '--:--';
        const nextRem = ($('nextPrayerCountdown') && $('nextPrayerCountdown').textContent) || '00:00:00';

        ctx.fillStyle = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(0,0,0,0.34)';
        drawRoundedRect(ctx, 90, 195, W - 180, 175, 28);
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.font = '900 34px Cairo, Tajawal, sans-serif';
        ctx.fillText(`الصلاة القادمة: ${nextName} (${nextTime})`, W / 2, 260);
        ctx.fillStyle = textMain;
        ctx.font = '800 30px Cairo, monospace';
        ctx.fillText(`المتبقي للأذان: ${nextRem}`, W / 2, 325);

        const tiles = Array.from(document.querySelectorAll('#prayersRowGrid .prayer-tile'));
        const cols = 3;
        const cardW = 276;
        const cardH = 210;
        const gapX = 36;
        const gapY = 36;
        const gridStartX = (W - (cols * cardW + (cols - 1) * gapX)) / 2;
        const gridStartY = 415;

        tiles.slice(0, 6).forEach((tile, idx) => {
          const r = Math.floor(idx / cols);
          const c = (cols - 1) - (idx % cols);
          const x = gridStartX + c * (cardW + gapX);
          const y = gridStartY + r * (cardH + gapY);
          const isNext = tile.classList.contains('is-next');
          const pName = (tile.querySelector('.pt-name') && tile.querySelector('.pt-name').textContent) || '';
          const pTime = (tile.querySelector('.pt-time') && tile.querySelector('.pt-time').textContent) || '';

          ctx.fillStyle = isNext
            ? (isLight ? 'rgba(217, 119, 6, 0.18)' : 'rgba(245, 158, 11, 0.20)')
            : (isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.06)');
          drawRoundedRect(ctx, x, y, cardW, cardH, 24);
          ctx.fill();
          ctx.strokeStyle = isNext ? accent : (isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.14)');
          ctx.lineWidth = isNext ? 3 : 1.5;
          ctx.stroke();

          ctx.fillStyle = isNext ? accent : textMain;
          ctx.font = '800 32px Cairo, Tajawal, sans-serif';
          ctx.fillText(pName, x + cardW / 2, y + 82);

          ctx.font = '900 38px Cairo, monospace';
          ctx.fillText(pTime, x + cardW / 2, y + 155);
        });
      } else if (cardType === 'dates') {
        const hStr = ($('digitalHours') && $('digitalHours').textContent) || '00';
        const mStr = ($('digitalMinutes') && $('digitalMinutes').textContent) || '00';
        const ampm = ($('digitalAmPmBadge') && $('digitalAmPmBadge').textContent) || '';
        const ramadan = ($('ramadanCountdown') && $('ramadanCountdown').textContent) || '--';

        ctx.fillStyle = textMain;
        ctx.font = '900 110px Cairo, monospace';
        ctx.fillText(`${hStr}:${mStr}`, W / 2, 320);

        ctx.fillStyle = accent;
        ctx.font = '800 34px Cairo, Tajawal, sans-serif';
        ctx.fillText(`${dayName} • ${ampm}`, W / 2, 395);

        ctx.fillStyle = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(0,0,0,0.34)';
        drawRoundedRect(ctx, 100, 445, W - 200, 220, 28);
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.font = '900 40px Cairo, Tajawal, sans-serif';
        ctx.fillText(hijriDate, W / 2, 535);

        ctx.fillStyle = textMain;
        ctx.font = '700 32px Tajawal, Cairo, sans-serif';
        ctx.fillText(`الموافق: ${gregDate}`, W / 2, 610);

        ctx.fillStyle = isLight ? 'rgba(217, 119, 6, 0.14)' : 'rgba(245, 158, 11, 0.16)';
        drawRoundedRect(ctx, 140, 710, W - 280, 185, 28);
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = textMain;
        ctx.font = '800 30px Tajawal, Cairo, sans-serif';
        ctx.fillText('🌙 متبقي على شهر رمضان المبارك', W / 2, 778);
        ctx.fillStyle = accent;
        ctx.font = '900 46px Cairo, Tajawal, sans-serif';
        ctx.fillText(ramadan, W / 2, 852);
      }

      ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.65)' : 'rgba(255, 255, 255, 0.65)';
      ctx.font = '700 22px Tajawal, Cairo, sans-serif';
      ctx.fillText(`${cityName} • ${dayName} ${hijriDate} • ${gregDate}`, W / 2, 1005);
    }

    function setShareModalStatus(msg) {
      const el = $('shareModalStatus');
      if (!el) return;
      if (!msg) {
        el.classList.add('hidden');
        el.textContent = '';
      } else {
        el.textContent = msg;
        el.classList.remove('hidden');
      }
    }


    // --- روابط المتاجر الرسمية والتعرف التلقائي على المتصفح ---
    const OFFICIAL_BROWSER_STORES = {
      chrome: {
        key: 'chrome',
        name: 'Google Chrome',
        short: 'Chrome',
        sub: 'متجر Chrome Web Store الرسمي — تثبيت وتحديث تلقائي',
        icon: 'fa-brands fa-chrome',
        url: 'https://chromewebstore.google.com/detail/ignfobommhkomkpbkapkkdeiagonncnl'
      },
      edge: {
        key: 'edge',
        name: 'Microsoft Edge',
        short: 'Edge',
        sub: 'متجر Microsoft Edge Add-ons الرسمي — تثبيت وتحديث تلقائي',
        icon: 'fa-brands fa-edge',
        url: 'https://microsoftedge.microsoft.com/addons/detail/kokmcciagfmldaminnbmnmmookeipdkn'
      },
      firefox: {
        key: 'firefox',
        name: 'Mozilla Firefox',
        short: 'Firefox',
        sub: 'متجر Firefox Add-ons (AMO) الرسمي — تثبيت وتحديث تلقائي',
        icon: 'fa-brands fa-firefox-browser',
        url: 'https://addons.mozilla.org/en-US/firefox/addon/new-tab-smart/'
      },
      android: {
        key: 'android',
        name: 'تطبيق الأندرويد (APK)',
        short: 'Android APK',
        sub: 'تنزيل مباشر لتطبيق الأندرويد وشاشة التوقف (Smart-Dashboard-Screensaver-v2_1_2.apk)',
        icon: 'fa-brands fa-android',
        url: 'https://github.com/Alhlhli/New-Tab-Smart/blob/main/Smart-Dashboard-Screensaver-v2_1_2.apk?raw=true'
      }
    };

    function detectCurrentBrowserStoreKey() {
      const ua = navigator.userAgent || '';
      if (/Android/i.test(ua)) return 'android';
      if (/Edg\//i.test(ua) || /EdgA\//i.test(ua) || /EdgiOS\//i.test(ua)) return 'edge';
      if (/Firefox\//i.test(ua) || /FxiOS\//i.test(ua) || typeof InstallTrigger !== 'undefined') return 'firefox';
      return 'chrome';
    }

    function populateSmartStoreUI() {
      const curKey = detectCurrentBrowserStoreKey();
      const primary = OFFICIAL_BROWSER_STORES[curKey] || OFFICIAL_BROWSER_STORES.chrome;
      const others = Object.keys(OFFICIAL_BROWSER_STORES)
        .filter((k) => k !== primary.key)
        .map((k) => OFFICIAL_BROWSER_STORES[k]);

      // 1) الشريط العلوي
      if ($('extTopDetectedBadge')) $('extTopDetectedBadge').textContent = `متصفحك: ${primary.name}`;
      if ($('extTopPrimaryBtn')) $('extTopPrimaryBtn').href = primary.url;
      if ($('extTopPrimaryIcon')) $('extTopPrimaryIcon').className = `${primary.icon} text-sm`;
      if ($('extTopPrimaryLabel')) $('extTopPrimaryLabel').textContent = `تثبيت لمتصفح ${primary.name}`;

      if ($('extTopSec1') && others[0]) {
        $('extTopSec1').href = others[0].url;
        $('extTopSec1Icon').className = `${others[0].icon} text-xs`;
        $('extTopSec1Name').textContent = others[0].short;
      }
      if ($('extTopSec2') && others[1]) {
        $('extTopSec2').href = others[1].url;
        $('extTopSec2Icon').className = `${others[1].icon} text-xs`;
        $('extTopSec2Name').textContent = others[1].short;
      }

      // 2) النافذة المنبثقة
      if ($('extModalDetectedBadge')) $('extModalDetectedBadge').textContent = `تم التعرف على متصفحك: ${primary.name}`;
      if ($('extModalPrimaryIcon')) $('extModalPrimaryIcon').className = primary.icon;
      if ($('extModalPrimaryTitle')) $('extModalPrimaryTitle').textContent = `متصفح ${primary.name}`;
      if ($('extModalPrimarySub')) $('extModalPrimarySub').textContent = primary.sub;
      if ($('extModalPrimaryBtn')) $('extModalPrimaryBtn').href = primary.url;
      if ($('extModalPrimaryBtnText')) $('extModalPrimaryBtnText').textContent = `تثبيت الإضافة لمتصفح ${primary.name} الآن`;

      if ($('extModalSec1') && others[0]) {
        $('extModalSec1').href = others[0].url;
        $('extModalSec1Icon').className = `${others[0].icon} text-base text-accent`;
        $('extModalSec1Title').textContent = others[0].name;
      }
      if ($('extTopSec3') && others[2]) {
        $('extTopSec3').href = others[2].url;
        $('extTopSec3Icon').className = `${others[2].icon} text-xs`;
        $('extTopSec3Name').textContent = others[2].short;
      }
      if ($('extModalSec2') && others[1]) {
        $('extModalSec2').href = others[1].url;
        $('extModalSec2Icon').className = `${others[1].icon} text-sm text-accent`;
        $('extModalSec2Title').textContent = others[1].short;
      }
      if ($('extModalSec3') && others[2]) {
        $('extModalSec3').href = others[2].url;
        $('extModalSec3Icon').className = `${others[2].icon} text-sm text-accent`;
        $('extModalSec3Title').textContent = others[2].short;
      }
    }

    function openSmartStoreModal() {
      triggerHaptic(25);
      populateSmartStoreUI();
      dismissPrayerNotice();
      closeAllPopovers();
      const modal = $('smartStoreModal');
      if (modal) {
        modal.classList.remove('hidden');
        $('popoverBackdrop').classList.remove('hidden');
      }
    }

    function showSmartStoreTopBar() {
      populateSmartStoreUI();
      closeAllPopovers();
      const bar = $('smartStoreTopBar');
      if (bar) bar.classList.remove('hidden');
    }

    function dismissSmartStoreTopBar() {
      const bar = $('smartStoreTopBar');
      if (bar) bar.classList.add('hidden');
      store.set('tv_store_banner_dismissed', '1');
    }

    function shareCardImage(cardType = 'ayah') {
      currentShareCardType = ['ayah', 'dhikr', 'prayers', 'dates', 'schedule'].includes(cardType) ? cardType : 'ayah';
      const modal = $('shareCardModal');
      if (!modal) return;
      dismissPrayerNotice();
      closeAllPopovers();
      modal.classList.remove('hidden');
      $('popoverBackdrop').classList.remove('hidden');
      setShareModalStatus('');

      document.querySelectorAll('[data-share-tab]').forEach((btn) => {
        const active = btn.dataset.shareTab === currentShareCardType;
        const wide = btn.classList.contains('share-tab-wide') ? 'share-tab-wide flex items-center justify-center gap-1.5 ' : '';
        btn.className = wide + (active
          ? 'py-1.5 px-2 rounded-xl bg-accent text-slate-950 font-black border border-accent transition'
          : 'py-1.5 px-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition');
      });

      triggerHaptic(25);
      renderShareCardCanvas(currentShareCardType);
    }

    function downloadSharedCard() {
      const canvas = $('shareCardCanvas');
      if (!canvas) return;
      triggerHaptic(35);
      try {
        const dataUrl = canvas.toDataURL('image/png');
        const base64Data = dataUrl.split(',')[1] || '';
        if (base64Data && callAndroidBridge('SAVE_IMAGE', base64Data)) {
          setShareModalStatus('✓ تم حفظ الصورة بنجاح في معرض الصور (Gallery) بجهازك!');
          return;
        }
      } catch (e) {}

      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `smart-card-${currentShareCardType}-${localDateKey()}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        setShareModalStatus('✓ تم تنزيل الصورة بنجاح إلى جهازك!');
      }, 'image/png');
    }

    function copySharedCard() {
      const canvas = $('shareCardCanvas');
      if (!canvas) return;
      triggerHaptic(35);
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        if (navigator.clipboard && window.ClipboardItem) {
          try {
            await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
            setShareModalStatus('✓ تم نسخ الصورة للحافظة! يمكنك لصقها مباشرة (Ctrl+V) في أي محادثة.');
            return;
          } catch (e) {}
        }
        downloadSharedCard();
      }, 'image/png');
    }

    function triggerNativeShareCard() {
      const canvas = $('shareCardCanvas');
      if (!canvas) return;
      triggerHaptic(35);
      try {
        const dataUrl = canvas.toDataURL('image/png');
        const base64Data = dataUrl.split(',')[1] || '';
        if (base64Data && callAndroidBridge('SHARE_IMAGE', base64Data)) {
          setShareModalStatus('✓ تم فتح نافذة المشاركة وحفظ نسخة في المعرض!');
          return;
        }
      } catch (e) {}

      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const fileName = `smart-card-${currentShareCardType}-${localDateKey()}.png`;
        const file = new File([blob], fileName, { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              title: 'اللوحة الذكية',
              text: 'مشاركة من اللوحة الذكية',
              files: [file]
            });
            setShareModalStatus('✓ تمت المشاركة بنجاح!');
            return;
          } catch (e) {
            if (e && e.name === 'AbortError') return;
          }
        }
        // على متصفحات سطح المكتب (Chrome / Edge): نسخ الصورة للحافظة + تنزيلها فوراً
        let copied = false;
        if (navigator.clipboard && window.ClipboardItem) {
          try {
            await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
            copied = true;
          } catch (e) {}
        }
        downloadSharedCard();
        if (copied) {
          setShareModalStatus('✓ تم نسخ الصورة للحافظة (للصق السريع Ctrl+V) وحفظ نسخة في جهازك!');
        }
      }, 'image/png');
    }

    // --- 11. PRAYER TIMES ENGINE (حساب فلكي دون الحاجة لاتصال بالإنترنت) ---
    const PRAYERS = [
      { key: 'fajr', name: 'الفجر', icon: 'fa-cloud-moon' },
      { key: 'sunrise', name: 'الشروق', icon: 'fa-sun' },
      { key: 'dhuhr', name: 'الظهر', icon: 'fa-sun' },
      { key: 'asr', name: 'العصر', icon: 'fa-cloud-sun' },
      { key: 'maghrib', name: 'المغرب', icon: 'fa-mountain-sun' },
      { key: 'isha', name: 'العشاء', icon: 'fa-moon' }
    ];

    // زاوية الفجر، وزاوية العشاء أو عدد الدقائق بعد المغرب
    const PRAYER_METHODS = {
      ummalqura: { fajr: 18.5, ishaMinutes: 90, ramadanIshaMinutes: 120 },
      qatar: { fajr: 18, ishaMinutes: 90 },
      uae: { fajr: 18.2, isha: 18.2 },
      kuwait: { fajr: 18, isha: 17.5 },
      egypt: { fajr: 19.5, isha: 17.5 },
      mwl: { fajr: 18, isha: 17 },
      karachi: { fajr: 18, isha: 18 },
      isna: { fajr: 15, isha: 15 },
      turkey: { fajr: 18, isha: 17 },
      singapore: { fajr: 20, isha: 18 }
    };

    const PRAYER_METHOD_LABELS = {
      auto: 'تلقائي حسب المدينة', ummalqura: 'أم القرى (مكة المكرمة)', mwl: 'رابطة العالم الإسلامي',
      egypt: 'الهيئة المصرية العامة للمساحة', karachi: 'جامعة العلوم الإسلامية – كراتشي', isna: 'أمريكا الشمالية (ISNA)',
      kuwait: 'الكويت', qatar: 'قطر', uae: 'الإمارات', turkey: 'رئاسة الشؤون الدينية (تركيا)',
      singapore: 'سنغافورة وماليزيا', custom: 'مخصص (زوايا يدوية)'
    };

    // ===== إعدادات الصلاة المتقدمة =====
    const PRAYER_ADV_KEY = 'tv_prayer_adv';
    const PRAYER_ADV_DEFAULTS = {
      method: 'auto', fajrAngle: 18, ishaAngle: 17, ishaMinutes: 0, asr: 'standard', highLat: 'auto',
      ramadanOffset: 0,
      adj: { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 }
    };
    let prayerAdv = null;
    let prayerAdvSig = '';

    function sanitizePrayerAdv(raw) {
      const d = PRAYER_ADV_DEFAULTS;
      const r = raw && typeof raw === 'object' ? raw : {};
      const num = (v, lo, hi, def) => {
        const n = Number(v);
        return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : def;
      };
      const adj = {};
      Object.keys(d.adj).forEach((k) => { adj[k] = Math.round(num(r.adj && r.adj[k], -30, 30, 0)); });
      const rawRamadan = Number(r.ramadanOffset);
      const ramadanOffset = [-1, 0, 1].includes(rawRamadan) ? rawRamadan : 0;
      return {
        method: (r.method === 'auto' || r.method === 'custom' || PRAYER_METHODS[r.method]) ? r.method : d.method,
        fajrAngle: num(r.fajrAngle, 5, 25, d.fajrAngle),
        ishaAngle: num(r.ishaAngle, 5, 25, d.ishaAngle),
        ishaMinutes: Math.round(num(r.ishaMinutes, 0, 180, 0)),
        asr: r.asr === 'hanafi' ? 'hanafi' : 'standard',
        highLat: ['auto', 'none', 'middle', 'seventh', 'angle'].includes(r.highLat) ? r.highLat : d.highLat,
        ramadanOffset,
        adj
      };
    }

    function loadPrayerAdv() {
      prayerAdv = sanitizePrayerAdv(store.getJSON(PRAYER_ADV_KEY, null));
      prayerAdvSig = JSON.stringify(prayerAdv);
    }

    function prayerMethodParams(city) {
      const a = prayerAdv || PRAYER_ADV_DEFAULTS;
      if (a.method === 'custom') {
        return a.ishaMinutes > 0 ? { fajr: a.fajrAngle, ishaMinutes: a.ishaMinutes } : { fajr: a.fajrAngle, isha: a.ishaAngle };
      }
      const key = a.method === 'auto' ? city.method : a.method;
      return PRAYER_METHODS[key] || PRAYER_METHODS.mwl;
    }

    const DEG = Math.PI / 180;
    const sinDeg = (a) => Math.sin(a * DEG);
    const cosDeg = (a) => Math.cos(a * DEG);
    const SUN_HORIZON_ANGLE = -0.833; // الشروق والغروب مع انكسار الغلاف الجوي

    function solarPosition(julianDay) {
      const d = julianDay - 2451545.0;
      const g = (357.529 + 0.98560028 * d) % 360;
      const q = (((280.459 + 0.98564736 * d) % 360) + 360) % 360;
      const L = q + 1.915 * sinDeg(g) + 0.020 * sinDeg(2 * g);
      const e = 23.439 - 0.00000036 * d;
      const rightAscension = ((Math.atan2(cosDeg(e) * sinDeg(L), cosDeg(L)) / DEG / 15) % 24 + 24) % 24;
      const declination = Math.asin(sinDeg(e) * sinDeg(L)) / DEG;
      // معادلة الوقت بالساعات، مطبّعة إلى المدى (-12, 12]
      const equationOfTime = ((q / 15 - rightAscension + 12) % 24 + 24) % 24 - 12;
      return { declination, equationOfTime };
    }

    // يرجع أوقات الصلوات كـ timestamp (بالميلي ثانية) ليوم ميلادي محلي للمدينة
    function computePrayerTimes(year, month, day, city) {
      const { lat, lon } = city;
      const adv = prayerAdv || PRAYER_ADV_DEFAULTS;
      const method = prayerMethodParams(city);
      const dayStartUtc = Date.UTC(year, month - 1, day);
      const julianDay = (dayStartUtc + 12 * 3600000) / 86400000 + 2440587.5 - lon / 360;
      const { declination, equationOfTime } = solarPosition(julianDay);
      const noon = 12 - lon / 15 - equationOfTime; // الظهر الفلكي بتوقيت UTC (ساعات)

      // الزمن (ساعات) بين الظهر الفلكي ولحظة وصول الشمس لارتفاع معين (strict ← NaN إن لم تبلغه الشمس)
      const hoursFromNoon = (altitude, strict = false) => {
        const cosH = (sinDeg(altitude) - sinDeg(lat) * sinDeg(declination)) / (cosDeg(lat) * cosDeg(declination));
        if (strict && (cosH > 1 || cosH < -1)) return NaN;
        return Math.acos(Math.min(1, Math.max(-1, cosH))) / DEG / 15;
      };

      const asrFactor = adv.asr === 'hanafi' ? 2 : 1;
      const asrAltitude = Math.atan(1 / (asrFactor + Math.tan(Math.abs(lat - declination) * DEG))) / DEG;
      const sunrise = noon - hoursFromNoon(SUN_HORIZON_ANGLE);
      const sunset = noon + hoursFromNoon(SUN_HORIZON_ANGLE);

      // قاعدة خطوط العرض العالية: تحدّ من بعد الفجر/العشاء عن الشروق/الغروب
      const rule = adv.highLat === 'auto' ? (Math.abs(lat) > 48.5 ? 'angle' : 'none') : adv.highLat;
      const night = sunrise + 24 - sunset;
      const portion = (angle) => (rule === 'middle' ? 0.5 : rule === 'seventh' ? 1 / 7 : angle / 60);

      let fajr = rule === 'none' ? noon - hoursFromNoon(-method.fajr) : noon - hoursFromNoon(-method.fajr, true);
      if (rule !== 'none') {
        const diff = portion(method.fajr) * night;
        if (Number.isNaN(fajr) || sunrise - fajr > diff) fajr = sunrise - diff;
      }

      // أم القرى: العشاء بعد المغرب بـ 90 دقيقة، و120 دقيقة في رمضان
      const ishaMinutes = isRamadanDay(dayStartUtc + 12 * 3600000) && method.ramadanIshaMinutes
        ? method.ramadanIshaMinutes
        : method.ishaMinutes;
      let isha;
      if (ishaMinutes !== undefined) {
        isha = sunset + ishaMinutes / 60;
      } else if (rule === 'none') {
        isha = noon + hoursFromNoon(-method.isha);
      } else {
        isha = noon + hoursFromNoon(-method.isha, true);
        const diff = portion(method.isha) * night;
        if (Number.isNaN(isha) || isha - sunset > diff) isha = sunset + diff;
      }

      const hours = {
        fajr,
        sunrise,
        dhuhr: noon,
        asr: noon + hoursFromNoon(asrAltitude),
        maghrib: sunset,
        isha
      };

      const result = {};
      PRAYERS.forEach((p) => {
        const shift = (adv.adj && adv.adj[p.key]) || 0; // تعديل يدوي بالدقائق
        // تقريب لأقرب دقيقة ليتطابق العد التنازلي مع الوقت المعروض
        result[p.key] = Math.round((dayStartUtc + (hours[p.key] + shift / 60) * 3600000) / 60000) * 60000;
      });
      return result;
    }

    const dateFormatters = {};
    const timeFormatters = {};

    // تاريخ اليوم في المنطقة الزمنية للمدينة
    function zonedDate(timeZone, timestamp) {
      const fmt = dateFormatters[timeZone] || (dateFormatters[timeZone] = new Intl.DateTimeFormat('en-CA', {
        timeZone, year: 'numeric', month: 'numeric', day: 'numeric'
      }));
      const parts = fmt.formatToParts(timestamp);
      const get = (type) => Number(parts.find((p) => p.type === type).value);
      return { year: get('year'), month: get('month'), day: get('day') };
    }

    function formatTimeOfDay(h, m) {
      return use24h ? `${pad2(h)}:${pad2(m)}` : `${h % 12 || 12}:${pad2(m)} ${h >= 12 ? 'م' : 'ص'}`;
    }

    function formatClockTime(timestamp, timeZone) {
      const fmt = timeFormatters[timeZone] || (timeFormatters[timeZone] = new Intl.DateTimeFormat('en-GB', {
        timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      }));
      const [h, m] = fmt.format(timestamp).split(':').map(Number);
      return formatTimeOfDay(h, m);
    }

    function formatDuration(ms) {
      const totalSecs = Math.max(0, Math.floor(ms / 1000));
      return `${pad2(Math.floor(totalSecs / 3600))}:${pad2(Math.floor((totalSecs % 3600) / 60))}:${pad2(totalSecs % 60)}`;
    }

    // أمس + اليوم + غداً (18 وقتاً مرتبة زمنياً) لإيجاد الصلاة السابقة والقادمة دائماً
    function buildPrayerTimeline(city, year, month, day) {
      const timeline = [];
      for (let offset = -1; offset <= 1; offset++) {
        const times = computePrayerTimes(year, month, day + offset, city);
        PRAYERS.forEach((p, index) => timeline.push({ index, ts: times[p.key] }));
      }
      return timeline;
    }


    // ===== واجهة إعدادات الصلاة المتقدمة =====
    function renderPrayerAdvUI() {
      if (!prayerAdv) return;
      const city = citiesDatabase[activeCityKey];
      if (!city) return;
      const a = prayerAdv;
      const cityEl = $('prayerAdvCity');
      if (cityEl) cityEl.textContent = `${city.name} — ${city.region}`;
      const effKey = a.method === 'auto' ? city.method : a.method;
      const effEl = $('prayerAdvEffective');
      if (effEl) {
        const p = prayerMethodParams(city);
        const ish = p.ishaMinutes !== undefined ? `${p.ishaMinutes} د بعد المغرب` : `${p.isha}°`;
        effEl.textContent = `${PRAYER_METHOD_LABELS[effKey] || PRAYER_METHOD_LABELS.mwl} (${p.fajr}° / ${ish})`;
      }
      document.querySelectorAll('[data-prayer-adv]').forEach((el) => {
        const k = el.dataset.prayerAdv;
        if (document.activeElement !== el) el.value = String(a[k]);
      });
      document.querySelectorAll('[data-prayer-adj]').forEach((el) => {
        if (document.activeElement !== el) el.value = String(a.adj[el.dataset.prayerAdj]);
      });
      const box = $('prayerCustomBox');
      if (box) box.classList.toggle('hidden', a.method !== 'custom');

      const rOff = Number(a.ramadanOffset) || 0;
      document.querySelectorAll('[data-ramadan-offset]').forEach((btn) => {
        const on = Number(btn.dataset.ramadanOffset) === rOff;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      const rHint = $('ramadanOffsetHint');
      if (rHint) {
        rHint.textContent = rOff === 0
          ? 'مطابق لتقويم أم القرى (0).'
          : (rOff === 1 ? 'تأخير بداية رمضان يوماً واحداً (+1).' : 'تقديم بداية رمضان يوماً واحداً (-1).');
      }

      const preview = $('prayerAdvPreview');
      if (preview) {
        const { year, month, day } = zonedDate(city.tz, Date.now());
        const times = computePrayerTimes(year, month, day, city);
        setSafeHtml(preview, PRAYERS.map((p) => `
          <div class="flex items-center justify-between">
            <span class="opacity-80">${p.name}</span>
            <span dir="ltr" class="font-mono font-bold text-accent">${formatClockTime(times[p.key], city.tz)}</span>
          </div>`).join(''));
      }
    }

    function applyPrayerAdvChange() {
      prayerAdv = sanitizePrayerAdv(prayerAdv);
      prayerAdvSig = JSON.stringify(prayerAdv);
      store.setJSON(PRAYER_ADV_KEY, prayerAdv);
      prayerTimelineKey = '';
      adhanBaseline = null; // لا يُشغَّل الأذان بسبب تغيير الإعدادات
      try { renderPrayers(new Date()); } catch (e) { /* تُحدَّث عند النبضة التالية */ }
      try { renderDates(new Date()); } catch (e) { /* تحديث عدّاد رمضان */ }
      renderPrayerAdvUI();
    }

    function setRamadanOffset(val) {
      if (!prayerAdv) loadPrayerAdv();
      const n = Number(val);
      prayerAdv.ramadanOffset = [-1, 0, 1].includes(n) ? n : 0;
      applyPrayerAdvChange();
    }

    function resetPrayerAdvanced() {
      prayerAdv = sanitizePrayerAdv(null);
      document.querySelectorAll('[data-prayer-adv], [data-prayer-adj]').forEach((el) => el.blur());
      applyPrayerAdvChange();
    }

    function setupPrayerAdvanced() {
      loadPrayerAdv();
      document.addEventListener('change', (e) => {
        const el = e.target;
        if (!el || !el.dataset) return;
        if (el.dataset.prayerAdv) {
          const k = el.dataset.prayerAdv;
          prayerAdv[k] = (el.tagName === 'SELECT') ? el.value : Number(el.value);
          applyPrayerAdvChange();
        } else if (el.dataset.prayerAdj) {
          prayerAdv.adj[el.dataset.prayerAdj] = Number(el.value);
          applyPrayerAdvChange();
        }
      });
      document.addEventListener('tv-lang-change', renderPrayerAdvUI);
      window.addEventListener('storage', (e) => {
        if (e.key !== PRAYER_ADV_KEY) return;
        loadPrayerAdv();
        prayerTimelineKey = '';
        renderPrayerAdvUI();
      });
    }

    let prayerTimeline = null;
    let prayerTimelineKey = '';
    let prayerRowSignature = '';

    function renderPrayers(now) {
      const city = citiesDatabase[activeCityKey];
      const nowTs = now.getTime();
      const { year, month, day } = zonedDate(city.tz, nowTs);

      const timelineKey = `${activeCityKey}|${year}-${month}-${day}|${prayerAdvSig}`;
      if (timelineKey !== prayerTimelineKey) {
        prayerTimelineKey = timelineKey;
        prayerTimeline = buildPrayerTimeline(city, year, month, day);
        prayerRowSignature = '';
      }

      const nextPos = prayerTimeline.findIndex((p) => p.ts > nowTs);
      if (nextPos < 1) return;
      const next = prayerTimeline[nextPos];
      const prev = prayerTimeline[nextPos - 1];
      checkAdhan(prev, nowTs);
      checkReminders(prev, next, nowTs);

      $('nextPrayerName').textContent = PRAYERS[next.index].name;
      $('nextPrayerTime').textContent = formatClockTime(next.ts, city.tz);
      $('nextPrayerCountdown').textContent = formatDuration(next.ts - nowTs);

      $('prevPrayerName').textContent = PRAYERS[prev.index].name;
      $('prevPrayerTime').textContent = formatClockTime(prev.ts, city.tz);
      $('prevPrayerElapsed').textContent = formatDuration(nowTs - prev.ts);

      // الشريط السفلي يُعاد رسمه فقط عند تغيّر المدينة أو اليوم أو الصلاة القادمة
      const signature = `${timelineKey}|${next.index}`;
      if (signature !== prayerRowSignature) {
        prayerRowSignature = signature;
        renderPrayerRowGrid(prayerTimeline.slice(PRAYERS.length, PRAYERS.length * 2), next.index, city.tz);
      }
    }

    function renderPrayerRowGrid(todayTimes, nextIndex, timeZone) {
      const container = $('prayersRowGrid');
      container.replaceChildren();

      todayTimes.forEach((entry) => {
        const prayer = PRAYERS[entry.index];
        const isNext = entry.index === nextIndex;
        const card = document.createElement('div');
        card.className = `prayer-tile${isNext ? ' is-next' : ''}`;
        card.dataset.prayer = prayer.key;
        setSafeHtml(card, `
          <span class="pt-name font-tajawal">${prayer.name}</span>
          <div class="pt-icon"><i class="fa-solid ${prayer.icon}"></i></div>
          <span class="pt-time" dir="ltr">${formatClockTime(entry.ts, timeZone)}</span>
          ${isNext ? '<span class="pt-badge">القادمة</span>' : ''}
        `);
        container.appendChild(card);
      });
    }


    // --- 11b. PRAYER SCHEDULE MODAL (30 Days / Past-Future / Monthly) ---
    let prayerScheduleMode = 'next30'; // 'next30' | 'past15_next15' | 'month'
    let prayerScheduleYear = new Date().getFullYear();
    let prayerScheduleMonth = new Date().getMonth() + 1; // 1-12

    const ARABIC_MONTHS = [
      'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
      'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];

    function setupPrayerSchedule() {
      const modal = $('prayerScheduleModal');
      if (!modal) return;

      modal.querySelectorAll('[data-schedule-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          prayerScheduleMode = btn.dataset.scheduleMode;
          modal.querySelectorAll('[data-schedule-mode]').forEach((b) => {
            const active = b === btn;
            b.classList.toggle('bg-accent', active);
            b.classList.toggle('text-slate-950', active);
            b.classList.toggle('bg-[var(--dock-pill-bg)]', !active);
            b.classList.toggle('text-[var(--text-main)]', !active);
            b.classList.toggle('border', !active);
            b.classList.toggle('border-[var(--dock-pill-border)]', !active);
          });
          const monthPicker = $('scheduleMonthPicker');
          if (monthPicker) {
            monthPicker.classList.toggle('hidden', prayerScheduleMode !== 'month');
            monthPicker.classList.toggle('flex', prayerScheduleMode === 'month');
          }
          renderPrayerSchedule();
        });
      });

      const monthSel = $('scheduleMonthSelect');
      const yearSel = $('scheduleYearSelect');
      if (monthSel && yearSel) {
        setSafeHtml(monthSel, ARABIC_MONTHS.map((m, idx) => `<option value="${idx + 1}">${m}</option>`).join(''));
        monthSel.value = String(prayerScheduleMonth);

        const curYear = new Date().getFullYear();
        setSafeHtml(yearSel, [curYear - 1, curYear, curYear + 1].map((y) => `<option value="${y}">${y}</option>`).join(''));
        yearSel.value = String(curYear);

        monthSel.addEventListener('change', () => {
          prayerScheduleMonth = Number(monthSel.value);
          renderPrayerSchedule();
        });
        yearSel.addEventListener('change', () => {
          prayerScheduleYear = Number(yearSel.value);
          renderPrayerSchedule();
        });
      }

      const printBtn = $('prayerSchedulePrintBtn');
      if (printBtn) {
        printBtn.addEventListener('click', () => {
          window.print();
        });
      }

      // فتح النافذة يتم عبر نظام data-action="togglePopover" الموحد بدون تعارض
    }

    function renderPrayerSchedule() {
      const city = citiesDatabase[activeCityKey];
      if (!city) return;

      const badge = $('scheduleCityBadge');
      if (badge) badge.textContent = city.name;
      const barCity = $('prayerBarCityName');
      if (barCity) barCity.textContent = `— ${city.name}`;

      const tbody = $('prayerScheduleTableBody');
      if (!tbody) return;
      tbody.replaceChildren();

      const now = new Date();
      const { year: curYear, month: curMonth, day: curDay } = zonedDate(city.tz, now.getTime());
      const todayStr = `${curYear}-${pad2(curMonth)}-${pad2(curDay)}`;

      const daysList = [];

      if (prayerScheduleMode === 'next30') {
        for (let i = 0; i < 30; i++) {
          const d = new Date(Date.UTC(curYear, curMonth - 1, curDay + i));
          daysList.push({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() });
        }
      } else if (prayerScheduleMode === 'past15_next15') {
        for (let i = -15; i <= 15; i++) {
          const d = new Date(Date.UTC(curYear, curMonth - 1, curDay + i));
          daysList.push({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() });
        }
      } else if (prayerScheduleMode === 'month') {
        const y = prayerScheduleYear;
        const m = prayerScheduleMonth;
        const totalDays = new Date(Date.UTC(y, m, 0)).getUTCDate();
        for (let day = 1; day <= totalDays; day++) {
          daysList.push({ year: y, month: m, day });
        }
      }

      const totalDaysNote = $('scheduleTotalDaysNote');
      if (totalDaysNote) totalDaysNote.textContent = `${daysList.length} يوماً`;

      const hijriLocale = (window.I18N && window.I18N.hijriLocale) ? window.I18N.hijriLocale() : 'ar-SA';
      const hijriFmt = new Intl.DateTimeFormat(`${hijriLocale}-u-ca-islamic-umalqura`, {
        day: 'numeric', month: 'short', year: 'numeric'
      });

      let todayRowElement = null;

      daysList.forEach(({ year, month, day }) => {
        const dateUtc = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
        const dayOfWeek = ARABIC_DAYS[dateUtc.getUTCDay()];
        const dateStr = `${year}-${pad2(month)}-${pad2(day)}`;
        const isToday = dateStr === todayStr;

        let hijriStr = '';
        try { hijriStr = hijriFmt.format(dateUtc); } catch (e) { hijriStr = '--'; }

        const times = computePrayerTimes(year, month, day, city);

        const tr = document.createElement('tr');
        tr.className = `transition ${isToday ? 'is-today-row bg-accent/20 border-y-2 border-accent text-accent font-bold' : 'hover:bg-[var(--card-subtle-bg)]'}`;
        if (isToday) todayRowElement = tr;

        setSafeHtml(tr, `
          <td class="py-2 px-3 font-bold whitespace-nowrap">
            ${dayOfWeek} ${isToday ? '<span class="text-[9px] bg-accent text-slate-950 px-1.5 py-0.5 rounded-full mr-1">اليوم</span>' : ''}
          </td>
          <td class="py-2 px-3 font-mono opacity-80 whitespace-nowrap" dir="ltr">${year}/${pad2(month)}/${pad2(day)}</td>
          <td class="py-2 px-3 opacity-90 whitespace-nowrap font-tajawal">${hijriStr}</td>
          <td class="py-2 px-3 font-mono font-bold" dir="ltr">${formatClockTime(times.fajr, city.tz)}</td>
          <td class="py-2 px-3 font-mono opacity-70" dir="ltr">${formatClockTime(times.sunrise, city.tz)}</td>
          <td class="py-2 px-3 font-mono font-bold" dir="ltr">${formatClockTime(times.dhuhr, city.tz)}</td>
          <td class="py-2 px-3 font-mono font-bold" dir="ltr">${formatClockTime(times.asr, city.tz)}</td>
          <td class="py-2 px-3 font-mono font-bold" dir="ltr">${formatClockTime(times.maghrib, city.tz)}</td>
          <td class="py-2 px-3 font-mono font-bold" dir="ltr">${formatClockTime(times.isha, city.tz)}</td>
        `);
        tbody.appendChild(tr);
      });

      if (todayRowElement) {
        setTimeout(() => {
          const pModal = $('prayerScheduleModal');
          if (pModal && !pModal.classList.contains('hidden') && pModal.style.display !== 'none') {
            try { todayRowElement.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
          }
        }, 120);
      }
    }

    // --- 12. DIGITAL & ANALOG CLOCK ---
    function renderClock(now) {
      const h24 = now.getHours();
      const m = now.getMinutes();
      const s = now.getSeconds();

      $('digitalHours').textContent = pad2(use24h ? h24 : h24 % 12 || 12);
      $('digitalMinutes').textContent = pad2(m);
      $('digitalSeconds').textContent = pad2(s);
      $('digitalAmPmBadge').textContent = use24h ? 'نظام 24 ساعة' : (h24 >= 12 ? 'مساءً (م)' : 'صباحاً (ص)');

      $('secondHand').style.transform = `rotate(${s * 6}deg)`;
      $('minuteHand').style.transform = `rotate(${(m + s / 60) * 6}deg)`;
      $('hourHand').style.transform = `rotate(${((h24 % 12) + m / 60) * 30}deg)`;
    }

    // --- 13. DATES & RAMADAN COUNTDOWN ---
    const hijriNumericFormatter = (() => {
      const candidates = ['en-u-ca-islamic-umalqura', 'en-u-ca-islamic-civil', 'en-u-ca-islamic'];
      for (const loc of candidates) {
        try {
          const fmt = new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'numeric', year: 'numeric' });
          const cal = fmt.resolvedOptions().calendar || '';
          if (cal.startsWith('islamic')) return fmt;
        } catch (e) {}
      }
      return null;
    })();

    function hijriParts(date) {
      const parts = {};
      hijriNumericFormatter.formatToParts(new Date(date.getTime() + hijriShiftMs())).forEach((p) => { parts[p.type] = Number(p.value); });
      return parts;
    }

    // تعديل بداية رمضان: -1 = أبكر بيوم، +1 = أبعد بيوم (يُزاح التاريخ الهجري بالعكس)
    function hijriShiftMs() {
      return prayerAdv && prayerAdv.ramadanOffset ? -prayerAdv.ramadanOffset * 86400000 : 0;
    }

    function isRamadanDay(timestamp) {
      return Boolean(hijriNumericFormatter) && hijriParts(new Date(timestamp)).month === 9;
    }

    // يمسح الأيام القادمة وفق تقويم أم القرى لإيجاد أول أيام رمضان القادم
    function ramadanStatusText(now) {
      if (!hijriNumericFormatter) return '--';
      for (let i = 0; i <= 400; i++) {
        const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, 12);
        const hijri = hijriParts(date);
        if (hijri.month !== 9) continue;
        if (i === 0) return `رمضان مبارك! (اليوم ${hijri.day})`;
        return i === 1 ? 'غداً' : `${i} يوماً`;
      }
      return '--';
    }

    function renderDates(now) {
      $('dayOfWeekName').textContent = ARABIC_DAYS[now.getDay()];

      try {
        $('hijriDateFull').textContent = new Intl.DateTimeFormat(`${I18N.hijriLocale()}-u-ca-islamic-umalqura`, {
          day: 'numeric', month: 'long', year: 'numeric'
        }).format(new Date(now.getTime() + hijriShiftMs()));
      } catch (e) {
        $('hijriDateFull').textContent = 'تقويم أم القرى';
      }

      $('gregorianDateFull').textContent = new Intl.DateTimeFormat(I18N.locale(), {
        day: 'numeric', month: 'long', year: 'numeric'
      }).format(now);

      $('ramadanCountdown').textContent = ramadanStatusText(now);
    }

    // --- 13b. ترجمة الآية المعروضة بحسب لغة الواجهة (v1.6.4) ---
    const SURAH_NAME_TO_NUM = {
      'الفاتحة': 1, 'البقرة': 2, 'آل عمران': 3, 'النساء': 4,
      'المائدة': 5, 'الأنعام': 6, 'الأعراف': 7, 'الأنفال': 8,
      'التوبة': 9, 'يونس': 10, 'هود': 11, 'يوسف': 12,
      'الرعد': 13, 'إبراهيم': 14, 'الحجر': 15, 'النحل': 16,
      'الإسراء': 17, 'الكهف': 18, 'مريم': 19, 'طه': 20,
      'الأنبياء': 21, 'الحج': 22, 'المؤمنون': 23, 'النور': 24,
      'الفرقان': 25, 'الشعراء': 26, 'النمل': 27, 'القصص': 28,
      'العنكبوت': 29, 'الروم': 30, 'لقمان': 31, 'السجدة': 32,
      'الأحزاب': 33, 'سبأ': 34, 'فاطر': 35, 'يس': 36,
      'الصافات': 37, 'ص': 38, 'الزمر': 39, 'غافر': 40,
      'فصلت': 41, 'الشورى': 42, 'الزخرف': 43, 'الدخان': 44,
      'الجاثية': 45, 'الأحقاف': 46, 'محمد': 47, 'الفتح': 48,
      'الحجرات': 49, 'ق': 50, 'الذاريات': 51, 'الطور': 52,
      'النجم': 53, 'القمر': 54, 'الرحمن': 55, 'الواقعة': 56,
      'الحديد': 57, 'المجادلة': 58, 'الحشر': 59, 'الممتحنة': 60,
      'الصف': 61, 'الجمعة': 62, 'المنافقون': 63, 'التغابن': 64,
      'الطلاق': 65, 'التحريم': 66, 'الملك': 67, 'القلم': 68,
      'الحاقة': 69, 'المعارج': 70, 'نوح': 71, 'الجن': 72,
      'المزمل': 73, 'المدثر': 74, 'القيامة': 75, 'الإنسان': 76,
      'المرسلات': 77, 'النبأ': 78, 'النازعات': 79, 'عبس': 80,
      'التكوير': 81, 'الانفطار': 82, 'المطففين': 83, 'الانشقاق': 84,
      'البروج': 85, 'الطارق': 86, 'الأعلى': 87, 'الغاشية': 88,
      'الفجر': 89, 'البلد': 90, 'الشمس': 91, 'الليل': 92,
      'الضحى': 93, 'الشرح': 94, 'التين': 95, 'العلق': 96,
      'القدر': 97, 'البينة': 98, 'الزلزلة': 99, 'العاديات': 100,
      'القارعة': 101, 'التكاثر': 102, 'العصر': 103, 'الهمزة': 104,
      'الفيل': 105, 'قريش': 106, 'الماعون': 107, 'الكوثر': 108,
      'الكافرون': 109, 'النصر': 110, 'المسد': 111, 'الإخلاص': 112,
      'الفلق': 113, 'الناس': 114, 'الانشراح': 94, 'اللهمز': 104
    };
    const AYAH_TRANS_LANGS = { en: 'en.sahih', fr: 'fr.hamidullah' };
    const AYAH_TRANS_CACHE_KEY = 'tv_ayah_translations_v1';
    let ayahTranslationCache = {};
    try { ayahTranslationCache = store.getJSON(AYAH_TRANS_CACHE_KEY, {}) || {}; } catch (e) { ayahTranslationCache = {}; }
    let ayahTransSeq = 0;
    let currentAyahItem = null;

    function ayahSurahRef(surahStr) {
      const parts = String(surahStr || '').split(':');
      if (parts.length < 2) return null;
      const name = parts[0].replace(/سورة/g, '').trim();
      const verseNum = parseInt(parts[1], 10);
      const surahNum = SURAH_NAME_TO_NUM[name];
      if (!surahNum || !Number.isFinite(verseNum) || verseNum < 1) return null;
      return { surahNum: surahNum, verseNum: verseNum };
    }

    function fitAyahAfterChange() {
      const verseEl = $('ayahQuranicText');
      const wrapEl = verseEl ? verseEl.parentElement : null;
      if (!verseEl || !wrapEl) return;
      verseEl.style.setProperty('--ayah-fit', '1');
      for (let f = 0.94; f >= 0.74; f -= 0.06) {
        if (wrapEl.scrollHeight <= wrapEl.clientHeight + 1) break;
        verseEl.style.setProperty('--ayah-fit', f.toFixed(2));
      }
    }

    function applyAyahTranslation(item) {
      const verseEl = $('ayahQuranicText');
      const transEl = $('ayahTranslationText');
      if (!verseEl || !transEl || !item) return;
      let lang = 'ar';
      try { lang = window.I18N ? window.I18N.lang() : 'ar'; } catch (e) { lang = 'ar'; }
      // العربية: النص الرمزي الأصلي دائماً
      // الآية تبقى عربية دائماً — الترجمة تُعرض تحتها في اللغات الأخرى (v1.6.5)
      transEl.textContent = '';
      transEl.classList.remove('on');
      if (!lang || lang === 'ar') {
        if (verseEl.textContent !== item.verse) {
          verseEl.textContent = item.verse;
          fitAyahAfterChange();
        }
        return;
      }
      const edition = AYAH_TRANS_LANGS[lang];
      if (!edition) return;
      const ref = ayahSurahRef(item.surah);
      if (!ref) return;
      const cacheKey = lang + ':' + ref.surahNum + ':' + ref.verseNum;
      const seq = ++ayahTransSeq;
      const finish = (text) => {
        if (seq !== ayahTransSeq || currentAyahItem !== item) return;
        if (text) {
          transEl.textContent = text;
          transEl.classList.add('on');
          fitAyahAfterChange();
        }
      };
      if (ayahTranslationCache[cacheKey]) { finish(ayahTranslationCache[cacheKey]); return; }
      fetch('https://api.alquran.cloud/v1/ayah/' + ref.surahNum + ':' + ref.verseNum + '/' + edition)
        .then((r) => r.json())
        .then((data) => {
          const text = (data && data.code === 200 && data.data && data.data.text) ? String(data.data.text) : '';
          if (text) {
            ayahTranslationCache[cacheKey] = text;
            try { store.set(AYAH_TRANS_CACHE_KEY, JSON.stringify(ayahTranslationCache)); } catch (e) { /* غير حرج */ }
          }
          finish(text);
        })
        .catch(() => { /* فشل الجلب: تبقى الآية العربية فقط */ });
    }

    // --- 14. TADABBUR AYAH ---
    let currentAyahIdx = -1;

    function displayRandomAyah() {
      resetAyahPlayer();
      let newIdx;
      do {
        newIdx = Math.floor(Math.random() * tadabburDatabase.length);
      } while (newIdx === currentAyahIdx && tadabburDatabase.length > 1);

      currentAyahIdx = newIdx;
      const item = tadabburDatabase[currentAyahIdx];
      currentAyahItem = item;
      const verseEl = $('ayahQuranicText');
      const tadabburEl = $('ayahTadabburText');

      verseEl.style.opacity = '0';
      tadabburEl.style.opacity = '0';

      setTimeout(() => {
        verseEl.textContent = item.verse;
        tadabburEl.textContent = item.reflection;
        tadabburEl.title = item.reflection;
        $('ayahSurahBadge').textContent = item.surah;
        applyAyahTranslation(item);
        verseEl.style.opacity = '1';
        tadabburEl.style.opacity = '1';
        // ملاءمة تلقائية ذكية: الاستفادة من المساحة الفارغة الشاغرة فوق وتحت (بدون أي سكرول)
        const wrapEl = $('ayahTextContainer') || verseEl.parentElement;
        wrapEl.style.overflow = 'hidden';
        const availH = Math.max(120, wrapEl.clientHeight);
        const availW = Math.max(200, wrapEl.clientWidth);

        // التدرج من حجم خط فسيح (1.80x) إلى أصغر حجم حتى يلائم الارتفاع والعرض الفعليين تماماً
        let bestFit = 0.75;
        for (let f = 1.80; f >= 0.70; f -= 0.04) {
          verseEl.style.setProperty('--ayah-fit', f.toFixed(2));
          if (verseEl.scrollHeight <= availH && verseEl.scrollWidth <= availW) {
            bestFit = f;
            break;
          }
        }
        verseEl.style.setProperty('--ayah-fit', bestFit.toFixed(2));
      }, 250);
    }

    // --- 15. WEATHER (Multi-Source Resilient Engine with Intelligent Cache) ---
    let weatherRequest = null;
    const WEATHER_CACHE_PREFIX = 'tv_weather_cache_v2_';
    const WEATHER_CACHE_TTL_MS = 30 * 60 * 1000; // 30 دقيقة: لا نزعج السيرفرات عند كل تبويب جديد

    function getWeatherDetails(code) {
      if (code === 0) return { desc: 'صافٍ ومشمس', icon: 'fa-sun text-yellow-400' };
      if (code === 1 || code === 2) return { desc: 'غائم جزئياً', icon: 'fa-cloud-sun text-amber-400' };
      if (code === 3) return { desc: 'غائم غالباً', icon: 'fa-cloud text-gray-400' };
      if (code >= 45 && code <= 48) return { desc: 'ضباب خفيف', icon: 'fa-smog text-gray-400' };
      if (code >= 51 && code <= 57) return { desc: 'رذاذ خفيف', icon: 'fa-cloud-rain text-blue-400' };
      if (code >= 61 && code <= 67) return { desc: 'أمطار', icon: 'fa-cloud-rain text-blue-400' };
      if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { desc: 'ثلوج', icon: 'fa-snowflake text-sky-300' };
      if (code >= 80 && code <= 82) return { desc: 'زخات مطر', icon: 'fa-cloud-showers-heavy text-cyan-400' };
      if (code >= 95) return { desc: 'عواصف رعدية', icon: 'fa-bolt text-amber-500' };
      return { desc: 'معتدل ولطيف', icon: 'fa-sun text-yellow-400' };
    }

    function metSymbolToWmo(sym) {
      const s = String(sym || '').toLowerCase();
      if (s.includes('clearsky') || s.includes('fair')) return 0;
      if (s.includes('partlycloudy')) return 2;
      if (s.includes('cloudy')) return 3;
      if (s.includes('fog')) return 45;
      if (s.includes('drizzle')) return 51;
      if (s.includes('heavyrain') || s.includes('heavyshowers')) return 80;
      if (s.includes('rain') || s.includes('showers')) return 61;
      if (s.includes('snow') || s.includes('sleet')) return 71;
      if (s.includes('thunder') || s.includes('lightning')) return 95;
      return 1;
    }

    function wttrCodeToWmo(c) {
      const code = parseInt(c, 10);
      if (code === 113) return 0;
      if (code === 116) return 2;
      if (code === 119 || code === 122) return 3;
      if (code === 143 || code === 248 || code === 260) return 45;
      if (code === 176 || code === 263 || code === 266 || code === 293 || code === 296) return 51;
      if ([299, 302, 305, 308, 311, 314, 353, 356, 359].includes(code)) return 61;
      if ([200, 386, 389, 392, 395].includes(code)) return 95;
      if ([179, 182, 185, 227, 230, 320, 323, 326, 329, 332, 335, 338, 350, 368, 371].includes(code)) return 71;
      return 1;
    }

    function fetchWithTimeout(url, options = {}, timeoutMs = 6000) {
      const controller = new AbortController();
      const parentSignal = options.signal;
      let timer = null;

      if (parentSignal) {
        if (parentSignal.aborted) return Promise.reject(new DOMException('Aborted', 'AbortError'));
        parentSignal.addEventListener('abort', () => {
          clearTimeout(timer);
          controller.abort();
        }, { once: true });
      }

      timer = setTimeout(() => controller.abort(), timeoutMs);

      return fetch(url, Object.assign({}, options, { signal: controller.signal }))
        .finally(() => clearTimeout(timer));
    }

    // المصدر 1: Open-Meteo
    async function fetchFromOpenMeteo(city, signal) {
      const params = new URLSearchParams({
        latitude: city.lat,
        longitude: city.lon,
        current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,relative_humidity_2m_mean,wind_speed_10m_max,sunrise,sunset',
        forecast_days: 7,
        timezone: 'auto'
      });
      const res = await fetchWithTimeout(`https://api.open-meteo.com/v1/forecast?${params}`, { signal }, 5000);
      if (!res.ok) throw new Error(`Open-Meteo HTTP ${res.status}`);
      const data = await res.json();
      if (!data || !data.current || !data.daily || !Array.isArray(data.daily.time)) {
        throw new Error('Invalid Open-Meteo structure');
      }
      return data;
    }

    // المصدر 2: MET Norway (المعهد النرويجي للأرصاد الجوية - خدمة حكومية عالمية)
    async function fetchFromMetNorway(city, signal) {
      const lat = Number(city.lat).toFixed(4);
      const lon = Number(city.lon).toFixed(4);
      const res = await fetchWithTimeout(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat}&lon=${lon}`, { signal }, 6000);
      if (!res.ok) throw new Error(`MET Norway HTTP ${res.status}`);
      const raw = await res.json();
      const series = raw && raw.properties && raw.properties.timeseries;
      if (!Array.isArray(series) || series.length === 0) throw new Error('Invalid MET Norway payload');

      const first = series[0];
      const inst = (first.data && first.data.instant && first.data.instant.details) || {};
      const next1 = first.data && first.data.next_1_hours && first.data.next_1_hours.summary && first.data.next_1_hours.summary.symbol_code;
      const next12 = first.data && first.data.next_12_hours && first.data.next_12_hours.summary && first.data.next_12_hours.summary.symbol_code;
      const currentSym = next1 || next12 || 'clearsky_day';

      const byDay = {};
      series.forEach((pt) => {
        const d = String(pt.time || '').slice(0, 10);
        if (!d) return;
        if (!byDay[d]) byDay[d] = { temps: [], hums: [], winds: [], symbols: [] };
        const dt = (pt.data && pt.data.instant && pt.data.instant.details) || {};
        if (typeof dt.air_temperature === 'number') byDay[d].temps.push(dt.air_temperature);
        if (typeof dt.relative_humidity === 'number') byDay[d].hums.push(dt.relative_humidity);
        if (typeof dt.wind_speed === 'number') byDay[d].winds.push(dt.wind_speed * 3.6);
        const sym = (pt.data && pt.data.next_6_hours && pt.data.next_6_hours.summary && pt.data.next_6_hours.summary.symbol_code) ||
                    (pt.data && pt.data.next_1_hours && pt.data.next_1_hours.summary && pt.data.next_1_hours.summary.symbol_code);
        if (sym) byDay[d].symbols.push(sym);
      });

      const dayKeys = Object.keys(byDay).sort().slice(0, 7);
      const times = [];
      const codes = [];
      const maxs = [];
      const mins = [];
      const hums = [];
      const winds = [];

      dayKeys.forEach((d) => {
        const v = byDay[d];
        times.push(d);
        maxs.push(v.temps.length ? Math.max.apply(null, v.temps) : (inst.air_temperature || 25));
        mins.push(v.temps.length ? Math.min.apply(null, v.temps) : (inst.air_temperature || 18));
        const avgHum = v.hums.length ? (v.hums.reduce((a, b) => a + b, 0) / v.hums.length) : (inst.relative_humidity || 50);
        hums.push(avgHum);
        winds.push(v.winds.length ? Math.max.apply(null, v.winds) : ((inst.wind_speed || 2.8) * 3.6));
        codes.push(metSymbolToWmo(v.symbols[0] || currentSym));
      });

      return {
        current: {
          temperature_2m: Number(inst.air_temperature != null ? inst.air_temperature : 25),
          relative_humidity_2m: Number(inst.relative_humidity != null ? inst.relative_humidity : 50),
          wind_speed_10m: Number((inst.wind_speed != null ? inst.wind_speed : 2.8) * 3.6),
          weather_code: metSymbolToWmo(currentSym)
        },
        daily: {
          time: times,
          weather_code: codes,
          temperature_2m_max: maxs,
          temperature_2m_min: mins,
          relative_humidity_2m_mean: hums,
          wind_speed_10m_max: winds,
          sunrise: [],
          sunset: []
        }
      };
    }

    // المصدر 3: wttr.in
    async function fetchFromWttrIn(city, signal) {
      const res = await fetchWithTimeout(`https://wttr.in/${city.lat},${city.lon}?format=j1`, { signal }, 6000);
      if (!res.ok) throw new Error(`wttr.in HTTP ${res.status}`);
      const raw = await res.json();
      const curr = raw && raw.current_condition && raw.current_condition[0];
      const days = raw && raw.weather;
      if (!curr || !Array.isArray(days) || days.length === 0) throw new Error('Invalid wttr.in payload');

      const times = [];
      const codes = [];
      const maxs = [];
      const mins = [];
      const hums = [];
      const winds = [];
      const sunrises = [];
      const sunsets = [];

      days.forEach((d) => {
        times.push(d.date);
        const midH = Array.isArray(d.hourly) ? (d.hourly[Math.floor(d.hourly.length / 2)] || {}) : {};
        codes.push(wttrCodeToWmo(midH.weatherCode || curr.weatherCode || 113));
        maxs.push(parseFloat(d.maxtempC || 25));
        mins.push(parseFloat(d.mintempC || 18));
        hums.push(parseFloat(midH.humidity || curr.humidity || 50));
        winds.push(parseFloat(midH.windspeedKmph || curr.windspeedKmph || 10));
        const ast = Array.isArray(d.astronomy) ? d.astronomy[0] : null;
        sunrises.push(ast && ast.sunrise ? `${d.date}T${ast.sunrise}` : '');
        sunsets.push(ast && ast.sunset ? `${d.date}T${ast.sunset}` : '');
      });

      return {
        current: {
          temperature_2m: parseFloat(curr.temp_C != null ? curr.temp_C : 25),
          relative_humidity_2m: parseFloat(curr.humidity != null ? curr.humidity : 50),
          wind_speed_10m: parseFloat(curr.windspeedKmph != null ? curr.windspeedKmph : 10),
          weather_code: wttrCodeToWmo(curr.weatherCode || 113)
        },
        daily: {
          time: times,
          weather_code: codes,
          temperature_2m_max: maxs,
          temperature_2m_min: mins,
          relative_humidity_2m_mean: hums,
          wind_speed_10m_max: winds,
          sunrise: sunrises,
          sunset: sunsets
        }
      };
    }

    async function fetchWeather(options = {}) {
      const city = citiesDatabase[activeCityKey];
      if (!city) return;

      const cacheKey = WEATHER_CACHE_PREFIX + activeCityKey;
      const cached = store.getJSON(cacheKey, null);
      const now = Date.now();
      let hasRenderedCache = false;

      // 1) قراءة وعرض الكاش فوراً وبدون أي تأخير (0ms) لمنع وميض الشاشة أو ظهور "الطقس غير متاح"
      if (cached && cached.data && cached.cityKey === activeCityKey) {
        renderWeather(cached.data);
        hasRenderedCache = true;
        // إذا كان الكاش حديثاً (أقل من 30 دقيقة) ولم يُطلب فرض التحديث، نكتفي به
        if (!options.force && (now - (cached.timestamp || 0)) < WEATHER_CACHE_TTL_MS) {
          return;
        }
      }

      if (weatherRequest) {
        try { weatherRequest.abort(); } catch (e) {}
      }
      weatherRequest = new AbortController();
      const signal = weatherRequest.signal;

      let data = null;

      // 2) محاولة الجلب بالسلسلة المتتالية: Open-Meteo -> MET Norway -> wttr.in
      try {
        data = await fetchFromOpenMeteo(city, signal);
      } catch (err) {
        if (err.name === 'AbortError') return;
      }

      if (!data) {
        try {
          data = await fetchFromMetNorway(city, signal);
        } catch (err) {
          if (err.name === 'AbortError') return;
        }
      }

      if (!data) {
        try {
          data = await fetchFromWttrIn(city, signal);
        } catch (err) {
          if (err.name === 'AbortError') return;
        }
      }

      // 3) المعالجة وحفظ الكاش
      if (data) {
        store.setJSON(cacheKey, { timestamp: Date.now(), cityKey: activeCityKey, data });
        renderWeather(data);
      } else {
        // إذا فشلت جميع المحاولات وكان لدينا كاش سابق، نبقي عليه ولا نمسح الواجهة
        if (!hasRenderedCache && (!cached || !cached.data)) {
          renderWeatherUnavailable();
        }
      }
    }

    function renderWeather(data) {
      if (!data || !data.current || !data.daily || !Array.isArray(data.daily.time)) {
        renderWeatherUnavailable();
        return;
      }

      const current = data.current;
      const currentInfo = getWeatherDetails(current.weather_code);
      $('currentTemp').textContent = `${Math.round(current.temperature_2m)}°`;
      $('currentWeatherDesc').textContent = currentInfo.desc;
      setSafeHtml($('currentWeatherIcon'), `<i class="fa-solid ${currentInfo.icon}"></i>`);
      $('humidityVal').textContent = `${Math.round(current.relative_humidity_2m)}%`;
      $('windVal').textContent = `${Math.round(current.wind_speed_10m)} كم/س`;

      // بيانات التلميح التفصيلي (تظهر عند تمرير المؤشر فوق أي يوم)
      weatherInfo = {
        current: {
          desc: currentInfo.desc,
          humidity: current.relative_humidity_2m,
          wind: current.wind_speed_10m
        },
        today: {
          humidity: current.relative_humidity_2m,
          wind: current.wind_speed_10m,
          sunrise: Array.isArray(data.daily.sunrise) && data.daily.sunrise.length ? data.daily.sunrise[0] : '',
          sunset: Array.isArray(data.daily.sunset) && data.daily.sunset.length ? data.daily.sunset[0] : ''
        },
        days: []
      };

      const grid = $('weatherSevenDaysGrid');
      grid.replaceChildren();
      const dayCount = Math.min(7, data.daily.time.length);
      const card = $('widgetWeatherCard');
      const isTall = Boolean(card && card.clientHeight >= 180);

      grid.style.display = 'grid';
      grid.style.gap = '0.375rem';
      grid.style.width = '100%';

      if (isTall && dayCount >= 5) {
        // توزيع في صفين عند اتساع المساحة الرأسية
        grid.className = 'grid grid-cols-4 gap-1.5 my-1.5 w-full items-stretch';
        grid.style.gridTemplateColumns = 'repeat(4, minmax(0, 1fr))';
      } else {
        grid.className = 'grid grid-flow-col auto-cols-fr gap-1.5 my-1.5 w-full items-stretch';
        grid.style.gridTemplateColumns = `repeat(${dayCount}, minmax(0, 1fr))`;
      }

      for (let i = 0; i < dayCount; i++) {
        const date = new Date(`${data.daily.time[i]}T12:00:00`);
        const dayLabel = i === 0 ? 'اليوم' : ARABIC_DAYS[date.getDay()];
        const max = Math.round(data.daily.temperature_2m_max[i]);
        const min = Math.round(data.daily.temperature_2m_min[i]);
        const info = getWeatherDetails(data.daily.weather_code[i]);

        weatherInfo.days.push({
          label: dayLabel,
          desc: info.desc,
          max,
          min,
          humidity: data.daily.relative_humidity_2m_mean ? data.daily.relative_humidity_2m_mean[i] : null,
          wind: data.daily.wind_speed_10m_max ? data.daily.wind_speed_10m_max[i] : null,
          sunrise: data.daily.sunrise && data.daily.sunrise[i] ? data.daily.sunrise[i] : '',
          sunset: data.daily.sunset && data.daily.sunset[i] ? data.daily.sunset[i] : ''
        });

        const col = document.createElement('div');
        col.dataset.weatherDay = String(i);
        col.title = 'مرّر المؤشر لعرض التفاصيل';
        col.className = `p-1.5 rounded-xl flex flex-col items-center justify-between text-center flex-1 h-full min-w-0 transition-all hover:scale-105 cursor-pointer ${
          i === 0 ? 'bg-accent-subtle border border-accent/40 shadow-sm' : 'bg-white/5 border border-white/10 hover:bg-white/10'
        }`;
        setSafeHtml(col, `
          <span class="text-[10px] font-bold ${i === 0 ? 'text-accent' : 'opacity-75'} font-tajawal truncate w-full">${dayLabel}</span>
          <div class="my-1 text-sm">
            <i class="fa-solid ${info.icon}"></i>
          </div>
          <span class="text-[11px] font-black font-mono leading-none" dir="ltr">${max}°</span>
          <span class="text-[9px] opacity-60 font-mono mt-0.5 leading-none" dir="ltr">${min}°</span>
        `);
        grid.appendChild(col);
      }
    }

    // عند فشل الاتصال وعدم وجود كاش محفوظ مسبقاً
    function renderWeatherUnavailable() {
      $('currentTemp').textContent = '--°';
      $('currentWeatherDesc').textContent = 'الطقس غير متاح حالياً';
      setSafeHtml($('currentWeatherIcon'), '<i class="fa-solid fa-cloud-bolt text-gray-400"></i>');
      $('humidityVal').textContent = '--%';
      $('windVal').textContent = '--';
      $('weatherSevenDaysGrid').replaceChildren();
      weatherInfo = null;
    }

    // --- تلميح تفصيلي عند تمرير المؤشر فوق أي يوم في بطاقة الطقس ---
    let weatherInfo = null;

    function formatIsoTime(iso) {
      const t = String(iso || '').slice(11, 16);
      return t || '--:--';
    }

    function weatherTooltipLines(info) {
      const lines = [
        `${info.label}: ${info.desc}`,
        `الحرارة: ${Math.round(info.max)}° / ${Math.round(info.min)}°`
      ];
      if (info.humidity !== null && Number.isFinite(info.humidity)) lines.push(`الرطوبة: ${Math.round(info.humidity)}%`);
      if (info.wind !== null && Number.isFinite(info.wind)) lines.push(`الرياح: ${Math.round(info.wind)} كم/س`);
      if (info.sunrise) lines.push(`الشروق: ${formatIsoTime(info.sunrise)} • الغروب: ${formatIsoTime(info.sunset)}`);
      return lines;
    }

    function setupWeatherTooltips() {
      const card = $('widgetWeatherCard');
      const tip = $('weatherTooltip');
      if (!card || !tip) return;

      const iconWrap = $('currentWeatherIcon');
      if (iconWrap && !iconWrap.dataset.hasRefreshListener) {
        iconWrap.dataset.hasRefreshListener = 'true';
        iconWrap.style.cursor = 'pointer';
        iconWrap.title = 'انقر للتحديث الفوري للطقس';
        iconWrap.addEventListener('click', (e) => {
          e.stopPropagation();
          iconWrap.classList.add('animate-spin');
          fetchWeather({ force: true }).finally(() => {
            setTimeout(() => iconWrap.classList.remove('animate-spin'), 600);
          });
        });
      }

      card.addEventListener('mousemove', (e) => {
        const cell = e.target.closest('[data-weather-day]');
        if (!cell) { tip.classList.add('hidden'); return; }
        const idx = Number(cell.dataset.weatherDay);
        let info = null;
        if (idx === 0 && weatherInfo && weatherInfo.current) {
          info = {
            label: 'الآن',
            desc: weatherInfo.current.desc,
            max: weatherInfo.days[0] ? weatherInfo.days[0].max : NaN,
            min: weatherInfo.days[0] ? weatherInfo.days[0].min : NaN,
            humidity: weatherInfo.today.humidity,
            wind: weatherInfo.today.wind,
            sunrise: weatherInfo.today.sunrise,
            sunset: weatherInfo.today.sunset
          };
        } else if (weatherInfo && weatherInfo.days[idx]) {
          info = weatherInfo.days[idx];
        }
        if (!info || !Number.isFinite(info.max)) { tip.classList.add('hidden'); return; }

        setSafeHtml(tip, weatherTooltipLines(info).map((l) => `<div>${escapeHtml(l)}</div>`).join(''));
        tip.classList.remove('hidden');
        tip.style.opacity = '1';

        const rect = cell.getBoundingClientRect();
        const cardRect = card.getBoundingClientRect();
        const left = Math.max(4, rect.left - cardRect.left + rect.width / 2 - tip.offsetWidth / 2);
        const top = rect.top - cardRect.top - tip.offsetHeight - 6;
        tip.style.left = `${Math.min(left, card.clientWidth - tip.offsetWidth - 4)}px`;
        tip.style.top = `${top < 0 ? rect.bottom - cardRect.top + 6 : top}px`;
      });

      card.addEventListener('mouseleave', () => {
        tip.classList.add('hidden');
        tip.style.opacity = '0';
      });
    }

    // --- 16. FULLSCREEN ---
    const fsBtn = $('fullscreenBtn');

    fsBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });

    // الأيقونة تتبع الحالة الفعلية (تشمل الخروج بزر Esc)
    document.addEventListener('fullscreenchange', () => {
      const icon = document.fullscreenElement ? 'fa-compress' : 'fa-expand';
      setSafeHtml(fsBtn, `<i class="fa-solid ${icon} text-sm"></i><kbd class="kbd-hint">F</kbd>`);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (layoutEditing) setLayoutEditing(false);
        closeAllPopovers();
      }
    });

    // --- 16b. FOOTER HEIGHT SYNC (corner buttons & popovers stay above the footer on every screen) ---
    function syncFooterHeight() {
      const footer = $('mainFooter');
      if (!footer) return;
      const height = Math.round(footer.getBoundingClientRect().height);
      document.documentElement.style.setProperty('--footer-h', `${height}px`);
    }

    function setupFooterHeightSync() {
      syncFooterHeight();
      window.addEventListener('resize', syncFooterHeight);
      if (window.ResizeObserver && $('mainFooter')) {
        new ResizeObserver(syncFooterHeight).observe($('mainFooter'));
      }
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(syncFooterHeight).catch(() => {});
      }
    }

    // --- 16c. DISPLAY SETTINGS (analog clock styles, date emphasis, 24h) ---
    const CLOCK_STYLE_KEY = 'tv_clock_style';
    const CLOCK_NUMERALS_KEY = 'tv_clock_numerals';
    const DATE_FOCUS_KEY = 'tv_date_focus';
    const CLOCK_24H_KEY = 'tv_clock_24h';
    const CLOCK_LITE_MARKS_KEY = 'tv_clock_lite_marks';

    // face/marks/hands تُترجم إلى data-* على القرص، وquarters تعني الأرقام 12 و3 و6 و9 فقط
    const CLOCK_STYLES = [
      { name: 'كلاسيكي كامل (60 علامة + أرقام)', face: 'ring', marks: 'lines', hands: 'classic', numerals: 'latin', quarters: false },
      { name: 'أرقام هندية', face: 'ring', marks: 'lines', hands: 'classic', numerals: 'hindi', quarters: false },
      { name: 'أرقام لاتينية', face: 'ring', marks: 'dots', hands: 'thin', numerals: 'latin', quarters: false },
      { name: 'أرقام رومانية', face: 'double', marks: 'lines', hands: 'classic', numerals: 'roman', quarters: false },
      { name: 'نقاط بسيطة', face: 'ring', marks: 'dots', hands: 'thin', numerals: 'none', quarters: false },
      { name: 'فخم مملوء', face: 'filled', marks: 'lines', hands: 'bold', numerals: 'latin', quarters: true },
      { name: 'إطار مزدوج', face: 'double', marks: 'dots', hands: 'sword', numerals: 'hindi', quarters: true },
      { name: 'مربع', face: 'square', marks: 'lines', hands: 'classic', numerals: 'latin', quarters: false },
      { name: 'مينيمال', face: 'ring', marks: 'none', hands: 'bold', numerals: 'none', quarters: false },
      { name: 'زجاجي', face: 'glass', marks: 'none', hands: 'sword', numerals: 'roman', quarters: true }
    ];
    const CLOCK_NUMERAL_MODES = ['auto', 'none', 'latin', 'hindi', 'roman'];
    const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
    const NUMERAL_RADIUS_PERCENT = 36;

    let clockStyleIdx = 0;
    let clockNumerals = 'auto';
    let use24h = false;
    let clockLiteMarks = true;

    function numeralLabel(mode, hour) {
      if (mode === 'roman') return ROMAN_NUMERALS[hour - 1];
      if (mode === 'hindi') return String(hour).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
      return String(hour);
    }

    function buildAnalogDial() {
      const dial = $('widgetAnalogClock');
      const style = CLOCK_STYLES[clockStyleIdx];
      const mode = clockNumerals === 'auto' ? style.numerals : clockNumerals;

      dial.querySelectorAll('.analog-mark, .analog-num').forEach((el) => el.remove());
      Object.assign(dial.dataset, { face: style.face, marks: style.marks, hands: style.hands, numerals: mode });
      dial.title = `شكل الساعة: ${style.name} — انقر لتغييره`;

      if (style.marks !== 'none') {
        if (clockLiteMarks) {
          for (let i = 0; i < 12; i++) {
            const mark = document.createElement('div');
            mark.className = 'analog-mark major';
            mark.style.transform = `rotate(${i * 30}deg)`;
            dial.appendChild(mark);
          }
        } else {
          for (let i = 0; i < 60; i++) {
            const mark = document.createElement('div');
            mark.className = i % 5 === 0 ? 'analog-mark major' : 'analog-mark';
            mark.style.transform = `rotate(${i * 6}deg)`;
            dial.appendChild(mark);
          }
        }
      }

      if (mode !== 'none') {
        for (let hour = 1; hour <= 12; hour++) {
          if (style.quarters && hour % 3 !== 0) continue;
          const angle = hour * 30 * DEG;
          const num = document.createElement('span');
          num.className = 'analog-num';
          num.textContent = numeralLabel(mode, hour);
          num.style.left = `${50 + NUMERAL_RADIUS_PERCENT * Math.sin(angle)}%`;
          num.style.top = `${50 - NUMERAL_RADIUS_PERCENT * Math.cos(angle)}%`;
          dial.appendChild(num);
        }
      }
    }

    function nextClockStyle() {
      clockStyleIdx = (clockStyleIdx + 1) % CLOCK_STYLES.length;
      store.set(CLOCK_STYLE_KEY, String(clockStyleIdx));
      $('clockStyleSelect').value = String(clockStyleIdx);
      buildAnalogDial();
    }

    function applyDateFocus(focus) {
      $('widgetDatesCalendar').dataset.dateFocus = focus;
    }

    function setupDisplaySettings() {
      const styleSelect = $('clockStyleSelect');
      const numeralsSelect = $('clockNumeralsSelect');
      const focusSelect = $('dateFocusSelect');
      const toggle24h = $('clock24hToggle');
      const toggleLiteMarks = $('clockLiteMarksToggle');

      setSafeHtml(styleSelect, CLOCK_STYLES
        .map((style, index) => `<option value="${index}">${escapeHtml(style.name)}</option>`).join(''));
      $('clockStyleCount').textContent = CLOCK_STYLES.length;

      const savedStyle = Number(store.get(CLOCK_STYLE_KEY, '0'));
      clockStyleIdx = Number.isInteger(savedStyle) && savedStyle >= 0 && savedStyle < CLOCK_STYLES.length ? savedStyle : 0;
      const savedNumerals = store.get(CLOCK_NUMERALS_KEY, 'auto');
      clockNumerals = CLOCK_NUMERAL_MODES.includes(savedNumerals) ? savedNumerals : 'auto';
      const savedFocus = store.get(DATE_FOCUS_KEY, 'hijri');
      const dateFocus = savedFocus === 'gregorian' ? 'gregorian' : 'hijri';
      use24h = store.get(CLOCK_24H_KEY, '0') === '1';
      clockLiteMarks = store.get(CLOCK_LITE_MARKS_KEY, '0') === '1';

      styleSelect.value = String(clockStyleIdx);
      numeralsSelect.value = clockNumerals;
      focusSelect.value = dateFocus;
      toggle24h.checked = use24h;
      if (toggleLiteMarks) toggleLiteMarks.checked = clockLiteMarks;
      applyDateFocus(dateFocus);
      buildAnalogDial();

      styleSelect.addEventListener('change', () => {
        clockStyleIdx = Number(styleSelect.value);
        store.set(CLOCK_STYLE_KEY, String(clockStyleIdx));
        buildAnalogDial();
      });
      numeralsSelect.addEventListener('change', () => {
        clockNumerals = numeralsSelect.value;
        store.set(CLOCK_NUMERALS_KEY, clockNumerals);
        buildAnalogDial();
      });
      focusSelect.addEventListener('change', () => {
        store.set(DATE_FOCUS_KEY, focusSelect.value);
        applyDateFocus(focusSelect.value);
      });
      toggle24h.addEventListener('change', () => {
        use24h = toggle24h.checked;
        store.set(CLOCK_24H_KEY, use24h ? '1' : '0');
        prayerRowSignature = '';
        const now = new Date();
        renderClock(now);
        renderPrayers(now);
      });
      if (toggleLiteMarks) {
        toggleLiteMarks.addEventListener('change', () => {
          clockLiteMarks = toggleLiteMarks.checked;
          store.set(CLOCK_LITE_MARKS_KEY, clockLiteMarks ? '1' : '0');
          buildAnalogDial();
        });
      }
    }

    // --- 16d. ADHAN TAKBEER SOUND (الملف الصوتي يُحفظ محلياً في IndexedDB) ---
    const ADHAN_ENABLED_KEY = 'tv_adhan_enabled';
    const ADHAN_VOLUME_KEY = 'tv_adhan_volume';
    const ADHAN_FILE_NAME_KEY = 'tv_adhan_file_name';
    const ADHAN_LAST_KEY = 'tv_adhan_last';
    const ADHAN_FILE_ID = 'adhan-audio';
    const ADHAN_MAX_BYTES = 3 * 1024 * 1024;
    const ADHAN_MAX_LATE_MS = 120000; // لا يُشغَّل الصوت إذا تأخر اكتشاف الوقت أكثر من دقيقتين (مثل الاستيقاظ من السكون)

    // --- لافتة رسائل موحدة (الأذان، التنبيهات، وتلميحات الإخفاء) ---
    let noticeTimer = null;

    function showNoticeToast(text, iconName = 'fa-bell', durationMs = 30000) {
      const banner = $('prayerNoticeBanner');
      if (!banner) return;
      $('prayerNoticeText').textContent = text;
      $('prayerNoticeIcon').className = `fa-solid ${iconName} text-accent text-lg flex-shrink-0`;
      banner.classList.remove('hidden');
      if (noticeTimer) clearTimeout(noticeTimer);
      if (durationMs > 0) {
        noticeTimer = setTimeout(dismissPrayerNotice, durationMs);
      }
    }

    function dismissPrayerNotice() {
      const banner = $('prayerNoticeBanner');
      if (banner) banner.classList.add('hidden');
      if (noticeTimer) clearTimeout(noticeTimer);
      noticeTimer = null;
    }

    // --- سياق صوتي لنغمات التنبيه المولّدة (بدون ملفات) + تفعيله عند أول لمس ---
    let audioCtx = null;

    function ensureAudioCtx() {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) {
        try { audioCtx = new Ctx(); } catch (e) { return null; }
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => { /* يُعاد التفعيل عند أول لمس */ });
      }
      return audioCtx;
    }

    document.addEventListener('pointerdown', () => ensureAudioCtx(), { once: true, capture: true });

    function playToneChime(variant, volume) {
      const ctx = ensureAudioCtx();
      if (!ctx) return false;
      const master = ctx.createGain();
      master.gain.value = Math.min(1, Math.max(0.001, volume / 100));
      master.connect(ctx.destination);
      const t0 = ctx.currentTime;

      const note = (freq, start, duration, type, level) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, t0 + start);
        gain.gain.exponentialRampToValueAtTime(level, t0 + start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + start + duration);
        osc.connect(gain).connect(master);
        osc.start(t0 + start);
        osc.stop(t0 + start + duration + 0.05);
      };

      if (variant === 2) {
        // نغمة 2: ثلاث نبرات متتالية
        note(494, 0.0, 0.22, 'triangle', 0.9);
        note(622, 0.3, 0.22, 'triangle', 0.9);
        note(494, 0.6, 0.3, 'triangle', 0.9);
      } else if (variant === 3) {
        // نغمة 3: أجراس بوهارمونيك
        note(880, 0.0, 1.1, 'sine', 0.8);
        note(1318, 0.0, 0.8, 'sine', 0.35);
        note(1760, 0.12, 0.6, 'sine', 0.2);
        note(988, 0.45, 1.0, 'sine', 0.6);
      } else {
        // نغمة 1: هادئة (نغمتان)
        note(659, 0.0, 0.5, 'sine', 0.7);
        note(880, 0.35, 0.7, 'sine', 0.6);
      }
      return true;
    }

    // نبرة الساعة: نقرتان خفيفتان منخفضتان (مختلفة تماماً عن نغمات الربع)
    function playHourlyDing() {
      const ctx = ensureAudioCtx();
      if (!ctx) return false;
      const master = ctx.createGain();
      master.gain.value = Math.min(1, Math.max(0.001, (remindVolume / 100) * 0.7));
      master.connect(ctx.destination);
      const t0 = ctx.currentTime;
      const stroke = (freq, start, duration, type, level) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, t0 + start);
        gain.gain.exponentialRampToValueAtTime(level, t0 + start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + start + duration);
        osc.connect(gain).connect(master);
        osc.start(t0 + start);
        osc.stop(t0 + start + duration + 0.05);
      };
      stroke(523, 0.0, 0.28, 'sine', 0.9);   // دوّ قصير
      stroke(392, 0.32, 0.65, 'sine', 0.8);  // صدى منخفض أطول
      return true;
    }

    let adhanEnabled = false;
    let adhanVolume = 80;
    let adhanAudio = null;
    let adhanUrl = '';
    let adhanAutoplayBlocked = false;
    let adhanBaseline = null; // آخر صلاة مرصودة: { city, ts }

    // --- نوع صوت الأذان: مقاطع مختصرة جاهزة / أذان كامل / ملف مخصص ---
    const ADHAN_SOURCE_KEY = 'tv_adhan_source';
    const ADHAN_SHORT_TRACKS = [
      'https://file.garden/an5JdIrGtwwEoiH6/tab/adhan1.mp3',
      'https://file.garden/an5JdIrGtwwEoiH6/tab/adhan2.mp3',
      'https://file.garden/an5JdIrGtwwEoiH6/tab/adhan3.mp3',
      'https://file.garden/an5JdIrGtwwEoiH6/tab/adhan4.mp3'
    ];
    const ADHAN_FULL_TRACKS = [
      'https://download.tvquran.com/download/TvQuran.com__Athan/TvQuran.com__08.athan.mp3', // ناصر القطامي
      'https://download.tvquran.com/download/TvQuran.com__Athan/TvQuran.com__05.athan.mp3'  // ماجد الهمذاني
    ];
    let adhanSource = 'short';

    const REMIND_ENABLED_BEFORE_KEY = 'tv_remind_before';
    const REMIND_ENABLED_AFTER_KEY = 'tv_remind_after';
    const REMIND_TONE_KEY = 'tv_remind_tone';
    const REMIND_VOLUME_KEY = 'tv_remind_volume';
    const REMIND_LAST_BEFORE_KEY = 'tv_remind_before_last';
    const REMIND_LAST_AFTER_KEY = 'tv_remind_after_last';
    const REMIND_FILE_ID = 'remind-audio';
    const REMIND_FILE_NAME_KEY = 'tv_remind_file_name';
    const REMIND_LEAD_MS = 15 * 60 * 1000; // ربع ساعة

    // تنبيه كل ساعة + مقطع الصلاة على النبي ﷺ
    const SALAWAT_AUDIO_URL = 'https://file.garden/an5JdIrGtwwEoiH6/tab/sly.m4a';
    const REMIND_HOURLY_KEY = 'tv_remind_hourly';
    const REMIND_HOURLY_LAST_KEY = 'tv_remind_hourly_last';
    const REMIND_HOURLY_TONE_KEY = 'tv_remind_hourly_tone';
    const REMIND_HOURLY_TONES = ['salawat', 'hourly-ding', 'chime1', 'chime2', 'chime3', 'adhan-short'];

    let remindBeforeEnabled = false;
    let remindAfterEnabled = true;
    let remindHourlyEnabled = false;
    let remindTone = 'salawat';
    let remindVolume = 70;
    let remindAudio = null;
    let remindUrl = '';
    let hourlyTone = 'salawat'; // v1.6.5: نغمة مستقلة لتنبيه كل ساعة (فصل عن remindTone)

    function randomTrack(tracks) {
      if (!tracks.length) return '';
      return tracks[Math.floor(Math.random() * tracks.length)];
    }

    function getAdhanElement() {
      if (adhanSource === 'custom') return adhanAudio;
      const url = randomTrack(adhanSource === 'full' ? ADHAN_FULL_TRACKS : ADHAN_SHORT_TRACKS);
      if (!url) return null;
      const audio = new Audio(url);
      audio.preload = 'auto';
      return audio;
    }

    const fileDb = {
      open() {
        return new Promise((resolve, reject) => {
          const request = indexedDB.open('smart-newtab', 1);
          request.onupgradeneeded = () => {
            if (!request.result.objectStoreNames.contains('files')) {
              request.result.createObjectStore('files');
            }
          };
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => reject(request.error);
        });
      },
      async run(mode, operation) {
        const db = await this.open();
        return new Promise((resolve, reject) => {
          const tx = db.transaction('files', mode);
          const request = operation(tx.objectStore('files'));
          tx.oncomplete = () => { db.close(); resolve(request.result); };
          tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
        });
      },
      async get(id) {
        const res = await this.run('readonly', (s) => s.get(id));
        if (!res) return null;
        if (res instanceof Blob) return res;
        if (res && res.buffer) return new Blob([res.buffer], { type: res.type || 'audio/mpeg' });
        return null;
      },
      async put(id, blob) {
        // تحويل الملف إلى ArrayBuffer لتفادي قيود Firefox عند تخزين كائنات File مباشرة في IndexedDB داخل الإضافات
        const buffer = await blob.arrayBuffer();
        const record = { buffer, type: blob.type || 'audio/mpeg', name: blob.name || '' };
        return this.run('readwrite', (s) => s.put(record, id));
      },
      remove(id) { return this.run('readwrite', (s) => s.delete(id)); }
    };

    function renderAdhanStatus(message = '') {
      const status = $('adhanStatus');
      if (!status) return;
      let text = message;
      if (!text) {
        if (adhanSource === 'short') {
          text = 'المصادر الجاهزة: تُشغَّل مقاطعةُ أذانٍ مختصرة (أحد 4 مقاطع) تلقائياً عند كل أذان.';
        } else if (adhanSource === 'full') {
          text = 'الأذان الكامل من TVQuran (يُختار قارئ عشوائياً من القائمة تلقائياً).';
        } else if (adhanAudio) {
          text = `الملف المخصّص الحالي: ${store.get(ADHAN_FILE_NAME_KEY, 'صوت مخصص')}`;
        } else {
          text = 'وضع «ملف مخصّص»: لم يتم اختيار ملف بعد — اختر ملفاً أو انتقل لنوع «مختصرة/كامل».';
        }
        if (adhanAutoplayBlocked) text += ' — منع المتصفح التشغيل التلقائي، اضغط «تجربة» مرة واحدة لتفعيله.';
      }
      status.textContent = text;
      $('adhanRemoveBtn').disabled = !(adhanSource === 'custom' && adhanAudio);
    }

    function syncAdhanSourceSelect() {
      const sourceSelect = $('adhanSourceSelect');
      if (!sourceSelect) return;
      sourceSelect.value = adhanSource;
      sourceSelect.onchange = () => {
        adhanSource = sourceSelect.value;
        store.set(ADHAN_SOURCE_KEY, adhanSource);
        adhanAutoplayBlocked = false;
        renderAdhanStatus();
      };
    }

    function setAdhanBlob(blob) {
      if (adhanUrl) URL.revokeObjectURL(adhanUrl);
      adhanUrl = blob ? URL.createObjectURL(blob) : '';
      adhanAudio = blob ? new Audio(adhanUrl) : null;
      if (adhanAudio) adhanAudio.volume = adhanVolume / 100;
      renderAdhanStatus();
    }

    function playAdhan() {
      const audio = getAdhanElement();
      if (!audio) {
        if (adhanSource === 'custom') return Promise.resolve(false);
        // المصادر الجاهزة تحتاج الإنترنت فقط ولا ملفاً
        return Promise.resolve(false);
      }
      audio.volume = adhanVolume / 100;
      if (adhanSource === 'custom') {
        audio.currentTime = 0;
      }
      claimAudio('adhan', audio);
      return audio.play().then(() => true).catch(() => {
        releaseAudio('adhan');
        // بديل صوتي محلي عبر WebAudio عند انقطاع الإنترنت
        return Boolean(playToneChime(3, adhanVolume));
      });
    }

    function testAdhan() {
      if (adhanSource === 'custom' && !adhanAudio) {
        renderAdhanStatus('وضع «ملف مخصّص»: اختر ملفاً أولاً ثم جرّبه.');
        return;
      }
      playAdhan().then((played) => {
        adhanAutoplayBlocked = !played;
        renderAdhanStatus(played ? '' : 'تعذّر التشغيل؛ تأكد من الاتصال بالإنترنت أو من صحة الملف.');
      });
    }

    // يُستدعى كل ثانية: يشغّل الصوت عند انتقال "الصلاة السابقة" إلى صلاة جديدة أثناء بقاء الصفحة مفتوحة
    function checkAdhan(prev, nowTs) {
      const baseline = adhanBaseline;
      adhanBaseline = { city: activeCityKey, ts: prev.ts };

      if (!adhanEnabled || !baseline) return;
      if (baseline.city !== activeCityKey || baseline.ts === prev.ts) return;
      if (PRAYERS[prev.index].key === 'sunrise' || nowTs - prev.ts > ADHAN_MAX_LATE_MS) return;

      // يمنع تكرار التشغيل عند وجود أكثر من تبويب مفتوح
      if (store.get(ADHAN_LAST_KEY) === String(prev.ts)) return;
      store.set(ADHAN_LAST_KEY, String(prev.ts));

      playAdhan().then((played) => {
        adhanAutoplayBlocked = !played;
        renderAdhanStatus();
        if (!played) showNoticeToast(`حان الآن وقت صلاة ${PRAYERS[prev.index].name} (لم يعمل صوت الأذان)`, 'fa-mosque', 15000);
      });
    }

    async function handleAdhanFile(file) {
      if (!file) return;
      if (!file.type.startsWith('audio/')) {
        renderAdhanStatus('الملف المختار ليس ملفاً صوتياً.');
        return;
      }
      if (file.size > ADHAN_MAX_BYTES) {
        renderAdhanStatus('حجم الملف أكبر من 3 ميجابايت، اختر مقطعاً أقصر.');
        return;
      }
      try {
        await fileDb.put(ADHAN_FILE_ID, file);
        store.set(ADHAN_FILE_NAME_KEY, file.name);
        adhanAutoplayBlocked = false;
        adhanSource = 'custom';
        store.set(ADHAN_SOURCE_KEY, 'custom');
        syncAdhanSourceSelect();
        setAdhanBlob(file);
      } catch (e) {
        renderAdhanStatus('تعذّر حفظ الملف داخل المتصفح.');
      }
    }

    async function removeAdhanFile() {
      try { await fileDb.remove(ADHAN_FILE_ID); } catch (e) { /* لا شيء لحذفه */ }
      store.remove(ADHAN_FILE_NAME_KEY);
      adhanAutoplayBlocked = false;
      setAdhanBlob(null);
    }

    function chooseAdhanFile() {
      $('adhanFileInput').click();
    }

    function setupAdhan() {
      const enabledToggle = $('adhanEnabledToggle');
      const volumeInput = $('adhanVolume');
      const savedVolume = Number(store.get(ADHAN_VOLUME_KEY, '80'));
      adhanEnabled = store.get(ADHAN_ENABLED_KEY, '1') === '1'; // مفعّل افتراضياً
      adhanVolume = Number.isFinite(savedVolume) ? Math.min(100, Math.max(0, savedVolume)) : 80;

      const savedSource = store.get(ADHAN_SOURCE_KEY, 'short');
      adhanSource = ['short', 'full', 'custom'].includes(savedSource) ? savedSource : 'short';

      enabledToggle.checked = adhanEnabled;
      volumeInput.value = String(adhanVolume);
      $('adhanVolumeLabel').textContent = `${adhanVolume}%`;
      renderAdhanStatus();

      syncAdhanSourceSelect();

      enabledToggle.addEventListener('change', () => {
        adhanEnabled = enabledToggle.checked;
        store.set(ADHAN_ENABLED_KEY, adhanEnabled ? '1' : '0');
      });
      volumeInput.addEventListener('input', () => {
        adhanVolume = Number(volumeInput.value);
        $('adhanVolumeLabel').textContent = `${adhanVolume}%`;
        store.set(ADHAN_VOLUME_KEY, String(adhanVolume));
        if (adhanAudio) adhanAudio.volume = adhanVolume / 100;
      });
      $('adhanFileInput').addEventListener('change', (e) => {
        handleAdhanFile(e.target.files[0]);
        e.target.value = '';
      });

      fileDb.get(ADHAN_FILE_ID)
        .then((blob) => { if (blob) setAdhanBlob(blob); })
        .catch(() => { /* IndexedDB غير متاح: يبقى الأذان صامتاً */ });
    }

    // --- 16d+. تنبيه ربع الساعة قبل الأذان وبعده ---
    function renderRemindStatus(message = '') {
      const status = $('remindStatus');
      if (!status) return;
      let text = message;
      if (!text) {
        if (!remindBeforeEnabled && !remindAfterEnabled && !remindHourlyEnabled) {
          text = 'التنبيهات مغلقة.';
        } else {
          const parts = [];
          if (remindBeforeEnabled) parts.push('قبل الأذان بربع ساعة');
          if (remindAfterEnabled) parts.push('بعد الأذان بربع ساعة');
          if (remindHourlyEnabled) parts.push('عند كل ساعة');
          const toneNames = {
            salawat: 'الصلاة على النبي ﷺ',
            chime1: 'نغمة 1 (هادئة)',
            chime2: 'نغمة 2 (تنبيه)',
            chime3: 'نغمة 3 (أجراس)',
            'adhan-short': 'مقاطع الأذان المختصرة',
            'hourly-ding': 'نبرة تقويم خفيفة',
            custom: `ملف مخصّص (${store.get(REMIND_FILE_NAME_KEY, 'بدون ملف')})`
          };
          text = `مُفعّل: ${parts.join(' + ')} — النغمة: ${toneNames[remindTone] || 'الصلاة على النبي ﷺ'}`;
          if (adhanAutoplayBlocked) text += ' — اضغط «تجربة» مرة واحدة لتفعيل الصوت.';
        }
      }
      status.textContent = text;
      $('remindRemoveBtn').disabled = !(remindTone === 'custom' && remindAudio);
    }

    function playReminderSound() {
      // يطغى على أي صوت آخر قِيد التشغيل
      if (audioBus.key && audioBus.key !== 'remind') {
        try { audioBus.element.pause(); } catch (e) { /* لا صوت نشط */ }
        const stolen = audioBus.key;
        if (typeof audioBus.onStolen[stolen] === 'function') audioBus.onStolen[stolen]();
        audioBus.key = 'remind';
        audioBus.element = null;
      }
      if (remindTone === 'salawat') {
        const audio = new Audio(SALAWAT_AUDIO_URL);
        audio.volume = remindVolume / 100;
        claimAudio('remind', audio);
        return audio.play().then(() => true).catch(() => {
          releaseAudio('remind');
          return false;
        });
      }
      if (remindTone === 'hourly-ding') {
        return Promise.resolve(Boolean(playHourlyDing()));
      }
      if (remindTone === 'chime1' || remindTone === 'chime2' || remindTone === 'chime3') {
        return Promise.resolve(Boolean(playToneChime(Number(remindTone.slice(5)), remindVolume)));
      }
      if (remindTone === 'adhan-short') {
        const audio = new Audio(randomTrack(ADHAN_SHORT_TRACKS));
        audio.volume = remindVolume / 100;
        claimAudio('remind', audio);
        return audio.play().then(() => true).catch(() => false);
      }
      if (remindTone === 'custom' && remindAudio) {
        remindAudio.volume = remindVolume / 100;
        remindAudio.currentTime = 0;
        claimAudio('remind', remindAudio);
        return remindAudio.play().then(() => true).catch(() => false);
      }
      // لا ملف: ارجع إلى نغمة مولّدة افتراضياً
      return Promise.resolve(Boolean(playToneChime(1, remindVolume)));
    }

    // v1.6.5: صوت تنبيه الساعة يُشغَّل بنغمته المستقلة hourlyTone (لا نغممة التنبيهات العامة)
    function playHourlySound() {
      if (audioBus.key && audioBus.key !== 'remind') {
        try { audioBus.element.pause(); } catch (e) { /* لا صوت نشط */ }
        const stolen = audioBus.key;
        if (typeof audioBus.onStolen[stolen] === 'function') audioBus.onStolen[stolen]();
        audioBus.key = 'remind';
        audioBus.element = null;
      }
      if (hourlyTone === 'salawat') {
        const audio = new Audio(SALAWAT_AUDIO_URL);
        audio.volume = remindVolume / 100;
        claimAudio('remind', audio);
        return audio.play().then(() => true).catch(() => {
          releaseAudio('remind');
          return false;
        });
      }
      if (hourlyTone === 'hourly-ding') {
        return Promise.resolve(Boolean(playHourlyDing()));
      }
      if (hourlyTone === 'chime1' || hourlyTone === 'chime2' || hourlyTone === 'chime3') {
        return Promise.resolve(Boolean(playToneChime(Number(hourlyTone.slice(5)), remindVolume)));
      }
      if (hourlyTone === 'adhan-short') {
        const audio = new Audio(randomTrack(ADHAN_SHORT_TRACKS));
        audio.volume = remindVolume / 100;
        claimAudio('remind', audio);
        return audio.play().then(() => true).catch(() => false);
      }
      return Promise.resolve(Boolean(playToneChime(1, remindVolume)));
    }

    function testRemind() {
      playReminderSound().then((played) => {
        adhanAutoplayBlocked = !played;
        renderRemindStatus(played ? '' : 'تعذّر التشغيل؛ اضغط «تجربة» مرة أخرى أو تحقق من الملف/الاتصال.');
      });
    }

    function setRemindBlob(blob) {
      if (remindUrl) URL.revokeObjectURL(remindUrl);
      remindUrl = blob ? URL.createObjectURL(blob) : '';
      remindAudio = blob ? new Audio(remindUrl) : null;
      renderRemindStatus();
    }

    async function handleRemindFile(file) {
      if (!file) return;
      if (!file.type.startsWith('audio/')) {
        renderRemindStatus('الملف المختار ليس ملفاً صوتياً.');
        return;
      }
      if (file.size > ADHAN_MAX_BYTES) {
        renderRemindStatus('حجم الملف أكبر من 3 ميجابايت، اختر مقطعاً أقصر.');
        return;
      }
      try {
        await fileDb.put(REMIND_FILE_ID, file);
        store.set(REMIND_FILE_NAME_KEY, file.name);
        remindTone = 'custom';
        store.set(REMIND_TONE_KEY, 'custom');
        syncRemindControls();
        setRemindBlob(file);
      } catch (e) {
        renderRemindStatus('تعذّر حفظ الملف داخل المتصفح.');
      }
    }

    async function removeRemindFile() {
      try { await fileDb.remove(REMIND_FILE_ID); } catch (e) { /* لا شيء لحذفه */ }
      store.remove(REMIND_FILE_NAME_KEY);
      setRemindBlob(null);
      renderRemindStatus();
    }

    function chooseRemindFile() {
      $('remindFileInput').click();
    }

    function updateHourlyToneVisibility() {
      const row = $('hourlyToneRow');
      if (row) row.classList.toggle('hidden', !remindHourlyEnabled);
    }

    function syncRemindControls() {
      const beforeToggle = $('remindBeforeToggle');
      const afterToggle = $('remindAfterToggle');
      const hourlyToggle = $('hourlyRemindToggle');
      const toneSelect = $('remindToneSelect');
      const volumeInput = $('remindVolume');
      if (beforeToggle) beforeToggle.checked = remindBeforeEnabled;
      if (afterToggle) afterToggle.checked = remindAfterEnabled;
      if (hourlyToggle) hourlyToggle.checked = remindHourlyEnabled;
      if (toneSelect) toneSelect.value = remindTone;
      const hourlyToneSelect = $('hourlyToneSelect');
      if (hourlyToneSelect) hourlyToneSelect.value = hourlyTone;
      updateHourlyToneVisibility();
      if (volumeInput) {
        volumeInput.value = String(remindVolume);
        $('remindVolumeLabel').textContent = `${remindVolume}%`;
      }
      renderRemindStatus();
    }

    function setupReminders() {
      remindBeforeEnabled = store.get(REMIND_ENABLED_BEFORE_KEY, '1') === '1'; // مفعّل افتراضياً
      remindAfterEnabled = store.get(REMIND_ENABLED_AFTER_KEY, '1') === '1';
      remindHourlyEnabled = store.get(REMIND_HOURLY_KEY, '0') === '1'; // متوقف افتراضياً
      const savedTone = store.get(REMIND_TONE_KEY, 'salawat');
      remindTone = ['salawat', 'chime1', 'chime2', 'chime3', 'adhan-short', 'hourly-ding', 'custom'].includes(savedTone) ? savedTone : 'salawat';
      const savedHourlyTone = store.get(REMIND_HOURLY_TONE_KEY, 'salawat');
      hourlyTone = REMIND_HOURLY_TONES.includes(savedHourlyTone) ? savedHourlyTone : 'salawat';
      const savedVolume = Number(store.get(REMIND_VOLUME_KEY, '70'));
      remindVolume = Number.isFinite(savedVolume) ? Math.min(100, Math.max(0, savedVolume)) : 70;

      syncRemindControls();

      const beforeToggle = $('remindBeforeToggle');
      const afterToggle = $('remindAfterToggle');
      const toneSelect = $('remindToneSelect');
      const volumeInput = $('remindVolume');

      if (beforeToggle) {
        beforeToggle.addEventListener('change', () => {
          remindBeforeEnabled = beforeToggle.checked;
          store.set(REMIND_ENABLED_BEFORE_KEY, remindBeforeEnabled ? '1' : '0');
          renderRemindStatus();
        });
      }
      if (afterToggle) {
        afterToggle.addEventListener('change', () => {
          remindAfterEnabled = afterToggle.checked;
          store.set(REMIND_ENABLED_AFTER_KEY, remindAfterEnabled ? '1' : '0');
          renderRemindStatus();
        });
      }
      const hourlyToggle = $('hourlyRemindToggle');
      if (hourlyToggle) {
        hourlyToggle.addEventListener('change', () => {
          remindHourlyEnabled = hourlyToggle.checked;
          store.set(REMIND_HOURLY_KEY, remindHourlyEnabled ? '1' : '0');
          updateHourlyToneVisibility();
          renderRemindStatus();
        });
      }
      if (toneSelect) {
        toneSelect.addEventListener('change', () => {
          remindTone = toneSelect.value;
          store.set(REMIND_TONE_KEY, remindTone);
          renderRemindStatus();
        });
      }
      const hourlyToneSelect = $('hourlyToneSelect');
      if (hourlyToneSelect) {
        hourlyToneSelect.addEventListener('change', () => {
          hourlyTone = hourlyToneSelect.value;
          store.set(REMIND_HOURLY_TONE_KEY, hourlyTone);
          renderRemindStatus();
        });
      }
      if (volumeInput) {
        volumeInput.addEventListener('input', () => {
          remindVolume = Number(volumeInput.value);
          $('remindVolumeLabel').textContent = `${remindVolume}%`;
          store.set(REMIND_VOLUME_KEY, String(remindVolume));
        });
      }
      $('remindFileInput').addEventListener('change', (e) => {
        handleRemindFile(e.target.files[0]);
        e.target.value = '';
      });

      fileDb.get(REMIND_FILE_ID)
        .then((blob) => { if (blob) setRemindBlob(blob); })
        .catch(() => { /* IndexedDB غير متاح */ });
    }

    // يُستدعى كل ثانية بعد checkAdhan: يحرّق التنبيه مرة واحدة لكل صلاة لكل حدّ زمني
    function fireReminderIfDue(kind, marker, due, text, iconName) {
      if (!due) return;
      const storeKey = kind === 'before' ? REMIND_LAST_BEFORE_KEY : REMIND_LAST_AFTER_KEY;
      if (store.get(storeKey) === marker) return;
      store.set(storeKey, marker);
      showNoticeToast(text, iconName, 45000);
      playReminderSound().then((played) => {
        adhanAutoplayBlocked = !played;
        if (!played) renderRemindStatus('وقت التنبيه حان لكن الصوت محجوب، اضغط «تجربة» لتفعيل الصوت.');
      });
      renderRemindStatus();
    }

    // تنبيه كل ساعة: يشغّل النغمة المختارة (كالصلاة على النبي ﷺ) عند تمام الساعة
    function checkHourlyReminder(nowTs) {
      if (!remindHourlyEnabled) return;
      const now = new Date(nowTs);
      if (now.getMinutes() !== 0 || now.getSeconds() > 50) return;
      const marker = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}T${pad2(now.getHours())}`;
      if (store.get(REMIND_HOURLY_LAST_KEY) === marker) return;
      store.set(REMIND_HOURLY_LAST_KEY, marker);
      const when = new Date(nowTs).toLocaleTimeString(I18N.lang() === 'ar' ? 'ar' : I18N.locale(), { hour: 'numeric', minute: '2-digit' });
      const msg = hourlyTone === 'salawat'
        ? `مرّت الساعة (${when}) — اللهم صلِّ وسلِّم على نبينا محمد ﷺ`
        : `مرّت الساعة — الآن ${when}`;
      showNoticeToast(msg, 'fa-clock', 12000);
      playHourlySound().then((played) => {
        if (!played) {
          const fallback = playHourlyDing();
          if (!fallback) renderRemindStatus('نبرة الساعة محجوبة من المتصفح — اضغط «تجربة» لتفعيل الصوت.');
        }
      });
    }

    function checkReminders(prev, next, nowTs) {
      checkAdhanNotify5min(prev, next, nowTs);
      checkHourlyReminder(nowTs);
      const salawatSuffix = remindTone === 'salawat' ? ' — اللهم صلِّ وسلِّم على نبينا محمد ﷺ' : '';
      if (remindBeforeEnabled && next && PRAYERS[next.index].key !== 'sunrise') {
        fireReminderIfDue(
          'before',
          `${activeCityKey}|${next.ts}`,
          nowTs >= next.ts - REMIND_LEAD_MS && nowTs < next.ts - REMIND_LEAD_MS + ADHAN_MAX_LATE_MS,
          `اقترب وقت صلاة ${PRAYERS[next.index].name} — بقيت ربع ساعة${salawatSuffix}`,
          'fa-hourglass-half'
        );
      }
      if (remindAfterEnabled && prev && PRAYERS[prev.index].key !== 'sunrise') {
        fireReminderIfDue(
          'after',
          `${activeCityKey}|${prev.ts}`,
          nowTs >= prev.ts + REMIND_LEAD_MS && nowTs < prev.ts + REMIND_LEAD_MS + ADHAN_MAX_LATE_MS,
          `مرّت ربع ساعة على أذان صلاة ${PRAYERS[prev.index].name}${salawatSuffix}`,
          'fa-bell'
        );
      }
    }

    // --- 16e. SETTINGS BACKUP (حفظ واستعادة التخطيط والإعدادات إلى ملف) ---
    const BACKUP_APP_ID = 'smart-newtab-settings';
    const BACKUP_MAX_BYTES = 512 * 1024;
    // المهام وعدّادات التسبيح لا تدخل في النسخة لأنها بيانات شخصية وليست إعدادات
    const BACKUP_KEYS = [
      LAYOUT_STORAGE_KEY, FONT_SCALES_KEY, DOCK_SETTINGS_KEY, 'tv_widget_visibility',
      'tv_theme_preset', 'tv_custom_color', 'tv_burn_in', 'tv_tasbih_reset_mode',
      'tv_active_city', 'tv_custom_city', 'tv_tasks_expanded', 'tv_tasks_height',
      'tv_tasks_data', 'tv_scratchpad', 'tv_daily_tasbih', 'tv_big_tasbih', 'tv_ui_scale',
      CLOCK_STYLE_KEY, CLOCK_NUMERALS_KEY, DATE_FOCUS_KEY, CLOCK_24H_KEY, CLOCK_LITE_MARKS_KEY,
      ADHAN_ENABLED_KEY, ADHAN_VOLUME_KEY, ADHAN_SOURCE_KEY,
      REMIND_ENABLED_BEFORE_KEY, REMIND_ENABLED_AFTER_KEY, REMIND_TONE_KEY, REMIND_VOLUME_KEY,
      REMIND_HOURLY_KEY, REMIND_HOURLY_TONE_KEY, TASBIH_TARGET_KEY, TASBIH_ALERT_KEY, KAHF_KEY, KAHF_RECITER_KEY, 'tv_shortcut_hints',
      'tv_open_links_mode', 'tv_dock_hidden_v1', 'tv_lang', 'tv_focus_v2', 'tv_prayer_adv'
    ];

    function setBackupStatus(text) {
      $('backupStatus').textContent = text;
    }

    function exportSettings() {
      const data = {};
      BACKUP_KEYS.forEach((key) => {
        const value = store.get(key);
        if (value !== null) data[key] = value;
      });
      const payload = { app: BACKUP_APP_ID, version: 1, exportedAt: new Date().toISOString(), data };
      const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));

      const link = document.createElement('a');
      link.href = url;
      link.download = `smart-newtab-${localDateKey()}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setBackupStatus('تم حفظ ملف التخطيط والإعدادات في مجلد التنزيلات.');
    }

    function importSettings() {
      $('backupFileInput').click();
    }

    async function restoreSettingsFile(file) {
      if (!file) return;
      try {
        if (file.size > BACKUP_MAX_BYTES) throw new Error('size');
        const payload = JSON.parse(await file.text());
        if (!payload || payload.app !== BACKUP_APP_ID || !payload.data || typeof payload.data !== 'object') {
          throw new Error('format');
        }
        // المفاتيح المعروفة فقط، وتتحقق دوال التحميل من صحة كل قيمة عند إعادة التشغيل
        BACKUP_KEYS.forEach((key) => {
          const value = payload.data[key];
          if (typeof value === 'string' && value.length < 100000) store.set(key, value);
          else store.remove(key);
        });
        setBackupStatus('تمت الاستعادة بنجاح، جارٍ إعادة تحميل الصفحة...');
        setTimeout(() => location.reload(), 700);
      } catch (e) {
        setBackupStatus('الملف غير صالح، اختر ملفاً تم حفظه من هذه اللوحة.');
      }
    }

    function setupBackup() {
      $('backupFileInput').addEventListener('change', (e) => {
        restoreSettingsFile(e.target.files[0]);
        e.target.value = '';
      });
    }

    // --- 17. MAIN LOOP & INITIALIZER ---
    let renderedDateKey = '';
    let mainTickTimer = null;

    // ينفّذ كل ثانية عندما يكون التبويب مرئياً، وكل 5 ثوانٍ في الخلفية لفحص الأذان والتنبيهات فقط
    function tick() {
      if (mainTickTimer) {
        clearTimeout(mainTickTimer);
        mainTickTimer = null;
      }
      try {
        const now = new Date();
        const hidden = document.hidden;
        if (!hidden) {
          renderClock(now);
        }
        renderPrayers(now);

        const dateKey = localDateKey(now);
        if (dateKey !== renderedDateKey) {
          renderedDateKey = dateKey;
          renderDates(now);
          syncTasbihCounters();
        }

        if (now.getHours() !== lastDhikrHour) {
          lastDhikrHour = now.getHours();
          setQuickDhikr(lastDhikrHour);
        }
      } finally {
        const delay = document.hidden ? 5000 : (1000 - (Date.now() % 1000) + 5);
        mainTickTimer = setTimeout(tick, delay);
      }
    }

    document.addEventListener('visibilitychange', () => {
      document.body.classList.toggle('tab-hidden', document.hidden);
      if (!document.hidden) {
        tick();
      }
    });

    // كل الأزرار تعتمد على data-action بدل onclick المضمّن، وتُربط بمستمع واحد
    const ACTIONS = {
      togglePopover, closeAllPopovers, displayRandomAyah,
      nextQuickDhikr, incrementDhikrCounter, incrementTasbih, resetTasbih, setTasbihZikr,
      setThemePreset, addNewTask, toggleTask, deleteTask, toggleTasksExpand,
      startLayoutEditing: () => setLayoutEditing(true),
      finishLayoutEditing: () => setLayoutEditing(false),
      resetCustomLayout, switchSettingsTab, applyLayoutPreset, swapDocks,
      searchCityOnline, nextClockStyle, exportSettings, importSettings,
      chooseAdhanFile, testAdhan, removeAdhanFile,
      toggleAyahAudio, chooseRemindFile, testRemind, removeRemindFile,
      showAllDockItems, dismissPrayerNotice,
      resetAllSettings, uiScaleUp, uiScaleDown, togglePomodoro, pomodoroNext, pomodoroReset, openFocus, closeFocus, focusRingClick, resetTasbihWird, resetPrayerAdvanced, focusFullscreen,
      focusSetMode, focusAdjust, clearScratchpad,
      toggleAdhanNotify, setRamadanOffset, kahfToggle, kahfPlayReciter,
      toggleScreensaverMode, startScreensaverNow, openSystemScreensaverSettings, shareCardImage, downloadSharedCard, copySharedCard, triggerNativeShareCard, detectUserLocationGps, openSmartStoreModal, showSmartStoreTopBar, dismissSmartStoreTopBar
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
        const hl = (window.I18N && window.I18N.apiLang) ? window.I18N.apiLang() : 'ar';
        const url = `https://www.google.com/search?q=${encodeURIComponent(query)}&hl=${hl}`;
        if (openLinksMode === 'same') location.href = url;
        else window.open(url, '_blank', 'noopener');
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
    const FOCUS_DEFAULTS = { focus: 25, short: 5, long: 15, rounds: 4, autoStart: false, sound: true, titleTime: true, dimRest: true };
    const FOCUS_LIMITS = { focus: [1, 180], short: [1, 60], long: [1, 90], rounds: [1, 12] };
    const FOCUS_LABELS = { focus: 'تركيز', short: 'استراحة قصيرة', long: 'استراحة طويلة' };
    const RING_LEN = 2 * Math.PI * 44;
    let focusCfg = Object.assign({}, FOCUS_DEFAULTS);
    let focusRun = null;
    let focusTimerId = null;
    let focusBaseTitle = document.title;

    const tr = (text) => (window.I18N ? window.I18N.t(text) : text);

    function newFocusRun(mode = 'focus', round = 1) {
      const ms = focusCfg[mode] * 60000;
      const prev = focusRun || {};
      const day = localDateKey();
      const sameDay = prev.day === day;
      return {
        mode, round, status: 'idle', endTs: 0, remainingMs: ms, totalMs: ms,
        day, doneToday: sameDay ? (prev.doneToday || 0) : 0, doneMinutes: sameDay ? (prev.doneMinutes || 0) : 0
      };
    }

    function clampFocusValue(key, value) {
      const [lo, hi] = FOCUS_LIMITS[key];
      const n = Math.round(Number(value));
      return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : FOCUS_DEFAULTS[key];
    }

    function saveFocus() {
      store.setJSON(FOCUS_KEY, { cfg: focusCfg, run: focusRun });
    }

    function loadFocus() {
      const saved = store.getJSON(FOCUS_KEY, null);
      if (saved && saved.cfg) {
        ['focus', 'short', 'long', 'rounds'].forEach((k) => { focusCfg[k] = clampFocusValue(k, saved.cfg[k]); });
        ['autoStart', 'sound', 'titleTime', 'dimRest'].forEach((k) => {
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
        const cls = i < focusRun.round || (i === focusRun.round && focusRun.mode !== 'focus' && focusRun.mode !== 'long' && false)
          ? 'done' : (i === focusRun.round && focusRun.mode === 'focus' ? 'now' : (i < focusRun.round ? 'done' : ''));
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
        const fb = $('focusToggleBtn'); if (fb) fb.title = tr(running ? 'إيقاف مؤقت' : (focusRun.status === 'paused' ? 'استئناف' : 'ابدأ'));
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
      if (focusRun && focusRun.status === 'running') {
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
      ensureAudioCtx();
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
      let nextMode = 'focus';
      let nextRound = focusRun.round;
      if (finished === 'focus') {
        if (!skipped) {
          focusRun.doneToday += 1;
          focusRun.doneMinutes += Math.round(focusRun.totalMs / 60000);
        }
        nextMode = focusRun.round >= focusCfg.rounds ? 'long' : 'short';
      } else if (finished === 'short') {
        nextRound = Math.min(focusCfg.rounds, focusRun.round + 1);
      } else {
        nextRound = 1;
      }
      const stats = { doneToday: focusRun.doneToday, doneMinutes: focusRun.doneMinutes };
      focusRun = newFocusRun(nextMode, nextRound);
      Object.assign(focusRun, stats);

      if (!skipped) {
        showNoticeToast(
          finished === 'focus' ? 'انتهت جلسة التركيز — استرح الآن.' : 'انتهت الاستراحة — هيا نعود لجلسة تركيز جديدة!',
          finished === 'focus' ? 'fa-hourglass-start' : 'fa-brain', 60000
        );
        if (focusCfg.sound) playReminderSound().then((played) => { adhanAutoplayBlocked = !played; });
      }
      if (focusCfg.autoStart && !skipped) startFocus(); else { saveFocus(); setFocusDim(false); ensureFocusTimer(); }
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
      window.addEventListener('storage', (e) => {
        if (e.key !== FOCUS_KEY) return;
        loadFocus();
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
      document.addEventListener('visibilitychange', () => { if (!document.hidden) focusTick(); });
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

    function resetAllSettings() {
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
      try {
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && (key.startsWith('tv_') || key.startsWith('remind-audio') || key === 'adhan-audio')) keys.push(key);
        }
        keys.forEach((key) => store.remove(key));
      } catch (e) { /* التخزين غير متاح */ }
      showNoticeToast('أُرجعت كل الإعدادات الافتراضية، جارٍ إعادة تحميل الصفحة...', 'fa-rotate-left', 8000);
      setTimeout(() => location.reload(), 900);
    }

    // --- 23. إشعارات المتصفح قبل الصلاة بـ 5 دقائق ---
    const ADHAN_NOTIFY_KEY = 'tv_adhan_notify';
    const NOTIFY_5MIN_KEY = 'tv_notify_before_5m_last';
    let adhanNotifyEnabled = false;

    function hasExtNotifications() {
      return typeof chrome !== 'undefined' && Boolean(chrome.notifications && chrome.notifications.create);
    }

    function canUseNotifications() {
      return 'Notification' in window || hasExtNotifications();
    }

    function showDesktopNotification(title, body) {
      if (!adhanNotifyEnabled || !canUseNotifications()) return;
      if ('Notification' in window && Notification.permission === 'granted') {
        try {
          new Notification(tr(title), { body: tr(body), icon: 'icons/icon-128.png', dir: I18N.dir(), lang: I18N.lang(), tag: 'smart-newtab-prayer' });
          return;
        } catch (e) { /* الانتقال إلى إشعارات الإضافة */ }
      }
      if (hasExtNotifications()) {
        try {
          chrome.notifications.create(`smart-newtab-${Date.now()}`, {
            type: 'basic',
            iconUrl: chrome.runtime.getURL('icons/icon-128.png'),
            title: tr(title),
            message: tr(body)
          });
        } catch (e) {}
      }
    }

    function syncAdhanNotifyButton() {
      const btnText = $('adhanNotifyBtnText');
      const status = $('adhanNotifyStatus');
      let btnLabel = 'تفعيل';
      let statusText = 'الإشعارات موقوفة.';
      if (!canUseNotifications()) {
        btnLabel = 'غير مدعوم';
        statusText = 'المتصفح لا يدعم إشعارات النظام (استخدم تنبيه ربع الساعة بالبدل).';
      } else if (Notification.permission === 'denied') {
        btnLabel = 'محجوب';
        statusText = 'الحُجب من إعدادات الموقع في المتصفح — فعّله من أيقونة القفل في شريط العنوان.';
      } else if (Notification.permission === 'granted') {
        if (adhanNotifyEnabled) { btnLabel = 'مفعّل ✓'; statusText = 'سنُنبّهك قبل كل صلاة بـ 5 دقائق (الشروق مسنثنى).'; }
      }
      if (btnText) btnText.textContent = btnLabel;
      if (status) status.textContent = statusText;
    }

    async function toggleAdhanNotify() {
      if (!canUseNotifications()) { syncAdhanNotifyButton(); return; }
      if (Notification.permission === 'default') {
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
    function checkAdhanNotify5min(prev, next, nowTs) {
      if (!adhanNotifyEnabled || !next || PRAYERS[next.index].key === 'sunrise') return;
      const marker = `${activeCityKey}|n5|${next.ts}`;
      const due = nowTs >= next.ts - 5 * 60 * 1000 && nowTs < next.ts - 5 * 60 * 1000 + ADHAN_MAX_LATE_MS;
      if (!due || store.get(NOTIFY_5MIN_KEY) === marker) return;
      store.set(NOTIFY_5MIN_KEY, marker);
      const when = new Date(next.ts).toLocaleTimeString(I18N.lang() === 'ar' ? 'ar-SA' : I18N.locale(), { hour: '2-digit', minute: '2-digit' });
      showDesktopNotification(`بقيت 5 دقائق لصلاة ${PRAYERS[next.index].name}`, `الأذان عند ${when} — استعد للصلاة.`);
    }

    // --- 24. اختصارات لوحة المفاتيح وتلميحاتها ---
    const SHORTCUT_HINTS_KEY = 'tv_shortcut_hints';

    function renderAiDockShortcutBadges() {
      const links = Array.from(document.querySelectorAll('#widgetAiToolsDock a'));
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
          a.title = `${toolName} (اختصار: ${visibleIdx})`;
        }
      });
    }

    function applyShortcutHintsPref(enabled) {
      document.body.classList.toggle('hide-shortcut-hints', !enabled);
      const toggle = $('shortcutHintsToggle');
      if (toggle && toggle.checked !== enabled) toggle.checked = enabled;
    }

    function setupShortcutHints() {
      const enabled = store.get(SHORTCUT_HINTS_KEY, '1') === '1';
      applyShortcutHintsPref(enabled);
      renderAiDockShortcutBadges();

      const toggle = $('shortcutHintsToggle');
      if (toggle) {
        toggle.checked = enabled;
        toggle.addEventListener('change', () => {
          store.set(SHORTCUT_HINTS_KEY, toggle.checked ? '1' : '0');
          applyShortcutHintsPref(toggle.checked);
        });
      }

      const aiDock = $('widgetAiToolsDock');
      if (aiDock && 'MutationObserver' in window) {
        new MutationObserver(() => renderAiDockShortcutBadges()).observe(aiDock, {
          attributes: true, attributeFilter: ['class'], subtree: true
        });
      }
    }

    function setupKeyboardShortcuts() {
      document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const target = e.target;
        if (target && (target.matches && target.matches('input, textarea, select') || (target.isContentEditable))) return;

        const code = e.code || '';
        const key = e.key || '';

        if (key === ' ' || key === 'Spacebar' || code === 'Space') {
          e.preventDefault();
          incrementDhikrCounter();
        } else if (key === '/' || code === 'Slash') {
          const searchInput = $('googleSearchInput');
          if (searchInput) {
            e.preventDefault();
            searchInput.focus();
          }
        } else if (key === '?' || key === '؟') {
          e.preventDefault();
          togglePopover('shortcutsPopover');
        } else if (key === 't' || key === 'T' || code === 'KeyT') {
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
        } else if (key === 'd' || key === 'D' || code === 'KeyD') {
          nextQuickDhikr();
        } else if (key === 'f' || key === 'F' || code === 'KeyF') {
          const fs = $('fullscreenBtn');
          if (fs) fs.click();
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
        const COMFY = 30;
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
        try { renderDates(new Date()); } catch (e) { /* تُحدَّث عند النبضة التالية */ }
        lastFocusDotsKey = '';
        const ml = $('pomodoroModeLabel'); if (ml) ml.dataset.mode = '';
        renderPomodoro();
        // v1.6.4: ترجمة الآية المعروضة بحسب اللغة الجديدة (أو استرجاع العربية)
        try { applyAyahTranslation(currentAyahItem); } catch (e) { /* لا آية معروضة بعد */ }
      });
    }

    function init() {
      runStep(buildCustomizationControls);
      runStep(setupEventListeners);
      runStep(setupFooterHeightSync);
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
      runStep(setupPrayerSchedule);
      runStep(setupPomodoro);
      runStep(setupSocialDockFit);
      runStep(setupLanguage);
      runStep(setupDockItemsManager);
      runStep(setupOpenLinksMode);
      runStep(setupBackup);
      runStep(() => {
        const savedCustomCity = store.getJSON('tv_custom_city', null);
        if (isValidCustomCity(savedCustomCity)) citiesDatabase.user_custom = savedCustomCity;
      });
      runStep(loadTasks);
      runStep(loadTasksLayout);
      runStep(setupTasbihSettings);
      runStep(loadWidgetVisibility);
      runStep(setupLayoutCustomization);
      runStep(() => { setupBurnInToggle(); applyBurnInShift(); });
      runStep(setupScreensaver);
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
      runStep(() => store.syncAllToBackground());
      runStep(tick);
      setInterval(() => { if (!document.hidden && !ayahPlaying) displayRandomAyah(); }, 300000);
      setInterval(fetchWeather, 3600000);
      window.addEventListener('online', fetchWeather);
      setInterval(applyBurnInShift, 25000);
    }

    init();
