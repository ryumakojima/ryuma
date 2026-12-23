// ショートカットが渡すテキストの読み取り。1行が1件で、先頭の文字が種類を表す。
//   E|開始|終了|タイトル     予定
//   S|歩数
//   Z|段階|開始|終了         睡眠
// 日時は、iPhoneの言語設定で変わる書式のどれで来ても読めるようにしている。

import { DAY } from './engine.js';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** 朝4時を1日の区切りにした、その日の0時。 */
export function dayStart(now) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (now.getHours() < 4) d.setDate(d.getDate() - 1);
  return d;
}

export function dayKey(now) {
  const d = dayStart(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** 夏時間の切り替え日でもずれないよう、差ではなく時計の表示から計算する。 */
export function toMinute(date, base) {
  const midnight = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.round((midnight - base) / 86400000) * DAY + date.getHours() * 60 + date.getMinutes();
}

function clock(text) {
  const m = text.match(/(午前|午後|[ap]\.?m\.?)?\s*(\d{1,2})[:時.](\d{2})(?::\d{2})?\s*([ap]\.?m\.?)?/i);
  if (!m) return null;
  let h = Number(m[2]);
  const half = (m[1] || m[4] || '').toLowerCase();
  if (half === '午後' || half.startsWith('p')) h = (h % 12) + 12;
  else if (half === '午前' || half.startsWith('a')) h %= 12;
  return h > 23 || Number(m[3]) > 59 ? null : [h, Number(m[3])];
}

export function parseDate(raw, base) {
  const s = raw.normalize('NFKC').trim();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})$/.test(s)) {
    const d = new Date(s.replace(/([+-]\d{2})(\d{2})$/, '$1:$2'));
    return Number.isNaN(d.getTime()) ? null : d;
  }
  let y; let mo; let d; let rest;
  let m = s.match(/^(\d{4})\s*[-/.年]\s*(\d{1,2})\s*[-/.月]\s*(\d{1,2})日?(.*)$/);
  if (m) {
    [y, mo, d, rest] = [Number(m[1]), Number(m[2]), Number(m[3]), m[4]];
  } else if ((m = s.match(/(\d{1,2})\s+([a-z]{3})[a-z]*\.?,?\s+(\d{4})(.*)$/i))) {
    [y, mo, d, rest] = [Number(m[3]), MONTHS.indexOf(m[2].toLowerCase()) + 1, Number(m[1]), m[4]];
  } else if ((m = s.match(/([a-z]{3})[a-z]*\.?\s+(\d{1,2}),?\s+(\d{4})(.*)$/i))) {
    [y, mo, d, rest] = [Number(m[3]), MONTHS.indexOf(m[1].toLowerCase()) + 1, Number(m[2]), m[4]];
  } else if ((m = s.match(/^(\d{1,2})[/.](\d{1,2})[/.](\d{4})(.*)$/))) {
    // 日/月 と 月/日 のどちらもあり得る。今日に近いほうを採る。
    const [a, b] = [Number(m[1]), Number(m[2])];
    y = Number(m[3]); rest = m[4];
    const options = [[b, a], [a, b]].filter(([mm]) => mm >= 1 && mm <= 12);
    if (options.length === 0) return null;
    const far = ([mm, dd]) => Math.abs(new Date(y, mm - 1, dd) - base);
    [mo, d] = options.sort((p, q) => far(p) - far(q))[0];
  } else return null;
  const at = clock(rest);
  if (!at || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return new Date(y, mo - 1, d, at[0], at[1]);
}

const NOT_ASLEEP = /awake|覚醒|in ?bed|ベッド|就寝/i;
const ASLEEP = /asleep|sleep|core|deep|rem|睡眠|コア|深い|レム/i;

/** 重なりをまとめる（iPhoneとWatchの二重記録を数えないため）。 */
function union(spans) {
  const out = [];
  for (const [a, b] of [...spans].sort((p, q) => p[0] - q[0])) {
    const last = out.at(-1);
    if (last && a <= last[1]) last[1] = Math.max(last[1], b);
    else out.push([a, b]);
  }
  return out;
}

/** 前日18時〜当日14時に終わった、いちばん長いひと続きの眠り。途中の目覚めは除いて数える。 */
function lastNight(spans) {
  const nights = [];
  for (const span of union(spans.filter(([, end]) => end > -360 && end <= 840))) {
    const last = nights.at(-1);
    if (last && span[0] - last.at(-1)[1] < 180) last.push(span);
    else nights.push([span]);
  }
  const total = (n) => n.reduce((sum, [a, b]) => sum + b - a, 0);
  const main = nights.sort((a, b) => total(b) - total(a))[0];
  return main ? { minutes: total(main), wake: Math.max(0, main.at(-1)[1]) } : null;
}

export function parsePayload(text, now = new Date()) {
  const base = dayStart(now);
  const events = [];
  const notes = [];
  const asleep = [];
  let steps = null;
  let tomorrowFirst = null;
  let sawSleep = false;
  let section = '';
  let recognized = 0;
  const unreadable = [];

  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const parts = line.split('|');
    const tag = parts.length > 1 ? parts[0].trim().toUpperCase() : '';
    if (['E', 'S', 'Z'].includes(tag)) { section = tag; recognized += 1; }

    if (tag === 'E') {
      const start = parseDate(parts[1] ?? '', base);
      const end = parseDate(parts[2] ?? '', base);
      if (!start || !end) { unreadable.push(line); continue; }
      const [a, b] = [toMinute(start, base), toMinute(end, base)];
      if (b <= a) continue;
      if (b - a >= 1380) { notes.push(`終日の予定「${parts.slice(3).join('|').trim()}」は空き時間の計算に入れていません`); continue; }
      // 0時〜4時の予定は今日の続き。朝4時より後なら、明日の最初の予定として就寝時刻にだけ使う。
      if (a >= DAY + 240) { if (a < DAY * 2 + 240) tomorrowFirst = Math.min(tomorrowFirst ?? Infinity, a - DAY); continue; }
      if (b > 0) events.push({ title: parts.slice(3).join('|').trim() || '（無題）', start: a, end: b });
    } else if (tag === 'Z') {
      sawSleep = true;
      const start = parseDate(parts[2] ?? '', base);
      const end = parseDate(parts[3] ?? '', base);
      if (!start || !end) { unreadable.push(line); continue; }
      if (NOT_ASLEEP.test(parts[1])) continue;
      if (!ASLEEP.test(parts[1])) { unreadable.push(line); continue; }
      asleep.push([toMinute(start, base), toMinute(end, base)]);
    } else if (tag === 'S' || section === 'S') {
      const n = (tag ? parts[1] : line).normalize('NFKC').replace(/,/g, '').match(/\d+(\.\d+)?/);
      if (n) steps = (steps ?? 0) + Number(n[0]);
    }
  }

  const sleep = lastNight(asleep);
  if (sawSleep && !sleep) notes.push('睡眠の記録はありますが、眠っていた時間が含まれていません');
  if (unreadable.length) notes.push(`読めなかった行が${unreadable.length}件あります（例: ${unreadable[0].slice(0, 60)}）`);
  events.sort((a, b) => a.start - b.start);
  return { ok: recognized > 0, events, steps: steps === null ? null : Math.round(steps), sleep, tomorrowFirst, notes };
}

/** URLの # 以降を読む。二重にエンコードされていても戻す。 */
export function decodeHash(hash) {
  if (!hash.startsWith('#d=')) return null;
  let text = hash.slice(3);
  try {
    for (let i = 0; i < 2 && !text.includes('|'); i += 1) text = decodeURIComponent(text);
  } catch {
    return '';
  }
  return text;
}
