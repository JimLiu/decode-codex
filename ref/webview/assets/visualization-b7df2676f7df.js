import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-53cf0131da80.js";
import { n as l, t as u } from "./type-66bccf0a3d32.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `sensory-receptor-potential-threshold-v1-90b04f0bd0e7.json`,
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
            subthreshold: t.formatMessage({
              id: `learningBlock.sensoryReceptorPotentialThreshold.label.subthreshold`,
              defaultMessage: `Below threshold`,
            }),
            suprathreshold: t.formatMessage({
              id: `learningBlock.sensoryReceptorPotentialThreshold.label.suprathreshold`,
              defaultMessage: `Threshold reached`,
            }),
            threshold: t.formatMessage({
              id: `learningBlock.sensoryReceptorPotentialThreshold.label.threshold`,
              defaultMessage: `Same firing threshold`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.sensoryReceptorPotentialThreshold.ariaLabel`,
            defaultMessage: `A weak stimulus produces a graded receptor potential below threshold and no nerve impulses; a stronger stimulus crosses the same threshold and initiates equal-height sensory action potentials.`,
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
//# sourceMappingURL=visualization-b7df2676f7df.js.map
