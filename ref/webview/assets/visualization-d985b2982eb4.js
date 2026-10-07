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
import { n as u, t as d } from "./type-5a5c7e69e977.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `habitat-fragmentation-population-isolation-v1-c48e0a4fe30a.json`,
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
          id: `learningBlock.habitatFragmentationPopulationIsolation.aria`,
          defaultMessage: `Recognizable woodland rabbits occupy one connected forest until land conversion creates a barrier, interrupts their movement route, and isolates smaller rabbit groups on each side.`,
        },
        connected: {
          id: `learningBlock.habitatFragmentationPopulationIsolation.connected`,
          defaultMessage: `Connected`,
        },
        barrier: {
          id: `learningBlock.habitatFragmentationPopulationIsolation.barrier`,
          defaultMessage: `Barrier`,
        },
        isolated: {
          id: `learningBlock.habitatFragmentationPopulationIsolation.isolated`,
          defaultMessage: `Isolated`,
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
            connected: t.formatMessage(h.connected),
            barrier: t.formatMessage(h.barrier),
            isolated: t.formatMessage(h.isolated),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as HabitatFragmentationPopulationIsolationVisualization };
//# sourceMappingURL=visualization-d985b2982eb4.js.map
