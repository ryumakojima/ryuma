// winter テーマで降る雪と、カードやボタンに積もる雪。
// - 降る雪・舞う粉・持ち上げた雪玉・かけら: 画面に固定した手前のキャンバスに毎フレーム描く
// - 着いた粒: 積もった雪の表面に乗り、沈みながら、その場所の雪を厚くする。雪玉にも乗る
// - 積もった雪と、その上の雪玉: 台ごとの小さなキャンバスを文書の側に置く。
//   スクロールではブラウザがページと一緒に動かすので、描き直しが遅れても台から離れない
import { createSnowballs } from './snowball';
import { currentWinterHour, WINTER_SKY_CHANGE, winterSkyAt, type SnowPalette, type WinterSky } from './winterSky';

interface Flake {
  x: number;
  y: number;
  prevY: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number; // 0.35 (far) .. 1.0 (near)
  alpha: number;
  phase: number;
  swaySpeed: number;
  swayAmp: number;
  angle: number;
  spin: number;
  isCrystal: boolean;
  shown: number; // 0..1。空中に現れるときの濃さ
}

/** 積もった雪に乗った粒。沈みながら、その場所の雪を厚くする */
interface Grain {
  ledge: Ledge;
  at: number; // 台の左端からの距離
  radius: number;
  alpha: number;
  angle: number | null; // null は丸い粒、数は結晶の向き
  age: number;
}

interface Puff {
  x: number;
  y: number;
  prevY: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  relandable: boolean;
}

/** スクロールで積もった雪から浮いた粉雪。1つが、細かい粒の集まり1枚ぶん */
interface Powder {
  ledge: Ledge; // 浮く前に積もっていた台
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number; // 広がりきったときの半径（px）
  image: HTMLCanvasElement;
  angle: number;
  spin: number;
  alpha: number;
  life: number;
  maxLife: number;
  lift: number; // 浮き上がる強さ（px/秒）
}

export interface Ledge {
  el: HTMLElement;
  kind: string;
  maxHeight: number;
  inset: number;
  overhang: number;
  cols: number;
  heights: Float32Array;
  seeded: boolean;
  lastWidth: number;
  rect: DOMRect;
  visible: boolean;
  fold: HTMLDetailsElement | null; // この中にある台。閉じている間は雪を出さない
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D | null;
  place: string; // いまの transform
  paintedWidth: number; // 0 はまだ描いていない
  paintedAt: number;
  settle: number; // 雪をならす残りフレーム数。0 なら止まっている
  dirty: boolean;
  urgent: boolean; // 触っている間は間引かずに描く
}

const BUCKET = 4; // CSS pixels per heightmap column
const SETTLE = 40; // 雪が動いたあと、ならし続けるフレーム数
const MELT = 0.8; // 着いた粒が、積もった雪になじむまでの秒数
const POWDER_REST = 20; // 粉が一度舞ってから、次に舞えるまでの秒数
const THIN = 1.4; // はじいたり玉にしたりしても残る、薄い雪の厚み
const GAIN = 0.34; // 粒の大きさのうち、雪の厚みになる割合
const REPAINT_MS = 120; // 降る雪で少しずつ積もる分を描き直す間隔
const EDGE = 10; // 影がはみ出す分の余白
const BALL_ROOM = 76; // 雪玉が載った台に足す上の余白
const HOLD_MS = 180; // これより長く押したら、雪玉を作り始める
const SWIPE_MS = 320; // 指でなぞるときは、これより短ければ雪をはじくだけ
const HOLD_LINK_MS = 400; // 押せる部品の上に積もった雪では、ゆっくりしたクリックと間違えないように長く待つ
const PRESSABLE = 'a, button, summary, input, select, textarea, label';

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/** 影つきの雪の粒。影のぼかしは重いので、大きさと濃さごとに一度だけ描いて使い回す */
interface Sprite {
  image: HTMLCanvasElement;
  half: number; // 中心から端まで（CSS px）
  r: number;
  alpha: number; // 焼き込んだ濃さ
}

function createSprites(dpr: number, palette: SnowPalette) {
  const cache = new Map<string, Sprite>();

  function make(r: number, alpha: number, pad: number, paint: (c: CanvasRenderingContext2D) => void): Sprite {
    const image = document.createElement('canvas');
    const px = Math.ceil((r + pad) * dpr) * 2;
    image.width = px;
    image.height = px;
    const c = image.getContext('2d');
    if (c) {
      c.setTransform(dpr, 0, 0, dpr, px / 2, px / 2);
      c.globalAlpha = alpha;
      paint(c);
    }
    return { image, half: px / 2 / dpr, r, alpha };
  }

  return (kind: 'dot' | 'crystal', radius: number, opacity: number): Sprite => {
    const r = Math.max(0.5, Math.round(radius * 2) / 2);
    const alpha = Math.min(1, Math.ceil(opacity * 10) / 10);
    const key = `${kind}${r}/${alpha}`;
    let sprite = cache.get(key);
    if (!sprite) {
      sprite = make(r, alpha, 4, (c) => {
        c.shadowColor = kind === 'dot' ? palette.flakeDotShadow : palette.flakeCrystalShadow;
        c.shadowBlur = kind === 'dot' ? 3 : 2.5;
        c.beginPath();
        if (kind === 'dot') {
          c.fillStyle = palette.flake;
          c.arc(0, 0, r, 0, Math.PI * 2);
          c.fill();
          return;
        }
        c.strokeStyle = palette.flake;
        c.lineWidth = Math.max(0.95, r * 0.22);
        c.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          const ca = Math.cos(a);
          const sa = Math.sin(a);
          c.moveTo(0, 0);
          c.lineTo(ca * r, sa * r);
          const bx = ca * r * 0.58;
          const by = sa * r * 0.58;
          const br = r * 0.32;
          c.moveTo(bx, by);
          c.lineTo(bx + Math.cos(a + 0.78) * br, by + Math.sin(a + 0.78) * br);
          c.moveTo(bx, by);
          c.lineTo(bx + Math.cos(a - 0.78) * br, by + Math.sin(a - 0.78) * br);
        }
        c.stroke();
      });
      cache.set(key, sprite);
    }
    return sprite;
  };
}

/** パウダースノーの集まり1枚。細かい粒を中ほどに濃く散らす。明るい背景でも見えるように、青みの影の粒も混ぜる */
function makeWisp(palette: SnowPalette): HTMLCanvasElement {
  const image = document.createElement('canvas');
  const size = 176;
  image.width = size;
  image.height = size;
  const ctx = image.getContext('2d');
  if (!ctx) return image;
  const [tr, tg, tb] = palette.wispTint;
  const [lr, lg, lb] = palette.wispLight;
  const tintAlpha = palette.dark ? 0.56 : 0.68;
  const lightAlpha = palette.dark ? 0.88 : 0.95;
  for (let i = 0; i < 1500; i++) {
    const far = Math.sqrt(Math.random()) * (size / 2 - 3);
    const angle = rand(0, Math.PI * 2);
    const s = rand(0.8, 2.1);
    const fade = (1 - far / (size / 2)) ** 1.3;
    ctx.fillStyle =
      i % 5 < 2
        ? `rgba(${tr}, ${tg}, ${tb}, ${tintAlpha * fade})`
        : `rgba(${lr}, ${lg}, ${lb}, ${lightAlpha * fade})`;
    ctx.fillRect(size / 2 + Math.cos(angle) * far, size / 2 + Math.sin(angle) * far * 0.8, s, s);
  }
  return image;
}

/** 雪を降らせ始める。返す関数で止めて片付ける */
export function startWinterSnow(canvas: HTMLCanvasElement): () => void {
  const rawCtx = canvas.getContext('2d');
  if (!rawCtx) return () => {};
  const ctx: CanvasRenderingContext2D = rawCtx;

  let width = window.innerWidth;
  let height = window.innerHeight; // いま見えている高さ。スマホではアドレスバーの出入りで変わる
  let skyHeight = height; // キャンバスの高さ。アドレスバーが隠れたときの高さで固定
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let palette = winterSkyAt(currentWinterHour()).snow;
  let sprite = createSprites(dpr, palette);

  // 積もった雪のキャンバスを入れる層。ヘッダー（z-30）の下をくぐる
  const layer = document.createElement('div');
  layer.setAttribute('aria-hidden', 'true');
  layer.id = 'drifts';
  layer.style.cssText = 'position:absolute;top:0;left:0;width:0;height:0;pointer-events:none;z-index:20';
  canvas.before(layer);

  let flakes: Flake[] = [];
  const puffs: Puff[] = [];
  let powder: Powder[] = [];
  let wisps = Array.from({ length: 6 }, () => makeWisp(palette));
  let grains: Grain[] = [];
  let ledges: Ledge[] = [];

  const pointer = {
    x: -9999,
    y: -9999,
    vx: 0,
    vy: 0,
    active: false,
    down: false,
    downAt: 0,
    lastMoveAt: 0,
  };

  const colAt = (ledge: Ledge, x: number) =>
    Math.min(ledge.cols - 1, Math.max(0, Math.round((x - ledge.rect.left - ledge.inset) / BUCKET)));

  // 積もった雪を押して作る雪玉
  const snowballs = createSnowballs({
    ledges: () => ledges,
    surface: (ledge, x) => ledge.rect.top - (ledge.heights[colAt(ledge, x)] ?? 0),
    depth: (ledge, x) => ledge.heights[colAt(ledge, x)] ?? 0,
    take(ledge, x, amount) {
      const c = colAt(ledge, x);
      ledge.heights[c] = Math.max(Math.min(THIN, ledge.heights[c]), ledge.heights[c] - amount);
      wake(ledge, true);
    },
    pile(ledge, x, amount) {
      depositSnow(ledge, colAt(ledge, x), amount);
      wake(ledge, true);
    },
    wake: (ledge) => wake(ledge, true),
    puff: (x, y, vx, vy) => spawnPuff(x, y, vx, vy, true),
    clearSnow(ledge) {
      const was = ledge.heights.slice();
      ledge.heights.fill(0);
      wake(ledge, true);
      return was;
    },
    bucket: BUCKET,
    size: () => ({ width, height }),
    palette: () => palette,
  });
  let grabbed = false; // 直前の押下で雪玉を扱ったか
  /** 押している間の記録。雪玉をつかんだときは null */
  let press: { x: number; y: number; at: number; touch: boolean; near: boolean; pressable: boolean } | null = null;
  let tapped: { x: number; y: number; ledge: Ledge | undefined; near: boolean } | null = null;

  let originTop = layer.getBoundingClientRect().top; // 文書の上端の画面座標
  let scrolled = 0; // このフレームで送られた量
  let scrolledAt = -1e9;
  let drift = 0; // 降る雪にまだ伝えていない送り
  let stir = 0; // スクロールで雪の表面が動かされる強さ（0..1）
  let gust = 0; // 粉が浮き続ける残りの秒数
  let calmUntil = 0; // この時刻までは、動かしても粉が舞わない（秒）
  let raf = 0;
  let lastTime = performance.now();
  let holdSpawnAccum = 0;

  function targetFlakeCount(): number {
    return width < 640 ? 110 : 185;
  }

  /** カードやボタンの面の上か。空中に現れる粒は、ここを避ける */
  function onPanel(x: number, y: number): boolean {
    return ledges.some(
      ({ kind, place, rect }) =>
        (kind === 'card' || kind === 'button') &&
        place !== '' &&
        x > rect.left - 6 &&
        x < rect.right + 6 &&
        y > rect.top - 14 &&
        y < rect.bottom,
    );
  }

  /**
   * 粒を置き直す。ふだんは画面の上から降らせる。
   * 着いた粒まで上から降らせると、カードや線の下に雪が届かないので、空中のどこかに薄く現れさせる
   */
  function placeFlake(f: Flake, anywhere: boolean) {
    for (let i = 0; i < 12; i++) {
      f.x = rand(-28, width + 28);
      f.y = anywhere ? rand(-20, skyHeight) : rand(-54, -6);
      if (!onPanel(f.x, Math.max(f.y, 80))) break;
    }
    f.prevY = f.y;
    f.vx = rand(-8, 8) * f.depth;
    f.vy = rand(28, 56) * (0.55 + f.depth * 0.68);
    f.shown = anywhere ? 0 : 1;
  }

  function makeFlake(): Flake {
    const depth = rand(0.35, 1.0);
    const isCrystal = depth > 0.84 && Math.random() < 0.28;
    const flake: Flake = {
      x: 0,
      y: 0,
      prevY: 0,
      vx: 0,
      vy: 0,
      radius: isCrystal ? rand(4.2, 6.4) : rand(1.9, 4.6) * (0.65 + depth * 0.45),
      depth,
      alpha: rand(0.58, 0.98) * (0.65 + depth * 0.35),
      phase: rand(0, Math.PI * 2),
      swaySpeed: rand(0.8, 1.8),
      swayAmp: rand(10, 26) * depth,
      angle: rand(0, Math.PI * 2),
      spin: rand(-1.0, 1.0),
      isCrystal,
      shown: 0,
    };
    placeFlake(flake, true);
    return flake;
  }

  function initFlakes() {
    const target = targetFlakeCount();
    while (flakes.length < target) {
      flakes.push(makeFlake());
    }
    if (flakes.length > target) {
      flakes.length = target;
    }
  }

  function seedLedge(ledge: Ledge) {
    const n = ledge.cols;
    if (n <= 2) return;
    // Plump, natural initial snow pillow with gentle rolling drifts
    const phaseA = rand(0, Math.PI * 2);
    const phaseB = rand(0, Math.PI * 2);
    const baseDepth =
      ledge.kind === 'footer'
        ? 12.5
        : ledge.kind === 'card'
          ? 9.5
          : ledge.kind === 'button'
            ? 6.2
            : 5.5;

    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const edgeTaper =
        ledge.inset === 0
          ? 1
          : Math.sin(Math.min(1, u * 5.5) * (Math.PI / 2)) *
            Math.sin(Math.min(1, (1 - u) * 5.5) * (Math.PI / 2));
      const wave =
        0.72 +
        0.22 * Math.sin(u * Math.PI * 2.3 + phaseA) +
        0.12 * Math.cos(u * Math.PI * 5.1 + phaseB);
      ledge.heights[i] = Math.min(ledge.maxHeight, Math.max(0, baseDepth * edgeTaper * wave));
    }
    for (let i = 0; i < SETTLE; i++) relaxLedge(ledge);
    ledge.seeded = true;
  }

  function collectLedges() {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-snow-ledge]'));
    const existing = new Map(ledges.map((l) => [l.el, l]));

    ledges = elements.map((el) => {
      const prev = existing.get(el);
      const kind = el.dataset.snowLedge || 'card';
      const maxHeight =
        kind === 'footer' ? 28 : kind === 'card' ? 22 : kind === 'button' ? 14 : 12;
      const inset =
        kind === 'footer' ? 0 : kind === 'bar' ? 2 : kind === 'button' ? 3 : 7;
      const overhang = kind === 'footer' ? 3 : kind === 'card' ? 2.5 : 2;
      if (prev) return prev;
      const own = document.createElement('canvas');
      own.style.cssText = 'position:absolute;top:0;left:0;display:none';
      layer.append(own);
      return {
        el,
        kind,
        maxHeight,
        inset,
        overhang,
        cols: 0,
        heights: new Float32Array(0),
        seeded: false,
        lastWidth: 0,
        rect: el.getBoundingClientRect(),
        visible: false,
        fold: el.parentElement?.closest('details') ?? null,
        canvas: own,
        ctx: own.getContext('2d'),
        place: '',
        paintedWidth: 0,
        paintedAt: 0,
        settle: 0,
        dirty: false,
        urgent: false,
      };
    });
  }

  function syncLedges() {
    const headerBottom = document.querySelector('header')?.offsetHeight ?? 64;
    const top = layer.getBoundingClientRect().top;
    scrolled = originTop - top;
    originTop = top;
    for (const ledge of ledges) {
      const rect = ledge.el.getBoundingClientRect();
      ledge.rect = rect;

      const usableWidth = Math.max(0, rect.width - ledge.inset * 2);
      const inView =
        !(ledge.fold && !ledge.fold.open) &&
        usableWidth > 16 &&
        (rect.height > 0 || ledge.kind === 'bar') &&
        rect.top > headerBottom - 18 &&
        rect.top < height + 32 &&
        rect.right > 0 &&
        rect.left < width;

      ledge.visible = inView;

      if (usableWidth > 16 && Math.abs(usableWidth - ledge.lastWidth) > 6) {
        const nextCols = Math.max(4, Math.floor(usableWidth / BUCKET) + 1);
        const nextHeights = new Float32Array(nextCols);
        if (ledge.cols > 1 && ledge.seeded) {
          for (let i = 0; i < nextCols; i++) {
            const src = Math.min(
              ledge.cols - 1,
              Math.round((i / (nextCols - 1)) * (ledge.cols - 1)),
            );
            nextHeights[i] = ledge.heights[src];
          }
        }
        ledge.cols = nextCols;
        ledge.heights = nextHeights;
        ledge.lastWidth = usableWidth;
        // 折りたたみの中の台は空から始め、行から落ちた雪を受ける
        if (!ledge.seeded && !ledge.fold) seedLedge(ledge);
        ledge.seeded = true;
      }
    }
  }

  /** 雪が動いたことを伝える。now は触っているとき */
  function wake(ledge: Ledge, now = false) {
    ledge.settle = SETTLE;
    ledge.dirty = true;
    if (now) ledge.urgent = true;
  }

  function depositSnow(ledge: Ledge, col: number, amount: number) {
    const n = ledge.cols;
    if (n < 3) return;
    // Wide, soft Gaussian kernel so each landed flake swells the drift organically without lumpy jumps
    const kernel = [0.08, 0.2, 0.42, 0.68, 0.85, 0.68, 0.42, 0.2, 0.08];
    const half = 4;
    for (let k = -half; k <= half; k++) {
      const idx = col + k;
      if (idx < 0 || idx >= n) continue;
      if (ledge.inset > 0 && (idx === 0 || idx === n - 1)) continue;
      const u = idx / (n - 1);
      const edgeCap =
        ledge.inset === 0
          ? 1
          : Math.sin(Math.min(1, u * 5.5) * (Math.PI / 2)) *
            Math.sin(Math.min(1, (1 - u) * 5.5) * (Math.PI / 2));
      const cap = ledge.maxHeight * edgeCap;
      if (cap <= 0.1) continue;
      const current = ledge.heights[idx];
      // Asymptotic growth: slows down naturally as snow deepens so it never clips into a flat bar
      const room = Math.max(0, 1 - current / cap);
      const gain = amount * kernel[k + half] * Math.pow(room, 1.35);
      ledge.heights[idx] = Math.min(cap, current + gain);
    }
  }

  function relaxLedge(ledge: Ledge) {
    const h = ledge.heights;
    const n = ledge.cols;
    if (n < 4) return;
    // Gentle sandpile relaxation + subtle diffusion for smooth, natural snowdrifts
    const maxSlope = 0.72;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 1; i < n - 1; i++) {
        const dl = h[i] - h[i - 1];
        if (dl > maxSlope) {
          const flow = (dl - maxSlope) * 0.26;
          h[i] -= flow;
          h[i - 1] += flow;
        }
        const dr = h[i] - h[i + 1];
        if (dr > maxSlope) {
          const flow = (dr - maxSlope) * 0.26;
          h[i] -= flow;
          h[i + 1] += flow;
        }
      }
    }
    if (ledge.inset > 0) {
      h[0] *= 0.6;
      h[n - 1] *= 0.6;
    }
  }

  function spawnPuff(
    x: number,
    y: number,
    vx: number,
    vy: number,
    relandable = true,
  ) {
    if (puffs.length >= 240) puffs.shift();
    puffs.push({
      x: x + rand(-4, 4),
      y: y + rand(-3, 1),
      prevY: y,
      vx: vx + rand(-42, 42),
      vy: vy - rand(28, 76),
      radius: rand(1.8, 4.1),
      alpha: rand(0.72, 0.98),
      life: 0,
      maxLife: rand(0.8, 1.7),
      relandable,
    });
  }

  /** 触れた雪をはじく。速く通るほど多く飛び、ゆっくり近づくだけなら、これから押す雪が残る */
  function brushLedges(mx: number, my: number, vx: number, vy: number) {
    const speed = Math.hypot(vx, vy);
    if (speed < 25) return;

    for (const ledge of ledges) {
      if (!ledge.visible || ledge.cols < 3) continue;
      const top = ledge.rect.top;
      if (my < top - ledge.maxHeight - 18 || my > top + 20) continue;

      const startX = ledge.rect.left + ledge.inset;
      const endX = ledge.rect.right - ledge.inset;
      if (mx < startX - 28 || mx > endX + 28) continue;

      const brushRadiusCols = 6;
      const centerCol = Math.round((mx - startX) / BUCKET);
      const strength = Math.min(1, speed / 420);

      let removed = 0;
      for (let c = centerCol - brushRadiusCols; c <= centerCol + brushRadiusCols; c++) {
        if (c < 0 || c >= ledge.cols) continue;
        const dist = Math.abs(c - centerCol) / brushRadiusCols;
        const falloff = Math.max(0, 1 - dist * dist);
        const take = Math.min(ledge.heights[c] - THIN, falloff * strength * 1.8);
        if (take > 0.08) {
          ledge.heights[c] -= take;
          removed += take;
        }
      }

      if (removed > 0) wake(ledge, true);
      if (removed > 0.4) {
        const puffCount = Math.min(10, Math.max(2, Math.floor(removed / 1.1)));
        for (let i = 0; i < puffCount; i++) {
          spawnPuff(
            mx + rand(-16, 16),
            top - rand(2, Math.min(14, removed + 4)),
            vx * 0.28,
            Math.min(0, vy * 0.14),
            Math.random() < 0.2, // 全部が積もり直すと、はじくほど雪が増えてしまう
          );
        }
      }
    }
  }

  function shakeLedge(ledge: Ledge, originX?: number) {
    if (!ledge.visible || ledge.cols < 3) return;
    wake(ledge, true);
    const startX = ledge.rect.left + ledge.inset;
    const top = ledge.rect.top;
    for (let c = 0; c < ledge.cols; c++) {
      const h = ledge.heights[c];
      if (h < 0.8) continue;
      const x = startX + c * BUCKET;
      const factor =
        originX === undefined ? 0.55 : Math.max(0.22, 1 - Math.abs(x - originX) / 160);
      const drop = h * factor * 0.62;
      ledge.heights[c] = Math.max(0, h - drop);
      if (drop > 0.7 && Math.random() < 0.58) {
        spawnPuff(x, top - h * 0.6, rand(-52, 52), rand(-35, 5), true);
      }
    }
  }

  function spawnClickFlurry(x: number, y: number) {
    // Gentle, joyful burst of natural powder flakes around click
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + rand(-0.25, 0.25);
      const spd = rand(38, 125);
      spawnPuff(x, y, Math.cos(a) * spd, Math.sin(a) * spd * 0.7 - 20, true);
    }
    // Also nudge nearby falling flakes outward playfully
    for (const f of flakes) {
      const dx = f.x - x;
      const dy = f.y - y;
      const dist = Math.hypot(dx, dy);
      if (dist > 1 && dist < 175) {
        const force = (1 - dist / 175) * 165 * f.depth;
        f.vx += (dx / dist) * force;
        f.vy += (dy / dist) * force - 28;
      }
    }
  }

  /**
   * 勢いよくスクロールしたとき、積もった雪の表面から細かい粉がふわっと浮く。
   * はじき飛ばさず、止まったところからゆっくり持ち上がり、となりの粒とまとまって揺れながら、また積もる
   */
  function raisePowder(dt: number, t: number) {
    const speed = Math.min(1, Math.max(0, Math.abs(scrolled) / dt - 60) / 900);
    stir += (speed - stir) * (1 - Math.exp(-dt * (speed > stir ? 10 : 5)));
    const seen = ledges.filter((l) => l.visible && l.cols > 2);
    // 動かすたびに舞うとわずらわしいので、勢いよく動かしたときに一度だけ舞い、しばらく休む
    if (gust <= 0) {
      if (stir < 0.55 || t < calmUntil || !seen.length) return;
      gust = 0.4;
      calmUntil = t + POWDER_REST;
    }
    gust -= dt;
    const phone = width < 640;
    const room = (phone ? 80 : 300) - powder.length;
    for (const ledge of seen) {
      const share = Math.max(0, room / seen.length);
      const count = Math.min(share, ledge.cols * stir * dt * 3.4);
      for (let i = Math.floor(count + Math.random()); i > 0; i--) {
        const c = 1 + Math.floor(Math.random() * (ledge.cols - 2));
        const h = ledge.heights[c];
        if (h < THIN + 0.3) continue;
        const x = ledge.rect.left + ledge.inset + c * BUCKET;
        // 一様に浮くと機械的に見えるので、ゆっくり移る濃淡を作る
        const thick = 0.5 + 0.5 * Math.sin(x * 0.021 + t * 0.7) * Math.sin(x * 0.0083 - t * 0.4 + 1.3);
        if (Math.random() > 0.15 + thick * 1.1) continue;
        const size = rand(20, 44);
        powder.push({
          ledge,
          x,
          y: ledge.rect.top - h,
          vx: 0,
          vy: 0,
          size,
          image: wisps[Math.floor(Math.random() * wisps.length)],
          angle: rand(0, Math.PI * 2),
          spin: rand(-0.5, 0.5),
          alpha: rand(0.6, 1),
          life: 0,
          maxLife: rand(2.2, 3.8),
          lift: (30 + 85 * thick) * rand(0.1, 1.2),
        });
        for (let k = -3; k <= 3; k++) {
          const at = c + k;
          if (at > 0 && at < ledge.cols - 1) ledge.heights[at] = Math.max(Math.min(THIN, ledge.heights[at]), ledge.heights[at] - 0.2);
        }
        wake(ledge);
      }
    }
  }

  function stepPowder(dt: number, t: number) {
    powder = powder.filter((p) => {
      p.life += dt;
      p.y -= scrolled; // ページについて動く
      if (p.life >= p.maxLife || p.y < -40 || p.y > height + 40) return false;
      // 持ち上げる力は、ゆっくり効き始めてゆっくり消える
      const up = p.lift * Math.min(1, p.life * 2.6) * Math.exp(-p.life * 1.3) * 1.7;
      // 揺れは場所で決まるので、近くの粉はまとまって動く
      const flow = 20 * Math.sin(p.x * 0.013 + p.y * 0.012 + t * 0.9) + 11 * Math.sin(p.y * 0.035 - t * 1.4);
      p.vx += (flow - p.vx) * Math.min(1, dt * 1.8);
      p.vy += (11 - up - p.vy) * Math.min(1, dt * 5);
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.angle += p.spin * dt;
      // 薄れながら、元の雪に戻って積もる
      const { ledge } = p;
      const left = 1 - p.life / p.maxLife;
      if (left < 0.5 && ledge.visible && p.x > ledge.rect.left && p.x < ledge.rect.right) {
        depositSnow(ledge, colAt(ledge, p.x), dt * 0.24);
        wake(ledge);
      }
      // 浮くほど広がって、薄くなる
      const r = p.size * (0.3 + 0.7 * (1 - Math.exp(-p.life * 1.6)));
      const cos = Math.cos(p.angle) * dpr;
      const sin = Math.sin(p.angle) * dpr;
      ctx.globalAlpha = p.alpha * Math.min(1, p.life * 9, left * 2.2);
      ctx.setTransform(cos, sin, -sin, cos, p.x * dpr, p.y * dpr);
      ctx.drawImage(p.image, -r, -r, r * 2, r * 2);
      return true;
    });
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /** 押したところの雪を払い、粉を散らす */
  function poke(x: number, y: number, ledge: Ledge | undefined) {
    if (ledge) {
      // 閉じた行は、開いたときに雪が落ちる（handleToggle）
      if (ledge.el instanceof HTMLDetailsElement && !ledge.el.open) return;
      shakeLedge(ledge, x);
    }
    spawnClickFlurry(x, y);
  }

  /** 行を開くと、線に載っていた雪が落ちて、出てきたカードに積もる */
  function handleToggle(e: Event) {
    const row = e.target;
    if (!(row instanceof HTMLDetailsElement)) return;
    for (const ledge of ledges) {
      if (ledge.el === row && row.open) snowballs.shed(ledge, pointer.x > -999 ? pointer.x : ledge.rect.left);
      if (ledge.fold === row && !row.open) {
        ledge.heights.fill(0);
        wake(ledge, true);
      }
    }
  }

  function resize() {
    height = window.innerHeight;
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    // スクロール中のアドレスバーの出入りでも呼ばれる。キャンバスの大きさが同じなら、作り直して消さない
    if (canvas.clientWidth === width && canvas.clientHeight === skyHeight && nextDpr === dpr && flakes.length) return;
    if (nextDpr !== dpr) sprite = createSprites(nextDpr, palette);
    dpr = nextDpr;
    width = canvas.clientWidth;
    skyHeight = canvas.clientHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(skyHeight * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initFlakes();
    for (const ledge of ledges) ledge.paintedWidth = 0;
  }

  /** 押し続けているところに雪があれば、雪玉を作り始める */
  function formBall(now: number) {
    if (!press || snowballs.busy()) return;
    const { x, y } = pointer;
    const held = now - press.at;
    const moved = Math.hypot(x - press.x, y - press.y);
    if (press.pressable) {
      // ボタンや行の面では、横に引いたときだけ。上に積もった雪は、長く押しても作れる
      const onSnow = ledges.some((l) => l.visible && y < l.rect.top && y > surfaceAt(l, x) - 8 && x > l.rect.left && x < l.rect.right);
      if (!(moved > 12 && held > HOLD_MS) && !(onSnow && held > HOLD_LINK_MS)) return;
    } else if (press.touch) {
      if (held < (moved < 10 ? HOLD_MS : SWIPE_MS)) return;
    } else if (held < HOLD_MS && moved < 6) {
      return;
    }
    if (!press.near && getSelection()?.type === 'Range') return; // 文字を選んでいる途中
    if (!snowballs.form(x, y, press.touch)) return;
    grabbed = true;
    tapped = null;
  }

  function handlePointerMove(e: PointerEvent) {
    // 画面の外で放したときは pointerup が来ないことがある
    if (pointer.down && e.buttons === 0) handlePointerCancel();
    const now = performance.now();
    const prevX = pointer.active ? pointer.x : e.clientX;
    const prevY = pointer.active ? pointer.y : e.clientY;
    const dt = Math.max(8, now - pointer.lastMoveAt);

    const instVx = ((e.clientX - prevX) / dt) * 1000;
    const instVy = ((e.clientY - prevY) / dt) * 1000;

    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.vx = pointer.vx * 0.5 + Math.max(-1350, Math.min(1350, instVx)) * 0.5;
    pointer.vy = pointer.vy * 0.5 + Math.max(-1350, Math.min(1350, instVy)) * 0.5;
    pointer.active = true;
    pointer.lastMoveAt = now;

    if (tapped && Math.hypot(e.clientX - tapped.x, e.clientY - tapped.y) > 8) tapped = null;
    formBall(now);
    if (!snowballs.move(e.clientX, e.clientY, e.pointerType !== 'mouse')) {
      brushLedges(e.clientX, e.clientY, pointer.vx, pointer.vy);
    }
  }

  function handlePointerLeave() {
    pointer.active = false;
    pointer.down = false;
    press = null;
    snowballs.up();
  }

  function handlePointerDown(e: PointerEvent) {
    if ((e.target as Element)?.closest('dialog, header')) {grabbed=false; return;}
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    pointer.down = true;
    pointer.downAt = performance.now();

    const target = e.target as HTMLElement | null;
    const touch = e.pointerType !== 'mouse';
    press = null;
    grabbed = e.button === 0 && snowballs.down(e.clientX, e.clientY, touch);
    if (grabbed) return;
    const near = snowballs.near(e.clientX, e.clientY, touch);
    if (e.button === 0) {
      press = { x: e.clientX, y: e.clientY, at: pointer.downAt, touch, near, pressable: !!target?.closest(PRESSABLE) };
    }

    const ledgeEl = target?.closest<HTMLElement>('[data-snow-ledge]');
    const ledge = ledgeEl ? ledges.find((l) => l.el === ledgeEl) : undefined;
    // ページを送り始めたのか、雪玉を作り始めたのか、押しただけなのかを、離すまで待って見分ける
    if (touch || near) {
      tapped = { x: e.clientX, y: e.clientY, ledge, near };
      return;
    }
    poke(e.clientX, e.clientY, ledge);
  }

  function handlePointerUp(e: PointerEvent) {
    pointer.down = false;
    if (e.pointerType !== 'mouse') pointer.active = false;
    press = null;
    snowballs.up();
    if (tapped && (tapped.near || performance.now() - pointer.downAt < 400)) {
      poke(tapped.x, tapped.y, tapped.ledge);
    }
    tapped = null;
  }

  function handlePointerCancel() {
    pointer.down = false;
    pointer.active = false;
    tapped = null;
    press = null;
    snowballs.up();
  }

  // 雪玉をつかんだ指でページを送らない。それ以外の縦の送りは今までどおり。
  // 送り始めるたびに返事を待たせないよう、雪玉があるときだけ登録する
  let guarding = false;
  function guardTouch(on: boolean) {
    if (on === guarding) return;
    guarding = on;
    if (on) window.addEventListener('touchstart', handleTouchStart, { passive: false });
    else window.removeEventListener('touchstart', handleTouchStart);
  }

  function handleTouchStart(e: TouchEvent) {
    const t = e.changedTouches[0];
    if ((e.target as Element)?.closest('dialog, header')) return;
    if (e.cancelable && snowballs.hit(t.clientX, t.clientY)) e.preventDefault();
  }

  // 雪玉の下にあるリンクやボタンを、放したときに押してしまわない
  function handleClick(e: MouseEvent) {
    if ((e.target as Element)?.closest('dialog, header')) return;
    if (!grabbed || e.detail === 0) return; // detail 0 はキーボードで押したとき
    grabbed = false;
    e.preventDefault();
    e.stopPropagation();
  }

  // 雪を押している間に、文字の選択、リンクのドラッグ、長押しのメニューを始めない
  function handleHoldDefault(e: Event) {
    if (snowballs.busy() || (e.type !== 'contextmenu' && press?.near)) e.preventDefault();
  }

  function drawLedgeSnow(ledge: Ledge, ctx: CanvasRenderingContext2D) {
    if (ledge.cols < 3) return;
    const h = ledge.heights;
    let maxH = 0;
    for (let i = 0; i < ledge.cols; i++) {
      if (h[i] > maxH) maxH = h[i];
    }
    if (maxH < 0.4) return;

    const startX = ledge.rect.left + ledge.inset;
    const baseY = ledge.rect.top + ledge.overhang;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(startX, baseY);
    ctx.lineTo(startX, ledge.rect.top - h[0]);

    for (let i = 0; i < ledge.cols - 1; i++) {
      const x0 = startX + i * BUCKET;
      const y0 = ledge.rect.top - h[i];
      const x1 = startX + (i + 1) * BUCKET;
      const y1 = ledge.rect.top - h[i + 1];
      const mx = (x0 + x1) * 0.5;
      const my = (y0 + y1) * 0.5;
      ctx.quadraticCurveTo(x0, y0, mx, my);
    }

    const lastX = startX + (ledge.cols - 1) * BUCKET;
    ctx.lineTo(lastX, ledge.rect.top - h[ledge.cols - 1]);
    ctx.lineTo(lastX, baseY);

    // Subtle pillowy snow overhang along the bottom lip where snow hugs the component edge
    for (let i = ledge.cols - 1; i > 0; i -= 2) {
      const x = startX + i * BUCKET;
      const lip = h[i] > 2.2 ? Math.min(ledge.overhang, h[i] * 0.22) : 0;
      const wave = lip > 0 ? Math.sin(i * 0.65) * 0.7 : 0;
      ctx.lineTo(x, ledge.rect.top + lip + wave);
    }
    ctx.closePath();

    // Soft three-dimensional snow shading that reads cleanly on both light cards and dark surfaces
    const grad = ctx.createLinearGradient(0, ledge.rect.top - maxH - 1, 0, baseY + 1);
    grad.addColorStop(0, palette.ledgeTop);
    grad.addColorStop(0.68, palette.ledgeMid);
    grad.addColorStop(1, palette.ledgeBottom);

    ctx.shadowColor = palette.ledgeShadow;
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 1.5;
    ctx.fillStyle = grad;
    ctx.fill();

    // Subtle cool outline + bright snow crest
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = palette.ledgeStroke;
    ctx.lineWidth = 0.85;
    ctx.stroke();
    ctx.restore();
  }

  /** 台のキャンバスを描き直す。画面座標のまま描けるように、台の位置だけずらす */
  function paintLedge(ledge: Ledge, now: number) {
    const c = ledge.ctx;
    if (!c) return;
    const { rect } = ledge;
    // 横スクロールを作らないように、余白は画面の内側に収める。
    // スクロールバーの出入りでは resize が来ないので、幅はその場で読む
    const left = Math.max(0, Math.min(EDGE, rect.left));
    const right = Math.max(0, Math.min(EDGE, document.documentElement.clientWidth - rect.right));
    const head = ledge.maxHeight + EDGE + (snowballs.on(ledge) ? BALL_ROOM : 0);
    const w = Math.ceil((left + rect.width + right) * dpr);
    const h = Math.ceil((head + ledge.overhang + EDGE) * dpr);
    if (ledge.canvas.width !== w || ledge.canvas.height !== h) {
      ledge.canvas.width = w;
      ledge.canvas.height = h;
      ledge.canvas.style.width = `${w / dpr}px`;
      ledge.canvas.style.height = `${h / dpr}px`;
      ledge.canvas.style.margin = `${-head}px 0 0 ${-left}px`;
    } else {
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, w, h);
    }
    c.setTransform(dpr, 0, 0, dpr, (left - rect.left) * dpr, (head - rect.top) * dpr);
    drawLedgeSnow(ledge, c);
    snowballs.drawOn(ledge, c);
    ledge.paintedWidth = rect.width;
    ledge.paintedAt = now;
    ledge.dirty = false;
  }

  /** 台のキャンバスを文書の中の位置へ置く。スクロールしただけなら値は変わらない */
  function placeLedges(originLeft: number) {
    for (const ledge of ledges) {
      const folded = ledge.fold !== null && !ledge.fold.open; // 閉じた中身も、ブラウザは位置を返す
      const shown = !folded && ledge.cols > 2 && ledge.rect.width - ledge.inset * 2 > 16;
      const x = Math.round((ledge.rect.left - originLeft) * dpr) / dpr;
      const y = Math.round((ledge.rect.top - originTop) * dpr) / dpr;
      const place = shown ? `translate(${x}px, ${y}px)` : '';
      if (place === ledge.place) continue;
      ledge.place = place;
      ledge.canvas.style.display = shown ? 'block' : 'none';
      ledge.canvas.style.transform = place;
    }
  }

  function updateLedges(now: number) {
    const scrolling = now - scrolledAt < 140;
    for (const ledge of ledges) {
      if (!ledge.place) continue;
      if (ledge.settle > 0) {
        relaxLedge(ledge);
        ledge.settle--;
        ledge.dirty = true;
      }
      const resized = Math.abs(ledge.rect.width - ledge.paintedWidth) > 0.5;
      // 降って積もる分は少しずつなので間引き、スクロール中は止まるまで待つ
      const due = !scrolling && now - ledge.paintedAt > REPAINT_MS;
      if (resized || (ledge.dirty && (ledge.urgent || due))) paintLedge(ledge, now);
      if (ledge.settle === 0) ledge.urgent = false;
    }
  }

  function drawFlake(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, alpha: number) {
    if (alpha <= 0) return;
    const s = sprite('dot', r, alpha);
    const half = (s.half * r) / s.r;
    ctx.globalAlpha = alpha / s.alpha;
    ctx.drawImage(s.image, x - half, y - half, half * 2, half * 2);
  }

  function drawCrystal(x: number, y: number, r: number, angle: number, alpha: number) {
    if (alpha <= 0) return;
    const s = sprite('crystal', r, alpha);
    const half = (s.half * r) / s.r;
    const cos = Math.cos(angle) * dpr;
    const sin = Math.sin(angle) * dpr;
    ctx.globalAlpha = alpha / s.alpha;
    ctx.setTransform(cos, sin, -sin, cos, x * dpr, y * dpr);
    ctx.drawImage(s.image, -half, -half, half * 2, half * 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /** 積もった雪の表面。雪玉があれば、その上の面 */
  const surfaceAt = (ledge: Ledge, x: number) =>
    Math.min(ledge.rect.top - ledge.heights[colAt(ledge, x)], snowballs.topAt(ledge, x));

  /** 落ちてきた粒が積もった雪に触れたら、そこに乗せる */
  function land(p: Flake | Puff, angle: number | null, alpha: number): boolean {
    for (const ledge of ledges) {
      if (!ledge.visible || ledge.cols < 3) continue;
      if (p.x < ledge.rect.left + ledge.inset || p.x > ledge.rect.right - ledge.inset) continue;
      const top = surfaceAt(ledge, p.x);
      // 待つ間に雪が厚くなった分だけ、少し下からも拾う
      if (p.prevY > top + 3 || p.y < top) continue;
      grains.push({ ledge, at: p.x - ledge.rect.left, radius: p.radius, alpha, angle, age: 0 });
      return true;
    }
    return false;
  }

  function stepGrains(dt: number) {
    // スクロール中は、画面に固定したこのキャンバスが台から遅れるので、乗った粒はすぐ雪になじませる
    const hurry = Math.abs(scrolled) > 0.1;
    grains = grains.filter((g) => {
      const before = g.age;
      g.age = hurry ? MELT : Math.min(MELT, g.age + dt);
      const x = g.ledge.rect.left + g.at;
      depositSnow(g.ledge, colAt(g.ledge, x), (g.radius * GAIN * (g.age - before)) / MELT);
      wake(g.ledge);
      if (g.age >= MELT || !g.ledge.visible) return false;
      const k = g.age / MELT;
      const y = surfaceAt(g.ledge, x) + g.radius * (k * 1.1 - 0.6);
      const alpha = g.alpha * (1 - k * k);
      if (g.angle === null) drawFlake(ctx, x, y, g.radius, alpha);
      else drawCrystal(x, y, g.radius, g.angle, alpha);
      return true;
    });
  }

  function step(dt: number) {
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, width, skyHeight);

    syncLedges();
    placeLedges(layer.getBoundingClientRect().left);

    const now = performance.now();
    const nowSec = now / 1000;
    if (Math.abs(scrolled) > 0.1) scrolledAt = now;
    // コマが落ちて送りがまとめて届いても、降る雪は跳ばずになめらかに追いつく
    drift += scrolled;
    const glide = drift * (1 - Math.exp(-dt * 14));
    drift -= glide;
    raisePowder(dt, nowSec);

    // Press-and-hold gently summons snow right above cursor to pile up wherever you want
    formBall(now);
    const summoning = pointer.down && pointer.active && !snowballs.busy() && now - pointer.downAt > HOLD_MS;
    if (summoning && !snowballs.near(pointer.x, pointer.y, press?.touch ?? false)) {
      holdSpawnAccum += dt * 36;
      while (holdSpawnAccum >= 1) {
        holdSpawnAccum -= 1;
        spawnPuff(
          pointer.x + rand(-28, 28),
          pointer.y - rand(6, 26),
          rand(-22, 22),
          rand(18, 45),
          true,
        );
      }
    } else {
      holdSpawnAccum = 0;
    }

    const decay = Math.exp(-dt * 4.6);
    pointer.vx *= decay;
    pointer.vy *= decay;

    const ambientWind = Math.sin(nowSec * 0.26) * 18 - 10;

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.prevY = f.y;

      const sway = Math.sin(nowSec * f.swaySpeed + f.phase) * f.swayAmp;
      const targetVx = ambientWind * (0.5 + f.depth * 0.65) + sway;
      const targetVy = 30 + f.depth * 34;

      f.vx += (targetVx - f.vx) * Math.min(1, dt * 2.0);
      f.vy += (targetVy - f.vy) * Math.min(1, dt * 2.2);

      // Lively, responsive mouse swirl
      if (pointer.active) {
        const dx = f.x - pointer.x;
        const dy = f.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        const radius = 175;
        if (dist < radius && dist > 1) {
          const t = 1 - dist / radius;
          const smooth = t * t;
          f.vx += pointer.vx * smooth * dt * 3.2 * f.depth;
          f.vy += pointer.vy * smooth * dt * 2.5 * f.depth;

          const swirlSign = pointer.vx >= 0 ? 1 : -1;
          const speedBoost = Math.min(800, Math.hypot(pointer.vx, pointer.vy)) * 0.24;
          f.vx += (-dy / dist) * swirlSign * (46 + speedBoost) * smooth * dt * 2.8;
          f.vy += (dx / dist) * swirlSign * (34 + speedBoost) * smooth * dt * 2.2;
        }
      }

      const spd = Math.hypot(f.vx, f.vy);
      if (spd > 360) {
        f.vx = (f.vx / spd) * 360;
        f.vy = (f.vy / spd) * 360;
      }

      f.x += f.vx * dt;
      f.y += f.vy * dt - glide * f.depth * 0.28;
      f.angle += (f.spin + f.vx * 0.008) * dt;

      f.shown = Math.min(1, f.shown + dt * 1.6);

      if (f.vy > 0 && land(f, f.isCrystal ? f.angle : null, f.alpha * f.shown)) placeFlake(f, Math.random() < 0.7);
      else if (f.y > skyHeight + 28) placeFlake(f, false);
      else if (f.y < -60) f.y = skyHeight + rand(4, 18);

      if (f.x < -34) f.x = width + 30;
      else if (f.x > width + 34) f.x = -30;
    }

    // Draw falling snowflakes
    for (const f of flakes) {
      if (f.isCrystal) drawCrystal(f.x, f.y, f.radius, f.angle, f.alpha * f.shown);
      else drawFlake(ctx, f.x, f.y, f.radius, f.alpha * f.shown);
    }
    stepPowder(dt, nowSec);
    stepGrains(dt);

    ctx.globalAlpha = 1;
    snowballs.step(dt, scrolled, ctx);
    guardTouch(snowballs.any());
    updateLedges(now);

    // Update & draw interactive snow puffs (can cascade and land on lower ledges!)
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        puffs.splice(i, 1);
        continue;
      }
      p.y -= scrolled; // 舞う粉は、台のまわりの空気と一緒にページについて動く
      p.prevY = p.y;
      p.vx *= Math.exp(-dt * 2.0);
      p.vy += 135 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // Allow falling puffs to re-settle onto ledges after their initial upward arc
      const fade = 1 - p.life / p.maxLife;
      if (p.relandable && p.life > 0.24 && p.vy > 10 && land(p, null, p.alpha * fade)) {
        puffs.splice(i, 1);
        continue;
      }

      drawFlake(ctx, p.x, p.y, p.radius * (0.7 + fade * 0.3), p.alpha * fade);
    }
  }

  function loop(now: number) {
    raf = requestAnimationFrame(loop);
    if (document.hidden) return;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    if (dt <= 0) return; // 始めの1コマは経過が 0 になることがあり、送りの速さを求められない
    step(dt);
  }

  function handleVisibility() {
    if (!document.hidden) lastTime = performance.now();
  }

  function handleSkyChange(e: Event) {
    const sky = (e as CustomEvent<WinterSky>).detail;
    if (!sky || sky.snow.key === palette.key) return;
    palette = sky.snow;
    sprite = createSprites(dpr, palette);
    wisps = Array.from({ length: 6 }, () => makeWisp(palette));
    for (const ledge of ledges) {
      ledge.dirty = true;
      ledge.urgent = true;
    }
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
  window.addEventListener('pointerdown', handlePointerDown, { passive: true });
  window.addEventListener('pointerup', handlePointerUp, { passive: true });
  window.addEventListener('pointercancel', handlePointerCancel, { passive: true });
  document.addEventListener('selectstart', handleHoldDefault);
  document.addEventListener('dragstart', handleHoldDefault);
  document.addEventListener('contextmenu', handleHoldDefault);
  document.addEventListener('click', handleClick, { capture: true });
  document.addEventListener('toggle', handleToggle, { capture: true }); // toggle は伝わらないので capture で受ける
  document.addEventListener('visibilitychange', handleVisibility);
  document.addEventListener(WINTER_SKY_CHANGE, handleSkyChange);

  collectLedges();
  resize();
  lastTime = performance.now();
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    ctx.clearRect(0, 0, width, skyHeight);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerleave', handlePointerLeave);
    window.removeEventListener('pointerdown', handlePointerDown);
    window.removeEventListener('pointerup', handlePointerUp);
    window.removeEventListener('pointercancel', handlePointerCancel);
    guardTouch(false);
    layer.remove();
    document.removeEventListener('selectstart', handleHoldDefault);
    document.removeEventListener('dragstart', handleHoldDefault);
    document.removeEventListener('contextmenu', handleHoldDefault);
    document.removeEventListener('click', handleClick, { capture: true });
    document.removeEventListener('toggle', handleToggle, { capture: true });
    document.removeEventListener('visibilitychange', handleVisibility);
    document.removeEventListener(WINTER_SKY_CHANGE, handleSkyChange);
  };
}

