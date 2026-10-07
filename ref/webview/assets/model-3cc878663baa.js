import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = [`ink dyes`, `food coloring`, `leaf pigments`]),
      (n = [0.2, 0.5, 0.8]),
      (r = 10),
      (i = (e) => {
        let i = t.includes(e.example) ? e.example : `ink dyes`,
          a = Number.isFinite(e.development)
            ? Math.min(100, Math.max(1, e.development))
            : 72,
          o = Number.isFinite(e.selectedComponent)
            ? Math.min(2, Math.max(0, Math.round(e.selectedComponent)))
            : 1,
          s = n[o] ?? n[1],
          c = (a / 100) * r;
        return {
          example: i,
          development: a,
          selectedComponent: o,
          frontDistanceCm: c,
          componentDistanceCm: c * s,
          rf: s,
          rfValues: n,
        };
      }));
  }))();
}
export { i as n, a as r, t };
//# sourceMappingURL=model-3cc878663baa.js.map
