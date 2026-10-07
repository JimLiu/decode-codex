import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-4e19347528d4.js";
import { n as c, t as l } from "./type-6f6a8749d4cc.js";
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
            `animal-cell-junction-functions-v1-f71b21baddea.json`,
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
            id: `learningBlock.animalCellJunctionFunctions.ariaLabel`,
            defaultMessage: `Two neighboring animal cells share an upper tight junction that seals, a middle desmosome that anchors intermediate filaments, and a lower gap junction that connects their cytoplasms.`,
          }),
          mode: `static`,
          textReplacements: {
            seal: t.formatMessage({
              id: `learningBlock.animalCellJunctionFunctions.label.seal`,
              defaultMessage: `Seal`,
            }),
            anchor: t.formatMessage({
              id: `learningBlock.animalCellJunctionFunctions.label.anchor`,
              defaultMessage: `Anchor`,
            }),
            connect: t.formatMessage({
              id: `learningBlock.animalCellJunctionFunctions.label.connect`,
              defaultMessage: `Connect`,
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
//# sourceMappingURL=visualization-a161b6789316.js.map
