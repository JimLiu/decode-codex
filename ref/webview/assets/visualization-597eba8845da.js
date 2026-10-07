import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3eaf331755be.js";
import { n as l, t as u } from "./type-7ccbb2803f74.js";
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
            `population-genetics-equilibrium-across-generations-v1-39d85d708f51.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationGeneticsEquilibriumAcrossGenerations.ariaLabel`,
            defaultMessage: `Two different generations each contain four diploid organisms with four A copies and four a copies; p and q remain 0.5 in both generations even though the organisms and allele pairings are rearranged.`,
          }),
          i = {
            stable: t.formatMessage({
              id: `learningBlock.populationGeneticsEquilibriumAcrossGenerations.stable`,
              defaultMessage: `Frequencies stay stable`,
            }),
            generationOne: t.formatMessage({
              id: `learningBlock.populationGeneticsEquilibriumAcrossGenerations.generationOne`,
              defaultMessage: `Gen 1`,
            }),
            generationTwo: t.formatMessage({
              id: `learningBlock.populationGeneticsEquilibriumAcrossGenerations.generationTwo`,
              defaultMessage: `Gen 2`,
            }),
            frequencyOne: t.formatMessage({
              id: `learningBlock.populationGeneticsEquilibriumAcrossGenerations.frequencyOne`,
              defaultMessage: `p = .50`,
            }),
            frequencyTwo: t.formatMessage({
              id: `learningBlock.populationGeneticsEquilibriumAcrossGenerations.frequencyTwo`,
              defaultMessage: `p = .50`,
            }),
            frequencyQ: t.formatMessage({
              id: `learningBlock.populationGeneticsEquilibriumAcrossGenerations.frequencyQ`,
              defaultMessage: `q = .50`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: r,
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-597eba8845da.js.map
