import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-cb73f889e16d.js";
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
            `plant-cell-wall-structure-v1-bc46a4e1e551.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n();
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantCellWallStructure.ariaLabel`,
            defaultMessage: `Two neighboring plant cells with plasma membranes inside separate cellulose-rich primary walls and a shared middle lamella between the walls.`,
          }),
          mode: `static`,
          textReplacements: {
            interior: t.formatMessage({
              id: `learningBlock.plantCellWallStructure.label.interior`,
              defaultMessage: `Cell interior`,
            }),
            cellulose: t.formatMessage({
              id: `learningBlock.plantCellWallStructure.label.cellulose`,
              defaultMessage: `Cellulose`,
            }),
            membrane: t.formatMessage({
              id: `learningBlock.plantCellWallStructure.label.membrane`,
              defaultMessage: `Membrane`,
            }),
            middle: t.formatMessage({
              id: `learningBlock.plantCellWallStructure.label.middle`,
              defaultMessage: `Middle lamella`,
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
//# sourceMappingURL=visualization-96d6a4373f9f.js.map
