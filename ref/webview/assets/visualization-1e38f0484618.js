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
import { n as l, t as u } from "./type-d871c36afffe.js";
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: p,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(m.ariaLabel),
    mode: `static`,
    textReplacements: {
      canopy: t.formatMessage(m.canopy),
      understory: t.formatMessage(m.understory),
      floor: t.formatMessage(m.floor),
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
            `biome-tropical-rainforest-canopy-layers-v1-7fbc17c3e1d8.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        ariaLabel: {
          id: `learningBlock.biomeTropicalRainforestCanopyLayers.ariaLabel`,
          defaultMessage: `How does a tropical rainforest organize vegetation into vertical layers?`,
        },
        canopy: {
          id: `learningBlock.biomeTropicalRainforestCanopyLayers.canopy`,
          defaultMessage: `Canopy`,
        },
        understory: {
          id: `learningBlock.biomeTropicalRainforestCanopyLayers.understory`,
          defaultMessage: `Understory`,
        },
        floor: {
          id: `learningBlock.biomeTropicalRainforestCanopyLayers.floor`,
          defaultMessage: `Forest floor`,
        },
      })));
  }))();
}
h();
export { d as Visualization };
//# sourceMappingURL=visualization-1e38f0484618.js.map
