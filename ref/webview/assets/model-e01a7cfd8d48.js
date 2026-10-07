import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `FRACTIONS_NUMBER_LINE`),
      (n = `fractions-number-line-v1`),
      (r = {
        numerator: { kind: `integer`, defaultValue: 7, min: 0, max: 36 },
        denominator: { kind: `integer`, defaultValue: 4, min: 2, max: 12 },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (a(),
      (o = i.parameters.numerator),
      (s = i.parameters.denominator),
      (c = (e, t, n) => Math.min(Math.max(e, t), n)),
      (l = (e, t, n, r) =>
        c(Math.round(Number.isFinite(e) ? (e ?? t) : t), n, r)),
      (u = (e) => ({
        denominator: l(e.denominator, s.defaultValue, s.min, s.max),
        numerator: l(e.numerator, o.defaultValue, o.min, o.max),
      })),
      (d = (e) => {
        let { denominator: t, numerator: n } = u(e),
          r = Math.floor(n / t),
          i = n % t,
          a = Math.max(1, Math.ceil(n / t)),
          s = o.max,
          c = a * t;
        return {
          classification:
            n === 0
              ? `zero`
              : n < t
                ? `proper`
                : n === t
                  ? `one`
                  : i === 0
                    ? `whole`
                    : `improper`,
          denominator: t,
          maxNumerator: s,
          numerator: n,
          positionRatio: n / c,
          remainder: i,
          value: n / t,
          visibleMaxNumerator: c,
          visibleUnits: a,
          whole: r,
        };
      }),
      (f = (e, t) => {
        let n = u({ denominator: e, numerator: 0 }).denominator,
          r = Math.max(1, Math.round(t));
        return Array.from({ length: n * r + 1 }, (e, t) => t);
      }),
      (p = (e) => {
        let t = Math.max(1, Math.round(e)),
          n = Math.max(1, Math.ceil(t / 6)),
          r = Array.from({ length: Math.floor(t / n) + 1 }, (e, t) => t * n);
        return (r.at(-1) !== t && r.push(t), r);
      }));
  }))();
}
export {
  p as a,
  a as c,
  f as i,
  i as l,
  o as n,
  m as o,
  d as r,
  u as s,
  s as t,
};
//# sourceMappingURL=model-e01a7cfd8d48.js.map
