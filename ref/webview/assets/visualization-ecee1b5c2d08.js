import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-fb2a1f973b3d.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `atp-adp-phosphate-structure-v1-effc59e0b180.json`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      s(),
      l(),
      (u = r()),
      (d = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            atp: t.formatMessage({
              id: `learningBlock.atpAdpPhosphateStructure.atp`,
              defaultMessage: `ATP`,
            }),
            adp: t.formatMessage({
              id: `learningBlock.atpAdpPhosphateStructure.adp`,
              defaultMessage: `ADP + Pᵢ`,
            }),
            adenosine: t.formatMessage({
              id: `learningBlock.atpAdpPhosphateStructure.adenosine`,
              defaultMessage: `Adenosine`,
            }),
            phosphate: t.formatMessage({
              id: `learningBlock.atpAdpPhosphateStructure.phosphate`,
              defaultMessage: `Pᵢ`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.atpAdpPhosphateStructure.ariaLabel`,
            defaultMessage: `ATP and ADP structure comparison: both molecules retain the same adenosine scaffold; ATP has three attached phosphate groups, while ADP has two and a separate conserved inorganic phosphate.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as AtpAdpPhosphateStructureVisualization };
//# sourceMappingURL=visualization-ecee1b5c2d08.js.map
