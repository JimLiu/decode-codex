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
import { n as l, t as u } from "./type-8924d3f45e80.js";
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: p,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(m.ariaLabel),
    mode: `animated`,
    textReplacements: {
      frozenGround: t.formatMessage(m.frozenGround),
      summerThaw: t.formatMessage(m.summerThaw),
      shallowRoots: t.formatMessage(m.shallowRoots),
      activeLayer: t.formatMessage(m.activeLayer),
      permafrost: t.formatMessage(m.permafrost),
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
            `biome-tundra-active-layer-and-permafrost-v1-53691221c13d.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        ariaLabel: {
          id: `learningBlock.biomeTundraActiveLayerAndPermafrost.ariaLabel`,
          defaultMessage: `How can tundra surface soil thaw while deeper permafrost stays frozen?`,
        },
        frozenGround: {
          id: `learningBlock.biomeTundraActiveLayerAndPermafrost.frozenGround`,
          defaultMessage: `Frozen ground`,
        },
        summerThaw: {
          id: `learningBlock.biomeTundraActiveLayerAndPermafrost.summerThaw`,
          defaultMessage: `Summer thaw`,
        },
        shallowRoots: {
          id: `learningBlock.biomeTundraActiveLayerAndPermafrost.shallowRoots`,
          defaultMessage: `Shallow roots`,
        },
        activeLayer: {
          id: `learningBlock.biomeTundraActiveLayerAndPermafrost.activeLayer`,
          defaultMessage: `Active layer`,
        },
        permafrost: {
          id: `learningBlock.biomeTundraActiveLayerAndPermafrost.permafrost`,
          defaultMessage: `Permafrost`,
        },
      })));
  }))();
}
h();
export { d as Visualization };
//# sourceMappingURL=visualization-37d11e7f6295.js.map
