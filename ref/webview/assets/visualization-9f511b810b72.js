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
import { n as u, t as d } from "./type-eeca5948c7c2.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `vertebrate-jawless-versus-jawed-fish-v1-1bdcffd51bb7.json`,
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
      jawless: t.formatMessage(g.jawless),
      jaws: t.formatMessage(g.jaws),
      pairedFins: t.formatMessage(g.pairedFins),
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
          id: `learningBlock.vertebrateDiversity.vertebrateJawlessVersusJawedFish.aria`,
          defaultMessage: `How did jaws and paired appendages distinguish jawed fishes from jawless vertebrates?`,
        },
        jawless: {
          id: `learningBlock.vertebrateDiversity.vertebrateJawlessVersusJawedFish.jawless`,
          defaultMessage: `Jawless`,
        },
        jaws: {
          id: `learningBlock.vertebrateDiversity.vertebrateJawlessVersusJawedFish.jaws`,
          defaultMessage: `Jaws`,
        },
        pairedFins: {
          id: `learningBlock.vertebrateDiversity.vertebrateJawlessVersusJawedFish.pairedFins`,
          defaultMessage: `Paired fins`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-9f511b810b72.js.map
