/**
 * New Tab Smart v2.2.0 — Background Service Worker (Manifest V3)
 * ---------------------------------------------------------------
 * 1) محرك فلكي موحّد تماماً مع الواجهة الأمامية (11 طريقة حساب عالمية، تقريب لأقرب دقيقة، دعم الزوايا والدقائق المخصصة).
 * 2) جدولة مواقيت الصلاة والتنبيهات ومؤقت بومودورو عبر chrome.alarms حتى عند إغلاق جميع تبويبات الصفحة الجديدة.
 * 3) إشعارات سطح مكتب متعددة اللغات (العربية / English / Français) متزامنة مع لغة الواجهة المختارة.
 * 4) تشغيل صوت الأذان والتنبيهات في الخلفية عبر Offscreen Document API مع منع الازدواجية إذا كان التبويب مرئياً.
 * 5) تحديث شارة أيقونة الإضافة (Extension Badge) بالوقت المتبقي للصلاة القادمة، وفتح اللوحة عند النقر على الأيقونة.
 */

importScripts('shared-data.js', 'prayer-engine.js');

const SAUDI_TZ = 'Asia/Riyadh';
const DEFAULT_CITY = 'makkah';
const BASE_CITIES = globalThis.NEW_TAB_SHARED_DATA.cities;

/* Shared prayer-method definitions are also consumed by the UI. */
const SHARED_PRAYER_METHODS = globalThis.NEW_TAB_SHARED_DATA.prayerMethods;
const PRAYERS = [
  { key: 'fajr', name: 'الفجر', en: 'Fajr', fr: 'Fajr' },
  { key: 'sunrise', name: 'الشروق', en: 'Sunrise', fr: 'Chourouk' },
  { key: 'dhuhr', name: 'الظهر', en: 'Dhuhr', fr: 'Dhuhr' },
  { key: 'asr', name: 'العصر', en: 'Asr', fr: 'Asr' },
  { key: 'maghrib', name: 'المغرب', en: 'Maghrib', fr: 'Maghrib' },
  { key: 'isha', name: 'العشاء', en: 'Isha', fr: 'Isha' }
];

// Prayer methods are sourced from shared-data.js.
const PRAYER_METHODS = SHARED_PRAYER_METHODS;

const PRAYER_ADV_DEFAULTS = globalThis.NEW_TAB_PRAYER_ENGINE.defaultAdvancedSettings;

const REMIND_LEAD_MS = 15 * 60 * 1000;

function isRamadanDay(timestamp, ramadanOffset = 0) {
  return globalThis.NEW_TAB_PRAYER_ENGINE.isRamadanDay(timestamp, ramadanOffset);
}

function prayerMethodParams(city, adv) {
  return globalThis.NEW_TAB_PRAYER_ENGINE.prayerMethodParams(city, adv || PRAYER_ADV_DEFAULTS, PRAYER_METHODS);
}

function computePrayerTimes(year, month, day, city, adv) {
  return globalThis.NEW_TAB_PRAYER_ENGINE.computePrayerTimes(
    year, month, day, city, adv || PRAYER_ADV_DEFAULTS, PRAYER_METHODS
  );
}

function zonedDate(timeZone, timestamp) {
  return globalThis.NEW_TAB_PRAYER_ENGINE.zonedDate(timeZone, timestamp);
}

function formatClockTime(timestamp, timeZone, use24h = false, lang = 'ar') {
  try {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    const [h, m] = fmt.format(new Date(timestamp)).split(':').map(Number);
    const pad2 = (n) => String(n).padStart(2, '0');
    if (use24h) return `${pad2(h)}:${pad2(m)}`;
    const suffix = lang === 'ar' ? (h >= 12 ? 'م' : 'ص') : (h >= 12 ? 'PM' : 'AM');
    return `${h % 12 || 12}:${pad2(m)} ${suffix}`;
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

function localizedPrayerName(prayerObj, lang) {
  if (!prayerObj) return '';
  if (lang === 'en') return prayerObj.en || prayerObj.name;
  if (lang === 'fr') return prayerObj.fr || prayerObj.name;
  return prayerObj.name;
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
      return await self.handleAudioCommand(payload);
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

async function updateExtensionBadge(stateInput) {
  try {
    const state = stateInput || await getStateFromStorage();
    const lang = ['ar', 'en', 'fr'].includes(state.tv_lang) ? state.tv_lang : 'ar';
    const use24h = state.tv_clock_24h === '1';
    const { city } = resolveActiveCity(state);
    const adv = globalThis.NEW_TAB_PRAYER_ENGINE.sanitizePrayerAdv(parseJsonSafe(state.tv_prayer_adv, {}), PRAYER_METHODS);
    const nowTs = Date.now();
    const timeline = buildTimeline(city, adv, nowTs);
    const next = timeline.find((p) => p.ts > nowTs);
    if (!next) {
      chrome.action.setBadgeText({ text: '' });
      return;
    }
    const diffMins = Math.max(1, Math.ceil((next.ts - nowTs) / 60000));
    const badgeText = diffMins >= 60 ? `${Math.floor(diffMins / 60)}h` : `${diffMins}m`;
    const pName = localizedPrayerName(next, lang);
    const tFormatted = formatClockTime(next.ts, city.tz, use24h, lang);

    chrome.action.setBadgeBackgroundColor({ color: '#d97706' });
    if (chrome.action.setBadgeTextColor) {
      try { chrome.action.setBadgeTextColor({ color: '#ffffff' }); } catch (e) {}
    }
    chrome.action.setBadgeText({ text: badgeText });

    let titleText = `القادمة: ${pName} (${tFormatted}) — بعد ${diffMins} دقيقة`;
    if (lang === 'en') titleText = `Next: ${pName} (${tFormatted}) — in ${diffMins} min`;
    else if (lang === 'fr') titleText = `Prochaine: ${pName} (${tFormatted}) — dans ${diffMins} min`;

    chrome.action.setTitle({ title: titleText });
  } catch (e) {
    console.warn('[New Tab Smart] Could not update the extension badge:', e);
  }
}

async function scheduleAllAlarmsNow() {
  const state = await getStateFromStorage();
  const { key: cityKey, city } = resolveActiveCity(state);
  const adv = globalThis.NEW_TAB_PRAYER_ENGINE.sanitizePrayerAdv(parseJsonSafe(state.tv_prayer_adv, {}), PRAYER_METHODS);
  const nowTs = Date.now();
  const timeline = buildTimeline(city, adv, nowTs);

  await chrome.alarms.clearAll();

  const adhanEnabled = (state.tv_adhan_enabled ?? '1') === '1';
  const notify5mEnabled = state.tv_adhan_notify === '1';
  const remindBeforeEnabled = (state.tv_remind_before ?? '1') === '1';
  const remindAfterEnabled = state.tv_remind_after == null ? true : state.tv_remind_after === '1';
  const remindHourlyEnabled = state.tv_remind_hourly === '1';

  for (const item of timeline) {
    if (item.key === 'sunrise') continue;

    if (item.ts > nowTs && (adhanEnabled || notify5mEnabled)) {
      chrome.alarms.create(`PRAYER|${cityKey}|${item.key}|${item.ts}`, { when: item.ts });
    }

    const pre5Ts = item.ts - 5 * 60 * 1000;
    if (notify5mEnabled && pre5Ts > nowTs) {
      chrome.alarms.create(`PRE5|${cityKey}|${item.key}|${item.ts}`, { when: pre5Ts });
    }

    const before15Ts = item.ts - REMIND_LEAD_MS;
    if (remindBeforeEnabled && before15Ts > nowTs) {
      chrome.alarms.create(`REMIND_BEFORE|${cityKey}|${item.key}|${item.ts}`, { when: before15Ts });
    }

    const after15Ts = item.ts + REMIND_LEAD_MS;
    if (remindAfterEnabled && after15Ts > nowTs) {
      chrome.alarms.create(`REMIND_AFTER|${cityKey}|${item.key}|${item.ts}`, { when: after15Ts });
    }
  }

  if (remindHourlyEnabled) {
    const nextHour = new Date(nowTs);
    nextHour.setMinutes(0, 2, 0);
    nextHour.setHours(nextHour.getHours() + 1);
    chrome.alarms.create('HOURLY_REMIND', {
      when: nextHour.getTime(),
      periodInMinutes: 60
    });
  }

  const focusData = parseJsonSafe(state.tv_focus_v2, null);
  if (focusData && focusData.run && focusData.run.status === 'running' && focusData.run.endTs > nowTs) {
    chrome.alarms.create(`POMODORO_DONE|${focusData.run.mode}|${focusData.run.endTs}`, {
      when: focusData.run.endTs
    });
  }

  chrome.alarms.create('BADGE_TICK', { periodInMinutes: 1 });
  await updateExtensionBadge(state);
}

// تُستدعى الجدولة من أكثر من مصدر في نفس اللحظة (تغيّر التخزين + رسالة الواجهة): نُسلسلها
// حتى لا يمسح تشغيلٌ تنبيهات تشغيلٍ آخر في منتصف العمل.
let scheduleChain = Promise.resolve();
function scheduleAllAlarms() {
  scheduleChain = scheduleChain.catch(() => {}).then(scheduleAllAlarmsNow);
  return scheduleChain;
}

chrome.alarms.onAlarm.addListener(async (alarm) => {
  try {
    const name = alarm && alarm.name || '';
    const state = await getStateFromStorage();

    if (name === 'BADGE_TICK') {
      await updateExtensionBadge(state);
      return;
    }

    const lang = ['ar', 'en', 'fr'].includes(state.tv_lang) ? state.tv_lang : 'ar';
    const use24h = state.tv_clock_24h === '1';
    const visibleTab = await hasVisibleNewTabClient();
    const { city } = resolveActiveCity(state);

    if (name.startsWith('PRAYER|')) {
      const [, , prayerKey, tsStr] = name.split('|');
      const prayerObj = PRAYERS.find((p) => p.key === prayerKey);
      const pName = localizedPrayerName(prayerObj, lang) || prayerKey;
      const tStr = formatClockTime(Number(tsStr), city.tz, use24h, lang);

      if (state.tv_adhan_last !== tsStr) {
        await chrome.storage.local.set({ tv_adhan_last: tsStr });
        const title = lang === 'en' ? `It is time for ${pName} prayer 🕋`
          : (lang === 'fr' ? `C’est l’heure de la prière d’${pName} 🕋` : `حان الآن وقت صلاة ${pName} 🕋`);
        const body = lang === 'en' ? `Hayya 'ala-s-Salah — ${city.name} (${tStr})`
          : (lang === 'fr' ? `Hayya 'ala-s-Salah — ${city.name} (${tStr})` : `حي على الصلاة — توقيت ${city.name} (${tStr})`);

        showSystemNotification(`adhan-${tsStr}`, title, body);
        if (!visibleTab && (state.tv_adhan_enabled ?? '1') === '1') {
          await playViaOffscreen({
            kind: 'ADHAN',
            source: state.tv_adhan_source || 'short',
            volume: Number(state.tv_adhan_volume ?? 80)
          });
        }
      }
      await updateExtensionBadge(state);
      return;
    }

    if (name.startsWith('PRE5|')) {
      const [, cityKey, prayerKey, tsStr] = name.split('|');
      const marker = `${cityKey}|n5|${tsStr}`;
      const prayerObj = PRAYERS.find((p) => p.key === prayerKey);
      const pName = localizedPrayerName(prayerObj, lang) || prayerKey;
      const tStr = formatClockTime(Number(tsStr), city.tz, use24h, lang);

      if (state.tv_notify_before_5m_last !== marker) {
        await chrome.storage.local.set({ tv_notify_before_5m_last: marker });
        const title = lang === 'en' ? `5 minutes left for ${pName} prayer`
          : (lang === 'fr' ? `Plus que 5 minutes avant la prière d’${pName}` : `بقيت 5 دقائق لصلاة ${pName}`);
        const body = lang === 'en' ? `Adhan at ${tStr} — Prepare for prayer.`
          : (lang === 'fr' ? `Adhan à ${tStr} — Préparez-vous pour la prière.` : `الأذان عند ${tStr} — استعد للصلاة.`);
        showSystemNotification(`pre5-${tsStr}`, title, body);
      }
      return;
    }

    if (name.startsWith('REMIND_BEFORE|') || name.startsWith('REMIND_AFTER|')) {
      const isBefore = name.startsWith('REMIND_BEFORE|');
      const [, cityKey, prayerKey, tsStr] = name.split('|');
      const marker = `${cityKey}|${tsStr}`;
      const storageKey = isBefore ? 'tv_remind_before_last' : 'tv_remind_after_last';
      const prayerObj = PRAYERS.find((p) => p.key === prayerKey);
      const pName = localizedPrayerName(prayerObj, lang) || prayerKey;

      if (state[storageKey] !== marker) {
        await chrome.storage.local.set({ [storageKey]: marker });
        let title;
        if (lang === 'en') {
          title = isBefore ? `${pName} prayer is in 15 minutes` : `15 minutes passed since ${pName} Adhan`;
        } else if (lang === 'fr') {
          title = isBefore ? `15 minutes avant la prière d’${pName}` : `15 minutes après l’Adhan d’${pName}`;
        } else {
          title = isBefore ? `اقترب وقت صلاة ${pName} (ربع ساعة)` : `مرّت ربع ساعة على أذان ${pName}`;
        }
        const msg = lang === 'en' ? 'Peace and blessings be upon Prophet Muhammad ﷺ'
          : (lang === 'fr' ? 'Paix et bénédictions sur le Prophète Mohammed ﷺ' : 'اللهم صلِّ وسلِّم على نبينا محمد ﷺ');

        showSystemNotification(`rem-${name}`, title, msg);

        if (!visibleTab) {
          await playViaOffscreen({
            kind: 'REMIND',
            tone: state.tv_remind_tone || 'salawat',
            volume: Number(state.tv_remind_volume ?? 70)
          });
        }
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
      const [, mode] = name.split('|');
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
      showSystemNotification(`pomo-${Date.now()}`, title, body);
      if (!visibleTab) {
        const focusData = parseJsonSafe(state.tv_focus_v2, null);
        const soundOn = !focusData || !focusData.cfg || focusData.cfg.sound !== false;
        if (soundOn) {
          await playViaOffscreen({ kind: 'POMODORO', volume: 80 });
        }
      }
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
  'tv_active_city', 'tv_custom_city', 'tv_prayer_adv',
  'tv_adhan_enabled', 'tv_adhan_notify',
  'tv_remind_before', 'tv_remind_after', 'tv_remind_hourly',
  'tv_focus_v2', 'tv_lang', 'tv_clock_24h'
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
