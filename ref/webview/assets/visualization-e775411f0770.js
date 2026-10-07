import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-53cf0131da80.js";
import { n as l, t as u } from "./type-6afae062f026.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `sensory-visual-rods-cones-light-sensitivity-v1-d72e27feca8a.json`,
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
            rods: t.formatMessage({
              id: `learningBlock.sensoryVisualRodsConesLightSensitivity.label.rods`,
              defaultMessage: `Dim light · rods`,
            }),
            cones: t.formatMessage({
              id: `learningBlock.sensoryVisualRodsConesLightSensitivity.label.cones`,
              defaultMessage: `Strong light · cones`,
            }),
            function: t.formatMessage({
              id: `learningBlock.sensoryVisualRodsConesLightSensitivity.label.function`,
              defaultMessage: `Sensitivity / color detail`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.sensoryVisualRodsConesLightSensitivity.ariaLabel`,
            defaultMessage: `In dim light, highly sensitive retinal rods support achromatic vision; in brighter light, retinal cones provide color discrimination and finer visual detail.`,
          });
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: i,
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-e775411f0770.js.map
