import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-1ef887f46e6e.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-pollen-tube-fertilization-v1-5b178025de06.json`,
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
            stigma: t.formatMessage({
              id: `learningBlock.plantPollenTubeFertilization.stigma`,
              defaultMessage: `Stigma`,
            }),
            style: t.formatMessage({
              id: `learningBlock.plantPollenTubeFertilization.style`,
              defaultMessage: `Style`,
            }),
            pollenTube: t.formatMessage({
              id: `learningBlock.plantPollenTubeFertilization.pollenTube`,
              defaultMessage: `Pollen tube`,
            }),
            ovule: t.formatMessage({
              id: `learningBlock.plantPollenTubeFertilization.ovule`,
              defaultMessage: `Ovule`,
            }),
            fertilizedOvule: t.formatMessage({
              id: `learningBlock.plantPollenTubeFertilization.fertilizedOvule`,
              defaultMessage: `Fertilized ovule`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantPollenTubeFertilization.ariaLabel`,
            defaultMessage: `Pollen already on a stigma grows a tube through the style, delivers a male gamete into an ovule, and ends with a visibly fertilized ovule inside the ovary`,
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
//# sourceMappingURL=visualization-d7e1bf3b3948.js.map
