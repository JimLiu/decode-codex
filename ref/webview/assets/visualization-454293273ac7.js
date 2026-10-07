import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-de74772d014d.js";
import { n as c, t as l } from "./type-5e4bde0a90b5.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-hemoglobin-oxygen-loading-unloading-v1-f56d9f7c8eb5.json`,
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
      id: `learningBlock.animalHemoglobinOxygenLoadingUnloading.aria`,
      defaultMessage: `Hemoglobin oxygen-transport animation: oxygen moves from lung air onto one red blood cell, that same cell remains inside the blood vessel while traveling to body tissue, and the oxygen leaves the cell for the tissue.`,
    }),
    mode: `animated`,
    textReplacements: {
      lungs: t.formatMessage({
        id: `learningBlock.animalHemoglobinOxygenLoadingUnloading.label.lungs`,
        defaultMessage: `Lungs`,
      }),
      tissue: t.formatMessage({
        id: `learningBlock.animalHemoglobinOxygenLoadingUnloading.label.tissue`,
        defaultMessage: `Tissue`,
      }),
      hemoglobin: `Hb`,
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
export { f as AnimalHemoglobinOxygenLoadingUnloadingVisualization };
//# sourceMappingURL=visualization-454293273ac7.js.map
