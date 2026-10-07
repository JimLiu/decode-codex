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
import { n as u, t as d } from "./type-79df90570682.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `vertebrate-diversity-and-adaptations-v1-cebeecb6acb7.json`,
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
      backbone: t.formatMessage(g.backbone),
      fish: t.formatMessage(g.fish),
      amphibians: t.formatMessage(g.amphibians),
      reptiles: t.formatMessage(g.reptiles),
      birds: t.formatMessage(g.birds),
      mammals: t.formatMessage(g.mammals),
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
          id: `learningBlock.vertebrateDiversity.vertebrateDiversityAndAdaptations.aria`,
          defaultMessage: `How do fish, amphibians, reptiles, birds, and mammals share a backbone while adapting to different habitats?`,
        },
        backbone: {
          id: `learningBlock.vertebrateDiversity.vertebrateDiversityAndAdaptations.backbone`,
          defaultMessage: `Shared backbone`,
        },
        fish: {
          id: `learningBlock.vertebrateDiversity.vertebrateDiversityAndAdaptations.fish`,
          defaultMessage: `Fish`,
        },
        amphibians: {
          id: `learningBlock.vertebrateDiversity.vertebrateDiversityAndAdaptations.amphibians`,
          defaultMessage: `Amphibians`,
        },
        reptiles: {
          id: `learningBlock.vertebrateDiversity.vertebrateDiversityAndAdaptations.reptiles`,
          defaultMessage: `Reptiles`,
        },
        birds: {
          id: `learningBlock.vertebrateDiversity.vertebrateDiversityAndAdaptations.birds`,
          defaultMessage: `Birds`,
        },
        mammals: {
          id: `learningBlock.vertebrateDiversity.vertebrateDiversityAndAdaptations.mammals`,
          defaultMessage: `Mammals`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-50e6f78ef87b.js.map
