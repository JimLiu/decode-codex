import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-4e19347528d4.js";
import { n as c, t as l } from "./type-4bf6420bb5b4.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (s(),
      t(),
      i(),
      l(),
      (u = r()),
      (d = new URL(
        `` +
          new URL(
            `tight-junction-barrier-v1-6c9d6e8e4bfc.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.tightJunctionBarrier.ariaLabel`,
            defaultMessage: `One extracellular molecule approaches the space between neighboring animal cells and stops at a tight-junction seal that blocks the paracellular route.`,
          }),
          mode: `animated`,
          textReplacements: {
            between: t.formatMessage({
              id: `learningBlock.tightJunctionBarrier.label.between`,
              defaultMessage: `Between cells`,
            }),
            junction: t.formatMessage({
              id: `learningBlock.tightJunctionBarrier.label.junction`,
              defaultMessage: `Tight junction`,
            }),
            blocked: t.formatMessage({
              id: `learningBlock.tightJunctionBarrier.label.blocked`,
              defaultMessage: `Blocked`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-6c85577bda46.js.map
