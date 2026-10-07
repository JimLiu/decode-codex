import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e64973573667.js";
import { n as c, t as l } from "./type-7e0ee9100ae8.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-digestive-peristalsis-and-food-transport-v1-288cf117e371.json`,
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
      id: `learningBlock.animalDigestivePeristalsisAndFoodTransport.aria`,
      defaultMessage: `Digestive peristalsis animation: one intact food bolus stays within a continuous horizontal digestive lumen while circular smooth muscle contracts behind it, the segment ahead relaxes, and the same bolus moves forward without relying on gravity.`,
    }),
    mode: `animated`,
    textReplacements: {
      food: t.formatMessage({
        id: `learningBlock.animalDigestivePeristalsisAndFoodTransport.label.food`,
        defaultMessage: `Food`,
      }),
      muscle: t.formatMessage({
        id: `learningBlock.animalDigestivePeristalsisAndFoodTransport.label.muscle`,
        defaultMessage: `Muscle`,
      }),
      forward: t.formatMessage({
        id: `learningBlock.animalDigestivePeristalsisAndFoodTransport.label.forward`,
        defaultMessage: `Forward`,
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
export { f as AnimalDigestivePeristalsisAndFoodTransportVisualization };
//# sourceMappingURL=visualization-c81e92badd62.js.map
