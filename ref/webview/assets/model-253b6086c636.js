import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `POISSON_DISTRIBUTION`),
      (n = `poisson-distribution-v1`),
      (r = `P(X=k)=\\frac{e^{-\\lambda}\\lambda^k}{k!}`),
      (i = {
        lambda: { kind: `number`, defaultValue: 5, min: 0.5, max: 20 },
        count: { kind: `integer`, defaultValue: 5, min: 0, max: 40 },
      }),
      (a = {
        type: t,
        version: 2,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (o(),
      (s = a.parameters.lambda),
      (c = a.parameters.count),
      (l = { min: s.min, max: s.max, step: 0.1, defaultValue: s.defaultValue }),
      (u = { min: c.min, max: c.max, step: 1, defaultValue: c.defaultValue }),
      (d = { min: 0, max: 2, step: 1, defaultValue: 0 }),
      (f = (e, t, n) => Math.min(Math.max(e, t), n)),
      (p = (e, t) => (Number.isFinite(e) ? (e ?? t) : t)),
      (m = (e) => ({
        lambda: f(p(e.lambda, l.defaultValue), l.min, l.max),
        count: Math.round(f(p(e.count, u.defaultValue), u.min, u.max)),
        question: Math.round(f(p(e.question, d.defaultValue), d.min, d.max)),
      })),
      (h = (e) =>
        e > 0 && e < 1e-8
          ? { relation: `<`, value: 1e-8, maximumFractionDigits: 6 }
          : e < 1 && e > 0.9999
            ? { relation: `>`, value: 0.9999, maximumFractionDigits: 2 }
            : {
                relation: `=`,
                value: e,
                maximumFractionDigits: e * 100 < 0.01 ? 4 : e * 100 < 1 ? 2 : 1,
              }),
      (g = (e) => {
        let t = m(e),
          n = [Math.exp(-t.lambda)];
        for (let e = 1; e <= u.max; e += 1) {
          let r = n[e - 1] ?? 0;
          n.push((r * t.lambda) / e);
        }
        let r = n.reduce((e, t) => e + t, 0),
          i = Math.max(0, 1 - r),
          a = n[t.count] ?? 0,
          o = n.slice(0, t.count + 1).reduce((e, t) => e + t, 0),
          s = Math.min(
            1,
            n.slice(t.count).reduce((e, t) => e + t, i),
          ),
          c = t.question === 0 ? a : t.question === 1 ? o : s,
          l = Math.floor(t.lambda),
          d = Number.isInteger(t.lambda) ? [l - 1, l] : [l];
        return {
          ...t,
          exactProbability: a,
          atMostProbability: o,
          atLeastProbability: s,
          tailProbability: i,
          selectedProbability: c,
          modeCounts: d,
          outcomes: n.map((e, n) => ({
            count: n,
            probability: e,
            probabilityPercent: e * 100,
            included:
              t.question === 0
                ? n === t.count
                : t.question === 1
                  ? n <= t.count
                  : n >= t.count,
            isMode: d.includes(n),
          })),
        };
      }));
  }))();
}
export {
  h as a,
  o as c,
  g as i,
  a as l,
  l as n,
  _ as o,
  d as r,
  m as s,
  u as t,
};
//# sourceMappingURL=model-253b6086c636.js.map
