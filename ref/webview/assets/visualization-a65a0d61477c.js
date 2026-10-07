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
import { n as s, r as c, t as l } from "./asset-urls-a7dfdc097335.js";
import { n as u, t as d } from "./type-ce51cb96bd01.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `interphase-growth-and-dna-replication-v1-2a500fb83d53.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      g1: t.formatMessage(g.g1),
      s: t.formatMessage(g.s),
      g2: t.formatMessage(g.g2),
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
          id: `learningBlock.interphaseGrowthAndDnaReplication.aria`,
          defaultMessage: `Interphase sequence: the same cell grows during G1, copies DNA during S phase to form two joined sister chromatids of one chromosome, and enters G2 with the duplicated chromosome ready for mitosis.`,
        },
        g1: {
          id: `learningBlock.interphaseGrowthAndDnaReplication.g1`,
          defaultMessage: `G1: growth`,
        },
        s: {
          id: `learningBlock.interphaseGrowthAndDnaReplication.s`,
          defaultMessage: `S: copy DNA`,
        },
        g2: {
          id: `learningBlock.interphaseGrowthAndDnaReplication.g2`,
          defaultMessage: `G2: ready`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-a65a0d61477c.js.map
