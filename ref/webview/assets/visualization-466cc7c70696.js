import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-30de38936a0c.js";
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
            `motile-cilium-axoneme-structure-v1-d39b3e15bc2a.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n();
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.motileCiliumAxonemeStructure.ariaLabel`,
            defaultMessage: `Interpret the 9+2 axonemal arrangement of nine outer microtubule doublets surrounding a central microtubule pair and identify dynein arms.`,
          }),
          mode: `static`,
          textReplacements: {
            outerDoublets: t.formatMessage({
              id: `learningBlock.motileCiliumAxonemeStructure.outerDoublets`,
              defaultMessage: `9 outer doublets`,
            }),
            centralPair: t.formatMessage({
              id: `learningBlock.motileCiliumAxonemeStructure.centralPair`,
              defaultMessage: `Central pair`,
            }),
            dynein: t.formatMessage({
              id: `learningBlock.motileCiliumAxonemeStructure.dynein`,
              defaultMessage: `Dynein arms`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-466cc7c70696.js.map
