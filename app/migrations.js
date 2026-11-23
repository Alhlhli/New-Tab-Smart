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
            id: Number.isFinite(Number(st.id)) ? Number(st.id) : (id + idx + 1),
            text: String(st.text).trim(),
            done: Boolean(st.done)
          }))
      : [];
    return {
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

  function runMigrations(storeAdapter) {
    if (!storeAdapter || typeof storeAdapter.get !== 'function') {
      return { from: 0, to: 0, changed: false };
    }
    const current = parseInt(String(storeAdapter.get(SCHEMA_KEY, '1') || '1'), 10) || 1;
    if (current >= SCHEMA_VERSION) {
      return { from: current, to: current, changed: false };
    }

    let changed = false;

    if (current < 2) {
      // 1) Remove deprecated screensaver & burn-in keys
      ['tv_burn_in', 'tv_screensaver_auto_mins'].forEach((k) => {
        if (storeAdapter.get(k, null) !== null) {
          storeAdapter.remove(k);
          changed = true;
        }
      });

      // 2) Migrate saved Yemeni custom city from ummalqura to mwl
      const customCity = storeAdapter.getJSON ? storeAdapter.getJSON('tv_custom_city', null) : null;
      if (customCity && typeof customCity === 'object') {
        const isYemen = customCity.tz === 'Asia/Aden' || /اليمن|yemen/i.test(String(customCity.region || ''));
        if (isYemen && customCity.method === 'ummalqura') {
          customCity.method = 'mwl';
          storeAdapter.setJSON('tv_custom_city', customCity);
          changed = true;
        }
      }

      // 3) Normalize legacy tasks schema cleanly without losing any existing task
      const rawTasks = storeAdapter.getJSON ? storeAdapter.getJSON('tv_tasks_data', null) : null;
      if (Array.isArray(rawTasks)) {
        const normalized = rawTasks.map((t, idx) => normalizeLegacyTask(t, idx)).filter(Boolean);
        storeAdapter.setJSON('tv_tasks_data', normalized);
        changed = true;
      }

      storeAdapter.set(SCHEMA_KEY, String(SCHEMA_VERSION));
    }

    return { from: current, to: SCHEMA_VERSION, changed };
  }

  const api = Object.freeze({ SCHEMA_VERSION, SCHEMA_KEY, runMigrations, normalizeLegacyTask });
  root.NewTabMigrations = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : globalThis);
