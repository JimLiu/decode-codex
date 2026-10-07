import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-1ca029de8929.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(
            `sugar-phosphate-backbone-v1-6da28c6d81f3.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            fivePrime: t.formatMessage({
              id: `learningBlock.sugarPhosphateBackbone.fivePrime`,
              defaultMessage: `5′`,
            }),
            threePrime: t.formatMessage({
              id: `learningBlock.sugarPhosphateBackbone.threePrime`,
              defaultMessage: `3′`,
            }),
            sugar: t.formatMessage({
              id: `learningBlock.sugarPhosphateBackbone.sugar`,
              defaultMessage: `Sugar`,
            }),
            phosphate: t.formatMessage({
              id: `learningBlock.sugarPhosphateBackbone.phosphate`,
              defaultMessage: `Phosphate`,
            }),
            bases: t.formatMessage({
              id: `learningBlock.sugarPhosphateBackbone.bases`,
              defaultMessage: `Bases`,
            }),
            baseA: t.formatMessage({
              id: `learningBlock.sugarPhosphateBackbone.baseA`,
              defaultMessage: `A`,
            }),
            baseG: t.formatMessage({
              id: `learningBlock.sugarPhosphateBackbone.baseG`,
              defaultMessage: `G`,
            }),
            baseT: t.formatMessage({
              id: `learningBlock.sugarPhosphateBackbone.baseT`,
              defaultMessage: `T`,
            }),
            baseC: t.formatMessage({
              id: `learningBlock.sugarPhosphateBackbone.baseC`,
              defaultMessage: `C`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.sugarPhosphateBackbone.aria`,
            defaultMessage: `A nucleic-acid strand runs from its 5-prime end to its 3-prime end through repeating sugars and phosphates, while the attached A, G, T, and C bases carry sequence information.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-9b3771a10cc6.js.map
