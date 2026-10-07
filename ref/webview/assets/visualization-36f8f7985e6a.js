import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-48b0c7f31f30.js";
import { n as c, t as l } from "./type-1276c3670217.js";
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
            `paracrine-cell-signaling-v1-7c25625bcdea.json`,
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
            id: `learningBlock.paracrineCellSignaling.ariaLabel`,
            defaultMessage: `A signaling cell secretes one local regulator that diffuses a short distance and activates the matching receptor of a nearby target cell.`,
          }),
          mode: `animated`,
          textReplacements: {
            sender: t.formatMessage({
              id: `learningBlock.paracrineCellSignaling.label.sender`,
              defaultMessage: `Sender`,
            }),
            local: t.formatMessage({
              id: `learningBlock.paracrineCellSignaling.label.local`,
              defaultMessage: `Local signal`,
            }),
            target: t.formatMessage({
              id: `learningBlock.paracrineCellSignaling.label.target`,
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
export { f as ParacrineCellSignalingVisualization };
//# sourceMappingURL=visualization-36f8f7985e6a.js.map
