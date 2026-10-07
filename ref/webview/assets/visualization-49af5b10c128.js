import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-53cf0131da80.js";
import { n as l, t as u } from "./type-5101f91c02b7.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `sensory-vestibular-rotation-hair-cell-signaling-v1-177a7ea66040.json`,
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
            rotation: t.formatMessage({
              id: `learningBlock.sensoryVestibularRotationHairCellSignaling.label.rotation`,
              defaultMessage: `Head rotation`,
            }),
            fluid: t.formatMessage({
              id: `learningBlock.sensoryVestibularRotationHairCellSignaling.label.fluid`,
              defaultMessage: `Fluid lags`,
            }),
            signal: t.formatMessage({
              id: `learningBlock.sensoryVestibularRotationHairCellSignaling.label.signal`,
              defaultMessage: `Balance signal`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.sensoryVestibularRotationHairCellSignaling.ariaLabel`,
            defaultMessage: `Head rotation moves a semicircular canal while its fluid initially lags, bending vestibular hair cells and sending a balance-related sensory signal toward the brain.`,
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
//# sourceMappingURL=visualization-49af5b10c128.js.map
