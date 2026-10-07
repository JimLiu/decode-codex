import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-4539f7173e98.js";
import { n as l, t as u } from "./type-328a29e06d5b.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `organism-seed-germination-and-seedling-growth-v1-d6d1df3d7f34.json`,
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
            seed: t.formatMessage({
              id: `learningBlock.organismSeedGerminationAndSeedlingGrowth.label.seed`,
              defaultMessage: `Seed`,
            }),
            water: t.formatMessage({
              id: `learningBlock.organismSeedGerminationAndSeedlingGrowth.label.water`,
              defaultMessage: `Water`,
            }),
            root: t.formatMessage({
              id: `learningBlock.organismSeedGerminationAndSeedlingGrowth.label.root`,
              defaultMessage: `Root`,
            }),
            shoot: t.formatMessage({
              id: `learningBlock.organismSeedGerminationAndSeedlingGrowth.label.shoot`,
              defaultMessage: `Shoot`,
            }),
            seedling: t.formatMessage({
              id: `learningBlock.organismSeedGerminationAndSeedlingGrowth.label.seedling`,
              defaultMessage: `Seedling`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.organismSeedGerminationAndSeedlingGrowth.aria`,
            defaultMessage: `Seed germination: water activates a living seed, the root grows downward first, the shoot grows upward, and a rooted seedling develops leaves.`,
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
export { m as OrganismSeedGerminationAndSeedlingGrowthVisualization };
//# sourceMappingURL=visualization-3bf779426409.js.map
