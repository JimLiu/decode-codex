import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-b52ed19f6540.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-xylem-transpiration-cohesion-pull-v1-bd1b0dac5eff.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      c(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            evaporation: t.formatMessage({
              id: `learningBlock.plantXylemTranspirationCohesionPull.evaporation`,
              defaultMessage: `Evaporation`,
            }),
            cohesion: t.formatMessage({
              id: `learningBlock.plantXylemTranspirationCohesionPull.cohesion`,
              defaultMessage: `Cohesion`,
            }),
            xylem: t.formatMessage({
              id: `learningBlock.plantXylemTranspirationCohesionPull.xylem`,
              defaultMessage: `Xylem`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantXylemTranspirationCohesionPull.ariaLabel`,
            defaultMessage: `Water evaporates from a leaf, and a connected column of water molecules moves upward through the same xylem vessel toward the leaf`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-fe8d1fe38ca8.js.map
