import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-4e19347528d4.js";
import { n as c, t as l } from "./type-1c3c1e0e2d72.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (s(),
      t(),
      i(),
      l(),
      (u = r()),
      (d = new URL(
        `` +
          new URL(
            `extracellular-matrix-structure-v1-a5ad840c9060.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.extracellularMatrixStructure.ariaLabel`,
            defaultMessage: `Animal cell with extracellular collagen fibers, a branched proteoglycan, and fibronectin linked through a membrane-spanning integrin to intracellular actin.`,
          }),
          mode: `static`,
          textReplacements: {
            collagen: t.formatMessage({
              id: `learningBlock.extracellularMatrixStructure.label.collagen`,
              defaultMessage: `Collagen`,
            }),
            integrin: t.formatMessage({
              id: `learningBlock.extracellularMatrixStructure.label.integrin`,
              defaultMessage: `Integrin`,
            }),
            actin: t.formatMessage({
              id: `learningBlock.extracellularMatrixStructure.label.actin`,
              defaultMessage: `Actin`,
            }),
            fibronectin: t.formatMessage({
              id: `learningBlock.extracellularMatrixStructure.label.fibronectin`,
              defaultMessage: `Fibronectin`,
            }),
            proteoglycan: t.formatMessage({
              id: `learningBlock.extracellularMatrixStructure.label.proteoglycan`,
              defaultMessage: `Proteoglycan`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-99897dcc6466.js.map
