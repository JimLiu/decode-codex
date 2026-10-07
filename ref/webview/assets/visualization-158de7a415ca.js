import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-4539f7173e98.js";
import { n as l, t as u } from "./type-324c515c6607.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `organism-flowering-plant-life-cycle-v1-e6bcb5e95ca2.json`,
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
              id: `learningBlock.organismFloweringPlantLifeCycle.label.seed`,
              defaultMessage: `Seed`,
            }),
            seedling: t.formatMessage({
              id: `learningBlock.organismFloweringPlantLifeCycle.label.seedling`,
              defaultMessage: `Seedling`,
            }),
            flower: t.formatMessage({
              id: `learningBlock.organismFloweringPlantLifeCycle.label.flower`,
              defaultMessage: `Flower`,
            }),
            newSeeds: t.formatMessage({
              id: `learningBlock.organismFloweringPlantLifeCycle.label.newSeeds`,
              defaultMessage: `New seeds`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.organismFloweringPlantLifeCycle.aria`,
            defaultMessage: `Flowering-plant life cycle: a seed grows into a seedling and then a flowering adult, which produces new seeds for another generation.`,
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
export { m as OrganismFloweringPlantLifeCycleVisualization };
//# sourceMappingURL=visualization-158de7a415ca.js.map
