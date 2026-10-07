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
import { n as u, t as d } from "./type-2812b151314b.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `paramecium-ciliary-feeding-v1-c9acbcdce7dc.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      cilia: t.formatMessage(g.cilia),
      oralGroove: t.formatMessage(g.oralGroove),
      foodVacuole: t.formatMessage(g.foodVacuole),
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
          id: `learningBlock.parameciumCiliaryFeeding.aria`,
          defaultMessage: `Follow one food particle as paramecium cilia sweep it into the oral groove and enclose it inside a food vacuole.`,
        },
        cilia: {
          id: `learningBlock.parameciumCiliaryFeeding.cilia`,
          defaultMessage: `Cilia`,
        },
        oralGroove: {
          id: `learningBlock.parameciumCiliaryFeeding.oralGroove`,
          defaultMessage: `Oral groove`,
        },
        foodVacuole: {
          id: `learningBlock.parameciumCiliaryFeeding.foodVacuole`,
          defaultMessage: `Food vacuole`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-e42ed261f0f5.js.map
