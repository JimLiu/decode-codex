import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-48b0c7f31f30.js";
import { n as c, t as l } from "./type-d8a0405176cd.js";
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
            `direct-contact-cell-signaling-v1-a8927ad604eb.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.directContactCellSignaling.ariaLabel`,
            defaultMessage: `A membrane-bound ligand on one cell binds the matching receptor of a touching neighbor, and only that target cell responds.`,
          }),
          mode: `animated`,
          textReplacements: {
            sender: t.formatMessage({
              id: `learningBlock.directContactCellSignaling.label.sender`,
              defaultMessage: `Sender`,
            }),
            contact: t.formatMessage({
              id: `learningBlock.directContactCellSignaling.label.contact`,
              defaultMessage: `Direct contact`,
            }),
            target: t.formatMessage({
              id: `learningBlock.directContactCellSignaling.label.target`,
              defaultMessage: `Target`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as DirectContactCellSignalingVisualization };
//# sourceMappingURL=visualization-ede41c07a7bf.js.map
