/* Safe backup validation. This module performs no writes and is safe to test in Node. */
(function (root) {
  'use strict';

  function byteLength(value) {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(value).byteLength;
    if (typeof Blob !== 'undefined') return new Blob([value]).size;
    return unescape(encodeURIComponent(value)).length;
  }

  function validatePayload(payload, appId, allowedKeys, options = {}) {
    const maxItemBytes = Number.isFinite(options.maxItemBytes) ? options.maxItemBytes : 512 * 1024;
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) throw new Error('invalid-payload');
    if (payload.app !== appId) throw new Error('wrong-app');
    if (![1, 2].includes(payload.version)) throw new Error('unsupported-version');
    if (payload.version === 2 && payload.schemaVersion !== 2) throw new Error('unsupported-schema');
    if (!payload.data || typeof payload.data !== 'object' || Array.isArray(payload.data)) throw new Error('invalid-data');

    const updates = {};
    const allowed = new Set(allowedKeys);
    for (const key of allowed) {
      if (!Object.prototype.hasOwnProperty.call(payload.data, key)) continue;
      const value = payload.data[key];
      if (typeof value !== 'string') throw new Error(`invalid-value:${key}`);
      if (byteLength(value) > maxItemBytes) throw new Error(`oversize-value:${key}`);
      updates[key] = value;
    }
    if (Object.keys(updates).length === 0) throw new Error('empty-backup');
    return updates;
  }

  const api = Object.freeze({ validatePayload, byteLength });
  root.NewTabBackup = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : globalThis);
