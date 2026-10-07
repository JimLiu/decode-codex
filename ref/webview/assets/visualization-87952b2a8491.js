import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-a6ada087d479.js";
import { n as l, t as u } from "./type-1bf8bcff530f.js";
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
            `mendelian-test-cross-genotype-inference-v1-dd365601f40a.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.mendelianTestCrossGenotypeInference.ariaLabel`,
            defaultMessage: `Test-cross inference: a purple P_ parent crossed with a white pp tester gives all-purple offspring if the parent is PP, or an expected one-to-one purple-to-white ratio if it is Pp; any white offspring proves the parent is heterozygous.`,
          }),
          i = {
            unknown: `P_`,
            tester: `pp`,
            homozygous: `PP`,
            heterozygous: `Pp`,
            allDominant: t.formatMessage({
              id: `learningBlock.mendelianTestCrossGenotypeInference.allDominant`,
              defaultMessage: `All purple`,
            }),
            halfEach: `1:1`,
            inference: t.formatMessage({
              id: `learningBlock.mendelianTestCrossGenotypeInference.inference`,
              defaultMessage: `White ⇒ Pp`,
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
//# sourceMappingURL=visualization-87952b2a8491.js.map
