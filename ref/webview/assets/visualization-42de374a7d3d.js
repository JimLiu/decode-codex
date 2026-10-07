import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, r as o, t as s } from "./asset-urls-618233c75fdc.js";
import {
  n as c,
  t as l,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as u, t as d } from "./type-bc1e84b8d572.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `gibberellin-seed-germination-v1-a605e68cc06b.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(l, {
    animationUrl: f,
    assetsPath: o,
    imageAssetUrls: a,
    ariaLabel: t.formatMessage(g.ariaLabel),
    mode: `animated`,
    textReplacements: {
      ga: t.formatMessage(g.ga),
      starch: t.formatMessage(g.starch),
      embryo: t.formatMessage(g.embryo),
      aleurone: t.formatMessage(g.aleurone),
      enzymes: t.formatMessage(g.enzymes),
      starchUsed: t.formatMessage(g.starchUsed),
      sprout: t.formatMessage(g.sprout),
    },
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      c(),
      d(),
      p(),
      (h = i()),
      (g = t({
        ariaLabel: {
          id: `learningBlock.plantHormones.gibberellinSeedGermination.ariaLabel`,
          defaultMessage: `Embryo-derived gibberellin activates aleurone enzymes, stored starch is depleted, and the same embryo's radicle emerges.`,
        },
        ga: {
          id: `learningBlock.plantHormones.gibberellinSeedGermination.ga`,
          defaultMessage: `GA`,
        },
        starch: {
          id: `learningBlock.plantHormones.gibberellinSeedGermination.starch`,
          defaultMessage: `Starch`,
        },
        embryo: {
          id: `learningBlock.plantHormones.gibberellinSeedGermination.embryo`,
          defaultMessage: `Embryo`,
        },
        aleurone: {
          id: `learningBlock.plantHormones.gibberellinSeedGermination.aleurone`,
          defaultMessage: `Aleurone`,
        },
        enzymes: {
          id: `learningBlock.plantHormones.gibberellinSeedGermination.enzymes`,
          defaultMessage: `Enzymes`,
        },
        starchUsed: {
          id: `learningBlock.plantHormones.gibberellinSeedGermination.starchUsed`,
          defaultMessage: `Starch used`,
        },
        sprout: {
          id: `learningBlock.plantHormones.gibberellinSeedGermination.sprout`,
          defaultMessage: `Radicle`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-42de374a7d3d.js.map
