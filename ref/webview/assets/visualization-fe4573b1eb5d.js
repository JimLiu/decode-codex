import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-118f50b240ca.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `plant-root-hair-water-absorption-v1-7af50e33b653.json`,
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
        let t = n(),
          r = {
            soilWater: t.formatMessage({
              id: `learningBlock.plantRootHairWaterAbsorption.soilWater`,
              defaultMessage: `Soil water`,
            }),
            rootHair: t.formatMessage({
              id: `learningBlock.plantRootHairWaterAbsorption.rootHair`,
              defaultMessage: `Root hair`,
            }),
            xylem: t.formatMessage({
              id: `learningBlock.plantRootHairWaterAbsorption.xylem`,
              defaultMessage: `Xylem`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantRootHairWaterAbsorption.ariaLabel`,
            defaultMessage: `Magnified root hair absorbing water from soil and carrying that same water through root tissue into xylem`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as Visualization };
//# sourceMappingURL=visualization-fe4573b1eb5d.js.map
