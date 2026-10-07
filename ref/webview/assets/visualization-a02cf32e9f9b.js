import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-b5c2097cd130.js";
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
            `b-cell-plasma-cell-antibody-secretion-v1-d44c226f2dd6.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.pathogensAndImmuneDefense.bCellPlasmaCellAntibodySecretion.ariaLabel`,
            defaultMessage: `How does an activated B cell produce protective antibodies? Connect antigen-specific B-cell activation to plasma-cell differentiation and secretion of antibodies with the same recognition specificity.`,
          }),
          mode: `animated`,
          textReplacements: {
            bCell: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.bCellPlasmaCellAntibodySecretion.label.bCell`,
              defaultMessage: `B cell`,
            }),
            plasma: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.bCellPlasmaCellAntibodySecretion.label.plasma`,
              defaultMessage: `Plasma`,
            }),
            antibodies: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.bCellPlasmaCellAntibodySecretion.label.antibodies`,
              defaultMessage: `Antibodies`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as BCellPlasmaCellAntibodySecretionVisualization };
//# sourceMappingURL=visualization-a02cf32e9f9b.js.map
