// winter テーマの空の色。時刻に合わせて、背景・文字・カード・雪の光をまとめて決める。
// 昼（06:10〜17:30）と夜（17:30〜翌06:10）で別々の帯を持ち、明暗が切り替わる境目で
// 文字と背景が中途半端な灰色に沈まないようにしている。

export type RGB = readonly [number, number, number];

export interface SkyKey {
  /** 時刻（0..24。夜の帯では翌朝を 24 以上で表す） */
  h: number;
  /** 空の上端（ヒーロー上部・ヘッダー・ブラウザのバー） */
  skyTop: RGB;
  /** 空の中ほど（ヒーロー中央） */
  skyMid: RGB;
  /** ページの地（ヒーロー下端となめらかにつながる） */
  page: RGB;
  /** カードの面 */
  card: RGB;
  /** カードの見出し帯や図の背景 */
  subtle: RGB;
  /** 主な文字の色 */
  ink: RGB;
  /** 罫線や枠の基準色 */
  border: RGB;
  /** アクセントカラー */
  accent: RGB;
  /** 雪のハイライト（空からの光） */
  snowTop: RGB;
  /** 雪の中間色 */
  snowMid: RGB;
  /** 雪の底の影色 */
  snowBottom: RGB;
  /** 雪の落ち影の基準色 */
  snowShadow: RGB;
  /** 雪の輪郭・雪玉のくぼみの基準色 */
  snowStroke: RGB;
  /** 降る雪の粒・結晶の色 */
  flake: RGB;
  /** 舞う粉雪の影粒 */
  wispTint: RGB;
  /** 舞う粉雪の明粒 */
  wispLight: RGB;
}

export interface SnowPalette {
  /** パレットの変化を比べるための短い印 */
  key: string;
  dark: boolean;
  flake: string;
  flakeDotShadow: string;
  flakeCrystalShadow: string;
  ledgeTop: string;
  ledgeMid: string;
  ledgeBottom: string;
  ledgeShadow: string;
  ledgeStroke: string;
  ballTop: string;
  ballMid: string;
  ballBottom: string;
  ballStroke: RGB;
  ballDimple: string;
  slabStroke: string;
  wispTint: RGB;
  wispLight: RGB;
}

export interface WinterSky {
  hour: number;
  dark: boolean;
  themeColor: string;
  cssVars: Record<string, string>;
  snow: SnowPalette;
}

/** 昼と夜の境目（時）。日本の冬の日の出・日の入り前後に合わせる */
export const DAWN_HOUR = 6 + 10 / 60; // 06:10
export const DUSK_HOUR = 17 + 30 / 60; // 17:30

/** 空の色が更新されたことを知らせる document のイベント */
export const WINTER_SKY_CHANGE = 'ryvekt:wintersky';

// 昼の帯（06:10〜17:30）— 朝焼け → 朝陽 → 冬の朝 → 正午 → 午後 → 西日 → 夕焼け → 薄暮
export const DAY_KEYS: readonly SkyKey[] = [
  {
    h: DAWN_HOUR,
    skyTop: [205, 216, 236],
    skyMid: [229, 220, 232],
    page: [244, 231, 226],
    card: [255, 253, 251],
    subtle: [250, 245, 243],
    ink: [24, 22, 32],
    border: [224, 212, 216],
    accent: [22, 86, 224],
    snowTop: [255, 250, 245],
    snowMid: [249, 238, 233],
    snowBottom: [220, 212, 227],
    snowShadow: [88, 72, 98],
    snowStroke: [148, 134, 160],
    flake: [255, 250, 246],
    wispTint: [146, 132, 162],
    wispLight: [255, 251, 247],
  },
  {
    h: 7 + 5 / 60,
    skyTop: [208, 224, 242],
    skyMid: [229, 234, 242],
    page: [243, 237, 230],
    card: [255, 254, 253],
    subtle: [249, 248, 246],
    ink: [16, 18, 26],
    border: [220, 222, 230],
    accent: [8, 86, 242],
    snowTop: [255, 252, 247],
    snowMid: [248, 245, 240],
    snowBottom: [220, 227, 238],
    snowShadow: [78, 82, 102],
    snowStroke: [144, 152, 174],
    flake: [255, 253, 249],
    wispTint: [134, 144, 172],
    wispLight: [255, 253, 250],
  },
  {
    h: 8 + 45 / 60,
    skyTop: [218, 231, 244],
    skyMid: [229, 238, 247],
    page: [236, 242, 248],
    card: [255, 255, 255],
    subtle: [247, 250, 253],
    ink: [9, 11, 16],
    border: [212, 223, 236],
    accent: [0, 85, 255],
    snowTop: [255, 255, 255],
    snowMid: [245, 249, 254],
    snowBottom: [218, 230, 243],
    snowShadow: [68, 84, 106],
    snowStroke: [144, 161, 184],
    flake: [255, 255, 255],
    wispTint: [122, 146, 178],
    wispLight: [255, 255, 255],
  },
  {
    // 静かな冬の正午（これまでの winter テーマの色を基準にする）
    h: 12,
    skyTop: [228, 235, 244],
    skyMid: [233, 239, 246],
    page: [237, 241, 247],
    card: [255, 255, 255],
    subtle: [248, 250, 252],
    ink: [9, 9, 11],
    border: [215, 224, 236],
    accent: [0, 85, 255],
    snowTop: [255, 255, 255],
    snowMid: [246, 249, 253],
    snowBottom: [221, 231, 243],
    snowShadow: [71, 85, 105],
    snowStroke: [148, 163, 184],
    flake: [255, 255, 255],
    wispTint: [124, 146, 178],
    wispLight: [255, 255, 255],
  },
  {
    h: 14 + 45 / 60,
    skyTop: [223, 230, 242],
    skyMid: [233, 237, 244],
    page: [240, 239, 243],
    card: [255, 255, 254],
    subtle: [249, 249, 251],
    ink: [12, 12, 16],
    border: [217, 221, 232],
    accent: [4, 84, 248],
    snowTop: [255, 254, 253],
    snowMid: [247, 247, 251],
    snowBottom: [223, 227, 238],
    snowShadow: [74, 82, 104],
    snowStroke: [148, 156, 178],
    flake: [255, 254, 253],
    wispTint: [130, 144, 174],
    wispLight: [255, 254, 253],
  },
  {
    h: 16,
    skyTop: [206, 218, 232],
    skyMid: [227, 224, 232],
    page: [242, 231, 224],
    card: [255, 253, 250],
    subtle: [250, 246, 243],
    ink: [22, 18, 24],
    border: [222, 212, 214],
    accent: [18, 84, 230],
    snowTop: [255, 249, 243],
    snowMid: [248, 239, 233],
    snowBottom: [219, 213, 227],
    snowShadow: [88, 74, 96],
    snowStroke: [148, 138, 160],
    flake: [255, 249, 244],
    wispTint: [144, 134, 162],
    wispLight: [255, 250, 245],
  },
  {
    h: 16 + 45 / 60,
    skyTop: [195, 204, 224],
    skyMid: [222, 205, 217],
    page: [239, 221, 214],
    card: [254, 250, 248],
    subtle: [248, 241, 239],
    ink: [26, 20, 30],
    border: [216, 200, 208],
    accent: [30, 82, 218],
    snowTop: [255, 245, 238],
    snowMid: [245, 231, 228],
    snowBottom: [208, 198, 219],
    snowShadow: [94, 68, 98],
    snowStroke: [146, 128, 158],
    flake: [255, 246, 240],
    wispTint: [148, 126, 158],
    wispLight: [255, 247, 242],
  },
  {
    h: DUSK_HOUR,
    skyTop: [185, 194, 216],
    skyMid: [204, 206, 221],
    page: [221, 224, 234],
    card: [247, 248, 252],
    subtle: [238, 240, 247],
    ink: [18, 20, 32],
    border: [196, 202, 220],
    accent: [22, 84, 228],
    snowTop: [245, 247, 252],
    snowMid: [233, 237, 247],
    snowBottom: [199, 207, 227],
    snowShadow: [64, 72, 102],
    snowStroke: [128, 138, 168],
    flake: [246, 249, 255],
    wispTint: [126, 138, 172],
    wispLight: [247, 249, 255],
  },
];

// 夜の帯（17:30〜翌06:10）— ブルーアワー → 宵の口 → 夜空 → 深夜 → 未明 → 黎明 → 東雲前
export const NIGHT_KEYS: readonly SkyKey[] = [
  {
    h: DUSK_HOUR,
    skyTop: [20, 30, 66],
    skyMid: [30, 39, 79],
    page: [26, 34, 64],
    card: [35, 45, 82],
    subtle: [30, 39, 72],
    ink: [242, 245, 252],
    border: [58, 70, 110],
    accent: [110, 162, 255],
    snowTop: [220, 232, 251],
    snowMid: [184, 204, 232],
    snowBottom: [128, 155, 196],
    snowShadow: [8, 12, 32],
    snowStroke: [150, 176, 214],
    flake: [232, 241, 255],
    wispTint: [132, 158, 202],
    wispLight: [234, 242, 255],
  },
  {
    h: 18 + 30 / 60,
    skyTop: [14, 23, 54],
    skyMid: [20, 31, 68],
    page: [19, 28, 56],
    card: [27, 38, 72],
    subtle: [23, 33, 64],
    ink: [242, 246, 252],
    border: [48, 61, 98],
    accent: [104, 158, 255],
    snowTop: [218, 231, 250],
    snowMid: [181, 202, 231],
    snowBottom: [124, 151, 192],
    snowShadow: [5, 10, 26],
    snowStroke: [144, 172, 210],
    flake: [230, 240, 255],
    wispTint: [126, 154, 198],
    wispLight: [232, 241, 255],
  },
  {
    h: 20 + 30 / 60,
    skyTop: [10, 17, 42],
    skyMid: [15, 24, 55],
    page: [14, 22, 48],
    card: [22, 32, 64],
    subtle: [18, 27, 56],
    ink: [242, 246, 252],
    border: [42, 54, 88],
    accent: [98, 154, 255],
    snowTop: [216, 230, 250],
    snowMid: [178, 200, 230],
    snowBottom: [121, 148, 189],
    snowShadow: [4, 8, 22],
    snowStroke: [140, 168, 208],
    flake: [228, 239, 255],
    wispTint: [122, 150, 194],
    wispLight: [230, 240, 255],
  },
  {
    h: 24,
    skyTop: [7, 12, 30],
    skyMid: [11, 19, 43],
    page: [11, 18, 38],
    card: [18, 27, 53],
    subtle: [15, 23, 46],
    ink: [240, 245, 252],
    border: [36, 48, 78],
    accent: [94, 150, 255],
    snowTop: [213, 228, 249],
    snowMid: [174, 197, 228],
    snowBottom: [116, 144, 185],
    snowShadow: [3, 6, 18],
    snowStroke: [134, 162, 204],
    flake: [226, 238, 255],
    wispTint: [116, 144, 188],
    wispLight: [228, 239, 255],
  },
  {
    h: 28, // 04:00
    skyTop: [10, 16, 38],
    skyMid: [17, 25, 56],
    page: [16, 23, 48],
    card: [24, 33, 64],
    subtle: [20, 28, 56],
    ink: [241, 245, 252],
    border: [44, 54, 88],
    accent: [102, 154, 255],
    snowTop: [213, 227, 248],
    snowMid: [176, 196, 226],
    snowBottom: [118, 144, 185],
    snowShadow: [4, 7, 22],
    snowStroke: [138, 164, 204],
    flake: [228, 238, 255],
    wispTint: [120, 146, 190],
    wispLight: [230, 240, 255],
  },
  {
    h: 29 + 25 / 60, // 05:25
    skyTop: [19, 27, 60],
    skyMid: [33, 40, 78],
    page: [25, 30, 59],
    card: [34, 41, 76],
    subtle: [30, 36, 68],
    ink: [244, 244, 252],
    border: [58, 66, 104],
    accent: [114, 162, 255],
    snowTop: [226, 231, 248],
    snowMid: [192, 200, 226],
    snowBottom: [136, 147, 186],
    snowShadow: [8, 10, 30],
    snowStroke: [154, 166, 204],
    flake: [238, 240, 254],
    wispTint: [138, 150, 194],
    wispLight: [240, 242, 255],
  },
  {
    h: 24 + DAWN_HOUR, // 06:10
    skyTop: [27, 37, 75],
    skyMid: [49, 51, 91],
    page: [33, 36, 66],
    card: [43, 47, 82],
    subtle: [38, 42, 74],
    ink: [246, 244, 252],
    border: [68, 72, 110],
    accent: [122, 168, 255],
    snowTop: [236, 232, 244],
    snowMid: [204, 199, 222],
    snowBottom: [148, 144, 178],
    snowShadow: [12, 12, 32],
    snowStroke: [164, 162, 198],
    flake: [244, 240, 250],
    wispTint: [152, 150, 190],
    wispLight: [245, 242, 252],
  },
];

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixRgb = (a: RGB, b: RGB, t: number): RGB => [
  Math.round(mix(a[0], b[0], t)),
  Math.round(mix(a[1], b[1], t)),
  Math.round(mix(a[2], b[2], t)),
];
const smooth = (t: number) => 0.5 - 0.5 * Math.cos(clamp(t, 0, 1) * Math.PI);
const cssTriplet = (c: RGB) => `${c[0]} ${c[1]} ${c[2]}`;
const toHex = (c: RGB) =>
  `#${c.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('')}`;
const rgba = (c: RGB, a: number) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;

/** URL の ?sky=16:45 や ?sky=17.5 があればその時刻、なければ端末の現在時刻（0..24）を返す */
export function currentWinterHour(search = typeof window !== 'undefined' ? window.location.search : ''): number {
  if (search) {
    const raw = new URLSearchParams(search).get('sky');
    if (raw) {
      const m = /^(\d{1,2})(?::(\d{1,2}))?$/.exec(raw.trim());
      if (m) {
        const hh = Number(m[1]);
        const mm = m[2] ? Number(m[2]) : 0;
        if (hh >= 0 && hh <= 24 && mm >= 0 && mm < 60) return ((hh + mm / 60) % 24 + 24) % 24;
      }
      const n = Number(raw);
      if (Number.isFinite(n)) return ((n % 24) + 24) % 24;
    }
  }
  const now = new Date();
  return now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
}

function sampleKeys(keys: readonly SkyKey[], h: number): SkyKey {
  if (h <= keys[0].h) return keys[0];
  const last = keys[keys.length - 1];
  if (h >= last.h) return last;
  let i = 0;
  while (i < keys.length - 2 && h >= keys[i + 1].h) i++;
  const a = keys[i];
  const b = keys[i + 1];
  const t = smooth((h - a.h) / (b.h - a.h));
  return {
    h,
    skyTop: mixRgb(a.skyTop, b.skyTop, t),
    skyMid: mixRgb(a.skyMid, b.skyMid, t),
    page: mixRgb(a.page, b.page, t),
    card: mixRgb(a.card, b.card, t),
    subtle: mixRgb(a.subtle, b.subtle, t),
    ink: mixRgb(a.ink, b.ink, t),
    border: mixRgb(a.border, b.border, t),
    accent: mixRgb(a.accent, b.accent, t),
    snowTop: mixRgb(a.snowTop, b.snowTop, t),
    snowMid: mixRgb(a.snowMid, b.snowMid, t),
    snowBottom: mixRgb(a.snowBottom, b.snowBottom, t),
    snowShadow: mixRgb(a.snowShadow, b.snowShadow, t),
    snowStroke: mixRgb(a.snowStroke, b.snowStroke, t),
    flake: mixRgb(a.flake, b.flake, t),
    wispTint: mixRgb(a.wispTint, b.wispTint, t),
    wispLight: mixRgb(a.wispLight, b.wispLight, t),
  };
}

/** 指定時刻の冬の空と雪のパレットを計算する */
export function winterSkyAt(hour: number): WinterSky {
  const h = ((hour % 24) + 24) % 24;
  const dark = h < DAWN_HOUR || h >= DUSK_HOUR;
  const k = dark ? sampleKeys(NIGHT_KEYS, h < DAWN_HOUR ? h + 24 : h) : sampleKeys(DAY_KEYS, h);

  // 空の色味を帯びたニュートラル（zinc-50..950）を card・border・ink から導出する
  const z50 = dark ? mixRgb(k.card, k.border, 0.22) : mixRgb(k.card, k.page, 0.35);
  const z100 = dark ? mixRgb(k.card, k.border, 0.48) : mixRgb(k.card, k.border, 0.42);
  const z200 = k.border;
  const z300 = dark ? mixRgb(k.border, k.ink, 0.18) : mixRgb(k.border, k.ink, 0.14);
  const z400 = dark ? mixRgb(k.border, k.ink, 0.46) : mixRgb(k.border, k.ink, 0.34);
  const z500 = dark ? mixRgb(k.border, k.ink, 0.62) : mixRgb(k.border, k.ink, 0.54);
  const z600 = dark ? mixRgb(k.border, k.ink, 0.72) : mixRgb(k.border, k.ink, 0.68);
  const z700 = dark ? mixRgb(k.border, k.ink, 0.82) : mixRgb(k.border, k.ink, 0.78);
  const z800 = dark ? mixRgb(k.border, k.ink, 0.9) : mixRgb(k.border, k.ink, 0.88);
  const z900 = dark ? mixRgb(k.border, k.ink, 0.95) : mixRgb(k.border, k.ink, 0.94);
  const z950 = k.ink;

  const cardLine = dark ? mixRgb(k.card, k.border, 0.85) : mixRgb(k.card, k.border, 0.74);
  const btnBg = dark ? mixRgb(k.page, k.card, 0.85) : mixRgb(k.card, k.page, 0.16);
  const btnActive = dark ? mixRgb(k.card, k.border, 0.45) : k.card;
  const btnBorder = dark ? mixRgb(k.border, k.ink, 0.16) : mixRgb(k.border, k.ink, 0.12);

  const cssVars: Record<string, string> = {
    'color-scheme': dark ? 'dark' : 'light',
    '--c-white': cssTriplet(k.card),
    '--c-page': cssTriplet(k.page),
    '--c-copy': dark ? cssTriplet(z500) : cssTriplet(z600),
    '--c-subtle': cssTriplet(k.subtle),
    '--c-accent': cssTriplet(k.accent),
    '--c-zinc-50': cssTriplet(z50),
    '--c-zinc-100': cssTriplet(z100),
    '--c-zinc-200': cssTriplet(z200),
    '--c-zinc-300': cssTriplet(z300),
    '--c-zinc-400': cssTriplet(z400),
    '--c-zinc-500': cssTriplet(z500),
    '--c-zinc-600': cssTriplet(z600),
    '--c-zinc-700': cssTriplet(z700),
    '--c-zinc-800': cssTriplet(z800),
    '--c-zinc-900': cssTriplet(z900),
    '--c-zinc-950': cssTriplet(z950),
    '--winter-sky-top': cssTriplet(k.skyTop),
    '--winter-sky-mid': cssTriplet(k.skyMid),
    '--winter-border': toHex(k.border),
    '--winter-card-line': cssTriplet(cardLine),
    '--winter-card-border': toHex(dark ? mixRgb(k.border, k.ink, 0.08) : k.border),
    '--winter-card-shadow': dark
      ? '0 1px 2px rgba(2, 6, 20, 0.36), 0 14px 32px -14px rgba(2, 6, 20, 0.62)'
      : `0 1px 2px ${rgba(k.snowShadow, 0.06)}, 0 10px 28px -16px ${rgba(k.snowShadow, 0.16)}`,
    '--winter-btn-bg': toHex(btnBg),
    '--winter-btn-active': toHex(btnActive),
    '--winter-btn-border': toHex(btnBorder),
    // SpecimenArt.astro の図の色も空の明暗と色味に合わせる
    '--art-ink': toHex(z950),
    '--art-ink-sub': toHex(z800),
    '--art-mute': toHex(z600),
    '--art-border': toHex(cardLine),
    '--art-border-strong': toHex(z300),
    '--art-accent': toHex(k.accent),
    '--art-accent-text': dark ? toHex(mixRgb(k.accent, [255, 255, 255], 0.45)) : toHex(mixRgb(k.accent, [0, 20, 80], 0.38)),
    '--art-accent-soft': dark ? toHex(mixRgb(k.card, k.accent, 0.16)) : toHex(mixRgb(k.card, k.accent, 0.08)),
    '--art-accent-tint': dark ? toHex(mixRgb(k.card, k.accent, 0.42)) : toHex(mixRgb(k.card, k.accent, 0.4)),
    '--art-halo': dark ? toHex(mixRgb(k.card, k.accent, 0.24)) : toHex(mixRgb(k.card, k.accent, 0.15)),
    '--art-warn': dark ? '#d99a2b' : '#f59e0b',
    '--art-warn-deep': dark ? '#e0a33c' : '#d97706',
    '--art-warn-text': dark ? '#f3cd84' : '#92400e',
    '--art-warn-soft': dark ? '#33280f' : '#fef3c7',
    '--art-warn-bg': dark ? '#1d180d' : '#fffbeb',
    '--art-ok': dark ? '#2fae7c' : '#059669',
    '--art-ok-text': dark ? '#86dcb6' : '#065f46',
    '--art-ok-soft': dark ? '#10291f' : '#ecfdf5',
    '--art-card': toHex(k.card),
    '--art-on-ink': toHex(k.card),
    '--art-on-ink-sub': toHex(z300),
    '--art-flow': toHex(dark ? mixRgb(k.border, k.ink, 0.12) : mixRgb(k.border, k.ink, 0.08)),
    '--art-ring': toHex(z500),
    '--art-shadow': dark ? '#000000' : toHex(z950),
  };

  const ballBottom = mixRgb(k.snowBottom, k.snowStroke, dark ? 0.12 : 0.18);
  const snow: SnowPalette = {
    key: `${dark ? 'n' : 'd'}:${toHex(k.flake)}:${toHex(k.snowBottom)}`,
    dark,
    flake: toHex(k.flake),
    flakeDotShadow: rgba(k.snowShadow, dark ? 0.56 : 0.34),
    flakeCrystalShadow: rgba(k.snowShadow, dark ? 0.5 : 0.32),
    ledgeTop: toHex(k.snowTop),
    ledgeMid: toHex(k.snowMid),
    ledgeBottom: toHex(k.snowBottom),
    ledgeShadow: rgba(k.snowShadow, dark ? 0.48 : 0.28),
    ledgeStroke: rgba(k.snowStroke, dark ? 0.32 : 0.26),
    ballTop: toHex(k.snowTop),
    ballMid: toHex(mixRgb(k.snowTop, k.snowMid, 0.85)),
    ballBottom: toHex(ballBottom),
    ballStroke: k.snowStroke,
    ballDimple: rgba(k.snowStroke, dark ? 0.34 : 0.3),
    slabStroke: rgba(k.snowStroke, dark ? 0.38 : 0.4),
    wispTint: k.wispTint,
    wispLight: k.wispLight,
  };

  return {
    hour: h,
    dark,
    themeColor: toHex(k.skyTop),
    cssVars,
    snow,
  };
}

const APPLIED_KEYS = Object.keys(winterSkyAt(12).cssVars);

/** 現在の空の色を html と theme-color に当て、結果を返す */
export function applyWinterSky(hour = currentWinterHour()): WinterSky {
  const sky = winterSkyAt(hour);
  const root = document.documentElement;
  root.dataset.sky = sky.dark ? 'night' : 'day';
  for (const [prop, val] of Object.entries(sky.cssVars)) {
    root.style.setProperty(prop, val);
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', sky.themeColor);
  document.dispatchEvent(new CustomEvent(WINTER_SKY_CHANGE, { detail: sky }));
  return sky;
}

/** winter テーマを離れるときに、空の色で上書きした変数をすべて戻す */
export function clearWinterSky() {
  const root = document.documentElement;
  delete root.dataset.sky;
  for (const prop of APPLIED_KEYS) {
    root.style.removeProperty(prop);
  }
}

/** winter テーマの間、現在時刻に合わせて空の色を静かに更新し続ける。返す関数で止める */
export function startWinterSkySync(): () => void {
  let lastKey = '';
  let lastTop = '';

  const tick = () => {
    if (document.documentElement.dataset.theme !== 'snow') return;
    const sky = winterSkyAt(currentWinterHour());
    if (sky.snow.key === lastKey && sky.themeColor === lastTop) return;
    lastKey = sky.snow.key;
    lastTop = sky.themeColor;
    applyWinterSky(sky.hour);
  };

  tick();
  const timer = window.setInterval(tick, 30_000);
  const onVisible = () => {
    if (!document.hidden) tick();
  };
  document.addEventListener('visibilitychange', onVisible);

  return () => {
    window.clearInterval(timer);
    document.removeEventListener('visibilitychange', onVisible);
  };
}

