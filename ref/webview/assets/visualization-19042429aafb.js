import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-846d6fd82f4e.js";
import { n as c, t as l } from "./type-ce71b0df47d1.js";
import { n as u, t as d } from "./conifer-tree-v1@3x-a422bf095f61.js";
import { t as f } from "./open-cone-v1@3x-676b327da4ae.js";
function p() {
  return (p = e(() => {
    `` +
      new URL(`unpollinated-cone-v1@3x-4ea75c410749.webp`, import.meta.url)
        .href;
  }))();
}
var m;
function h() {
  return (h = e(() => {
    m =
      `` +
      new URL(
        `gymnosperm-cone-pollination-and-exposed-seeds-v1-30b1adaa00cb.json`,
        import.meta.url,
      ).href;
  }))();
}
function g({ presentationMode: e }) {
  let t = n(),
    r = {
      cone: t.formatMessage({
        id: `learningBlock.GymnospermConePollinationAndExposedSeeds.cone`,
        defaultMessage: `Conifer cone`,
      }),
      ovule: t.formatMessage({
        id: `learningBlock.GymnospermConePollinationAndExposedSeeds.ovule`,
        defaultMessage: `Unfertilized ovule`,
      }),
      pollen: t.formatMessage({
        id: `learningBlock.GymnospermConePollinationAndExposedSeeds.pollen`,
        defaultMessage: `Pollen`,
      }),
      fertilization: t.formatMessage({
        id: `learningBlock.GymnospermConePollinationAndExposedSeeds.fertilization`,
        defaultMessage: `Fertilized ovule`,
      }),
      seeds: t.formatMessage({
        id: `learningBlock.GymnospermConePollinationAndExposedSeeds.seeds`,
        defaultMessage: `Exposed seeds`,
      }),
    };
  return (0, _.jsx)(a, {
    animationUrl: m,
    assetsPath: v,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.GymnospermConePollinationAndExposedSeeds.ariaLabel`,
      defaultMessage: `Trace an initially unfertilized ovule on a recognizable conifer cone through pollen arrival and fertilization to visible seeds exposed on the same cone scales.`,
    }),
    mode: `animated`,
    textReplacements: r,
    thumbnailAssetKey: c.thumbnailAssetKey,
    presentationMode: e,
  });
}
var _, v;
function y() {
  return (y = e(() => {
    (s(),
      t(),
      i(),
      l(),
      u(),
      p(),
      f(),
      h(),
      (_ = r()),
      (v = new URL(`.`, new URL(d, import.meta.url)).href));
  }))();
}
y();
export { g as GymnospermConePollinationAndExposedSeedsVisualization };
//# sourceMappingURL=visualization-19042429aafb.js.map
