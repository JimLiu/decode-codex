import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { i as o, n as s, r as c, t as l } from "./asset-urls-de9b7676d06f.js";
import { n as u, t as d } from "./type-424664833bf6.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-diaphragm-ventilation-mechanics-v1-e4e889f4cf10.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = n();
  return (0, h.jsx)(a, {
    animationUrl: f,
    assetsPath: g,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage({
      id: `learningBlock.animalDiaphragmVentilationMechanics.aria`,
      defaultMessage: `Animated quiet breathing: the diaphragm descends as lung volume rises and pressure falls, drawing air inward; it then rises as lung volume falls and pressure rises, driving air outward without completely emptying the lungs.`,
    }),
    mode: `animated`,
    textReplacements: {
      air: t.formatMessage({
        id: `learningBlock.animalDiaphragmVentilationMechanics.label.air`,
        defaultMessage: `Air`,
      }),
      lungs: t.formatMessage({
        id: `learningBlock.animalDiaphragmVentilationMechanics.label.lungs`,
        defaultMessage: `Lungs`,
      }),
      diaphragm: t.formatMessage({
        id: `learningBlock.animalDiaphragmVentilationMechanics.label.diaphragm`,
        defaultMessage: `Diaphragm`,
      }),
      pressureLow: `P↓`,
      pressureHigh: `P↑`,
    },
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (l(), t(), i(), d(), o(), p(), (h = r()), (g = `${c}?lottieAsset=`));
  }))();
}
_();
export { m as AnimalDiaphragmVentilationMechanicsVisualization };
//# sourceMappingURL=visualization-8a7210d26389.js.map
