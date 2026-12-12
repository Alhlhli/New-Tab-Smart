(function (root) {
  'use strict';

  const defaults = Object.freeze({
    focus: 25, short: 5, long: 15, rounds: 4, autoStart: false, titleTime: true, dimRest: true
  });
  const maximum = { focus: 180, short: 60, long: 90, rounds: 12 };

  function clamp(key, input) {
    const value = Math.round(Number(input));
    return Number.isFinite(value) ? Math.min(maximum[key], Math.max(1, value)) : defaults[key];
  }

  function createRun(cfg, previous, mode, round, now = Date.now()) {
    const measured = new Date(now);
    const month = String(measured.getMonth() + 1).padStart(2, '0');
    const date = String(measured.getDate()).padStart(2, '0');
    const day = `${measured.getFullYear()}-${month}-${date}`;
    const sameDay = previous?.day === day;
    const duration = clamp(mode, cfg[mode]) * 60000;
    return {
      mode, round, status: 'idle', endTs: 0, remainingMs: duration, totalMs: duration, day,
      doneToday: sameDay ? Number(previous.doneToday) || 0 : 0,
      doneMinutes: sameDay ? Number(previous.doneMinutes) || 0 : 0
    };
  }

  function finish(cfg, run, skipped, now = Date.now()) {
    const rounds = clamp('rounds', cfg.rounds);
    const round = Math.min(rounds, Math.max(1, Number(run.round) || 1));
    const mode = run.mode === 'focus' ? (round >= rounds ? 'long' : 'short') : 'focus';
    const nextRound = run.mode === 'short' ? Math.min(rounds, round + 1) : (run.mode === 'long' ? 1 : round);
    const next = createRun(cfg, run, mode, nextRound, now);
    if (run.mode === 'focus' && !skipped) {
      next.doneToday++;
      next.doneMinutes += Math.round((Number(run.totalMs) || clamp('focus', cfg.focus) * 60000) / 60000);
    }
    if (cfg.autoStart === true && !skipped) {
      next.status = 'running';
      next.endTs = now + next.remainingMs;
    }
    return next;
  }

  root.NewTabFocus = Object.freeze({ defaults, clamp, createRun, finish });
})(globalThis);
