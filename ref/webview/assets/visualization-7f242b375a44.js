import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b0e3aabfe372.js";
import { n as l, t as u } from "./type-90d0cb4ffb61.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `crispr-guide-directed-dna-cleavage-v1-59178be09b18.json`,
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
        let t = n(),
          r = {
            guide: t.formatMessage({
              id: `learningBlock.crisprGuideDirectedDnaCleavage.label.guide`,
              defaultMessage: `Guide RNA`,
            }),
            cas9: `Cas9`,
            pam: `PAM`,
            cut: t.formatMessage({
              id: `learningBlock.crisprGuideDirectedDnaCleavage.label.cut`,
              defaultMessage: `Cut`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.crisprGuideDirectedDnaCleavage.aria`,
            defaultMessage: `A recognizable Cas9 protein and its guide RNA move together to an intact PAM-adjacent DNA target; Cas9 cuts both strands and remains visible beside the held double-strand break.`,
          }),
          mode: `animated`,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: r,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-7f242b375a44.js.map
