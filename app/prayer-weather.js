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
    const PRAYER_METHODS = globalThis.NEW_TAB_SHARED_DATA.prayerMethods;

    const PRAYER_METHOD_LABELS = {
      auto: 'تلقائي حسب المدينة', ummalqura: 'أم القرى (مكة المكرمة)', mwl: 'رابطة العالم الإسلامي',
      egypt: 'الهيئة المصرية العامة للمساحة', karachi: 'جامعة العلوم الإسلامية – كراتشي', isna: 'أمريكا الشمالية (ISNA)',
      kuwait: 'الكويت', qatar: 'قطر', uae: 'الإمارات', turkey: 'رئاسة الشؤون الدينية (تركيا)',
      singapore: 'سنغافورة وماليزيا', tehran: 'طريقة جامعة طهران', custom: 'مخصص (زوايا يدوية)'
    };

    // ===== إعدادات الصلاة المتقدمة =====
    const PRAYER_ADV_KEY = 'tv_prayer_adv';
    const PRAYER_ADV_DEFAULTS = globalThis.NEW_TAB_PRAYER_ENGINE.defaultAdvancedSettings;
    let prayerAdv = null;
    let prayerAdvSig = '';

    function sanitizePrayerAdv(raw) {
      return globalThis.NEW_TAB_PRAYER_ENGINE.sanitizePrayerAdv(raw, PRAYER_METHODS);
    }

    function loadPrayerAdv() {
      prayerAdv = sanitizePrayerAdv(store.getJSON(PRAYER_ADV_KEY, null));
      prayerAdvSig = JSON.stringify(prayerAdv);
    }

    function prayerMethodParams(city) {
      return globalThis.NEW_TAB_PRAYER_ENGINE.prayerMethodParams(
        city, prayerAdv || PRAYER_ADV_DEFAULTS, PRAYER_METHODS
      );
    }

    const DEG = Math.PI / 180;
    const timeFormatters = {};

    // واجهة محلية رقيقة فوق محرك الصلاة المشترك بين الواجهة والخلفية.
    function computePrayerTimes(year, month, day, city) {
      return globalThis.NEW_TAB_PRAYER_ENGINE.computePrayerTimes(
        year, month, day, city, prayerAdv || PRAYER_ADV_DEFAULTS, PRAYER_METHODS
      );
    }

    function zonedDate(timeZone, timestamp) {
      return globalThis.NEW_TAB_PRAYER_ENGINE.zonedDate(timeZone, timestamp);
    }

    function formatTimeOfDay(h, m) {
      if (I18N.lang() !== 'ar') return `${h % 12 || 12}:${pad2(m)} ${h >= 12 ? 'PM' : 'AM'}`;
      return `\u2067${h % 12 || 12}:${pad2(m)} ${h >= 12 ? 'م' : 'ص'}\u2069`;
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

    function displayPrayerName(prayer, weekday) {
      return tr(globalThis.NEW_TAB_PRAYER_ENGINE.prayerName(prayer, weekday, I18N.lang()));
    }

    function entryPrayerName(entry) {
      return displayPrayerName(PRAYERS[entry.index], entry.weekday);
    }

    // أمس واليوم وغداً حسب تاريخ المدينة المختارة
    function buildPrayerTimeline(city, year, month, day) {
      const timeline = [];
      for (let offset = -1; offset <= 1; offset++) {
        const times = computePrayerTimes(year, month, day + offset, city);
        const weekday = new Date(Date.UTC(year, month - 1, day + offset)).getUTCDay();
        PRAYERS.forEach((p, index) => timeline.push({ index, weekday, ts: times[p.key] }));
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
        const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
        setSafeHtml(preview, PRAYERS.map((p) => `
          <div class="flex items-center justify-between">
            <span class="opacity-80">${displayPrayerName(p, weekday)}</span>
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
      const upcoming = prayerTimeline[nextPos];
      const next = PRAYERS[upcoming.index].key === 'sunrise' ? prayerTimeline[nextPos + 1] : upcoming;
      if (!next) return;
      const prev = prayerTimeline[nextPos - 1];
      checkAdhan(prev, nowTs);
      checkReminders(prev, next, nowTs);
      if (document.hidden) return;

      $('nextPrayerName').textContent = entryPrayerName(next);
      $('nextPrayerTime').textContent = formatClockTime(next.ts, city.tz);
      $('nextPrayerCountdown').textContent = formatDuration(next.ts - nowTs);

      $('prevPrayerName').textContent = entryPrayerName(prev);
      $('prevPrayerTime').textContent = formatClockTime(prev.ts, city.tz);
      $('prevPrayerElapsed').textContent = formatDuration(nowTs - prev.ts);

      // الشريط السفلي يُعاد رسمه فقط عند تغيّر المدينة أو اليوم أو الصلاة القادمة
      const signature = `${timelineKey}|${next.index}|${I18N.lang()}`;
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
          <span class="pt-name font-tajawal">${entryPrayerName(entry)}</span>
          <div class="pt-icon"><i class="fa-solid ${prayer.icon}"></i></div>
          <span class="pt-time" dir="ltr">${formatClockTime(entry.ts, timeZone)}</span>
          ${isNext ? '<span class="pt-badge">القادمة</span>' : ''}
        `);
        container.appendChild(card);
      });
    }


    // --- 11b. PRAYER SCHEDULE MODAL (30 Days / Past-Future / Monthly) ---
    let prayerScheduleMode = 'next30'; // 'next30' | 'past15_next15' | 'month'
    const scheduleDayMs = 86400000;
    const scheduleSelections = new Map();

    function scheduleToday(city) {
      const {year, month, day} = zonedDate(city.tz, Date.now());
      return Date.UTC(year, month - 1, day, 12);
    }

    // Use UTC noon for civil dates. The selected city's zone is applied only to prayer times.
    function scheduleHijriDate(timestamp) {
      const parts = {};
      for (const {type, value} of scheduleHijriFormatter.formatToParts(timestamp + hijriShiftMs())) {
        if (type === 'year' || type === 'month') parts[type] = Number(value);
      }
      return parts;
    }

    function scheduleMonthStart(calendar, year, month, today) {
      if (calendar === 'gregorian') return Date.UTC(year, month - 1, 1, 12);
      // The picker offers the previous, current and following year. Find the first
      // day of the requested month, including month 13 (next year's Muharram).
      const target = year * 12 + month - 1;
      let low = -3 * 366;
      let high = 3 * 366;
      while (low < high) {
        const middle = Math.floor((low + high) / 2);
        const parts = scheduleHijriDate(today + middle * scheduleDayMs);
        if (parts.year * 12 + parts.month - 1 < target) low = middle + 1;
        else high = middle;
      }
      return today + low * scheduleDayMs;
    }

    function populateSchedulePicker() {
      const calendar = $('scheduleCalendar').value;
      const hijri = calendar === 'hijri';
      const today = scheduleToday(citiesDatabase[activeCityKey]);
      const date = new Date(today);
      const current = hijri ? scheduleHijriDate(today) : {year: date.getUTCFullYear(), month: date.getUTCMonth() + 1};
      const selection = scheduleSelections.get(calendar) || current;
      const months = new Intl.DateTimeFormat(hijri ? I18N.hijriLocale() : I18N.locale(), {
        month: 'long', timeZone: 'UTC', calendar: hijri ? scheduleHijriFormatter.resolvedOptions().calendar : 'gregory'
      });
      $('scheduleMonthSelect').replaceChildren(...Array.from({length:12}, (_, index) => {
        const ts = scheduleMonthStart(calendar, current.year, index + 1, today);
        const name = months.format(ts + (hijri ? hijriShiftMs() : 0));
        return new Option(name, index + 1);
      }));
      $('scheduleMonthSelect').value = selection.month;
      $('scheduleYearSelect').replaceChildren(...[-1, 0, 1].map(delta => {
        const year = current.year + delta;
        return new Option(String(year), year);
      }));
      $('scheduleYearSelect').value = Math.abs(current.year - selection.year) <= 1 ? selection.year : current.year;
    }

    function scheduleTitle() {
      if (prayerScheduleMode === 'month') {
        const month = $('scheduleMonthSelect').selectedOptions[0].textContent;
        return tr('جدول شهر ' + month + ' ' + $('scheduleYearSelect').value);
      }
      return tr(prayerScheduleMode === 'past15_next15' ? 'جدول 15 يوماً ماضية و15 قادمة' : 'جدول مواقيت الصلاة لـ 30 يوماً');
    }

    function buildScheduleRows(city) {
      const today = scheduleToday(city);
      let start = today;
      let end = start + 30 * scheduleDayMs;
      if (prayerScheduleMode === 'past15_next15') {
        start = today - 15 * scheduleDayMs;
        end = today + 16 * scheduleDayMs;
      } else if (prayerScheduleMode === 'month') {
        const calendar = $('scheduleCalendar').value;
        const year = Number($('scheduleYearSelect').value);
        const month = Number($('scheduleMonthSelect').value);
        start = scheduleMonthStart(calendar, year, month, today);
        end = scheduleMonthStart(calendar, year, month + 1, today);
      }
      const hijri = scheduleHijriFormatter && new Intl.DateTimeFormat(I18N.hijriLocale(), {
        timeZone: 'UTC', calendar: scheduleHijriFormatter.resolvedOptions().calendar,
        day: 'numeric', month: 'short', year: 'numeric'
      });
      const rows = [];
      for (let ts = start; ts < end; ts += scheduleDayMs) {
        const date = new Date(ts);
        const year = date.getUTCFullYear(), month = date.getUTCMonth() + 1, day = date.getUTCDate();
        const times = computePrayerTimes(year, month, day, city);
        const row = {
          isToday: ts === today,
          dayOfWeek: tr(ARABIC_DAYS[date.getUTCDay()]),
          greg: year + '/' + pad2(month) + '/' + pad2(day),
          hijri: hijri ? hijri.format(ts + hijriShiftMs()) : '--'
        };
        for (const {key} of PRAYERS) row[key] = formatClockTime(times[key], city.tz);
        rows.push(row);
      }
      return rows;
    }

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
          if (prayerScheduleMode === 'month') populateSchedulePicker();
          renderPrayerSchedule();
        });
      });

      const calendar = $('scheduleCalendar');
      calendar.querySelector('option[value="hijri"]').disabled = !scheduleHijriFormatter;
      calendar.onchange = () => {
        populateSchedulePicker();
        renderPrayerSchedule();
      };
      const month = $('scheduleMonthSelect');
      const year = $('scheduleYearSelect');
      month.onchange = year.onchange = () => {
        scheduleSelections.set(calendar.value, {year: Number(year.value), month: Number(month.value)});
        renderPrayerSchedule();
      };
      document.addEventListener('tv-lang-change', () => {
        if (prayerScheduleMode === 'month') populateSchedulePicker();
        if (!modal.classList.contains('hidden')) renderPrayerSchedule();
      });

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
      const rows = buildScheduleRows(city);
      $('scheduleTotalDaysNote').textContent = rows.length + ' يوماً';
      const fragment = document.createDocumentFragment();
      let todayRowElement = null;
      for (const row of rows) {
        const element = document.createElement('tr');
        element.className = row.isToday ? 'transition is-today-row bg-accent/20 border-y-2 border-accent text-accent font-bold' : 'transition hover:bg-[var(--card-subtle-bg)]';
        if (row.isToday) todayRowElement = element;
        const cell = (text, style, ltr = false) => {
          const td = document.createElement('td');
          td.className = 'py-2 px-3 whitespace-nowrap ' + style;
          td.textContent = text;
          if (ltr) td.dir = 'ltr';
          element.append(td);
        };
        cell(row.dayOfWeek + (row.isToday ? ' · ' + tr('اليوم') : ''), 'font-bold');
        cell(row.greg, 'font-mono opacity-80', true);
        cell(row.hijri, 'opacity-90 font-tajawal');
        for (const {key} of PRAYERS) cell(row[key], key === 'sunrise' ? 'font-mono opacity-70' : 'font-mono font-bold', true);
        fragment.append(element);
      }
      tbody.replaceChildren(fragment);
      $('scheduleTableWrapper').scrollTop = 0;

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

      $('digitalHours').textContent = pad2(h24 % 12 || 12);
      $('digitalMinutes').textContent = pad2(m);
      $('digitalSeconds').textContent = pad2(s);
      $('digitalAmPmBadge').textContent = (h24 >= 12 ? 'مساءً (م)' : 'صباحاً (ص)');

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

    const scheduleHijriFormatter = hijriNumericFormatter && new Intl.DateTimeFormat('en', {
      calendar: hijriNumericFormatter.resolvedOptions().calendar,
      timeZone: 'UTC', year: 'numeric', month: 'numeric'
    });

    function hijriParts(date) {
      const parts = {};
      hijriNumericFormatter.formatToParts(new Date(date.getTime() + hijriShiftMs())).forEach((p) => { parts[p.type] = Number(p.value); });
      return parts;
    }

    // تعديل بداية رمضان: -1 = أبكر بيوم، +1 = أبعد بيوم (يُزاح التاريخ الهجري بالعكس)
    function hijriShiftMs() {
      return prayerAdv && prayerAdv.ramadanOffset ? -prayerAdv.ramadanOffset * 86400000 : 0;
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

    const FASTING_REMINDER_KEY = 'tv_fasting_reminder';

    function getFastingReminder(now) {
      const city = citiesDatabase[activeCityKey];
      const {year, month, day} = zonedDate(city.tz, now.getTime());
      const civil = new Date(year, month - 1, day, 12);
      const weekday = civil.getDay();
      if (![0, 1, 3, 4].includes(weekday)) return '';
      const times = computePrayerTimes(year, month, day, city);
      const evening = weekday === 0 || weekday === 3;
      if (!(evening ? now.getTime() >= times.maghrib : now.getTime() < times.sunrise)) return '';
      if (evening) civil.setDate(civil.getDate() + 1);
      const h = hijriNumericFormatter && hijriParts(civil);
      if (h && (h.month === 9 || (h.month === 10 && h.day === 1) || (h.month === 12 && h.day >= 10 && h.day <= 13))) return '';
      return (evening ? 'غداً' : 'اليوم') + (civil.getDay() === 1 ? ' الاثنين' : ' الخميس') + ' — سنّة الصيام';
    }

    const ramadanPrayers = [
      'اللهم تقبّل صيامنا', 'اللهم أعنّا على ذكرك', 'اللهم اغفر لنا', 'اللهم تقبّل قيامنا', 'اللهم ارزقنا الإخلاص',
      'اللهم اشرح صدورنا', 'اللهم اهدنا للخير', 'اللهم أعنّا على شكرك', 'اللهم اشف مرضانا', 'اللهم ارحم والدينا',
      'اللهم أصلح قلوبنا', 'اللهم بارك في أرزاقنا', 'اللهم ارزقنا الصبر', 'اللهم اجبر خواطرنا', 'اللهم يسّر أمورنا',
      'اللهم اهدنا لأحسن الأخلاق', 'اللهم اجعل القرآن ربيع قلوبنا', 'اللهم استر عيوبنا', 'اللهم فرّج همومنا', 'اللهم ارزقنا حسن عبادتك',
      'اللهم اجعلنا من المحسنين', 'اللهم اكتب لنا العافية', 'اللهم اعف عنّا', 'اللهم أصلح ذات بيننا', 'اللهم ارزقنا اليقين',
      'اللهم بلّغنا ليلة القدر', 'اللهم أعتق رقابنا من النار', 'اللهم ثبّتنا على طاعتك', 'اللهم اختم لنا بالخير', 'اللهم تقبّل منّا'
    ];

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

      const h = hijriNumericFormatter && hijriParts(now);
      $('ramadanCaption').hidden = h?.month === 9;
      $('ramadanPrayer').textContent = h && h.month === 9 ? ramadanPrayers[h.day - 1] : 'اللهم بلّغنا رمضان';
      $('ramadanCountdown').textContent = ramadanStatusText(now);

      renderFastingBadge(now);
    }

    function renderFastingBadge(now) {
      const fastingBadge = $('fastingReminderBadge');
      const fastingText = $('fastingReminderText');
      if (fastingBadge && fastingText) {
        const enabled = store.get(FASTING_REMINDER_KEY, '1') === '1';
        const reminder = enabled ? getFastingReminder(now) : '';
        fastingBadge.classList.toggle('hidden', !reminder);
        fastingBadge.classList.toggle('flex', Boolean(reminder));
        fastingText.textContent = reminder;
      }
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
      const wrapEl = $('ayahTextContainer') || (verseEl ? verseEl.parentElement : null);
      if (!verseEl || !wrapEl) return;
      // Mobile rows grow with the verse. Measuring their own growing height inflates the font on every resize.
      if (document.body.classList.contains('mobile-layout')) {
        verseEl.style.removeProperty('--ayah-fit');
        return;
      }
      const availH = wrapEl.clientHeight;
      const availW = wrapEl.clientWidth;
      if (availH < 30 || availW < 100) return;

      // بحث ثنائي سريع لأكبر حجم خط يملأ البطاقة تماماً (Fit) دون قصّ أفقي أو رأسي
      const safeH = Math.max(40, availH - 4);
      let lo = 0.5;
      let hi = 2.00;
      let bestFit = lo;
      for (let step = 0; step < 12; step++) {
        const mid = (lo + hi) / 2;
        verseEl.style.setProperty('--ayah-fit', mid.toFixed(3));
        const fitsH = wrapEl.scrollHeight <= availH + 1 && verseEl.offsetHeight <= safeH;
        const fitsW = verseEl.scrollWidth <= availW + 1;
        if (fitsH && fitsW) {
          bestFit = mid;
          lo = mid;
        } else {
          hi = mid;
        }
      }
      verseEl.style.setProperty('--ayah-fit', (bestFit * 0.97).toFixed(3));
    }

    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { requestAnimationFrame(fitAyahAfterChange); }).catch(() => {});
    }
    if (typeof window !== 'undefined') {
      let ayahResizeRaf = 0;
      window.addEventListener('resize', () => {
        if (ayahResizeRaf) cancelAnimationFrame(ayahResizeRaf);
        ayahResizeRaf = requestAnimationFrame(fitAyahAfterChange);
      });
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
        $('ayahSurahBadge').dataset.reference = item.surah;
        $('ayahSurahBadge').textContent = item.surah;
        applyAyahTranslation(item);
        verseEl.style.opacity = '1';
        tadabburEl.style.opacity = '1';
        requestAnimationFrame(fitAyahAfterChange);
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

    function fetchWeather(options = {}) {
      const city = citiesDatabase[activeCityKey];
      if (!city) return;
      const key = WEATHER_CACHE_PREFIX + activeCityKey;
      const refresh = () => {
        if (city !== citiesDatabase[activeCityKey]) return;
        return refreshCityWeather(options, key);
      };
      return navigator.locks ? navigator.locks.request(key, refresh) : refresh();
    }

    async function refreshCityWeather(options, cacheKey) {
      const city = citiesDatabase[activeCityKey];
      if (!city) return;

      let cached = null;
      try { cached = JSON.parse(localStorage.getItem(cacheKey)); } catch { /* Replace invalid cache on refresh. */ }
      const now = Date.now();
      let hasRenderedCache = false;

      // 1) قراءة وعرض الكاش فوراً وبدون أي تأخير (0ms) لمنع وميض الشاشة أو ظهور "الطقس غير متاح"
      if (cached && cached.data && cached.cityKey === activeCityKey && cached.lat === city.lat && cached.lon === city.lon) {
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

      if (signal.aborted || city !== citiesDatabase[activeCityKey]) return;
      // 3) المعالجة وحفظ الكاش
      if (data) {
        try {
          localStorage.setItem(cacheKey, JSON.stringify({ timestamp: Date.now(), cityKey: activeCityKey, lat: city.lat, lon: city.lon, data }));
        } catch { /* Rendering still works when the cache is full. */ }
        renderWeather(data);
      } else {
        // إذا فشلت جميع المحاولات وكان لدينا كاش سابق، نبقي عليه ولا نمسح الواجهة
        if (!hasRenderedCache) {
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

      const sunriseIso = Array.isArray(data.daily.sunrise) && data.daily.sunrise.length ? data.daily.sunrise[0] : '';
      const sunsetIso = Array.isArray(data.daily.sunset) && data.daily.sunset.length ? data.daily.sunset[0] : '';
      if ($('weatherSunriseVal')) $('weatherSunriseVal').textContent = formatIsoTime(sunriseIso);
      if ($('weatherSunsetVal')) $('weatherSunsetVal').textContent = formatIsoTime(sunsetIso);
      if ($('weatherTodayRange') && data.daily.temperature_2m_max && data.daily.temperature_2m_min) {
        const tMax = Math.round(data.daily.temperature_2m_max[0]);
        const tMin = Math.round(data.daily.temperature_2m_min[0]);
        if (Number.isFinite(tMax) && Number.isFinite(tMin)) {
          $('weatherTodayRange').textContent = `• العظمى ${tMax}° / الصغرى ${tMin}°`;
        }
      }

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
          sunrise: sunriseIso,
          sunset: sunsetIso
        },
        days: []
      };

      const grid = $('weatherSevenDaysGrid');
      grid.replaceChildren();
      const dayCount = Math.min(7, data.daily.time.length);
      const card = $('widgetWeatherCard');
      const isTall = true; // شبكة 4×2 دائماً: تتكيّف بالـCSS مع أي ارتفاع بدل القرار لمرة واحدة

      grid.style.display = 'grid';
      grid.style.gap = '0.4rem';
      grid.style.width = '100%';

      if (isTall && dayCount >= 5) {
        // شبكة 4×2 متناظرة: بطاقة اليوم تأخذ عمودين + 6 أيام = 8 خانات ممتلئة بلا أي فراغ
        grid.className = 'grid grid-cols-4 gap-1.5 w-full flex-1 min-h-0 items-stretch';
        grid.style.gridTemplateColumns = 'repeat(4, minmax(0, 1fr))';
        grid.style.gridAutoRows = '1fr';
      } else {
        grid.className = 'grid grid-flow-col auto-cols-fr gap-1.5 w-full flex-1 min-h-0 items-stretch';
        grid.style.gridTemplateColumns = `repeat(${dayCount}, minmax(0, 1fr))`;
        grid.style.gridAutoRows = '1fr';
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
        const isHeroToday = isTall && dayCount === 7 && i === 0;
        if (isHeroToday) col.style.gridColumn = 'span 2';
        col.className = `p-2 rounded-2xl flex ${isHeroToday ? 'flex-row items-center justify-between gap-2 px-3 text-right' : 'flex-col items-center justify-center gap-0.5 text-center'} h-full min-w-0 transition-all hover:scale-[1.03] cursor-pointer ${
          i === 0 ? 'bg-accent-subtle border border-accent/40 shadow-sm' : 'bg-white/5 border border-white/10 hover:bg-white/10'
        }`;
        if (isHeroToday) {
          setSafeHtml(col, `
            <div class="min-w-0">
              <span class="text-xs font-black text-accent font-tajawal block leading-tight">${dayLabel}</span>
              <span class="text-[10px] opacity-80 font-tajawal block truncate mt-0.5">${escapeHtml(info.desc)}</span>
              <div class="flex items-baseline gap-1.5 mt-1 font-mono" dir="ltr">
                <span class="text-sm font-black leading-none">${max}°</span>
                <span class="text-[11px] opacity-60 leading-none">${min}°</span>
              </div>
            </div>
            <div class="text-2xl flex-shrink-0">
              <i class="fa-solid ${info.icon}"></i>
            </div>
          `);
        } else {
          setSafeHtml(col, `
            <span class="text-[11px] font-bold ${i === 0 ? 'text-accent' : 'opacity-85'} font-tajawal leading-tight truncate w-full">${dayLabel}</span>
            <div class="text-sm leading-none my-0.5">
              <i class="fa-solid ${info.icon}"></i>
            </div>
            <div class="flex items-baseline justify-center gap-1 font-mono leading-none" dir="ltr">
              <span class="text-xs font-black">${max}°</span>
              <span class="text-[10px] opacity-60">${min}°</span>
            </div>
          `);
        }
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
      if ($('weatherSunriseVal')) $('weatherSunriseVal').textContent = '--:--';
      if ($('weatherSunsetVal')) $('weatherSunsetVal').textContent = '--:--';
      if ($('weatherTodayRange')) $('weatherTodayRange').textContent = '';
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
      setSafeHtml(fsBtn, `<i class="fa-solid ${icon} text-sm"></i><kbd class="kbd-hint">U</kbd>`);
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
    const CLOCK_ART_KEY = 'tv_digital_clock_art';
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

    const DEFAULT_CLOCK_STYLE_IDX = 7; // مربع
    let clockStyleIdx = DEFAULT_CLOCK_STYLE_IDX;
    let clockNumerals = 'auto';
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

    function applyDigitalClockArtwork() {
      const enabled = store.get(CLOCK_ART_KEY, '0') === '1';
      $('widgetDigitalClock').dataset.clockArt = enabled ? 'on' : 'off';
      $('digitalClockArtToggle').checked = enabled;
    }

    function setupDisplaySettings() {
      for (const link of document.querySelectorAll('#aiToolsScroll a')) {
        if (!link.title) link.title = link.textContent.trim();
      }
      const styleSelect = $('clockStyleSelect');
      const numeralsSelect = $('clockNumeralsSelect');
      const focusSelect = $('dateFocusSelect');
      const toggleFasting = $('fastingReminderToggle');
      const toggleArt = $('digitalClockArtToggle');
      const toggleLiteMarks = $('clockLiteMarksToggle');

      setSafeHtml(styleSelect, CLOCK_STYLES
        .map((style, index) => `<option value="${index}">${escapeHtml(style.name)}</option>`).join(''));
      $('clockStyleCount').textContent = CLOCK_STYLES.length;

      const savedStyleRaw = store.get(CLOCK_STYLE_KEY, null);
      const savedStyle = savedStyleRaw === null ? DEFAULT_CLOCK_STYLE_IDX : Number(savedStyleRaw);
      clockStyleIdx = Number.isInteger(savedStyle) && savedStyle >= 0 && savedStyle < CLOCK_STYLES.length ? savedStyle : DEFAULT_CLOCK_STYLE_IDX;
      const savedNumerals = store.get(CLOCK_NUMERALS_KEY, 'auto');
      clockNumerals = CLOCK_NUMERAL_MODES.includes(savedNumerals) ? savedNumerals : 'auto';
      const savedFocus = store.get(DATE_FOCUS_KEY, 'hijri');
      const dateFocus = savedFocus === 'gregorian' ? 'gregorian' : 'hijri';
      clockLiteMarks = store.get(CLOCK_LITE_MARKS_KEY, '0') === '1';

      styleSelect.value = String(clockStyleIdx);
      numeralsSelect.value = clockNumerals;
      focusSelect.value = dateFocus;
      if (toggleFasting) toggleFasting.checked = store.get(FASTING_REMINDER_KEY, '1') === '1';
      if (toggleLiteMarks) toggleLiteMarks.checked = clockLiteMarks;
      applyDateFocus(dateFocus);
      applyDigitalClockArtwork();
      buildAnalogDial();
      toggleArt.addEventListener('change', async () => {
        try {
          await store.setMany({ [CLOCK_ART_KEY]: toggleArt.checked ? '1' : '0' });
        } catch (_) { /* The store reports persistence failures. */ }
        applyDigitalClockArtwork();
      });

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
      if (toggleFasting) {
        toggleFasting.addEventListener('change', () => {
          store.set(FASTING_REMINDER_KEY, toggleFasting.checked ? '1' : '0');
          renderDates(new Date());
        });
      }
      if (toggleLiteMarks) {
        toggleLiteMarks.addEventListener('change', () => {
          clockLiteMarks = toggleLiteMarks.checked;
          store.set(CLOCK_LITE_MARKS_KEY, clockLiteMarks ? '1' : '0');
          buildAnalogDial();
        });
      }
    }

