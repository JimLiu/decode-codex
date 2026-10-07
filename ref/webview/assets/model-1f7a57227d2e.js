import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `EXPONENTIAL_DISTRIBUTION`),
      (n = `exponential-distribution-v2`),
      (r = `f(t)=\\lambda e^{-\\lambda t},\\quad t\\ge 0`),
      (i = {
        rate: { kind: `number`, defaultValue: 0.5, min: 0.25, max: 1 },
        waiting_time: { kind: `number`, defaultValue: 5, min: 0, max: 12 },
      }),
      (a = {
        type: t,
        version: 3,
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
      (s = a.parameters.rate),
      (c = a.parameters.waiting_time),
      (l = 0.01),
      (u = 0.1),
      (d = c.max + 2 / s.min),
      (f = (e, t, n) => Math.min(Math.max(e, t), n)),
      (p = (e, t) =>
        Number.isFinite(e)
          ? f(e ?? t.defaultValue, t.min, t.max)
          : t.defaultValue),
      (m = (e) => ({ rate: p(e.rate, s), waiting_time: p(e.waiting_time, c) })),
      (h = (e, t) => e * Math.exp(-e * t)),
      (g = (e) => {
        let t = m(e);
        return {
          ...t,
          densityAtThreshold: h(t.rate, t.waiting_time),
          meanWaitingTime: 1 / t.rate,
          survivalProbability: Math.exp(-t.rate * t.waiting_time),
        };
      }));
  }))();
}
export {
  u as a,
  m as c,
  c as i,
  o as l,
  l as n,
  g as o,
  d as r,
  _ as s,
  s as t,
  a as u,
};
//# sourceMappingURL=model-1f7a57227d2e.js.map
