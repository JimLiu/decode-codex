import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-6f0a0aa819a2.js";
import { n as l, t as u } from "./type-1b121da66991.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `animal-placental-maternal-fetal-exchange-v1-3ff33b637f3e.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      o(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n();
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.animalPlacentalMaternalFetalExchange.ariaLabel`,
            defaultMessage: `Placental maternal-fetal exchange: Maternal and fetal circulations remain physically separate at the placenta; oxygen and nutrients cross toward fetal blood, while fetal carbon dioxide and other wastes cross in the opposite direction toward maternal blood.`,
          }),
          mode: `animated`,
          textReplacements: {
            mother: t.formatMessage({
              id: `learningBlock.animalPlacentalMaternalFetalExchange.mother`,
              defaultMessage: `Mother`,
            }),
            fetus: t.formatMessage({
              id: `learningBlock.animalPlacentalMaternalFetalExchange.fetus`,
              defaultMessage: `Fetus`,
            }),
            placenta: t.formatMessage({
              id: `learningBlock.animalPlacentalMaternalFetalExchange.placenta`,
              defaultMessage: `Placenta`,
            }),
            oxygenNutrients: t.formatMessage({
              id: `learningBlock.animalPlacentalMaternalFetalExchange.oxygenNutrients`,
              defaultMessage: `O₂ + nutrients`,
            }),
            wastes: t.formatMessage({
              id: `learningBlock.animalPlacentalMaternalFetalExchange.wastes`,
              defaultMessage: `CO₂ + wastes`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as AnimalPlacentalMaternalFetalExchangeVisualization };
//# sourceMappingURL=visualization-79b4a943257e.js.map
