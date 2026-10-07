import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-519b5b544178.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-leaf-tissue-and-stomata-v1-d2fc7d3b2072.json`,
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
            epidermis: t.formatMessage({
              id: `learningBlock.plantLeafTissueAndStomata.epidermis`,
              defaultMessage: `Epidermis`,
            }),
            palisade: t.formatMessage({
              id: `learningBlock.plantLeafTissueAndStomata.palisade`,
              defaultMessage: `Palisade`,
            }),
            spongy: t.formatMessage({
              id: `learningBlock.plantLeafTissueAndStomata.spongy`,
              defaultMessage: `Spongy`,
            }),
            vein: t.formatMessage({
              id: `learningBlock.plantLeafTissueAndStomata.vein`,
              defaultMessage: `Vein`,
            }),
            stoma: t.formatMessage({
              id: `learningBlock.plantLeafTissueAndStomata.stoma`,
              defaultMessage: `Stoma`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantLeafTissueAndStomata.ariaLabel`,
            defaultMessage: `Leaf cross section identifying protective epidermis, palisade and spongy mesophyll, a vein with xylem and phloem, and a stomatal pore between guard cells`,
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
//# sourceMappingURL=visualization-ace539ff6b40.js.map
