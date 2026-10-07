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
import { n as u, t as d } from "./type-bd028d9729f9.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `protist-diversity-and-nutrition-v1-15768149a090.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      nutrition: t.formatMessage(g.nutrition),
      amoeba: t.formatMessage(g.amoeba),
      euglena: t.formatMessage(g.euglena),
      paramecium: t.formatMessage(g.paramecium),
      kelp: t.formatMessage(g.kelp),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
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
      l(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.protistDiversityAndNutrition.aria`,
          defaultMessage: `Compare amoeba, paramecium, euglena, and kelp to see that protists vary in body form, size, and heterotrophic, photosynthetic, or mixed nutrition.`,
        },
        nutrition: {
          id: `learningBlock.protistDiversityAndNutrition.nutrition`,
          defaultMessage: `Nutrition varies`,
        },
        amoeba: {
          id: `learningBlock.protistDiversityAndNutrition.amoeba`,
          defaultMessage: `Amoeba`,
        },
        euglena: {
          id: `learningBlock.protistDiversityAndNutrition.euglena`,
          defaultMessage: `Euglena`,
        },
        paramecium: {
          id: `learningBlock.protistDiversityAndNutrition.paramecium`,
          defaultMessage: `Paramecium`,
        },
        kelp: {
          id: `learningBlock.protistDiversityAndNutrition.kelp`,
          defaultMessage: `Kelp`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-dfce11a53139.js.map
