import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `ARITHMETIC_SEQUENCE`),
      (n = `arithmetic-sequence-v1`),
      (r = `a_n = a_1 + (n - 1)d`),
      (i = {
        firstTerm: { kind: `integer`, defaultValue: 2, min: -6, max: 6 },
        commonDifference: { kind: `integer`, defaultValue: 3, min: -4, max: 4 },
        termNumber: { kind: `integer`, defaultValue: 5, min: 1, max: 6 },
      }),
      (a = {
        type: t,
        version: 4,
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
      (s = {
        min: a.parameters.firstTerm.min,
        max: a.parameters.firstTerm.max,
        step: 1,
        defaultValue: a.parameters.firstTerm.defaultValue,
      }),
      (c = {
        min: a.parameters.commonDifference.min,
        max: a.parameters.commonDifference.max,
        step: 1,
        defaultValue: a.parameters.commonDifference.defaultValue,
      }),
      (l = {
        min: a.parameters.termNumber.min,
        max: a.parameters.termNumber.max,
        step: 1,
        defaultValue: a.parameters.termNumber.defaultValue,
      }),
      (u = (e, t, n) => Math.min(Math.max(e, t), n)),
      (d = (e, t, n, r) =>
        Number.isFinite(e) ? u(Math.round(e ?? t), n, r) : t),
      (f = (e) => ({
        firstTerm: d(e.firstTerm, s.defaultValue, s.min, s.max),
        commonDifference: d(e.commonDifference, c.defaultValue, c.min, c.max),
        termNumber: d(e.termNumber, l.defaultValue, l.min, l.max),
      })),
      (p = (e) => {
        let t = f(e),
          n = t.termNumber - 1,
          r = t.firstTerm + n * t.commonDifference,
          i = Array.from(
            { length: t.termNumber },
            (e, n) => t.firstTerm + n * t.commonDifference,
          );
        return { ...t, hopCount: n, nthTerm: r, terms: i };
      }));
  }))();
}
export { m as a, a as c, p as i, s as n, f as o, l as r, o as s, c as t };
//# sourceMappingURL=model-d8a81301bcce.js.map
