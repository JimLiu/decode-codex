import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-53cf0131da80.js";
import { n as l, t as u } from "./type-d2beaf09ff5a.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `sensory-visual-retina-cortex-pathway-v1-db56b7c31ffa.json`,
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
            retina: t.formatMessage({
              id: `learningBlock.sensoryVisualRetinaCortexPathway.label.retina`,
              defaultMessage: `Retina`,
            }),
            relay: t.formatMessage({
              id: `learningBlock.sensoryVisualRetinaCortexPathway.label.relay`,
              defaultMessage: `Thalamic relay`,
            }),
            cortex: t.formatMessage({
              id: `learningBlock.sensoryVisualRetinaCortexPathway.label.cortex`,
              defaultMessage: `Visual cortex`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.sensoryVisualRetinaCortexPathway.ariaLabel`,
            defaultMessage: `Light activates the retina, and a sensory signal travels through the optic nerve and thalamic relay to visual cortex.`,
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
//# sourceMappingURL=visualization-9f6825d90fa9.js.map
