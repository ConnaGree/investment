type Layer = {
  c: HTMLCanvasElement;
  depth: number;
  side: number;
};

type Scene = {
  sky: [string, string, string];
  sun: [number, number];
  moon?: number;
  stars?: number;
  water?: number;
  layers: Layer[];
};

export type JourneyCanvasHandle = {
  setProgress: (value: number) => void;
  rebuild: () => void;
  destroy: () => void;
};

type JourneyCanvasOptions = {
  root: HTMLElement;
  canvas: HTMLCanvasElement;
  cards: HTMLElement[];
  reducedMotion: boolean;
};

const BLEND = 0.55;

const ease = (v: number) => {
  const t = Math.max(0, Math.min(1, v));
  return t * t * (3 - 2 * t);
};

export function createJourneyCanvas({
  root,
  canvas,
  cards,
  reducedMotion,
}: JourneyCanvasOptions): JourneyCanvasHandle {
  const g = canvas.getContext("2d");
  if (!g) {
    return {
      setProgress: () => undefined,
      rebuild: () => undefined,
      destroy: () => undefined,
    };
  }

  const buf = document.createElement("canvas");
  const bg = buf.getContext("2d");
  if (!bg) {
    return {
      setProgress: () => undefined,
      rebuild: () => undefined,
      destroy: () => undefined,
    };
  }

  let W = 0;
  let H = 0;
  let scenes: Scene[] = [];
  let seed = 7;
  let smooth = 0;
  let target = 0;
  let raf = 0;
  let alive = true;
  let visible = true;
  const cardOpacity = new Float32Array(cards.length).fill(-1);
  const SETTLE = 0.0002;
  const OPACITY_EPS = 0.008;

  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  const layer = (
    depth: number,
    paint: (ctx: CanvasRenderingContext2D) => void,
    side = 0,
  ): Layer => {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");
    if (ctx) paint(ctx);
    return { c, depth, side };
  };

  const ridge = (
    x: CanvasRenderingContext2D,
    y: number,
    amp: number,
    color: string,
    flat?: boolean,
  ) => {
    x.fillStyle = color;
    x.beginPath();
    x.moveTo(0, H);
    let h = y;
    for (let i = 0; i <= W + 40; i += flat ? W / 22 : W / 60) {
      h = y + (rnd() - 0.5) * amp + Math.sin((i / W) * 9 + y) * amp * 0.4;
      x.lineTo(i, h);
      if (flat) x.lineTo(i + W / 32, h);
    }
    x.lineTo(W, H);
    x.fill();
  };

  const fir = (
    x: CanvasRenderingContext2D,
    px: number,
    py: number,
    h: number,
    color: string,
  ) => {
    x.fillStyle = color;
    x.beginPath();
    x.moveTo(px, py - h);
    for (const s of [1, -1] as const) {
      for (let k = 1; k <= 9; k++) {
        const i = s > 0 ? k : 10 - k;
        const w = h * 0.025 * i * (0.8 + rnd() * 0.4);
        const y = py - h + (h * i) / 9.6;
        x.lineTo(px + s * w, y);
        x.lineTo(px + s * w * 0.45, y - h * 0.025);
      }
      if (s > 0) x.lineTo(px, py);
    }
    x.fill();
  };

  const forest = (
    x: CanvasRenderingContext2D,
    n: number,
    y: number,
    h: number,
    color: string,
    from = 0,
    to = 1,
  ) => {
    for (let i = 0; i < n; i++) {
      fir(
        x,
        W * (from + ((to - from) * (i + rnd())) / n),
        y + rnd() * H * 0.04,
        h * H * (0.65 + rnd() * 0.6),
        color,
      );
    }
    x.fillStyle = color;
    x.fillRect(W * from, y, W * (to - from), H - y);
  };

  const acacia = (
    x: CanvasRenderingContext2D,
    px: number,
    py: number,
    s: number,
  ) => {
    x.strokeStyle = x.fillStyle = "#24150f";
    x.lineWidth = s * 0.07;
    x.beginPath();
    x.moveTo(px, py);
    x.lineTo(px, py - s * 0.6);
    x.lineTo(px - s * 0.3, py - s);
    x.moveTo(px, py - s * 0.6);
    x.lineTo(px + s * 0.35, py - s * 0.95);
    x.stroke();
    for (const [dx, dy, r] of [
      [-0.3, 1, 0.45],
      [0.35, 0.98, 0.5],
      [0, 1.1, 0.4],
    ] as const) {
      x.beginPath();
      x.ellipse(px + s * dx, py - s * dy, s * r, s * r * 0.22, 0, 0, 7);
      x.fill();
    }
  };

  const mist = (x: CanvasRenderingContext2D, y: number, a: number) => {
    const m = x.createLinearGradient(0, y - H * 0.12, 0, y + H * 0.12);
    m.addColorStop(0, "#fff0");
    m.addColorStop(0.5, `rgba(235,244,240,${a})`);
    m.addColorStop(1, "#fff0");
    x.fillStyle = m;
    x.fillRect(0, y - H * 0.12, W, H * 0.24);
  };

  const build = () => {
    const d = Math.min(window.devicePixelRatio || 1, 1.5);
    W = canvas.width = Math.round(canvas.clientWidth * d);
    H = canvas.height = Math.round(canvas.clientHeight * d);
    buf.width = W;
    buf.height = H;
    seed = 7;

    const gorge = (s: number, depth: number, edge: number, color: string) =>
      layer(
        depth,
        (x) => {
          x.fillStyle = color;
          x.beginPath();
          const X = (v: number) => (s < 0 ? v * W : W - v * W);
          x.moveTo(X(0), H * 0.12);
          for (let i = 1; i <= 9; i++) {
            x.lineTo(
              X(edge * (i / 9) + rnd() * 0.03),
              H * (0.12 + i * 0.098 + rnd() * 0.03),
            );
          }
          x.lineTo(X(0), H);
          x.fill();
        },
        s,
      );

    scenes = [
      {
        sky: ["#3d3458", "#d9785a", "#f8cf8a"],
        sun: [0.7, 0.42],
        layers: [
          layer(0.15, (x) => ridge(x, H * 0.52, H * 0.14, "#a8677a", true)),
          layer(0.35, (x) => {
            ridge(x, H * 0.62, H * 0.16, "#77465a", true);
            mist(x, H * 0.68, 0.35);
          }),
          layer(0.7, (x) => {
            ridge(x, H * 0.74, H * 0.07, "#4a2a35");
            acacia(x, W * 0.78, H * 0.75, H * 0.16);
          }),
          layer(1.4, (x) => {
            ridge(x, H * 0.9, H * 0.05, "#24150f");
            acacia(x, W * 0.14, H * 0.92, H * 0.3);
          }),
        ],
      },
      {
        sky: ["#2c5f7c", "#e8a878", "#ffe2b0"],
        sun: [0.5, 0.34],
        water: 0.58,
        layers: [
          gorge(-1, 0.3, 0.46, "#9a6a62"),
          gorge(1, 0.3, 0.46, "#9a6a62"),
          gorge(-1, 0.8, 0.33, "#633f42"),
          gorge(1, 0.8, 0.33, "#633f42"),
          gorge(-1, 1.6, 0.18, "#2b1c22"),
          gorge(1, 1.6, 0.18, "#2b1c22"),
        ],
      },
      {
        sky: ["#050d22", "#123052", "#3a6486"],
        sun: [0.76, 0.22],
        moon: 1,
        stars: 1,
        water: 0.6,
        layers: [],
      },
      {
        sky: ["#345c66", "#8fb4a8", "#dfe8cf"],
        sun: [0.5, 0.3],
        layers: [
          layer(0.2, (x) => {
            forest(x, 70, H * 0.6, 0.16, "#6f968a");
            mist(x, H * 0.62, 0.55);
          }),
          layer(0.5, (x) => {
            forest(x, 16, H * 0.72, 0.34, "#3f6b5c", 0, 0.42);
            forest(x, 16, H * 0.72, 0.34, "#3f6b5c", 0.58, 1);
            mist(x, H * 0.76, 0.3);
          }),
          layer(1, (x) => forest(x, 8, H * 0.86, 0.62, "#1d4537", 0, 0.34), -1),
          layer(1, (x) => forest(x, 8, H * 0.86, 0.62, "#1d4537", 0.66, 1), 1),
          layer(2, (x) => forest(x, 4, H * 0.97, 0.98, "#081f19", 0, 0.22), -1),
          layer(2, (x) => forest(x, 4, H * 0.97, 0.98, "#081f19", 0.78, 1), 1),
        ],
      },
      {
        sky: ["#2f6690", "#9cc8da", "#ffd9a8"],
        sun: [0.2, 0.5],
        layers: [
          layer(0.1, (x) => {
            const u = Math.min(W * 0.42, H * 0.7);
            const cx = W * 0.6;
            const top = H * 0.2;
            const base = H * 0.72;
            const poly = (c: string, pts: [number, number][]) => {
              x.fillStyle = c;
              x.beginPath();
              pts.forEach(([a, b]) =>
                x.lineTo(cx + a * u, top + b * (base - top)),
              );
              x.fill();
            };
            poly("#587c96", [
              [-1.3, 1],
              [-0.55, 0.55],
              [-0.12, 0.08],
              [0, 0],
              [0.07, 0.09],
              [0.16, 0.07],
              [0.6, 0.6],
              [1.3, 1],
            ]);
            poly("#f6fbff", [
              [-0.3, 0.28],
              [-0.12, 0.08],
              [0, 0],
              [0.07, 0.09],
              [0.16, 0.07],
              [0.38, 0.34],
              [0.24, 0.3],
              [0.2, 0.52],
              [0.07, 0.3],
              [-0.03, 0.56],
              [-0.1, 0.3],
              [-0.22, 0.4],
            ]);
          }),
          layer(0.3, (x) => {
            forest(x, 80, H * 0.7, 0.1, "#3f6b63");
            mist(x, H * 0.71, 0.4);
          }),
          layer(0.6, (x) => {
            forest(x, 22, H * 0.82, 0.22, "#1f4a3c", 0, 0.4);
            forest(x, 14, H * 0.86, 0.2, "#1f4a3c", 0.72, 1);
          }),
          layer(1.2, (x) => {
            forest(x, 6, H * 0.98, 0.5, "#0a241c", 0, 0.2);
            forest(x, 4, H * 0.99, 0.42, "#0a241c", 0.86, 1);
          }),
        ],
      },
    ];
  };

  const paintScene = (
    ctx: CanvasRenderingContext2D,
    s: Scene,
    t: number,
    time: number,
  ) => {
    const sky = ctx.createLinearGradient(0, 0, 0, H * 0.75);
    s.sky.forEach((c, i) => sky.addColorStop(i / 2, c));
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    if (s.stars) {
      for (let i = 1; i < 140; i++) {
        ctx.fillStyle = `rgba(255,255,255,${0.35 + 0.35 * Math.sin(time / 700 + i)})`;
        ctx.fillRect((i * 7919) % W, (i * 3571) % ((H * 0.5) | 0), 2, 2);
      }
    }

    const [sx, sy] = s.sun;
    const R = H * 0.065;
    const cx = W * sx;
    const cy = H * (sy - t * 0.06);
    const glow = ctx.createRadialGradient(cx, cy, R * 0.5, cx, cy, R * 5);
    glow.addColorStop(0, s.moon ? "#cfe3ff55" : "#ffe2a099");
    glow.addColorStop(1, "#ffe2a000");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = s.moon ? "#eaf2ff" : "#fff0c8";
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, 7);
    ctx.fill();

    if (s.water) {
      const top = H * s.water;
      const w = ctx.createLinearGradient(0, top, 0, H);
      w.addColorStop(0, s.moon ? "#2c5578" : "#d9a982");
      w.addColorStop(0.35, "#1f6286");
      w.addColorStop(1, "#06202f");
      ctx.fillStyle = w;
      ctx.fillRect(0, top, W, H - top);
      for (let i = 0; i < 90; i++) {
        const q = ((i / 90 + t * 0.6 + time / 60000) % 1) ** 2;
        const y = top + q * (H - top);
        const x =
          cx +
          Math.sin(i * 47.3) * W * (0.05 + q * 0.7) +
          Math.sin(time / 900 + i) * 12;
        ctx.fillStyle = `rgba(255,236,200,${0.12 + q * 0.35})`;
        ctx.fillRect(x, y, 14 + q * W * 0.08, 1 + q * 3);
      }
    }

    for (const l of s.layers) {
      const z = reducedMotion ? 1 : 1 + t * l.depth * 0.45;
      const shift = reducedMotion ? 0 : l.side * t * t * l.depth * W * 0.12;
      ctx.drawImage(l.c, W / 2 - (W * z) / 2 + shift, H * 0.6 - H * 0.6 * z, W * z, H * z);
    }

    if (s.moon) {
      const u = H * 0.0022;
      ctx.save();
      ctx.translate(W * (-0.1 + t * 1.2), H * (0.42 - Math.sin(t * Math.PI) * 0.18));
      ctx.rotate((t - 0.5) * 0.35);
      ctx.scale(u, u);
      ctx.fillStyle = "#fff";
      ctx.fill(
        new Path2D(
          "M40 0Q34-6 18-6L-6-38H-15L-6-6L-28-5L-37-17H-43L-38 0L-43 17H-37L-28 5L-6 6L-15 38H-6L18 6Q34 6 40 0Z",
        ),
      );
      ctx.restore();
    }
  };

  const sceneNeedsLive = (s: Scene | undefined) => !!(s?.stars || s?.water);

  const needsLivePaint = (pos: number) => {
    const i = pos | 0;
    const m = i < 4 ? ease((pos - (i + 1 - BLEND)) / BLEND) : 0;
    if (m > 0.001) return true;
    return sceneNeedsLive(scenes[i]);
  };

  const updateCards = (pos: number) => {
    const active = pos | 0;
    for (let k = 0; k < cards.length; k++) {
      // Only cards near the playhead can be visible.
      if (k < active - 1 || k > active + 1) {
        if (cardOpacity[k] !== 0) {
          cardOpacity[k] = 0;
          cards[k].style.opacity = "0";
          cards[k].style.transform = reducedMotion
            ? "none"
            : "translateY(30px)";
        }
        continue;
      }

      const d = pos - k;
      let a = Math.min((d + 0.2) / 0.2, (0.8 - d) / 0.2);
      if (k === 0 && d < 0.5) a = 1;
      if (k === 4 && d > 0.5) a = 1;
      a = Math.max(0, Math.min(1, a));

      if (Math.abs(a - cardOpacity[k]) < OPACITY_EPS) continue;
      cardOpacity[k] = a;
      cards[k].style.opacity = String(a);
      cards[k].style.transform = `translateY(${
        reducedMotion ? 0 : (1 - a) * 30
      }px)`;
    }
  };

  const kick = () => {
    if (!alive || raf) return;
    raf = requestAnimationFrame(frame);
  };

  const frame = (time: number) => {
    raf = 0;
    if (!alive) return;
    if (!visible) return;
    if (!W || !H || scenes.length === 0) return;

    smooth += (target - smooth) * (reducedMotion ? 1 : 0.09);
    if (Math.abs(target - smooth) < SETTLE) smooth = target;

    const pos = Math.min(smooth * 5, 4.999);
    const i = pos | 0;
    const local = (k: number) =>
      k ? (pos - k + BLEND) / (1 + BLEND) : pos;

    paintScene(g, scenes[i], local(i), time);

    const m = i < 4 ? ease((pos - (i + 1 - BLEND)) / BLEND) : 0;
    if (m > 0) {
      paintScene(bg, scenes[i + 1], local(i + 1), time);
      const F = H * 0.9;
      const edge = H - m * (H + F);
      const mask = bg.createLinearGradient(0, edge, 0, edge + F);
      for (let n = 0; n <= 8; n++) {
        mask.addColorStop(
          n / 8,
          `rgba(0,0,0,${m * m + (1 - m * m) * ease(n / 8)})`,
        );
      }
      bg.globalCompositeOperation = "destination-in";
      bg.fillStyle = mask;
      bg.fillRect(0, 0, W, H);
      bg.globalCompositeOperation = "source-over";
      g.drawImage(buf, 0, 0);

      const haze = Math.sin(m * Math.PI);
      const drift = Math.sin(time / 2500) * W * 0.03;
      for (let n = 0; n < 7; n++) {
        const x = (W * n) / 6 + drift * (n % 2 ? 1 : -1);
        const y = edge + F * 0.5 + ((n % 3) - 1) * H * 0.08;
        const R = W * 0.22;
        const puff = g.createRadialGradient(x, y, 0, x, y, R);
        puff.addColorStop(0, `rgba(238,232,222,${0.3 * haze})`);
        puff.addColorStop(1, "rgba(238,232,222,0)");
        g.fillStyle = puff;
        g.fillRect(x - R, y - R, R * 2, R * 2);
      }
    }

    updateCards(pos);

    const settled = Math.abs(target - smooth) < SETTLE;
    if (!settled || needsLivePaint(pos)) kick();
  };

  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    },
    { rootMargin: "10% 0px" },
  );
  io.observe(root);

  build();
  kick();

  return {
    setProgress: (value: number) => {
      target = Math.max(0, Math.min(1, value));
      kick();
    },
    rebuild: () => {
      const d = Math.min(window.devicePixelRatio || 1, 1.5);
      if (Math.round(canvas.clientWidth * d) === W) return;
      build();
      kick();
    },
    destroy: () => {
      alive = false;
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    },
  };
}
