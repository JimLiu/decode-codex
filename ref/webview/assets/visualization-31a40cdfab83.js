import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-2342437ab675.js";
import { n as l, t as u } from "./type-ad726e2626ee.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `specialized-cell-structure-and-function-v1-21210520a038.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      o(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n();
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.specializedCellStructureAndFunction.aria`,
            defaultMessage: `Specialized cell structure and function: a neuron uses its long axon to signal, a muscle cell uses aligned fibers to contract, and a secretory cell exports protein-containing vesicles.`,
          }),
          mode: `static`,
          textReplacements: {
            neuron: t.formatMessage({
              id: `learningBlock.specializedCellStructureAndFunction.label.neuron`,
              defaultMessage: `Nerve`,
            }),
            neuronFunction: t.formatMessage({
              id: `learningBlock.specializedCellStructureAndFunction.label.neuronFunction`,
              defaultMessage: `Signal`,
            }),
            muscle: t.formatMessage({
              id: `learningBlock.specializedCellStructureAndFunction.label.muscle`,
              defaultMessage: `Muscle`,
            }),
            muscleFunction: t.formatMessage({
              id: `learningBlock.specializedCellStructureAndFunction.label.muscleFunction`,
              defaultMessage: `Contract`,
            }),
            secretory: t.formatMessage({
              id: `learningBlock.specializedCellStructureAndFunction.label.secretory`,
              defaultMessage: `Secretory`,
            }),
            secretoryFunction: t.formatMessage({
              id: `learningBlock.specializedCellStructureAndFunction.label.secretoryFunction`,
              defaultMessage: `Export`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-31a40cdfab83.js.map
