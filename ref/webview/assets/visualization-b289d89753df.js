import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3eaf331755be.js";
import { n as l, t as u } from "./type-b44205a60514.js";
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
            `population-genetics-founder-effect-v1-46dd3f33ae1e.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationGeneticsFounderEffect.ariaLabel`,
            defaultMessage: `A diverse source population persists while two chance-sampled AA founders leave and establish a separate new population containing only A alleles, illustrating the founder effect without selection.`,
          }),
          i = {
            source: t.formatMessage({
              id: `learningBlock.populationGeneticsFounderEffect.source`,
              defaultMessage: `Source`,
            }),
            founders: t.formatMessage({
              id: `learningBlock.populationGeneticsFounderEffect.founders`,
              defaultMessage: `Founders`,
            }),
            newPopulation: t.formatMessage({
              id: `learningBlock.populationGeneticsFounderEffect.newPopulation`,
              defaultMessage: `New population`,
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
//# sourceMappingURL=visualization-b289d89753df.js.map
