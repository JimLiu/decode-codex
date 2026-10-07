import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-385e9e52f941.js";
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
            `mendelian-x-linked-pedigree-grandfather-to-grandson-transmission-v1-e9f261d1b430.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.mendelianXLinkedPedigreeGrandfatherToGrandsonTransmission.ariaLabel`,
            defaultMessage: `X-linked recessive pedigree: an affected grandfather passes his affected X chromosome to an unaffected carrier daughter, who passes the same X chromosome to an affected grandson; the grandfather's own son receives his Y chromosome and is unaffected. No father passes an X chromosome directly to a son.`,
          }),
          i = {
            affectedGrandfatherStage: t.formatMessage({
              id: `learningBlock.mendelianXLinkedPedigreeGrandfatherToGrandsonTransmission.affectedGrandfatherStage`,
              defaultMessage: `Affected grandfather`,
            }),
            carrierDaughterStage: t.formatMessage({
              id: `learningBlock.mendelianXLinkedPedigreeGrandfatherToGrandsonTransmission.carrierDaughterStage`,
              defaultMessage: `Carrier daughter`,
            }),
            affectedGrandsonStage: t.formatMessage({
              id: `learningBlock.mendelianXLinkedPedigreeGrandfatherToGrandsonTransmission.affectedGrandsonStage`,
              defaultMessage: `Affected grandson`,
            }),
            grandfather: `XᵃY`,
            grandmother: `XᴬXᴬ`,
            carrierDaughter: `XᴬXᵃ`,
            unaffectedPartner: `XᴬY`,
            unaffectedSon: `XᴬY`,
            affectedGrandson: `XᵃY`,
            unaffectedGranddaughter: `XᴬXᴬ`,
            noFatherToSon: t.formatMessage({
              id: `learningBlock.mendelianXLinkedPedigreeGrandfatherToGrandsonTransmission.noFatherToSon`,
              defaultMessage: `No father → son`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-4307eb403be0.js.map
