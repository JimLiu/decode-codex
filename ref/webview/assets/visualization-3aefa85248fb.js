import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-93747a3369c7.js";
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
            `helper-t-cell-coordinates-adaptive-immunity-v1-d0d826105931.json`,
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
            id: `learningBlock.pathogensAndImmuneDefense.helperTCellCoordinatesAdaptiveImmunity.ariaLabel`,
            defaultMessage: `How can helper T cells coordinate B-cell and cytotoxic-T-cell responses? Explain that activated helper T cells coordinate both antibody-producing B-cell responses and cell-mediated cytotoxic T-cell responses through targeted signaling.`,
          }),
          mode: `animated`,
          textReplacements: {
            helper: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.helperTCellCoordinatesAdaptiveImmunity.label.helper`,
              defaultMessage: `Helper T`,
            }),
            bCell: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.helperTCellCoordinatesAdaptiveImmunity.label.bCell`,
              defaultMessage: `B cell`,
            }),
            cdEight: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.helperTCellCoordinatesAdaptiveImmunity.label.cdEight`,
              defaultMessage: `CD8 T`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as HelperTCellCoordinatesAdaptiveImmunityVisualization };
//# sourceMappingURL=visualization-3aefa85248fb.js.map
