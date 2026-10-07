import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  a as t,
  r as n,
  t as r,
} from "./production-possibilities-ac07e1edadc7.js";
var i, a, o, s;
function c() {
  return (c = e(() => {
    ((i = `GAINS_FROM_TRADE`),
      (a = `gains-from-trade-v1`),
      (o = {
        production_wheat: { kind: `number`, defaultValue: 7, min: 5, max: 9 },
        trade_rate: { kind: `number`, defaultValue: 1.6, min: 0.4, max: 1.8 },
      }),
      (s = { type: i, version: 2, thumbnailAssetKey: a, parameters: o }));
  }))();
}
var l, u, d, f, p, m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    (t(),
      c(),
      (l = { ...s.parameters.production_wheat, step: 0.1 }),
      (u = { ...s.parameters.trade_rate, step: 0.1 }),
      (d = {
        production_wheat: l.defaultValue,
        trade_rate: u.defaultValue,
        view: `graph`,
      }),
      (f = (e, t) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.min(t.max, Math.max(t.min, e))
          : t.defaultValue),
      (p = (e) => ({
        production_wheat: f(e.production_wheat, l),
        trade_rate: f(e.trade_rate, u),
        view: e.view === `table` ? `table` : `graph`,
      })),
      (m = n),
      (h = 2),
      (g = 0.001),
      (_ = (e, t, n) => ({ x: e.x + (e.y - n) / t, y: n })),
      (v = (e) => {
        let t = p(e),
          n = { x: t.production_wheat, y: m(t.production_wheat) },
          r = t.production_wheat - h,
          i = t.trade_rate * h,
          a = { x: r, y: n.y + i },
          o = m(r),
          s = a.y - o,
          c = s > g ? `outside` : s < -0.001 ? `inside` : `on`;
        return {
          safeValues: t,
          productionPoint: n,
          consumptionPoint: a,
          tradedGood1: h,
          receivedGood2: i,
          tradeRate: t.trade_rate,
          domesticOutputAtConsumption: o,
          gainInGood2: s,
          positionRelativeToPpc: c,
          gainsFromTrade: c === `outside`,
          tradeLine: {
            from: _(n, t.trade_rate, 11.5),
            to: _(n, t.trade_rate, 0),
          },
        };
      }),
      (y = r));
  }))();
}
export { v as a, c, u as i, s as l, y as n, b as o, l as r, p as s, d as t };
//# sourceMappingURL=model-80ffe0775316.js.map
