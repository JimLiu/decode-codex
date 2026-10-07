import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-71af11eb5df9.js";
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
            `mendelian-autosomal-versus-x-linked-pedigree-transmission-v1-d79b8d2859f4.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.mendelianAutosomalVersusXLinkedPedigreeTransmission.ariaLabel`,
            defaultMessage: `Pedigree comparison: an affected autosomal dominant Aa father may transmit the trait to a son, whereas an affected X-linked recessive X-a-Y father gives his Y chromosome to sons and his affected X chromosome to daughters, so father-to-son X-linked transmission cannot occur.`,
          }),
          i = {
            autosomal: t.formatMessage({
              id: `learningBlock.mendelianAutosomalVersusXLinkedPedigreeTransmission.autosomal`,
              defaultMessage: `Autosomal`,
            }),
            xLinked: t.formatMessage({
              id: `learningBlock.mendelianAutosomalVersusXLinkedPedigreeTransmission.xLinked`,
              defaultMessage: `X-linked`,
            }),
            autosomalFather: `Aa`,
            autosomalMother: `aa`,
            autosomalSon: `Aa`,
            autosomalDaughter: `aa`,
            xLinkedFather: `XᵃY`,
            xLinkedMother: `XᴬXᴬ`,
            xLinkedSon: `XᴬY`,
            xLinkedDaughter: `XᴬXᵃ`,
            autosomalTransmission: t.formatMessage({
              id: `learningBlock.mendelianAutosomalVersusXLinkedPedigreeTransmission.autosomalTransmission`,
              defaultMessage: `Father → son`,
            }),
            xLinkedTransmission: t.formatMessage({
              id: `learningBlock.mendelianAutosomalVersusXLinkedPedigreeTransmission.xLinkedTransmission`,
              defaultMessage: `No father`,
            }),
            xLinkedOutcome: t.formatMessage({
              id: `learningBlock.mendelianAutosomalVersusXLinkedPedigreeTransmission.xLinkedOutcome`,
              defaultMessage: `→ son`,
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
//# sourceMappingURL=visualization-4bc02916db5f.js.map
