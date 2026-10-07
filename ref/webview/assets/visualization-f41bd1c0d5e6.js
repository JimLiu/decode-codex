import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-1f935d4bac27.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `animal-fertilization-cortical-block-polyspermy-v1-2f155a229aa6.json`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      s(),
      l(),
      (u = r()),
      (d = ({ presentationMode: e }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.animalFertilizationCorticalBlockPolyspermy.ariaLabel`,
            defaultMessage: `Fertilization and the block to polyspermy: When one sperm fuses with a mammalian oocyte, egg activation triggers cortical-granule release and biochemical modification of the surrounding zona pellucida. The modified egg coat reduces binding or penetration by additional sperm, preventing polyspermy and preserving one maternal and one paternal genetic contribution.`,
          }),
          mode: `animated`,
          textReplacements: {
            first: t.formatMessage({
              id: `learningBlock.animalFertilizationCorticalBlockPolyspermy.first`,
              defaultMessage: `First sperm`,
            }),
            entry: t.formatMessage({
              id: `learningBlock.animalFertilizationCorticalBlockPolyspermy.entry`,
              defaultMessage: `Sperm enters`,
            }),
            coat: t.formatMessage({
              id: `learningBlock.animalFertilizationCorticalBlockPolyspermy.coat`,
              defaultMessage: `Egg coat`,
            }),
            blocked: t.formatMessage({
              id: `learningBlock.animalFertilizationCorticalBlockPolyspermy.blocked`,
              defaultMessage: `Second blocked`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as AnimalFertilizationCorticalBlockPolyspermyVisualization };
//# sourceMappingURL=visualization-f41bd1c0d5e6.js.map
