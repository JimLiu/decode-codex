import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r;
function i() {
  return (i = e(() => {
    ((t = [
      `tertiary-weak-base-e1`,
      `tertiary-strong-base-e2`,
      `primary-strong-base-e2`,
    ]),
      (n = (e) => {
        let n = t.includes(e.initial_conditions)
            ? e.initial_conditions
            : `tertiary-weak-base-e1`,
          r = n === `tertiary-weak-base-e1` ? `E1` : `E2`,
          i = r === `E1` ? 3 : 2,
          a = Number.isFinite(e.stage)
            ? Math.max(0, Math.min(i, Math.round(e.stage)))
            : 1;
        return {
          conditions: n,
          pathway: r,
          tertiary: n !== `primary-strong-base-e2`,
          stage: a,
          maxStage: i,
        };
      }),
      (r = (e, t) => ({ ...e, initial_conditions: t, stage: 1 })));
  }))();
}
export { r as i, i as n, n as r, t };
//# sourceMappingURL=model-f7b896cb4e3e.js.map
