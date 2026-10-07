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
import { n as s, r as c, t as l } from "./asset-urls-d9b0019c52e2.js";
import { n as u, t as d } from "./type-d09e20b6ac28.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `enzyme-induced-fit-catalytic-cycle-v1-8273e81089f2.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      substrate: t.formatMessage(g.substrate),
      inducedFit: t.formatMessage(g.inducedFit),
      products: t.formatMessage(g.products),
      enzymeReused: t.formatMessage(g.enzymeReused),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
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
      s(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.enzymeInducedFitCatalyticCycle.aria`,
          defaultMessage: `How do induced fit, catalysis, product release, and enzyme reuse unfold? Trace a complementary substrate through reversible active-site adjustment, catalysis, product release, and recovery of the same reusable enzyme.`,
        },
        substrate: {
          id: `learningBlock.enzymeInducedFitCatalyticCycle.substrate`,
          defaultMessage: `Substrate`,
        },
        inducedFit: {
          id: `learningBlock.enzymeInducedFitCatalyticCycle.inducedFit`,
          defaultMessage: `Induced fit`,
        },
        products: {
          id: `learningBlock.enzymeInducedFitCatalyticCycle.products`,
          defaultMessage: `Products`,
        },
        enzymeReused: {
          id: `learningBlock.enzymeInducedFitCatalyticCycle.enzymeReused`,
          defaultMessage: `Enzyme reused`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-f4f708c43555.js.map
