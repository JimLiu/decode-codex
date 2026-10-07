import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7696c3cb0574.js";
import { n as l, t as u } from "./type-1f8990b5904a.js";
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
            `phylogenetic-common-ancestor-tracing-v1-54af132b66eb.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.phylogeneticCommonAncestorTracing.ariaLabel`,
            defaultMessage: `Trace the lizard and bird tips backward through their connected branches until both first meet at the same sauropsid node, their most recent common ancestor.`,
          }),
          i = {
            fish: t.formatMessage({
              id: `learningBlock.phylogeneticCommonAncestorTracing.fish`,
              defaultMessage: `Fish`,
            }),
            frog: t.formatMessage({
              id: `learningBlock.phylogeneticCommonAncestorTracing.frog`,
              defaultMessage: `Frog`,
            }),
            mouse: t.formatMessage({
              id: `learningBlock.phylogeneticCommonAncestorTracing.mouse`,
              defaultMessage: `Mouse`,
            }),
            lizard: t.formatMessage({
              id: `learningBlock.phylogeneticCommonAncestorTracing.lizard`,
              defaultMessage: `Lizard`,
            }),
            bird: t.formatMessage({
              id: `learningBlock.phylogeneticCommonAncestorTracing.bird`,
              defaultMessage: `Bird`,
            }),
            traceLabel: t.formatMessage({
              id: `learningBlock.phylogeneticCommonAncestorTracing.traceLabel`,
              defaultMessage: `Trace backward`,
            }),
            mrcaLabel: t.formatMessage({
              id: `learningBlock.phylogeneticCommonAncestorTracing.mrcaLabel`,
              defaultMessage: `Most recent ancestor`,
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
//# sourceMappingURL=visualization-e6fc640d2913.js.map
