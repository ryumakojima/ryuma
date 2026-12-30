import { createScene, LOOP } from "../scripts/tokyoSydney";
import {
  createShow,
  drawLaunchPad,
  LAPSE,
  openPage,
  type Page,
  type Show,
} from "../scripts/footerShow";

const canvas = document.getElementById(
  "tokyo-sydney",
) as HTMLCanvasElement | null;
if (canvas) {
  const FRAME = 1000 / 15;
  const SHOW_FRAME = 1000 / 30; // 演出中だけなめらかに動かす（画面が追いかけている間は毎フレーム）
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scene = createScene(canvas);
  let t = 44;
  let sky = t; // 空の時刻。演出中だけ t と別に進む
  let last = 0;
  let raf = 0;
  let visible = false;

  // Launch only on request.
  const kind = "rocket";
  const launch = document.querySelector<HTMLButtonElement>("#launch")!;
  const footer = canvas.closest("footer")!;
  let played = false;
  let show: {
    act: Show;
    page: ReturnType<typeof openPage>;
    s: number;
    from: number;
    night: number;
    following: boolean;
  } | null = null;

  // 飛び立ったあとに訪問者が自分で操作したら、画面を動かすのをやめる
  const letGo = () => {
    if (show) show.following = false;
  };
  const HANDS = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

  const startShow = () => {
    if (show || still.matches) return;
    // 夜の演出なら、空を次の夜まで早送りする。すでに夜ならそのまま始める
    const now = sky % LOOP;
    const night =
      now >= 48 && now <= 54 ? sky : sky + ((50 - now + LOOP) % LOOP);
    const climb = canvas.getBoundingClientRect().top + window.scrollY;
    show = {
      act: createShow(kind, climb),
      page: openPage(canvas, footer),
      s: 0,
      from: sky,
      night,
      following: true,
    };
    HANDS.forEach((type) =>
      window.addEventListener(type, letGo, { passive: true }),
    );
    launch.disabled = true;
  };
  const endShow = () => {
    if (!show) return;
    show.page.close();
    show = null;
    launch.disabled = false;
    HANDS.forEach((type) => window.removeEventListener(type, letGo));
  };

  /** ロケットや大玉が画面の中ほどに来るよう、上へだけスクロールする */
  const follow = (page: Page): Page => {
    if (!show?.following || show.s < show.act.launch) return page;
    // キーボードでフッターのリンクを選んでいる人の画面は動かさない
    if (footer.querySelector("a:focus-visible")) return page;
    const lift =
      Math.round(page.rows * 0.45) - Math.round(show.act.focus(page, show.s));
    if (lift <= 0 || window.scrollY <= 0) return page;
    window.scrollBy({ top: -lift * show.page.dot(), behavior: "instant" });
    return show.page.begin();
  };

  const draw = () => {
    if (show) {
      const { act, s } = show;
      act.page(follow(show.page.begin()), s);
      if (visible) {
        scene.render(t, sky, {
          sky: (stage) => act.sky?.(stage, s),
          water: (stage) => act.water?.(stage, s),
        });
      }
    } else {
      // ロケットは演出の前から発射台に立っていて、打ち上げたあとは台だけが残る
      scene.render(
        t,
        sky,
        kind === "rocket"
          ? { water: (stage) => drawLaunchPad(stage, t, !played) }
          : {},
      );
    }
  };
  const step = (dt: number) => {
    t += dt;
    if (!show) {
      sky += dt;
      return;
    }
    show.s += dt;
    if (show.act.night) {
      // 早送りのあとは、演出が終わるまで夜が続く速さで進める
      const p = Math.min(1, show.s / LAPSE);
      sky =
        show.from +
        (show.night - show.from) * p * p * (3 - 2 * p) +
        Math.max(0, show.s - LAPSE) * 0.4;
    } else {
      sky += dt;
    }
    if (show.s >= show.act.duration) {
      played = true;
      endShow();
    }
  };
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = now - last;
    const flying = show?.following && show.s >= show.act.launch;
    if (!flying && dt < (show ? SHOW_FRAME : FRAME) - 2) return;
    last = now;
    step(Math.min(dt, 200) / 1000);
    draw();
    if (!visible && !show) cancelAnimationFrame(raf);
  };
  // 画面内にあるときだけ動かす。動きを減らす設定では黄昏時（2都市の灯りがともり、トラックとタクシーが道路にそろう時点）を静止表示
  const sync = () => {
    cancelAnimationFrame(raf);
    if (still.matches) {
      endShow();
      t = sky = 44;
    }
    draw();
    if ((visible || show) && !still.matches) raf = requestAnimationFrame(loop);
  };

  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      // 飛び立つ前に上へ戻ったら演出をやめる（次に来たときに最初から）
      if (show && show.s < show.act.launch && entry.intersectionRatio < 0.4)
        endShow();

      sync();
    },
    { threshold: [0, 0.4, 0.75] },
  ).observe(canvas);
  launch.addEventListener("click", () => {
    played = false;
    startShow();
    sync();
  });
  still.addEventListener("change", sync);

  let width = canvas.clientWidth;
  new ResizeObserver(() => {
    if (canvas.clientWidth === width) return;
    width = canvas.clientWidth;
    scene.resize();
    draw();
  }).observe(canvas);
}
