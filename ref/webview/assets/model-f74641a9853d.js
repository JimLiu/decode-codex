import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    ((t = { label: `A\\to X`, min: 0, max: 100, step: 5, defaultValue: 100 }),
      (n = { label: `B\\to X`, min: 0, max: 100, step: 5, defaultValue: 0 }),
      (r = { x: 12, y: 6 }),
      (i = { x: 6, y: 12 }),
      (a = 0.001),
      (o = 50),
      (s = (e, t, n) => Math.min(Math.max(e, t), n)),
      (c = (e, t) => (Number.isFinite(e) ? s(e ?? t, 0, 100) : t)),
      (l = (e, t) => {
        let n = t / 100;
        return { x: e.x * n, y: e.y * (1 - n) };
      }),
      (u = (e, t) => ({ x: e.x + t.x, y: e.y + t.y })),
      (d = (e) => ({
        producerAXShare: c(e.producerAXShare, t.defaultValue),
        producerBXShare: c(e.producerBXShare, n.defaultValue),
      })),
      (f = (e) => {
        let t = d(e),
          n = l(r, t.producerAXShare),
          s = l(i, t.producerBXShare),
          c = u(n, s),
          f = u(l(r, o), l(i, o));
        return {
          ...t,
          producerA: n,
          producerB: s,
          total: c,
          mixedBaseline: f,
          xGainOverMixed: c.x - f.x,
          yGainOverMixed: c.y - f.y,
          isComparativeAdvantageSpecialization:
            Math.abs(t.producerAXShare - 100) <= a &&
            Math.abs(t.producerBXShare) <= a,
        };
      }));
  }))();
}
export { f as a, n as i, t as n, p as o, i as r, d as s, r as t };
//# sourceMappingURL=model-f74641a9853d.js.map
