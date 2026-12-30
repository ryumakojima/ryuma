// A small, deterministic landscape. Draw at native pixel resolution.
export function flight(canvas: HTMLCanvasElement, t: number, mode: string) {
  const c = canvas.getContext("2d")!;
  const night = mode === "dark",
    snow = mode === "snow",
    dark = night || snow;
  let seed = 752;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const box = (x: number, y: number, w: number, h: number, col: string) => {
    c.fillStyle = col;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const sky = c.createLinearGradient(0, 0, 0, 135);
  sky.addColorStop(0, night ? "#0b1643" : snow ? "#4c699e" : "#428df0");
  sky.addColorStop(0.62, night ? "#424888" : snow ? "#a0c8ed" : "#99d9ff");
  sky.addColorStop(1, night ? "#ed938f" : snow ? "#ffeded" : "#fff3ce");
  c.fillStyle = sky;
  c.fillRect(0, 0, 256, 172);
  if (night)
    for (let n = 0; n < 130; n++)
      box(
        rand() * 256,
        rand() * 91,
        1,
        1,
        rand() > 0.5 ? "#ffffff" : "#8ba7d9",
      );
  for (let i = -12; i <= 12; i++) {
    const r = Math.round(Math.sqrt(148 - i * i));
    box(206 - r, 32 + i, 2 * r, 1, dark ? "#fffae3" : "#fff5b6");
  }
  // Soft banks of stepped cumulus.
  for (const [x, y, size] of [
    [18, 32, 12],
    [235, 57, 14],
    [67, 80, 8],
    [181, 73, 5],
    [111, 19, 4],
    [2, 66, 7],
    [208, 39, 4],
  ]) {
    const u = x + Math.sin(t * 0.09 + x) * 6;
    for (let i = -4; i <= 4; i++) {
      const h = Math.round(size * (rand() + 0.25) * (1.3 - Math.abs(i) / 6));
      const w = Math.ceil(size * (0.8 + rand()));
      const a = u + i * size * 0.66;
      box(a, y - h, w, h, night ? "#535994" : snow ? "#c4def2" : "#eafaff");
      box(
        a + 2,
        y - h - 2,
        w - 3,
        h,
        night ? "#676ba5" : snow ? "#ecfaff" : "#fff",
      );
      box(a, y - 2, w, 2, night ? "#3f4881" : "#c2e0fa");
    }
    box(u - 3 * size, y + 3, 4 * size, 1, dark ? "#99b4da" : "#eafaff");
  }
  const hills = night
    ? ["#55538a", "#333d72", "#242c58", "#181f41", "#111832"]
    : snow
      ? ["#94acd5", "#6c89b5", "#4d6995", "#394e79", "#213458"]
      : ["#8cadde", "#628ec3", "#426fa1", "#265777", "#163d58"];
  for (let k = 0; k < 4; k++) {
    for (let x = 0; x < 256; x++) {
      const y = Math.floor(
        112 +
          k * 15 -
          Math.abs(x - 130) * 0.24 +
          8 * Math.sin(x * 0.062 + k * 7) +
          3 * Math.cos(x * 0.15 + k) +
          1.2 * Math.sin(x * 0.4) +
          rand() * 2,
      );
      box(x, y, 1, 172 - y, hills[k]);
      if (snow || k === 0)
        box(x, y, 1, Math.floor(rand() * 5 + 2), snow ? "#eaf7ff" : "#dce9f9");
      if (k >= 2 && rand() < 0.37) {
        const h = Math.floor(rand() * 6 + 2);
        box(x, y - h, 1, h + 2, hills[k]);
        box(x - 1, y - h + 3, 3, h, hills[k]);
      }
      if (k > 0 && rand() > 0.6) box(x, y + rand() * 14, 1, 2, "#ffffff24");
    }
  }
  // A village, terraced fields and the river along the valley.
  for (let y = 128; y < 172; y++) {
    const d = y - 128,
      w = Math.round(19 + d * 2.6);
    const bend = Math.round(128 + Math.sin(d * 0.14) * d * 0.71);
    box(
      128 - w,
      y,
      w * 2,
      1,
      snow
        ? "#c4dcf1"
        : night
          ? "#24325a"
          : d % 6 === 0
            ? "#628555"
            : d % 12 < 6
              ? "#93b458"
              : "#aec868",
    );
    box(
      bend - d * 0.42 - 2,
      y,
      Math.ceil(d * 0.88 + 5),
      1,
      snow ? "#86b9e2" : night ? "#5363a6" : "#68c4e6",
    );
    box(
      bend + rand() * d * 0.7 - d * 0.35,
      y,
      Math.ceil(rand() * d * 0.16),
      1,
      "#ffffff8c",
    );
  }
  for (let i = 0; i < 53; i++) {
    const d = i * 0.62,
      x = 128 + (i % 2 ? 1 : -1) * (14 + d * 1.26 + rand() * (d + 10));
    const y = 129 + d,
      w = 5 + Math.round(d / 4);
    box(x, y, w, Math.round(w * 0.6), night ? "#485580" : "#f7ecc9");
    box(x + w * 0.6, y, Math.ceil(w * 0.4), Math.round(w * 0.6), hills[1]);
    box(x + 1, y + 1, 2, 2, dark ? "#ffe097" : "#294768");
    for (let r = 0; r < w * 0.32; r++)
      box(
        x + r - 1,
        y - r,
        w + 2 - 2 * r,
        1,
        snow ? "white" : i % 4 === 0 ? "#c65537" : hills[3],
      );
  }
  for (let x = 0; x < 256; x += 3) {
    const h = Math.floor(
      Math.max(0, Math.abs(x - 128) - 65) * 0.5 + rand() * 14,
    );
    if (Math.abs(x - 128) < 47) continue;
    for (let y = 0; y < h; y++) {
      const r = Math.floor(y * 0.14);
      box(
        x - r,
        173 - h + y,
        2 * r + 1,
        1,
        snow && y % 8 < 2 ? "#e4f8ff" : hills[x % 2 ? 4 : 3],
      );
    }
  }
  // Cargo quadcopter. Far rotors are behind the chassis.
  c.save();
  c.translate(
    Math.round(126 + Math.sin(t * 0.42) * 7),
    Math.round(54 + Math.cos(t * 1.8) * 2),
  );
  const ink = "#101d38",
    grey = "#7990ae",
    white = "#fbfcff",
    red = "#ff6134";
  function motor(x: number, y: number, side: number, far: boolean) {
    const n = far ? 13 : 19;
    for (let i = 0; i < 28; i++) {
      const a = Math.round(i * 1.32) * side,
        b = Math.round(i * (far ? 0.5 : 0.27));
      box(x - a, y + 5 + b, 3, 5, ink);
      box(x - a, y + 5 + b, 3, 2, grey);
    }
    box(x - 4, y + 1, 9, 8, ink);
    box(x - 3, y + 2, 7, 4, white);
    box(x - 3, y + 5, 7, 2, red);
    box(x - 2, y - 3, 5, 4, ink);
    box(x - n, y - 1, 2 * n, 1, "#16284788");
    const w = Math.abs(Math.round(Math.cos(t * 28 + side) * n));
    box(x - w, y - 2, 2 * w + 1, 2, ink);
    box(x - n + 2, y + 1, n - 7, 1, "#ffffffbb");
    box(x + 5, y - 3, n - 6, 1, "#ffffffbb");
  }
  motor(-31, -16, -1, true);
  motor(32, -16, 1, true);
  for (const sign of [-1, 1]) {
    for (let y = 0; y < 21; y++)
      box(sign * (13 + y * 0.32) - 1, 10 + y, 3, 1, ink);
    box(sign * 19 - 5, 30, 11, 2, ink);
  }
  box(-11, 12, 23, 16, ink);
  box(-10, 14, 21, 13, "#b76728");
  box(-10, 14, 16, 12, "#ffb443");
  box(-4, 14, 4, 12, "#ffe294");
  box(1, 21, 4, 3, "#fff2cd");
  box(2, 22, 2, 1, ink);
  motor(-45, -4, -1, false);
  motor(45, -4, 1, false);
  box(-17, 0, 35, 14, ink);
  box(-14, -3, 29, 19, ink);
  box(-11, -5, 23, 5, ink);
  box(-15, 1, 31, 8, grey);
  box(-12, -1, 25, 10, white);
  box(-9, -3, 19, 5, white);
  box(-15, 5, 31, 4, red);
  box(-12, 9, 25, 3, grey);
  box(-7, 3, 15, 10, ink);
  box(-5, 4, 11, 8, "#374961");
  box(-3, 5, 7, 6, ink);
  box(-2, 6, 4, 3, "#358cd7");
  box(-2, 6, 2, 2, white);
  box(-13, 6, 3, 1, "#fff");
  box(11, 6, 3, 1, "#fff");
  c.restore();
}
