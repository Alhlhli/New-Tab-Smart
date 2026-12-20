(function (root) {
  'use strict';

  const shortTracks = Object.freeze([
    'https://file.garden/an5JdIrGtwwEoiH6/tab/adhan1.mp3',
    'https://file.garden/an5JdIrGtwwEoiH6/tab/adhan2.mp3',
    'https://file.garden/an5JdIrGtwwEoiH6/tab/adhan3.mp3',
    'https://file.garden/an5JdIrGtwwEoiH6/tab/adhan4.mp3',
    'https://download.tvquran.com/download/TvQuran.com__Athan/TvQuran.com__01.athan.mp3#t=0,8'
  ]);
  const fullTracks = Object.freeze([
    'https://download.tvquran.com/download/TvQuran.com__Athan/TvQuran.com__08.athan.mp3',
    'https://download.tvquran.com/download/TvQuran.com__Athan/TvQuran.com__05.athan.mp3',
    'https://download.tvquran.com/download/TvQuran.com__Athan/TvQuran.com__06.athan.mp3',
    'https://download.tvquran.com/download/TvQuran.com__Athan/TvQuran.com__02.athan.mp3',
    'https://download.tvquran.com/download/TvQuran.com__Athan/TvQuran.com__01.athan.mp3'
  ]);
  const salawatUrl = 'https://file.garden/an5JdIrGtwwEoiH6/tab/sly.m4a';
  const adhanFileId = 'adhan-audio';
  const reminderFileId = 'remind-audio';

  function openFiles() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('smart-newtab', 1);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains('files')) request.result.createObjectStore('files');
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async function run(mode, operation) {
    const db = await openFiles();
    try {
      return await new Promise((resolve, reject) => {
        const transaction = db.transaction('files', mode);
        const request = operation(transaction.objectStore('files'));
        transaction.oncomplete = () => resolve(request.result);
        transaction.onabort = () => reject(transaction.error || new Error('Audio file transaction aborted'));
      });
    } finally {
      db.close();
    }
  }

  const fileDb = Object.freeze({
    async get(id) {
      const record = await run('readonly', (files) => files.get(id));
      if (record instanceof Blob) return record;
      return record?.buffer ? new Blob([record.buffer], { type: record.type || 'audio/mpeg' }) : null;
    },
    async put(id, blob) {
      // Firefox stores the bytes separately from the File metadata.
      const buffer = await blob.arrayBuffer();
      return run('readwrite', (files) => files.put({
        buffer, type: blob.type || 'audio/mpeg', name: blob.name || ''
      }, id));
    },
    remove: (id) => run('readwrite', (files) => files.delete(id)),
    clear: () => run('readwrite', (files) => files.clear())
  });

  const adhanPrayers = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

  function adhanTrack(source, prayer) {
    const tracks = source === 'full' ? fullTracks : shortTracks;
    return tracks[Math.max(0, adhanPrayers.indexOf(prayer))];
  }

  function playChime(ctx, variant, volume, activeToneNodes) {
    if (!ctx) return false;
    const master = ctx.createGain();
    master.gain.value = Math.min(1, Math.max(0, volume / 100));
    master.connect(ctx.destination);
    const t0 = ctx.currentTime + 0.04;
  
    const note = (freq, start, duration, type, level) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      activeToneNodes?.add(osc);
      if (activeToneNodes) osc.addEventListener('ended', () => activeToneNodes.delete(osc), { once: true });
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t0 + start);
      gain.gain.exponentialRampToValueAtTime(level, t0 + start + 0.03);
      if (variant === 2) gain.gain.setValueAtTime(level * 0.65, t0 + start + 0.10);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + start + duration);
      osc.connect(gain).connect(master);
      osc.start(t0 + start);
      osc.stop(t0 + start + duration + 0.05);
    };
  
    if (variant === 'hourly') {
      note(523, 0, 0.28, 'sine', 0.63);
      note(392, 0.32, 0.65, 'sine', 0.56);
    } else if (variant === 2) {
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

  root.NewTabAudioFiles = Object.freeze({ playChime, salawatUrl, adhanFileId, reminderFileId, fileDb, adhanTrack });
})(globalThis);
