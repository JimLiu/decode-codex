import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { i as t, n } from "./adaptive-slider-field-38d0711e14bf.js";
var r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((r = `GEOMETRIC_SERIES`),
      (i = `geometric-series-v1`),
      (a = `\\sum_{k=0}^{\\infty} ar^k = \\frac{a}{1-r},\\quad |r|<1`),
      (o = { r: { kind: `number`, defaultValue: 0.5, min: -10, max: 10 } }),
      (s = {
        type: r,
        version: 1,
        thumbnailAssetKey: i,
        canonicalFormula: a,
        parameters: o,
      }));
  }))();
}
var l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (n(),
      c(),
      (l = { defaultValue: 1, min: -1e3, max: 1e3 }),
      (u = s.parameters.r),
      (d = 1e-10),
      (f = (e, t) => Math.abs(e - t) <= d),
      (p = (e) => ({ a: t(e.a, l), r: t(e.r, u) })),
      (m = ({ a: e, r: t }) =>
        f(e, 0)
          ? `zero`
          : Math.abs(t) < 1
            ? `convergent`
            : f(t, 1)
              ? `linear-divergence`
              : f(t, -1)
                ? `two-cycle`
                : t < -1
                  ? `alternating-divergence`
                  : `unbounded`),
      (h = (e, t = 12) => {
        let n = p(e),
          r = Math.max(1, Math.round(t)),
          i = [],
          a = [0],
          o = n.a,
          s = 0;
        for (let e = 0; e < r; e += 1)
          (i.push(o), (s += o), a.push(s), (o *= n.r));
        let c = m(n);
        return {
          values: n,
          terms: i,
          partialSums: a,
          status: c,
          limit: c === `zero` ? 0 : c === `convergent` ? n.a / (1 - n.r) : null,
        };
      }));
  }))();
}
export { s as a, c as i, h as n, g as r, l as t };
//# sourceMappingURL=model-77d9e549209a.js.map
