import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-8b3293eb3b2f.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `biological-measurement-accuracy-and-precision-v1-afcb4bae5545.json`,
        import.meta.url,
      ).href;
  }))();
}
function u({ presentationMode: e }) {
  let t = n(),
    r = {
      reference: t.formatMessage({
        defaultMessage: `Target`,
        id: `learningBlock.biologicalMeasurementAccuracyAndPrecision.reference`,
      }),
      precise: t.formatMessage({
        defaultMessage: `Precise`,
        id: `learningBlock.biologicalMeasurementAccuracyAndPrecision.precise`,
      }),
      accurate: t.formatMessage({
        defaultMessage: `Accurate`,
        id: `learningBlock.biologicalMeasurementAccuracyAndPrecision.accurate`,
      }),
    };
  return (0, d.jsx)(a, {
    animationUrl: c,
    ariaLabel: t.formatMessage({
      defaultMessage: `Distinguish measurement precision, the closeness of repeated results to one another, from accuracy, the closeness of those results to the reference value.`,
      id: `learningBlock.biologicalMeasurementAccuracyAndPrecision.ariaLabel`,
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
export { u as BiologicalMeasurementAccuracyAndPrecisionVisualization };
//# sourceMappingURL=visualization-7ab3e056a619.js.map
