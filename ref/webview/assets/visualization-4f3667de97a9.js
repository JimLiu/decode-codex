import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7f485f3fde6f.js";
import { n as l, t as u } from "./type-ad9c84116c3e.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `prebiotic-organic-molecule-synthesis-v1-e37853e49e85.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      c(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.originOfLife.prebioticOrganicMoleculeSynthesis.aria`,
            defaultMessage: `Laboratory-supported prebiotic reaction: simple nonliving ingredients receive an energy input and form organic molecular building blocks; this does not prove Earth's exact original atmosphere.`,
          });
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: {
            inputs: t.formatMessage({
              id: `learningBlock.originOfLife.prebioticOrganicMoleculeSynthesis.inputs`,
              defaultMessage: `Simple inputs`,
            }),
            energy: t.formatMessage({
              id: `learningBlock.originOfLife.prebioticOrganicMoleculeSynthesis.energy`,
              defaultMessage: `Energy`,
            }),
            organics: t.formatMessage({
              id: `learningBlock.originOfLife.prebioticOrganicMoleculeSynthesis.organics`,
              defaultMessage: `Organics`,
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
//# sourceMappingURL=visualization-4f3667de97a9.js.map
