import { startWinterSnow } from "./winterSnow";
import { startWinterSkySync, clearWinterSky } from "./winterSky";
const root = document.documentElement;
const get = (id: string) => document.getElementById(id)!;
const modes = document.querySelectorAll<HTMLButtonElement>("[data-mode]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const snow = get("snow") as HTMLCanvasElement;

let stopSnow: (() => void) | undefined;
let stopSky: (() => void) | undefined;
function update() {
  const winter = root.dataset.theme === "snow";
  modes.forEach((b) =>
    b.setAttribute(
      "aria-pressed",
      String(b.dataset.mode === root.dataset.theme),
    ),
  );
  if (winter) {
    stopSky ??= startWinterSkySync();
  } else if (stopSky) {
    stopSky();
    stopSky = undefined;
    clearWinterSky();
  }
  snow.hidden = !winter || still.matches;
  if (snow.hidden) {
    stopSnow?.();
    stopSnow = undefined;
  } else {
    stopSnow ??= startWinterSnow(snow);
  }
}
still.addEventListener("change", update);
update();
modes.forEach(
  (b) =>
    (b.onclick = () => {
      root.dataset.theme = b.dataset.mode;
      try {
        const url = new URL(location.href);
        if (url.searchParams.has("theme")) {
          url.searchParams.delete("theme");
          history.replaceState(history.state, "", url);
        }
      } catch {}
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
const jobs = get("jobs");
const entries = Array.from(
  jobs.querySelectorAll<HTMLDetailsElement>("details"),
);
const order = get("order") as HTMLSelectElement;
order.onchange = () => {
  // The source list is newest first. Keep the selected category and any open rows.
  jobs.append(...(order.value === "oldest" ? [...entries].reverse() : entries));
};
const dialog = get("gallery") as HTMLDialogElement;
document.querySelectorAll<HTMLButtonElement>(".gallery-btn").forEach(
  (btn) =>
    (btn.onclick = () => {
      get("photos").innerHTML = btn.nextElementSibling!.innerHTML;
      dialog.showModal();
    }),
);
// Explicitly close without a form submission, including in sandboxed previews.
document
  .querySelectorAll<HTMLButtonElement>("[data-close]")
  .forEach((close) => {
    close.addEventListener("click", () => close.closest("dialog")?.close());
  });
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
document.querySelectorAll<HTMLButtonElement>(".project").forEach((button) => {
  const dialog = get(
    button.getAttribute("aria-controls")!,
  ) as HTMLDialogElement;
  const switches = dialog.querySelectorAll<HTMLButtonElement>(".tabs button");
  const panels = dialog.querySelectorAll<HTMLElement>(".version");
  switches.forEach(
    (tab, i) =>
      (tab.onclick = () => {
        switches.forEach((b) =>
          b.setAttribute("aria-pressed", String(b === tab)),
        );
        panels.forEach((panel, j) => {
          panel.hidden = i !== j;
          if (panel.hidden) stopVideo(panel);
        });
      }),
  );
  button.onclick = () => {
    stopVideo(document);
    switches[0]?.click();
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
});

// Local files have no web origin. Use the thumbnail's direct YouTube link there.
function stopVideo(parent: ParentNode) {
  for (const player of parent.querySelectorAll<HTMLIFrameElement>(
    ".boris-demo iframe",
  )) {
    const poster = player.previousElementSibling as HTMLAnchorElement;
    player.remove();
    poster.hidden = false;
  }
}
document
  .querySelectorAll<HTMLAnchorElement>(".video-preview")
  .forEach((link) => {
    link.addEventListener("click", (event) => {
      if (
        !["https:", "http:"].includes(location.protocol) ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey
      )
        return;
      event.preventDefault();
      stopVideo(document);
      const frame = document.createElement("iframe");
      frame.src =
        "https://www.youtube.com/embed/ubqD3Tz85OA?autoplay=1&playsinline=1";
      frame.title = "Boris the 1st video";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      link.hidden = true;
      link.after(frame);
    });
    const parent = link.closest("dialog");
    parent?.addEventListener("close", () => stopVideo(parent));
  });
