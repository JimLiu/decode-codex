import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3eaf331755be.js";
import { n as l, t as u } from "./type-da43ebb83605.js";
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
            `population-genetics-random-genetic-drift-v1-e9a167b5de28.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationGeneticsRandomGeneticDrift.ariaLabel`,
            defaultMessage: `Four equally fit diploid parents begin with A allele frequency p equal to 0.5; chance sampling produces offspring with p equal to 0.75, illustrating neutral genetic drift without selection.`,
          }),
          i = {
            chanceSample: t.formatMessage({
              id: `learningBlock.populationGeneticsRandomGeneticDrift.chanceSample`,
              defaultMessage: `Chance sample`,
            }),
            beforeFrequency: t.formatMessage({
              id: `learningBlock.populationGeneticsRandomGeneticDrift.beforeFrequency`,
              defaultMessage: `p = .50`,
            }),
            afterFrequency: t.formatMessage({
              id: `learningBlock.populationGeneticsRandomGeneticDrift.afterFrequency`,
              defaultMessage: `p = .75`,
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
//# sourceMappingURL=visualization-9486ff2d8064.js.map
