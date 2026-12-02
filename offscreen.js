/**
 * New Tab Smart v2.2.0 — Offscreen Audio Engine (Manifest V3)
 * يشغّل الأذان والتنبيهات ومؤقت التركيز في الخلفية حتى عند إغلاق جميع تبويبات الصفحة الجديدة.
 * يدعم:
 * 1) الملفات الصوتية المخصصة المحفوظة محلياً في IndexedDB (adhan-audio / remind-audio)
 * 2) النغمات المولّدة محلياً عبر WebAudio API (تعمل 100% بدون إنترنت)
 * 3) المقاطع الصوتية الجاهزة مع fallback تلقائي للنغمات المحلية عند انقطاع الإنترنت
 */

const ADHAN_SHORT_TRACKS = [
  'https://file.garden/an5JdIrGtwwEoiH6/tab/adhan1.mp3',
  'https://file.garden/an5JdIrGtwwEoiH6/tab/adhan2.mp3',
  'https://file.garden/an5JdIrGtwwEoiH6/tab/adhan3.mp3',
  'https://file.garden/an5JdIrGtwwEoiH6/tab/adhan4.mp3'
];

const ADHAN_FULL_TRACKS = [
  'https://download.tvquran.com/download/TvQuran.com__Athan/TvQuran.com__08.athan.mp3',
  'https://download.tvquran.com/download/TvQuran.com__Athan/TvQuran.com__05.athan.mp3'
];

const SALAWAT_AUDIO_URL = 'https://file.garden/an5JdIrGtwwEoiH6/tab/sly.m4a';

let activeAudio = null;
let activeAudioCleanup = null;
let audioCtx = null;
const activeToneNodes = new Set();

function getAudioCtx() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    try { audioCtx = new Ctx(); } catch (e) { return null; }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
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

// قراءة الملف المخصص من قاعدة IndexedDB المشتركة مع صفحة التبويب (متوافق مع Firefox و Chrome)
function getCustomBlobFromIndexedDB(fileId) {
  return new Promise((resolve) => {
    try {
      const request = indexedDB.open('smart-newtab', 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains('files')) {
          request.result.createObjectStore('files');
        }
      };
      request.onsuccess = () => {
        const db = request.result;
        try {
          const tx = db.transaction('files', 'readonly');
          const req = tx.objectStore('files').get(fileId);
          tx.oncomplete = () => {
            db.close();
            const val = req.result;
            if (!val) return resolve(null);
            if (val instanceof Blob) return resolve(val);
            if (val && val.buffer) {
              return resolve(new Blob([val.buffer], { type: val.type || 'audio/mpeg' }));
            }
            resolve(null);
          };
          tx.onerror = tx.onabort = () => { db.close(); resolve(null); };
        } catch (err) {
          db.close();
          resolve(null);
        }
      };
      request.onerror = () => resolve(null);
    } catch (e) {
      resolve(null);
    }
  });
}

// نغمات مولّدة محلياً عبر WebAudio API (100% أوفلاين)
function playToneChime(variant = 1, volume = 80) {
  const ctx = getAudioCtx();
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

function playHourlyDing(volume = 70) {
  const ctx = getAudioCtx();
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

function playFocusEndTone(volume = 80) {
  const ctx = getAudioCtx();
  if (!ctx) return false;
  const master = ctx.createGain();
  master.gain.value = Math.min(1, Math.max(0.01, (volume / 100) * 0.85));
  master.connect(ctx.destination);
  const t0 = ctx.currentTime;
  const chime = (freq, start, duration, type, level) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    activeToneNodes.add(osc);
    osc.addEventListener('ended', () => activeToneNodes.delete(osc), { once: true });
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t0 + start);
    gain.gain.exponentialRampToValueAtTime(level, t0 + start + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + start + duration);
    osc.connect(gain).connect(master);
    osc.start(t0 + start);
    osc.stop(t0 + start + duration + 0.05);
  };
  chime(587.33, 0.0, 0.32, 'triangle', 0.65);
  chime(739.99, 0.14, 0.36, 'sine', 0.7);
  chime(880.0, 0.28, 0.45, 'sine', 0.75);
  chime(1174.66, 0.44, 0.95, 'sine', 0.85);
  return true;
}

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

async function playUrlWithFallback(url, volume, fallbackVariant = 4) {
  stopActiveAudio();
  return new Promise((resolve) => {
    let settled = false;
    const fallback = (audio) => {
      if (audio && activeAudio !== audio) return;
      if (audio) activeAudio = null;
      const played = playToneChime(fallbackVariant, volume);
      if (!settled) { settled = true; resolve(played); }
    };
    try {
      const audio = new Audio(url);
      audio.preload = 'auto';
      audio.volume = Math.min(1, Math.max(0, volume / 100));
      activeAudio = audio;
      audio.addEventListener('error', () => fallback(audio), { once: true });
      audio.addEventListener('ended', () => {
        if (activeAudio === audio) activeAudio = null;
      }, { once: true });
      audio.play().then(() => {
        if (!settled) { settled = true; resolve(true); }
      }).catch(() => fallback(audio));
    } catch (e) {
      fallback(null);
    }
  });
}

async function playBlobWithFallback(blob, volume, fallbackVariant = 4) {
  stopActiveAudio();
  if (!blob) return playToneChime(fallbackVariant, volume);
  let objUrl;
  try { objUrl = URL.createObjectURL(blob); } catch (e) { return playToneChime(fallbackVariant, volume); }
  return new Promise((resolve) => {
    let settled = false;
    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      URL.revokeObjectURL(objUrl);
      if (activeAudioCleanup === cleanup) activeAudioCleanup = null;
    };
    let audio;
    try { audio = new Audio(objUrl); } catch (e) {
      URL.revokeObjectURL(objUrl);
      resolve(playToneChime(fallbackVariant, volume));
      return;
    }
    audio.volume = Math.min(1, Math.max(0, volume / 100));
    activeAudio = audio;
    activeAudioCleanup = cleanup;
    const fallback = () => {
      if (activeAudio !== audio) return;
      activeAudio = null;
      cleanup();
      const played = playToneChime(fallbackVariant, volume);
      if (!settled) { settled = true; resolve(played); }
    };
    audio.addEventListener('ended', () => {
      cleanup();
      if (activeAudio === audio) activeAudio = null;
    }, { once: true });
    audio.addEventListener('error', fallback, { once: true });
    audio.play().then(() => {
      if (!settled) { settled = true; resolve(true); }
    }).catch(fallback);
  });
}

async function handleAudioCommand(payload) {
  const { kind, source, tone, volume = 80 } = payload || {};

  if (kind === 'STOP') {
    stopActiveAudio();
    return { ok: true };
  }

  if (kind === 'ADHAN') {
    let played;
    if (source === 'custom') {
      const blob = await getCustomBlobFromIndexedDB('adhan-audio');
      played = await playBlobWithFallback(blob, volume, 4);
    } else if (source === 'full') {
      played = await playUrlWithFallback(randomItem(ADHAN_FULL_TRACKS), volume, 4);
    } else {
      played = await playUrlWithFallback(randomItem(ADHAN_SHORT_TRACKS), volume, 4);
    }
    return { ok: Boolean(played) };
  }

  if (kind === 'REMIND' || kind === 'HOURLY') {
    let played = false;
    if (tone === 'custom') {
      const blob = await getCustomBlobFromIndexedDB('remind-audio');
      played = await playBlobWithFallback(blob, volume, 1);
    } else if (tone === 'salawat') {
      played = await playUrlWithFallback(SALAWAT_AUDIO_URL, volume, 1);
    } else if (tone === 'adhan-short') {
      played = await playUrlWithFallback(randomItem(ADHAN_SHORT_TRACKS), volume, 1);
    } else if (tone === 'hourly-ding') {
      stopActiveAudio();
      played = playHourlyDing(volume);
    } else if (tone === 'chime2') {
      stopActiveAudio();
      played = playToneChime(2, volume);
    } else if (tone === 'chime3') {
      stopActiveAudio();
      played = playToneChime(3, volume);
    } else {
      stopActiveAudio();
      played = playToneChime(1, volume);
    }
    return { ok: Boolean(played) };
  }

  if (kind === 'POMODORO') {
    stopActiveAudio();
    return { ok: Boolean(playFocusEndTone(volume)) };
  }

  return { ok: false };
}

// إتاحة المحرك الصوتي مباشرة لصفحة الخلفية في Firefox (Background Event Page)
if (typeof self !== 'undefined') {
  self.handleAudioCommand = handleAudioCommand;
}

if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
  let commandQueue = Promise.resolve();
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (!message || message.target !== 'offscreen-audio') return undefined;
    const command = commandQueue.catch(() => {}).then(() => handleAudioCommand(message.payload));
    commandQueue = command.then(() => undefined, () => undefined);
    command.then(sendResponse).catch((error) => {
      sendResponse({ ok: false, error: String(error && error.message || error) });
    });
    return true;
  });
}
