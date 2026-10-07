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
import { n as u, t as d } from "./type-c275a732f227.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `vertebrate-convergent-aquatic-body-shapes-v1-71d442700df2.json`,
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
      fish: t.formatMessage(g.fish),
      mammal: t.formatMessage(g.mammal),
      bird: t.formatMessage(g.bird),
      sameHabitat: t.formatMessage(g.sameHabitat),
      differentAncestry: t.formatMessage(g.differentAncestry),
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
          id: `learningBlock.vertebrateDiversity.vertebrateConvergentAquaticBodyShapes.aria`,
          defaultMessage: `Why do a shark, whale, and penguin share aquatic streamlining despite belonging to different vertebrate lineages?`,
        },
        fish: {
          id: `learningBlock.vertebrateDiversity.vertebrateConvergentAquaticBodyShapes.fish`,
          defaultMessage: `Fish`,
        },
        mammal: {
          id: `learningBlock.vertebrateDiversity.vertebrateConvergentAquaticBodyShapes.mammal`,
          defaultMessage: `Mammal`,
        },
        bird: {
          id: `learningBlock.vertebrateDiversity.vertebrateConvergentAquaticBodyShapes.bird`,
          defaultMessage: `Bird`,
        },
        sameHabitat: {
          id: `learningBlock.vertebrateDiversity.vertebrateConvergentAquaticBodyShapes.sameHabitat`,
          defaultMessage: `Same habitat`,
        },
        differentAncestry: {
          id: `learningBlock.vertebrateDiversity.vertebrateConvergentAquaticBodyShapes.differentAncestry`,
          defaultMessage: `Different ancestry`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-3f07394fd6d4.js.map
