import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-4ccd6d7b7174.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `phosphorylation-cascade-activation-v1-7948e6f4d68d.json`,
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
            kinases: t.formatMessage({
              id: `learningBlock.phosphorylationCascadeActivation.kinases`,
              defaultMessage: `Kinases`,
            }),
            atp: `ATP`,
            response: t.formatMessage({
              id: `learningBlock.phosphorylationCascadeActivation.response`,
              defaultMessage: `Response`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.phosphorylationCascadeActivation.ariaLabel`,
            defaultMessage: `Phosphorylation cascade animation: three separate ATP-derived phosphates activate three protein kinases one after another, and the last activated kinase turns on the downstream response.`,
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
//# sourceMappingURL=visualization-33a30f9919eb.js.map
