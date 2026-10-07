import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `FIFO_LIFO_COST_FLOW`),
      (n = `fifo-lifo-cost-flow-v1`),
      (r = {
        unitsSold: { kind: `integer`, defaultValue: 180, min: 0, max: 300 },
        priceTrend: {
          kind: `enum`,
          defaultValue: `rising`,
          allowedValues: [`falling`, `flat`, `rising`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (a(),
      (o = {
        min: i.parameters.unitsSold.min,
        max: i.parameters.unitsSold.max,
        step: 1,
        defaultValue: i.parameters.unitsSold.defaultValue,
      }),
      (s = i.parameters.priceTrend.allowedValues),
      (c = {
        unitsSold: o.defaultValue,
        priceTrend: i.parameters.priceTrend.defaultValue,
      }),
      (l = [
        { id: `jan`, purchaseMonth: 0, purchaseDay: 5, quantity: 100 },
        { id: `feb`, purchaseMonth: 1, purchaseDay: 12, quantity: 100 },
        { id: `mar`, purchaseMonth: 2, purchaseDay: 20, quantity: 100 },
      ]),
      (u = { falling: [12, 10, 8], flat: [10, 10, 10], rising: [8, 10, 12] }),
      (d = (e, t, n) => Math.min(Math.max(e, t), n)),
      (f = (e) => (s.includes(e) ? e : c.priceTrend)),
      (p = (e) => ({
        unitsSold: Number.isFinite(e.unitsSold)
          ? Math.round(d(e.unitsSold ?? o.defaultValue, o.min, o.max))
          : o.defaultValue,
        priceTrend: f(e.priceTrend),
      })),
      (m = (e) => {
        let t = u[e];
        return l.map((e, n) => ({ ...e, unitCost: t[n] }));
      }),
      (h = (e, t, n) => {
        let r = t,
          i = new Map();
        (n === `fifo` ? e : [...e].reverse()).forEach((e) => {
          let t = Math.min(e.quantity, r);
          (i.set(e.id, t), (r -= t));
        });
        let a = e.map((e) => {
          let t = i.get(e.id) ?? 0,
            n = e.quantity - t;
          return {
            ...e,
            cogsQuantity: t,
            endingQuantity: n,
            cogsValue: t * e.unitCost,
            endingValue: n * e.unitCost,
          };
        });
        return {
          method: n,
          allocations: a,
          cogs: a.reduce((e, t) => e + t.cogsValue, 0),
          endingInventory: a.reduce((e, t) => e + t.endingValue, 0),
        };
      }),
      (g = (e) => {
        let t = p(e),
          n = m(t.priceTrend),
          r = h(n, t.unitsSold, `fifo`),
          i = h(n, t.unitsSold, `lifo`),
          a = n.reduce((e, t) => e + t.quantity, 0),
          o = n.reduce((e, t) => e + t.quantity * t.unitCost, 0);
        return {
          values: t,
          layers: n,
          fifo: r,
          lifo: i,
          unitsAvailable: a,
          unitsRemaining: a - t.unitsSold,
          goodsAvailableCost: o,
          cogsDifference: i.cogs - r.cogs,
        };
      }));
  }))();
}
export { _ as a, i as c, g as i, s as n, p as o, o as r, a as s, c as t };
//# sourceMappingURL=model-8ce870eed550.js.map
