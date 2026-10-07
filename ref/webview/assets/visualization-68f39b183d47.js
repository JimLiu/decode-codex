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
import { i as s, r as c, t as l } from "./asset-urls-bc284ac40d1b.js";
import { n as u, t as d } from "./type-3ee19e5c3b04.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `chloroplast-structure-and-photosynthesis-v1-af33356a5078.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      chloroplast: t.formatMessage(g.chloroplast),
      light: t.formatMessage(g.light),
      thylakoids: t.formatMessage(g.thylakoids),
      stroma: t.formatMessage(g.stroma),
      sugar: t.formatMessage(g.sugar),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      c(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.chloroplastStructureAndPhotosynthesis.aria`,
          defaultMessage: `How do chloroplast structures support photosynthesis: Chloroplast, Light, Thylakoids, Stroma, Sugar.`,
        },
        chloroplast: {
          id: `learningBlock.chloroplastStructureAndPhotosynthesis.chloroplast`,
          defaultMessage: `Chloroplast`,
        },
        light: {
          id: `learningBlock.chloroplastStructureAndPhotosynthesis.light`,
          defaultMessage: `Light`,
        },
        thylakoids: {
          id: `learningBlock.chloroplastStructureAndPhotosynthesis.thylakoids`,
          defaultMessage: `Thylakoids`,
        },
        stroma: {
          id: `learningBlock.chloroplastStructureAndPhotosynthesis.stroma`,
          defaultMessage: `Stroma`,
        },
        sugar: {
          id: `learningBlock.chloroplastStructureAndPhotosynthesis.sugar`,
          defaultMessage: `Sugar`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-68f39b183d47.js.map
