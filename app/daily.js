/* Civil dates follow the selected city. Individual marks stay outside sync and exports. */
const dailyTools = (() => {
  const logKey = 'tv_prayer_log_enabled';
  const eventKey = 'tv_occasion_reminders';
  const prefix = 'tv_prayer_mark_';
  const prayers = PRAYERS.filter(prayer => prayer.key !== 'sunrise');
  const statuses = { done: 'تم أداؤها', missed: 'فاتت', '': 'غير مسجلة' };
  let signature = '';
  let days = [];

  function occasionNames(month, day) {
    const names = [];
    if (month === 12 && day <= 10) names.push('العشر من ذي الحجة');
    if (month === 12 && day === 9) names.unshift('يوم عرفة');
    if (month === 12 && day === 10) names.unshift('عيد الأضحى');
    if (month === 10 && day === 1) names.push('عيد الفطر');
    if (month === 1 && day === 10) names.push('عاشوراء');
    if (day >= 13 && day <= 15) names.push('الأيام البيض');
    return names;
  }

  const delayKey = 'tv_prayer_mark_delay';
  const promptKey = 'tv_prayer_mark_prompt';
  const seenKey = 'tv_prayer_mark_seen';
  const groups = [
    ['mode', 'طريقة الصلاة', ['جماعة', 'جماعة متأخرة', 'فرادى']],
    ['timing', 'وقت الأداء', ['أول الوقت', 'منتصف الوقت', 'آخر الوقت']],
    ['place', 'مكان الصلاة', ['بالمسجد', 'بالعمل', 'بالبيت']]
  ];
  const weights = [9, 3, 1];
  const prayerMax = groups.length * Math.max(...weights);
  const dayMax = prayers.length * prayerMax;
  const enabled = () => store.get(logKey, '1') === '1';
  const isDuha = prayer => prayer.key === 'sunrise';
  const markKey = (day, prayer) => prefix + day + '_' + (isDuha(prayer) ? 'duha' : prayer.key);
  const delay = () => Math.min(180, Math.max(0, parseInt(store.get(delayKey, '30'), 10) || 0));
  let editing, prompt, todayTimes, previousIsha, scheduleId;
  const label = (prayer, day) => isDuha(prayer) ? tr('صلاة الضحى')
    : displayPrayerName(prayer, new Date(day + 'T12:00:00Z').getUTCDay());
  const stateLabel = (prayer, status) => tr(isDuha(prayer) && status === 'missed' ? 'لم أؤدّها' : statuses[status]);

  function times(date) {
    return computePrayerTimes(date.getFullYear(), date.getMonth() + 1, date.getDate(), citiesDatabase[activeCityKey]);
  }

  // Keep recent claims across tabs and restarts. Version 2.6.0 stored a single key.
  async function claimPrompt(due) {
    const claim = async () => {
      const saved = hasChromeStorage ? await chromeStorageCall('get', [seenKey, due.key]) : null;
      if (document.hidden || prompt !== due || (saved ? saved[due.key] : store.get(due.key))) return false;
      const raw = saved ? saved[seenKey] : store.get(seenKey);
      const seen = raw?.startsWith('[') ? JSON.parse(raw) : raw ? [raw] : [];
      if (seen.includes(due.key)) return false;
      seen.push(due.key);
      return store.setMany({[seenKey]: JSON.stringify(seen.slice(-7 * prayers.length))});
    };
    try { return await (navigator.locks ? navigator.locks.request(seenKey, claim) : claim()); }
    catch { return false; }
  }

  function readMark(day, prayer) {
    const key = markKey(day, prayer);
    const value = store.get(key);
    if (value === 'done' || value === 'missed') return {status: value};
    const record = store.getJSON(key);
    return record?.status === 'done' ? record : {status: ''};
  }

  // Legacy yes/no entries have no detail. Never infer points for them.
  function points(record) {
    let score = 0;
    for (const [field,, options] of groups) {
      const index = record[field];
      if (!Number.isInteger(index) || !options[index]) return 0;
      score += weights[index];
    }
    return score;
  }

  function scoreFor(day) {
    return prayers.reduce((sum, prayer) => sum + points(readMark(day, prayer)), 0);
  }

  function renderTotals() {
    const totals = {done: 0, missed: 0, '': 0};
    for (const date of days) {
      for (const prayer of prayers) totals[readMark(localDateKey(date), prayer).status]++;
    }
    $('logTotals').replaceChildren();
    for (const [key, text] of Object.entries(statuses)) {
      const stat = document.createElement('span');
      stat.textContent = tr(text) + ' · ' + totals[key];
      $('logTotals').append(stat);
    }
  }

  function renderDay() {
    const day = $('logDate').value;
    for (const prayer of PRAYERS) {
      let row = $('mark-' + prayer.key);
      if (!row) {
        row = document.createElement('button');
        row.id = 'mark-' + prayer.key;
        row.className = 'daily-option';
        row.type = 'button';
        row.onclick = () => editMark($('logDate').value, prayer, row);
        $('logPrayers').append(row);
      }
      const record = readMark(day, prayer);
      row.dataset.status = record.status;
      row.disabled = day === localDateKey(days[0]) && todayTimes[prayer.key] > Date.now();
      const name = document.createElement('strong');
      name.textContent = label(prayer, day);
      const status = document.createElement('span');
      status.textContent = row.disabled ? tr('لم يحن وقتها') : stateLabel(prayer, record.status);
      row.replaceChildren(name, status);
      const score = points(record);
      if (score) {
        const info = document.createElement('small');
        info.textContent = groups.map(([key,, choices]) => tr(choices[record[key]])).join(' · ');
        status.append(info);
        const badge = document.createElement('b');
        badge.dir = 'ltr';
        badge.textContent = score + '/' + prayerMax;
        row.append(badge);
      }
    }
    $('dayScore').value = scoreFor(day);
    renderTotals();
  }

  function showLog() {
    if (!enabled()) return;
    refresh();
    $('logDate').selectedIndex = 0;
    renderDay();
    $('prayerLog').showModal();
  }

  function makeGrid() {
    for (const [key, title, choices] of groups) {
      const group = document.createElement('fieldset');
      const legend = document.createElement('legend');
      legend.textContent = title;
      group.append(legend);
      choices.forEach((text, index) => {
        const option = document.createElement('label');
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = key;
        radio.value = index;
        radio.required = true;
        const caption = document.createElement('span');
        caption.textContent = text;
        const weight = document.createElement('b');
        weight.textContent = weights[index];
        option.append(radio, caption, weight);
        group.append(option);
      });
      $('markGroups').append(group);
    }
  }

  function selection() {
    const record = {status:'done'};
    for (const [key] of groups) {
      const value = $('prayerChoices').elements[key].value;
      if (value === '') return null;
      record[key] = Number(value);
    }
    return record;
  }

  function previewScore() {
    const record = selection();
    $('markDone').disabled = !editing.duha && !record;
    $('prayerScore').value = (record ? points(record) : '—') + ' / ' + prayerMax;
  }

  function positionEditor() {
    const editor = $('prayerEditor');
    if (!editing || !editor.open) return;
    if (!editing.anchor.isConnected) {
      const card = $('prayersRowGrid').querySelector('[data-prayer="' + editing.prayer.key + '"]');
      if (!card) return;
      editing.anchor = card;
    }
    const {left, top, width, height} = editing.anchor.getBoundingClientRect();
    const clamp = (center, size, limit) => Math.max(8, Math.min(center - size / 2, limit - size - 8)) + 'px';
    editor.style.left = clamp(left + width / 2, editor.offsetWidth, document.documentElement.clientWidth);
    editor.style.top = clamp(top + height / 2, editor.offsetHeight, innerHeight);
  }

  function editMark(day, prayer, anchor) {
    const editor = $('prayerEditor');
    if (!enabled() || editor.open) return;
    const record = readMark(day, prayer);
    const duha = isDuha(prayer);
    editing = {key:markKey(day, prayer), anchor, duha, day, prayer};
    $('editorPrayer').textContent = label(prayer, day) + ' · ' + day;
    const form = $('prayerChoices');
    form.reset();
    $('markGroups').hidden = $('scorePreview').hidden = duha;
    for (const group of $('markGroups').children) group.disabled = duha;
    for (const [key] of groups) {
      if (Number.isInteger(record[key])) form.elements[key].value = String(record[key]);
    }
    $('editorHint').textContent = tr(duha ? 'هل أديت صلاة الضحى؟' : 'اختر خياراً واحداً من كل صف لتسجيل الصلاة.');
    $('markDone').textContent = tr(duha ? 'نعم' : 'تم أداؤها');
    $('markMissed').textContent = tr(duha ? 'لا' : 'فاتت');
    $('markClear').hidden = !record.status;
    previewScore();
    editor.showModal();
    positionEditor();
  }

  async function saveMark(status) {
    if (!editing || editing.saving || !enabled()) return;
    const target = editing;
    let value = status;
    if (status === 'done' && !target.duha) {
      const record = selection();
      if (!record) return;
      value = JSON.stringify(record);
    }
    target.saving = true;
    try {
      if (value) await store.setMany({[target.key]: value});
      else if (!await store.remove(target.key)) return;
    } catch { return; }
    finally { target.saving = false; }
    if (target === editing) $('prayerEditor').close();
    refresh(new Date(), true);
  }

  const promptLabel = due => tr('هل أديت هذه الصلاة؟') + ' · ' + label(due.prayer, due.day);

  function updateTiles(ts) {
    const active = enabled();
    let due;
    const day = localDateKey(days[0]);
    const wait = delay() * 60000;
    if (active) {
      const score = scoreFor(day) + '/' + dayMax;
      $('todayPoints').textContent = score;
      $('openPrayerLog').setAttribute('aria-label', tr('متابعة الصلوات') + ' · ' + score);
    }
    if (active && ts < todayTimes.fajr && ts >= previousIsha + wait && ts < previousIsha + wait + 600000) {
      const prayer = prayers.at(-1);
      const yesterday = localDateKey(days[1]);
      if (!readMark(yesterday, prayer).status) due = {day:yesterday, prayer, key:markKey(yesterday, prayer)};
    }
    for (const tile of $('prayersRowGrid').children) {
      const index = PRAYERS.findIndex(p => p.key === tile.dataset.prayer);
      const prayer = PRAYERS[index];
      if (!prayer) continue;
      const start = todayTimes[prayer.key];
      const end = todayTimes[PRAYERS[index + 1]?.key] ?? Infinity;
      const allowed = active && ts >= start;
      if (allowed) {
        const state = readMark(day, prayer).status;
        tile.dataset.mark = state;
        tile.setAttribute('role', 'button');
        tile.tabIndex = 0;
        tile.title = label(prayer, day) + ' · ' + stateLabel(prayer, state);
        tile.setAttribute('aria-label', tile.title + ' · ' + tile.querySelector('.pt-time').textContent);
        if (!isDuha(prayer) && !state && ts >= start + wait && ts < Math.min(end, start + wait + 600000)) {
          due = {day, prayer, key: markKey(day, prayer)};
        }
      } else if (tile.hasAttribute('data-mark')) {
        for (const attr of ['data-mark','role','tabindex','title','aria-label']) tile.removeAttribute(attr);
      }
    }
    if (!due || !$('logPrompt').checked || document.hidden) {
      $('prayerPrompt').hidden = true;
      prompt = null;
    } else if (due.key === prompt?.key) {
      if (!$('prayerPrompt').hidden) $('promptPrayer').textContent = promptLabel(due);
    } else if (!hasOpenModalOrPopover()) {
      prompt = due;
      $('prayerPrompt').hidden = true;
      claimPrompt(due).then(claimed => {
        if (!claimed || prompt !== due || document.hidden || readMark(due.day, due.prayer).status) return;
        $('promptPrayer').textContent = promptLabel(due);
        $('prayerPrompt').hidden = false;
      });
    }
  }

  function activateTile(event) {
    const tile = event.target.closest('[data-mark]');
    if (!tile || !enabled()) return;
    if (event.type === 'keydown' && ![' ', 'Enter'].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    refresh();
    if (tile.hasAttribute('data-mark')) editMark(localDateKey(days[0]), PRAYERS.find(p => p.key === tile.dataset.prayer), tile);
  }

  function refresh(now = new Date(), force = false) {
    const active = enabled();
    const events = store.get(eventKey) === '1';
    if (!active && !events && !force) return;
    const city = citiesDatabase[activeCityKey];
    const schedule = [activeCityKey, city.lat, city.lon, city.tz, prayerAdvSig].join('|');
    const key = [Math.floor(now.getTime() / 60000), schedule, I18N.lang(), hijriShiftMs(), prayerRowSignature].join('|');
    if (!force && key === signature) return;
    signature = key;
    const {year, month, day} = zonedDate(city.tz, now.getTime());
    const civil = offset => new Date(year, month - 1, day + offset, 12);
    $('openPrayerLog').hidden = !active;
    if (!active) {
      $('prayerEditor').close();
      $('prayerLog').close();
    }
    if (active && (force || schedule !== scheduleId || !days.length || localDateKey(days[0]) !== localDateKey(civil(0)))) {
      const previous = $('logDate').selectedIndex > 0 ? $('logDate').value : '';
      days = Array.from({length: 7}, (_, i) => civil(-i));
      const format = new Intl.DateTimeFormat(I18N.locale(), {weekday:'long', day:'numeric', month:'short'});
      $('logDate').replaceChildren(...days.map(date => new Option(format.format(date), localDateKey(date))));
      if (days.some(date => localDateKey(date) === previous)) $('logDate').value = previous;
      todayTimes = times(days[0]);
      previousIsha = times(days[1]).isha;
      scheduleId = schedule;
    }
    if (days.length) updateTiles(now.getTime());
    if ($('prayerLog').open || (force && active && $('logPrayers').children.length)) renderDay();
    const badge = $('occasionNotice');
    let message = '';
    if (events && hijriNumericFormatter) {
      const evening = now.getTime() >= computePrayerTimes(year, month, day, city).maghrib;
      const parts = hijriParts(civil(evening ? 1 : 0));
      const names = occasionNames(parts.month, parts.day);
      if (names.length) message = tr(evening ? 'غداً' : 'اليوم') + ' · ' + names.map(tr).join(' · ');
    }
    badge.hidden = !message;
    if (badge.textContent !== message) badge.textContent = message;
    if (message && !document.hidden && alertsEnabled() && !$('quickGuide').open && $('prayerNoticeBanner').classList.contains('hidden')) {
      const stamp = localDateKey(civil(0));
      if (store.get('tv_occasion_seen') !== stamp) {
        store.set('tv_occasion_seen', stamp);
        showNoticeToast(message, 'fa-calendar-check');
      }
    }
  }

  function setup() {
    $('dayMax').textContent = dayMax;
    makeGrid();
    const settings = {enablePrayerLog: logKey, enableOccasions: eventKey, logPrompt: promptKey, logDelay: delayKey};
    const sync = () => {
      const active = enabled();
      $('enablePrayerLog').checked = $('guideLog').checked = active;
      $('logOptions').hidden = !active;
      $('logDelay').value = delay();
      $('logPrompt').checked = store.get(promptKey, '1') === '1';
      $('enableOccasions').checked = store.get(eventKey) === '1';
      refresh(new Date(), true);
    };
    for (const [id, key] of Object.entries(settings)) {
      const field = $(id);
      field.onchange = async () => {
        if (!field.reportValidity()) return;
        const value = field.type === 'checkbox' ? Number(field.checked) : field.value;
        try { await store.setMany({[key]: value}); }
        catch { /* The storage layer reports write failures. */ }
        finally { sync(); }
      };
    }
    $('logDelay').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };
    $('openPrayerLog').onclick = showLog;
    $('logDate').onchange = renderDay;
    $('prayerEditor').onclick = e => {
      if (e.target !== $('prayerEditor')) return;
      const rect = e.target.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) e.target.close();
    };
    $('prayerChoices').onchange = previewScore;
    $('prayerChoices').onsubmit = e => { e.preventDefault(); saveMark('done'); };
    $('markMissed').onclick = () => saveMark('missed');
    $('markClear').onclick = () => saveMark('');
    $('prayersRowGrid').addEventListener('click', activateTile);
    $('prayersRowGrid').addEventListener('keydown', activateTile);
    $('promptPrayer').onclick = () => { refresh(); if (prompt) editMark(prompt.day, prompt.prayer, $('promptPrayer')); };
    $('dismissPrayer').onclick = () => { $('prayerPrompt').hidden = true; };
    window.addEventListener('resize', positionEditor);
    const observer = new ResizeObserver(positionEditor);
    observer.observe($('prayerEditor'));
    $('prayerEditor').onclose = () => { if (!$('prayerEditor').open) editing = null; };
    store.subscribe([...Object.values(settings), 'tv_active_city','tv_prayer_adv'], sync);
    store.subscribe(null, keys => {
      if (enabled() && keys.some(key => key.startsWith(prefix) && key !== seenKey && !Object.values(settings).includes(key))) refresh(new Date(), true);
    });
    document.addEventListener('tv-lang-change', () => {
      sync();
      if (editing && $('prayerEditor').open) {
        $('editorPrayer').textContent = label(editing.prayer, editing.day) + ' · ' + editing.day;
      }
    });
    sync();
  }

  return {setup, refresh, occasionNames,
    preferenceKeys: [logKey, eventKey, delayKey, promptKey]};
})();
