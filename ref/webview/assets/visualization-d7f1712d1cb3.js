import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-53cf0131da80.js";
import { n as l, t as u } from "./type-f189b0c0b4a3.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `sensory-olfactory-direct-cortical-pathway-v1-4fd15345b521.json`,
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
            odor: t.formatMessage({
              id: `learningBlock.sensoryOlfactoryDirectCorticalPathway.label.odor`,
              defaultMessage: `Odor molecule`,
            }),
            bulb: t.formatMessage({
              id: `learningBlock.sensoryOlfactoryDirectCorticalPathway.label.bulb`,
              defaultMessage: `Olfactory bulb`,
            }),
            cortex: t.formatMessage({
              id: `learningBlock.sensoryOlfactoryDirectCorticalPathway.label.cortex`,
              defaultMessage: `Olfactory cortex`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.sensoryOlfactoryDirectCorticalPathway.ariaLabel`,
            defaultMessage: `An odor molecule activates an olfactory receptor; the sensory signal travels through the olfactory bulb to primary olfactory cortex without an obligatory initial thalamic relay.`,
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
//# sourceMappingURL=visualization-d7f1712d1cb3.js.map
