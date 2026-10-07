import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e = `--color-surface`) {
  let t = getComputedStyle(document.documentElement),
    a = document.documentElement.dataset.theme === `dark` ? `dark` : `light`,
    o = document.createElement(`div`);
  ((o.style.display = `none`),
    o.setAttribute(`aria-hidden`, `true`),
    document.body.appendChild(o));
  let s = (e, r, i) => n(t, o, e, r, i),
    c = (e, t) => s(e, `color`, t),
    l = (e, t) => s(e, `backgroundColor`, t);
  try {
    let n = l(e, _),
      o = c(`--color-text`, `light-dark(rgb(26 28 31), rgb(255 255 255))`),
      u = c(
        `--app-color-text-accent`,
        `light-dark(rgb(51 156 255), rgb(131 195 255))`,
      ),
      p = r(i(u) ?? f[a], a),
      h = m[a],
      g = s(`--text-base`, `fontSize`, `14px`),
      v = s(`--radius-lg`, `borderRadius`, `10px`);
    return {
      "--accent": l(
        `--app-color-background-accent`,
        `light-dark(rgb(229 242 255), rgb(13 39 63))`,
      ),
      "--accent-foreground": u,
      "--background": n,
      "--border": c(
        `--color-border`,
        `light-dark(rgb(26 28 31 / 8%), rgb(255 255 255 / 8.2%))`,
      ),
      "--border-strong": c(
        `--color-border-strong`,
        `light-dark(rgb(26 28 31 / 12%), rgb(255 255 255 / 12%))`,
      ),
      "--card": `color-mix(in oklab, ${o} 5%, transparent)`,
      "--card-foreground": o,
      "--corner-shape":
        t.getPropertyValue(`--codex-corner-shape`).trim() || `round`,
      "--cursor-interaction":
        getComputedStyle(document.body)
          .getPropertyValue(`--cursor-interaction`)
          .trim() || `default`,
      "--destructive": c(
        `--color-text-warning`,
        `light-dark(rgb(226 85 7), rgb(255 133 73))`,
      ),
      "--font-mono": s(
        `--font-mono`,
        `fontFamily`,
        `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`,
      ),
      "--font-sans": s(
        `--font-sans`,
        `fontFamily`,
        `-apple-system, system-ui, "Segoe UI", sans-serif`,
      ),
      "--font-size-base": s(`--codex-chat-font-size`, `fontSize`, g),
      "--foreground": o,
      "--input": c(
        `--color-border-primary-outline`,
        `light-dark(rgb(26 28 31 / 11.8%), color-mix(in oklab, rgb(0 0 0) 10%, transparent))`,
      ),
      "--muted": `color-mix(in srgb, ${o} 10%, transparent)`,
      "--muted-foreground": c(
        `--color-codex-description`,
        `light-dark(rgb(26 28 31 / 49.4%), rgb(255 255 255 / 49.8%))`,
      ),
      "--popover": l(
        `--color-surface-elevated-secondary`,
        `light-dark(rgb(255 255 255), rgb(45 45 45))`,
      ),
      "--popover-foreground": c(`--color-text`, o),
      "--primary": u,
      "--primary-foreground": c(
        `--color-text-inverse`,
        `light-dark(rgb(255 255 255), rgb(13 13 13))`,
      ),
      "--radius": v,
      "--radius-2xl": s(`--radius-2xl`, `borderRadius`, `16px`),
      "--radius-lg": v,
      "--radius-md": s(`--radius-md`, `borderRadius`, `8px`),
      "--radius-sm": s(`--radius-sm`, `borderRadius`, `6px`),
      "--ring": c(
        `--color-ring`,
        `light-dark(rgb(51 156 255), rgb(131 195 255 / 76%))`,
      ),
      "--secondary": l(
        `--color-surface-elevated`,
        `light-dark(rgb(255 255 255 / 96%), rgb(54 54 54 / 96%))`,
      ),
      "--secondary-foreground": o,
      "--blue": c(
        `--color-chart-blue`,
        `light-dark(rgb(51 156 255), rgb(51 156 255))`,
      ),
      "--orange": c(
        `--color-chart-orange`,
        `light-dark(rgb(226 85 7), rgb(251 106 34))`,
      ),
      "--green": c(
        `--color-chart-green`,
        `light-dark(rgb(0 162 64), rgb(64 201 119))`,
      ),
      "--red": c(
        `--color-chart-red`,
        `light-dark(rgb(224 46 42), rgb(255 103 100))`,
      ),
      "--purple": c(
        `--color-chart-purple`,
        `light-dark(rgb(146 79 247), rgb(173 123 249))`,
      ),
      "--yellow": c(
        `--color-chart-yellow`,
        `light-dark(rgb(255 195 0), rgb(255 210 64))`,
      ),
      ...d,
      "--viz-series-1": u,
      "--viz-series-2": p[0] ?? h[0],
      "--viz-series-3": p[1] ?? h[1],
      "--viz-series-4": p[2] ?? h[2],
      "--viz-series-5": p[3] ?? h[3],
      "--viz-series-6": p[4] ?? h[4],
    };
  } finally {
    o.remove();
  }
}
function n(e, t, n, r, i) {
  let a = e.getPropertyValue(n).trim();
  if (a.length === 0) return i;
  t.style[r] = `var(${n})`;
  let o = getComputedStyle(t)[r].trim();
  return o.length > 0 && o !== `var(${n})` && !o.includes(`var(`)
    ? o
    : a.includes(`var(`)
      ? i
      : a;
}
function r(e, t) {
  let n = a(e),
    r = 0.96 + u((n.chroma - 0.06) / 0.16, 0, 1) * 0.12,
    i = g[t].map(a).map((e) => ({ ...e, chroma: e.chroma * r }));
  return c(
    [
      ...i.filter((e) => l(e.hue, n.hue) >= 30),
      ...i.filter((e) => l(e.hue, n.hue) < 30),
    ],
    n.hue,
  ).map(s);
}
function i(e) {
  let t = e.trim().match(/^#([\da-f]{6})(?:[\da-f]{2})?$/i)?.[1];
  if (t != null) return `#${t.toLowerCase()}`;
  let n = e.trim().match(/^rgba?\((.*)\)$/i)?.[1],
    r = e.trim().match(/^color\(\s*srgb\s+(.*)\)$/i)?.[1],
    i = (n ?? r)
      ?.split(`/`)[0]
      ?.trim()
      .split(/[,\s]+/)
      .filter(Boolean)
      .slice(0, 3)
      .map(Number);
  if (i?.length !== 3 || i.some(Number.isNaN)) return null;
  let a = r == null ? 1 : 255;
  return `#${i
    .map((e) =>
      Math.round(u(e * a, 0, 255))
        .toString(16)
        .padStart(2, `0`),
    )
    .join(``)}`;
}
function a(e) {
  let t = (e) => (e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4),
    n = t(Number.parseInt(e.slice(1, 3), 16) / 255),
    r = t(Number.parseInt(e.slice(3, 5), 16) / 255),
    i = t(Number.parseInt(e.slice(5, 7), 16) / 255),
    a = 0.4122214708 * n + 0.5363325363 * r + 0.0514459929 * i,
    o = 0.2119034982 * n + 0.6806995451 * r + 0.1073969566 * i,
    s = 0.0883024619 * n + 0.2817188376 * r + 0.6299787005 * i,
    c = Math.cbrt(a),
    l = Math.cbrt(o),
    u = Math.cbrt(s),
    d = 0.2104542553 * c + 0.793617785 * l - 0.0040720468 * u,
    f = 1.9779984951 * c - 2.428592205 * l + 0.4505937099 * u,
    p = 0.0259040371 * c + 0.7827717662 * l - 0.808675766 * u;
  return {
    chroma: Math.hypot(f, p),
    hue: ((Math.atan2(p, f) * 180) / Math.PI + 360) % 360,
    lightness: d,
  };
}
function o({ chroma: e, hue: t, lightness: n }) {
  let r = (t * Math.PI) / 180,
    i = e * Math.cos(r),
    a = e * Math.sin(r),
    o = n + 0.3963377774 * i + 0.2158037573 * a,
    s = n - 0.1055613458 * i - 0.0638541728 * a,
    c = n - 0.0894841775 * i - 1.291485548 * a,
    l = o ** 3,
    u = s ** 3,
    d = c ** 3,
    f = (e) => (e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055);
  return [
    f(4.0767416621 * l - 3.3077115913 * u + 0.2309699292 * d),
    f(-1.2684380046 * l + 2.6097574011 * u - 0.3413193965 * d),
    f(-0.0041960863 * l - 0.7034186147 * u + 1.707614701 * d),
  ];
}
function s(e) {
  let t = { ...e };
  for (; !o(t).every((e) => e >= -1e-4 && e <= 1.0001) && t.chroma > 0.005; )
    t.chroma *= 0.96;
  return `#${o(t)
    .map((e) =>
      Math.round(u(e, 0, 1) * 255)
        .toString(16)
        .padStart(2, `0`),
    )
    .join(``)}`;
}
function c(e, t) {
  let n = [];
  for (; n.length < 5 && e.length > 0; ) {
    let r = 0,
      i = -1;
    e.forEach((e, a) => {
      let o = Math.min(l(e.hue, t), ...n.map((t) => l(e.hue, t.hue)));
      o > i && ((i = o), (r = a));
    });
    let [a] = e.splice(r, 1);
    a != null && n.push(a);
  }
  return n;
}
function l(e, t) {
  return Math.min(Math.abs(e - t), 360 - Math.abs(e - t));
}
function u(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
var d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    ((d = { "--visualize-paint-gutter": `5px` }),
      (f = { dark: `#83c3ff`, light: `#339cff` }),
      (p = `var(--vscode-charts-blue, light-dark(${f.light}, ${f.dark}))`),
      (m = {
        dark: [`#f59a56`, `#74d58b`, `#f08fc0`, `#aa91ef`, `#5acbc2`],
        light: [`#f3883b`, `#5dc977`, `#eb77b1`, `#9b79ec`, `#3ab9b1`],
      }),
      (h = [
        `var(--color-text-info)`,
        ...m.light.map((e, t) => `light-dark(${e}, ${m.dark[t]})`),
      ]),
      (g = {
        dark: [
          `#f08fc0`,
          `#6aa3ff`,
          `#74d58b`,
          `#f59a55`,
          `#f5d45f`,
          `#59cbc2`,
          `#aa91ef`,
          `#63c7e5`,
        ],
        light: [
          `#e879b0`,
          `#4f8df7`,
          `#62c87a`,
          `#f08a42`,
          `#f2c94c`,
          `#43b8b0`,
          `#9a7be8`,
          `#4fbad9`,
        ],
      }),
      (_ = `light-dark(rgb(255 255 255), rgb(24 24 24))`));
  }))();
}
export { v as a, t as i, p as n, h as r, _ as t };
//# sourceMappingURL=visualization-theme-5e6eb0bf8790.js.map
