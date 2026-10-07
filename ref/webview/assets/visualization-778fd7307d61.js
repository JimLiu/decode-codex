import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-2342437ab675.js";
import { n as l, t as u } from "./type-2848b8bd66c0.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(`cell-specialization-v1-fe96ea8ef808.json`, import.meta.url).href;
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
            id: `learningBlock.cellSpecialization.aria`,
            defaultMessage: `Cell specialization: nerve, muscle, and protein-secretory cells share the same DNA but express different genes and have different structures and functions.`,
          }),
          mode: `static`,
          textReplacements: {
            sameDna: t.formatMessage({
              id: `learningBlock.cellSpecialization.label.sameDna`,
              defaultMessage: `Same DNA`,
            }),
            neuron: t.formatMessage({
              id: `learningBlock.cellSpecialization.label.neuron`,
              defaultMessage: `Nerve`,
            }),
            muscle: t.formatMessage({
              id: `learningBlock.cellSpecialization.label.muscle`,
              defaultMessage: `Muscle`,
            }),
            secretory: t.formatMessage({
              id: `learningBlock.cellSpecialization.label.secretory`,
              defaultMessage: `Secretory`,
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
//# sourceMappingURL=visualization-778fd7307d61.js.map
