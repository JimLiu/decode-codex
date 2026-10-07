import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-7f485f3fde6f.js";
import { n as c, t as l } from "./early-earth-v1@3x-1d4cfd1b5f30.js";
import { n as u, t as d } from "./type-d95bac035d6b.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` + new URL(`origin-of-life-v1-2850ba78becf.json`, import.meta.url).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (s(),
      t(),
      i(),
      d(),
      c(),
      p(),
      (m = r()),
      (h = new URL(`.`, new URL(l, import.meta.url)).href),
      (g = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.originOfLife.originOfLife.aria`,
            defaultMessage: `Hypothesized origin-of-life pathway from early-Earth chemistry through organic molecules and simple protocell compartments to RNA-like information; the exact historical pathway is not established.`,
          });
        return (0, m.jsx)(a, {
          animationUrl: f,
          assetsPath: h,
          imageAssetUrls: o,
          ariaLabel: r,
          mode: `static`,
          textReplacements: {
            pathway: t.formatMessage({
              id: `learningBlock.originOfLife.originOfLife.pathway`,
              defaultMessage: `Proposed pathway`,
            }),
            earth: t.formatMessage({
              id: `learningBlock.originOfLife.originOfLife.earth`,
              defaultMessage: `Earth`,
            }),
            organics: t.formatMessage({
              id: `learningBlock.originOfLife.originOfLife.organics`,
              defaultMessage: `Organics`,
            }),
            vesicle: t.formatMessage({
              id: `learningBlock.originOfLife.originOfLife.vesicle`,
              defaultMessage: `Vesicle`,
            }),
            rna: t.formatMessage({
              id: `learningBlock.originOfLife.originOfLife.rna`,
              defaultMessage: `RNA`,
            }),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as Visualization };
//# sourceMappingURL=visualization-72f3daaf29d2.js.map
