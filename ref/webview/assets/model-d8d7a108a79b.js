import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((t = 18),
      (n = 82),
      (r = 0.65),
      (i = { defaultValue: 0, min: -26, max: 26, step: 0.5 }),
      (a = { saving_change: i.defaultValue, borrowing_change: i.defaultValue }),
      (o = (e) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.min(i.max, Math.max(i.min, e))
          : i.defaultValue),
      (s = (e) => ({
        saving_change: o(e.saving_change),
        borrowing_change: o(e.borrowing_change),
      })),
      (c = (e, i) => {
        let a = t - r * e,
          o = (n + r * i - a) / (2 * r);
        return { quantity: o, realInterestRate: a + r * o };
      }),
      (l = (e) => {
        let { saving_change: t, borrowing_change: n } = s(e);
        return {
          shiftedCurve:
            t !== 0 && n !== 0
              ? `both`
              : t === 0
                ? n === 0
                  ? `none`
                  : `demand`
                : `supply`,
          baseline: c(0, 0),
          current: c(t, n),
          supplyShift: t,
          demandShift: n,
        };
      }),
      (u = { supplyIntercept: t, demandIntercept: n, slope: r }));
  }))();
}
export { d as a, l as i, u as n, s as o, i as r, a as t };
//# sourceMappingURL=model-d8d7a108a79b.js.map
