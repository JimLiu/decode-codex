import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = { defaultValue: 1.2, min: -3.2, max: 3.2, step: 0.1 }),
      (n = (e) => ({ from: { x: 1, y: 6.76 + e }, to: { x: 9, y: 3.24 + e } })),
      t.defaultValue,
      (r = (e) => ({
        shift_amount:
          typeof e.shift_amount == `number` && Number.isFinite(e.shift_amount)
            ? Math.min(t.max, Math.max(t.min, e.shift_amount))
            : t.defaultValue,
      })),
      (i = (e) => {
        let t = r(e),
          n = t.shift_amount > 0;
        return {
          ...t,
          shiftsUp: n,
          shiftAmount: t.shift_amount,
          baselineInflationAtNaturalRate: 5,
          shiftedInflationAtNaturalRate: 5 + t.shift_amount,
        };
      }));
  }))();
}
export { r as a, a as i, i as n, n as r, t };
//# sourceMappingURL=model-47217590078d.js.map
