import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-4d9f48837c76.js";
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
            `mendelian-autosomal-recessive-pedigree-carrier-inference-v1-44756b452b3c.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.mendelianAutosomalRecessivePedigreeCarrierInference.ariaLabel`,
            defaultMessage: `Autosomal recessive pedigree inference: an affected aa child must receive one recessive a allele from each unaffected parent, proving that both parents are Aa carriers; an unaffected sibling remains AA or Aa.`,
          }),
          i = {
            initialEvidence: t.formatMessage({
              id: `learningBlock.mendelianAutosomalRecessivePedigreeCarrierInference.initialEvidence`,
              defaultMessage: `Unaffected parents`,
            }),
            traceEvidence: t.formatMessage({
              id: `learningBlock.mendelianAutosomalRecessivePedigreeCarrierInference.traceEvidence`,
              defaultMessage: `Each passed a`,
            }),
            leftParent: `Aa`,
            rightParent: `Aa`,
            affectedChild: `aa`,
            unaffectedSibling: `A_`,
            inference: t.formatMessage({
              id: `learningBlock.mendelianAutosomalRecessivePedigreeCarrierInference.inference`,
              defaultMessage: `Both parents: Aa`,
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
//# sourceMappingURL=visualization-39187fcca6da.js.map
