import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-73c45877b1bc.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-structure-transport-and-reproduction-v1-6609a748aab6.json`,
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
            root: t.formatMessage({
              id: `learningBlock.plantStructureTransportAndReproduction.root`,
              defaultMessage: `Roots`,
            }),
            leaf: t.formatMessage({
              id: `learningBlock.plantStructureTransportAndReproduction.leaf`,
              defaultMessage: `Leaves`,
            }),
            flower: t.formatMessage({
              id: `learningBlock.plantStructureTransportAndReproduction.flower`,
              defaultMessage: `Flower`,
            }),
            xylem: t.formatMessage({
              id: `learningBlock.plantStructureTransportAndReproduction.xylem`,
              defaultMessage: `Xylem`,
            }),
            phloem: t.formatMessage({
              id: `learningBlock.plantStructureTransportAndReproduction.phloem`,
              defaultMessage: `Phloem`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantStructureTransportAndReproduction.ariaLabel`,
            defaultMessage: `Flowering plant showing roots below soil, a stem, leaves, a flower, upward xylem water transport, and source-to-sink phloem sugar transport`,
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
//# sourceMappingURL=visualization-508d1373dbf5.js.map
