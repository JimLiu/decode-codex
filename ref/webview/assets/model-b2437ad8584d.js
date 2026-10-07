import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r;
function i() {
  return (i = e(() => {
    ((t = { stage: 0, corridor: !1 }),
      (n = (e) => {
        let t = Number(e.stage),
          n = Number.isFinite(t) ? Math.round(t) : 0;
        return {
          stage: n <= 0 ? 0 : n >= 2 ? 2 : 1,
          corridor: e.corridor === !0,
        };
      }),
      (r = (e) => {
        let t = n(e);
        return {
          ...t,
          connected: t.stage === 0 || (t.stage === 2 && t.corridor),
          patchCount: t.stage === 0 ? 1 : t.stage === 1 ? 2 : 4,
        };
      }));
  }))();
}
export { n as i, r as n, i as r, t };
//# sourceMappingURL=model-b2437ad8584d.js.map
