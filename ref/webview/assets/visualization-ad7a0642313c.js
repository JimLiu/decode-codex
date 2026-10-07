import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-53cf0131da80.js";
import { n as l, t as u } from "./type-c53cdcd511d8.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `sensory-somatotopic-cortical-representation-v1-77831b2183c4.json`,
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
            fingertips: t.formatMessage({
              id: `learningBlock.sensorySomatotopicCorticalRepresentation.label.fingertips`,
              defaultMessage: `Dense fingertips`,
            }),
            cortex: t.formatMessage({
              id: `learningBlock.sensorySomatotopicCorticalRepresentation.label.cortex`,
              defaultMessage: `Cortical map`,
            }),
            allocation: t.formatMessage({
              id: `learningBlock.sensorySomatotopicCorticalRepresentation.label.allocation`,
              defaultMessage: `More receptors, more cortex`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.sensorySomatotopicCorticalRepresentation.ariaLabel`,
            defaultMessage: `Dense fingertip receptors project to a larger somatosensory cortical territory than a less densely innervated skin region, showing that cortical maps reflect sensory receptor density rather than body size.`,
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
//# sourceMappingURL=visualization-ad7a0642313c.js.map
