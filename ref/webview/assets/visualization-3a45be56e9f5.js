import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-4539f7173e98.js";
import { n as l, t as u } from "./type-558840ae4c86.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `organism-seed-dispersal-and-next-generation-v1-e92167f7d1aa.json`,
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
              id: `learningBlock.organismSeedDispersalAndNextGeneration.label.parent`,
              defaultMessage: `Parent`,
            }),
            seed: t.formatMessage({
              id: `learningBlock.organismSeedDispersalAndNextGeneration.label.seed`,
              defaultMessage: `Seed`,
            }),
            newPlant: t.formatMessage({
              id: `learningBlock.organismSeedDispersalAndNextGeneration.label.newPlant`,
              defaultMessage: `New plant`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.organismSeedDispersalAndNextGeneration.aria`,
            defaultMessage: `Seed dispersal: one seed leaves a mature parent plant, moves to a different location, and grows into a separate next-generation seedling.`,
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
export { m as OrganismSeedDispersalAndNextGenerationVisualization };
//# sourceMappingURL=visualization-3a45be56e9f5.js.map
