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
import { n as s, r as c, t as l } from "./asset-urls-11e07fa2eb2a.js";
import { n as u, t as d } from "./type-e252b29c9c09.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `meiotic-crossing-over-recombination-v1-baa58326fd02.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      paired: t.formatMessage(g.paired),
      exchange: t.formatMessage(g.exchange),
      recombined: t.formatMessage(g.recombined),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.meioticCrossingOverRecombination.aria`,
          defaultMessage: `Paired maternal and paternal replicated homologs exchange equivalent distal segments between two non-sister chromatids, leaving two chromatids unchanged and two reciprocally recombinant.`,
        },
        paired: {
          id: `learningBlock.meioticCrossingOverRecombination.paired`,
          defaultMessage: `Paired`,
        },
        exchange: {
          id: `learningBlock.meioticCrossingOverRecombination.exchange`,
          defaultMessage: `Exchange`,
        },
        recombined: {
          id: `learningBlock.meioticCrossingOverRecombination.recombined`,
          defaultMessage: `Recombined`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-cca52fa863b1.js.map
