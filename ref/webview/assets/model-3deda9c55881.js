import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `PERFECT_COMPETITION`),
      (n = `perfect-competition-v1`),
      (r = {
        adjustment: {
          kind: `enum`,
          defaultValue: `profit_entry`,
          allowedValues: [`profit_entry`, `loss_exit`],
        },
      }),
      (i = { type: t, version: 6, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (a(),
      (o = [`profit_entry`, `loss_exit`]),
      (s = { defaultValue: 0, min: 0, max: 100, step: 1 }),
      (c = {
        adjustment: i.parameters.adjustment.defaultValue,
        adjustment_progress: s.defaultValue,
      }),
      (l = 4.4),
      (u = 4.8),
      (d = 8.4),
      (f = 0.8),
      (p = 0.4),
      (m = 0.8),
      (h = 2.8),
      (g = 0.105),
      (_ = 0.78),
      (v = 1e-9),
      (y = (e) => typeof e == `string` && o.includes(e)),
      (b = (e) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.max(s.min, Math.min(s.max, e))
          : s.defaultValue),
      (x = (e) => ({
        adjustment: y(e.adjustment) ? e.adjustment : c.adjustment,
        adjustment_progress: b(e.adjustment_progress),
      })),
      (S = (e) => d - f * e),
      (C = (e, t) => p + m * e + t),
      (w = (e, t) => (e - p - t) / m),
      (T = (e) => l + g * (e - u) ** 2),
      (E = (e) => l + _ * (e - u)),
      (D = (e, t = 0.8, n = 9.2) => {
        let r = Math.max(t, w(0, e)),
          i = Math.min(n, w(10, e));
        return { from: { x: r, y: C(r, e) }, to: { x: i, y: C(i, e) } };
      }),
      (O = (e) => {
        let t = (8 - e) / 1.6;
        return { quantity: t, price: S(t) };
      }),
      (k = (e) => u + (e - l) / _),
      (A = (e) => {
        let t = x(e),
          n = t.adjustment === `profit_entry`,
          r = t.adjustment_progress / 100,
          i = r <= 0 ? `initial` : r >= 1 ? `long_run` : `adjusting`,
          a = n ? h : -2.8,
          o = a * (1 - r),
          s = O(a),
          c = O(o),
          l = k(c.price),
          u = T(l),
          d = c.price - u,
          f = Math.abs(d) <= v ? `zero` : d > 0 ? `profit` : `loss`;
        return {
          adjustment: t.adjustment,
          adjustmentProgress: t.adjustment_progress,
          stage: i,
          isEntry: n,
          isLongRun: i === `long_run`,
          marketInitialSupplyShift: a,
          marketCurrentSupplyShift: o,
          initialMarketQuantity: s.quantity,
          currentMarketQuantity: c.quantity,
          initialPrice: s.price,
          currentPrice: c.price,
          firmOutput: l,
          atcAtOutput: u,
          economicProfitPerUnit: d,
          economicProfit: d * l,
          gapKind: f,
        };
      }));
  }))();
}
export {
  E as a,
  x as c,
  S as i,
  a as l,
  A as n,
  D as o,
  T as r,
  j as s,
  s as t,
  i as u,
};
//# sourceMappingURL=model-3deda9c55881.js.map
