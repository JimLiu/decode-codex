import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((t = { min: 0, max: 80, step: 1, defaultValue: 35 }),
      (n = { min: 0, max: 1, step: 1, defaultValue: 0 }),
      (r = (e, t, n) => Math.min(n, Math.max(t, e))),
      (i = (e) => ({
        coolingTemperature: Number.isFinite(e.coolingTemperature)
          ? r(e.coolingTemperature ?? t.defaultValue, t.min, t.max)
          : t.defaultValue,
        solventProfile: +(e.solventProfile === 1),
      })),
      (a = (e, t) => {
        let n = r(e, 0, 80) / 80;
        return t === 0 ? 8 + 92 * n ** 2 : 55 + 45 * n ** 1.3;
      }),
      (o = (e) => {
        let t = i(e),
          n = a(t.coolingTemperature, t.solventProfile);
        return {
          ...t,
          hotDissolved: 100,
          dissolved: n,
          crystals: 100 - n,
          crystalCount:
            n === 100 ? 0 : Math.max(1, Math.round(((100 - n) / 100) * 12)),
        };
      }),
      (s = (e) =>
        Array.from({ length: 41 }, (t, n) => {
          let r = n * 2;
          return { x: r, y: a(r, e) };
        })));
  }))();
}
export { c as a, s as i, n, o as r, t };
//# sourceMappingURL=model-eeab59a705d6.js.map
