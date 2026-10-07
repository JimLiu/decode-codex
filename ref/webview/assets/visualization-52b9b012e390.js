import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-f93b24b63058.js";
import { n as u, t as d } from "./type-456585d3a920.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacterial-biofilm-formation-and-matrix-v1-97d2dc5b5720.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = {
        freeCells: t({
          id: `learningBlock.bacterialBiofilmFormationAndMatrix.label.freeCells`,
          defaultMessage: `Free cells`,
        }),
        attach: t({
          id: `learningBlock.bacterialBiofilmFormationAndMatrix.label.attach`,
          defaultMessage: `Attach`,
        }),
        matrix: t({
          id: `learningBlock.bacterialBiofilmFormationAndMatrix.label.matrix`,
          defaultMessage: `Matrix`,
        }),
        surface: t({
          id: `learningBlock.bacterialBiofilmFormationAndMatrix.label.surface`,
          defaultMessage: `Surface`,
        }),
        aria: t({
          id: `learningBlock.bacterialBiofilmFormationAndMatrix.aria`,
          defaultMessage: `Three initially separate bacterial cells continuously approach one surface, attach together, and become surrounded by an extracellular matrix that changes their collective exposure to the surrounding environment.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            freeCells: t.formatMessage(h.freeCells),
            attach: t.formatMessage(h.attach),
            matrix: t.formatMessage(h.matrix),
            surface: t.formatMessage(h.surface),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacterialBiofilmFormationAndMatrixVisualization };
//# sourceMappingURL=visualization-52b9b012e390.js.map
