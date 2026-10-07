import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-846d6fd82f4e.js";
import { n as c } from "./fern-sporophyte-v1@3x-22ce1d4c9727.js";
import { n as l, t as u } from "./moss-gametophyte-v1@3x-692fdc591377.js";
import { n as d, t as f } from "./type-8df93f6c376d.js";
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(
        `plant-nonvascular-versus-vascular-tissue-v1-3318253a9811.json`,
        import.meta.url,
      ).href;
  }))();
}
function h({ presentationMode: e }) {
  let t = n(),
    r = {
      moss: t.formatMessage({
        id: `learningBlock.PlantNonvascularVersusVascularTissue.moss`,
        defaultMessage: `Moss`,
      }),
      fern: t.formatMessage({
        id: `learningBlock.PlantNonvascularVersusVascularTissue.fern`,
        defaultMessage: `Fern`,
      }),
      noVessels: t.formatMessage({
        id: `learningBlock.PlantNonvascularVersusVascularTissue.noVessels`,
        defaultMessage: `No vessels`,
      }),
      vessels: t.formatMessage({
        id: `learningBlock.PlantNonvascularVersusVascularTissue.vessels`,
        defaultMessage: `Vessels`,
      }),
    };
  return (0, g.jsx)(a, {
    animationUrl: p,
    assetsPath: _,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.PlantNonvascularVersusVascularTissue.ariaLabel`,
      defaultMessage: `Distinguish nonvascular mosses from vascular ferns by comparing localized surface absorption with connected conducting tissue.`,
    }),
    mode: `static`,
    textReplacements: r,
    thumbnailAssetKey: d.thumbnailAssetKey,
    presentationMode: e,
  });
}
var g, _;
function v() {
  return (v = e(() => {
    (s(),
      t(),
      i(),
      f(),
      u(),
      c(),
      m(),
      (g = r()),
      (_ = new URL(`.`, new URL(l, import.meta.url)).href));
  }))();
}
v();
export { h as PlantNonvascularVersusVascularTissueVisualization };
//# sourceMappingURL=visualization-aebd5842ce33.js.map
