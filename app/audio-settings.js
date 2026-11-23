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
      remove(id) { return this.run('readwrite', (s) => s.delete(id)); },
      clear() { return this.run('readwrite', (s) => s.clear()); }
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
    // النسخة الكاملة تشمل المهام والملاحظات والعدادات؛ التصدير يتم بطلب المستخدم فقط.
    const BACKUP_KEYS = [
      LAYOUT_STORAGE_KEY, FONT_SCALES_KEY, DOCK_SETTINGS_KEY, 'tv_widget_visibility',
      'tv_theme_preset', 'tv_custom_color', 'tv_tasbih_reset_mode',
      'tv_active_city', 'tv_custom_city', 'tv_tasks_expanded', 'tv_tasks_height',
      'tv_tasks_data', 'tv_tasks_last_reset', 'tv_tasks_pinned', 'tv_scratchpad', 'tv_daily_tasbih', 'tv_big_tasbih', 'tv_ui_scale',
      CLOCK_STYLE_KEY, CLOCK_NUMERALS_KEY, DATE_FOCUS_KEY, CLOCK_24H_KEY, CLOCK_LITE_MARKS_KEY,
      ADHAN_ENABLED_KEY, ADHAN_VOLUME_KEY, ADHAN_SOURCE_KEY,
      REMIND_ENABLED_BEFORE_KEY, REMIND_ENABLED_AFTER_KEY, REMIND_TONE_KEY, REMIND_VOLUME_KEY,
      REMIND_HOURLY_KEY, REMIND_HOURLY_TONE_KEY, TASBIH_TARGET_KEY, TASBIH_ALERT_KEY, KAHF_KEY, KAHF_RECITER_KEY, 'tv_shortcut_hints',
      'tv_view_mode', 'tv_shortcuts_enabled', 'tv_open_links_mode', 'tv_dock_hidden_v1', 'tv_dock_order_v1', 'tv_dock_usage_v1', 'tv_dock_smart_sort', 'tv_lang', 'tv_focus_v2', 'tv_prayer_adv'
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
      const payload = { app: BACKUP_APP_ID, version: 2, schemaVersion: 2, exportedAt: new Date().toISOString(), data };
      const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));

      const link = document.createElement('a');
      link.href = url;
      link.download = `smart-newtab-${localDateKey()}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setBackupStatus('تم حفظ النسخة الاحتياطية الكاملة، بما فيها المهام والملاحظات والعدادات.');
    }

    function importSettings() {
      $('backupFileInput').click();
    }

    async function restoreSettingsFile(file) {
      if (!file) return;
      try {
        if (!Number.isFinite(file.size) || file.size <= 0 || file.size > BACKUP_MAX_BYTES) throw new Error('size');
        const payload = JSON.parse(await file.text());
        const updates = globalThis.NewTabBackup.validatePayload(payload, BACKUP_APP_ID, BACKUP_KEYS);

        // setMany confirms chrome.storage.local write before changing the live cache.
        await store.setMany(updates);
        setBackupStatus(`تم استيراد ${Object.keys(updates).length} عنصراً دون حذف الإعدادات غير الموجودة في الملف. جارٍ إعادة التحميل...`);
        setTimeout(() => location.reload(), 700);
      } catch (e) {
        console.error('[New Tab Smart] Backup restore rejected:', e);
        setBackupStatus('تعذرت الاستعادة: الملف غير صالح أو تعذر حفظه. لم يتم حذف البيانات الحالية.');
      }
    }

    function setupBackup() {
      $('backupFileInput').addEventListener('change', (e) => {
        restoreSettingsFile(e.target.files[0]);
        e.target.value = '';
      });
    }

