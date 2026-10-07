import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-58a5e07040d8.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(`amino-acid-structure-v1-2f64a3d8dc1c.json`, import.meta.url)
            .href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        "use forget";
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.aminoAcidStructure.ariaLabel`,
            defaultMessage: `One amino acid has a central alpha carbon attached to an amino group, a carboxyl group, a hydrogen, and a variable R side chain.`,
          }),
          i = {
            amino: t.formatMessage({
              id: `learningBlock.aminoAcidStructure.label.amino`,
              defaultMessage: `Amino`,
            }),
            carboxyl: t.formatMessage({
              id: `learningBlock.aminoAcidStructure.label.carboxyl`,
              defaultMessage: `Carboxyl`,
            }),
            sideChain: t.formatMessage({
              id: `learningBlock.aminoAcidStructure.label.sideChain`,
              defaultMessage: `R group`,
            }),
            alphaCarbon: t.formatMessage({
              id: `learningBlock.aminoAcidStructure.label.alphaCarbon`,
              defaultMessage: `α carbon`,
            }),
            hydrogen: t.formatMessage({
              id: `learningBlock.aminoAcidStructure.label.hydrogen`,
              defaultMessage: `H`,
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
export { u as AminoAcidStructureVisualization };
//# sourceMappingURL=visualization-584ca1b9802e.js.map
