import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BIG_O_GROWTH_COMPARISON`),
      (n = `big-o-growth-comparison-v1`),
      (r = { n: { kind: `integer`, defaultValue: 10, min: 1, max: 20 } }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (a(),
      (o = i.parameters.n),
      (s = { min: o.min, max: o.max, step: 1, defaultValue: o.defaultValue }),
      (c = [
        {
          key: `constant`,
          label: `O(1)`,
          expression: `1`,
          referenceFunction: () => 1,
        },
        {
          key: `logarithmic`,
          label: `O(log n)`,
          expression: `log₂ n`,
          referenceFunction: (e) => Math.log2(e),
        },
        {
          key: `linear`,
          label: `O(n)`,
          expression: `n`,
          referenceFunction: (e) => e,
        },
        {
          key: `linearithmic`,
          label: `O(n log n)`,
          expression: `n log₂ n`,
          referenceFunction: (e) => e * Math.log2(e),
        },
        {
          key: `quadratic`,
          label: `O(n²)`,
          expression: `n²`,
          referenceFunction: (e) => e * e,
        },
        {
          key: `exponential`,
          label: `O(2ⁿ)`,
          expression: `2ⁿ`,
          referenceFunction: (e) => 2 ** e,
        },
      ]),
      (l = (e, t, n) => Math.min(n, Math.max(t, e))),
      (u = (e) => {
        let t = Number.isFinite(e.n) ? e.n : s.defaultValue;
        return { n: l(Math.round(t), s.min, s.max) };
      }),
      (d = 2 ** s.max),
      (f = Math.log2(1 + d)),
      (p = (e) => (!Number.isFinite(e) || e <= 0 ? 0 : Math.log2(1 + e))),
      (m = (e) => p(e) / f),
      (h = (e, t) => e.referenceFunction(l(t, s.min, s.max))),
      (g = (e) => c.map((t) => ({ ...t, referenceValue: h(t, e) }))));
  }))();
}
export {
  _ as a,
  a as c,
  g as i,
  i as l,
  s as n,
  m as o,
  h as r,
  u as s,
  c as t,
};
//# sourceMappingURL=model-d45c8c7b3dc6.js.map
