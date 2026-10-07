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
import { n as s, r as c, t as l } from "./asset-urls-46300507968d.js";
import { n as u, t as d } from "./type-2b6dbe275ed6.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `carbon-cycle-anthropogenic-imbalance-v1-7397cb3d9ae3.json`,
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
          id: `learningBlock.carbonCycleAnthropogenicImbalance.aria`,
          defaultMessage: `How do emissions and reduced carbon uptake increase atmospheric carbon dioxide?`,
        },
        emissions: {
          id: `learningBlock.carbonCycleAnthropogenicImbalance.emissions`,
          defaultMessage: `Emissions`,
        },
        uptake: {
          id: `learningBlock.carbonCycleAnthropogenicImbalance.uptake`,
          defaultMessage: `Uptake`,
        },
        carbon: {
          id: `learningBlock.carbonCycleAnthropogenicImbalance.carbon`,
          defaultMessage: `CO₂ rises`,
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
            emissions: t.formatMessage(h.emissions),
            uptake: t.formatMessage(h.uptake),
            carbon: t.formatMessage(h.carbon),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as CarbonCycleAnthropogenicImbalanceVisualization };
//# sourceMappingURL=visualization-56e7d94c8bc8.js.map
