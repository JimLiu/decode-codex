import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-b6c0eab2709a.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-seed-dispersal-adaptations-v1-eb950215dea8.json`,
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
            parent: t.formatMessage({
              id: `learningBlock.plantSeedDispersalAdaptations.parent`,
              defaultMessage: `Parent`,
            }),
            wind: t.formatMessage({
              id: `learningBlock.plantSeedDispersalAdaptations.wind`,
              defaultMessage: `Wind`,
            }),
            wing: t.formatMessage({
              id: `learningBlock.plantSeedDispersalAdaptations.wing`,
              defaultMessage: `Wing`,
            }),
            animalFur: t.formatMessage({
              id: `learningBlock.plantSeedDispersalAdaptations.animalFur`,
              defaultMessage: `Animal fur`,
            }),
            hooks: t.formatMessage({
              id: `learningBlock.plantSeedDispersalAdaptations.hooks`,
              defaultMessage: `Hooks`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantSeedDispersalAdaptations.ariaLabel`,
            defaultMessage: `A parent flowering plant beside a winged seed carried in the direction of wind and a different hooked seed caught in animal fur, comparing two seed-dispersal adaptations`,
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
//# sourceMappingURL=visualization-7bef24f5a27e.js.map
