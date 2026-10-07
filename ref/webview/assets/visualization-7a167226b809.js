import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s } from "./asset-urls-7cbabcc896b4.js";
import { n as c, t as l } from "./type-6c26ab36c0d3.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (o(),
      t(),
      i(),
      l(),
      (u = r()),
      (d = new URL(
        `` +
          new URL(
            `osmotic-negative-feedback-response-v1-c63c63df1827.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.osmoticNegativeFeedbackResponse.ariaLabel`,
            defaultMessage: `Direct osmotic negative feedback: water entry swells the cell, membrane stretch opens a mechanosensitive channel, solute and water exit, and the cell returns toward normal volume.`,
          }),
          i = {
            waterIn: t.formatMessage({
              id: `learningBlock.osmoticNegativeFeedbackResponse.waterIn`,
              defaultMessage: `Water enters`,
            }),
            channelOpens: t.formatMessage({
              id: `learningBlock.osmoticNegativeFeedbackResponse.channelOpens`,
              defaultMessage: `Channel opens`,
            }),
            restored: t.formatMessage({
              id: `learningBlock.osmoticNegativeFeedbackResponse.restored`,
              defaultMessage: `Volume restored`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: s,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-7a167226b809.js.map
