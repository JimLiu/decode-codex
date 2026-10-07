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
import { n as u, t as d } from "./type-f0cbe3382bff.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`amoeba-phagocytosis-v1-e6f7065415d1.json`, import.meta.url).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      food: t.formatMessage(g.food),
      pseudopods: t.formatMessage(g.pseudopods),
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
          id: `learningBlock.amoebaPhagocytosis.aria`,
          defaultMessage: `Follow one food particle as amoeba pseudopods surround it and enclose it in an internal food vacuole during phagocytosis.`,
        },
        food: {
          id: `learningBlock.amoebaPhagocytosis.food`,
          defaultMessage: `Food`,
        },
        pseudopods: {
          id: `learningBlock.amoebaPhagocytosis.pseudopods`,
          defaultMessage: `Pseudopods`,
        },
        foodVacuole: {
          id: `learningBlock.amoebaPhagocytosis.foodVacuole`,
          defaultMessage: `Food vacuole`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-aabe07f61052.js.map
