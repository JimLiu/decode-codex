import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-4964ed0b7591.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(
            `protein-secondary-structure-v1-d736e4358f23.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        "use forget";
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.proteinSecondaryStructure.ariaLabel`,
            defaultMessage: `Alpha-helix and beta-sheet secondary structures are compared side by side, with dashed hydrogen bonds connecting recurring peptide-backbone positions.`,
          }),
          i = {
            helix: t.formatMessage({
              id: `learningBlock.proteinSecondaryStructure.label.helix`,
              defaultMessage: `α helix`,
            }),
            sheet: t.formatMessage({
              id: `learningBlock.proteinSecondaryStructure.label.sheet`,
              defaultMessage: `β sheet`,
            }),
            hydrogenBonds: t.formatMessage({
              id: `learningBlock.proteinSecondaryStructure.label.hydrogenBonds`,
              defaultMessage: `Backbone H-bonds`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: r,
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as ProteinSecondaryStructureVisualization };
//# sourceMappingURL=visualization-c155ec37c6ba.js.map
