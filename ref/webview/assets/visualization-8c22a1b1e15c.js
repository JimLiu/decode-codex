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
import { n as u, t as d } from "./type-a0ef520456c3.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `incomplete-dominance-versus-codominance-v1-2d2c0c7f1b1a.json`,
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
        blend: {
          id: `learningBlock.incompleteDominanceVersusCodominance.blend`,
          defaultMessage: `Blend`,
        },
        both: {
          id: `learningBlock.incompleteDominanceVersusCodominance.both`,
          defaultMessage: `Both`,
        },
        aria: {
          id: `learningBlock.incompleteDominanceVersusCodominance.aria`,
          defaultMessage: `The same two parental allele colors produce one uniformly blended heterozygote in incomplete dominance and one heterozygote with separate alternating parental colors in codominance.`,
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
            blend: t.formatMessage(h.blend),
            both: t.formatMessage(h.both),
            blendedGenotype: `Aa`,
            codominantGenotype: `Aa`,
          },
        });
      }));
  }))();
}
_();
export { g as IncompleteDominanceVersusCodominanceVisualization };
//# sourceMappingURL=visualization-8c22a1b1e15c.js.map
