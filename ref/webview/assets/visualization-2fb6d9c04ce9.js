import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-4e19347528d4.js";
import { n as c, t as l } from "./type-186cbe0b107d.js";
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
            `integrin-cell-matrix-adhesion-v1-f50cfef5d0cd.json`,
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
            id: `learningBlock.integrinCellMatrixAdhesion.ariaLabel`,
            defaultMessage: `Extracellular fibronectin binds an integrin spanning an animal-cell membrane, completing a physical connection from collagen in the extracellular matrix to actin inside the cell.`,
          }),
          mode: `animated`,
          textReplacements: {
            matrix: t.formatMessage({
              id: `learningBlock.integrinCellMatrixAdhesion.label.matrix`,
              defaultMessage: `ECM`,
            }),
            integrin: t.formatMessage({
              id: `learningBlock.integrinCellMatrixAdhesion.label.integrin`,
              defaultMessage: `Integrin`,
            }),
            actin: t.formatMessage({
              id: `learningBlock.integrinCellMatrixAdhesion.label.actin`,
              defaultMessage: `Actin`,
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
//# sourceMappingURL=visualization-2fb6d9c04ce9.js.map
