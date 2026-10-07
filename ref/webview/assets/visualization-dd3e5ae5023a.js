import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3eaf331755be.js";
import { n as l, t as u } from "./type-d3c203a3615d.js";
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
            `population-genetics-bottleneck-effect-v1-558a1184d983.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationGeneticsBottleneckEffect.ariaLabel`,
            defaultMessage: `One diploid population containing both A and a alleles contracts by chance to two AA survivors; the same population grows again, but the lost a allele remains absent and A becomes fixed.`,
          }),
          i = {
            before: t.formatMessage({
              id: `learningBlock.populationGeneticsBottleneckEffect.before`,
              defaultMessage: `Before`,
            }),
            survivors: t.formatMessage({
              id: `learningBlock.populationGeneticsBottleneckEffect.survivors`,
              defaultMessage: `Survivors`,
            }),
            recovery: t.formatMessage({
              id: `learningBlock.populationGeneticsBottleneckEffect.recovery`,
              defaultMessage: `Recovery: A only`,
            }),
            startingFrequency: t.formatMessage({
              id: `learningBlock.populationGeneticsBottleneckEffect.startingFrequency`,
              defaultMessage: `p = .50`,
            }),
            endingFrequency: t.formatMessage({
              id: `learningBlock.populationGeneticsBottleneckEffect.endingFrequency`,
              defaultMessage: `p = 1`,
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
//# sourceMappingURL=visualization-dd3e5ae5023a.js.map
