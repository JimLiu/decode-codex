import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n;
function r() {
  return (r = e(() => {
    ((t = [
      `syn-hydroboration-oxidation`,
      `anti-halogenation`,
      `nonstereospecific-hydrohalogenation`,
    ]),
      (n = (e) => {
        let n = t.includes(e.initial_addition)
            ? e.initial_addition
            : `syn-hydroboration-oxidation`,
          r = Number.isFinite(e.stage)
            ? Math.max(0, Math.min(2, Math.round(e.stage)))
            : 0;
        return n === `anti-halogenation`
          ? {
              addition: n,
              stage: r,
              leftGroup: `Br`,
              rightGroup: `Br`,
              reagent: `Br₂`,
              relation: `trans`,
            }
          : n === `nonstereospecific-hydrohalogenation`
            ? {
                addition: n,
                stage: r,
                leftGroup: `H`,
                rightGroup: `Br`,
                reagent: `HBr`,
                relation: `both`,
              }
            : {
                addition: n,
                stage: r,
                leftGroup: `H`,
                rightGroup: `OH`,
                reagent: `1. BH₃   2. H₂O₂, OH⁻`,
                relation: `cis`,
              };
      }));
  }))();
}
export { r as n, n as r, t };
//# sourceMappingURL=model-a0d2b57a7427.js.map
