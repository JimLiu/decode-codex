import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-2342437ab675.js";
import { n as l, t as u } from "./type-5db16323776f.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `chromatin-accessibility-and-cell-identity-v1-a73ebde143e5.json`,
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
            id: `learningBlock.chromatinAccessibilityAndCellIdentity.aria`,
            defaultMessage: `Cell-specific chromatin accessibility: the same neuronal gene is open and transcribed in a nerve cell but compact and comparatively silent in a muscle cell.`,
          }),
          mode: `static`,
          textReplacements: {
            sameGene: t.formatMessage({
              id: `learningBlock.chromatinAccessibilityAndCellIdentity.label.sameGene`,
              defaultMessage: `Same gene`,
            }),
            neuron: t.formatMessage({
              id: `learningBlock.chromatinAccessibilityAndCellIdentity.label.neuron`,
              defaultMessage: `Nerve`,
            }),
            muscle: t.formatMessage({
              id: `learningBlock.chromatinAccessibilityAndCellIdentity.label.muscle`,
              defaultMessage: `Muscle`,
            }),
            open: t.formatMessage({
              id: `learningBlock.chromatinAccessibilityAndCellIdentity.label.open`,
              defaultMessage: `Open`,
            }),
            closed: t.formatMessage({
              id: `learningBlock.chromatinAccessibilityAndCellIdentity.label.closed`,
              defaultMessage: `Closed`,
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
//# sourceMappingURL=visualization-33ef17608add.js.map
