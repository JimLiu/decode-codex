import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-de74772d014d.js";
import { n as c, t as l } from "./type-8d29529847e2.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-bohr-effect-and-oxygen-unloading-v1-d1c6afc82d09.json`,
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
      id: `learningBlock.animalBohrEffectAndOxygenUnloading.aria`,
      defaultMessage: `Bohr-effect comparison: normal and high-carbon-dioxide lower-pH hemoglobin saturation curves share the same axes; the high-carbon-dioxide curve shifts right, has lower saturation at one identical tissue oxygen availability, and therefore releases more oxygen to active tissue.`,
    }),
    mode: `static`,
    textReplacements: {
      saturation: `Hb–O₂`,
      normal: t.formatMessage({
        id: `learningBlock.animalBohrEffectAndOxygenUnloading.label.normal`,
        defaultMessage: `Normal`,
      }),
      carbonDioxide: `CO₂ ↑`,
      tissue: t.formatMessage({
        id: `learningBlock.animalBohrEffectAndOxygenUnloading.label.tissue`,
        defaultMessage: `Tissue`,
      }),
      unloading: t.formatMessage({
        id: `learningBlock.animalBohrEffectAndOxygenUnloading.label.unloading`,
        defaultMessage: `O₂ out`,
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
export { f as AnimalBohrEffectAndOxygenUnloadingVisualization };
//# sourceMappingURL=visualization-c8298e84c38a.js.map
