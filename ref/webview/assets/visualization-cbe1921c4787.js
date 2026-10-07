import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-4e19347528d4.js";
import { n as c, t as l } from "./type-ca59a08b125b.js";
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
            `plasmodesmata-cell-communication-v1-b7d053bc1410.json`,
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
            id: `learningBlock.plasmodesmataCellCommunication.ariaLabel`,
            defaultMessage: `One small molecule moves continuously through a membrane-lined plasmodesma and around its central desmotubule from one plant-cell cytoplasm into the neighboring plant-cell cytoplasm.`,
          }),
          mode: `animated`,
          textReplacements: {
            cytoplasm: t.formatMessage({
              id: `learningBlock.plasmodesmataCellCommunication.label.cytoplasm`,
              defaultMessage: `Cytoplasm`,
            }),
            wall: t.formatMessage({
              id: `learningBlock.plasmodesmataCellCommunication.label.wall`,
              defaultMessage: `Cell wall`,
            }),
            channel: t.formatMessage({
              id: `learningBlock.plasmodesmataCellCommunication.label.channel`,
              defaultMessage: `Plasmodesma`,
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
//# sourceMappingURL=visualization-cbe1921c4787.js.map
