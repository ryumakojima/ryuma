/**
 * フッターのピクセルアニメーション「Tokyo × Sydney — 湾をはさんだ2拠点の1日」。
 * 奥の左=東京（富士山・東京タワー・スカイツリー・ビル群）、
 * 奥の右=シドニー（ハーバーブリッジ・オペラハウス・CBD・シドニータワー）、
 * 中ほど=2都市をつなぐ湾（フェリー・ヨット）、
 * 手前=画面の左端から右端まで途切れない湾岸道路（Floor OSの飲食店・RestPilotのトラック/タクシー・散歩する人）。
 * 描画はすべて時刻 t(秒) の純関数なので、任意の時点を再現できる。
 */

import { bayer, clamp, ease, mix, ramp, rnd } from './pixel';

export const LOOP = 64;
export const H = 120;
export const HORIZON = 74;
export const QUAY = 97; // 手前の岸壁の上端（ここから下は全幅の遊歩道と道路）
export const NIGHT = '#0a1230'; // フッター背景と同色（上端を継ぎ目なくつなぐ）

/** 街のキャンバスへ重ね描きするときの描画先 */
export interface Stage {
  g: CanvasRenderingContext2D;
  W: number;
  small: boolean;
}
/** 演出（footerShow.ts）が街の途中の層へ描くための差し込み口 */
export interface Layers {
  sky?: (stage: Stage) => void;
  water?: (stage: Stage) => void;
}

type Pal = Record<string, string>;
type Sprite = { r: HTMLCanvasElement; l: HTMLCanvasElement; w: number; h: number };

// ---------- math ----------
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const toHex = (c: number[]) =>
  `#${c.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('')}`;
const lerpHex = (a: string, b: string, p: number) =>
  toHex(rgb(a).map((v, i) => mix(v, rgb(b)[i], p)));

// ---------- sprites (右向き) ----------
const TRUCK_ROWS = [
  'wwwwwwwwwww.......',
  'wbbbbbbbbbw.cccc..',
  'wwwwwwwwwww.cggc..',
  'wwwwwwwwwww.cggcc.',
  'wsssssssssw.ccccc.',
  'wwwwwwwwwww.ccccy.',
  '.kk.....kk...kk...',
  '.kk.....kk...kk...',
];

const TAXI_ROWS = [
  '.....rr......',
  '...bbbbbbb...',
  '..bggbggbgb..',
  'bbbbbbbbbbbby',
  'bsssssssssssb',
  '..kk.....kk..',
];

const FERRY_ROWS = [
  '.....wwwwwww.......',
  '...wwwwwwwwwww.....',
  '..wyywyywyywyyw....',
  '.ggggggggggggggg...',
  'ggggggggggggggggg..',
  '.ddddddddddddddd...',
];

const SAIL_ROWS = [
  '...w..',
  '..ww..',
  '..www.',
  '.wwww.',
  '.wwww.',
  'bbbbbb',
];

const MOON_ROWS = [
  '..mm..',
  '.mm...',
  'mm....',
  'mm....',
  '.mm...',
  '..mmm.',
];

const WALKER_A = ['..h.', '.cc.', '.cc.', '.p.p', 'p..p'];
const WALKER_B = ['..h.', '.cc.', '.cc.', '..pp', '..pp'];

function sprite(rows: string[], pal: Pal): Sprite {
  const w = Math.max(...rows.map((r) => r.length));
  const make = (flip: boolean) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = rows.length;
    const g = c.getContext('2d')!;
    rows.forEach((row, y) =>
      [...row].forEach((ch, x) => {
        if (!pal[ch]) return;
        g.fillStyle = pal[ch];
        g.fillRect(flip ? w - 1 - x : x, y, 1, 1);
      }),
    );
    return c;
  };
  return { r: make(false), l: make(true), w, h: rows.length };
}

// ---------- timeline ----------
/** [t, 中空, 地平線, 地面の明るさ, 夜の深さ(0=昼, 1=夜)] */
const SKY: [number, string, string, number, number][] = [
  [0, '#121c46', '#2e386d', 0.44, 0.85],
  [6, '#23427d', '#ec9868', 0.78, 0.25],
  [14, '#2458a8', '#9bcbe6', 0.98, 0.0],
  [28, '#265eb4', '#b6d6e8', 1.0, 0.0],
  [38, '#354994', '#f2b778', 0.88, 0.16],
  [44, '#292e6c', '#d66b64', 0.68, 0.58],
  [50, '#161e4e', '#2e376b', 0.46, 0.92],
  [58, '#0f173e', '#1e2956', 0.38, 1.0],
  [64, '#121c46', '#2e386d', 0.44, 0.85],
];

// 05:00 (300m) から翌 05:00 (1740m) まで 64 秒で 1 日が巡る
const CLOCK: [number, number][] = [
  [0, 300],
  [8, 420],
  [20, 660],
  [32, 930],
  [44, 1110],
  [54, 1320],
  [64, 1740],
];

function minutesAt(t: number): number {
  const tt = ((t % LOOP) + LOOP) % LOOP;
  const i = Math.max(0, CLOCK.findIndex(([k], n) => tt >= k && tt < (CLOCK[n + 1]?.[0] ?? Infinity)));
  const [a, b] = [CLOCK[i], CLOCK[i + 1] ?? CLOCK[i]];
  return Math.floor(mix(a[1], b[1], ramp(tt, a[0], b[0])) / 10) * 10;
}

function formatClock(totalMinutes: number): string {
  const m = ((totalMinutes % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

export function clockAt(t: number): { tokyo: string; sydney: string } {
  const tyo = minutesAt(t);
  return {
    tokyo: formatClock(tyo),
    sydney: formatClock(tyo + 120), // AEDT (UTC+11) = JST (UTC+9) + 2h
  };
}

function skyAt(t: number) {
  let i = 0;
  while (i < SKY.length - 2 && t >= SKY[i + 1][0]) i++;
  const [a, b] = [SKY[i], SKY[i + 1]];
  const p = ramp(t, a[0], b[0]);
  const lerp = (x: string, y: string) => rgb(x).map((v, n) => mix(v, rgb(y)[n], p));
  return {
    mid: lerp(a[1], b[1]),
    low: lerp(a[2], b[2]),
    light: mix(a[3], b[3], p),
    night: mix(a[4], b[4], p),
  };
}

// ---------- scene ----------
export function createScene(canvas: HTMLCanvasElement) {
  const g = canvas.getContext('2d')!;

  const truckSprite = sprite(TRUCK_ROWS, {
    w: '#eef2f8',
    b: '#4d8bff',
    s: '#cbd5e1',
    c: '#dce4f0',
    g: '#2a4168',
    y: '#fde047',
    k: '#111827',
  });

  const taxiPal = { b: '#f6c343', s: '#d99a26', g: '#2a4168', y: '#fffbe0', k: '#0b1020' };
  const taxiCruise = sprite(TAXI_ROWS, { ...taxiPal, r: '#ef4444' });
  const taxiRest = sprite(TAXI_ROWS, { ...taxiPal, r: '#34d399' });

  const ferrySprite = sprite(FERRY_ROWS, {
    w: '#f1f5f9',
    y: '#fde68a',
    g: '#15803d',
    d: '#0f4c28',
  });

  const sailSprite = sprite(SAIL_ROWS, {
    w: '#f4f7fb',
    b: '#334155',
  });

  const moonSprite = sprite(MOON_ROWS, {
    m: '#f1f5fd',
  });

  const walkers = [
    { a: sprite(WALKER_A, { h: '#f1c6a0', c: '#60a5fa', p: '#94a3b8' }), b: sprite(WALKER_B, { h: '#f1c6a0', c: '#60a5fa', p: '#94a3b8' }) },
    { a: sprite(WALKER_A, { h: '#f1c6a0', c: '#cbd5e1', p: '#64748b' }), b: sprite(WALKER_B, { h: '#f1c6a0', c: '#cbd5e1', p: '#64748b' }) },
  ];

  let W = 0;
  let backdrop = document.createElement('canvas');
  let backdropKey = '';

  const px = (x: number, y: number, w: number, h: number, c: string) => {
    g.fillStyle = c;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };

  const put = (s: Sprite, x: number, y: number, right: boolean) =>
    g.drawImage(right ? s.r : s.l, Math.round(x - s.w / 2), Math.round(y - s.h));

  /** 対岸の護岸。建物が海面に直接立って見えないよう、低い街並みと岸壁で足元をつなぐ */
  function drawShore(x0: number, x1: number, light: number, seed: number) {
    const low = lerpHex('#141d3c', '#354868', light);
    for (let x = x0; x < x1; x += 5) {
      const h = 3 + Math.floor(rnd(x * 3.3 + seed) * 4);
      px(x, HORIZON - h, Math.min(5, x1 - x), h, low);
    }
    px(x0, HORIZON, x1 - x0, 2, lerpHex('#2a3553', '#7886a0', light));
    px(x0, HORIZON + 2, x1 - x0, 1, lerpHex('#0c132b', '#22365c', light));
  }

  /** 空と海のベースグラデーション（0.5秒単位でキャッシュ） */
  function drawBackdrop(t: number) {
    const key = `${W}:${Math.floor(t * 2)}`;
    if (key === backdropKey) return;
    backdropKey = key;
    backdrop.width = W;
    backdrop.height = H;
    const b = backdrop.getContext('2d')!;
    const img = b.createImageData(W, H);
    const { mid, low } = skyAt(t);
    const top = rgb(NIGHT);

    const SKY_BANDS = 10;
    const skyBands = Array.from({ length: SKY_BANDS + 1 }, (_, i) => {
      const p = i / SKY_BANDS;
      return top.map((v, n) => (p < 0.45 ? mix(v, mid[n], p / 0.45) : mix(mid[n], low[n], (p - 0.45) / 0.55)));
    });

    const SEA_BANDS = 7;
    const seaTop = low.map((v, n) => mix(top[n], v, 0.52));
    const seaMid = mid.map((v, n) => mix(top[n], v, 0.48));
    const seaDeep = rgb('#08102b');
    const seaBands = Array.from({ length: SEA_BANDS + 1 }, (_, i) => {
      const p = i / SEA_BANDS;
      return seaTop.map((v, n) => (p < 0.4 ? mix(v, seaMid[n], p / 0.4) : mix(seaMid[n], seaDeep[n], (p - 0.4) / 0.6)));
    });

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const d = bayer(x, y);
        let c: number[];
        if (y < HORIZON) {
          const v = clamp(y / HORIZON) * SKY_BANDS;
          const i = Math.floor(v);
          c = skyBands[Math.min(SKY_BANDS, i + (v - i > d ? 1 : 0))];
        } else {
          const v = clamp((y - HORIZON) / (H - HORIZON)) * SEA_BANDS;
          const i = Math.floor(v);
          c = seaBands[Math.min(SEA_BANDS, i + (v - i > d ? 1 : 0))];
        }
        const o = (y * W + x) * 4;
        img.data[o] = c[0];
        img.data[o + 1] = c[1];
        img.data[o + 2] = c[2];
        img.data[o + 3] = 255;
      }
    }
    b.putImageData(img, 0, 0);
  }

  function drawStarsAndCelestial(t: number, sky: number, night: number) {
    // 星（夜・薄明に瞬く）
    if (night > 0.22) {
      const count = Math.floor(W * 0.14);
      for (let i = 0; i < count; i++) {
        const sx = Math.floor(rnd(i * 13.7 + 1) * W);
        const sy = 5 + Math.floor(rnd(i * 29.3 + 4) * (HORIZON - 24));
        const twinkle = Math.sin(t * 2.2 + i * 3.1);
        const thresh = 1 - (night - 0.22) * 1.1;
        if (rnd(i * 7.1) > thresh && twinkle > -0.2) {
          px(sx, sy, 1, 1, twinkle > 0.65 ? '#e0f2fe' : '#8ea8db');
        }
      }
    }

    // 太陽（朝〜夕）
    if (sky > 4 && sky < 44) {
      const p = ramp(sky, 4, 44);
      const sx = Math.round(W * mix(0.56, 0.38, p));
      const sy = Math.round(HORIZON - 12 - Math.sin(p * Math.PI) * 42);
      const r = 4;
      const col = p < 0.18 || p > 0.78 ? '#ffc078' : '#fff5d6';
      for (let j = -r; j <= r; j++) {
        for (let i = -r; i <= r; i++) {
          if (i * i + j * j <= r * r + 1 && sy + j < HORIZON) {
            px(sx + i, sy + j, 1, 1, col);
          }
        }
      }
    }

    // 三日月（夜・薄明に太平洋上空へ浮かぶ）
    if (night > 0.45) {
      put(moonSprite, Math.round(W * 0.51), 24, true);
    }
  }

  function drawClouds(t: number, light: number, night: number) {
    const col = night > 0.6 ? '#26335e' : light < 0.85 ? '#d98a7c' : '#dde8f2';
    const shade = night > 0.6 ? '#1a2448' : light < 0.85 ? '#a8646e' : '#b2c8dd';
    for (let i = 0; i < 5; i++) {
      const len = 18 + Math.floor(rnd(i + 2) * 20);
      const x = ((rnd(i * 17 + 3) * (W + 60) + t * (1.2 + rnd(i) * 0.8)) % (W + 60)) - 30;
      const y = 16 + Math.floor(rnd(i * 5 + 9) * 22);
      px(x, y, len, 2, col);
      px(x + 3, y - 2, Math.max(6, len - 8), 2, col);
      px(x + 1, y + 2, len - 2, 1, shade);
    }
  }

  /** 左遠景: 富士山（左ビル群の合間から雪化粧の稜線がのぞく） */
  function drawFuji(light: number, night: number, small: boolean) {
    const cx = Math.round(W * (small ? 0.11 : 0.135));
    const peakY = 44;
    const baseCol = lerpHex('#1b274b', '#4d6591', light * (1 - night * 0.45));
    const snowCol = light < 0.82 && night < 0.5 ? '#f5cfc0' : lerpHex('#566d9e', '#eef4fa', light);
    for (let y = peakY; y < HORIZON; y++) {
      const dy = y - peakY;
      const half = Math.round(2 + dy * 0.95 + dy * dy * 0.018);
      px(cx - half, y, half * 2, 1, baseCol);
      if (dy < 8) {
        const snowHalf = Math.round(2 + dy * 0.92);
        px(cx - snowHalf, y, snowHalf * 2, 1, snowCol);
      }
    }
  }

  /** 左: 東京スカイライン & 東京タワー & スカイツリー */
  function drawTokyoSkyline(t: number, light: number, night: number, small: boolean) {
    const endX = Math.round(W * (small ? 0.43 : 0.42));
    const backCol = lerpHex('#121a38', '#30446a', light);
    const frontCol = lerpHex('#182246', '#3d5178', light);
    const edgeCol = lerpHex('#243360', '#587099', light);

    // 遠景ビル群（富士山の稜線を隠さないよう中央左は低めに抜く）
    const backBuildings = [
      [0.01, 14, 15], [0.06, 12, 17], [0.18, 11, 21],
      [0.26, 15, 22], [0.31, 13, 27], [0.36, 14, 19],
    ];
    backBuildings.forEach(([u, bw, bh], idx) => {
      const bx = Math.round(W * u);
      const w = small ? Math.max(8, Math.round(bw * 0.75)) : bw;
      const by = HORIZON - bh;
      if (bx + w > endX) return;
      px(bx, by, w, bh, backCol);
      if (night > 0.25) {
        for (let wy = by + 3; wy < HORIZON - 2; wy += 3) {
          for (let wx = bx + 2; wx < bx + w - 2; wx += 3) {
            if (rnd(wx * 11 + wy * 3 + idx) < night * 0.55) {
              px(wx, wy, 1, 1, rnd(wx + wy) > 0.35 ? '#fcd38d' : '#93c5fd');
            }
          }
        }
      }
    });

    // 東京スカイツリー（デスクトップ幅のみ遠景右端に配置）
    if (!small) {
      const sx = Math.round(W * 0.385);
      const base = HORIZON;
      const tip = 28;
      const stCol = lerpHex('#33446b', '#cbd8ea', light);
      px(sx, tip, 1, 12, stCol);
      px(sx - 1, tip + 12, 3, 14, stCol);
      px(sx - 2, tip + 26, 5, base - (tip + 26), stCol);
      px(sx - 3, tip + 16, 7, 2, '#94a3b8');
      px(sx - 3, tip + 24, 7, 3, '#94a3b8');
      if (night > 0.3) {
        px(sx - 3, tip + 17, 7, 1, '#4d8bff');
        px(sx - 3, tip + 25, 7, 1, '#60a5fa');
      }
      if (Math.floor(t * 2) % 2 === 0) px(sx, tip - 1, 1, 1, '#ef4444');
    }

    drawShore(0, endX + (small ? 1 : 6), light, 1);

    // 前景ビル群
    const frontBuildings = [
      [0.01, 16, 18], [0.16, 12, 16],
      [0.27, 16, 24], [0.33, 14, 18], [0.39, 10, 13],
    ];
    frontBuildings.forEach(([u, bw, bh], idx) => {
      const bx = Math.round(W * u);
      const w = small ? Math.max(9, Math.round(bw * 0.78)) : bw;
      const by = HORIZON - bh;
      if (bx > endX - 6) return;
      px(bx, by, w, bh, frontCol);
      px(bx, by, 1, bh, edgeCol);
      if (bh >= 24 && Math.floor(t * 2 + idx) % 2 === 0) {
        px(bx + Math.floor(w / 2), by - 1, 1, 1, '#ef4444');
      }
      if (night > 0.2) {
        for (let wy = by + 3; wy < HORIZON - 2; wy += 3) {
          for (let wx = bx + 2; wx < bx + w - 2; wx += 3) {
            if (rnd(wx * 7.3 + wy * 19.1 + idx) < night * 0.65) {
              px(wx, wy, 1, 1, rnd(wx * 3 + wy) > 0.28 ? '#fde08d' : '#bfdbfe');
            }
          }
        }
      }
    });

    // 東京タワー（左エリアの主役シンボル）
    const tx = Math.round(W * 0.22);
    const tipY = 31;
    const red = night > 0.45 ? '#ff6b4a' : '#d94238';
    const white = night > 0.45 ? '#ffe7c2' : '#f1ece1';
    const glow = '#ffb454';
    for (let y = tipY; y < HORIZON; y++) {
      const p = (y - tipY) / (HORIZON - tipY);
      const half = Math.max(0, Math.round(0.4 + p * p * 7.2));
      const band = Math.floor(p * 7) % 2 === 0 ? red : white;
      if (half <= 1) {
        px(tx, y, 1, 1, band);
      } else {
        px(tx - half, y, 1, 1, band);
        px(tx + half, y, 1, 1, band);
        if (y % 3 === 0) {
          px(tx - half + 1, y, half * 2 - 1, 1, night > 0.5 ? glow : band);
        } else if (p < 0.72) {
          px(tx, y, 1, 1, night > 0.5 ? glow : band);
        }
      }
    }
    px(tx - 4, 54, 9, 3, night > 0.4 ? '#ffe09e' : white);
    px(tx - 3, 55, 7, 1, night > 0.4 ? '#ff8b4a' : '#2c3550');
    px(tx - 2, 43, 5, 2, night > 0.4 ? '#ffe09e' : white);
    if (Math.floor(t * 2.5) % 2 === 0) px(tx, tipY - 1, 1, 1, '#ff4d4d');
  }

  /** 一定速度で走り、最後だけ減速して止まる（0→1）。発進は driveOut で逆再生 */
  const driveIn = (q: number) => {
    const cruise = 0.72;
    const v = 1 / (cruise + (1 - cruise) / 2);
    return q < cruise ? v * q : 1 - (v * (1 - q) * (1 - q)) / (2 * (1 - cruise));
  };
  const driveOut = (q: number) => 1 - driveIn(1 - q);

  /** from から入って stop で休憩し、to へ抜ける 1 周期（p: 0→1） */
  function trip(p: number, from: number, stop: number, to: number) {
    const arrive = 0.42;
    const depart = 0.6;
    if (p < arrive) return { x: mix(from, stop, driveIn(p / arrive)), resting: false };
    if (p < depart) return { x: stop, resting: true };
    return { x: mix(stop, to, driveOut((p - depart) / (1 - depart))), resting: false };
  }

  /** 手前: 画面の端から端まで続く湾岸道路（Floor OS 飲食店・RestPilot の車両・LIFE OS 散歩道） */
  function drawWaterfront(t: number, light: number, night: number, small: boolean) {
    const walkY = QUAY + 7; // 遊歩道と車道の境
    const laneY = walkY + 7; // センターライン

    // 柵・遊歩道・車道はすべて全幅
    const rail = lerpHex('#3a4868', '#9aa8bf', light);
    px(0, QUAY - 3, W, 1, rail);
    for (let x = 3; x < W; x += 8) px(x, QUAY - 3, 1, 3, rail);
    px(0, QUAY, W, 1, lerpHex('#3a4664', '#a3afc2', light));
    px(0, QUAY + 1, W, 6, lerpHex('#263150', '#74829b', light));
    px(0, walkY, W, 1, lerpHex('#465373', '#b6c0cf', light));
    px(0, walkY + 1, W, H - walkY - 1, lerpHex('#141a2d', '#333d54', light));
    for (let x = 2; x < W; x += 10) px(x, laneY, 5, 1, lerpHex('#56627f', '#cbd5e1', light));
    px(0, H - 2, W, 1, lerpHex('#56627f', '#a8b4c6', light));

    // Floor OS: 温かみのあるガラス張りのレストラン店舗
    const bx = Math.round(W * 0.045);
    const bw = small ? 22 : 28;
    const by = QUAY - 9;
    px(bx, by, bw, 13, lerpHex('#1b2238', '#343f5e', light));
    for (let i = 0; i < bw; i++) {
      px(bx + i, by + 2, 1, 2, i % 4 < 2 ? '#1e3a8a' : '#e2e8f0');
    }
    px(bx + 2, by + 5, bw - 4, 7, night > 0.2 ? '#ffcf70' : '#f8e3b0');
    px(bx + 2, by + 10, bw - 4, 2, night > 0.2 ? '#e69c45' : '#d6bc88');
    px(bx + 5, by + 9, 4, 2, '#4a3525');
    if (bw > 24) px(bx + 16, by + 9, 4, 2, '#4a3525');
    const staffX = bx + 5 + Math.round((Math.sin(t * 0.9) * 0.5 + 0.5) * (bw - 12));
    px(staffX, by + 7, 2, 4, '#1e293b');
    px(bx + bw - 3, by + 1, 2, 1, Math.sin(t * 3.2) > 0 ? '#4d8bff' : '#1d4ed8');
    if (night > 0.25) px(bx + 2, by + 13, bw - 4, 2, 'rgba(255, 207, 112, 0.3)');

    // RestPilot: 休憩スポット標識（トラックはこの手前で一休みする）
    const restX = Math.round(W * 0.64);
    px(restX, QUAY - 7, 1, 11, lerpHex('#64748b', '#cbd5e1', light));
    px(restX - 3, QUAY - 12, 7, 6, '#0055ff');
    px(restX - 1, QUAY - 11, 1, 4, '#e0f2fe');
    px(restX, QUAY - 11, 2, 1, '#e0f2fe');
    px(restX + 1, QUAY - 10, 1, 1, '#e0f2fe');
    px(restX, QUAY - 9, 2, 1, '#e0f2fe');

    // 街灯（店舗と標識に重なる位置は避ける）
    const lampStep = small ? 32 : 40;
    for (let lx = Math.round(lampStep * 0.4); lx < W; lx += lampStep) {
      if ((lx > bx - 5 && lx < bx + bw + 2) || Math.abs(lx - restX) < 8) continue;
      px(lx, QUAY - 10, 1, 13, lerpHex('#475569', '#5b6b86', light));
      px(lx + 1, QUAY - 10, 3, 1, lerpHex('#64748b', '#5b6b86', light));
      if (night > 0.25) {
        px(lx + 2, QUAY - 9, 2, 1, '#fef08a');
        px(lx, QUAY + 2, 6, 2, 'rgba(254, 240, 138, 0.2)');
      }
    }

    // LIFE OS: 遊歩道を散歩する人（1ループで隣の人の位置まで進むので継ぎ目が出ない）
    const track = W + 16;
    const perSide = Math.max(1, Math.round(track / 170));
    for (let i = 0; i < 2; i++) {
      for (let n = 0; n < perSide; n++) {
        const u = (n + t / LOOP + i * 0.45) / perSide % 1;
        const wx = i === 0 ? u * track - 8 : W + 8 - u * track;
        const frame = Math.floor(t * 4 + i + n) % 2 === 0 ? walkers[i].a : walkers[i].b;
        put(frame, wx, walkY - 1 + i, i === 0);
      }
    }

    // RestPilot トラック（奥の車線を左端→右端へ。標識の前で一休み）
    const truck = trip((t % 32) / 32, -16, restX - 14, W + 18);
    const truckY = laneY - 1;
    put(truckSprite, truck.x, truckY, true);
    if (night > 0.25 && !truck.resting) {
      px(truck.x + 9, truckY - 3, 9, 2, 'rgba(254, 240, 138, 0.28)');
      px(truck.x - 10, truckY - 3, 1, 1, '#ef4444');
    }

    // RestPilot Taxi（手前の車線を右端→左端へ。飲食店の前で一休み）
    const taxi = trip(((t + 14) % 32) / 32, W + 16, bx + bw + 10, -16);
    const taxiY = H - 3;
    put(taxi.resting ? taxiRest : taxiCruise, taxi.x, taxiY, false);
    if (night > 0.25 && !taxi.resting) {
      px(taxi.x - 15, taxiY - 3, 8, 2, 'rgba(254, 240, 138, 0.28)');
      px(taxi.x + 6, taxiY - 3, 1, 1, '#ef4444');
    }
  }

  /** 右: シドニー（ハーバーブリッジ・オペラハウス・CBD・シドニータワー） */
  function drawSydneySkyline(t: number, light: number, night: number, small: boolean) {
    const bridgeL = Math.round(W * (small ? 0.51 : 0.56));
    const bridgeR = Math.round(W * (small ? 0.70 : 0.75));
    const bridgeSpan = bridgeR - bridgeL;
    const deckY = HORIZON - 9;

    drawShore(bridgeR - 2, W, light, 5);

    // 1. シドニーCBDスカイライン（奥）
    const cbdCol = lerpHex('#152042', '#3a4f78', light);
    const cbdEdge = lerpHex('#243461', '#5a739c', light);
    const cbdBuildings = [
      [0.85, 12, 19], [0.89, 14, 26], [0.93, 11, 22], [0.96, 14, 29],
    ];
    cbdBuildings.forEach(([u, bw, bh], idx) => {
      const bx = Math.round(W * u);
      const w = small ? Math.max(8, Math.round(bw * 0.78)) : bw;
      const by = HORIZON - bh;
      px(bx, by, w, bh, cbdCol);
      px(bx, by, 1, bh, cbdEdge);
      if (night > 0.22) {
        for (let wy = by + 3; wy < HORIZON - 2; wy += 3) {
          for (let wx = bx + 2; wx < bx + w - 2; wx += 3) {
            if (rnd(wx * 9.1 + wy * 5.7 + idx) < night * 0.62) {
              px(wx, wy, 1, 1, rnd(wx + wy * 2) > 0.35 ? '#fde08d' : '#bae6fd');
            }
          }
        }
      }
    });

    // シドニータワー（Sydney Tower Eye）
    const stx = Math.round(W * 0.925);
    const stTop = 32;
    px(stx, stTop, 1, HORIZON - stTop, lerpHex('#475569', '#cbd5e1', light));
    px(stx - 2, stTop + 9, 5, 3, night > 0.3 ? '#fbbf24' : '#d4a64a');
    px(stx - 1, stTop + 8, 3, 1, '#fef08a');
    if (Math.floor(t * 2 + 1) % 2 === 0) px(stx, stTop - 1, 1, 1, '#ef4444');

    // 2. シドニー・ハーバーブリッジ
    const steel = lerpHex('#334466', '#7b8eab', light);
    const steelLight = lerpHex('#4c628c', '#a9bad1', light);
    const pylonCol = lerpHex('#2b3552', '#8f99ad', light);

    for (let i = 0; i <= bridgeSpan; i++) {
      const u = i / bridgeSpan;
      const arch = Math.sin(u * Math.PI);
      const topY = Math.round(deckY - 4 - arch * 22);
      const botY = Math.round(deckY - arch * 15);
      const x = bridgeL + i;
      px(x, topY, 1, 1, steelLight);
      px(x, botY, 1, 1, steel);
      if (i % 4 === 0 && i > 3 && i < bridgeSpan - 3) {
        px(x, topY + 1, 1, deckY - topY - 1, steel);
      } else if (i % 2 === 0 && botY > topY + 1) {
        px(x, Math.round((topY + botY) / 2), 1, 1, steel);
      }
    }
    // 橋桁は両岸の陸まで伸ばす（左=ノースショアの丘、右=CBD）
    const deckCol = lerpHex('#1e293b', '#475569', light);
    const hillW = small ? 9 : 26;
    const hillX = bridgeL + 3 - hillW;
    const cityX = Math.round(W * 0.85);
    for (let i = 0; i < hillW; i++) {
      const u = i / hillW;
      const h = Math.round(9 * Math.min(1, u * 1.7) ** 0.6 + rnd(i * 5.1) * 1.4);
      px(hillX + i, HORIZON - h, 1, h, lerpHex('#14263a', '#3f6b5c', light));
    }
    px(hillX, HORIZON, hillW, 2, lerpHex('#2a3553', '#7886a0', light));
    px(hillX, HORIZON + 2, hillW, 1, lerpHex('#0c132b', '#22365c', light));
    const deckX = bridgeL - (small ? 3 : 6);
    px(deckX, deckY, cityX - deckX, 2, deckCol);
    for (let x = bridgeR + 6; x < cityX; x += 7) px(x, deckY + 2, 1, HORIZON - deckY - 2, deckCol);
    px(bridgeL - 2, deckY - 11, 4, 20, pylonCol);
    px(bridgeR - 2, deckY - 11, 4, 20, pylonCol);
    if (Math.floor(t * 2) % 2 === 0) {
      px(Math.round((bridgeL + bridgeR) / 2), deckY - 27, 1, 1, '#ef4444');
    }
    for (let c = 0; c < 3; c++) {
      const cp = (t * (0.09 + c * 0.02) + c * 0.37) % 1;
      const cx = bridgeL + Math.round(cp * bridgeSpan);
      px(cx, deckY - 1, 2, 1, c % 2 === 0 ? '#fef08a' : '#f87171');
    }

    // 3. シドニー・オペラハウス（ベネロング・ポイント）
    const ox = Math.round(W * (small ? 0.80 : 0.79));
    const podiumY = HORIZON - 2;
    const podiumW = small ? 28 : 38;
    px(ox - Math.floor(podiumW / 2), podiumY, podiumW, 4, lerpHex('#2b344d', '#8c96a8', light));

    const shellBright = night > 0.45
      ? '#f7e9c8'
      : light < 0.85
        ? '#f5d4c2'
        : '#f4f6fa';
    const shellMid = night > 0.45
      ? '#d8c59e'
      : light < 0.85
        ? '#cfa79f'
        : '#d3dce8';
    const shellShadow = lerpHex('#1e2948', '#687894', light);

    // 帆は先端が海側へ張り出し、背が丸くふくらむ形。口の内側にガラスの影を入れる
    const drawShell = (tip: number, h: number, w: number, dir: 1 | -1) => {
      for (let row = 0; row < h; row++) {
        const p = (row + 0.6) / h;
        const back = Math.max(1, Math.round(w * Math.sqrt(p * (2 - p))));
        const mouth = Math.round(h * 0.28 * p);
        const y = podiumY - h + row;
        for (let k = mouth; k <= back; k++) {
          const glass = p > 0.45 && k - mouth < 2;
          const c = glass ? (night > 0.4 ? '#f5b963' : shellShadow) : k === back ? shellMid : shellBright;
          px(tip + dir * k, y, 1, 1, c);
        }
      }
    };

    const sc = small ? 0.75 : 1;
    const shells: [number, number, number, 1 | -1][] = [
      [17, 9, 9, -1],
      [-1, 17, 13, 1],
      [-9, 14, 12, 1],
      [-17, 10, 11, 1],
    ];
    shells.forEach(([dx, h, w, dir]) =>
      drawShell(ox + Math.round(dx * sc), Math.round(h * sc), Math.round(w * sc), dir),
    );
  }

  /** 2都市をつなぐ湾の水面反射・フェリー・ヨット・遠洋船 */
  function drawWaterAndVessels(t: number, light: number, night: number, small: boolean) {
    const shimmerCol = night > 0.5 ? '#3b528c' : light < 0.85 ? '#e69f78' : '#a8d0ea';
    for (let i = 0; i < Math.floor(W * 0.13); i++) {
      const y = HORIZON + 3 + Math.floor(rnd(i * 19.3) * (QUAY - HORIZON - 7));
      const x = Math.floor(rnd(i * 7.7) * W);
      const wave = Math.sin(t * 2.1 + i * 1.7 + y * 0.4);
      if (wave > 0.35) {
        px(x, y, 2 + Math.floor(rnd(i) * 4), 1, shimmerCol);
      }
    }

    if (night > 0.25) {
      const tx = Math.round(W * 0.22);
      for (let y = HORIZON + 4; y < QUAY - 4; y += 2) {
        const sway = Math.round(Math.sin(t * 2.5 + y * 0.7) * 2);
        px(tx + sway - 2, y, 5, 1, y % 4 === 0 ? '#ff8b4a' : '#f5b963');
      }
      const ox = Math.round(W * (small ? 0.80 : 0.79));
      for (let y = HORIZON + 4; y < QUAY - 4; y += 2) {
        const sway = Math.round(Math.sin(t * 2.2 + y * 0.6) * 2);
        const w = Math.max(4, 18 - Math.floor((y - HORIZON) * 0.5));
        px(ox - Math.floor(w / 2) + sway, y, w, 1, 'rgba(247, 233, 200, 0.45)');
      }
      const bx = Math.round(W * (small ? 0.61 : 0.65));
      for (let y = HORIZON + 3; y < HORIZON + 18; y += 3) {
        const sway = Math.round(Math.sin(t * 2.0 + y) * 2);
        px(bx - 10 + sway, y, 20, 1, 'rgba(148, 163, 184, 0.28)');
      }
    }

    // 水平線の遠洋船（東京の岸と橋のたもとの丘の間だけを進む。海が狭い画面幅では出さない）
    const seaL = Math.round(W * 0.42) + 12;
    const seaR = Math.round(W * 0.56) - 29;
    if (!small && seaR - seaL > 12) {
      const sx = Math.round(mix(seaL, seaR, t / LOOP));
      px(sx - 4, HORIZON - 1, 9, 2, '#1e293b');
      px(sx - 1, HORIZON - 3, 3, 2, '#94a3b8');
      if (night > 0.3) px(sx, HORIZON - 2, 1, 1, '#fef08a');
    }

    // シドニー湾のヨット
    if (night < 0.7) {
      for (let i = 0; i < 2; i++) {
        const sx2 = W * (0.6 + i * 0.14) + Math.sin(t * 0.35 + i * 2) * 8;
        const sy2 = HORIZON + 11 + i * 5;
        put(sailSprite, sx2, sy2, i === 0);
      }
    }

    // シドニー・フェリー
    const ferryCycle = (t % 32) / 32;
    const goLeft = ferryCycle < 0.5;
    const fp = goLeft ? ferryCycle * 2 : 2 - ferryCycle * 2;
    const fx = mix(W * 0.88, W * 0.54, ease(fp, 0, 1));
    const fy = HORIZON + 18 + Math.round(Math.sin(t * 2.4) * 0.6);
    put(ferrySprite, fx, fy, !goLeft);
    const wakeDir = goLeft ? 1 : -1;
    for (let k = 0; k < 4; k++) {
      const wx = fx + wakeDir * (10 + k * 4);
      if (Math.floor(t * 6 + k) % 2 === 0) {
        px(wx, fy - 1, 2, 1, 'rgba(226, 232, 240, 0.6)');
      }
    }
  }

  /**
   * rawT=車や人の動き、rawSky=空の時刻（ふだんは同じ。演出中は空だけ先に夜へ進める）
   */
  function render(rawT: number, rawSky = rawT, layers: Layers = {}) {
    const wrap = (v: number) => ((v % LOOP) + LOOP) % LOOP;
    const t = wrap(rawT);
    const sky = wrap(rawSky);
    const small = W < 240;
    const { light, night } = skyAt(sky);

    drawBackdrop(sky);
    g.drawImage(backdrop, 0, 0);

    drawStarsAndCelestial(t, sky, night);
    drawClouds(t, light, night);
    layers.sky?.({ g, W, small });
    drawFuji(light, night, small);
    drawTokyoSkyline(t, light, night, small);
    drawSydneySkyline(t, light, night, small);
    drawWaterAndVessels(t, light, night, small);
    layers.water?.({ g, W, small });
    drawWaterfront(t, light, night, small);
  }

  function resize() {
    const css = canvas.clientWidth;
    const scale = css < 640 ? 2 : css < 1800 ? 3 : 4;
    W = Math.max(140, Math.ceil(css / scale));
    canvas.width = W;
    canvas.height = H;
    canvas.style.height = `${H * scale}px`;
    backdropKey = '';
  }

  resize();
  return { render, resize };
}

