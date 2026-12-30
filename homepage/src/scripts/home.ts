import { flight } from "./flight";
const root = document.documentElement;
const get = (id: string) => document.getElementById(id)!;
const modes = document.querySelectorAll<HTMLButtonElement>("[data-mode]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const snow = get("snow") as HTMLCanvasElement;
const hero = get("flight") as HTMLCanvasElement;
const ctx = snow.getContext("2d")!;
const flakes = Array.from({ length: 160 }, () => [
  Math.random(),
  Math.random(),
  Math.random() * 2 + 1,
]);
function resize() {
  snow.width = innerWidth;
  snow.height = innerHeight;
  update();
}
let visible = true,
  paused = false,
  frame = 0,
  last = 0,
  t = 0;
function render() {
  const mode = root.dataset.theme!;
  if (visible) flight(hero, t, mode);
  if (mode === "snow") {
    ctx.clearRect(0, 0, snow.width, snow.height);
    ctx.fillStyle = "#ffffffbb";
    for (const [x, y, size] of flakes) {
      ctx.fillRect(
        x * snow.width + Math.sin(t + x * 14) * 12,
        (y * snow.height + t * size * 15) % snow.height,
        size,
        size,
      );
    }
  }
}
function loop(now: number) {
  if (now - last >= 48) {
    t += Math.min(100, now - last) / 1000;
    last = now;
    render();
  }
  frame = requestAnimationFrame(loop);
}
function update() {
  cancelAnimationFrame(frame);
  snow.hidden = root.dataset.theme !== "snow";
  snow.style.display = snow.hidden ? "none" : "block";
  modes.forEach((b) =>
    b.setAttribute(
      "aria-pressed",
      String(b.dataset.mode === root.dataset.theme),
    ),
  );
  render();
  if (!paused && !still.matches && (visible || !snow.hidden))
    frame = requestAnimationFrame(loop);
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  update();
}).observe(hero);
still.addEventListener("change", update);
window.addEventListener("resize", resize);
resize();
modes.forEach(
  (b) =>
    (b.onclick = () => {
      root.dataset.theme = b.dataset.mode;
      history.replaceState(
        null,
        "",
        location.href
          .replace(/([?&])theme=[^&#]*&?/, "$1")
          .replace(/[?&](?=#|$)/, ""),
      );
      try {
        localStorage.setItem("rk:theme", b.dataset.mode!);
      } catch {}
      update();
    }),
);
get("pause").onclick = () => {
  paused = !paused;
  get("pause").setAttribute("aria-pressed", String(paused));
  get("pause").ariaLabel = get("pause").title = paused
    ? "Play animation"
    : "Pause animation";
  update();
};
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Australia/Sydney",
  hour: "2-digit",
  minute: "2-digit",
});
function tick() {
  document.querySelector("time")!.textContent = clock.format(new Date());
}
tick();
setInterval(tick, 10000);
const menu = get("menu");
function toggle(open: boolean) {
  menu.classList.toggle("open", open);
  get("toggle").setAttribute("aria-expanded", String(open));
}
get("toggle").onclick = () => toggle(!menu.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!get("toggle").contains(e.target as Node)) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggle(false);
});
const filters = document.querySelectorAll<HTMLButtonElement>("[data-filter]");
filters.forEach((btn) => {
  btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
  btn.onclick = () => {
    filters.forEach((b) => {
      b.classList.toggle("active", b === btn);
      b.setAttribute("aria-pressed", String(b === btn));
    });
    document.querySelectorAll<HTMLElement>(".exp-box").forEach((row) => {
      row.hidden =
        btn.dataset.filter !== "all" &&
        !row.dataset.category!.split(" ").includes(btn.dataset.filter!);
    });
  };
});
const dialog = document.querySelector("dialog")!;
document.querySelectorAll<HTMLButtonElement>(".gallery-btn").forEach(
  (btn) =>
    (btn.onclick = () => {
      get("photos").innerHTML = btn.nextElementSibling!.innerHTML;
      dialog.showModal();
    }),
);
get("close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
