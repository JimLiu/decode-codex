import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-c16e7f85108b.js";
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
            `actin-driven-cell-migration-v1-eecc48cbf662.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n();
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.actinDrivenCellMigration.ariaLabel`,
            defaultMessage: `Trace how leading-edge protrusion, new adhesion, actomyosin contraction, and rear release combine to move a cell across a substrate.`,
          }),
          mode: `animated`,
          textReplacements: {
            leadingEdge: t.formatMessage({
              id: `learningBlock.actinDrivenCellMigration.leadingEdge`,
              defaultMessage: `Leading edge`,
            }),
            adhesion: t.formatMessage({
              id: `learningBlock.actinDrivenCellMigration.adhesion`,
              defaultMessage: `Adhesion`,
            }),
            contraction: t.formatMessage({
              id: `learningBlock.actinDrivenCellMigration.contraction`,
              defaultMessage: `Contraction`,
            }),
            release: t.formatMessage({
              id: `learningBlock.actinDrivenCellMigration.release`,
              defaultMessage: `Rear release`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-84b70d10d7b6.js.map
