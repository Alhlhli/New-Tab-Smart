/**
 * New Tab Smart — Background Audio Engine (Manifest V3)
 * يشغّل الأذان والتنبيهات ومؤقت التركيز في الخلفية حتى عند إغلاق جميع تبويبات الصفحة الجديدة.
 * يدعم:
 * 1) الملفات الصوتية المخصصة المحفوظة محلياً في IndexedDB (adhan-audio / remind-audio)
 * 2) النغمات المولّدة محلياً عبر WebAudio API (تعمل 100% بدون إنترنت)
 * 3) المقاطع الصوتية الجاهزة مع fallback تلقائي للنغمات المحلية عند انقطاع الإنترنت
 */

const { salawatUrl, adhanFileId, reminderFileId, fileDb, adhanTrack } = NewTabAudioFiles;

let activeAudio = null;
let activeAudioCleanup = null;
let audioCtx = null;
const activeToneNodes = new Set();

async function getAudioCtx() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    try { audioCtx = new Ctx(); } catch (e) { return null; }
  }
  if (audioCtx.state === 'suspended') {
    let timeout;
    try {
      await Promise.race([
        audioCtx.resume(),
        new Promise((resolve) => { timeout = setTimeout(resolve, 1500); })
      ]);
    } catch (error) {
      console.warn('[New Tab Smart] Could not resume background audio:', error);
    } finally {
      clearTimeout(timeout);
    }
  }
  return audioCtx.state === 'running' ? audioCtx : null;
}

function stopActiveAudio() {
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch (e) {}
    activeAudio = null;
  }
  if (activeAudioCleanup) {
    try { activeAudioCleanup(); } catch (e) {}
    activeAudioCleanup = null;
  }
  activeToneNodes.forEach((node) => {
    try { node.stop(); } catch (e) {}
  });
  activeToneNodes.clear();
}

// نغمات مولّدة محلياً عبر WebAudio API (100% أوفلاين)
async function playToneChime(variant = 1, volume = 80) {
  const ctx = await getAudioCtx();
  if (!ctx) return false;
  const master = ctx.createGain();
  master.gain.value = Math.min(1, Math.max(0.01, volume / 100));
  master.connect(ctx.destination);
  const t0 = ctx.currentTime;

  const note = (freq, start, duration, type, level) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    activeToneNodes.add(osc);
    osc.addEventListener('ended', () => activeToneNodes.delete(osc), { once: true });
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t0 + start);
    gain.gain.exponentialRampToValueAtTime(level, t0 + start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + start + duration);
    osc.connect(gain).connect(master);
    osc.start(t0 + start);
    osc.stop(t0 + start + duration + 0.05);
  };

  if (variant === 2) {
    note(494, 0.0, 0.22, 'triangle', 0.9);
    note(622, 0.3, 0.22, 'triangle', 0.9);
    note(494, 0.6, 0.3, 'triangle', 0.9);
  } else if (variant === 3) {
    note(880, 0.0, 1.1, 'sine', 0.8);
    note(1318, 0.0, 0.8, 'sine', 0.35);
    note(1760, 0.12, 0.6, 'sine', 0.2);
    note(988, 0.45, 1.0, 'sine', 0.6);
  } else if (variant === 4) {
    // نغمة روحانية هادئة خاصة بالأذان عند انقطاع الإنترنت
    note(440, 0.0, 0.9, 'sine', 0.75);
    note(554.37, 0.4, 0.9, 'sine', 0.65);
    note(659.25, 0.8, 1.4, 'sine', 0.8);
    note(880, 1.5, 1.8, 'sine', 0.7);
  } else {
    note(659, 0.0, 0.5, 'sine', 0.7);
    note(880, 0.35, 0.7, 'sine', 0.6);
  }
  return true;
}

async function playHourlyDing(volume = 70) {
  const ctx = await getAudioCtx();
  if (!ctx) return false;
  const master = ctx.createGain();
  master.gain.value = Math.min(1, Math.max(0.01, (volume / 100) * 0.7));
  master.connect(ctx.destination);
  const t0 = ctx.currentTime;
  const stroke = (freq, start, duration, type, level) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    activeToneNodes.add(osc);
    osc.addEventListener('ended', () => activeToneNodes.delete(osc), { once: true });
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t0 + start);
    gain.gain.exponentialRampToValueAtTime(level, t0 + start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + start + duration);
    osc.connect(gain).connect(master);
    osc.start(t0 + start);
    osc.stop(t0 + start + duration + 0.05);
  };
  stroke(523, 0.0, 0.28, 'sine', 0.9);
  stroke(392, 0.32, 0.65, 'sine', 0.8);
  return true;
}


async function playUrlWithFallback(url, volume, fallbackVariant = 4, release = () => {}) {
  stopActiveAudio();
  return new Promise((resolve) => {
    let audio;
    try {
      audio = new Audio(url);
    } catch (error) {
      release();
      resolve(playToneChime(fallbackVariant, volume));
      return;
    }
    let timer;
    const cleanup = () => {
      clearTimeout(timer);
      if (activeAudioCleanup !== cleanup) return;
      activeAudioCleanup = null;
      activeAudio = null;
      release();
    };
    const fallback = () => {
      if (activeAudio !== audio) return;
      cleanup();
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      resolve(playToneChime(fallbackVariant, volume));
    };
    audio.preload = 'auto';
    audio.volume = Math.min(1, Math.max(0, volume / 100));
    activeAudio = audio;
    activeAudioCleanup = cleanup;
    audio.addEventListener('ended', cleanup, { once: true });
    audio.addEventListener('error', fallback, { once: true });
    timer = setTimeout(fallback, 6000);
    audio.play().then(() => {
      clearTimeout(timer);
      if (activeAudio === audio) resolve(true);
    }).catch(fallback);
  });
}

async function playBlobWithFallback(blob, volume, fallbackVariant = 4) {
  if (!blob) {
    stopActiveAudio();
    return playToneChime(fallbackVariant, volume);
  }
  let objUrl;
  try { objUrl = URL.createObjectURL(blob); } catch (e) { return playToneChime(fallbackVariant, volume); }
  return playUrlWithFallback(objUrl, volume, fallbackVariant, () => URL.revokeObjectURL(objUrl));
}

async function executeAudioCommand(payload) {
  const { kind, source, prayer, tone, volume = 80 } = payload || {};

  if (kind === 'STOP') {
    stopActiveAudio();
    return { ok: true };
  }
  if (Number(volume) === 0) return { ok: true };

  if (kind === 'ADHAN') {
    let played;
    if (source === 'custom') {
      const blob = await fileDb.get(adhanFileId).catch(() => null);
      played = await playBlobWithFallback(blob, volume, 4);
    } else {
      played = await playUrlWithFallback(adhanTrack(source, prayer), volume, 4);
    }
    return { ok: Boolean(played) };
  }

  if (kind === 'REMIND' || kind === 'HOURLY') {
    let played = false;
    if (tone === 'custom') {
      const blob = await fileDb.get(reminderFileId).catch(() => null);
      played = await playBlobWithFallback(blob, volume, 1);
    } else if (tone === 'salawat') {
      played = await playUrlWithFallback(salawatUrl, volume, 1);
    } else if (tone === 'adhan-short') {
      played = await playUrlWithFallback(adhanTrack('short', prayer), volume, 1);
    } else if (tone === 'hourly-ding') {
      stopActiveAudio();
      played = await playHourlyDing(volume);
    } else if (tone === 'chime2') {
      stopActiveAudio();
      played = await playToneChime(2, volume);
    } else if (tone === 'chime3') {
      stopActiveAudio();
      played = await playToneChime(3, volume);
    } else {
      stopActiveAudio();
      played = await playToneChime(1, volume);
    }
    return { ok: Boolean(played) };
  }


  return { ok: false };
}

let commandQueue = Promise.resolve();
function queueAudioCommand(payload) {
  const command = commandQueue.then(() => executeAudioCommand(payload));
  commandQueue = command.then(() => undefined, () => undefined);
  return command;
}

if (typeof self !== 'undefined') {
  self.handleAudioCommand = queueAudioCommand;
}

if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (!message || message.target !== 'offscreen-audio') return undefined;
    queueAudioCommand(message.payload).then(sendResponse).catch((error) => {
      sendResponse({ ok: false, error: String(error && error.message || error) });
    });
    return true;
  });
}
