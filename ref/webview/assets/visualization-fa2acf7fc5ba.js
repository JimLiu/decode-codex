import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-2342437ab675.js";
import { n as l, t as u } from "./type-689b3aa08e59.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `stem-cell-asymmetric-division-and-self-renewal-v1-23547ccaf798.json`,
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
            id: `learningBlock.stemCellAsymmetricDivisionAndSelfRenewal.aria`,
            defaultMessage: `Asymmetric stem-cell division and self-renewal: one stem cell produces a daughter that retains stem-cell identity and a sibling that differentiates into a neuron, while both daughters inherit the same genome.`,
          }),
          mode: `animated`,
          textReplacements: {
            stemCell: t.formatMessage({
              id: `learningBlock.stemCellAsymmetricDivisionAndSelfRenewal.label.stemCell`,
              defaultMessage: `Stem cell`,
            }),
            stemRetained: t.formatMessage({
              id: `learningBlock.stemCellAsymmetricDivisionAndSelfRenewal.label.stemRetained`,
              defaultMessage: `Stem retained`,
            }),
            fateCommits: t.formatMessage({
              id: `learningBlock.stemCellAsymmetricDivisionAndSelfRenewal.label.fateCommits`,
              defaultMessage: `Fate commits`,
            }),
            neuronFormed: t.formatMessage({
              id: `learningBlock.stemCellAsymmetricDivisionAndSelfRenewal.label.neuronFormed`,
              defaultMessage: `Neuron formed`,
            }),
            sameDna: t.formatMessage({
              id: `learningBlock.stemCellAsymmetricDivisionAndSelfRenewal.label.sameDna`,
              defaultMessage: `Same DNA`,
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
//# sourceMappingURL=visualization-fa2acf7fc5ba.js.map
