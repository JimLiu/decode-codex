import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, t as c } from "./type-4b69eb2051a2.js";
var l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      a(),
      c(),
      (l = i()),
      (u = new URL(
        `` +
          new URL(
            `photosynthesis-calvin-cycle-carbon-accounting-v1-d0a35dc1caaf.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        ariaLabel: {
          id: `learningBlock.photosynthesisCalvinCycleCarbonAccounting.ariaLabel`,
          defaultMessage: `Three carbon dioxide molecules enter the Calvin cycle and yield six three-carbon 3-PGA and then six G3P; one G3P exits, five G3P regenerate RuBP, and the complete accounting requires nine ATP and six NADPH.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            carbonDioxide: `3 CO₂`,
            rubp: `RuBP`,
            pga: `6 3-PGA`,
            allG3p: `6 G3P`,
            exportG3p: `1 G3P`,
            recycledG3p: `5 G3P`,
            atp: `9 ATP`,
            nadph: `6 NADPH`,
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-929f46543577.js.map
