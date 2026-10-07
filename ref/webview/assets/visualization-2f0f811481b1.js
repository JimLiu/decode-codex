import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-2342437ab675.js";
import { n as l, t as u } from "./type-91baef91fb80.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `morphogen-concentration-and-cell-fate-v1-2b32f57ef8ca.json`,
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
            id: `learningBlock.morphogenConcentrationAndCellFate.aria`,
            defaultMessage: `Morphogen concentration and cell fate: one localized signal decreases across three stationary cells, so high, medium, and low exposures specify neuronal, muscular, and secretory identities even though each cell retains the same genome.`,
          }),
          mode: `static`,
          textReplacements: {
            oneSignal: t.formatMessage({
              id: `learningBlock.morphogenConcentrationAndCellFate.label.oneSignal`,
              defaultMessage: `One signal, three fates`,
            }),
            source: t.formatMessage({
              id: `learningBlock.morphogenConcentrationAndCellFate.label.source`,
              defaultMessage: `Source`,
            }),
            neuron: t.formatMessage({
              id: `learningBlock.morphogenConcentrationAndCellFate.label.neuron`,
              defaultMessage: `Neuron`,
            }),
            high: t.formatMessage({
              id: `learningBlock.morphogenConcentrationAndCellFate.label.high`,
              defaultMessage: `High`,
            }),
            muscle: t.formatMessage({
              id: `learningBlock.morphogenConcentrationAndCellFate.label.muscle`,
              defaultMessage: `Muscle`,
            }),
            medium: t.formatMessage({
              id: `learningBlock.morphogenConcentrationAndCellFate.label.medium`,
              defaultMessage: `Medium`,
            }),
            secretory: t.formatMessage({
              id: `learningBlock.morphogenConcentrationAndCellFate.label.secretory`,
              defaultMessage: `Secretory`,
            }),
            low: t.formatMessage({
              id: `learningBlock.morphogenConcentrationAndCellFate.label.low`,
              defaultMessage: `Low`,
            }),
            sameDna: t.formatMessage({
              id: `learningBlock.morphogenConcentrationAndCellFate.label.sameDna`,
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
//# sourceMappingURL=visualization-2f0f811481b1.js.map
