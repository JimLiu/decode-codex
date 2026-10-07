import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-f7c45900d922.js";
import { n as l, t as u } from "./type-c3c73ddc9a67.js";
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
            `protein-quaternary-assembly-v1-be01e8164bba.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        "use forget";
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.proteinQuaternaryAssembly.ariaLabel`,
            defaultMessage: `Two separately folded protein chains, subunit A and subunit B, approach and dock into one multimer while preserving their distinct individual folds.`,
          }),
          i = {
            subunitA: t.formatMessage({
              id: `learningBlock.proteinQuaternaryAssembly.label.subunitA`,
              defaultMessage: `Subunit A`,
            }),
            subunitB: t.formatMessage({
              id: `learningBlock.proteinQuaternaryAssembly.label.subunitB`,
              defaultMessage: `Subunit B`,
            }),
            complex: t.formatMessage({
              id: `learningBlock.proteinQuaternaryAssembly.label.complex`,
              defaultMessage: `Complex`,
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
export { p as ProteinQuaternaryAssemblyVisualization };
//# sourceMappingURL=visualization-63a69d0a817f.js.map
