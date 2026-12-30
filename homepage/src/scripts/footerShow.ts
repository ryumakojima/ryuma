/**
 * フッターまで来たときに 1 回だけ始まる演出。「花火」か「ロケット」のどちらか。
 * - 花火: 東京とシドニーから交互に 4 発、5 発目の大玉だけが白いページを駆け上がり、サイトの一番上で開く
 * - ロケット: 湾の発射台で 3・2・1 と数えて打ち上がり、白いページを飛んでサイトの一番上に現れる ISS へドッキングする
 *
 * 街の中で起きることは tokyoSydney.ts のキャンバスへ、ページの上を飛ぶものは
 * 画面全体に重ねる透明キャンバス（Page）へ描く。両者のドットの格子はそろえてある。
 * 描画はすべて演出開始からの秒数 s の純関数。
 */
import { H, HORIZON, QUAY, type Stage } from './tokyoSydney';
import { bayer, clamp, mix, ramp, rnd } from './pixel';

export type ShowKind = 'fireworks' | 'rocket';

/** 画面全体に重ねるキャンバス。座標は街のキャンバスと同じドット単位で、画面の上端が 0 */
export interface Page extends Stage {
  rows: number;
  /** 街のキャンバスの上端 / サイトの一番上が何行目にあるか（画面の外なら負や rows 以上になる） */
  sceneY: number;
  topY: number;
  /** この行より上は白いページ、下は紺のフッター */
  paperY: number;
}

export interface Show {
  /** ページの上へ飛び立つ時刻。ここから画面が focus を追いかける */
  launch: number;
  duration: number;
  /** true なら、始めに街の空を夜まで早送りする */
  night: boolean;
  /** 街の空（建物の奥） */
  sky?: (stage: Stage, s: number) => void;
  /** 街の湾（手前の道路の奥） */
  water?: (stage: Stage, s: number) => void;
  page: (page: Page, s: number) => void;
  /** 画面が追いかける行 */
  focus: (page: Page, s: number) => number;
}

/** night の演出で、街の空を夜まで早送りする秒数 */
export const LAPSE = 2.4;

/** 訪問者に見せる演出。花火はいまは出さない（戻すときは 'fireworks' を足すだけ） */
const ON_AIR: ShowKind[] = ['rocket'];

const LAST_SHOW = 'ryvekt-footer-show';

/**
 * ON_AIR から選ぶ。2 つ以上あるときは、最初はランダム、次からは前回と違うもの（同じ演出が続かない）。
 * `?show=fireworks` / `?show=rocket` は 1 回だけ効き、再読み込みすると通常に戻る（確認用）
 */
export function pickShow(): ShowKind {
  const url = new URL(window.location.href);
  const forced = url.searchParams.get('show');
  if (forced === 'fireworks' || forced === 'rocket') {
    url.searchParams.delete('show');
    window.history.replaceState(window.history.state, '', url);
    return forced;
  }
  let last: string | null = null;
  try {
    last = window.localStorage.getItem(LAST_SHOW);
  } catch {
    // 保存できない環境では毎回ランダム
  }
  const fresh = ON_AIR.filter((kind) => kind !== last);
  const pool = fresh.length > 0 ? fresh : ON_AIR;
  return pool[Math.floor(Math.random() * pool.length)];
}

/** 始まった演出を覚えておく（見ずに離れた訪問は数えない） */
export function rememberShow(kind: ShowKind) {
  try {
    window.localStorage.setItem(LAST_SHOW, kind);
  } catch {
    // 保存できなくても演出には影響しない
  }
}

/** climb: フッターの街からサイトの一番上までの高さ(CSS px)。飛ぶ時間を決める */
export const createShow = (kind: ShowKind, climb: number): Show =>
  kind === 'rocket' ? rocketShow(climb) : fireworksShow(climb);

// ---------- 画面全体のキャンバス ----------
export function openPage(scene: HTMLCanvasElement, footer: HTMLElement) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;z-index:50;pointer-events:none;image-rendering:pixelated';
  document.body.append(canvas);
  const g = canvas.getContext('2d')!;

  return {
    /** 1 ドットの大きさ(CSS px) */
    dot: () => scene.getBoundingClientRect().height / H,
    /** 位置をスクロールに合わせ、まっさらな Page を返す */
    begin(): Page {
      const rect = scene.getBoundingClientRect();
      const dot = rect.height / H;
      const top = (((rect.top % dot) + dot) % dot) - dot;
      const rows = Math.ceil((window.innerHeight - top) / dot);
      if (canvas.width !== scene.width || canvas.height !== rows) {
        canvas.width = scene.width;
        canvas.height = rows;
      }
      canvas.style.left = `${rect.left}px`;
      canvas.style.top = `${top}px`;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rows * dot}px`;
      g.clearRect(0, 0, canvas.width, rows);
      const header = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0;
      const paperEnd = Math.max(footer.getBoundingClientRect().top, header);
      const sceneY = Math.round((rect.top - top) / dot);
      return {
        g,
        W: scene.width,
        small: scene.width < 240,
        rows,
        sceneY,
        topY: sceneY - Math.round((rect.top + window.scrollY) / dot),
        paperY: Math.ceil((paperEnd - top) / dot),
      };
    },
    close() {
      canvas.style.transition = 'opacity 0.3s';
      canvas.style.opacity = '0';
      window.setTimeout(() => canvas.remove(), 300);
    },
  };
}

// ---------- 共通の描画 ----------
type Ctx = CanvasRenderingContext2D;
/** 白いページでも紺のフッターでも形が見えるよう、輪郭を描くあいだだけ全ドットをこの色にする */
let ink: string | null = null;
const dot = (g: Ctx, x: number, y: number, w: number, h: number, c: string) => {
  g.fillStyle = ink ?? c;
  g.fillRect(Math.round(x), Math.round(y), w, h);
};
function outlined(draw: (dx: number, dy: number) => void) {
  ink = '#16213f';
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) draw(dx, dy);
  ink = null;
  draw(0, 0);
}

/** 加速 → 等速 → 減速で 0 から 1 へ進む。a / b は加速・減速に使う割合 */
function cruise(a: number, b: number) {
  const v = 1 / (a / 3 + (1 - a - b) + b / 3);
  return (p: number) => {
    const q = clamp(p);
    if (q < a) return (v * q ** 3) / (3 * a * a);
    if (q < 1 - b) return v * (a / 3 + q - a);
    return 1 - (v * (1 - q) ** 3) / (3 * b * b);
  };
}

// ---------- 花火 ----------
type Burst = { n: number; r: number; life: number; colors: Ramp; seed: number; trail: number; gap: number; drop: number; k?: number; right?: Ramp; bold?: boolean };

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/** 球状に広がって落ちる火の粉。d=開いてからの秒数 */
function drawBurst(g: Ctx, cx: number, cy: number, d: number, b: Burst) {
  if (d < 0 || d > b.life) return;
  const age = d / b.life;
  const k = b.k ?? 3.2;
  for (let i = 0; i < b.n; i++) {
    // 終わりに近づくほど、またたきながら消える
    if (age > 0.5 && rnd(i * 3.1 + b.seed + Math.floor(d * 13) * 7.7) < (age - 0.5) * 2) continue;
    const z = 1 - (2 * (i + 0.5)) / b.n;
    const ring = Math.sqrt(1 - z * z);
    const speed = b.r * (0.9 + rnd(i * 1.7 + b.seed) * 0.14);
    const dx = Math.cos(i * GOLDEN + b.seed) * ring * speed;
    const dy = z * speed;
    const colors = b.right && dx > 0 ? b.right : b.colors;
    // bold: 開いた直後だけ先端を太くする
    const head = b.bold && age < 0.45 ? 2 : 1;
    for (let j = b.trail - 1; j >= 0; j--) {
      const at = d - j * b.gap;
      if (at < 0) continue;
      const out = 1 - Math.exp(-k * at);
      const shade = clamp(age * 0.85 + (j / b.trail) * 0.45, 0, 0.999);
      dot(g, cx + dx * out, cy + dy * out + b.drop * at * at, j === 0 ? head : 1, j === 0 ? head : 1, colors[Math.floor(shade * colors.length)]);
    }
  }
  if (d < 0.12) {
    const r = clamp(Math.round(b.r * 0.13), 1, 3);
    for (let y = -r; y <= r; y++) dot(g, cx - (r - Math.abs(y)), cy + y, (r - Math.abs(y)) * 2 + 1, 1, b.colors[0]);
  }
}

type Ramp = string[];
// 紺の空で映える色（明るい → 暗い）
const PINK: Ramp = ['#fff5fa', '#ffc2dc', '#ff8fbd', '#e2609a', '#8f3a6b'];
const GOLD: Ramp = ['#fffbe6', '#ffe9a8', '#ffcf70', '#f09a3e', '#8f5426'];
const AQUA: Ramp = ['#f2fcff', '#b5ecff', '#6fd0fa', '#3f8fe0', '#28508f'];
const GREEN: Ramp = ['#f6fff0', '#c9f7b0', '#7fe08a', '#35ae72', '#1f6550'];
// 白いページで映える色（濃い → 紙に溶ける）
const INK = {
  pink: ['#d4146e', '#ec2f86', '#fb5aa3', '#f990c0', '#f7cfe0'],
  gold: ['#d97706', '#f08c00', '#fba61a', '#f3c164', '#f3e0b5'],
  aqua: ['#0038d6', '#0055ff', '#2f86ff', '#7fb4fb', '#cbdffb'],
  green: ['#047a45', '#0c9f5b', '#2fbf7c', '#83d6ad', '#cdeedd'],
  willow: ['#e8590c', '#f27405', '#fb8f14', '#f7ab3c', '#eec67f', '#f0dfba'],
} satisfies Record<string, Ramp>;

const RISE = 0.95;
/** 1〜4 発目 [打ち上げ時刻, 横位置(0〜1), 開く高さ, 色] */
const SHOTS: [number, number, number, Ramp][] = [
  [1.9, 0.15, 23, PINK],
  [3.0, 0.655, 20, GOLD],
  [4.1, 0.31, 19, AQUA],
  [5.0, 0.87, 23, GREEN],
];

function fireworksShow(climb: number): Show {
  // 5 発目
  const launch = 6.0;
  const rise = clamp(climb / 700, 4, 6.5);
  const open = launch + rise;
  const climbing = cruise(0.16, 0.42);
  const burstY = ({ rows, topY }: Page) => topY + Math.round(rows * 0.4);
  const shellY = (page: Page, s: number) =>
    mix(page.sceneY + HORIZON + 8, burstY(page), climbing((s - launch) / rise));

  const shell = (small: boolean, colors: Ramp, seed: number): Burst => ({
    n: small ? 64 : 96, r: small ? 15 : 24, life: 1.9, colors, seed, trail: 4, gap: 0.05, drop: small ? 1.6 : 2.4,
  });

  return {
    launch,
    night: true,
    duration: open + 5.6,
    focus: shellY,

    sky({ g, W, small }, s) {
      SHOTS.forEach(([at, u, y, colors], i) => {
        const x = W * u;
        const p = (s - at) / RISE;
        if (p >= 0 && p < 1) {
          for (let j = 0; j < 7; j++) {
            const q = p - j * 0.035;
            if (q < 0) break;
            const cy = mix(HORIZON, y, 1 - (1 - q) ** 2);
            dot(g, x + Math.sin(q * 9 + i) * 0.8, cy, 1, j === 0 ? 2 : 1, j < 2 ? '#fff6d8' : j < 4 ? '#ffcf70' : '#a8683a');
          }
        }
        drawBurst(g, x, y, s - at - RISE, shell(small, colors, i * 11));
      });
    },

    water({ g, W, small }, s) {
      const glow = (x: number, spread: number, power: number, colors: Ramp, seed: number) => {
        for (let y = HORIZON + 4; y < QUAY - 4; y += 2) {
          if (rnd(y * 3.7 + seed + Math.floor(s * 9)) > power) continue;
          const w = 3 + Math.floor(rnd(y + seed) * 6);
          const off = (rnd(y * 1.9 + seed + Math.floor(s * 5)) - 0.5) * spread;
          dot(g, x + off - w / 2, y, w, 1, colors[y % 4 === 0 ? 1 : 2]);
        }
      };
      SHOTS.forEach(([at, u, , colors], i) => {
        const d = s - at - RISE;
        if (d > 0 && d < 1.7) glow(W * u, small ? 14 : 26, 1 - d / 1.7, colors, i);
      });
    },

    page(page, s) {
      const { g, W, rows, paperY, small } = page;
      const x = W * (small ? 0.5 : 0.49);

      // 5 発目: 火の粉をこぼしながらページを駆け上がる。火の粉はその場に残って消える
      if (s >= launch && s < open + 0.5) {
        const y = shellY(page, s);
        const speed = (shellY(page, s - 0.05) - y) / 0.05;
        const tail = Math.round(clamp(speed * 0.4, 10, 150));
        const from = page.sceneY + HORIZON + 8;
        for (let j = tail; j >= 0; j--) {
          const at = Math.round(y) + j;
          if (at < 0 || at >= rows || at > from) continue;
          const old = j / tail;
          const seed = at - page.topY; // ページに固定した番号なので、画面が動いても火の粉は流れない
          if (j > 8 && rnd(seed * 2.3) < old * 0.85) continue;
          const spread = (rnd(seed * 5.1) - 0.5) * (1 + old * 13);
          const step = Math.min(4, Math.floor(old * 5));
          const w = old < 0.12 ? 3 : old < 0.4 ? 2 : 1;
          dot(g, x + spread - (w > 1 ? 1 : 0), at, w, 1, (at < paperY ? INK.gold : GOLD)[step]);
        }
        if (s < open) {
          dot(g, x - 2, y - 1, 5, 4, y < paperY ? INK.willow[0] : '#ffe9a8');
          dot(g, x - 1, y - 2, 3, 6, y < paperY ? INK.willow[0] : '#ffe9a8');
          dot(g, x - 1, y, 3, 2, '#fff3c4');
        }
      }

      const d = s - open;
      if (d < 0) return;
      const y1 = burstY(page);
      const r = Math.min(W * 0.44, rows * 0.36);
      // 外側から 金のしだれ・左右で色の違う二重の花（東京=桜色 / シドニー=緑）・青い芯
      drawBurst(g, x, y1, d, { n: small ? 130 : 220, r, life: 4.8, colors: INK.willow, seed: 3, trail: 12, gap: 0.075, drop: r * 0.035, k: 2, bold: true });
      const inner = { trail: 5, gap: 0.055, k: 2.2, drop: r * 0.032, bold: true };
      drawBurst(g, x, y1, d, { ...inner, n: small ? 80 : 130, r: r * 0.7, life: 3.2, colors: INK.pink, right: INK.green, seed: 17 });
      drawBurst(g, x, y1, d, { ...inner, n: small ? 40 : 64, r: r * 0.36, life: 2.7, colors: INK.aqua, seed: 29 });
      // 開ききったあと、まわりで小さな花がいくつも咲く（千輪）
      const palette = [INK.pink, INK.aqua, INK.gold, INK.green];
      for (let i = 0; i < 26; i++) {
        const a = i * GOLDEN;
        const far = r * (0.35 + 0.65 * Math.sqrt(rnd(i * 4.3 + 1)));
        drawBurst(g, x + Math.cos(a) * far, y1 + Math.sin(a) * far * 0.9 + r * 0.08, d - 1.6 - rnd(i * 6.7) * 1.7, {
          n: small ? 14 : 20, r: r * 0.15, life: 1, colors: palette[i % 4], seed: i * 7, trail: 2, gap: 0.05, drop: 3,
        });
      }
      // 締めに、左右へ 4 発
      ([[0.14, 0.3, 2.7], [0.86, 0.36, 3.0], [0.2, 0.68, 3.4], [0.8, 0.7, 3.6]] as const).forEach(([u, v, at], i) =>
        drawBurst(g, W * u, page.topY + rows * v, d - at, {
          n: small ? 60 : 90, r: r * 0.36, life: 1.9, colors: palette[i], seed: 40 + i, trail: 4, gap: 0.05, drop: 4, bold: true,
        }),
      );
    },
  };
}

// ---------- ロケット ----------
const CAPSULE = ['..w..', '.www.', '.wkw.', 'wwwws', 'wwwws', 'bbbbb'];
const CORE = [
  'wwwws', 'wwwws', 'wbbws', 'wbwbs', 'wbbws', 'wbwbs', 'wwwws', 'wwwws', 'wwwws', 'bbbbb',
  'wwwws', 'wwwws', 'wwwws', 'wwwws', 'wwwws', 'bbbbb', 'wwwws', 'wwwws', '.kkk.', 'kkkkk',
];
const BOOSTER = ['.r.', 'rrr', 'wws', 'wws', 'wws', 'rrr', 'wws', 'wws', 'wws', 'wws', 'wws', 'wws', 'rrr', 'wws', '.k.', 'kkk'];
const ROCKET_COLORS: Record<string, string> = { w: '#f4f7fc', s: '#b4c0d6', b: '#0055ff', k: '#2b3550', r: '#ef5b4c' };
const ROCKET_H = CAPSULE.length + CORE.length;
const DIGITS: Record<number, string[]> = {
  3: ['###', '..#', '.##', '..#', '###'],
  2: ['###', '..#', '###', '#..', '###'],
  1: ['.#.', '##.', '.#.', '.#.', '###'],
};

/** (x, y) は上辺の中央。lean を付けると下へ行くほど横にずれ、傾いて見える */
function part(g: Ctx, rows: string[], x: number, y: number, lean = 0) {
  const w = rows[0].length;
  rows.forEach((row, j) => {
    const shift = lean * (j - rows.length / 2);
    for (let i = 0; i < w; i++) {
      if (row[i] !== '.') dot(g, x - (w - 1) / 2 + i + shift, y + j, 1, 1, ROCKET_COLORS[row[i]]);
    }
  });
}

/** 煙の玉。age が進むほどドットが欠けて消える */
function puff({ g, rows, paperY }: Page, x: number, y: number, r: number, age: number, hot: boolean) {
  if (y + r < 0 || y - r > rows) return;
  const cx = Math.round(x);
  const cy = Math.round(y);
  const R = Math.ceil(r);
  for (let j = -R; j <= R; j++) {
    for (let i = -R; i <= R; i++) {
      if (i * i + j * j > r * r || bayer(cx + i, cy + j) < age * 1.15 - 0.15) continue;
      const lit = i + j < -r * 0.3;
      dot(g, cx + i, cy + j, 1, 1, hot ? (lit ? '#ffc65c' : '#e88a3c') : cy + j < paperY ? (lit ? '#ccd6e8' : '#9dabc8') : lit ? '#b6c3df' : '#7485ae');
    }
  }
}

function flame(g: Ctx, x: number, y: number, len: number, w: number, s: number, floor: number) {
  const n = len * (0.8 + 0.35 * rnd(Math.floor(s * 24) + x));
  for (let j = 0; j < n && y + j < floor; j++) {
    const p = j / n;
    const half = Math.max(0, Math.round((w / 2) * (1 - p * p)));
    dot(g, x - half, y + j, half * 2 + 1, 1, p < 0.22 ? '#fff3c4' : p < 0.58 ? '#ffc53d' : '#f2662a');
  }
}

/** 国際宇宙ステーション。(x, y) は中心、返り値は下側ドッキングポートの y */
function drawStation(g: Ctx, x: number, y: number, small: boolean, s: number) {
  const arm = small ? 27 : 42;
  const panelW = small ? 5 : 7;
  const panelH = small ? 10 : 15;
  const cx = Math.round(x);
  const cy = Math.round(y);
  for (const side of [-1, 1]) {
    for (const at of [arm - panelW / 2, arm - panelW * 1.5 - 2]) {
      const left = Math.round(cx + side * at - panelW / 2);
      for (const top of [cy - 2 - panelH, cy + 3]) {
        dot(g, left, top, panelW, panelH, '#d8923a');
        for (let j = 2; j < panelH; j += 3) dot(g, left, top + j, panelW, 1, '#f3bd62');
        dot(g, left + Math.floor(panelW / 2), top, 1, panelH, '#7c4a20');
      }
      dot(g, left + Math.floor(panelW / 2), cy - 2, 1, 5, '#94a3b8');
    }
    // 放熱板
    const fin = Math.round(cx + side * (small ? 8 : 13));
    dot(g, fin - 1, cy + 2, 3, small ? 6 : 9, '#e8eef8');
    dot(g, fin, cy + 2, 1, small ? 6 : 9, '#b9c6dc');
  }
  // トラス
  dot(g, cx - arm, cy, arm * 2 + 1, 1, '#dbe4f0');
  for (let i = -arm; i <= arm; i += 2) dot(g, cx + i, cy + 1, 1, 1, '#8393b0');
  // 与圧モジュール（右の横向きが「きぼう」）
  const top = small ? 8 : 12;
  const bottom = small ? 9 : 13;
  dot(g, cx - 2, cy - top, 5, top + bottom, '#eef3fa');
  dot(g, cx + 2, cy - top, 1, top + bottom, '#a9b7cf');
  for (let j = -top + 3; j < bottom; j += 5) dot(g, cx - 2, cy + j, 5, 1, '#8b9ab6');
  const lab = small ? 5 : 8;
  dot(g, cx - 2 - lab, cy + 4, lab, 3, '#dfe7f2');
  dot(g, cx + 3, cy + 4, lab, 3, '#f4f7fc');
  dot(g, cx + 2 + Math.ceil(lab / 2), cy + 5, 1, 1, '#e5383b');
  dot(g, cx - 1, cy + bottom, 3, 1, '#8393b0');
  if (Math.floor(s * 2) % 2 === 0) {
    dot(g, cx - arm - 1, cy, 1, 1, '#ff5a4d');
    dot(g, cx + arm + 1, cy, 1, 1, '#4ade80');
  }
  return cy + bottom + 1;
}

const FLIGHT = { count: 0.4, ignite: 2.6, lift: 3.1 };
const COUNT_STEP = 0.8;

const PAD_Y = HORIZON + 13;
const padX = (W: number, small: boolean) => Math.round(W * (small ? 0.456 : 0.473));

/** 発射台に立つ、または飛んでいる機体。(x, y) は先端の中央 */
function drawRocket(g: Ctx, x: number, y: number, boosters: boolean) {
  outlined((dx, dy) => {
    part(g, CORE, x + dx, y + CAPSULE.length + dy);
    part(g, CAPSULE, x + dx, y + dy);
    if (!boosters) return;
    part(g, BOOSTER, x - 4 + dx, y + 9 + dy);
    part(g, BOOSTER, x + 4 + dx, y + 9 + dy);
  });
}

/**
 * 湾に浮かぶ発射台。フッターが見えたときから置いておき、打ち上げ後は台だけが残る。
 * clock は灯りと波の動き
 */
export function drawLaunchPad({ g, W, small }: Stage, clock: number, rocket: boolean) {
  const x = padX(W, small);
  const mast = 24;
  dot(g, x + 8, PAD_Y - mast, 2, mast, '#64748b');
  for (let j = 2; j < mast; j += 4) dot(g, x + 8, PAD_Y - j, 2, 1, '#cbd5e1');
  if (rocket) dot(g, x + 5, PAD_Y - 17, 3, 1, '#94a3b8');
  if (Math.floor(clock * 1.5) % 2 === 0) dot(g, x + 8, PAD_Y - mast - 1, 1, 1, '#ff5a4d');
  dot(g, x - 11, PAD_Y, 23, 3, '#8593ad');
  dot(g, x - 11, PAD_Y, 23, 1, '#cbd5e1');
  for (let i = -10; i < 11; i += 4) dot(g, x + i, PAD_Y + 1, 2, 1, '#f6c343');
  for (let i = 0; i < 7; i++) dot(g, x - 14 + i * 4 + (Math.floor(clock * 3 + i) % 2), PAD_Y + 3 + (i % 2), 3, 1, '#a8c4e8');
  if (rocket) drawRocket(g, x, PAD_Y - ROCKET_H, true);
}

function rocketShow(climb: number): Show {
  const span = clamp(climb / 520, 5.5, 9);
  const dock = FLIGHT.lift + span;
  const leave = dock + 1.7;
  const boosterOff = FLIGHT.lift + span * 0.42;
  const coreOff = FLIGHT.lift + span * 0.72;
  const flight = cruise(0.3, 0.34);

  /** ISS の中心。サイトの一番上の画面の、ヘッダーより下 */
  const stationY = ({ rows, topY, small }: Page) => topY + Math.max(Math.round(rows * 0.3), small ? 56 : 46);
  const port = (small: boolean) => (small ? 10 : 14);
  const noseAt = (page: Page, s: number) =>
    mix(
      page.sceneY + PAD_Y - ROCKET_H,
      stationY(page) + port(page.small),
      flight((s - FLIGHT.lift) / span),
    );

  const draw = (page: Page, s: number) => {
    const { g, W, sceneY, small } = page;
    const x = padX(W, small);

    // カウントダウン（機体の真上に大きく）
    const tick = (s - FLIGHT.count) / COUNT_STEP;
    if (tick >= 0 && tick < 3 && tick % 1 < 0.82) {
      const size = small ? 2 : 3;
      const top = sceneY + PAD_Y - ROCKET_H - size * 5 - 4;
      outlined((dx, dy) =>
        DIGITS[3 - Math.floor(tick)].forEach((row, j) =>
          [...row].forEach((ch, i) => {
            if (ch === '#') dot(g, x + (i - 1.5) * size + 0.5 + dx, top + j * size + dy, size, size, '#ffffff');
          }),
        ),
      );
    }

    // 発射台のまわりに広がる煙
    const sea = sceneY + PAD_Y;
    for (let i = 0; i < 34; i++) {
      const born = FLIGHT.ignite + i * 0.05;
      const d = s - born;
      const life = 1.8 + rnd(i) * 1.2;
      if (d < 0 || d > life) continue;
      const side = i % 2 ? 1 : -1;
      const run = (1 - Math.exp(-1.6 * d)) * (small ? 24 : 40) * (0.35 + rnd(i * 3.9) * 0.65);
      puff(page, x + side * run, sea - 1 - d * 2.2 * rnd(i * 2.1), 2.5 + d * 1.7, d / life, d < 0.22);
    }
    // 飛んだあとに残る煙
    const wake = 1.9;
    for (let born = Math.max(FLIGHT.lift + 0.2, s - wake); born < Math.min(s, coreOff); ) {
      const y = noseAt(page, born);
      const speed = (y - noseAt(page, born + 0.02)) / 0.02;
      const d = s - born;
      const i = Math.round(born * 60);
      puff(page, x + (rnd(i) - 0.5) * (3 + d * 5), y + ROCKET_H + 6, 1.8 + d * 1.9, d / wake, d < 0.07);
      born += clamp(4 / speed, 0.011, 0.075);
    }

    // ISS は右から現れ、ドッキング後に一緒に左へ去る
    const arrive = 1 - (1 - ramp(s, dock - 2.6, dock - 0.5)) ** 3;
    const away = ramp(s, leave, leave + 2.9) ** 2;
    const sx = mix(W + 56, x, arrive) - away * (x + 60);
    const sy = stationY(page) - (1 - arrive) * 14 - away * 20;
    const near = s > dock - 2.6;
    if (near) outlined((dx, dy) => drawStation(g, sx + dx, sy + dy, small, s));

    const docked = s >= dock;
    const shake = s > FLIGHT.ignite && s < FLIGHT.lift + 0.7 ? (Math.floor(s * 30) % 2) * 0.9 : 0;
    const nx = docked ? sx : x + shake;
    const ny = docked ? sy + port(small) : noseAt(page, s);
    // 海面より下は描かない（落ちてきた部品が道路の手前に出ないように）
    g.save();
    g.beginPath();
    g.rect(0, 0, W, sea + 3);
    g.clip();

    // 切り離した部品は、いったん惰性で上がってから落ちる
    const falling = (rowsOf: string[], off: number, dx: number, dy: number, side: number) => {
      const d = s - off;
      if (d < 0 || d > 1.9 || (d > 1.3 && Math.floor(d * 14) % 2)) return;
      const v = (noseAt(page, off - 0.05) - noseAt(page, off)) / 0.05;
      // 機体から見て後ろへ離れていく
      const y = noseAt(page, off) + dy - v * 0.8 * d + 70 * d * d;
      outlined((ox, oy) => part(g, rowsOf, x + dx + side * d * 13 + ox, y + oy, side * Math.min(0.75, d * 0.6)));
    };
    falling(BOOSTER, boosterOff, -4, 9, -1);
    falling(BOOSTER, boosterOff, 4, 9, 1);
    falling(CORE, coreOff, 0, CAPSULE.length, 0.35);

    const thrust = s > FLIGHT.ignite ? ramp(s, FLIGHT.ignite, FLIGHT.lift) + ramp(s, FLIGHT.lift + 0.6, FLIGHT.lift + 1.8) * 0.7 : 0;
    if (s < coreOff) {
      const boosters = s < boosterOff;
      if (thrust > 0) {
        if (boosters) for (const side of [-4, 4]) flame(g, nx + side, ny + 25, 9 * thrust, 3, s + side, sea + 2);
        flame(g, nx, ny + ROCKET_H, (boosters ? 14 : 11) * thrust, 4, s, sea + 2);
      }
      drawRocket(g, nx, ny, boosters);
    } else if (!docked && Math.floor(s * 9) % 3 !== 0) {
      // カプセルだけになったら、姿勢制御の小さな噴射で近づく
      dot(g, nx, ny + CAPSULE.length, 1, 2, '#38a3ff');
      if (Math.floor(s * 6) % 2) dot(g, nx - 4, ny + 4, 1, 1, '#38a3ff');
      else dot(g, nx + 4, ny + 4, 1, 1, '#38a3ff');
    }
    if (s >= coreOff) outlined((dx, dy) => part(g, CAPSULE, nx + dx, ny + dy));
    g.restore();

    // ドッキング成功の合図
    const d = s - dock;
    if (d > 0 && d < 1.3) {
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const far = 5 + d * 14;
        if (rnd(i + Math.floor(d * 12) * 3) > d / 1.3) dot(g, nx + Math.cos(a) * far, ny + Math.sin(a) * far, 1, 1, i % 2 ? '#0055ff' : '#16a34a');
      }
    }
  };

  return {
    launch: FLIGHT.lift,
    night: false,
    duration: leave + 3.1,
    focus: noseAt,

    // 飛び立つまでは街のキャンバスに描き、スクロールしてもフッターとずれないようにする
    water(stage, s) {
      const { g, W, small } = stage;
      const x = padX(W, small);
      if (s > FLIGHT.ignite && s < FLIGHT.lift + 2.2) {
        // 噴射の照り返し
        for (let i = 0; i < 16; i++) {
          const w = 3 + Math.floor(rnd(i) * 7);
          dot(g, x + (rnd(i * 3.3 + Math.floor(s * 12)) - 0.5) * 60, HORIZON + 5 + Math.floor(rnd(i * 7.1) * 15), w, 1, i % 3 ? '#f7b14e' : '#ffe9a8');
        }
      }
      drawLaunchPad(stage, s, false);
      if (s < FLIGHT.lift) draw({ ...stage, rows: H, sceneY: 0, topY: 0, paperY: 0 }, s);
    },

    page(page, s) {
      if (s >= FLIGHT.lift) draw(page, s);
    },
  };
}

