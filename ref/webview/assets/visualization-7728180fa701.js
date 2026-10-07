import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-4539f7173e98.js";
import { n as l, t as u } from "./type-456f40972751.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `organism-pollination-fertilization-and-seeds-v1-498be005360d.json`,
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
            pollen: t.formatMessage({
              id: `learningBlock.organismPollinationFertilizationAndSeeds.label.pollen`,
              defaultMessage: `Pollen`,
            }),
            flower: t.formatMessage({
              id: `learningBlock.organismPollinationFertilizationAndSeeds.label.flower`,
              defaultMessage: `Flower`,
            }),
            newSeed: t.formatMessage({
              id: `learningBlock.organismPollinationFertilizationAndSeeds.label.newSeed`,
              defaultMessage: `New seed`,
            }),
            fertilizedOvule: t.formatMessage({
              id: `learningBlock.organismPollinationFertilizationAndSeeds.label.fertilizedOvule`,
              defaultMessage: `Fertilized ovule`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.organismPollinationFertilizationAndSeeds.aria`,
            defaultMessage: `Flowering-plant reproduction: a bee transfers pollen to a flower, reproductive material reaches an ovule, and fertilization leads to a new seed.`,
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
export { m as OrganismPollinationFertilizationAndSeedsVisualization };
//# sourceMappingURL=visualization-7728180fa701.js.map
