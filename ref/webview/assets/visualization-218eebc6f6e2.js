import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3eaf331755be.js";
import { n as l, t as u } from "./type-60e2070dd38f.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      c(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `population-genetics-selection-differential-reproduction-v1-790799dba2d6.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationGeneticsSelectionDifferentialReproduction.ariaLabel`,
            defaultMessage: `Four diploid parents with A allele frequency 0.5 contribute unequally to eight offspring with A allele frequency 0.625; natural selection changes population composition through reproductive success without changing any existing individual.`,
          }),
          i = {
            parents: t.formatMessage({
              id: `learningBlock.populationGeneticsSelectionDifferentialReproduction.parents`,
              defaultMessage: `Parents: p = .50`,
            }),
            offspring: t.formatMessage({
              id: `learningBlock.populationGeneticsSelectionDifferentialReproduction.offspring`,
              defaultMessage: `Offspring: p = .625`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-218eebc6f6e2.js.map
