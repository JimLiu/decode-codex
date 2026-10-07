import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-a6ada087d479.js";
import { n as l, t as u } from "./type-d879e1d7aee6.js";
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
            `mendelian-genotype-phenotype-dominance-v1-d76045bb0832.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.mendelianGenotypePhenotypeDominance.ariaLabel`,
            defaultMessage: `Complete dominance comparison: both PP and Pp pea plants have purple flowers, while only pp pea plants have white flowers.`,
          }),
          i = {
            genotypePP: `PP`,
            genotypePp: `Pp`,
            genotypepp: `pp`,
            purpleA: t.formatMessage({
              id: `learningBlock.mendelianGenotypePhenotypeDominance.purpleA`,
              defaultMessage: `Purple`,
            }),
            purpleB: t.formatMessage({
              id: `learningBlock.mendelianGenotypePhenotypeDominance.purpleB`,
              defaultMessage: `Purple`,
            }),
            white: t.formatMessage({
              id: `learningBlock.mendelianGenotypePhenotypeDominance.white`,
              defaultMessage: `White`,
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
//# sourceMappingURL=visualization-15b7e6f1aa6f.js.map
