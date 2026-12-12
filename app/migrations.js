/* Schema Migrations: Zero-data-loss idempotent upgrades from legacy v1 to v2. Safe to test in Node. */
(function (root) {
  'use strict';

  const SCHEMA_VERSION = 2;
  const SCHEMA_KEY = 'tv_schema_version';
  const VALID_PRIORITIES = new Set(['high', 'medium', 'normal']);

  function normalizeLegacyTask(raw, fallbackIdx) {
    if (!raw || typeof raw !== 'object') return null;
    const text = typeof raw.text === 'string' ? raw.text.trim() : '';
    if (!text) return null;
    const id = Number.isFinite(Number(raw.id)) ? Number(raw.id) : (Date.now() + fallbackIdx);
    const subtasks = Array.isArray(raw.subtasks)
      ? raw.subtasks
          .filter((st) => st && typeof st.text === 'string' && st.text.trim())
          .map((st, idx) => ({
            ...st,
            id: Number.isFinite(Number(st.id)) ? Number(st.id) : (id + idx + 1),
            text: String(st.text).trim(),
            done: Boolean(st.done)
          }))
      : [];
    return {
      ...raw,
      id,
      text,
      done: Boolean(raw.done),
      priority: VALID_PRIORITIES.has(raw.priority) ? raw.priority : 'normal',
      daily: Boolean(raw.daily),
      dueDate: typeof raw.dueDate === 'string' ? raw.dueDate.trim() : '',
      dueTime: typeof raw.dueTime === 'string' ? raw.dueTime.trim() : '',
      note: typeof raw.note === 'string' ? raw.note.trim() : '',
      subtasks
    };
  }

  function normalizeLegacyCity(city) {
    if (city?.method !== 'ummalqura') return city;
    const isYemen = city.tz === 'Asia/Aden' || /اليمن|yemen/i.test(String(city.region || ''));
    return isYemen ? { ...city, method: 'mwl' } : city;
  }

  async function runMigrations(storeAdapter) {
    const current = parseInt(String(storeAdapter.get(SCHEMA_KEY, '1') || '1'), 10) || 1;
    if (current >= SCHEMA_VERSION) {
      return { from: current, to: current, changed: false };
    }

    const deprecated = ['tv_burn_in', 'tv_screensaver_auto_mins'].filter((key) => storeAdapter.get(key) !== null);
    if (deprecated.length && !await storeAdapter.removeMany(deprecated)) {
      throw new Error('Could not remove deprecated settings');
    }

    const updates = { [SCHEMA_KEY]: String(SCHEMA_VERSION) };
    const customCity = storeAdapter.getJSON('tv_custom_city', null);
    const city = normalizeLegacyCity(customCity);
    if (city !== customCity) updates.tv_custom_city = JSON.stringify(city);

    const rawTasks = storeAdapter.getJSON('tv_tasks_data', null);
    if (Array.isArray(rawTasks)) {
      updates.tv_tasks_data = JSON.stringify(rawTasks.map(normalizeLegacyTask).filter(Boolean));
    }
    await storeAdapter.setMany(updates);
    const changed = deprecated.length > 0 || Object.keys(updates).length > 1;
    return { from: current, to: SCHEMA_VERSION, changed };
  }

  const api = Object.freeze({ SCHEMA_VERSION, SCHEMA_KEY, runMigrations, normalizeLegacyTask, normalizeLegacyCity });
  root.NewTabMigrations = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : globalThis);
