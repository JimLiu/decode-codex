import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = { min: 0, max: 4, step: 1 }),
      (n = t.max - t.min + 1),
      (r = (e) => {
        let n = typeof e == `number` ? e : NaN;
        return Number.isFinite(n)
          ? Math.min(t.max, Math.max(t.min, Math.round(n)))
          : t.min;
      }),
      (i = (e) => ({ stage: e.stage === void 0 ? t.min : r(e.stage) })),
      (a = (e, n) => ({
        stage: n.presentationMode === `thumbnail` ? t.max : t.min,
      })));
  }))();
}
export { r as a, a as i, t as n, i as o, o as r, n as t };
//# sourceMappingURL=model-4dfc962979f9.js.map
