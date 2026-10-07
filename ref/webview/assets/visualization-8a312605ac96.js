import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-4e19347528d4.js";
import { n as c, t as l } from "./type-4a95909092dd.js";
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
            `cell-surface-recognition-adhesion-v1-eb234ba185de.json`,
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
            id: `learningBlock.cellSurfaceRecognitionAdhesion.ariaLabel`,
            defaultMessage: `Two animal cells approach until a branching surface carbohydrate tag recognizes a complementary binding protein, leaving their membranes physically attached through matching external molecules.`,
          }),
          mode: `animated`,
          textReplacements: {
            recognition: t.formatMessage({
              id: `learningBlock.cellSurfaceRecognitionAdhesion.label.recognition`,
              defaultMessage: `Recognition`,
            }),
            match: t.formatMessage({
              id: `learningBlock.cellSurfaceRecognitionAdhesion.label.match`,
              defaultMessage: `Match`,
            }),
            adhesion: t.formatMessage({
              id: `learningBlock.cellSurfaceRecognitionAdhesion.label.adhesion`,
              defaultMessage: `Adhesion`,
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
//# sourceMappingURL=visualization-8a312605ac96.js.map
