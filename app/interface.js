    // --- 6. POPOVERS ---
    function closeAllPopovers() {
      document.querySelectorAll('.popover-card').forEach((el) => {
        el.classList.add('hidden');
      });
      const shareModal = $('shareCardModal');
      if (shareModal) shareModal.classList.add('hidden');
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
        if (typeof runLazyInitForPopover === 'function') {
          try { runLazyInitForPopover(id); } catch (e) {}
        }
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
      sa: 'ummalqura', bh: 'ummalqura', om: 'ummalqura',
      qa: 'qatar', ae: 'uae', kw: 'kuwait',
      eg: 'egypt', sd: 'egypt', ly: 'egypt',
      pk: 'karachi', in: 'karachi', bd: 'karachi', af: 'karachi',
      us: 'isna', ca: 'isna', tr: 'turkey',
      sg: 'singapore', my: 'singapore', id: 'singapore', bn: 'singapore',
      ir: 'tehran',
      ye: 'mwl', jo: 'mwl', ps: 'mwl', sy: 'mwl', lb: 'mwl', iq: 'mwl',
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
      try { updateKahfVisibility(); } catch (e) {}
      const schedModal = $('prayerScheduleModal');
      if (schedModal && !schedModal.classList.contains('hidden')) {
        try { renderPrayerSchedule(); } catch (e) {}
      }
    }

    function isValidCustomCity(c) {
      if (!c || typeof c !== 'object' || Array.isArray(c)) return false;
      if (typeof c.name !== 'string' || !c.name.trim() || typeof c.region !== 'string' || !c.region.trim()) return false;
      if (!Number.isFinite(c.lat) || !Number.isFinite(c.lon) || Math.abs(c.lat) > 90 || Math.abs(c.lon) > 180) return false;
      if (typeof c.tz !== 'string' || !c.tz.trim() || typeof c.method !== 'string'
          || !Object.prototype.hasOwnProperty.call(PRAYER_METHODS, c.method)) return false;
      try {
        new Intl.DateTimeFormat('en', { timeZone: c.tz });
        return true;
      } catch (e) {
        return false;
      }
    }

    // --- 9. WIDGET VISIBILITY & HAPTIC FEEDBACK ---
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

    function setupHapticToggle() {
      const vibToggle = $('vibrateToggle');
      if (!vibToggle) return;
      vibToggle.checked = store.get('tv_vibrate_enabled', '1') === '1';
      vibToggle.addEventListener('change', () => {
        store.set('tv_vibrate_enabled', vibToggle.checked ? '1' : '0');
        if (vibToggle.checked) triggerHaptic(45);
      });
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
      }
    };

    function detectCurrentBrowserStoreKey() {
      const ua = navigator.userAgent || '';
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

      // النافذة المنبثقة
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
      if ($('extModalSec2') && others[1]) {
        $('extModalSec2').href = others[1].url;
        $('extModalSec2Icon').className = `${others[1].icon} text-base text-accent`;
        $('extModalSec2Title').textContent = others[1].name;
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

