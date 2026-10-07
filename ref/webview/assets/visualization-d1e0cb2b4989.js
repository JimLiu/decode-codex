import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-48b0c7f31f30.js";
import { n as c, t as l } from "./type-f6c683cdbc60.js";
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
            `endocrine-long-distance-signaling-v1-8c46ea19042c.json`,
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
            id: `learningBlock.endocrineLongDistanceSignaling.ariaLabel`,
            defaultMessage: `One endocrine hormone leaves its source, travels through a continuous blood vessel, and activates a matching receptor on a distant target cell.`,
          }),
          mode: `animated`,
          textReplacements: {
            source: t.formatMessage({
              id: `learningBlock.endocrineLongDistanceSignaling.label.source`,
              defaultMessage: `Source`,
            }),
            blood: t.formatMessage({
              id: `learningBlock.endocrineLongDistanceSignaling.label.blood`,
              defaultMessage: `Blood`,
            }),
            target: t.formatMessage({
              id: `learningBlock.endocrineLongDistanceSignaling.label.target`,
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
export { f as EndocrineLongDistanceSignalingVisualization };
//# sourceMappingURL=visualization-d1e0cb2b4989.js.map
