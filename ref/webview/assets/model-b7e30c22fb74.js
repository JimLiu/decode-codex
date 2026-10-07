import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `FACTOR_PAIRS_ARRAYS`),
      (n = `factor-pairs-arrays-v1`),
      (r = {
        wholeNumber: { kind: `integer`, defaultValue: 24, min: 1, max: 36 },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (a(),
      (o = i.parameters),
      (s = 4),
      (c = {
        min: o.wholeNumber.min,
        max: o.wholeNumber.max,
        step: 1,
        defaultValue: o.wholeNumber.defaultValue,
      }),
      (l = { min: 1, max: o.wholeNumber.max, step: 1, defaultValue: s }),
      (u = { wholeNumber: o.wholeNumber.defaultValue, divisor: s }),
      (d = (e, t, n) => Math.min(n, Math.max(t, e))),
      (f = (e, t) => (Number.isFinite(e) ? Math.round(e) : t)),
      (p = (e) => {
        let t = [];
        for (let n = 1; n <= Math.sqrt(e); n += 1)
          e % n === 0 && t.push({ divisor: n, quotient: e / n });
        return t;
      }),
      (m = (e, t) =>
        t.reduce((t, n) =>
          Math.abs(n.divisor - e) < Math.abs(t.divisor - e) ? n : t,
        ).divisor),
      (h = (e) => {
        let t = d(f(e.wholeNumber, u.wholeNumber), c.min, c.max),
          n = p(t),
          r = f(e.divisor, u.divisor);
        return { wholeNumber: t, divisor: m(r, n) };
      }),
      (g = (e) => {
        let t = h(e),
          n = p(t.wholeNumber),
          r = t.wholeNumber / t.divisor;
        return {
          ...t,
          quotient: r,
          rows: t.divisor,
          columns: r,
          factorPairs: n,
          isPrime: t.wholeNumber > 1 && n.length === 1 && n[0].divisor === 1,
          isPerfectSquare: t.divisor === r,
        };
      }));
  }))();
}
export { _ as a, i as c, g as i, l as n, h as o, c as r, a as s, u as t };
//# sourceMappingURL=model-b7e30c22fb74.js.map
