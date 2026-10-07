import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-9fa238b86f42.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-xylem-phloem-transport-comparison-v1-f4e4931bbde0.json`,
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
            xylem: t.formatMessage({
              id: `learningBlock.plantXylemPhloemTransportComparison.xylem`,
              defaultMessage: `Xylem`,
            }),
            water: t.formatMessage({
              id: `learningBlock.plantXylemPhloemTransportComparison.water`,
              defaultMessage: `Water`,
            }),
            phloem: t.formatMessage({
              id: `learningBlock.plantXylemPhloemTransportComparison.phloem`,
              defaultMessage: `Phloem`,
            }),
            sugar: t.formatMessage({
              id: `learningBlock.plantXylemPhloemTransportComparison.sugar`,
              defaultMessage: `Sugar`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantXylemPhloemTransportComparison.ariaLabel`,
            defaultMessage: `One flowering plant comparing upward xylem water transport from roots with phloem sugar movement from a source leaf toward both shoot and root sinks`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-41847374a37c.js.map
