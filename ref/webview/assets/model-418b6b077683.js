import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((t = { demand_shift: 0 }),
      (n = { min: -28, max: 28, step: 1 }),
      (r = 16),
      (i = 0.68),
      (a = 0.68),
      (o = (e) => ({
        demand_shift:
          typeof e.demand_shift == `number` && Number.isFinite(e.demand_shift)
            ? Math.max(n.min, Math.min(n.max, e.demand_shift))
            : t.demand_shift,
      })),
      (s = (e) => {
        let t = 84 + o(e).demand_shift,
          n = (t - r) / 1.36,
          i = r + a * n;
        return {
          demandIntercept: t,
          equilibrium: { price: i, quantity: n },
          firmPrice: i,
        };
      }),
      (c = (e) => ({
        from: { x: 8, y: e - i * 8 },
        to: { x: 92, y: e - i * 92 },
      })),
      (l = () => ({ from: { x: 8, y: 21.44 }, to: { x: 92, y: 78.56 } })));
  }))();
}
export { l as a, c as i, n, u as o, s as r, o as s, t };
//# sourceMappingURL=model-418b6b077683.js.map
