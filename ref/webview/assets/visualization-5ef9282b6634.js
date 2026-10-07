import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b0e3aabfe372.js";
import { n as l, t as u } from "./type-ac7b8cda010c.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` + new URL(`biotechnology-v1-46b7b9794437.json`, import.meta.url).href;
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
            pcr: `PCR`,
            copies: `×4`,
            gel: t.formatMessage({
              id: `learningBlock.biotechnology.label.gel`,
              defaultMessage: `Digest + gel`,
            }),
            plasmid: t.formatMessage({
              id: `learningBlock.biotechnology.label.plasmid`,
              defaultMessage: `Plasmid`,
            }),
            crispr: `CRISPR`,
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.biotechnology.aria`,
            defaultMessage: `One DNA-centered biotechnology map shows four countable PCR copies, three size-separated gel bands, a conspicuous donor-bearing plasmid inside a bacterial host, and a recognizable guide-directed Cas9 beside its cut DNA product.`,
          }),
          mode: `static`,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: r,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-5ef9282b6634.js.map
