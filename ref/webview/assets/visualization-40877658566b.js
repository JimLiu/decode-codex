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
import { n as s, r as c, t as l } from "./asset-urls-d123914bbcd6.js";
import { n as u, t as d } from "./type-3c3b810eebf1.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`protist-binary-fission-v1-ceb16392a05a.json`, import.meta.url)
        .href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      parent: t.formatMessage(g.parent),
      nuclei: t.formatMessage(g.nuclei),
      daughters: t.formatMessage(g.daughters),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: n,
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
          id: `learningBlock.protistBinaryFission.aria`,
          defaultMessage: `Watch one nucleated paramecium divide its nuclear material, constrict across its middle, and separate into two nucleated daughter cells.`,
        },
        parent: {
          id: `learningBlock.protistBinaryFission.parent`,
          defaultMessage: `Parent cell`,
        },
        nuclei: {
          id: `learningBlock.protistBinaryFission.nuclei`,
          defaultMessage: `Nuclei divide`,
        },
        daughters: {
          id: `learningBlock.protistBinaryFission.daughters`,
          defaultMessage: `Two daughters`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-40877658566b.js.map
