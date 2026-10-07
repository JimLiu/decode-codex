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
import { n as s, r as c, t as l } from "./asset-urls-5fa07803599d.js";
import { n as u, t as d } from "./type-938843672aa6.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `vertebrate-birds-nested-within-reptiles-v1-1b992015a114.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    textReplacements: {
      reptileClade: t.formatMessage(g.reptileClade),
      lizard: t.formatMessage(g.lizard),
      crocodile: t.formatMessage(g.crocodile),
      bird: t.formatMessage(g.bird),
      sharedAncestor: t.formatMessage(g.sharedAncestor),
    },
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
          id: `learningBlock.vertebrateDiversity.vertebrateBirdsNestedWithinReptiles.aria`,
          defaultMessage: `Why are birds reptiles in a cladistic sense and closer to crocodilians than to lizards?`,
        },
        reptileClade: {
          id: `learningBlock.vertebrateDiversity.vertebrateBirdsNestedWithinReptiles.reptileClade`,
          defaultMessage: `Reptile clade`,
        },
        lizard: {
          id: `learningBlock.vertebrateDiversity.vertebrateBirdsNestedWithinReptiles.lizard`,
          defaultMessage: `Lizard`,
        },
        crocodile: {
          id: `learningBlock.vertebrateDiversity.vertebrateBirdsNestedWithinReptiles.crocodile`,
          defaultMessage: `Crocodile`,
        },
        bird: {
          id: `learningBlock.vertebrateDiversity.vertebrateBirdsNestedWithinReptiles.bird`,
          defaultMessage: `Bird`,
        },
        sharedAncestor: {
          id: `learningBlock.vertebrateDiversity.vertebrateBirdsNestedWithinReptiles.sharedAncestor`,
          defaultMessage: `Shared ancestor`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-cb0c24ac1ff2.js.map
