import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `REORDER_POINT_AND_SAFETY_STOCK`),
      (n = `reorder-point-and-safety-stock-v1`),
      (r = {
        initialInventory: {
          kind: `number`,
          defaultValue: 240,
          min: 220,
          max: 300,
        },
        demandRateUnitsPerDay: {
          kind: `number`,
          defaultValue: 20,
          min: 20,
          max: 40,
        },
        leadTimeDays: { kind: `number`, defaultValue: 4, min: 2, max: 4 },
        safetyStock: { kind: `number`, defaultValue: 40, min: 20, max: 60 },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (a(),
      (o = {
        min: i.parameters.initialInventory.min,
        max: i.parameters.initialInventory.max,
        step: 10,
        defaultValue: i.parameters.initialInventory.defaultValue,
      }),
      (s = {
        min: i.parameters.demandRateUnitsPerDay.min,
        max: i.parameters.demandRateUnitsPerDay.max,
        step: 1,
        defaultValue: i.parameters.demandRateUnitsPerDay.defaultValue,
      }),
      (c = {
        min: i.parameters.leadTimeDays.min,
        max: i.parameters.leadTimeDays.max,
        step: 0.5,
        defaultValue: i.parameters.leadTimeDays.defaultValue,
      }),
      (l = {
        min: i.parameters.safetyStock.min,
        max: i.parameters.safetyStock.max,
        step: 5,
        defaultValue: i.parameters.safetyStock.defaultValue,
      }),
      (u = (e, t, n) => Math.min(Math.max(e, t), n)),
      (d = (e, t, n, r) => (Number.isFinite(e) ? u(e ?? t, n, r) : t)),
      (f = (e) => ({
        initialInventory: d(e.initialInventory, o.defaultValue, o.min, o.max),
        demandRateUnitsPerDay: d(
          e.demandRateUnitsPerDay,
          s.defaultValue,
          s.min,
          s.max,
        ),
        leadTimeDays: d(e.leadTimeDays, c.defaultValue, c.min, c.max),
        safetyStock: d(e.safetyStock, l.defaultValue, l.min, l.max),
      })),
      (p = (e) => {
        let t = f(e),
          n = t.demandRateUnitsPerDay * t.leadTimeDays,
          r = n + t.safetyStock,
          i = (t.initialInventory - r) / t.demandRateUnitsPerDay,
          a = i + t.leadTimeDays;
        return {
          ...t,
          orderDay: i,
          demandDuringLeadTime: n,
          reorderPoint: r,
          deliveryDay: a,
        };
      }));
  }))();
}
export {
  p as a,
  a as c,
  l as i,
  i as l,
  o as n,
  m as o,
  c as r,
  f as s,
  s as t,
};
//# sourceMappingURL=model-63190570fb43.js.map
