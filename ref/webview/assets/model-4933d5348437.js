import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    ((t = { money_supply_change: 0, money_demand_change: 0 }),
      (n = { min: -2, max: 2, step: 0.1 }),
      (r = { min: -1.5, max: 1.5, step: 0.1 }),
      (i = (e, t) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.min(t.max, Math.max(t.min, e))
          : 0),
      (a = (e) => ({
        money_supply_change: i(e.money_supply_change, n),
        money_demand_change: i(e.money_demand_change, r),
      })),
      (o = -0.62),
      (s = 5),
      (c = 7.1),
      (l = (e, t) => ({ x: e, y: t + o * e })),
      (u = (e) => {
        let { money_supply_change: t, money_demand_change: n } = a(e),
          r = s + t,
          i = c + n,
          o = l(s, c),
          u = l(r, i),
          d =
            r !== s && i !== c
              ? `both`
              : r === s
                ? i === c
                  ? `none`
                  : `demand`
                : `supply`,
          f = u.y > o.y ? `higher` : u.y < o.y ? `lower` : `unchanged`;
        return {
          baselineSupplyX: s,
          activeSupplyX: r,
          baselineDemandIntercept: c,
          activeDemandIntercept: i,
          baselineEquilibrium: o,
          activeEquilibrium: u,
          shiftedCurve: d,
          interestDirection: f,
        };
      }),
      (d = (e) => ({ from: { x: 1, y: e + o }, to: { x: 9, y: e + o * 9 } })));
  }))();
}
export { u as a, d as i, r as n, f as o, n as r, a as s, t };
//# sourceMappingURL=model-4933d5348437.js.map
