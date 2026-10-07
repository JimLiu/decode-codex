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
import { n as u, t as d } from "./type-822c8d210de0.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `incomplete-dominance-phenotype-ratios-v1-e150b1de2617.json`,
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
        parents: {
          id: `learningBlock.incompleteDominancePhenotypeRatios.parents`,
          defaultMessage: `Parents`,
        },
        aria: {
          id: `learningBlock.incompleteDominancePhenotypeRatios.aria`,
          defaultMessage: `Two intermediate heterozygote parents produce one AA first-color flower, two blended Aa flowers, and one aa second-color flower, giving a one-to-two-to-one phenotype ratio.`,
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
            parents: t.formatMessage(h.parents),
            parentGenotypes: `Aa × Aa`,
            first: `AA`,
            second: `Aa`,
            third: `Aa`,
            fourth: `aa`,
            ratio: `1 : 2 : 1`,
          },
        });
      }));
  }))();
}
_();
export { g as IncompleteDominancePhenotypeRatiosVisualization };
//# sourceMappingURL=visualization-ac0b4fd2df59.js.map
