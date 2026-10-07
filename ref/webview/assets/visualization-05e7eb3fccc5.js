import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3eaf331755be.js";
import { n as l, t as u } from "./type-f898c4eb601c.js";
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
            `population-genetics-allele-frequency-bookkeeping-v1-30fcfa50a2e4.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationGeneticsAlleleFrequencyBookkeeping.ariaLabel`,
            defaultMessage: `Four diploid organisms with genotypes AA, AA, Aa, and aa carry eight total gene copies: five A alleles and three a alleles, so p equals five eighths and q equals three eighths.`,
          }),
          i = {
            copyCount: t.formatMessage({
              id: `learningBlock.populationGeneticsAlleleFrequencyBookkeeping.copyCount`,
              defaultMessage: `4 organisms, 8 copies`,
            }),
            firstGenotype: t.formatMessage({
              id: `learningBlock.populationGeneticsAlleleFrequencyBookkeeping.firstGenotype`,
              defaultMessage: `AA`,
            }),
            secondGenotype: t.formatMessage({
              id: `learningBlock.populationGeneticsAlleleFrequencyBookkeeping.secondGenotype`,
              defaultMessage: `AA`,
            }),
            heterozygote: t.formatMessage({
              id: `learningBlock.populationGeneticsAlleleFrequencyBookkeeping.heterozygote`,
              defaultMessage: `Aa`,
            }),
            recessiveGenotype: t.formatMessage({
              id: `learningBlock.populationGeneticsAlleleFrequencyBookkeeping.recessiveGenotype`,
              defaultMessage: `aa`,
            }),
            frequencyA: t.formatMessage({
              id: `learningBlock.populationGeneticsAlleleFrequencyBookkeeping.frequencyA`,
              defaultMessage: `p = 5/8`,
            }),
            frequencya: t.formatMessage({
              id: `learningBlock.populationGeneticsAlleleFrequencyBookkeeping.frequencya`,
              defaultMessage: `q = 3/8`,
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
//# sourceMappingURL=visualization-05e7eb3fccc5.js.map
