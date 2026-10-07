import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-de74772d014d.js";
import { n as c, t as l } from "./type-14474e6a1a00.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-open-versus-closed-circulation-v1-a07f45547f90.json`,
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
      id: `learningBlock.animalOpenVersusClosedCirculation.aria`,
      defaultMessage: `Recognizable insect and fish circulation comparison: insect hemolymph leaves the dorsal vessel and directly bathes body tissues, while fish blood remains enclosed inside one connected closed blood-vessel circuit.`,
    }),
    mode: `static`,
    textReplacements: {
      open: t.formatMessage({
        id: `learningBlock.animalOpenVersusClosedCirculation.label.open`,
        defaultMessage: `Insect · open`,
      }),
      closed: t.formatMessage({
        id: `learningBlock.animalOpenVersusClosedCirculation.label.closed`,
        defaultMessage: `Fish · closed`,
      }),
      tissues: t.formatMessage({
        id: `learningBlock.animalOpenVersusClosedCirculation.label.tissues`,
        defaultMessage: `Bathes tissues`,
      }),
      vessels: t.formatMessage({
        id: `learningBlock.animalOpenVersusClosedCirculation.label.vessels`,
        defaultMessage: `In vessels`,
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
export { f as AnimalOpenVersusClosedCirculationVisualization };
//# sourceMappingURL=visualization-7c4f58d6daff.js.map
