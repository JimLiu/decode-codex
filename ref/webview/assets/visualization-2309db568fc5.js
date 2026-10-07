import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-de9b7676d06f.js";
import { n as c, t as l } from "./type-e72cfd1bca46.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-respiratory-airway-and-lung-anatomy-v1-41773412ffcf.json`,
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
      id: `learningBlock.animalRespiratoryAirwayAndLungAnatomy.aria`,
      defaultMessage: `Mammalian respiratory anatomy: one trachea branches into both recognizable lungs and connects to enlarged alveoli, where oxygen crosses from air into pulmonary blood and carbon dioxide crosses back into alveolar air.`,
    }),
    mode: `static`,
    textReplacements: {
      airway: t.formatMessage({
        id: `learningBlock.animalRespiratoryAirwayAndLungAnatomy.label.airway`,
        defaultMessage: `Airway`,
      }),
      lungs: t.formatMessage({
        id: `learningBlock.animalRespiratoryAirwayAndLungAnatomy.label.lungs`,
        defaultMessage: `Lungs`,
      }),
      alveoli: t.formatMessage({
        id: `learningBlock.animalRespiratoryAirwayAndLungAnatomy.label.alveoli`,
        defaultMessage: `Alveoli`,
      }),
      gases: `O₂ ⇄ CO₂`,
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
export { f as AnimalRespiratoryAirwayAndLungAnatomyVisualization };
//# sourceMappingURL=visualization-2309db568fc5.js.map
