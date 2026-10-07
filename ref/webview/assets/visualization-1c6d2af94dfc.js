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
import { n as s, r as c, t as l } from "./asset-urls-1d42b581ac8f.js";
import { n as u, t as d } from "./type-191aa237339d.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `citric-acid-cycle-carbon-and-carriers-v1-e00ed4b44621.json`,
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
          id: `learningBlock.citricAcidCycleCarbonAndCarriers.aria`,
          defaultMessage: `Citric acid cycle in the mitochondrial matrix: two two-carbon acetyl groups drive two turns per glucose, releasing four carbon dioxide and producing six NADH, two FADH2, and two ATP or GTP; oxygen is not directly consumed.`,
        },
        twoTurns: {
          id: `learningBlock.citricAcidCycleCarbonAndCarriers.twoTurns`,
          defaultMessage: `2 turns`,
        },
        acetyl: {
          id: `learningBlock.citricAcidCycleCarbonAndCarriers.acetyl`,
          defaultMessage: `2 acetyl-CoA`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            twoTurns: t.formatMessage(h.twoTurns),
            acetyl: t.formatMessage(h.acetyl),
            carbonDioxide: `4 CO₂`,
            carriers: `6 NADH + 2 FADH₂`,
            atp: `2 ATP`,
          };
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: n,
        });
      }));
  }))();
}
_();
export { g as CitricAcidCycleCarbonAndCarriersVisualization };
//# sourceMappingURL=visualization-1c6d2af94dfc.js.map
