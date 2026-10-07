import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-846d6fd82f4e.js";
import { n as c, t as l } from "./type-8887b8fd3dec.js";
import { n as u, t as d } from "./moss-with-sporophyte-v1@3x-c149ec38b5d8.js";
import { t as f } from "./moss-gametophyte-v1@3x-692fdc591377.js";
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(
        `moss-gametophyte-sporophyte-life-cycle-v1-3d794e0d6ea7.json`,
        import.meta.url,
      ).href;
  }))();
}
function h({ presentationMode: e }) {
  let t = n(),
    r = {
      gametophyte: t.formatMessage({
        id: `learningBlock.MossGametophyteSporophyteLifeCycle.gametophyte`,
        defaultMessage: `Moss gametophyte · n`,
      }),
      gametes: t.formatMessage({
        id: `learningBlock.MossGametophyteSporophyteLifeCycle.gametes`,
        defaultMessage: `Egg + sperm · n`,
      }),
      zygote: t.formatMessage({
        id: `learningBlock.MossGametophyteSporophyteLifeCycle.zygote`,
        defaultMessage: `Zygote · 2n`,
      }),
      sporophyte: t.formatMessage({
        id: `learningBlock.MossGametophyteSporophyteLifeCycle.sporophyte`,
        defaultMessage: `Sporophyte · 2n`,
      }),
      spores: t.formatMessage({
        id: `learningBlock.MossGametophyteSporophyteLifeCycle.spores`,
        defaultMessage: `Meiosis → spore · n`,
      }),
    };
  return (0, g.jsx)(a, {
    animationUrl: p,
    assetsPath: _,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.MossGametophyteSporophyteLifeCycle.ariaLabel`,
      defaultMessage: `Trace a dominant haploid moss gametophyte through sperm-egg fusion, a diploid zygote and attached sporophyte, meiosis in its capsule, and a haploid spore that establishes a new gametophyte.`,
    }),
    mode: `animated`,
    textReplacements: r,
    thumbnailAssetKey: c.thumbnailAssetKey,
    presentationMode: e,
  });
}
var g, _;
function v() {
  return (v = e(() => {
    (s(),
      t(),
      i(),
      l(),
      d(),
      f(),
      m(),
      (g = r()),
      (_ = new URL(`.`, new URL(u, import.meta.url)).href));
  }))();
}
v();
export { h as MossGametophyteSporophyteLifeCycleVisualization };
//# sourceMappingURL=visualization-30f193d54d03.js.map
