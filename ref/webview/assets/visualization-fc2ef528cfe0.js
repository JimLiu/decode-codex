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
import { n as u, t as d } from "./type-6c3282e07d05.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `apical-dominance-auxin-cytokinin-v1-2c4a3389c57b.json`,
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
    mode: `static`,
    textReplacements: {
      apex: t.formatMessage(g.apex),
      auxin: t.formatMessage(g.auxin),
      restrained: t.formatMessage(g.restrained),
      buds: t.formatMessage(g.buds),
      cytokinin: t.formatMessage(g.cytokinin),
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
          id: `learningBlock.plantHormones.apicalDominanceAuxinCytokinin.ariaLabel`,
          defaultMessage: `Why do side branches grow after a plant's shoot tip is removed?`,
        },
        apex: {
          id: `learningBlock.plantHormones.apicalDominanceAuxinCytokinin.apex`,
          defaultMessage: `Apex`,
        },
        auxin: {
          id: `learningBlock.plantHormones.apicalDominanceAuxinCytokinin.auxin`,
          defaultMessage: `Auxin`,
        },
        restrained: {
          id: `learningBlock.plantHormones.apicalDominanceAuxinCytokinin.restrained`,
          defaultMessage: `Buds suppressed`,
        },
        buds: {
          id: `learningBlock.plantHormones.apicalDominanceAuxinCytokinin.buds`,
          defaultMessage: `Buds released`,
        },
        cytokinin: {
          id: `learningBlock.plantHormones.apicalDominanceAuxinCytokinin.cytokinin`,
          defaultMessage: `Cytokinin`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-fc2ef528cfe0.js.map
