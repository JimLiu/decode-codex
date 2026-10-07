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
import { n as u, t as d } from "./type-59d01fc89060.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `vertebrate-skin-and-reproduction-on-land-v1-209b75b015e4.json`,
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
      moistSkin: t.formatMessage(g.moistSkin),
      dryScales: t.formatMessage(g.dryScales),
      jellyEggs: t.formatMessage(g.jellyEggs),
      protectedEgg: t.formatMessage(g.protectedEgg),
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
          id: `learningBlock.vertebrateDiversity.vertebrateSkinAndReproductionOnLand.aria`,
          defaultMessage: `Why are an amphibian's moist skin and jelly-coated eggs less water-independent than reptile scales and an amniotic egg?`,
        },
        moistSkin: {
          id: `learningBlock.vertebrateDiversity.vertebrateSkinAndReproductionOnLand.moistSkin`,
          defaultMessage: `Moist skin`,
        },
        dryScales: {
          id: `learningBlock.vertebrateDiversity.vertebrateSkinAndReproductionOnLand.dryScales`,
          defaultMessage: `Dry scales`,
        },
        jellyEggs: {
          id: `learningBlock.vertebrateDiversity.vertebrateSkinAndReproductionOnLand.jellyEggs`,
          defaultMessage: `Jelly eggs`,
        },
        protectedEgg: {
          id: `learningBlock.vertebrateDiversity.vertebrateSkinAndReproductionOnLand.protectedEgg`,
          defaultMessage: `Protected egg`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-9f381a5e3a60.js.map
