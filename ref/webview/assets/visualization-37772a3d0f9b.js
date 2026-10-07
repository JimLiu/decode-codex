import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-53cf0131da80.js";
import { n as l, t as u } from "./type-9870c8ab5420.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `sensory-auditory-hair-cell-transduction-v1-88aca6f4003e.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      c(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            sound: t.formatMessage({
              id: `learningBlock.sensoryAuditoryHairCellTransduction.label.sound`,
              defaultMessage: `Sound`,
            }),
            hair: t.formatMessage({
              id: `learningBlock.sensoryAuditoryHairCellTransduction.label.hair`,
              defaultMessage: `Hair cells`,
            }),
            nerve: t.formatMessage({
              id: `learningBlock.sensoryAuditoryHairCellTransduction.label.nerve`,
              defaultMessage: `Auditory nerve`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.sensoryAuditoryHairCellTransduction.ariaLabel`,
            defaultMessage: `Sound enters the ear, deflects cochlear hair bundles, and produces a traveling auditory-nerve signal toward the brain.`,
          });
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: i,
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-37772a3d0f9b.js.map
