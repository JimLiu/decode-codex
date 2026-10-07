import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-ecf6f560f3a3.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `animal-systemic-capillary-tissue-exchange-v1-632fdb3c333f.json`,
        import.meta.url,
      ).href;
  }))();
}
function u({ presentationMode: e }) {
  let t = n();
  return (0, d.jsx)(a, {
    animationUrl: c,
    ariaLabel: t.formatMessage({
      id: `learningBlock.animalSystemicCapillaryTissueExchange.aria`,
      defaultMessage: `Animated systemic capillary exchange: oxygen-rich blood brings oxygen and absorbed food nutrients to a body cell, carbon dioxide produced by the cell returns into the blood, and the same blood becomes oxygen-poor at the tissue.`,
    }),
    mode: `animated`,
    textReplacements: {
      cargo: t.formatMessage({
        id: `learningBlock.animalSystemicCapillaryTissueExchange.label.cargo`,
        defaultMessage: `O₂ + food`,
      }),
      cells: t.formatMessage({
        id: `learningBlock.animalSystemicCapillaryTissueExchange.label.cells`,
        defaultMessage: `Cells`,
      }),
      waste: `CO₂`,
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
export { u as AnimalSystemicCapillaryTissueExchangeVisualization };
//# sourceMappingURL=visualization-dbd84d979bb5.js.map
