import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-de9b7676d06f.js";
import { n as c, t as l } from "./type-2936b53c6479.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-gill-countercurrent-oxygen-exchange-v1-f3c3762a4f33.json`,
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
      id: `learningBlock.animalGillCountercurrentOxygenExchange.aria`,
      defaultMessage: `Animated fish-gill countercurrent exchange: water and capillary blood flow in opposite directions on separate sides of a lamella, oxygen crosses repeatedly from water into blood, and the same blood becomes more oxygen-rich.`,
    }),
    mode: `animated`,
    textReplacements: {
      water: t.formatMessage({
        id: `learningBlock.animalGillCountercurrentOxygenExchange.label.water`,
        defaultMessage: `Water`,
      }),
      blood: t.formatMessage({
        id: `learningBlock.animalGillCountercurrentOxygenExchange.label.blood`,
        defaultMessage: `Blood`,
      }),
      oxygen: `O₂`,
      lamella: t.formatMessage({
        id: `learningBlock.animalGillCountercurrentOxygenExchange.label.lamella`,
        defaultMessage: `Gill lamella`,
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
export { f as AnimalGillCountercurrentOxygenExchangeVisualization };
//# sourceMappingURL=visualization-8cbfe64f0237.js.map
