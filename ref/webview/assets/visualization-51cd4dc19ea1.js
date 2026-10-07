import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7696c3cb0574.js";
import { n as l, t as u } from "./type-3450bd7547c0.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      c(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `phylogenetic-tree-rotation-invariance-v1-b936b2c63498.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.phylogeneticTreeRotationInvariance.ariaLabel`,
            defaultMessage: `Lizard and bird exchange positions as their connected sister branches rotate around the same fixed common-ancestor node; tip order changes, but their sister relationship and every phylogenetic clade remain unchanged.`,
          }),
          i = {
            fish: t.formatMessage({
              id: `learningBlock.phylogeneticTreeRotationInvariance.fish`,
              defaultMessage: `Fish`,
            }),
            frog: t.formatMessage({
              id: `learningBlock.phylogeneticTreeRotationInvariance.frog`,
              defaultMessage: `Frog`,
            }),
            mouse: t.formatMessage({
              id: `learningBlock.phylogeneticTreeRotationInvariance.mouse`,
              defaultMessage: `Mouse`,
            }),
            lizard: t.formatMessage({
              id: `learningBlock.phylogeneticTreeRotationInvariance.lizard`,
              defaultMessage: `Lizard`,
            }),
            bird: t.formatMessage({
              id: `learningBlock.phylogeneticTreeRotationInvariance.bird`,
              defaultMessage: `Bird`,
            }),
            rotateLabel: t.formatMessage({
              id: `learningBlock.phylogeneticTreeRotationInvariance.rotateLabel`,
              defaultMessage: `Rotate branches`,
            }),
            sameLabel: t.formatMessage({
              id: `learningBlock.phylogeneticTreeRotationInvariance.sameLabel`,
              defaultMessage: `Same relationships`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-51cd4dc19ea1.js.map
