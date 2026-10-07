import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-a6ada087d479.js";
import { n as l, t as u } from "./type-b9a71ab31d05.js";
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
            `mendelian-random-fertilization-v1-36608348b1d3.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.mendelianRandomFertilization.ariaLabel`,
            defaultMessage: `Random fertilization joins a P-bearing pea pollen grain and a p-bearing pea ovule; their fusion first forms a diploid Pp zygote, which later expresses the purple-flower phenotype.`,
          }),
          i = {
            pollen: t.formatMessage({
              id: `learningBlock.mendelianRandomFertilization.pollen`,
              defaultMessage: `Pollen`,
            }),
            ovule: t.formatMessage({
              id: `learningBlock.mendelianRandomFertilization.ovule`,
              defaultMessage: `Ovule`,
            }),
            zygote: t.formatMessage({
              id: `learningBlock.mendelianRandomFertilization.zygote`,
              defaultMessage: `Zygote`,
            }),
            maternal: `P`,
            paternal: `p`,
            offspring: `Pp`,
            oneFromEach: t.formatMessage({
              id: `learningBlock.mendelianRandomFertilization.oneFromEach`,
              defaultMessage: `One from each`,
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
//# sourceMappingURL=visualization-9dd834b80585.js.map
