import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-f7c45900d922.js";
import { n as l, t as u } from "./type-256a9cb0a0be.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      c(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` + new URL(`proteins-v1-d24cd4461749.json`, import.meta.url).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        "use forget";
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.proteins.ariaLabel`,
            defaultMessage: `Protein structure overview: primary amino-acid sequence forms secondary helices and sheets, one tertiary folded chain has a matching binding site, and optional quaternary structure combines multiple folded subunits.`,
          }),
          i = {
            primary: t.formatMessage({
              id: `learningBlock.proteins.label.primary`,
              defaultMessage: `Primary`,
            }),
            secondary: t.formatMessage({
              id: `learningBlock.proteins.label.secondary`,
              defaultMessage: `Secondary`,
            }),
            tertiary: t.formatMessage({
              id: `learningBlock.proteins.label.tertiary`,
              defaultMessage: `Tertiary`,
            }),
            quaternary: t.formatMessage({
              id: `learningBlock.proteins.label.quaternary`,
              defaultMessage: `Quaternary`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: r,
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as ProteinsVisualization };
//# sourceMappingURL=visualization-8e4d25723148.js.map
