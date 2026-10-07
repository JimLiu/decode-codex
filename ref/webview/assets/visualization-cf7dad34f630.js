import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3eaf331755be.js";
import { n as l, t as u } from "./type-5150123cf932.js";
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
            `population-genetics-hardy-weinberg-equilibrium-expectations-v1-02be25f10b7b.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationGeneticsHardyWeinbergEquilibriumExpectations.ariaLabel`,
            defaultMessage: `Random pairing of gametes with p equal to 0.6 and q equal to 0.4 produces expected genotype frequencies AA equal to p squared or 0.36, Aa equal to 2pq or 0.48, and aa equal to q squared or 0.16.`,
          }),
          i = {
            columnP: t.formatMessage({
              id: `learningBlock.populationGeneticsHardyWeinbergEquilibriumExpectations.columnP`,
              defaultMessage: `p = .6`,
            }),
            columnQ: t.formatMessage({
              id: `learningBlock.populationGeneticsHardyWeinbergEquilibriumExpectations.columnQ`,
              defaultMessage: `q = .4`,
            }),
            rowP: t.formatMessage({
              id: `learningBlock.populationGeneticsHardyWeinbergEquilibriumExpectations.rowP`,
              defaultMessage: `p`,
            }),
            rowQ: t.formatMessage({
              id: `learningBlock.populationGeneticsHardyWeinbergEquilibriumExpectations.rowQ`,
              defaultMessage: `q`,
            }),
            genotypeAA: t.formatMessage({
              id: `learningBlock.populationGeneticsHardyWeinbergEquilibriumExpectations.genotypeAA`,
              defaultMessage: `AA`,
            }),
            genotypeAa: t.formatMessage({
              id: `learningBlock.populationGeneticsHardyWeinbergEquilibriumExpectations.genotypeAa`,
              defaultMessage: `Aa`,
            }),
            genotypeaA: t.formatMessage({
              id: `learningBlock.populationGeneticsHardyWeinbergEquilibriumExpectations.genotypeaA`,
              defaultMessage: `aA`,
            }),
            genotypeaa: t.formatMessage({
              id: `learningBlock.populationGeneticsHardyWeinbergEquilibriumExpectations.genotypeaa`,
              defaultMessage: `aa`,
            }),
            expectedAA: t.formatMessage({
              id: `learningBlock.populationGeneticsHardyWeinbergEquilibriumExpectations.expectedAA`,
              defaultMessage: `p² = .36`,
            }),
            expectedAa: t.formatMessage({
              id: `learningBlock.populationGeneticsHardyWeinbergEquilibriumExpectations.expectedAa`,
              defaultMessage: `2pq = .48`,
            }),
            expectedaa: t.formatMessage({
              id: `learningBlock.populationGeneticsHardyWeinbergEquilibriumExpectations.expectedaa`,
              defaultMessage: `q² = .16`,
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
//# sourceMappingURL=visualization-cf7dad34f630.js.map
