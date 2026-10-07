import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-db2739ae4e9e.js";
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
            `protein-primary-structure-v1-1d96688c6b91.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        "use forget";
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.proteinPrimaryStructure.ariaLabel`,
            defaultMessage: `Two equal-length primary amino-acid sequences differ at one residue; changing that side chain produces a visibly different fold of the same-length polypeptide.`,
          }),
          i = {
            original: t.formatMessage({
              id: `learningBlock.proteinPrimaryStructure.label.original`,
              defaultMessage: `Original`,
            }),
            changed: t.formatMessage({
              id: `learningBlock.proteinPrimaryStructure.label.changed`,
              defaultMessage: `One change`,
            }),
            originalFold: t.formatMessage({
              id: `learningBlock.proteinPrimaryStructure.label.originalFold`,
              defaultMessage: `Original fold`,
            }),
            differentFold: t.formatMessage({
              id: `learningBlock.proteinPrimaryStructure.label.differentFold`,
              defaultMessage: `Different fold`,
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
export { u as ProteinPrimaryStructureVisualization };
//# sourceMappingURL=visualization-74a4fa0fb2e7.js.map
