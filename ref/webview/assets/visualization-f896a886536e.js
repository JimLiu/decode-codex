import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, t as c } from "./type-bda3eb68be5b.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `wound-reepithelialization-cell-migration-v1-5d0f53a0423e.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        ariaLabel: {
          id: `learningBlock.woundReepithelializationCellMigration.ariaLabel`,
          defaultMessage: `Keratinocytes at opposite wound edges migrate along the wound bed, converge toward the middle, and reconnect to restore a continuous epithelial barrier.`,
        },
        wound: {
          id: `learningBlock.woundReepithelializationCellMigration.label.wound`,
          defaultMessage: `Open wound`,
        },
        migrate: {
          id: `learningBlock.woundReepithelializationCellMigration.label.migrate`,
          defaultMessage: `Cells migrate`,
        },
        sealed: {
          id: `learningBlock.woundReepithelializationCellMigration.label.sealed`,
          defaultMessage: `Barrier sealed`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            wound: t.formatMessage(f.wound),
            migrate: t.formatMessage(f.migrate),
            sealed: t.formatMessage(f.sealed),
          },
        });
      }));
  }))();
}
m();
export { p as WoundReepithelializationCellMigrationVisualization };
//# sourceMappingURL=visualization-f896a886536e.js.map
