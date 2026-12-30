const root = document.documentElement;
const get = (id: string) => document.getElementById(id)!;
const modes = document.querySelectorAll<HTMLButtonElement>("[data-mode]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const snow = get("snow") as HTMLCanvasElement;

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
let frame = 0,
  last = 0,
  t = 0;
function render() {
  const mode = root.dataset.theme!;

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
  if (!still.matches && !snow.hidden) frame = requestAnimationFrame(loop);
}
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
const more = get("more");
more.onclick = () => {
  const expand = more.getAttribute("aria-expanded") !== "true";
  if (!expand) {
    filters[0].click();
    document
      .querySelectorAll<HTMLDetailsElement>(".exp-box")
      .forEach((row) => (row.open = false));
    get("experience").scrollIntoView({ block: "start" });
  }
  get("jobs").classList.toggle("expanded", expand);
  get("filters").hidden = !expand;
  more.textContent = expand
    ? "Show fewer experiences"
    : "Show all 11 experiences";
  more.setAttribute("aria-expanded", String(expand));
};
const dialog = get("gallery") as HTMLDialogElement;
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
document.querySelectorAll<HTMLButtonElement>(".project").forEach((button) => {
  const dialog = button.nextElementSibling as HTMLDialogElement;
  const switches = dialog.querySelectorAll<HTMLButtonElement>(".tabs button");
  const panels = dialog.querySelectorAll<HTMLElement>(".version");
  switches.forEach(
    (tab, i) =>
      (tab.onclick = () => {
        switches.forEach((b) =>
          b.setAttribute("aria-pressed", String(b === tab)),
        );
        panels.forEach((panel, j) => (panel.hidden = i !== j));
      }),
  );
  button.onclick = () => {
    switches[0]?.click();
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
});
