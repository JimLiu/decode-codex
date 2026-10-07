import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-056b02527aad.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `signaling-pathway-termination-v1-fe6ecc8c18d8.json`,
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
            signalOn: t.formatMessage({
              id: `learningBlock.signalingPathwayTermination.signalOn`,
              defaultMessage: `Signal on`,
            }),
            signalEnds: t.formatMessage({
              id: `learningBlock.signalingPathwayTermination.signalEnds`,
              defaultMessage: `Signal ends`,
            }),
            phosphatase: t.formatMessage({
              id: `learningBlock.signalingPathwayTermination.phosphatase`,
              defaultMessage: `Phosphatase`,
            }),
            responseOn: t.formatMessage({
              id: `learningBlock.signalingPathwayTermination.responseOn`,
              defaultMessage: `Response on`,
            }),
            responseOff: t.formatMessage({
              id: `learningBlock.signalingPathwayTermination.responseOff`,
              defaultMessage: `Response off`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.signalingPathwayTermination.ariaLabel`,
            defaultMessage: `Signaling-termination animation: an active signal and cellular response begin together, the bound extracellular ligand dissociates, a phosphatase removes the kinase's existing phosphate, and the dependent response turns off.`,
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
export { d as Visualization };
//# sourceMappingURL=visualization-cc62df3c90f2.js.map
