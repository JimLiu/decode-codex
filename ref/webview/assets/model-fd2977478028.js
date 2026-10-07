import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `SUBTRACTING_NEGATIVE_INTEGERS`),
      (n = `subtracting-negative-integers-v1`),
      (r = `a - n = a + |n|, \\quad n < 0`),
      (i = {
        positiveInteger: { kind: `integer`, defaultValue: 7, min: 1, max: 12 },
        negativeInteger: {
          kind: `integer`,
          defaultValue: -4,
          min: -12,
          max: -1,
        },
      }),
      (a = {
        type: t,
        version: 1,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (o(),
      (s = { ...a.parameters.positiveInteger, step: 1 }),
      (c = { ...a.parameters.negativeInteger, step: 1 }),
      (l = s.min - 1),
      (u = s.max - c.min + 1),
      (d = (e, t, n, r) =>
        Math.min(n, Math.max(t, Math.round(Number.isFinite(e) ? e : r)))),
      (f = (e) => ({
        positiveInteger: d(e.positiveInteger, s.min, s.max, s.defaultValue),
        negativeInteger: d(e.negativeInteger, c.min, c.max, c.defaultValue),
      })),
      (p = (e) => {
        let t = f(e),
          n = t.positiveInteger - t.negativeInteger,
          r = Math.abs(t.negativeInteger),
          i = Array.from({ length: r + 1 }, (e, n) => t.positiveInteger + n);
        return {
          ...t,
          result: n,
          stepCount: r,
          positions: i,
          domainMin: l,
          domainMax: u,
        };
      }));
  }))();
}
export { p as a, f as i, s as n, o, m as r, a as s, c as t };
//# sourceMappingURL=model-fd2977478028.js.map
