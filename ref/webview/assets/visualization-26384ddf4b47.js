import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-de74772d014d.js";
import { n as c, t as l } from "./type-73b3d9f0adfb.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-systemic-blood-pressure-gradient-v1-8ad652faa7f8.json`,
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
      id: `learningBlock.animalSystemicBloodPressureGradient.aria`,
      defaultMessage: `Systemic blood-pressure gradient: a connected route leads from the heart through an artery, narrow resistance arteriole, capillary, and vein; pressure starts high in the artery, drops most steeply across the arteriole, and remains low through capillaries and veins.`,
    }),
    mode: `static`,
    textReplacements: {
      artery: t.formatMessage({
        id: `learningBlock.animalSystemicBloodPressureGradient.label.artery`,
        defaultMessage: `Artery`,
      }),
      arteriole: t.formatMessage({
        id: `learningBlock.animalSystemicBloodPressureGradient.label.arteriole`,
        defaultMessage: `Arteriole`,
      }),
      capillary: t.formatMessage({
        id: `learningBlock.animalSystemicBloodPressureGradient.label.capillary`,
        defaultMessage: `Capillary`,
      }),
      vein: t.formatMessage({
        id: `learningBlock.animalSystemicBloodPressureGradient.label.vein`,
        defaultMessage: `Vein`,
      }),
      pressure: t.formatMessage({
        id: `learningBlock.animalSystemicBloodPressureGradient.label.pressure`,
        defaultMessage: `Pressure`,
      }),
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
export { f as AnimalSystemicBloodPressureGradientVisualization };
//# sourceMappingURL=visualization-26384ddf4b47.js.map
