import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-cd97efba78f5.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `myelinated-versus-unmyelinated-conduction-v1-e6a522544572.json`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      s(),
      l(),
      (u = r()),
      (d = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            unmyelinated: t.formatMessage({
              id: `learningBlock.myelinatedVersusUnmyelinatedConduction.label.unmyelinated`,
              defaultMessage: `Without myelin`,
            }),
            myelinated: t.formatMessage({
              id: `learningBlock.myelinatedVersusUnmyelinatedConduction.label.myelinated`,
              defaultMessage: `With myelin`,
            }),
            nodes: t.formatMessage({
              id: `learningBlock.myelinatedVersusUnmyelinatedConduction.label.nodes`,
              defaultMessage: `Nodes`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.myelinatedVersusUnmyelinatedConduction.ariaLabel`,
            defaultMessage: `Equal-length axons carry equal-sized signals. The unmyelinated signal advances continuously, while the myelinated signal reaches exposed nodes and the endpoint sooner.`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as MyelinatedVersusUnmyelinatedConductionVisualization };
//# sourceMappingURL=visualization-63c5156cec1c.js.map
