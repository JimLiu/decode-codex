import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import {
  i as o,
  n as s,
  r as c,
  t as l,
} from "./target-cell-cutaway-v1@3x-278cbb6295c5.js";
import { n as u, t as d } from "./type-76490f668ce8.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `pathway-specific-cell-responses-v1-678d9b5e49a5.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h;
function g() {
  return (g = e(() => {
    (c(),
      t(),
      l(),
      i(),
      d(),
      p(),
      (m = r()),
      (h = ({ presentationMode: e }) => {
        let t = n(),
          r = s.slice(0, s.lastIndexOf(`/`) + 1),
          i = {
            sameSignal: t.formatMessage({
              id: `learningBlock.pathwaySpecificCellResponses.sameSignal`,
              defaultMessage: `Same signal`,
            }),
            enzymeOn: t.formatMessage({
              id: `learningBlock.pathwaySpecificCellResponses.enzymeOn`,
              defaultMessage: `Enzyme on`,
            }),
            geneOn: t.formatMessage({
              id: `learningBlock.pathwaySpecificCellResponses.geneOn`,
              defaultMessage: `Gene on`,
            }),
          };
        return (0, m.jsx)(a, {
          animationUrl: f,
          assetsPath: r,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.pathwaySpecificCellResponses.ariaLabel`,
            defaultMessage: `Pathway-specific cell responses: two target cells bind the same extracellular signal, but different intracellular signaling proteins produce enzyme activation in one cell and gene expression in the other.`,
          }),
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
g();
export { h as Visualization };
//# sourceMappingURL=visualization-7465777981d3.js.map
