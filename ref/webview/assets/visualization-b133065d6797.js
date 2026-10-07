import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-3ffcf202f4bc.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `image-icon-seedling-v1@3x-b5829a7e9c33.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (l(),
      (u = c.slice(0, c.lastIndexOf(`/`) + 1)),
      (d = { "image-icon-seedling-v1@3x.webp": c }));
  }))();
}
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(
        `biological-random-sampling-and-selection-bias-v1-647aae6b6068.json`,
        import.meta.url,
      ).href;
  }))();
}
function h({ presentationMode: e }) {
  let t = n(),
    r = {
      population: t.formatMessage({
        defaultMessage: `Population`,
        id: `learningBlock.biologicalRandomSamplingAndSelectionBias.population`,
      }),
      biasedSample: t.formatMessage({
        defaultMessage: `Biased sample`,
        id: `learningBlock.biologicalRandomSamplingAndSelectionBias.biasedSample`,
      }),
      randomSample: t.formatMessage({
        defaultMessage: `Random sample`,
        id: `learningBlock.biologicalRandomSamplingAndSelectionBias.randomSample`,
      }),
    };
  return (0, g.jsx)(a, {
    animationUrl: p,
    assetsPath: u,
    imageAssetUrls: d,
    ariaLabel: t.formatMessage({
      defaultMessage: `Compare a convenience sample that excludes a biological population subgroup with a chance-selected sample that includes both subgroups without guaranteeing perfectly matched proportions.`,
      id: `learningBlock.biologicalRandomSamplingAndSelectionBias.ariaLabel`,
    }),
    mode: `animated`,
    textReplacements: r,
    thumbnailAssetKey: o.thumbnailAssetKey,
    presentationMode: e,
  });
}
var g;
function _() {
  return (_ = e(() => {
    (t(), f(), i(), s(), m(), (g = r()));
  }))();
}
_();
export { h as BiologicalRandomSamplingAndSelectionBiasVisualization };
//# sourceMappingURL=visualization-b133065d6797.js.map
