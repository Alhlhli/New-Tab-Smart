/* Shared, deterministic prayer-time calculation engine for UI and background. */
(function (root) {
  'use strict';

  const DEG = Math.PI / 180;
  const SIN_ANGLE = -0.833;
  const PRAYER_KEYS = Object.freeze(['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha']);
  const DEFAULT_ADVANCED_SETTINGS = Object.freeze({
    method: 'auto', fajrAngle: 18, ishaAngle: 17, ishaMinutes: 0,
    asr: 'standard', highLat: 'auto', ramadanOffset: 0,
    adj: Object.freeze({ fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 })
  });
  const hijriFormatters = [];

  for (const locale of ['en-u-ca-islamic-umalqura', 'en-u-ca-islamic-civil', 'en-u-ca-islamic']) {
    try {
      const formatter = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'numeric', year: 'numeric' });
      if ((formatter.resolvedOptions().calendar || '').startsWith('islamic')) {
        hijriFormatters.push(formatter);
        break;
      }
    } catch (_) {
      // Try the next supported Islamic calendar.
    }
  }

  const zonedFormatters = new Map();
  const sinDeg = (value) => Math.sin(value * DEG);
  const cosDeg = (value) => Math.cos(value * DEG);

  function isRamadanDay(timestamp, ramadanOffset = 0) {
    if (!hijriFormatters.length) return false;
    const offset = Number.isFinite(Number(ramadanOffset)) ? Number(ramadanOffset) : 0;
    const date = new Date(Number(timestamp) - offset * 86400000);
    if (!Number.isFinite(date.getTime())) return false;
    const parts = hijriFormatters[0].formatToParts(date);
    const month = Number(parts.find((part) => part.type === 'month')?.value);
    return month === 9;
  }

  function sanitizePrayerAdv(raw, prayerMethods) {
    const source = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    const numberInRange = (value, min, max, fallback) => {
      const number = Number(value);
      return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
    };
    const adj = {};
    for (const key of PRAYER_KEYS) {
      adj[key] = Math.round(numberInRange(source.adj && source.adj[key], -30, 30, 0));
    }
    const rawOffset = Number(source.ramadanOffset);
    const ramadanOffset = [-1, 0, 1].includes(rawOffset) ? rawOffset : 0;
    const validMethod = source.method === 'auto' || source.method === 'custom'
      || Boolean(prayerMethods && Object.prototype.hasOwnProperty.call(prayerMethods, source.method));
    return {
      method: validMethod ? source.method : DEFAULT_ADVANCED_SETTINGS.method,
      fajrAngle: numberInRange(source.fajrAngle, 5, 25, DEFAULT_ADVANCED_SETTINGS.fajrAngle),
      ishaAngle: numberInRange(source.ishaAngle, 5, 25, DEFAULT_ADVANCED_SETTINGS.ishaAngle),
      ishaMinutes: Math.round(numberInRange(source.ishaMinutes, 0, 180, DEFAULT_ADVANCED_SETTINGS.ishaMinutes)),
      asr: source.asr === 'hanafi' ? 'hanafi' : 'standard',
      highLat: ['auto', 'none', 'middle', 'seventh', 'angle'].includes(source.highLat)
        ? source.highLat : DEFAULT_ADVANCED_SETTINGS.highLat,
      ramadanOffset,
      adj
    };
  }

  function prayerMethodParams(city, adv, prayerMethods) {
    const settings = adv || {};
    if (settings.method === 'custom') {
      const fajr = Number(settings.fajrAngle);
      const ishaMinutes = Number(settings.ishaMinutes) || 0;
      return ishaMinutes > 0
        ? { fajr: Number.isFinite(fajr) ? fajr : 18, ishaMinutes }
        : { fajr: Number.isFinite(fajr) ? fajr : 18, isha: Number(settings.ishaAngle) || 17 };
    }
    const methodKey = settings.method === 'auto' || !settings.method ? city.method : settings.method;
    return prayerMethods[methodKey] || prayerMethods.mwl;
  }

  function solarPosition(julianDay) {
    const d = julianDay - 2451545.0;
    const g = (357.529 + 0.98560028 * d) % 360;
    const q = (((280.459 + 0.98564736 * d) % 360) + 360) % 360;
    const longitude = q + 1.915 * sinDeg(g) + 0.020 * sinDeg(2 * g);
    const obliquity = 23.439 - 0.00000036 * d;
    const rightAscension = ((Math.atan2(cosDeg(obliquity) * sinDeg(longitude), cosDeg(longitude)) / DEG / 15) % 24 + 24) % 24;
    const declination = Math.asin(sinDeg(obliquity) * sinDeg(longitude)) / DEG;
    const equationOfTime = ((q / 15 - rightAscension + 12) % 24 + 24) % 24 - 12;
    return { declination, equationOfTime };
  }

  function computePrayerTimes(year, month, day, city, adv, prayerMethods) {
    if (!city || !Number.isFinite(Number(city.lat)) || !Number.isFinite(Number(city.lon))) {
      throw new TypeError('A city with finite latitude and longitude is required.');
    }
    if (!prayerMethods || !prayerMethods.mwl) {
      throw new TypeError('Prayer method definitions are required.');
    }

    const lat = Number(city.lat);
    const lon = Number(city.lon);
    const settings = adv || {};
    const method = prayerMethodParams(city, settings, prayerMethods);
    const dayStartUtc = Date.UTC(year, month - 1, day);
    const julianDay = (dayStartUtc + 12 * 3600000) / 86400000 + 2440587.5 - lon / 360;
    const { declination, equationOfTime } = solarPosition(julianDay);
    const noon = 12 - lon / 15 - equationOfTime;

    const hoursFromNoon = (altitude, strict = false) => {
      const cosH = (sinDeg(altitude) - sinDeg(lat) * sinDeg(declination)) / (cosDeg(lat) * cosDeg(declination));
      if (strict && (cosH < -1 || cosH > 1)) return NaN;
      return Math.acos(Math.min(1, Math.max(-1, cosH))) / DEG / 15;
    };

    const asrFactor = settings.asr === 'hanafi' ? 2 : 1;
    const asrAltitude = Math.atan(1 / (asrFactor + Math.tan(Math.abs(lat - declination) * DEG))) / DEG;
    const sunrise = noon - hoursFromNoon(SIN_ANGLE);
    const sunset = noon + hoursFromNoon(SIN_ANGLE);
    const highLatitudeRule = settings.highLat === 'auto'
      ? (Math.abs(lat) > 48.5 ? 'angle' : 'none')
      : (settings.highLat || 'none');
    const night = sunrise + 24 - sunset;
    const portion = (angle) => (highLatitudeRule === 'middle' ? 0.5 : highLatitudeRule === 'seventh' ? 1 / 7 : angle / 60);

    let fajr = highLatitudeRule === 'none'
      ? noon - hoursFromNoon(-method.fajr)
      : noon - hoursFromNoon(-method.fajr, true);
    if (highLatitudeRule !== 'none') {
      const difference = portion(method.fajr) * night;
      if (Number.isNaN(fajr) || sunrise - fajr > difference) fajr = sunrise - difference;
    }

    const ishaMinutes = isRamadanDay(dayStartUtc + 12 * 3600000, settings.ramadanOffset)
      && method.ramadanIshaMinutes
      ? method.ramadanIshaMinutes
      : method.ishaMinutes;
    let isha;
    if (ishaMinutes !== undefined) {
      isha = sunset + ishaMinutes / 60;
    } else if (highLatitudeRule === 'none') {
      isha = noon + hoursFromNoon(-method.isha);
    } else {
      isha = noon + hoursFromNoon(-method.isha, true);
      const difference = portion(method.isha) * night;
      if (Number.isNaN(isha) || isha - sunset > difference) isha = sunset + difference;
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
    for (const key of PRAYER_KEYS) {
      const adjustment = (settings.adj && Number(settings.adj[key])) || 0;
      result[key] = Math.round((dayStartUtc + (hours[key] + adjustment / 60) * 3600000) / 60000) * 60000;
    }
    return result;
  }

  function zonedDate(timeZone, timestamp) {
    if (typeof timeZone !== 'string' || !timeZone) throw new TypeError('A valid time zone is required.');
    let formatter = zonedFormatters.get(timeZone);
    if (!formatter) {
      formatter = new Intl.DateTimeFormat('en-CA', {
        timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      });
      zonedFormatters.set(timeZone, formatter);
    }
    const parts = formatter.formatToParts(new Date(timestamp));
    const get = (type) => Number(parts.find((part) => part.type === type)?.value);
    const result = { year: get('year'), month: get('month'), day: get('day') };
    if (!result.year || !result.month || !result.day) throw new RangeError('Could not resolve date for time zone.');
    return result;
  }

  // Friday changes the label only. Dhuhr keeps its time, alarm ID, audio and storage key.
  function prayerName(prayer, weekday, lang) {
    if (prayer.key === 'dhuhr' && weekday === 5) {
      return lang === 'en' ? 'Jumu’ah' : lang === 'fr' ? 'Joumou’a' : 'الجمعة';
    }
    return prayer[lang] || prayer.name;
  }

  root.NEW_TAB_PRAYER_ENGINE = Object.freeze({
    prayerName,
    prayerKeys: PRAYER_KEYS,
    defaultAdvancedSettings: DEFAULT_ADVANCED_SETTINGS,
    sanitizePrayerAdv,
    isRamadanDay,
    prayerMethodParams,
    computePrayerTimes,
    zonedDate
  });
})(globalThis);
