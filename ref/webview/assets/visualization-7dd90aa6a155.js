import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-2342437ab675.js";
import { n as l, t as u } from "./type-b8052381e876.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `neuron-versus-muscle-gene-expression-v1-14043d3e0ad8.json`,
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
            id: `learningBlock.neuronVersusMuscleGeneExpression.aria`,
            defaultMessage: `Differential gene expression: nerve and muscle cells contain the same genes, but each activates its own associated gene and produces its matching RNA and proteins.`,
          }),
          mode: `static`,
          textReplacements: {
            sameGenes: t.formatMessage({
              id: `learningBlock.neuronVersusMuscleGeneExpression.label.sameGenes`,
              defaultMessage: `Same genes`,
            }),
            neuron: t.formatMessage({
              id: `learningBlock.neuronVersusMuscleGeneExpression.label.neuron`,
              defaultMessage: `Nerve cell`,
            }),
            muscle: t.formatMessage({
              id: `learningBlock.neuronVersusMuscleGeneExpression.label.muscle`,
              defaultMessage: `Muscle cell`,
            }),
            nerveOn: t.formatMessage({
              id: `learningBlock.neuronVersusMuscleGeneExpression.label.nerveOn`,
              defaultMessage: `Nerve ON`,
            }),
            muscleOn: t.formatMessage({
              id: `learningBlock.neuronVersusMuscleGeneExpression.label.muscleOn`,
              defaultMessage: `Muscle ON`,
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
//# sourceMappingURL=visualization-7dd90aa6a155.js.map
