import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-53cf0131da80.js";
import { n as l, t as u } from "./type-c00f95c080db.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `sensory-stimulus-intensity-frequency-coding-v1-17948ae26d23.json`,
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
            weak: t.formatMessage({
              id: `learningBlock.sensoryStimulusIntensityFrequencyCoding.label.weak`,
              defaultMessage: `Weak stimulus`,
            }),
            strong: t.formatMessage({
              id: `learningBlock.sensoryStimulusIntensityFrequencyCoding.label.strong`,
              defaultMessage: `Strong stimulus`,
            }),
            equal: t.formatMessage({
              id: `learningBlock.sensoryStimulusIntensityFrequencyCoding.label.equal`,
              defaultMessage: `Same spike height`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.sensoryStimulusIntensityFrequencyCoding.ariaLabel`,
            defaultMessage: `A weak stimulus produces fewer action potentials while a strong stimulus produces more frequent action potentials of exactly the same height.`,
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
//# sourceMappingURL=visualization-b4a13a8d884b.js.map
