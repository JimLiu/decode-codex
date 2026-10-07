import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-f380070a883b.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-xylem-water-transpiration-stream-v1-dd5c094312da.json`,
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
            roots: t.formatMessage({
              id: `learningBlock.plantXylemWaterTranspirationStream.roots`,
              defaultMessage: `Roots`,
            }),
            xylem: t.formatMessage({
              id: `learningBlock.plantXylemWaterTranspirationStream.xylem`,
              defaultMessage: `Xylem`,
            }),
            transpiration: t.formatMessage({
              id: `learningBlock.plantXylemWaterTranspirationStream.transpiration`,
              defaultMessage: `Transpiration`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantXylemWaterTranspirationStream.ariaLabel`,
            defaultMessage: `One continuous water marker moving from roots upward through stem xylem to a leaf and leaving as transpired water vapor`,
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
//# sourceMappingURL=visualization-89d3c6b7550e.js.map
