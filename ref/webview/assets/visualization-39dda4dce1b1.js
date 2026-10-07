import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-9dcc2e8e146d.js";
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
            `mendelian-autosomal-dominant-pedigree-transmission-v1-4fcf6649a84e.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.mendelianAutosomalDominantPedigreeTransmission.ariaLabel`,
            defaultMessage: `Three-generation autosomal dominant pedigree: an affected heterozygous Aa parent and unaffected aa partner can have affected Aa or unaffected aa children, and an affected child can transmit the same trait to the next generation, including father-to-son transmission.`,
          }),
          i = {
            generationOne: `I`,
            generationTwo: `II`,
            generationThree: `III`,
            firstAffected: `Aa`,
            firstUnaffected: `aa`,
            secondAffected: `Aa`,
            secondPartner: `aa`,
            secondUnaffected: `aa`,
            thirdAffected: `Aa`,
            thirdUnaffected: `aa`,
            transmission: t.formatMessage({
              id: `learningBlock.mendelianAutosomalDominantPedigreeTransmission.transmission`,
              defaultMessage: `Affected parent → child`,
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
//# sourceMappingURL=visualization-39dda4dce1b1.js.map
