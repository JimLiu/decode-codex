import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-47efaf198b89.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(`nucleotide-structure-v1-fb0c28900f3e.json`, import.meta.url)
            .href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            phosphate: t.formatMessage({
              id: `learningBlock.nucleotideStructure.phosphate`,
              defaultMessage: `Phosphate`,
            }),
            sugar: t.formatMessage({
              id: `learningBlock.nucleotideStructure.sugar`,
              defaultMessage: `Sugar`,
            }),
            base: t.formatMessage({
              id: `learningBlock.nucleotideStructure.base`,
              defaultMessage: `Base`,
            }),
            baseA: t.formatMessage({
              id: `learningBlock.nucleotideStructure.baseA`,
              defaultMessage: `A`,
            }),
            fivePrime: t.formatMessage({
              id: `learningBlock.nucleotideStructure.fivePrime`,
              defaultMessage: `5′`,
            }),
            threePrime: t.formatMessage({
              id: `learningBlock.nucleotideStructure.threePrime`,
              defaultMessage: `3′`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.nucleotideStructure.aria`,
            defaultMessage: `One nucleotide contains a phosphate group attached to a five-carbon sugar and a nitrogenous base, with distinct 5-prime and 3-prime landmarks.`,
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
//# sourceMappingURL=visualization-8009828e5b35.js.map
