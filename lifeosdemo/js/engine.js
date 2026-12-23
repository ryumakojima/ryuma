// 判断エンジン。RYVEKT/life-agent の src/engine を、このデモに要る分だけ書き直したもの。
// 同じ入力なら必ず同じ計画になる。時刻はすべて「その日の0時からの分」で、翌日は1440以上。

export const DAY = 1440;

export const DEFAULT_PROFILE = {
  wake: 420,          // ふだんの起床
  sleepNeed: 420,     // 必要な睡眠（分）
  stepGoal: 8000,
  workoutMin: 30,
  prefer: 'evening',  // 運動したい時間帯
  buffer: 15,         // 予定の前に空けておく時間（着替え・移動）
};

export const WINDOWS = {
  any: { label: 'いつでも', from: 0, to: DAY },
  morning: { label: '朝', from: 360, to: 600 },
  noon: { label: '昼', from: 660, to: 960 },
  evening: { label: '夕方〜夜', from: 960, to: 1260 },
};

const MEALS = [
  { kind: 'breakfast', title: '朝食をとる', from: 300, to: 570, min: 15, max: 20 },
  { kind: 'lunch', title: '昼食をとる', from: 690, to: 810, min: 20, max: 40 },
  { kind: 'dinner', title: '夕食をとる', from: 1080, to: 1230, min: 20, max: 45 },
];
const MEAL_KINDS = new Set(MEALS.map((m) => m.kind));

const SHORT_WORKOUT = 15;
const AFTER_MEAL = 60;       // 食後に空ける時間
const BEFORE_BED = 120;      // 就寝前に空ける時間
export const LATER_MIN = 45; // 「後で」で休ませる時間

export function hhmm(t) {
  const m = ((Math.round(t) % DAY) + DAY) % DAY;
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
}

export function duration(min) {
  const h = Math.floor(min / 60);
  const m = Math.round(min % 60);
  if (h === 0) return `${m}分`;
  return m === 0 ? `${h}時間` : `${h}時間${m}分`;
}

const count = (n) => Math.round(n).toLocaleString('ja-JP');
const sleepDebt = (ctx) => (ctx.sleep ? Math.max(0, ctx.profile.sleepNeed - ctx.sleep.minutes) : 0);
const weatherAt = (ctx, t) => ctx.weather[Math.floor(t / 60)] ?? null;

/** 明日の最初の予定から逆算した就寝時刻。寝不足の日は30分早める。 */
export function bedtime(ctx) {
  const { wake, sleepNeed } = ctx.profile;
  const up = ctx.tomorrowFirst === null ? wake : Math.min(wake, ctx.tomorrowFirst - 75);
  return up + DAY - sleepNeed - (sleepDebt(ctx) >= 60 ? 30 : 0);
}

function isAvailable(ctx, kind, t) {
  return !ctx.skipped.includes(kind) && (ctx.snoozed[kind] ?? -1) <= t;
}

function fixedBlocks(ctx, bed, workout) {
  const out = ctx.events.map((e) => ({
    kind: 'event', title: e.title, start: e.start, end: e.end, reasons: [`${hhmm(e.end)}までの予定です`],
  }));
  if (workout) out.push(workout);
  if (!ctx.sleep && ctx.now < ctx.profile.wake) {
    out.push({ kind: 'sleep', title: '眠る', start: 0, end: ctx.profile.wake, reasons: ['ふだんの起床時刻までの目安です'] });
  }
  const why = [`${hhmm(bed)}に寝ると${duration(ctx.profile.sleepNeed)}以上眠れます`];
  if (sleepDebt(ctx) >= 60) why.push(`昨夜は${duration(ctx.sleep.minutes)}と短めだったので30分早めています`);
  out.push({ kind: 'winddown', title: '寝る準備を始める', start: bed - 60, end: bed, reasons: why });
  out.push({ kind: 'sleep', title: '眠る', start: bed, end: bed + ctx.profile.sleepNeed, reasons: why });
  return out;
}

const PRIORITY = { event: 3, workout: 2, winddown: 1, sleep: 1 };

const noMoreEvents = (ctx) => (ctx.eventsKnown ? 'このあと予定はありません' : '今日の予定はまだ読み込まれていません');

/** 空きの長さを、使える分数と理由の文にする。予定の前には buffer を残す。 */
function room(ctx, t, next) {
  if (!next) return { minutes: DAY, reason: noMoreEvents(ctx) };
  const gap = next.start - t;
  if (next.kind === 'event') {
    return { minutes: gap - ctx.profile.buffer, reason: `${hhmm(next.start)}の「${next.title}」まで${duration(gap)}空いています` };
  }
  return { minutes: gap, reason: `${hhmm(next.start)}まで${duration(gap)}空いています` };
}

function pickAction(ctx, s, t, space, workout) {
  const make = (kind, title, minutes, reasons) => ({ kind, title, start: t, end: t + minutes, reasons });

  for (const m of MEALS) {
    if (s.done[m.kind] !== undefined || t < m.from || t >= m.to || space.minutes < m.min) continue;
    if (!isAvailable(ctx, m.kind, t)) continue;
    return make(m.kind, m.title, Math.min(m.max, space.minutes), [`${hhmm(m.to)}を過ぎる前の食事どきです`, space.reason]);
  }

  // 仮眠: 睡眠データがあり、不足している日だけ。夜に響かないよう15時までに終え、運動の直後は避ける。
  if (sleepDebt(ctx) >= 60 && s.done.nap === undefined && t >= 750 && t + 20 <= 900
    && !(s.done.workout !== undefined && t - s.done.workout < 60)
    && space.minutes >= 25 && isAvailable(ctx, 'nap', t)) {
    return make('nap', '20分だけ仮眠する', 20, [`昨夜は${duration(ctx.sleep.minutes)}で、目安より${duration(sleepDebt(ctx))}短めです`, space.reason]);
  }

  // 散歩: 歩数と天気が分かり、外に出やすいときだけ。運動の前後は避ける。
  const w = weatherAt(ctx, t);
  const deficit = ctx.steps === null ? 0 : ctx.profile.stepGoal - ctx.steps - s.walks * 2000;
  const nearWorkout = (workout && t < workout.end + 90 && t > workout.start - 90)
    || (s.done.workout !== undefined && t - s.done.workout < 90);
  const recently = s.done.walk !== undefined && t - s.done.walk < 180;
  if (w && w.rain < 50 && w.temp >= 3 && w.temp < 31 && deficit > 1000 && s.walks < 2 && !recently && !nearWorkout
    && space.minutes >= 20 && t >= ctx.profile.wake && t < 1260 && isAvailable(ctx, 'walk', t)) {
    return make('walk', '20分外を歩く', 20, [`目標まであと約${count(Math.round(deficit / 100) * 100)}歩です`, `外は${w.temp}℃、降水確率${w.rain}%です`, space.reason]);
  }
  return null;
}

/** 今から就寝までを組む。workout を渡すと、その枠を固定して残りを組む。 */
function simulate(ctx, bed, workout) {
  const fixed = fixedBlocks(ctx, bed, workout);
  const s = { done: { ...ctx.done }, walks: 0 };
  const blocks = [];
  let t = ctx.now;
  for (;;) {
    const active = fixed.filter((b) => b.start <= t && t < b.end)
      .sort((a, b) => PRIORITY[b.kind] - PRIORITY[a.kind] || b.start - a.start)[0];
    let block;
    if (active) {
      // 優先度の高い予定が途中で始まるなら、そこで区切る。
      const cut = fixed.filter((b) => b.start > t && b.start < active.end && PRIORITY[b.kind] > PRIORITY[active.kind])
        .map((b) => b.start);
      block = { ...active, start: t, end: Math.min(active.end, ...cut) };
    } else {
      const next = fixed.filter((b) => b.start > t).sort((a, b) => a.start - b.start)[0];
      const space = room(ctx, t, next);
      block = pickAction(ctx, s, t, space, workout) ?? {
        kind: 'free', title: '自由に過ごす', start: t,
        end: Math.min(next ? next.start : Infinity, (Math.floor(t / 15) + 1) * 15), reasons: [space.reason],
      };
    }
    const prev = blocks.at(-1);
    if (prev && prev.kind === block.kind && prev.title === block.title && ['free', 'event'].includes(block.kind)) prev.end = block.end;
    else blocks.push(block);
    if (!['free', 'event'].includes(block.kind)) s.done[block.kind] = block.end;
    if (block.kind === 'walk') s.walks += 1;
    t = block.end;
    if ((t >= bed && block.kind === 'sleep') || t >= bed + ctx.profile.sleepNeed) return blocks;
  }
}

/**
 * 運動の枠を1つ選ぶ。候補の時刻ごとに1日を組んでみて、
 * 食事が押し出されず、食後1時間・就寝前2時間・次の予定までの余裕を守れる枠だけを残す。
 */
function pickWorkout(ctx, bed) {
  if (ctx.done.workout !== undefined) return { block: null, why: '今日の運動は終わっています' };
  if (ctx.skipped.includes('workout')) return { block: null, why: '今日は運動を提案しません' };

  const { workoutMin, buffer, prefer } = ctx.profile;
  const light = sleepDebt(ctx) >= 120;
  const lengths = light ? [SHORT_WORKOUT] : [...new Set([workoutMin, SHORT_WORKOUT])].filter((m) => m <= workoutMin);
  const mealsIn = (blocks) => blocks.filter((b) => MEAL_KINDS.has(b.kind)).map((b) => b.kind).join();
  const baseline = mealsIn(simulate(ctx, bed, null));
  const window = WINDOWS[prefer] ?? WINDOWS.any;
  const earliest = Math.max(ctx.now, ctx.snoozed.workout ?? 0, ctx.sleep ? 0 : ctx.profile.wake);

  for (const minutes of lengths) {
    let best = null;
    for (let t = earliest; t + minutes <= bed - BEFORE_BED; t = (Math.floor(t / 15) + 1) * 15) {
      const end = t + minutes;
      if (ctx.events.some((e) => t < e.end && end + buffer > e.start)) continue;
      const block = { kind: 'workout', title: light ? `軽めに${minutes}分動く` : `${minutes}分運動する`, start: t, end, reasons: [] };
      const blocks = simulate(ctx, bed, block);
      if (mealsIn(blocks) !== baseline) continue;
      const mealEnds = [
        ...blocks.filter((b) => MEAL_KINDS.has(b.kind) && b.end <= t).map((b) => b.end),
        ...Object.entries(ctx.done).filter(([k, at]) => MEAL_KINDS.has(k) && at <= t).map(([, at]) => at),
      ];
      if (mealEnds.some((m) => t - m < AFTER_MEAL)) continue;
      const inWindow = t >= window.from && end <= window.to;
      if (!best || (inWindow && !best.inWindow)) best = { block, inWindow };
      if (best.inWindow) break;
    }
    if (!best) continue;

    const { block, inWindow } = best;
    const next = ctx.events.filter((e) => e.start >= block.end).sort((a, b) => a.start - b.start)[0];
    block.reasons.push(next && next.start < DAY
      ? `${hhmm(next.start)}の「${next.title}」まで${duration(next.start - block.start)}空いています`
      : noMoreEvents(ctx));
    if (!inWindow) block.reasons.push(`希望の${window.label}には空きがないので、この時間にしました`);
    if (light) block.reasons.push(`昨夜は${duration(ctx.sleep.minutes)}と短めなので、軽めにしています`);
    else if (minutes < workoutMin) block.reasons.push(`${workoutMin}分の空きがないので、短くしています`);
    if (ctx.steps !== null && ctx.steps < ctx.profile.stepGoal) {
      block.reasons.push(`今日はまだ${count(ctx.steps)}歩です（目標${count(ctx.profile.stepGoal)}歩）`);
    }
    return { block, why: null };
  }
  return { block: null, why: '食後・就寝前・予定の直前を避けると、今日はもう運動できる空きがありません' };
}

/** 今日の残りの計画。先頭の blocks[0] が「今やること」。 */
export function makePlan(ctx) {
  const bed = bedtime(ctx);
  const { block: workout, why } = pickWorkout(ctx, bed);
  const blocks = simulate(ctx, bed, workout);
  const missing = ctx.eventsKnown ? [] : ['予定'];
  if (!ctx.sleep) missing.push('睡眠');
  if (ctx.steps === null) missing.push('歩数');
  if (ctx.weather.length === 0) missing.push('天気');
  return { now: blocks[0], blocks, workout, noWorkout: why, bedtime: bed, missing };
}
