import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-72787eb264c0.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `phosphorylation-cascade-architecture-v1-feb11e1246dc.json`,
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
              id: `learningBlock.phosphorylationCascadeArchitecture.kinases`,
              defaultMessage: `Kinases`,
            }),
            atpAdp: `ATP → ADP`,
            phosphatase: t.formatMessage({
              id: `learningBlock.phosphorylationCascadeArchitecture.phosphatase`,
              defaultMessage: `Phosphatase`,
            }),
            response: t.formatMessage({
              id: `learningBlock.phosphorylationCascadeArchitecture.response`,
              defaultMessage: `Response`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.phosphorylationCascadeArchitecture.ariaLabel`,
            defaultMessage: `Phosphorylation cascade architecture: an activated receptor feeds three ordered protein kinases, each phosphorylation uses a separate ATP-derived phosphate, a phosphatase removes phosphate, and the final kinase activates a response.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as Visualization };
//# sourceMappingURL=visualization-64c50dc3b0ba.js.map
