import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-846d6fd82f4e.js";
import { n as c, t as l } from "./fern-sporophyte-v1@3x-22ce1d4c9727.js";
import { n as u, t as d } from "./type-4357ee6b3888.js";
function f() {
  return (f = e(() => {
    `` +
      new URL(`fern-gametophyte-v1@3x-860cec097761.webp`, import.meta.url).href;
  }))();
}
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(
        `fern-sporophyte-gametophyte-life-cycle-v1-13b2fc21315e.json`,
        import.meta.url,
      ).href;
  }))();
}
function h({ presentationMode: e }) {
  let t = n(),
    r = {
      sporophyte: t.formatMessage({
        id: `learningBlock.FernSporophyteGametophyteLifeCycle.sporophyte`,
        defaultMessage: `Fern sporophyte · 2n`,
      }),
      gametophyte: t.formatMessage({
        id: `learningBlock.FernSporophyteGametophyteLifeCycle.gametophyte`,
        defaultMessage: `Gametophyte · n`,
      }),
      meiosis: t.formatMessage({
        id: `learningBlock.FernSporophyteGametophyteLifeCycle.meiosis`,
        defaultMessage: `Meiosis → spore · n`,
      }),
      fertilization: t.formatMessage({
        id: `learningBlock.FernSporophyteGametophyteLifeCycle.fertilization`,
        defaultMessage: `Sperm + egg · n`,
      }),
      zygote: t.formatMessage({
        id: `learningBlock.FernSporophyteGametophyteLifeCycle.zygote`,
        defaultMessage: `New sporophyte · 2n`,
      }),
    };
  return (0, g.jsx)(a, {
    animationUrl: p,
    assetsPath: _,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.FernSporophyteGametophyteLifeCycle.ariaLabel`,
      defaultMessage: `Trace a dominant diploid fern sporophyte through meiosis, a haploid spore, an independent heart-shaped gametophyte, water-dependent gamete fusion, and a diploid zygote that becomes a new sporophyte.`,
    }),
    mode: `animated`,
    textReplacements: r,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var g, _;
function v() {
  return (v = e(() => {
    (s(),
      t(),
      i(),
      d(),
      c(),
      f(),
      m(),
      (g = r()),
      (_ = new URL(`.`, new URL(l, import.meta.url)).href));
  }))();
}
v();
export { h as FernSporophyteGametophyteLifeCycleVisualization };
//# sourceMappingURL=visualization-954407508dfb.js.map
