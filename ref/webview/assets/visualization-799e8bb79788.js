import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-48b0c7f31f30.js";
import { n as c, t as l } from "./type-ef11fd8d8bd3.js";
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
            `autocrine-cell-signaling-v1-d12c7eec9a6e.json`,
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
            id: `learningBlock.autocrineCellSignaling.ariaLabel`,
            defaultMessage: `One cell secretes a signaling molecule into extracellular fluid, receives it at its own matching receptor, and responds to its own signal.`,
          }),
          mode: `animated`,
          textReplacements: {
            selfSignal: t.formatMessage({
              id: `learningBlock.autocrineCellSignaling.label.selfSignal`,
              defaultMessage: `Self signal`,
            }),
            sameCell: t.formatMessage({
              id: `learningBlock.autocrineCellSignaling.label.sameCell`,
              defaultMessage: `Same cell`,
            }),
            receptor: t.formatMessage({
              id: `learningBlock.autocrineCellSignaling.label.receptor`,
              defaultMessage: `Receptor`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as AutocrineCellSignalingVisualization };
//# sourceMappingURL=visualization-799e8bb79788.js.map
