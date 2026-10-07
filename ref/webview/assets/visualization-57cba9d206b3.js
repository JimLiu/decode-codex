import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-968519e2786a.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `signal-amplification-cascade-v1-d29206822293.json`,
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
            input: t.formatMessage({
              id: `learningBlock.signalAmplificationCascade.input`,
              defaultMessage: `1 signal`,
            }),
            targets: t.formatMessage({
              id: `learningBlock.signalAmplificationCascade.targets`,
              defaultMessage: `8 targets`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.signalAmplificationCascade.ariaLabel`,
            defaultMessage: `Signal-amplification animation: one extracellular signal activates one receptor, then two, four, and finally eight individually countable downstream targets without creating any additional ligand.`,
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
//# sourceMappingURL=visualization-57cba9d206b3.js.map
