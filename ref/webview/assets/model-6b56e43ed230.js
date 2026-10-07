import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((t = { min: 2, max: 7, step: 0.5 }),
      (n = { min: 20, max: 160, step: 1 }),
      (r = { sideA: 5, sideB: 6, angleDeg: 120 }),
      (i = (e, t, n) => Math.min(n, Math.max(t, e))),
      (a = (e, t) => Number((Math.round(e / t) * t).toFixed(6))),
      (o = (e, t, n) =>
        i(
          a(typeof e == `number` && Number.isFinite(e) ? e : n, t.step),
          t.min,
          t.max,
        )),
      (s = (e) => ({
        sideA: o(e.sideA, t, r.sideA),
        sideB: o(e.sideB, t, r.sideB),
        angleDeg: o(e.angleDeg, n, r.angleDeg),
      })),
      (c = (e) => (e * Math.PI) / 180),
      (l = (e) => (e * 180) / Math.PI),
      (u = (e) => {
        let t = s(e),
          n = c(t.angleDeg),
          r = { x: t.sideA, y: 0 },
          i = { x: t.sideB * Math.cos(n), y: t.sideB * Math.sin(n) },
          a = t.sideA ** 2 + t.sideB ** 2 - 2 * t.sideA * t.sideB * Math.cos(n),
          o = Math.sqrt(Math.max(0, a));
        return {
          ...t,
          angleRad: n,
          origin: { x: 0, y: 0 },
          endpointA: r,
          endpointB: i,
          sideC: o,
          sideCSquared: a,
        };
      }));
  }))();
}
export { l as a, d as i, r as n, s as o, t as r, u as s, n as t };
//# sourceMappingURL=model-6b56e43ed230.js.map
