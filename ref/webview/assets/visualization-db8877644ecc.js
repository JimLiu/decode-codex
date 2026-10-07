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
import { n as u, t as d } from "./type-1776f8d89e90.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `sustainable-fisheries-harvest-population-recovery-v1-d2c9b9225245.json`,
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
          id: `learningBlock.sustainableFisheriesHarvestPopulationRecovery.aria`,
          defaultMessage: `How can limiting an excessive fish catch help a depleted fish population recover?`,
        },
        overharvest: {
          id: `learningBlock.sustainableFisheriesHarvestPopulationRecovery.overharvest`,
          defaultMessage: `Overharvest`,
        },
        limitCatch: {
          id: `learningBlock.sustainableFisheriesHarvestPopulationRecovery.limitCatch`,
          defaultMessage: `Limit catch`,
        },
        recovery: {
          id: `learningBlock.sustainableFisheriesHarvestPopulationRecovery.recovery`,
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
            overharvest: t.formatMessage(h.overharvest),
            limitCatch: t.formatMessage(h.limitCatch),
            recovery: t.formatMessage(h.recovery),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as SustainableFisheriesHarvestPopulationRecoveryVisualization };
//# sourceMappingURL=visualization-db8877644ecc.js.map
