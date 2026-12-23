import { DEFAULT_PROFILE, LATER_MIN, duration, hhmm, makePlan } from './engine.js';
import { dayKey, dayStart, decodeHash, parsePayload, toMinute } from './import.js';
import { bringUrl, googleCalendarUrl } from './links.js';
import { SPRITES } from './sprites.js';

const KEY = 'lifeos-demo-v1';
const STALE_IMPORT = 3 * 60 * 60 * 1000;
const WEATHER_MAX_AGE = 60 * 60 * 1000;
const WEATHER_RETRY = 10 * 60 * 1000;
// 位置を聞く前の初期地点。端末の時間帯から分かるものだけで、分からなければ天気なしにする。
const PLACES = {
  'Asia/Tokyo': { name: '東京', lat: 35.68, lon: 139.77 },
  'Australia/Sydney': { name: 'シドニー', lat: -33.87, lon: 151.21 },
};
const SPRITE_FOR = { walk: 'walk', workout: 'train', free: 'rest', event: 'rest' };
const DONE_LABEL = { breakfast: '食べた', lunch: '食べた', dinner: '食べた' };
const ACTIONABLE = new Set(['breakfast', 'lunch', 'dinner', 'nap', 'walk', 'workout']);

const $ = (id) => document.getElementById(id);
const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

// ---------- 保存 ----------

const emptyDay = (key) => ({
  key, events: [], sleep: null, steps: null, tomorrowFirst: null, notes: [], importedAt: null,
  done: {}, snoozed: {}, skipped: [],
});

function load() {
  let raw = {};
  try { raw = JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { /* 壊れていれば初期状態から */ }
  return {
    profile: { ...DEFAULT_PROFILE, ...raw.profile },
    place: raw.place ?? PLACES[timeZone] ?? null,
    day: raw.day ?? emptyDay(''),
    weather: raw.weather ?? null,
  };
}

let store = load();
let sample = null; // サンプル表示中の1日。保存しない。
let importError = '';
let weatherTriedAt = 0;

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { importError = 'このブラウザには保存できません。プライベートブラウズを解除してください。'; }
}

/** 今日の記録。日付（朝4時区切り）が変わっていたら新しくする。 */
function today() {
  if (sample) return sample.day;
  const key = dayKey(new Date());
  if (store.day.key !== key) { store.day = emptyDay(key); save(); }
  return store.day;
}

// ---------- 読み込み ----------

function importFromHash() {
  const text = decodeHash(location.hash);
  if (text === null) return;
  // 予定や健康データがアドレス欄に残らないよう、読んだらすぐ消す。
  history.replaceState(null, '', location.pathname + location.search);
  const result = parsePayload(text);
  if (!result.ok) {
    importError = 'ショートカットのデータを読めませんでした。「つなぎ方」の形になっているか確認してください。';
    return;
  }
  sample = null;
  importError = '';
  const { events, sleep, steps, tomorrowFirst, notes } = result;
  Object.assign(today(), { events, sleep, steps, tomorrowFirst, notes, importedAt: Date.now() });
  save();
}

function startSample() {
  const day = emptyDay(dayKey(new Date()));
  day.events = [
    { title: '朝会', start: 570, end: 600 },
    { title: '企画レビュー', start: 660, end: 720 },
    { title: '定例ミーティング', start: 900, end: 960 },
    { title: '友だちと電話', start: 1200, end: 1230 },
  ];
  day.sleep = { minutes: 380, wake: 420 };
  day.steps = 2340;
  sample = {
    day,
    now: 850,
    weather: Array.from({ length: 48 }, (_, h) => ({ temp: h % 24 < 9 ? 12 : 18, rain: h % 24 >= 19 ? 70 : 10 })),
  };
  day.done.lunch = 750;
  render();
}

// ---------- 天気 ----------

function weatherHours(base) {
  if (sample) return sample.weather;
  const w = store.weather;
  if (!w || Date.now() - w.at > 6 * WEATHER_MAX_AGE) return [];
  const p = (n) => String(n).padStart(2, '0');
  const first = w.time.indexOf(`${base.getFullYear()}-${p(base.getMonth() + 1)}-${p(base.getDate())}T00:00`);
  if (first < 0) return [];
  return w.hours.slice(first);
}

async function refreshWeather(force = false) {
  const { place } = store;
  if (!place || sample) return;
  const fresh = store.weather && Date.now() - store.weather.at < WEATHER_MAX_AGE;
  if (!force && (fresh || Date.now() - weatherTriedAt < WEATHER_RETRY)) return;
  weatherTriedAt = Date.now();
  try {
    const params = new URLSearchParams({
      latitude: place.lat, longitude: place.lon, timezone: 'auto', past_days: 1, forecast_days: 2,
      hourly: 'temperature_2m,precipitation_probability',
    });
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { hourly } = await res.json();
    if (place !== store.place) return; // 待っている間に地点が変わった
    const hours = hourly.time.map((_, i) => {
      const [temp, rain] = [hourly.temperature_2m[i], hourly.precipitation_probability[i]];
      return typeof temp === 'number' && typeof rain === 'number' ? { temp: Math.round(temp), rain: Math.round(rain) } : null;
    });
    store.weather = { at: Date.now(), time: hourly.time, hours };
    save();
  } catch { /* 取れなければ「天気なし」と表示する。推測では埋めない。 */ }
  render();
}

// ---------- 表示 ----------

let spriteId = 'rest';
let frame = 0;
function drawSprite() {
  const canvas = $('sprite');
  const g = canvas.getContext('2d');
  g.clearRect(0, 0, 24, 24);
  SPRITES[spriteId][frame].forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === '.') return;
    g.fillStyle = ch === '+' ? '#0055FF' : '#09090B';
    g.fillRect(x, y, 1, 1);
  }));
}
setInterval(() => {
  if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  frame = (frame + 1) % 4;
  drawSprite();
}, 220);

function respond(kind, answer, now) {
  const day = today();
  if (answer === 'done') day.done[kind] = now;
  if (answer === 'later') day.snoozed[kind] = now + LATER_MIN;
  if (answer === 'skip') day.skipped.push(kind);
  if (!sample) save();
  render();
}

function actionButtons(block, now, base) {
  const button = (label, answer, main) => el('button', {
    type: 'button', textContent: label, className: main ? 'main' : '', onclick: () => respond(block.kind, answer, now),
  });
  const out = [];
  const isNow = block.start <= now;
  if (block.kind === 'workout') {
    out.push(el('a', {
      className: isNow ? 'btn' : 'btn main', textContent: 'カレンダーに入れる', target: '_blank', rel: 'noopener noreferrer',
      href: googleCalendarUrl(block, base, timeZone),
    }));
  }
  if (isNow) out.unshift(button(DONE_LABEL[block.kind] ?? 'やった', 'done', true), button('後で', 'later'));
  out.push(button('今日はいい', 'skip'));
  return out;
}

const listItems = (reasons) => reasons.map((r) => el('li', { textContent: r }));

function renderBanners(day) {
  const out = [];
  const banner = (text, cls = '', ...actions) => out.push(el('div', { className: `banner ${cls}` },
    el('p', { textContent: text }), ...(actions.length ? [el('div', { className: 'acts' }, ...actions)] : [])));
  const button = (label, onclick, className = '') => el('button', { type: 'button', textContent: label, onclick, className });
  if (importError) banner(importError, 'warn');
  if (sample) {
    banner('サンプルの1日（14:10時点）を表示しています。', '', button('サンプルを閉じる', () => { sample = null; render(); refreshWeather(); }));
  } else if (!day.importedAt) {
    banner('今日の予定がまだ読み込まれていません。ホーム画面の「LIFE OS」ショートカットを押すと読み込みます。', '',
      button('つなぎ方を見る', () => { $('setup').open = true; $('setup').scrollIntoView({ behavior: 'smooth' }); }, 'main'),
      button('サンプルで試す', startSample));
  }
  if (!sample && day.importedAt && Date.now() - day.importedAt > STALE_IMPORT) {
    const at = new Date(day.importedAt);
    banner(`予定と歩数は${hhmm(at.getHours() * 60 + at.getMinutes())}時点のものです。ショートカットをもう一度押すと新しくなります。`);
  }
  for (const note of day.notes) banner(note, 'warn');
  $('banners').replaceChildren(...out);
}

function renderFacts(day, weather, now) {
  const w = weather[Math.floor(now / 60)];
  const rows = [
    ['予定', day.importedAt || sample ? `${day.events.length}件` : null],
    ['睡眠', day.sleep ? `${duration(day.sleep.minutes)}（${hhmm(day.sleep.wake)}起床）` : null],
    ['歩数', day.steps === null ? null : `${day.steps.toLocaleString('ja-JP')}歩 ／ 目標${store.profile.stepGoal.toLocaleString('ja-JP')}歩`],
    ['天気', w ? `${w.temp}℃・降水確率${w.rain}%${sample ? '' : `（${store.place.name}）`}` : null],
  ];
  if (day.importedAt) {
    const at = new Date(day.importedAt);
    rows.push(['読み込み', hhmm(at.getHours() * 60 + at.getMinutes())]);
  }
  $('facts').replaceChildren(...rows.map(([k, v]) => el('div', {},
    el('dt', { textContent: k }), el('dd', { textContent: v ?? 'データなし', className: v === null ? 'missing' : '' }))));
}

function render() {
  const day = today();
  const base = dayStart(new Date());
  const now = sample ? sample.now : toMinute(new Date(), base);
  const weather = weatherHours(base);
  const plan = makePlan({
    now, profile: store.profile, weather, events: day.events, eventsKnown: Boolean(day.importedAt || sample), sleep: day.sleep, steps: day.steps,
    tomorrowFirst: day.tomorrowFirst, done: day.done, snoozed: day.snoozed, skipped: day.skipped,
  });

  $('clock').textContent = hhmm(now);
  renderBanners(day);

  const current = plan.now;
  const actionable = ACTIONABLE.has(current.kind);
  $('nowCard').classList.toggle('quiet', !actionable);
  $('nowKicker').textContent = current.kind === 'event' ? '予定の時間です' : '今やること';
  $('nowTitle').textContent = current.title;
  $('nowReasons').replaceChildren(...listItems(current.reasons));
  $('nowActs').replaceChildren(...(actionable ? actionButtons(current, now, base) : []));
  spriteId = SPRITE_FOR[current.kind] ?? 'meal_sleep';
  $('sprite').setAttribute('aria-label', `${current.title}のドット絵`);
  drawSprite();

  const w = plan.workout;
  $('workoutCard').hidden = current.kind === 'workout';
  $('workoutTitle').textContent = w ? `${hhmm(w.start)} ${w.title}` : '';
  $('workoutTitle').hidden = !w;
  $('workoutReasons').replaceChildren(...listItems(w ? w.reasons : [plan.noWorkout]));
  $('workoutActs').replaceChildren(...(w ? actionButtons(w, now, base) : []));

  $('timeline').replaceChildren(...plan.blocks.filter((b) => b.kind !== 'free').map((b) => el('div', {
    className: `tl ${b.kind === 'event' ? '' : 'proposed'} ${b.kind}`,
  }, el('time', { textContent: `${hhmm(b.start)}–${hhmm(b.end)}` }), el('span', { textContent: b.title }))));

  renderFacts(day, weather, now);
  $('placeName').textContent = store.place?.name ?? '未設定';
}

// ---------- 設定・買い物 ----------

const form = $('settingsForm');
function fillSettings() {
  for (const [k, v] of Object.entries(store.profile)) {
    if (form.elements[k]) form.elements[k].value = k === 'wake' ? hhmm(v).padStart(5, '0') : String(v);
  }
}
form.onsubmit = (e) => e.preventDefault();
form.onchange = () => {
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const [h, m] = data.get('wake').split(':').map(Number);
  store.profile = {
    ...store.profile, wake: h * 60 + m, prefer: data.get('prefer'),
    ...Object.fromEntries(['workoutMin', 'buffer', 'sleepNeed', 'stepGoal'].map((k) => [k, Number(data.get(k))])),
  };
  save();
  render();
};

$('useLocation').onclick = () => {
  $('placeStatus').textContent = '現在地を調べています…';
  const failed = () => { $('placeStatus').textContent = '現在地を取得できませんでした。Safariの位置情報の許可を確認してください。'; };
  if (!navigator.geolocation) { failed(); return; }
  navigator.geolocation.getCurrentPosition(({ coords }) => {
    // 約1kmの精度に丸めてから使う。
    store.place = { name: '現在地', lat: Number(coords.latitude.toFixed(2)), lon: Number(coords.longitude.toFixed(2)) };
    store.weather = null;
    save();
    $('placeStatus').textContent = '';
    render();
    refreshWeather(true);
  }, failed, { timeout: 15000 });
};

$('clearAll').onclick = () => {
  if (!confirm('この端末に保存した予定・記録・設定をすべて消します。元に戻せません。')) return;
  localStorage.removeItem(KEY);
  store = load();
  sample = null;
  importError = '';
  fillSettings();
  render();
  refreshWeather(true);
};

const addToBring = (item) => { location.href = bringUrl(item); };
$('bringForm').onsubmit = (e) => {
  e.preventDefault();
  const item = $('bringItem').value.trim();
  if (!item) return;
  $('bringItem').value = '';
  addToBring(item);
};
$('bringChips').append(...['バナナ', 'プロテイン', '水'].map((item) => el('button', {
  type: 'button', textContent: `＋${item}`, onclick: () => addToBring(item),
})));

$('setupUrl').textContent = `${new URL('.', document.baseURI)}#d=`;
$('copyUrl').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('setupUrl').textContent);
    $('copyUrl').textContent = 'コピーしました';
  } catch {
    $('copyUrl').textContent = '長押しで選んでコピーしてください';
  }
};

// ---------- 起動 ----------

fillSettings();
importFromHash();
render();
refreshWeather();
addEventListener('hashchange', () => { importFromHash(); render(); refreshWeather(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { render(); refreshWeather(); } });
setInterval(() => { if (!document.hidden) { render(); refreshWeather(); } }, 60 * 1000);
