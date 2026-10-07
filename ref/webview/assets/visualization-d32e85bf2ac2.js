import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-846d6fd82f4e.js";
import { n as c } from "./fruit-cross-section-v1@3x-d76e692e88d0.js";
import { n as l, t as u } from "./open-cone-v1@3x-676b327da4ae.js";
import { n as d, t as f } from "./type-594d18be1033.js";
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(
        `plant-gymnosperm-versus-angiosperm-seed-enclosure-v1-f16f9d4aadd5.json`,
        import.meta.url,
      ).href;
  }))();
}
function h({ presentationMode: e }) {
  let t = n(),
    r = {
      cone: t.formatMessage({
        id: `learningBlock.PlantGymnospermVersusAngiospermSeedEnclosure.cone`,
        defaultMessage: `Cone`,
      }),
      fruit: t.formatMessage({
        id: `learningBlock.PlantGymnospermVersusAngiospermSeedEnclosure.fruit`,
        defaultMessage: `Fruit`,
      }),
      exposed: t.formatMessage({
        id: `learningBlock.PlantGymnospermVersusAngiospermSeedEnclosure.exposed`,
        defaultMessage: `Exposed seeds`,
      }),
      enclosed: t.formatMessage({
        id: `learningBlock.PlantGymnospermVersusAngiospermSeedEnclosure.enclosed`,
        defaultMessage: `Enclosed seeds`,
      }),
    };
  return (0, g.jsx)(a, {
    animationUrl: p,
    assetsPath: _,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.PlantGymnospermVersusAngiospermSeedEnclosure.ariaLabel`,
      defaultMessage: `Compare gymnosperm seeds exposed on cone scales with angiosperm seeds enclosed inside an ovary-derived fruit while recognizing that both groups produce seeds.`,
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
export { h as PlantGymnospermVersusAngiospermSeedEnclosureVisualization };
//# sourceMappingURL=visualization-d32e85bf2ac2.js.map
