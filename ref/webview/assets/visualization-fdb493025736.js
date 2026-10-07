import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-a29ff7456296.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `biological-dose-response-and-saturation-v1-3299a54e647b.json`,
        import.meta.url,
      ).href;
  }))();
}
function u({ presentationMode: e }) {
  let t = n(),
    r = {
      response: t.formatMessage({
        defaultMessage: `Response`,
        id: `learningBlock.biologicalDoseResponseAndSaturation.response`,
      }),
      plateau: t.formatMessage({
        defaultMessage: `Plateau`,
        id: `learningBlock.biologicalDoseResponseAndSaturation.plateau`,
      }),
      halfMaximum: t.formatMessage({
        defaultMessage: `½ max`,
        id: `learningBlock.biologicalDoseResponseAndSaturation.halfMaximum`,
      }),
      dose: t.formatMessage({
        defaultMessage: `Dose`,
        id: `learningBlock.biologicalDoseResponseAndSaturation.dose`,
      }),
    };
  return (0, d.jsx)(a, {
    animationUrl: c,
    ariaLabel: t.formatMessage({
      defaultMessage: `As treatment concentration increases, the biological response rises rapidly, passes its half-maximum reference, and approaches a limiting plateau with progressively smaller response gains.`,
      id: `learningBlock.biologicalDoseResponseAndSaturation.ariaLabel`,
    }),
    mode: `static`,
    textReplacements: r,
    thumbnailAssetKey: o.thumbnailAssetKey,
    presentationMode: e,
  });
}
var d;
function f() {
  return (f = e(() => {
    (t(), i(), s(), l(), (d = r()));
  }))();
}
f();
export { u as BiologicalDoseResponseAndSaturationVisualization };
//# sourceMappingURL=visualization-fdb493025736.js.map
