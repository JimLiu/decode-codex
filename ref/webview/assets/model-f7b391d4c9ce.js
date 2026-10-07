import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SKEWNESS_DIRECTION`),
      (n = `skewness-direction-v1`),
      (r = {
        direction: {
          kind: `enum`,
          defaultValue: `right`,
          allowedValues: [`left`, `right`],
        },
        skewStrength: { kind: `number`, defaultValue: 0.6, min: 0, max: 1 },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (a(),
      (o = `left`),
      (s = `right`),
      (c = i.parameters.skewStrength),
      (l = i.parameters.direction),
      (u = (e) => e === `left` || e === `right`),
      (d = u(l.defaultValue) ? l.defaultValue : s),
      (f = {
        min: c.min,
        max: c.max,
        step: 0.01,
        defaultValue: c.defaultValue,
      }),
      (p = { min: -7.5, max: 7.5 }),
      (m = 160),
      (h = Math.sqrt(2)),
      (g = Math.sqrt(2 / Math.PI)),
      (_ = (e, t, n) => Math.min(Math.max(e, t), n)),
      (v = (e) => {
        let t = e.skewStrength;
        return {
          direction:
            e.direction === `left` || e.direction === `right` ? e.direction : d,
          skewStrength:
            typeof t == `number` && Number.isFinite(t)
              ? _(t, f.min, f.max)
              : f.defaultValue,
        };
      }),
      (y = (e) => {
        let t = e < 0 ? -1 : 1,
          n = Math.abs(e),
          r = 1 / (1 + 0.3275911 * n);
        return (
          t *
          (1 -
            ((((1.061405429 * r - 1.453152027) * r + 1.421413741) * r -
              0.284496736) *
              r +
              0.254829592) *
              r *
              Math.exp(-n * n))
        );
      }),
      (b = (e) => 0.5 * (1 + y(e / h))),
      (x = (e, t, n) => {
        let r = e < 0 ? t : n;
        return (g / (t + n)) * Math.exp(-(e * e) / (2 * r * r));
      }),
      (S = (e, t, n) => {
        let r = t + n;
        return e <= 0
          ? (2 * t * b(e / t)) / r
          : t / r + (2 * n * (b(e / n) - 0.5)) / r;
      }),
      (C = (e, t) => {
        let n = p.min,
          r = p.max;
        for (let i = 0; i < 64; i += 1) {
          let i = (n + r) / 2;
          S(i, e, t) < 0.5 ? (n = i) : (r = i);
        }
        return (n + r) / 2;
      }),
      (w = (e, t) => {
        let n = 1 - 0.25 * t,
          r = 1 + 1.6 * t;
        return e === `right`
          ? { sigmaLeft: n, sigmaRight: r }
          : { sigmaLeft: r, sigmaRight: n };
      }),
      (T = (e, t) =>
        Array.from({ length: 161 }, (n, r) => {
          let i = p.min + (r / m) * (p.max - p.min);
          return { x: i, density: x(i, e, t) };
        })),
      (E = (e) => {
        let { direction: t, skewStrength: n } = v(e),
          { sigmaLeft: r, sigmaRight: i } = w(t, n);
        return {
          direction: t,
          skewStrength: n,
          isSymmetric: n === 0,
          sigmaLeft: r,
          sigmaRight: i,
          mean: g * (i - r),
          median: C(r, i),
          mode: 0,
          points: T(r, i),
        };
      }));
  }))();
}
export {
  f as a,
  v as c,
  i as d,
  s as i,
  x as l,
  p as n,
  E as o,
  o as r,
  D as s,
  d as t,
  a as u,
};
//# sourceMappingURL=model-f7b391d4c9ce.js.map
