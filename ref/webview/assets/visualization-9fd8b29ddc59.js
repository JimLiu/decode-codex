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
import { n as s, r as c, t as l } from "./asset-urls-3779e7102bbf.js";
import { n as u, t as d } from "./type-7ead817c9a68.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `biodiversity-genetic-diversity-within-species-v1-46d007f865cc.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      sameSpecies: t.formatMessage(g.sameSpecies),
      variants: t.formatMessage(g.variants),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.ariaLabel),
    mode: `static`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        sameSpecies: {
          id: `learningBlock.biodiversityGeneticDiversityWithinSpecies.sameSpecies`,
          defaultMessage: `Same species`,
        },
        variants: {
          id: `learningBlock.biodiversityGeneticDiversityWithinSpecies.variants`,
          defaultMessage: `Inherited variants`,
        },
        ariaLabel: {
          id: `learningBlock.biodiversityGeneticDiversityWithinSpecies.ariaLabel`,
          defaultMessage: `Five individuals of the same meadow plant species carry two distinguishable inherited variants, demonstrating genetic diversity without changing species identity.`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-9fd8b29ddc59.js.map
