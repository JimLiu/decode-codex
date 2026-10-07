import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-4e19347528d4.js";
import { n as c, t as l } from "./type-c64e52121975.js";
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
            `gap-junction-cell-communication-v1-1df932be869c.json`,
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
            id: `learningBlock.gapJunctionCellCommunication.ariaLabel`,
            defaultMessage: `One small molecule moves continuously from one animal-cell cytoplasm through paired aligned gap-junction channels into the neighboring animal-cell cytoplasm.`,
          }),
          mode: `animated`,
          textReplacements: {
            cytoplasm: t.formatMessage({
              id: `learningBlock.gapJunctionCellCommunication.label.cytoplasm`,
              defaultMessage: `Cytoplasm`,
            }),
            junction: t.formatMessage({
              id: `learningBlock.gapJunctionCellCommunication.label.junction`,
              defaultMessage: `Gap junction`,
            }),
            shared: t.formatMessage({
              id: `learningBlock.gapJunctionCellCommunication.label.shared`,
              defaultMessage: `Shared`,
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
//# sourceMappingURL=visualization-996a3cc217b2.js.map
