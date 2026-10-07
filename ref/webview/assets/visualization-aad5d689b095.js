import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-2342437ab675.js";
import { n as l, t as u } from "./type-7dcb52ef948e.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `stem-cell-potency-and-lineage-restriction-v1-523926c887d5.json`,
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
            id: `learningBlock.stemCellPotencyAndLineageRestriction.aria`,
            defaultMessage: `Stem-cell potency and lineage restriction: totipotent cells can form all tissues, pluripotent cells retain multiple body-cell fates, and a multipotent neuronal progenitor produces its related neuronal lineage while preserving the same genome.`,
          }),
          mode: `static`,
          textReplacements: {
            totipotent: t.formatMessage({
              id: `learningBlock.stemCellPotencyAndLineageRestriction.label.totipotent`,
              defaultMessage: `Totipotent`,
            }),
            allTissues: t.formatMessage({
              id: `learningBlock.stemCellPotencyAndLineageRestriction.label.allTissues`,
              defaultMessage: `All tissues`,
            }),
            pluripotent: t.formatMessage({
              id: `learningBlock.stemCellPotencyAndLineageRestriction.label.pluripotent`,
              defaultMessage: `Pluripotent`,
            }),
            bodyCells: t.formatMessage({
              id: `learningBlock.stemCellPotencyAndLineageRestriction.label.bodyCells`,
              defaultMessage: `Body cells`,
            }),
            multipotent: t.formatMessage({
              id: `learningBlock.stemCellPotencyAndLineageRestriction.label.multipotent`,
              defaultMessage: `Multipotent`,
            }),
            oneLineage: t.formatMessage({
              id: `learningBlock.stemCellPotencyAndLineageRestriction.label.oneLineage`,
              defaultMessage: `One lineage`,
            }),
            muscle: t.formatMessage({
              id: `learningBlock.stemCellPotencyAndLineageRestriction.label.muscle`,
              defaultMessage: `Muscle`,
            }),
            neuron: t.formatMessage({
              id: `learningBlock.stemCellPotencyAndLineageRestriction.label.neuron`,
              defaultMessage: `Neuron`,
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
//# sourceMappingURL=visualization-aad5d689b095.js.map
