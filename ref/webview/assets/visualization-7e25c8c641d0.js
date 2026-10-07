import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-46ee491c27f6.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `animal-intestinal-folds-villi-and-microvilli-v1-e4b1c4849ad1.json`,
        import.meta.url,
      ).href;
  }))();
}
function u({ presentationMode: e }) {
  let t = n();
  return (0, d.jsx)(a, {
    animationUrl: c,
    ariaLabel: t.formatMessage({
      id: `learningBlock.animalIntestinalFoldsVilliAndMicrovilli.aria`,
      defaultMessage: `Intestinal absorption-surface comparison: broad folds carry many finger-like villi, and one villus epithelial cell bears a dense brush border of microvilli, so the three nested structural scales together increase the surface available for nutrient absorption.`,
    }),
    mode: `static`,
    textReplacements: {
      folds: t.formatMessage({
        id: `learningBlock.animalIntestinalFoldsVilliAndMicrovilli.label.folds`,
        defaultMessage: `Folds`,
      }),
      villi: t.formatMessage({
        id: `learningBlock.animalIntestinalFoldsVilliAndMicrovilli.label.villi`,
        defaultMessage: `Villi`,
      }),
      microvilli: t.formatMessage({
        id: `learningBlock.animalIntestinalFoldsVilliAndMicrovilli.label.microvilli`,
        defaultMessage: `Microvilli`,
      }),
      surface: t.formatMessage({
        id: `learningBlock.animalIntestinalFoldsVilliAndMicrovilli.label.surface`,
        defaultMessage: `More surface`,
      }),
    },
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
export { u as AnimalIntestinalFoldsVilliAndMicrovilliVisualization };
//# sourceMappingURL=visualization-7e25c8c641d0.js.map
