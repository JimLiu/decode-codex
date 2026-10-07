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
import { n as u, t as d } from "./type-fc8da6ee3c53.js";
var f;
function p() {
  return (p = e(() => {
    f = `` + new URL(`biodiversity-v1-435fe36097aa.json`, import.meta.url).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      genetic: t.formatMessage(g.genetic),
      species: t.formatMessage(g.species),
      ecosystems: t.formatMessage(g.ecosystems),
      levels: t.formatMessage(g.levels),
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
        genetic: {
          id: `learningBlock.biodiversity.genetic`,
          defaultMessage: `Genetic`,
        },
        species: {
          id: `learningBlock.biodiversity.species`,
          defaultMessage: `Species`,
        },
        ecosystems: {
          id: `learningBlock.biodiversity.ecosystems`,
          defaultMessage: `Ecosystems`,
        },
        levels: {
          id: `learningBlock.biodiversity.levels`,
          defaultMessage: `Levels of biodiversity`,
        },
        ariaLabel: {
          id: `learningBlock.biodiversity.ariaLabel`,
          defaultMessage: `Biodiversity compared at three levels: inherited variants within one plant species, distinct species in a community, and different ecosystems across one landscape.`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-6d09fe9fc8b4.js.map
