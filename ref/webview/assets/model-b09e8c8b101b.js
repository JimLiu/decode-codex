import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    ((t = { defaultValue: 0, min: 0, max: 1, step: 1 }),
      (n = { defaultValue: 100, min: 0, max: 1600, step: 5 }),
      (r = [1.5, 2]),
      (i = [170, 1055]),
      (a = 2770),
      (o = (r[1] - r[0]) / (i[1] - i[0])),
      (s = r[0] - i[0] * o),
      (c = 0.27 / 1e3),
      (l = 0.63 / 1e3),
      (u = (e, t, n) => Math.min(n, Math.max(t, e))),
      (d = (e, t, n, r) => (Number.isFinite(e) ? u(e ?? t, n, r) : t)),
      (f = (e) => ({
        warmingLimitIndex: Math.round(
          d(e.warmingLimitIndex, t.defaultValue, t.min, t.max),
        ),
        futureEmissions: d(e.futureEmissions, n.defaultValue, n.min, n.max),
      })),
      (p = (e) => {
        let t = f(e),
          n = r[t.warmingLimitIndex] ?? 1.5,
          c = i[t.warmingLimitIndex] ?? i[0],
          l = a + t.futureEmissions,
          u = a + c,
          d = c - t.futureEmissions,
          p = Math.abs(d) < 0.5 ? `at` : d > 0 ? `within` : `beyond`;
        return {
          ...t,
          warmingLimit: n,
          historicalEmissions: a,
          cumulativeEmissions: l,
          impliedWarming: s + t.futureEmissions * o,
          allowableCumulativeEmissions: u,
          initialRemainingBudget: c,
          remainingBudget: Math.max(0, d),
          overshoot: Math.max(0, -d),
          status: p,
        };
      }));
  }))();
}
export {
  l as a,
  o as c,
  c as i,
  p as l,
  n,
  r as o,
  a as r,
  t as s,
  s as t,
  m as u,
};
//# sourceMappingURL=model-b09e8c8b101b.js.map
