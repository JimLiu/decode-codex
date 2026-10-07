import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = [`stressor`, `crh`, `acth`, `cortisol`, `feedback`]),
      (n = { min: 0, max: t.length - 1, step: 1, defaultValue: 0 }),
      (r = (e) => {
        let t =
          typeof e.stepIndex == `number` && Number.isFinite(e.stepIndex)
            ? Math.round(e.stepIndex)
            : n.defaultValue;
        return { stepIndex: Math.min(Math.max(t, n.min), n.max) };
      }),
      (i = (e) => {
        let { stepIndex: n } = r(e);
        return t[n];
      }));
  }))();
}
export { r as a, a as i, n, i as r, t };
//# sourceMappingURL=model-81531df3f2e2.js.map
