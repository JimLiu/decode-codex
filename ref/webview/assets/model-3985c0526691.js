import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((t = { min: 3, max: 10, step: 1, defaultValue: 6 }),
      (n = { min: 1, max: 8, step: 1, defaultValue: 2 }),
      (r = { min: 1, max: 5, step: 1, defaultValue: 3 }),
      (i = (e, t, n) => Math.min(Math.max(e, t), n)),
      (a = (e, t, n, r) =>
        Number.isFinite(e) ? Math.round(i(e ?? t, n, r)) : t),
      (o = (e) => ({
        termCount: a(e.termCount, t.defaultValue, t.min, t.max),
        firstTerm: a(e.firstTerm, n.defaultValue, n.min, n.max),
        commonDifference: a(e.commonDifference, r.defaultValue, r.min, r.max),
      })),
      (s = (e) => {
        let t = o(e),
          n = Array.from(
            { length: t.termCount },
            (e, n) => t.firstTerm + n * t.commonDifference,
          ),
          r = [...n].reverse(),
          i = n[n.length - 1] ?? t.firstTerm,
          a = t.firstTerm + i,
          s = a / 2,
          c = t.termCount * a,
          l = c / 2;
        return {
          ...t,
          terms: n,
          reversedTerms: r,
          lastTerm: i,
          pairTotal: a,
          averageTerm: s,
          doubledSum: c,
          sum: l,
        };
      }));
  }))();
}
export { c as a, s as i, n, o, t as r, r as t };
//# sourceMappingURL=model-3985c0526691.js.map
