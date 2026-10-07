import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-d74c69b35ab6.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `sensory-adaptation-phasic-tonic-receptors-v1-571386d4edbd.json`,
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
            constant: t.formatMessage({
              id: `learningBlock.sensoryAdaptationPhasicTonicReceptors.label.constant`,
              defaultMessage: `Constant stimulus`,
            }),
            rapid: t.formatMessage({
              id: `learningBlock.sensoryAdaptationPhasicTonicReceptors.label.rapid`,
              defaultMessage: `Rapid adaptation`,
            }),
            slow: t.formatMessage({
              id: `learningBlock.sensoryAdaptationPhasicTonicReceptors.label.slow`,
              defaultMessage: `Slow adaptation`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.sensoryAdaptationPhasicTonicReceptors.ariaLabel`,
            defaultMessage: `During the same constant stimulus, a rapidly adapting receptor fires mainly at onset while a slowly adapting receptor keeps firing.`,
          });
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: i,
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
//# sourceMappingURL=visualization-a307b5b0f62b.js.map
