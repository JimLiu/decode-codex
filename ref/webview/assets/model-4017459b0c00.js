import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SUPPLY_AND_DEMAND`),
      (n = `supply-and-demand-v1`),
      (r = {
        demand_shift: {
          kind: `number`,
          defaultValue: 10,
          min: -20,
          max: 20,
          multipleOf: 1,
        },
        supply_shift: {
          kind: `number`,
          defaultValue: 0,
          min: -20,
          max: 20,
          multipleOf: 1,
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (a(),
      (o = i.parameters.demand_shift),
      (s = i.parameters.supply_shift),
      (c = { min: o.min, max: o.max, step: o.multipleOf }),
      (l = { demand_shift: o.defaultValue, supply_shift: s.defaultValue }),
      (u = (e, t, n) => Math.min(n, Math.max(t, e))),
      (d = (e, t) =>
        typeof e == `number` && Number.isFinite(e) ? u(e, c.min, c.max) : t),
      (f = (e) => ({
        demand_shift: d(e.demand_shift, l.demand_shift),
        supply_shift: d(e.supply_shift, l.supply_shift),
      })),
      (p = (e) => (e < 0 ? `decrease` : e > 0 ? `increase` : `unchanged`)),
      (m = (e) => {
        let t = e.demand_shift,
          n = e.supply_shift;
        return { quantity: 50 + (5 / 6) * (t + n), price: 50 + (t - n) / 2 };
      }),
      (h = { quantity: 50, price: 50 }),
      (g = (e) => ({
        from: { x: 12, y: 80 - 0.6 * 12 + e },
        to: { x: 88, y: 80 - 52.8 + e },
      })),
      (_ = (e) => ({
        from: { x: 12, y: 27.2 - e },
        to: { x: 88, y: 72.8 - e },
      })));
  }))();
}
export {
  m as a,
  v as c,
  i as d,
  g as i,
  f as l,
  l as n,
  p as o,
  c as r,
  _ as s,
  h as t,
  a as u,
};
//# sourceMappingURL=model-4017459b0c00.js.map
