import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-a6ada087d479.js";
import { n as l, t as u } from "./type-9cd861e080d5.js";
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
          new URL(`mendelian-genetics-v1-2212b91826fd.json`, import.meta.url)
            .href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.mendelianGenetics.ariaLabel`,
            defaultMessage: `Mendelian pea-plant inheritance: purple PP and white pp parents produce purple Pp F1 offspring; an F1 self-cross produces an expected three purple to one white F2 phenotype ratio.`,
          }),
          i = {
            parental: `P`,
            firstGeneration: `F1`,
            secondGeneration: `F2`,
            parentalDominant: `PP`,
            parentalRecessive: `pp`,
            firstGenotype: `Pp`,
            dominantOutcome: t.formatMessage({
              id: `learningBlock.mendelianGenetics.dominantOutcome`,
              defaultMessage: `3 purple`,
            }),
            recessiveOutcome: t.formatMessage({
              id: `learningBlock.mendelianGenetics.recessiveOutcome`,
              defaultMessage: `1 white`,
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
//# sourceMappingURL=visualization-c2c16063fcdb.js.map
