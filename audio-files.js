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

  root.NewTabAudioFiles = Object.freeze({ salawatUrl, adhanFileId, reminderFileId, fileDb, adhanTrack });
})(globalThis);
