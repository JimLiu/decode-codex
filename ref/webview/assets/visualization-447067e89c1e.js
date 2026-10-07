import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-2a06bceb3c0b.js";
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
            `mendelian-pedigree-symbols-and-generations-v1-2b94d7a7df10.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.mendelianPedigreeSymbolsAndGenerations.ariaLabel`,
            defaultMessage: `Two-generation genetic pedigree: squares identify males, circles identify females, horizontal lines connect parents and siblings, vertical lines connect generations, filled symbols identify affected relatives, and half-filled symbols identify carriers.`,
          }),
          i = {
            generationOne: `I`,
            generationTwo: `II`,
            father: t.formatMessage({
              id: `learningBlock.mendelianPedigreeSymbolsAndGenerations.father`,
              defaultMessage: `Father`,
            }),
            mother: t.formatMessage({
              id: `learningBlock.mendelianPedigreeSymbolsAndGenerations.mother`,
              defaultMessage: `Mother`,
            }),
            affected: t.formatMessage({
              id: `learningBlock.mendelianPedigreeSymbolsAndGenerations.affected`,
              defaultMessage: `Affected`,
            }),
            carrier: t.formatMessage({
              id: `learningBlock.mendelianPedigreeSymbolsAndGenerations.carrier`,
              defaultMessage: `Carrier`,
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
export { u as Visualization };
//# sourceMappingURL=visualization-447067e89c1e.js.map
