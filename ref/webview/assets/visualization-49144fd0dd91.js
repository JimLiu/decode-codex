import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-2342437ab675.js";
import { n as l, t as u } from "./type-7d1f02258b02.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `developmental-cell-fate-induction-v1-f76ca9e5c5b5.json`,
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
            id: `learningBlock.developmentalCellFateInduction.aria`,
            defaultMessage: `Developmental cell-fate induction: a signaling source sends a local signal to a neighboring target cell, which activates neuronal genes and becomes a neuron while preserving its original genome.`,
          }),
          mode: `animated`,
          textReplacements: {
            source: t.formatMessage({
              id: `learningBlock.developmentalCellFateInduction.label.source`,
              defaultMessage: `Source`,
            }),
            targetCell: t.formatMessage({
              id: `learningBlock.developmentalCellFateInduction.label.targetCell`,
              defaultMessage: `Target cell`,
            }),
            neuron: t.formatMessage({
              id: `learningBlock.developmentalCellFateInduction.label.neuron`,
              defaultMessage: `Neuron`,
            }),
            localSignal: t.formatMessage({
              id: `learningBlock.developmentalCellFateInduction.label.localSignal`,
              defaultMessage: `Signal`,
            }),
            genesOn: t.formatMessage({
              id: `learningBlock.developmentalCellFateInduction.label.genesOn`,
              defaultMessage: `Genes ON`,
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
//# sourceMappingURL=visualization-49144fd0dd91.js.map
