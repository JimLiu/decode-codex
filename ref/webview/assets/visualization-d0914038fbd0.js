import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-17e25ff46a6a.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `biological-outlier-effects-on-mean-and-median-v1-ae48a1b0dd3d.json`,
        import.meta.url,
      ).href;
  }))();
}
function u({ presentationMode: e }) {
  let t = n(),
    r = {
      mean: t.formatMessage({
        defaultMessage: `Mean`,
        id: `learningBlock.biologicalOutlierEffectsOnMeanAndMedian.mean`,
      }),
      median: t.formatMessage({
        defaultMessage: `Median`,
        id: `learningBlock.biologicalOutlierEffectsOnMeanAndMedian.median`,
      }),
      outlier: t.formatMessage({
        defaultMessage: `Outlier`,
        id: `learningBlock.biologicalOutlierEffectsOnMeanAndMedian.outlier`,
      }),
    };
  return (0, d.jsx)(a, {
    animationUrl: c,
    ariaLabel: t.formatMessage({
      defaultMessage: `One unusually large biological observation enters a fixed measurement plot, shifting the arithmetic mean toward the outlier while the sample median and every original observation remain unchanged.`,
      id: `learningBlock.biologicalOutlierEffectsOnMeanAndMedian.ariaLabel`,
    }),
    mode: `animated`,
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
export { u as BiologicalOutlierEffectsOnMeanAndMedianVisualization };
//# sourceMappingURL=visualization-d0914038fbd0.js.map
