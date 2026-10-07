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
import { n as s, r as c } from "./asset-urls-46300507968d.js";
import { n as l, t as u } from "./type-197658cebff3.js";
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: p,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(m.ariaLabel),
    mode: `animated`,
    textReplacements: {
      summer: t.formatMessage(m.summer),
      autumn: t.formatMessage(m.autumn),
      winter: t.formatMessage(m.winter),
    },
    thumbnailAssetKey: l.thumbnailAssetKey,
    presentationMode: e,
  });
}
var f, p, m;
function h() {
  return (h = e(() => {
    (s(),
      n(),
      a(),
      u(),
      (f = i()),
      (p = new URL(
        `` +
          new URL(
            `biome-temperate-forest-seasonal-leaf-change-v1-33ffdcb722a7.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        ariaLabel: {
          id: `learningBlock.biomeTemperateForestSeasonalLeafChange.ariaLabel`,
          defaultMessage: `Why does a temperate deciduous tree lose its leaves between growing seasons?`,
        },
        summer: {
          id: `learningBlock.biomeTemperateForestSeasonalLeafChange.summer`,
          defaultMessage: `Summer`,
        },
        autumn: {
          id: `learningBlock.biomeTemperateForestSeasonalLeafChange.autumn`,
          defaultMessage: `Leaf fall`,
        },
        winter: {
          id: `learningBlock.biomeTemperateForestSeasonalLeafChange.winter`,
          defaultMessage: `Winter`,
        },
      })));
  }))();
}
h();
export { d as Visualization };
//# sourceMappingURL=visualization-28578c6c289b.js.map
