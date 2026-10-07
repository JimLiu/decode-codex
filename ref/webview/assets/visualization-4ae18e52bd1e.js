import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-4918d12b14e8.js";
import { n as c, r as l, t as u } from "./asset-urls-9c49bb26ad34.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `cell-theory-cell-size-scale-comparison-v1-b4945bed202d.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      i(),
      s(),
      c(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            bacterium: t.formatMessage({
              id: `learningBlock.cellTheoryCellSizeScaleComparison.bacterium`,
              defaultMessage: `Bacterium`,
            }),
            bacteriumSize: t.formatMessage({
              id: `learningBlock.cellTheoryCellSizeScaleComparison.bacteriumSize`,
              defaultMessage: `1 µm`,
            }),
            animal: t.formatMessage({
              id: `learningBlock.cellTheoryCellSizeScaleComparison.animal`,
              defaultMessage: `Animal`,
            }),
            animalSize: t.formatMessage({
              id: `learningBlock.cellTheoryCellSizeScaleComparison.animalSize`,
              defaultMessage: `10 µm`,
            }),
            plant: t.formatMessage({
              id: `learningBlock.cellTheoryCellSizeScaleComparison.plant`,
              defaultMessage: `Plant`,
            }),
            plantSize: t.formatMessage({
              id: `learningBlock.cellTheoryCellSizeScaleComparison.plantSize`,
              defaultMessage: `100 µm`,
            }),
            logScale: t.formatMessage({
              id: `learningBlock.cellTheoryCellSizeScaleComparison.logScale`,
              defaultMessage: `Log scale`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: u,
          imageAssetUrls: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.cellTheoryCellSizeScaleComparison.aria`,
            defaultMessage: `Representative bacterial, animal, and plant cells align with equally spaced logarithmic scale marks at 1, 10, and 100 micrometers; each step represents a tenfold increase.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-4ae18e52bd1e.js.map
