import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = { defaultValue: 25, min: 0, max: 100, step: 5 }),
      (n = (e, t, n) => Math.min(n, Math.max(t, e))),
      (r = (e) => ({
        fishingEffort: Number.isFinite(e.fishingEffort)
          ? n(e.fishingEffort ?? t.defaultValue, t.min, t.max)
          : t.defaultValue,
      })),
      (i = (e) => {
        let t = e / 100;
        return 400 * t * (1 - t);
      }),
      (a = (e) => {
        let { fishingEffort: t } = r(e),
          n = 100 - t;
        return {
          fishingEffort: t,
          sustainableCatchPercentMsy: i(t),
          biomassPercentK: 100 - t,
          matchingEffort: n,
          matchingBiomassPercentK: 100 - n,
          state: t < 50 ? `low` : t === 50 ? `msy` : `overfishing`,
        };
      }),
      (o = () => Array.from({ length: 101 }, (e, t) => ({ x: t, y: i(t) }))));
  }))();
}
export { r as a, s as i, a as n, i as o, o as r, t };
//# sourceMappingURL=model-fc6b1e7ecc32.js.map
