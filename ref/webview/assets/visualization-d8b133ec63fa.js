import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-900de7db375d.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(`water-surface-tension-v1-4ed37b01f260.json`, import.meta.url)
            .href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.waterSurfaceTension.ariaLabel`,
            defaultMessage: `At the air-water boundary, surface molecules have water neighbors beside and below but not above, producing a net inward cohesive pull; molecules in the bulk have more balanced surrounding attractions.`,
          });
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: r,
          mode: `static`,
          textReplacements: {
            air: t.formatMessage({
              id: `learningBlock.waterSurfaceTension.label.air`,
              defaultMessage: `Air`,
            }),
            surface: t.formatMessage({
              id: `learningBlock.waterSurfaceTension.label.surface`,
              defaultMessage: `Surface: inward pull`,
            }),
            bulk: t.formatMessage({
              id: `learningBlock.waterSurfaceTension.label.bulk`,
              defaultMessage: `Bulk: balanced`,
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
//# sourceMappingURL=visualization-d8b133ec63fa.js.map
