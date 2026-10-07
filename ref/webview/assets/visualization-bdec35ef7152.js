import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-652df7b8cca1.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `animal-artery-vein-capillary-structure-v1-6e645b45050e.json`,
        import.meta.url,
      ).href;
  }))();
}
function u({ presentationMode: e }) {
  let t = n();
  return (0, d.jsx)(a, {
    animationUrl: c,
    ariaLabel: t.formatMessage({
      id: `learningBlock.animalArteryVeinCapillaryStructure.aria`,
      defaultMessage: `Static vessel comparison: an artery has a thick wall and narrower lumen, a vein has a thinner wall, wider lumen, and one-way valve, and a capillary has a thin exchange wall beside a body cell.`,
    }),
    mode: `static`,
    textReplacements: {
      artery: t.formatMessage({
        id: `learningBlock.animalArteryVeinCapillaryStructure.label.artery`,
        defaultMessage: `Artery`,
      }),
      vein: t.formatMessage({
        id: `learningBlock.animalArteryVeinCapillaryStructure.label.vein`,
        defaultMessage: `Vein`,
      }),
      capillary: t.formatMessage({
        id: `learningBlock.animalArteryVeinCapillaryStructure.label.capillary`,
        defaultMessage: `Capillary`,
      }),
      valve: t.formatMessage({
        id: `learningBlock.animalArteryVeinCapillaryStructure.label.valve`,
        defaultMessage: `Valve`,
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
export { u as AnimalArteryVeinCapillaryStructureVisualization };
//# sourceMappingURL=visualization-bdec35ef7152.js.map
