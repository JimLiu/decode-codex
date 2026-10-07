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
import { n as u, t as d } from "./type-9e2e4f96d5df.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `independent-assortment-chromosome-segregation-v1-bdfbd71dcf42.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      twoPairs: t.formatMessage(g.twoPairs),
      leftOutcome: t.formatMessage(g.leftOutcome),
      rightOutcome: t.formatMessage(g.rightOutcome),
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
          id: `learningBlock.independentAssortmentChromosomeSegregation.aria`,
          defaultMessage: `One long and one short homologous chromosome pair align independently and segregate so opposite daughter cells inherit complementary maternal/paternal mixtures.`,
        },
        twoPairs: {
          id: `learningBlock.independentAssortmentChromosomeSegregation.twoPairs`,
          defaultMessage: `2 pairs`,
        },
        leftOutcome: {
          id: `learningBlock.independentAssortmentChromosomeSegregation.leftOutcome`,
          defaultMessage: `M + P`,
        },
        rightOutcome: {
          id: `learningBlock.independentAssortmentChromosomeSegregation.rightOutcome`,
          defaultMessage: `P + M`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-634437e93df7.js.map
