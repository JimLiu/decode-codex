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
import { n as s, t as c } from "./type-2042578c6082.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `glycolysis-carbon-and-energy-flow-v1-6f8df301d291.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        aria: {
          id: `learningBlock.glycolysisCarbonAndEnergyFlow.aria`,
          defaultMessage: `Glycolysis in the cytosol: one six-carbon glucose invests two ATP, splits into two three-carbon pyruvate, produces four ATP and two NADH, and yields net two ATP per glucose.`,
        },
        glucose: {
          id: `learningBlock.glycolysisCarbonAndEnergyFlow.glucose`,
          defaultMessage: `Glucose (6C)`,
        },
        pyruvate: {
          id: `learningBlock.glycolysisCarbonAndEnergyFlow.pyruvate`,
          defaultMessage: `2 pyruvate (3C)`,
        },
        netAtp: {
          id: `learningBlock.glycolysisCarbonAndEnergyFlow.netAtp`,
          defaultMessage: `net 2 ATP`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            glucose: t.formatMessage(f.glucose),
            pyruvate: t.formatMessage(f.pyruvate),
            invested: `−2 ATP`,
            produced: `+4 ATP`,
            nadh: `2 NADH`,
            netAtp: t.formatMessage(f.netAtp),
          };
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: n,
        });
      }));
  }))();
}
m();
export { p as GlycolysisCarbonAndEnergyFlowVisualization };
//# sourceMappingURL=visualization-56a03810e81c.js.map
