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
import { n as s, r as c, t as l } from "./asset-urls-29c805596712.js";
import { n as u, t as d } from "./type-1eaf975bddf6.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `climate-disruption-coral-bleaching-v1-7c3716c4d09c.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.climateDisruptionCoralBleaching.aria`,
          defaultMessage: `How does heat stress cause coral bleaching and threaten reef communities?`,
        },
        healthy: {
          id: `learningBlock.climateDisruptionCoralBleaching.healthy`,
          defaultMessage: `Healthy`,
        },
        heat: {
          id: `learningBlock.climateDisruptionCoralBleaching.heat`,
          defaultMessage: `Heat stress`,
        },
        bleached: {
          id: `learningBlock.climateDisruptionCoralBleaching.bleached`,
          defaultMessage: `Bleached`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            healthy: t.formatMessage(h.healthy),
            heat: t.formatMessage(h.heat),
            bleached: t.formatMessage(h.bleached),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as ClimateDisruptionCoralBleachingVisualization };
//# sourceMappingURL=visualization-9312a7f17193.js.map
