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
import { n as s, r as c, t as l } from "./asset-urls-13aa9673626a.js";
import { n as u, t as d } from "./type-76a5aa97f57d.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `yeast-budding-reproduction-v1-ee6193035deb.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      parent: t.formatMessage(g.parent),
      bud: t.formatMessage(g.bud),
      daughter: t.formatMessage(g.daughter),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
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
      s(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.yeastBuddingReproduction.aria`,
          defaultMessage: `Observe a unicellular yeast parent form a growing attached bud, divide its nucleus, and separate a new daughter cell.`,
        },
        parent: {
          id: `learningBlock.yeastBuddingReproduction.parent`,
          defaultMessage: `Parent`,
        },
        bud: {
          id: `learningBlock.yeastBuddingReproduction.bud`,
          defaultMessage: `Bud`,
        },
        daughter: {
          id: `learningBlock.yeastBuddingReproduction.daughter`,
          defaultMessage: `Daughter`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-56914b122bdd.js.map
