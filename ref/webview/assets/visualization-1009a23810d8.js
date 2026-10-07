import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-de74772d014d.js";
import { n as c, t as l } from "./type-6de633b923d6.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-hemoglobin-oxygen-dissociation-curve-v1-e3ce20ea2e15.json`,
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
      id: `learningBlock.animalHemoglobinOxygenDissociationCurve.aria`,
      defaultMessage: `Hemoglobin oxygen dissociation curve: oxygen availability increases along the horizontal axis and hemoglobin saturation rises sigmoidally; the lower-oxygen tissue region is steep and supports unloading, while the high-oxygen lung region forms a high-saturation loading plateau.`,
    }),
    mode: `static`,
    textReplacements: {
      saturation: t.formatMessage({
        id: `learningBlock.animalHemoglobinOxygenDissociationCurve.label.saturation`,
        defaultMessage: `Hb saturation`,
      }),
      tissue: t.formatMessage({
        id: `learningBlock.animalHemoglobinOxygenDissociationCurve.label.tissue`,
        defaultMessage: `Tissue`,
      }),
      lungs: t.formatMessage({
        id: `learningBlock.animalHemoglobinOxygenDissociationCurve.label.lungs`,
        defaultMessage: `Lungs`,
      }),
      oxygen: t.formatMessage({
        id: `learningBlock.animalHemoglobinOxygenDissociationCurve.label.oxygen`,
        defaultMessage: `O₂ available`,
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
export { f as AnimalHemoglobinOxygenDissociationCurveVisualization };
//# sourceMappingURL=visualization-1009a23810d8.js.map
