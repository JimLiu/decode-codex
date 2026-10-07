import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-36fb1626ecce.js";
import { n as u, t as d } from "./type-545276c09013.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `codominance-allele-expression-v1-8cd328f4e71d.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        both: {
          id: `learningBlock.codominanceAlleleExpression.both`,
          defaultMessage: `Both antigens`,
        },
        aria: {
          id: `learningBlock.codominanceAlleleExpression.aria`,
          defaultMessage: `An A red blood cell has triangular A antigens, a B red blood cell has square B antigens, and an AB red blood cell simultaneously displays both distinct antigen shapes.`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            typeA: `A`,
            typeB: `B`,
            typeAB: `AB`,
            both: t.formatMessage(h.both),
          },
        });
      }));
  }))();
}
_();
export { g as CodominanceAlleleExpressionVisualization };
//# sourceMappingURL=visualization-c1e7abc6cf86.js.map
