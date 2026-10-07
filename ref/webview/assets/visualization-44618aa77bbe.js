import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-de74772d014d.js";
import { n as c, t as l } from "./type-bebbb05ab922.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-carbon-dioxide-bicarbonate-and-ph-v1-762b747259e3.json`,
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
      id: `learningBlock.animalCarbonDioxideBicarbonateAndPh.aria`,
      defaultMessage: `Carbon dioxide and blood-pH animation: carbon dioxide from body tissue enters blood, reversibly forms bicarbonate and a buffered hydrogen ion during transport, then bicarbonate and hydrogen ion recombine at the lungs before carbon dioxide leaves; more hydrogen ions are associated with lower pH.`,
    }),
    mode: `animated`,
    textReplacements: {
      tissue: t.formatMessage({
        id: `learningBlock.animalCarbonDioxideBicarbonateAndPh.label.tissue`,
        defaultMessage: `Tissue`,
      }),
      lungs: t.formatMessage({
        id: `learningBlock.animalCarbonDioxideBicarbonateAndPh.label.lungs`,
        defaultMessage: `Lungs`,
      }),
      co2Tissue: `CO₂`,
      co2Lung: `CO₂`,
      chemistry: `CO₂ + H₂O ⇌ HCO₃⁻ + H⁺`,
      reverseChemistry: `HCO₃⁻ + H⁺ → CO₂ + H₂O`,
      buffered: t.formatMessage({
        id: `learningBlock.animalCarbonDioxideBicarbonateAndPh.label.buffered`,
        defaultMessage: `Buffered`,
      }),
      ph: `H⁺ ↑ → pH ↓`,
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
export { f as AnimalCarbonDioxideBicarbonateAndPhVisualization };
//# sourceMappingURL=visualization-44618aa77bbe.js.map
