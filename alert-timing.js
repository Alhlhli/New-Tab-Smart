(function (root) {
  'use strict';

  const minute = 60000;
  const lifetime = 2 * minute;
  const settingsKey = 'tv_alerts_enabled';
  const prayerOffsets = Object.freeze({ PRAYER: 0, PRE5: -5 * minute, REMIND_BEFORE: -15 * minute, REMIND_AFTER: 15 * minute });

  function isFresh(due, now = Date.now()) {
    return Number.isFinite(due) && now >= due && now - due < lifetime;
  }

  function isPrayerReminderFresh(due, now = Date.now()) {
    return Number.isFinite(due) && now >= due && now - due <= 10 * minute;
  }

  function alarmDue(name, scheduled) {
    const [type, , , timestamp] = name.split('|');
    if (Object.prototype.hasOwnProperty.call(prayerOffsets, type)) return Number(timestamp) + prayerOffsets[type];
    if (type === 'POMODORO_DONE') return Number(name.split('|')[2]);
    return scheduled;
  }

  function notificationDue(id) {
    const simple = /^(adhan|pre5|pomo|smart-newtab)-(\d+)$/.exec(id);
    if (simple) return Number(simple[2]) + (simple[1] === 'pre5' ? prayerOffsets.PRE5 : 0);
    if (/^rem-REMIND_(?:BEFORE|AFTER)\|/.test(id)) return alarmDue(id.slice(4));
    return NaN;
  }

  root.NewTabAlertTiming = Object.freeze({ settingsKey, isFresh, isPrayerReminderFresh, alarmDue, notificationDue });
})(globalThis);
