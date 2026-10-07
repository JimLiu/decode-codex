import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-11a1a8a393bb.js";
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
            `humoral-versus-cell-mediated-immunity-v1-bfd1f7f5dac5.json`,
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
            id: `learningBlock.pathogensAndImmuneDefense.humoralVersusCellMediatedImmunity.ariaLabel`,
            defaultMessage: `How do antibody-mediated and T-cell-mediated defenses target different infections? Distinguish humoral defense against extracellular targets from cell-mediated CD8 T-cell defense against infected host cells while recognizing both as adaptive immunity.`,
          }),
          mode: `static`,
          textReplacements: {
            humoral: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.humoralVersusCellMediatedImmunity.label.humoral`,
              defaultMessage: `Humoral`,
            }),
            bCells: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.humoralVersusCellMediatedImmunity.label.bCells`,
              defaultMessage: `B cells`,
            }),
            cellular: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.humoralVersusCellMediatedImmunity.label.cellular`,
              defaultMessage: `Cellular`,
            }),
            tCells: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.humoralVersusCellMediatedImmunity.label.tCells`,
              defaultMessage: `T cells`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as HumoralVersusCellMediatedImmunityVisualization };
//# sourceMappingURL=visualization-23f85e8a6bc4.js.map
