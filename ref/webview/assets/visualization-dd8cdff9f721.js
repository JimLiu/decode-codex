import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-a6ada087d479.js";
import { n as l, t as u } from "./type-be85edf3a8cf.js";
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
            `mendelian-monohybrid-phenotype-ratios-v1-f00c319f2de7.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.mendelianMonohybridPhenotypeRatios.ariaLabel`,
            defaultMessage: `A Pp by Pp monohybrid cross has four equally likely outcomes PP, Pp, pP, and pp; these form a 1-to-2-to-1 genotype ratio and a 3-to-1 purple-to-white phenotype ratio.`,
          }),
          i = {
            cross: `Pp × Pp`,
            pathPP: `PP`,
            pathPp: `Pp`,
            pathpP: `pP`,
            pathpp: `pp`,
            genotypeRatio: `1:2:1`,
            phenotypeRatio: `3:1`,
            purple: t.formatMessage({
              id: `learningBlock.mendelianMonohybridPhenotypeRatios.purple`,
              defaultMessage: `Purple`,
            }),
            white: t.formatMessage({
              id: `learningBlock.mendelianMonohybridPhenotypeRatios.white`,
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
//# sourceMappingURL=visualization-dd8cdff9f721.js.map
