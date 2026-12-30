// winter テーマの雪玉と、台から落ちる雪。積もった雪を押している間だけ丸く育ち、落とすと崩れる。
// 積もる雪そのものは winterSnow.ts。x・y は画面座標で、置いた玉だけは雪の台（Ledge）に付いて動く。
import type { Ledge } from './winterSnow';
import type { SnowPalette } from './winterSky';

interface Ball {
  x: number;
  y: number;
  vy: number;
  r: number;
  rot: number;
  bumps: number[]; // でき始めのいびつさ
  round: number; // 0..1。握るほど、転がすほど丸くなる
  ledge: Ledge | null; // 載っている台。null は手に持っているか落ちている
  at: number; // 台の左端からの距離
}

interface Crumb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  rot: number;
  bumps: number[];
  rest: number; // 止まってからの秒数。0 はまだ動いている
}

/** 台から落ちる雪のかたまり。落ちるまでは台の上で待つ */
interface Slab {
  from: Ledge;
  x: number; // 左端
  y: number; // 底
  heights: Float32Array;
  vx: number;
  vy: number;
  rot: number;
  spin: number;
  delay: number;
}

export interface SnowHost {
  ledges: () => Ledge[];
  /** 台の表面の y */
  surface: (ledge: Ledge, x: number) => number;
  /** その場所の雪の厚み */
  depth: (ledge: Ledge, x: number) => number;
  take: (ledge: Ledge, x: number, amount: number) => void;
  pile: (ledge: Ledge, x: number, amount: number) => void;
  /** 載っている玉が動いた台を描き直す */
  wake: (ledge: Ledge) => void;
  puff: (x: number, y: number, vx: number, vy: number) => void;
  /** 台の雪をなくし、あった雪の厚みを返す */
  clearSnow: (ledge: Ledge) => Float32Array;
  bucket: number;
  size: () => { width: number; height: number };
  /** 時刻の空に合わせた雪の色 */
  palette: () => SnowPalette;
}

const GRAVITY = 1500;
const MAX_BALLS = 5;
const BUMPS = 14;
const CRUMB_LIFE = 1.6;

const rand = (a: number, b: number) => a + Math.random() * (b - a);

export function createSnowballs(host: SnowHost) {
  let balls: Ball[] = [];
  const crumbs: Crumb[] = [];
  let slabs: Slab[] = [];

  let rolling: Ball | null = null; // 台の上で、いま押している玉
  let held: Ball | null = null; // 持ち上げている玉
  const grip = { x: 0, y: 0 };
  let offset = 0; // 押したところと玉の中心のずれ

  const maxR = () => (host.size().width < 640 ? 28 : 34);

  function bandAt(x: number, y: number, touch: boolean): Ledge | null {
    for (const l of host.ledges()) {
      if (!l.visible || l.cols < 3) continue;
      const own = rolling?.ledge === l ? rolling.r * 2 + 18 : 0;
      const up = Math.max(touch ? 44 : 26, own);
      const down = touch ? 30 : 16;
      if (y > l.rect.top - up && y < l.rect.top + down && x > l.rect.left - 30 && x < l.rect.right + 30) return l;
    }
    return null;
  }

  function seat(b: Ball) {
    if (!b.ledge) return;
    b.x = b.ledge.rect.left + b.at;
    b.y = host.surface(b.ledge, b.x) - b.r + Math.min(3, b.r * 0.14);
  }

  function ballAt(x: number, y: number, slack: number): Ball | null {
    for (let i = balls.length - 1; i >= 0; i--) {
      const b = balls[i];
      if (b.ledge && !b.ledge.visible) continue;
      if (Math.hypot(x - b.x, y - b.y) < b.r + slack) return b;
    }
    return null;
  }

  /** 台から離す */
  function lift(b: Ball) {
    if (b.ledge) host.wake(b.ledge);
    b.ledge = null;
  }

  function begin(ledge: Ledge, x: number) {
    if (balls.length >= MAX_BALLS) {
      lift(balls[0]);
      balls.shift();
    }
    const b: Ball = {
      x,
      y: 0,
      vy: 0,
      r: 3.5,
      rot: rand(0, 6),
      bumps: Array.from({ length: BUMPS }, () => rand(-1, 1)),
      round: 0,
      ledge,
      at: x - ledge.rect.left,
    };
    seat(b);
    balls.push(b);
    rolling = b;
    offset = 0;
    host.wake(ledge);
  }

  /** 押している間、まわりの雪を集めて太る。雪が減るほど遅くなる */
  function gather(b: Ball, ledge: Ledge, dt: number) {
    b.round = Math.min(1, b.round + dt * 0.5);
    if (b.r < maxR()) {
      const thick = Math.min(1, host.depth(ledge, b.x) / 5);
      b.r = Math.min(maxR(), Math.sqrt(b.r * b.r + dt * (50 + 110 * thick)));
      const reach = b.r + 10;
      for (let d = -reach; d <= reach; d += host.bucket) host.take(ledge, b.x + d, dt * 1.6);
    }
    host.wake(ledge);
  }

  /** 台の上を転がし、通ったところの雪をまとって太る */
  function roll(b: Ball, ledge: Ledge, toX: number) {
    const from = b.x;
    const dx = Math.max(-90, Math.min(90, toX - from));
    const dist = Math.abs(dx);
    const inside = toX > ledge.rect.left + 2 && toX < ledge.rect.right - 2;
    const thick = Math.min(1, host.depth(ledge, from) / 5);
    if (inside && b.r < maxR()) {
      b.r = Math.min(maxR(), Math.sqrt(b.r * b.r + dist * (0.2 + 0.28 * thick)));
      for (let d = 0; d <= dist; d += 4) host.take(ledge, from + Math.sign(dx) * d, 0.16);
    }
    b.rot += dx / b.r;
    b.round = Math.min(1, b.round + dist / 420);
    b.at += dx;
    seat(b);
    host.wake(ledge);
    if (!inside) drop(b); // 端から転げ落ちる
  }

  function drop(b: Ball) {
    lift(b);
    b.vy = 0;
    if (rolling === b) rolling = null;
  }

  function crumble(b: Ball, on: Ledge | null) {
    balls = balls.filter((o) => o !== b);
    // 大きめの割れ目が数個と、細かい粒
    const n = Math.round(6 + b.r / 3);
    for (let i = 0; i < n; i++) {
      const u = rand(-0.5, 0.5);
      const big = i < 3 + b.r / 14;
      crumb(
        b.x + u * b.r * 1.5,
        b.y + rand(-0.4, 0.5) * b.r,
        Math.max(1.6, b.r * (big ? rand(0.26, 0.44) : rand(0.07, 0.17))),
        u * rand(90, 210) + rand(-20, 20),
        -rand(10, 40 + b.r * 2.4),
      );
    }
    for (let i = 0; i < 5 + b.r / 3; i++) host.puff(b.x + rand(-1, 1) * b.r, b.y + b.r * 0.6, rand(-60, 60), 0);
    if (on) {
      const w = Math.round(b.r / 5);
      for (let k = -w; k <= w; k++) host.pile(on, b.x + k * 5, b.r * 0.05);
    }
  }

  function crumb(x: number, y: number, r: number, vx: number, vy: number) {
    crumbs.push({ x, y, vx, vy, r, rot: rand(0, 6), bumps: Array.from({ length: 8 }, () => rand(-0.26, 0.2)), rest: 0 });
  }

  const mean = (h: Float32Array) => h.reduce((a, b) => a + b, 0) / h.length;

  /** かたまりが下の台に当たって砕け、その台に積もる */
  function smash(s: Slab, on: Ledge) {
    const w = s.heights.length * host.bucket;
    const h = mean(s.heights);
    const y = host.surface(on, s.x + w / 2);
    for (let x = s.x + 4; x < s.x + w; x += 8) host.pile(on, x, h * 0.36);
    for (let i = 0; i < 1 + w / 22; i++) crumb(s.x + rand(0.1, 0.9) * w, y - h * 0.7, rand(0.35, 0.6) * h, rand(-70, 70), -rand(20, 80));
    for (let i = 0; i < 1 + w / 14; i++) host.puff(s.x + rand(0, w), y, rand(-50, 50), 0);
  }

  function stepSlabs(dt: number, scrolled: number, ctx: CanvasRenderingContext2D) {
    const { height } = host.size();
    slabs = slabs.filter((s) => {
      const w = s.heights.length * host.bucket;
      if (s.delay > 0) {
        s.delay -= dt;
        s.y = s.from.rect.top;
      } else {
        s.y -= scrolled;
        const before = s.y;
        s.vy += GRAVITY * 0.62 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.rot += s.spin * dt;
        const mid = s.x + w / 2;
        const land = host.ledges().find((l) => {
          if (l === s.from || !l.visible || l.cols < 3 || mid < l.rect.left || mid > l.rect.right) return false;
          const top = host.surface(l, mid);
          return before <= top + 2 && s.y >= top;
        });
        if (land) {
          smash(s, land);
          return false;
        }
        if (s.y > height + 60) return false;
      }
      drawSlab(ctx, s, w);
      return true;
    });
  }

  function drawSlab(ctx: CanvasRenderingContext2D, s: Slab, w: number) {
    const h = s.heights;
    let top = 0;
    for (const v of h) top = Math.max(top, v);
    ctx.save();
    ctx.translate(s.x + w / 2, s.y);
    ctx.rotate(s.rot);
    // 載っていたときの厚みを上の面に残し、角と底は丸くちぎれた形にする。落ちるほど丸まる
    const loose = Math.min(1, s.vy / 220);
    const n = h.length;
    const pts: [number, number][] = [];
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n;
      const round = Math.sin(u * Math.PI);
      pts.push([(u - 0.5) * w, -h[i] * (1 - loose * 0.45 * (1 - round)) - loose * round * 1.6]);
    }
    for (let i = n - 1; i >= 0; i--) {
      const u = (i + 0.5) / n;
      pts.push([(u - 0.5) * w * (1 - loose * 0.14), 1.5 + loose * Math.sin(u * Math.PI) * (1.6 + (i % 2) * 1.4)]);
    }
    ctx.beginPath();
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length];
      const mx = (p[0] + q[0]) / 2;
      const my = (p[1] + q[1]) / 2;
      if (i === 0) ctx.moveTo((pts[pts.length - 1][0] + p[0]) / 2, (pts[pts.length - 1][1] + p[1]) / 2);
      ctx.quadraticCurveTo(p[0], p[1], mx, my);
    });
    ctx.closePath();
    const p = host.palette();
    const g = ctx.createLinearGradient(0, -top, 0, 2);
    g.addColorStop(0, p.ledgeTop);
    g.addColorStop(0.68, p.ledgeMid);
    g.addColorStop(1, p.ledgeBottom);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = p.slabStroke;
    ctx.lineWidth = 0.85;
    ctx.stroke();
    ctx.restore();
  }

  function outline(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, rot: number, bumps: number[], rough: number) {
    const pts = bumps.map((b, i) => {
      const a = rot + (i / bumps.length) * Math.PI * 2;
      const d = r * (1 + b * rough);
      return [x + Math.cos(a) * d, y + Math.sin(a) * d];
    });
    ctx.beginPath();
    for (let i = 0; i <= pts.length; i++) {
      const p = pts[i % pts.length];
      const q = pts[(i + 1) % pts.length];
      const mx = (p[0] + q[0]) / 2;
      const my = (p[1] + q[1]) / 2;
      if (i === 0) ctx.moveTo(mx, my);
      else ctx.quadraticCurveTo(p[0], p[1], mx, my);
    }
    ctx.closePath();
  }

  function shade(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, edge = 0.36) {
    const p = host.palette();
    const [sr, sg, sb] = p.ballStroke;
    const g = ctx.createRadialGradient(x - r * 0.34, y - r * 0.42, r * 0.1, x, y, r * 1.1);
    g.addColorStop(0, p.ballTop);
    g.addColorStop(0.55, p.ballMid);
    g.addColorStop(1, p.ballBottom);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 0.9;
    ctx.strokeStyle = `rgba(${sr}, ${sg}, ${sb}, ${edge})`;
    ctx.stroke();
  }

  function drawBall(ctx: CanvasRenderingContext2D, b: Ball) {
    const rough = 0.03 + 0.2 * (1 - b.round);
    outline(ctx, b.x, b.y, b.r, b.rot, b.bumps, rough);
    shade(ctx, b.x, b.y, b.r);
    if (b.r < 7) return;
    // 転がりが見えるように、表面のくぼみを少しだけ
    ctx.strokeStyle = host.palette().ballDimple;
    ctx.lineWidth = Math.max(0.9, b.r * 0.04);
    ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const a = b.rot + i * 1.7;
      const d = b.r * (0.32 + (i % 3) * 0.17);
      ctx.beginPath();
      ctx.arc(b.x + Math.cos(a) * d, b.y + Math.sin(a) * d, b.r * 0.12, a + 0.4, a + 2.1);
      ctx.stroke();
    }
  }

  return {
    /** 押しているところの雪で玉を作り始める。雪の上でなければ false */
    form(x: number, y: number, touch: boolean): boolean {
      const ledge = bandAt(x, y, touch);
      if (!ledge || x < ledge.rect.left + 6 || x > ledge.rect.right - 6) return false;
      // 置いてある玉のそばなら、その続きを育てる
      const near = balls.find((b) => b.ledge === ledge && Math.abs(b.x - x) < b.r + 8);
      if (near) {
        rolling = near;
        offset = x - near.x;
      } else {
        begin(ledge, x);
      }
      return true;
    },

    /** 押している玉を動かす。扱っている玉がなければ false */
    move(x: number, y: number, touch: boolean): boolean {
      if (rolling?.ledge && bandAt(x, y, touch) === rolling.ledge) {
        roll(rolling, rolling.ledge, x - offset);
        return true;
      }
      // 押したまま雪から離したら、そのまま持ち上がる
      if (rolling) {
        held = rolling;
        lift(held);
        rolling = null;
      }
      if (!held) return false;
      grip.x = x;
      grip.y = y;
      return true;
    },

    /** 玉を押したら true。台の上の玉は転がり、落ちている玉は手に収まる */
    down(x: number, y: number, touch: boolean): boolean {
      const b = ballAt(x, y, touch ? 16 : 5);
      if (!b) return false;
      if (b.ledge) {
        rolling = b;
        offset = x - b.x;
        return true;
      }
      held = b;
      held.vy = 0;
      grip.x = x;
      grip.y = y;
      return true;
    },

    up() {
      if (held) drop(held);
      held = null;
      rolling = null;
    },

    hit: (x: number, y: number) => ballAt(x, y, 16) !== null,
    near: (x: number, y: number, touch: boolean) => bandAt(x, y, touch) !== null,
    busy: () => held !== null || rolling !== null,
    /** 台の雪を、押したところから順にかたまりで落とす */
    shed(ledge: Ledge, originX: number) {
      for (const b of balls) if (b.ledge === ledge) drop(b);
      const heights = host.clearSnow(ledge);
      const start = ledge.rect.left + ledge.inset;
      for (let i = 0; i < heights.length; ) {
        const part = heights.slice(i, i + Math.round(rand(3, 7)));
        const x = start + (i - 0.5) * host.bucket;
        i += part.length;
        if (mean(part) < 0.7) continue;
        slabs.push({
          from: ledge,
          x,
          y: ledge.rect.top,
          heights: part,
          vx: rand(-14, 14),
          vy: 0,
          rot: 0,
          spin: rand(-1.4, 1.4),
          delay: 0.03 + Math.abs(x - originX) * 0.0007 + rand(0, 0.09),
        });
      }
    },

    any: () => balls.length > 0,
    /** その場所にある雪玉の上の面。なければ Infinity */
    topAt(ledge: Ledge, x: number): number {
      let top = Infinity;
      for (const b of balls) {
        const dx = x - b.x;
        if (b.ledge === ledge && Math.abs(dx) < b.r) top = Math.min(top, b.y - Math.sqrt(b.r * b.r - dx * dx));
      }
      return top;
    },
    on: (ledge: Ledge) => balls.some((b) => b.ledge === ledge),

    /** 台に載っている玉は、積もった雪と同じキャンバスに描く */
    drawOn(ledge: Ledge, ctx: CanvasRenderingContext2D) {
      for (const b of balls) {
        if (b.ledge !== ledge) continue;
        seat(b);
        drawBall(ctx, b);
      }
    },

    step(dt: number, scrolled: number, ctx: CanvasRenderingContext2D) {
      const { height } = host.size();
      stepSlabs(dt, scrolled, ctx);
      if (rolling?.ledge) gather(rolling, rolling.ledge, dt);

      for (const b of [...balls]) {
        if (b === held) {
          const k = 1 - Math.exp(-dt * 22);
          const dx = (grip.x - b.x) * k;
          b.x += dx;
          b.y += (grip.y - b.y) * k;
          b.rot += dx * 0.01;
        } else if (b.ledge) {
          b.at = Math.min(b.at, b.ledge.rect.width);
          seat(b);
          continue;
        } else {
          b.y -= scrolled;
          b.vy += GRAVITY * dt;
          const foot = b.y + b.r;
          b.y += b.vy * dt;
          const land = host.ledges().find((l) => {
            if (!l.visible || b.x < l.rect.left || b.x > l.rect.right) return false;
            const s = host.surface(l, b.x);
            return foot <= s + 8 && b.y + b.r >= s;
          });
          if (land && b.vy < 150) {
            b.ledge = land;
            b.at = b.x - land.rect.left;
            b.vy = 0;
            seat(b);
            host.wake(land);
            continue;
          } else if (land) {
            b.y = host.surface(land, b.x) - b.r;
            crumble(b, land);
            continue;
          } else if (b.y + b.r > height) {
            b.y = height - b.r;
            crumble(b, null);
            continue;
          }
        }
        drawBall(ctx, b);
      }

      for (let i = crumbs.length - 1; i >= 0; i--) {
        const c = crumbs[i];
        c.y -= scrolled;
        if (c.rest === 0) {
          const y0 = c.y;
          c.vy += GRAVITY * dt;
          c.x += c.vx * dt;
          c.y += c.vy * dt;
          c.rot += (c.vx * dt) / 8;
          let floor = height;
          for (const l of host.ledges()) {
            if (!l.visible || c.x < l.rect.left || c.x > l.rect.right) continue;
            const s = host.surface(l, c.x);
            if (y0 + c.r <= s + 10) floor = Math.min(floor, s);
          }
          if (c.vy > 0 && c.y + c.r > floor) {
            c.y = floor - c.r + 1;
            c.vy *= -0.18;
            c.vx *= 0.55;
            if (c.vy > -26) c.rest = 0.001;
          }
        } else {
          c.rest += dt;
        }
        if (c.rest > CRUMB_LIFE || c.y > height + 40) {
          crumbs.splice(i, 1);
          continue;
        }
        // 止まったかけらは、雪になじむように縮んで消える
        const k = c.rest > 0 ? 1 - Math.max(0, (c.rest - 0.5) / (CRUMB_LIFE - 0.5)) : 1;
        ctx.save();
        ctx.globalAlpha = Math.min(1, k * 1.6);
        outline(ctx, c.x, c.y + c.r * (1 - k), c.r * k + 0.01, c.rot, c.bumps, 1);
        shade(ctx, c.x, c.y + c.r * (1 - k), c.r * k + 0.01, 0.2);
        ctx.restore();
      }
    },
  };
}

