import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-b98b5f150a4c.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(`water-adhesion-v1-932195724d33.json`, import.meta.url).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.waterAdhesion.ariaLabel`,
            defaultMessage: `A polar water molecule adheres to a hydrophilic wall made from a different material; distinct water-to-water hydrogen-bond cohesion pulls neighboring molecules upward, raising a concave meniscus above the outside liquid.`,
          });
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: {
            adhesion: t.formatMessage({
              id: `learningBlock.waterAdhesion.label.adhesion`,
              defaultMessage: `Adhesion`,
            }),
            cohesion: t.formatMessage({
              id: `learningBlock.waterAdhesion.label.cohesion`,
              defaultMessage: `Cohesion`,
            }),
            polarWall: t.formatMessage({
              id: `learningBlock.waterAdhesion.label.polarWall`,
              defaultMessage: `Polar wall`,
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
//# sourceMappingURL=visualization-35cf915a254f.js.map
