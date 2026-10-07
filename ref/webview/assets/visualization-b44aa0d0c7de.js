import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-6f0a0aa819a2.js";
import { n as l, t as u } from "./type-c0c9f0d5ebec.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `animal-metamorphosis-larva-to-adult-v1-7cffe976afbe.json`,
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
            id: `learningBlock.animalMetamorphosisLarvaToAdult.ariaLabel`,
            defaultMessage: `Metamorphosis from larva to adult: A frog develops from an aquatic tadpole into a froglet as limbs emerge and the tail recedes; the resulting adult frog has a different body plan and no larval tail.`,
          }),
          mode: `animated`,
          textReplacements: {
            tadpole: t.formatMessage({
              id: `learningBlock.animalMetamorphosisLarvaToAdult.tadpole`,
              defaultMessage: `Tadpole`,
            }),
            froglet: t.formatMessage({
              id: `learningBlock.animalMetamorphosisLarvaToAdult.froglet`,
              defaultMessage: `Froglet`,
            }),
            adult: t.formatMessage({
              id: `learningBlock.animalMetamorphosisLarvaToAdult.adult`,
              defaultMessage: `Adult frog`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as AnimalMetamorphosisLarvaToAdultVisualization };
//# sourceMappingURL=visualization-b44aa0d0c7de.js.map
