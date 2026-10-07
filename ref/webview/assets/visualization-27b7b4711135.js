import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-7f485f3fde6f.js";
import { n as c, t as l } from "./type-81058b95054b.js";
import { n as u, t as d } from "./early-earth-v1@3x-1d4cfd1b5f30.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `early-earth-prebiotic-environments-v1-5ff7366d34dd.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (s(),
      t(),
      i(),
      l(),
      u(),
      p(),
      (m = r()),
      (h = new URL(`.`, new URL(d, import.meta.url)).href),
      (g = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.originOfLife.earlyEarthPrebioticEnvironments.aria`,
            defaultMessage: `Plausible early-Earth environments include energy-rich surface settings and hydrothermal vents on a planet with little free atmospheric oxygen; the actual origin setting remains uncertain.`,
          });
        return (0, m.jsx)(a, {
          animationUrl: f,
          assetsPath: h,
          imageAssetUrls: o,
          ariaLabel: r,
          mode: `static`,
          textReplacements: {
            settings: t.formatMessage({
              id: `learningBlock.originOfLife.earlyEarthPrebioticEnvironments.settings`,
              defaultMessage: `Plausible settings`,
            }),
            surface: t.formatMessage({
              id: `learningBlock.originOfLife.earlyEarthPrebioticEnvironments.surface`,
              defaultMessage: `Surface`,
            }),
            vent: t.formatMessage({
              id: `learningBlock.originOfLife.earlyEarthPrebioticEnvironments.vent`,
              defaultMessage: `Vent`,
            }),
            lowOxygen: t.formatMessage({
              id: `learningBlock.originOfLife.earlyEarthPrebioticEnvironments.lowOxygen`,
              defaultMessage: `Low O₂`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as Visualization };
//# sourceMappingURL=visualization-27b7b4711135.js.map
