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
import { n as u, t as d } from "./type-97671b1f6834.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `active-habitat-restoration-population-recovery-v1-3984d363ab94.json`,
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
          id: `learningBlock.activeHabitatRestorationPopulationRecovery.aria`,
          defaultMessage: `How can deliberate habitat restoration support recovery of a reduced native population?`,
        },
        degraded: {
          id: `learningBlock.activeHabitatRestorationPopulationRecovery.degraded`,
          defaultMessage: `Degraded`,
        },
        planting: {
          id: `learningBlock.activeHabitatRestorationPopulationRecovery.planting`,
          defaultMessage: `Planting`,
        },
        recovery: {
          id: `learningBlock.activeHabitatRestorationPopulationRecovery.recovery`,
          defaultMessage: `Recovery`,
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
            degraded: t.formatMessage(h.degraded),
            planting: t.formatMessage(h.planting),
            recovery: t.formatMessage(h.recovery),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as ActiveHabitatRestorationPopulationRecoveryVisualization };
//# sourceMappingURL=visualization-a7d378c96bea.js.map
