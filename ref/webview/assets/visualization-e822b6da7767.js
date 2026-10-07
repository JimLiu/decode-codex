import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-de9b7676d06f.js";
import { n as c, t as l } from "./type-8bfdf3eae073.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-insect-tracheal-gas-delivery-v1-76ce43db8c97.json`,
        import.meta.url,
      ).href;
  }))();
}
function f({ presentationMode: e }) {
  let t = n();
  return (0, p.jsx)(a, {
    animationUrl: u,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.animalInsectTrachealGasDelivery.aria`,
      defaultMessage: `Animated insect respiration: one oxygen marker enters a spiracle, follows branching air-filled tracheae and a fine tracheole, and reaches a body cell directly without entering blood or hemolymph.`,
    }),
    mode: `animated`,
    textReplacements: {
      spiracle: t.formatMessage({
        id: `learningBlock.animalInsectTrachealGasDelivery.label.spiracle`,
        defaultMessage: `Spiracle`,
      }),
      airTubes: t.formatMessage({
        id: `learningBlock.animalInsectTrachealGasDelivery.label.airTubes`,
        defaultMessage: `Air tubes`,
      }),
      cells: t.formatMessage({
        id: `learningBlock.animalInsectTrachealGasDelivery.label.cells`,
        defaultMessage: `Cells`,
      }),
      oxygen: `O₂`,
    },
    thumbnailAssetKey: c.thumbnailAssetKey,
    presentationMode: e,
  });
}
var p;
function m() {
  return (m = e(() => {
    (s(), t(), i(), l(), d(), (p = r()));
  }))();
}
m();
export { f as AnimalInsectTrachealGasDeliveryVisualization };
//# sourceMappingURL=visualization-e822b6da7767.js.map
