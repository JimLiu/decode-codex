import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-ffe400528963.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `calcium-second-messenger-relay-v1-2507caa72074.json`,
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
            ip3: `IP₃`,
            calcium: `Ca²⁺`,
            response: t.formatMessage({
              id: `learningBlock.calciumSecondMessengerRelay.response`,
              defaultMessage: `Response`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.calciumSecondMessengerRelay.ariaLabel`,
            defaultMessage: `Calcium second-messenger animation: receptor signaling produces intracellular IP3, IP3 opens an endoplasmic-reticulum channel, previously stored calcium ions enter the cytoplasm, and a calcium-sensitive response activates.`,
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
//# sourceMappingURL=visualization-8c98d67bfced.js.map
