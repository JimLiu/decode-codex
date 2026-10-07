import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-53cf0131da80.js";
import { n as l, t as u } from "./type-435abf75f508.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `sensory-cochlear-tonotopic-pitch-mapping-v1-dc5196c3d2ee.json`,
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
            high: t.formatMessage({
              id: `learningBlock.sensoryCochlearTonotopicPitchMapping.label.high`,
              defaultMessage: `High pitch`,
            }),
            low: t.formatMessage({
              id: `learningBlock.sensoryCochlearTonotopicPitchMapping.label.low`,
              defaultMessage: `Low pitch`,
            }),
            base: t.formatMessage({
              id: `learningBlock.sensoryCochlearTonotopicPitchMapping.label.base`,
              defaultMessage: `Base`,
            }),
            apex: t.formatMessage({
              id: `learningBlock.sensoryCochlearTonotopicPitchMapping.label.apex`,
              defaultMessage: `Apex`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.sensoryCochlearTonotopicPitchMapping.ariaLabel`,
            defaultMessage: `High-frequency sounds activate hair cells near the narrow stiff base of the cochlea, while low-frequency sounds activate hair cells near the wider flexible apex, forming a place-based pitch map.`,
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
//# sourceMappingURL=visualization-d8e438e12b9d.js.map
