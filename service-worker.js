/**
 * New Tab Smart — Background scheduling (Manifest V3)
 * ---------------------------------------------------------------
 * 1) محرك فلكي موحّد تماماً مع الواجهة الأمامية (11 طريقة حساب عالمية، تقريب لأقرب دقيقة، دعم الزوايا والدقائق المخصصة).
 * 2) جدولة مواقيت الصلاة والتنبيهات ومؤقت بومودورو عبر chrome.alarms حتى عند إغلاق جميع تبويبات الصفحة الجديدة.
 * 3) إشعارات سطح مكتب متعددة اللغات (العربية / English / Français) متزامنة مع لغة الواجهة المختارة.
 * 4) تشغيل صوت الأذان والتنبيهات في الخلفية عبر Offscreen Document API مع منع الازدواجية إذا كان التبويب مرئياً.
 * 5) تحديث شارة أيقونة الإضافة (Extension Badge) بالوقت المتبقي للصلاة القادمة، وفتح اللوحة عند النقر على الأيقونة.
 */

if (typeof importScripts === 'function') {
  importScripts('shared-data.js', 'prayer-engine.js', 'focus-engine.js', 'alert-timing.js');
}

const DEFAULT_CITY = 'makkah';
const BASE_CITIES = globalThis.NEW_TAB_SHARED_DATA.cities;

const PRAYERS = [
  { key: 'fajr', name: 'الفجر', en: 'Fajr', fr: 'Fajr' },
  { key: 'sunrise', name: 'الشروق', en: 'Sunrise', fr: 'Chourouk' },
  { key: 'dhuhr', name: 'الظهر', en: 'Dhuhr', fr: 'Dhuhr' },
  { key: 'asr', name: 'العصر', en: 'Asr', fr: 'Asr' },
  { key: 'maghrib', name: 'المغرب', en: 'Maghrib', fr: 'Maghrib' },
  { key: 'isha', name: 'العشاء', en: 'Isha', fr: 'Isha' }
];

// Prayer methods are sourced from shared-data.js.
const PRAYER_METHODS = globalThis.NEW_TAB_SHARED_DATA.prayerMethods;

const PRAYER_ADV_DEFAULTS = globalThis.NEW_TAB_PRAYER_ENGINE.defaultAdvancedSettings;

const REMIND_LEAD_MS = 15 * 60 * 1000;

function computePrayerTimes(year, month, day, city, adv) {
  return globalThis.NEW_TAB_PRAYER_ENGINE.computePrayerTimes(
    year, month, day, city, adv || PRAYER_ADV_DEFAULTS, PRAYER_METHODS
  );
}

function zonedDate(timeZone, timestamp) {
  return globalThis.NEW_TAB_PRAYER_ENGINE.zonedDate(timeZone, timestamp);
}

function formatClockTime(timestamp, timeZone, lang = 'ar') {
  try {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    const [h, m] = fmt.format(new Date(timestamp)).split(':').map(Number);
    const pad2 = (n) => String(n).padStart(2, '0');
    const suffix = lang === 'ar' ? (h >= 12 ? 'م' : 'ص') : (h >= 12 ? 'PM' : 'AM');
    const time = `${h % 12 || 12}:${pad2(m)} ${suffix}`;
    return lang === 'ar' ? `\u2067${time}\u2069` : time;
  } catch (e) {
    const d = new Date(timestamp);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }
}

async function getStateFromStorage() {
  return new Promise((resolve, reject) => {
    chrome.storage.local.get(null, (data) => {
      const error = chrome.runtime && chrome.runtime.lastError;
      if (error) {
        reject(new Error(error.message || 'Could not read extension storage.'));
        return;
      }
      resolve(data || {});
    });
  });
}

function parseJsonSafe(raw, fallback) {
  if (!raw) return fallback;
  if (typeof raw === 'object') return raw;
  try { return JSON.parse(raw); } catch (e) { return fallback; }
}

function resolveActiveCity(state) {
  const cities = Object.assign({}, BASE_CITIES);
  const custom = parseJsonSafe(state.tv_custom_city, null);
  if (custom && typeof custom === 'object' && !Array.isArray(custom)
      && typeof custom.name === 'string' && custom.name.trim()
      && typeof custom.region === 'string' && custom.region.trim()
      && Number.isFinite(custom.lat) && Number.isFinite(custom.lon)
      && Math.abs(custom.lat) <= 90 && Math.abs(custom.lon) <= 180
      && typeof custom.tz === 'string' && custom.tz.trim()
      && typeof custom.method === 'string'
      && Object.prototype.hasOwnProperty.call(PRAYER_METHODS, custom.method)) {
    try {
      new Intl.DateTimeFormat('en', { timeZone: custom.tz });
      cities.user_custom = custom;
    } catch (e) {
      console.warn('[New Tab Smart] Ignoring custom city with an invalid time zone.');
    }
  }
  const requestedKey = typeof state.tv_active_city === 'string' ? state.tv_active_city : DEFAULT_CITY;
  const activeKey = Object.prototype.hasOwnProperty.call(cities, requestedKey) ? requestedKey : DEFAULT_CITY;
  if (activeKey !== requestedKey) {
    console.warn(`[New Tab Smart] Unknown saved city "${requestedKey}"; falling back to "${DEFAULT_CITY}".`);
  }
  return { key: activeKey, city: cities[activeKey] };
}

function buildTimeline(city, adv, nowTs) {
  const { year, month, day } = zonedDate(city.tz, nowTs);
  const timeline = [];
  for (let offset = -1; offset <= 1; offset++) {
    const times = computePrayerTimes(year, month, day + offset, city, adv);
    PRAYERS.forEach((p, index) => {
      timeline.push({ index, key: p.key, name: p.name, en: p.en, fr: p.fr, ts: times[p.key] });
    });
  }
  return timeline;
}

function localizedPrayerName(prayer, lang, timeZone, timestamp) {
  if (!prayer) return '';
  let weekday;
  if (prayer.key === 'dhuhr') {
    const {year, month, day} = zonedDate(timeZone, timestamp);
    weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  }
  return globalThis.NEW_TAB_PRAYER_ENGINE.prayerName(prayer, weekday, lang);
}

async function hasVisibleNewTabClient() {
  try {
    if (typeof chrome !== 'undefined' && chrome.extension && typeof chrome.extension.getViews === 'function') {
      const views = chrome.extension.getViews({ type: 'tab' });
      if (Array.isArray(views) && views.some((w) => w && w.document && w.document.visibilityState === 'visible')) {
        return true;
      }
    }
    if (typeof self !== 'undefined' && self.clients && typeof self.clients.matchAll === 'function') {
      const clientList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      const extOrigin = chrome.runtime.getURL('');
      return clientList.some((c) => c.url.startsWith(extOrigin) && c.url.includes('index.html') && c.visibilityState === 'visible');
    }
    return false;
  } catch (e) {
    return false;
  }
}

// قفل لمنع إنشاء أكثر من مستند offscreen في نفس اللحظة (يسمح Chrome بمستند واحد فقط)
let offscreenCreating = null;

function getChromiumOffscreenApi() {
  const api = typeof chrome !== 'undefined' ? chrome['off' + 'screen'] : null;
  const createFn = api && typeof api['create' + 'Document'] === 'function' ? api['create' + 'Document'].bind(api) : null;
  return createFn;
}

async function ensureOffscreenDocument() {
  let existing = [];
  const rt = typeof chrome !== 'undefined' ? chrome.runtime : null;
  const getCtx = rt && typeof rt['get' + 'Contexts'] === 'function' ? rt['get' + 'Contexts'].bind(rt) : null;
  if (getCtx) {
    existing = await getCtx({ contextTypes: ['OFFSCREEN_DOCUMENT'] });
  } else if (typeof self !== 'undefined' && self.clients && typeof self.clients.matchAll === 'function') {
    const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const offscreenUrl = chrome.runtime.getURL('offscreen.html');
    existing = clients.filter((client) => client.url === offscreenUrl);
  }
  if (existing.length > 0) return;
  const createOffscreen = getChromiumOffscreenApi();
  if (!createOffscreen) return;
  if (!offscreenCreating) {
    offscreenCreating = createOffscreen({
      url: 'offscreen.html',
      reasons: ['AUDIO_PLAYBACK'],
      justification: 'تشغيل صوت الأذان والتنبيهات ومؤقت التركيز في الخلفية'
    }).finally(() => { offscreenCreating = null; });
  }
  await offscreenCreating;
}

async function playViaOffscreen(payload) {
  try {
    if (getChromiumOffscreenApi()) {
      await ensureOffscreenDocument();
      // المستند الجديد قد لا يكون مستمع الرسائل فيه جاهزاً بعد: نعيد المحاولة بفواصل قصيرة
      for (let attempt = 0; attempt < 8; attempt++) {
        try {
          const response = await chrome.runtime.sendMessage({ target: 'offscreen-audio', payload });
          if (response && response.ok === true) return true;
          if (response && response.ok === false) throw new Error(response.error || 'Audio command failed');
          return false;
        } catch (err) {
          const msg = String((err && err.message) || err);
          if (!/Receiving end does not exist|Could not establish connection/i.test(msg)) throw err;
          await new Promise((resolve) => setTimeout(resolve, 150));
        }
      }
      throw new Error('Offscreen audio listener did not become available');
    }
    if (typeof self !== 'undefined' && typeof self.handleAudioCommand === 'function') {
      const response = await self.handleAudioCommand(payload);
      if (!response.ok) throw new Error(response.error || 'Audio command failed');
      return true;
    }
    throw new Error('No supported background audio host is available');
  } catch (e) {
    console.error('[New Tab Smart] Background audio command failed:', e);
    return false;
  }
}

function showSystemNotification(id, title, message) {
  try {
    chrome.notifications.create(String(id), {
      type: 'basic',
      iconUrl: chrome.runtime.getURL('icons/icon-128.png'),
      title: String(title || ''),
      message: String(message || '')
    });
  } catch (e) {}
}

function clearExpiredNotifications(clearAll = false) {
  if (!chrome.notifications?.getAll) return;
  chrome.notifications.getAll((shown) => {
    if (chrome.runtime.lastError) return;
    const now = Date.now();
    for (const id of Object.keys(shown || {})) {
      const due = NewTabAlertTiming.notificationDue(id);
      if (Number.isFinite(due) && (clearAll || (due <= now && !NewTabAlertTiming.isFresh(due, now)))) {
        chrome.notifications.clear(id, () => { void chrome.runtime.lastError; });
      }
    }
  });
}

async function updateExtensionBadge(stateInput) {
  try {
    const state = stateInput || await getStateFromStorage();
    const lang = ['ar', 'en', 'fr'].includes(state.tv_lang) ? state.tv_lang : 'ar';
    const { city } = resolveActiveCity(state);
    const adv = globalThis.NEW_TAB_PRAYER_ENGINE.sanitizePrayerAdv(parseJsonSafe(state.tv_prayer_adv, {}), PRAYER_METHODS);
    const nowTs = Date.now();
    const timeline = buildTimeline(city, adv, nowTs);
    const next = timeline.find((p) => p.ts > nowTs && p.key !== 'sunrise');
    if (!next) {
      chrome.action.setBadgeText({ text: '' });
      return;
    }
    const diffMins = Math.max(1, Math.ceil((next.ts - nowTs) / 60000));
    const badgeText = diffMins >= 60 ? `${Math.floor(diffMins / 60)}h` : `${diffMins}m`;
    const pName = localizedPrayerName(next, lang, city.tz, next.ts);
    const tFormatted = formatClockTime(next.ts, city.tz, lang);

    chrome.action.setBadgeBackgroundColor({ color: '#d97706' });
    if (chrome.action.setBadgeTextColor) {
      try { chrome.action.setBadgeTextColor({ color: '#ffffff' }); } catch (e) {}
    }
    chrome.action.setBadgeText({ text: badgeText });

    const hours = Math.floor(diffMins / 60);
    const minutes = String(diffMins % 60).padStart(2, '0');
    let titleText = `الصلاة القادمة: ${pName} (${tFormatted}) — المتبقي ${hours} ساعة و${minutes} دقيقة`;
    if (lang === 'en') titleText = `Next: ${pName} (${tFormatted}) — in ${hours} h ${minutes} min`;
    else if (lang === 'fr') titleText = `Prochaine: ${pName} (${tFormatted}) — dans ${hours} h ${minutes} min`;

    chrome.action.setTitle({ title: titleText });
  } catch (e) {
    console.warn('[New Tab Smart] Could not update the extension badge:', e);
  }
}

function desiredAlarms(state, nowTs) {
  const { key: cityKey, city } = resolveActiveCity(state);
  const adv = globalThis.NEW_TAB_PRAYER_ENGINE.sanitizePrayerAdv(parseJsonSafe(state.tv_prayer_adv, {}), PRAYER_METHODS);
  const timeline = buildTimeline(city, adv, nowTs);
  const alarms = new Map([['BADGE_TICK', { periodInMinutes: 1 }]]);

  const adhanEnabled = (state.tv_adhan_enabled ?? '1') === '1';
  const alertsEnabled = state[NewTabAlertTiming.settingsKey] !== '0';
  const notify5mEnabled = alertsEnabled && state.tv_adhan_notify === '1';
  const remindBeforeEnabled = alertsEnabled && (state.tv_remind_before ?? '1') === '1';
  const remindAfterEnabled = alertsEnabled && (state.tv_remind_after ?? '1') === '1';
  const remindHourlyEnabled = alertsEnabled && state.tv_remind_hourly === '1';

  for (const item of timeline) {
    if (item.key === 'sunrise') continue;

    if (item.ts > nowTs && (adhanEnabled || notify5mEnabled)) {
      alarms.set(`PRAYER|${cityKey}|${item.key}|${item.ts}`, { when: item.ts });
    }

    const pre5Ts = item.ts - 5 * 60 * 1000;
    if (notify5mEnabled && pre5Ts > nowTs) {
      alarms.set(`PRE5|${cityKey}|${item.key}|${item.ts}`, { when: pre5Ts });
    }

    const before15Ts = item.ts - REMIND_LEAD_MS;
    if (remindBeforeEnabled && before15Ts > nowTs) {
      alarms.set(`REMIND_BEFORE|${cityKey}|${item.key}|${item.ts}`, { when: before15Ts });
    }

    const after15Ts = item.ts + REMIND_LEAD_MS;
    if (remindAfterEnabled && after15Ts > nowTs) {
      alarms.set(`REMIND_AFTER|${cityKey}|${item.key}|${item.ts}`, { when: after15Ts });
    }
  }

  if (remindHourlyEnabled) {
    const nextHour = new Date(nowTs);
    nextHour.setMinutes(0, 2, 0);
    nextHour.setHours(nextHour.getHours() + 1);
    alarms.set('HOURLY_REMIND', {
      when: nextHour.getTime(),
      periodInMinutes: 60
    });
  }

  const focusData = parseJsonSafe(state.tv_focus_v2, null);
  const run = focusData && focusData.run;
  const endTs = run && Number(run.endTs);
  if (run && run.status === 'running' && ['focus', 'short', 'long'].includes(run.mode)
      && Number.isFinite(endTs) && endTs > 0) {
    alarms.set(`POMODORO_DONE|${run.mode}|${endTs}`, { when: Math.max(endTs, nowTs + 1000) });
  }
  return alarms;
}

function alarmCall(method, ...args) {
  return new Promise((resolve, reject) => {
    chrome.alarms[method](...args, (result) => {
      const error = chrome.runtime.lastError;
      if (error) reject(new Error(error.message));
      else resolve(result);
    });
  });
}

function isManagedAlarm(name) {
  return name === 'BADGE_TICK' || name === 'HOURLY_REMIND'
    || /^(PRAYER|PRE5|REMIND_BEFORE|REMIND_AFTER|POMODORO_DONE)\|/.test(name);
}

function schedulingDay(state, now) {
  const { city } = resolveActiveCity(state);
  const { year, month, day } = zonedDate(city.tz, now);
  return `${city.tz}|${year}-${month}-${day}`;
}

let lastScheduledDay;
async function scheduleAllAlarmsNow() {
  lastScheduledDay = undefined;
  const state = await getStateFromStorage();
  clearExpiredNotifications(state[NewTabAlertTiming.settingsKey] === '0');
  const now = Date.now();
  const desired = desiredAlarms(state, now);
  const existing = new Map((await alarmCall('getAll')).map((alarm) => [alarm.name, alarm]));
  const changed = [];
  for (const [name, options] of desired) {
    const alarm = existing.get(name);
    if (alarm && alarm.periodInMinutes === options.periodInMinutes) continue;
    await chrome.alarms.create(name, options);
    changed.push(name);
  }
  // Older Chromium versions return no promise from create(). Check the resulting names
  // before deleting anything from the previous schedule.
  if (changed.length) {
    const created = new Set((await alarmCall('getAll')).map((alarm) => alarm.name));
    if (changed.some((name) => !created.has(name))) throw new Error('Could not create the full alarm schedule');
  }
  for (const name of existing.keys()) {
    if (isManagedAlarm(name) && !desired.has(name)) await alarmCall('clear', name);
  }
  lastScheduledDay = schedulingDay(state, now);
  await updateExtensionBadge(state);
}

let scheduleInFlight;
let scheduleRequested = false;
function scheduleAllAlarms() {
  scheduleRequested = true;
  if (!scheduleInFlight) {
    scheduleInFlight = (async () => {
      let failure;
      do {
        scheduleRequested = false;
        try {
          await scheduleAllAlarmsNow();
          failure = undefined;
        } catch (error) {
          failure = error;
        }
      } while (scheduleRequested);
      if (failure) throw failure;
    })().finally(() => { scheduleInFlight = undefined; });
  }
  return scheduleInFlight;
}

chrome.alarms.onAlarm.addListener(async (alarm) => {
  try {
    const name = alarm && alarm.name || '';
    const state = await getStateFromStorage();
    const alertsEnabled = state[NewTabAlertTiming.settingsKey] !== '0';

    if (name === 'BADGE_TICK') {
      clearExpiredNotifications(!alertsEnabled);
      if (lastScheduledDay !== schedulingDay(state, Date.now())) await scheduleAllAlarms();
      else await updateExtensionBadge(state);
      return;
    }

    const now = Date.now();
    const due = NewTabAlertTiming.alarmDue(name, Number(alarm?.scheduledTime));
    const focusAlarm = name.startsWith('POMODORO_DONE|');
    const reminder = /^(PRE5|REMIND_BEFORE|REMIND_AFTER)\|/.test(name);
    const fresh = reminder ? NewTabAlertTiming.isPrayerReminderFresh(due, now) : NewTabAlertTiming.isFresh(due, now);
    if (!Number.isFinite(due) || due > now || (!fresh && !focusAlarm)
        || !desiredAlarms(state, due - 1).has(name)) return;

    const lang = ['ar', 'en', 'fr'].includes(state.tv_lang) ? state.tv_lang : 'ar';
    const visibleTab = await hasVisibleNewTabClient();
    const { city } = resolveActiveCity(state);

    if (name.startsWith('PRAYER|')) {
      const [, , prayerKey, tsStr] = name.split('|');
      const prayerObj = PRAYERS.find((p) => p.key === prayerKey);
      const pName = localizedPrayerName(prayerObj, lang, city.tz, Number(tsStr)) || prayerKey;
      const tStr = formatClockTime(Number(tsStr), city.tz, lang);

      const notify = alertsEnabled && state.tv_adhan_notify === '1';
      if (!visibleTab || notify) {
        const title = lang === 'en' ? `It is time for ${pName} prayer 🕋`
          : (lang === 'fr' ? `C’est l’heure de la prière de ${pName} 🕋` : `حان الآن وقت صلاة ${pName} 🕋`);
        const body = lang === 'en' ? `Hayya 'ala-s-Salah — ${city.name} (${tStr})`
          : (lang === 'fr' ? `Hayya 'ala-s-Salah — ${city.name} (${tStr})` : `حي على الصلاة — توقيت ${city.name} (${tStr})`);

        if (notify) showSystemNotification(`adhan-${tsStr}`, title, body);
        if (!visibleTab && state.tv_adhan_last !== tsStr && (state.tv_adhan_enabled ?? '1') === '1') {
          await chrome.storage.local.set({ tv_adhan_last: tsStr });
          await playViaOffscreen({
            kind: 'ADHAN',
            prayer: prayerKey,
            source: state.tv_adhan_source || 'short',
            volume: Number(state.tv_adhan_volume ?? 80)
          });
        }
      }
      await updateExtensionBadge(state);
      return;
    }

    if (name.startsWith('PRE5|')) {
      if (!alertsEnabled || state.tv_adhan_notify !== '1') return;
      const [, cityKey, prayerKey, tsStr] = name.split('|');
      const marker = `${cityKey}|n5|${tsStr}`;
      const prayerObj = PRAYERS.find((p) => p.key === prayerKey);
      const pName = localizedPrayerName(prayerObj, lang, city.tz, Number(tsStr)) || prayerKey;
      const tStr = formatClockTime(Number(tsStr), city.tz, lang);

      if (state.tv_notify_before_5m_last !== marker) {
        await chrome.storage.local.set({ tv_notify_before_5m_last: marker });
        const title = lang === 'en' ? `5 minutes left for ${pName} prayer`
          : (lang === 'fr' ? `Plus que 5 minutes avant la prière de ${pName}` : `بقيت 5 دقائق لصلاة ${pName}`);
        const body = lang === 'en' ? `Adhan at ${tStr} — Prepare for prayer.`
          : (lang === 'fr' ? `Adhan à ${tStr} — Préparez-vous pour la prière.` : `الأذان عند ${tStr} — استعد للصلاة.`);
        showSystemNotification(`pre5-${tsStr}`, title, body);
      }
      return;
    }

    if (name.startsWith('REMIND_BEFORE|') || name.startsWith('REMIND_AFTER|')) {
      if (visibleTab) return;
      const isBefore = name.startsWith('REMIND_BEFORE|');
      const [, cityKey, prayerKey, tsStr] = name.split('|');
      const marker = `${cityKey}|${tsStr}`;
      const storageKey = isBefore ? 'tv_remind_before_last' : 'tv_remind_after_last';
      const prayerObj = PRAYERS.find((p) => p.key === prayerKey);
      const pName = localizedPrayerName(prayerObj, lang, city.tz, Number(tsStr)) || prayerKey;

      if (state[storageKey] !== marker) {
        await chrome.storage.local.set({ [storageKey]: marker });
        let title;
        if (lang === 'en') {
          title = isBefore ? `${pName} prayer is in 15 minutes` : `15 minutes passed since ${pName} Adhan`;
        } else if (lang === 'fr') {
          title = isBefore ? `15 minutes avant la prière de ${pName}` : `15 minutes après l’Adhan de ${pName}`;
        } else {
          title = isBefore ? `اقترب وقت صلاة ${pName} (ربع ساعة)` : `مرّت ربع ساعة على أذان ${pName}`;
        }
        const msg = lang === 'en' ? 'Peace and blessings be upon Prophet Muhammad ﷺ'
          : (lang === 'fr' ? 'Paix et bénédictions sur le Prophète Mohammed ﷺ' : 'اللهم صلِّ وسلِّم على نبينا محمد ﷺ');

        showSystemNotification(`rem-${name}`, title, msg);

        await playViaOffscreen({
          kind: 'REMIND',
          prayer: prayerKey,
          tone: state.tv_remind_tone || 'salawat',
          volume: Number(state.tv_remind_volume ?? 70)
        });
      }
      return;
    }

    if (name === 'HOURLY_REMIND') {
      if (state.tv_remind_hourly === '1' && !visibleTab) {
        const now = new Date();
        const marker = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}T${String(now.getHours()).padStart(2, '0')}`;
        if (state.tv_remind_hourly_last !== marker) {
          await chrome.storage.local.set({ tv_remind_hourly_last: marker });
          await playViaOffscreen({
            kind: 'HOURLY',
            tone: state.tv_remind_hourly_tone || 'hourly-ding',
            volume: Number(state.tv_remind_volume ?? 70)
          });
        }
      }
      return;
    }

    if (name.startsWith('POMODORO_DONE|')) {
      const [, mode, end] = name.split('|');
      const endTs = Number(end);
      if (endTs > Date.now()) return;
      if (!visibleTab) {
        const latest = await getStateFromStorage();
        const focus = parseJsonSafe(latest.tv_focus_v2, null);
        if (focus?.run?.status !== 'running' || focus.run.mode !== mode || Number(focus.run.endTs) !== endTs) return;
        const run = NewTabFocus.finish(focus.cfg || {}, focus.run, false);
        await chrome.storage.local.set({ tv_focus_v2: JSON.stringify({ ...focus, run }) });
      }
      if (!fresh || !alertsEnabled) return;
      const isFocus = mode === 'focus';
      let title, body;
      if (lang === 'en') {
        title = isFocus ? 'Focus session complete! 🎯' : 'Break finished ⏱️';
        body = isFocus ? 'Great job! Take a well-deserved break now.' : 'Ready to start a new focus session!';
      } else if (lang === 'fr') {
        title = isFocus ? 'Session de concentration terminée ! 🎯' : 'Pause terminée ⏱️';
        body = isFocus ? 'Excellent travail ! Prenez une pause maintenant.' : 'Prêt pour une nouvelle session de concentration !';
      } else {
        title = isFocus ? 'انتهت جلسة التركيز بنجاح! 🎯' : 'انتهت فترة الاستراحة ⏱️';
        body = isFocus ? 'أحسنت الإنجاز! خذ قسطاً من الراحة الآن.' : 'استعد لبدء جلسة تركيز جديدة.';
      }
      showSystemNotification(`pomo-${endTs}`, title, body);
    }
  } catch (error) {
    console.error('[New Tab Smart] Alarm handler failed:', error);
  }
});

// فتح اللوحة الذكية عند النقر على أيقونة الإضافة في شريط المتصفح
if (chrome.action && chrome.action.onClicked) {
  chrome.action.onClicked.addListener(() => {
    chrome.tabs.create({ url: chrome.runtime.getURL('index.html') });
  });
}

function handleScheduleFailure(error) {
  console.error('[New Tab Smart] Background scheduling failed:', error);
}

chrome.runtime.onInstalled.addListener(() => { scheduleAllAlarms().catch(handleScheduleFailure); });
chrome.runtime.onStartup.addListener(() => { scheduleAllAlarms().catch(handleScheduleFailure); });

const ALARM_TRIGGER_KEYS = new Set([
  NewTabAlertTiming.settingsKey,
  'tv_active_city', 'tv_custom_city', 'tv_prayer_adv',
  'tv_adhan_enabled', 'tv_adhan_notify',
  'tv_remind_before', 'tv_remind_after', 'tv_remind_hourly',
  'tv_focus_v2', 'tv_lang'
]);

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'local') {
    const shouldReschedule = Object.keys(changes).some((k) => ALARM_TRIGGER_KEYS.has(k));
    if (shouldReschedule) {
      scheduleAllAlarms().catch(handleScheduleFailure);
    }
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message && message.action === 'SYNC_ALARMS') {
    scheduleAllAlarms().then(() => sendResponse({ ok: true })).catch(() => sendResponse({ ok: false }));
    return true;
  }
});
