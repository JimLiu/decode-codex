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
import { n as u, t as d } from "./type-7771be7086de.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `fungal-septate-and-coenocytic-hyphae-v1-d181e968dec5.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      septate: t.formatMessage(g.septate),
      septa: t.formatMessage(g.septa),
      coenocytic: t.formatMessage(g.coenocytic),
      noSepta: t.formatMessage(g.noSepta),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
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
          id: `learningBlock.fungalSeptateAndCoenocyticHyphae.aria`,
          defaultMessage: `Compare a mushroom-associated septate fungal hypha with visible cross-walls against a bread-mold coenocytic hypha containing multiple nuclei without cross-walls.`,
        },
        septate: {
          id: `learningBlock.fungalSeptateAndCoenocyticHyphae.septate`,
          defaultMessage: `Septate`,
        },
        septa: {
          id: `learningBlock.fungalSeptateAndCoenocyticHyphae.septa`,
          defaultMessage: `Septa`,
        },
        coenocytic: {
          id: `learningBlock.fungalSeptateAndCoenocyticHyphae.coenocytic`,
          defaultMessage: `Coenocytic`,
        },
        noSepta: {
          id: `learningBlock.fungalSeptateAndCoenocyticHyphae.noSepta`,
          defaultMessage: `No septa`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-2b06581bf062.js.map
