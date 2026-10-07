import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7b221e9a12f7.js";
import { n as l, t as u } from "./type-7c1af0bff819.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `neurotransmitter-reuptake-and-clearance-v1-57cf1a7a0c5b.json`,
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
            transmitter: t.formatMessage({
              id: `learningBlock.neurotransmitterReuptakeAndClearance.label.transmitter`,
              defaultMessage: `Transmitter`,
            }),
            reuptake: t.formatMessage({
              id: `learningBlock.neurotransmitterReuptakeAndClearance.label.reuptake`,
              defaultMessage: `Reuptake`,
            }),
            ends: t.formatMessage({
              id: `learningBlock.neurotransmitterReuptakeAndClearance.label.ends`,
              defaultMessage: `Signal ends`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.neurotransmitterReuptakeAndClearance.ariaLabel`,
            defaultMessage: `A neurotransmitter leaves its postsynaptic receptor, travels back into the presynaptic terminal through a reuptake transporter, and the postsynaptic signal ends.`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as NeurotransmitterReuptakeAndClearanceVisualization };
//# sourceMappingURL=visualization-2add81f1dd75.js.map
