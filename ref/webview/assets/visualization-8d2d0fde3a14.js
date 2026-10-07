import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-531ada35ff78.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(
            `protein-denaturation-unfolding-v1-4d1ee13114bf.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        "use forget";
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.proteinDenaturationUnfolding.ariaLabel`,
            defaultMessage: `A matching substrate fits a folded protein until heat or altered pH disrupts its stabilizing contacts; the same unbroken amino-acid chain unfolds, and the unchanged substrate no longer fits.`,
          }),
          i = {
            functional: t.formatMessage({
              id: `learningBlock.proteinDenaturationUnfolding.label.functional`,
              defaultMessage: `Fits`,
            }),
            stress: t.formatMessage({
              id: `learningBlock.proteinDenaturationUnfolding.label.stress`,
              defaultMessage: `Heat / pH`,
            }),
            denatured: t.formatMessage({
              id: `learningBlock.proteinDenaturationUnfolding.label.denatured`,
              defaultMessage: `Denatured`,
            }),
            noFit: t.formatMessage({
              id: `learningBlock.proteinDenaturationUnfolding.label.noFit`,
              defaultMessage: `No fit`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as ProteinDenaturationUnfoldingVisualization };
//# sourceMappingURL=visualization-8d2d0fde3a14.js.map
