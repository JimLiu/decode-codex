import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-2342437ab675.js";
import { n as l, t as u } from "./type-a029640dedb7.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(`stem-cell-differentiation-v1-b7fdf96a5579.json`, import.meta.url)
        .href;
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
            id: `learningBlock.stemCellDifferentiation.aria`,
            defaultMessage: `Stem-cell differentiation: an unspecialized stem cell retains the same genome, activates neuronal gene expression, and then acquires specialized neuron structure.`,
          }),
          mode: `animated`,
          textReplacements: {
            sameDna: t.formatMessage({
              id: `learningBlock.stemCellDifferentiation.label.sameDna`,
              defaultMessage: `Same DNA`,
            }),
            stemCell: t.formatMessage({
              id: `learningBlock.stemCellDifferentiation.label.stemCell`,
              defaultMessage: `Stem cell`,
            }),
            neuron: t.formatMessage({
              id: `learningBlock.stemCellDifferentiation.label.neuron`,
              defaultMessage: `Neuron`,
            }),
            nerveGenesOn: t.formatMessage({
              id: `learningBlock.stemCellDifferentiation.label.nerveGenesOn`,
              defaultMessage: `Nerve genes ON`,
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
//# sourceMappingURL=visualization-d5d025a138f3.js.map
