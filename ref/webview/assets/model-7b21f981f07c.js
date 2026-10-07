import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SIDE_BY_SIDE_BOX_PLOTS`),
      (n = `side-by-side-box-plots-v1`),
      (r = {
        initial_comparison: {
          kind: `enum`,
          defaultValue: `same-median-different-iqr`,
          allowedValues: [
            `same-median-different-iqr`,
            `different-median-same-iqr`,
            `different-median-different-iqr`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (a(),
      (o = { min: 35, max: 65, step: 1 }),
      (s = { min: 10, max: 30, step: 1 }),
      (c = 30),
      (l = { minimum: 15, q1: 38, median: 50, q3: 58, maximum: 85 }),
      (u = (e, t, n, r) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.min(r, Math.max(n, e))
          : t),
      (d = (e) => {
        switch (e) {
          case `same-median-different-iqr`:
          case `different-median-same-iqr`:
          case `different-median-different-iqr`:
            return e;
          default:
            return i.parameters.initial_comparison.defaultValue;
        }
      }),
      (f = (e) => {
        switch (e) {
          case `same-median-different-iqr`:
            return { comparisonMedian: 50, comparisonIqr: 30 };
          case `different-median-same-iqr`:
            return { comparisonMedian: 62, comparisonIqr: 20 };
          case `different-median-different-iqr`:
            return { comparisonMedian: 62, comparisonIqr: 30 };
        }
      }),
      (p = (e) => {
        let t = d(e.initial_comparison),
          n = f(t);
        return {
          initial_comparison: t,
          comparisonMedian: u(
            e.comparisonMedian,
            n.comparisonMedian,
            o.min,
            o.max,
          ),
          comparisonIqr: u(e.comparisonIqr, n.comparisonIqr, s.min, s.max),
        };
      }),
      (m = (e) => {
        let { comparisonMedian: t, comparisonIqr: n } = p(e);
        return {
          minimum: t - c,
          q1: t - n / 2,
          median: t,
          q3: t + n / 2,
          maximum: t + c,
        };
      }),
      (h = (e) => e.q3 - e.q1),
      (g = (e) => e.maximum - e.minimum));
  }))();
}
export {
  f as a,
  _ as c,
  a as d,
  i as f,
  m as i,
  d as l,
  o as n,
  h as o,
  l as r,
  g as s,
  s as t,
  p as u,
};
//# sourceMappingURL=model-7b21f981f07c.js.map
