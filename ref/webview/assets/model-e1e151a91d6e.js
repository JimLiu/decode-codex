import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = { defaultValue: 0, min: -2.8, max: 2.8, step: 0.1 }),
      (n = (e) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.min(t.max, Math.max(t.min, e))
          : t.defaultValue),
      (r = (e) => ({
        demand_shift: n(e.demand_shift),
        supply_shift: n(e.supply_shift),
      })),
      (i = (e) => {
        let { demand_shift: t, supply_shift: n } = r(e),
          i = { x: 5 + (t + n) / 2, y: 5 + (t - n) / 2 };
        return {
          demandShift: t,
          supplyShift: n,
          changedCurve:
            t !== 0 && n !== 0
              ? `both`
              : t === 0
                ? n === 0
                  ? `none`
                  : `supply`
                : `demand`,
          equilibrium: i,
          direction:
            i.y > 5 ? `appreciates` : i.y < 5 ? `depreciates` : `unchanged`,
        };
      }));
  }))();
}
export { r as i, i as n, a as r, t };
//# sourceMappingURL=model-e1e151a91d6e.js.map
