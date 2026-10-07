import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-de74772d014d.js";
import { n as c, t as l } from "./type-c64ab2df2499.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-pulmonary-and-systemic-circulation-v1-65e6bf6b8663.json`,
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
      id: `learningBlock.animalPulmonaryAndSystemicCirculation.aria`,
      defaultMessage: `Mammalian double circulation: the pulmonary circuit carries oxygen-poor blood from the right heart to the lungs and returns oxygen-rich blood to the left heart, while the systemic circuit carries it to body tissues and returns oxygen-poor blood to the right heart.`,
    }),
    mode: `static`,
    textReplacements: {
      lungs: t.formatMessage({
        id: `learningBlock.animalPulmonaryAndSystemicCirculation.label.lungs`,
        defaultMessage: `Lungs`,
      }),
      heart: t.formatMessage({
        id: `learningBlock.animalPulmonaryAndSystemicCirculation.label.heart`,
        defaultMessage: `Heart`,
      }),
      body: t.formatMessage({
        id: `learningBlock.animalPulmonaryAndSystemicCirculation.label.body`,
        defaultMessage: `Body`,
      }),
      pulmonary: t.formatMessage({
        id: `learningBlock.animalPulmonaryAndSystemicCirculation.label.pulmonary`,
        defaultMessage: `Pulmonary`,
      }),
      systemic: t.formatMessage({
        id: `learningBlock.animalPulmonaryAndSystemicCirculation.label.systemic`,
        defaultMessage: `Systemic`,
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
export { f as AnimalPulmonaryAndSystemicCirculationVisualization };
//# sourceMappingURL=visualization-b590b673f6ce.js.map
