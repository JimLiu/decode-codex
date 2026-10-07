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
import { n as s, r as c, t as l } from "./asset-urls-13aa9673626a.js";
import { n as u, t as d } from "./type-bc847d169533.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `fungal-hyphae-and-mycelium-v1-17cc0815e3d0.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      fruitingBody: t.formatMessage(g.fruitingBody),
      hypha: t.formatMessage(g.hypha),
      mycelium: t.formatMessage(g.mycelium),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: n,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.fungalHyphaeAndMycelium.aria`,
          defaultMessage: `Inspect a mushroom fruiting body above the soil and the connected branching hyphae that form most of the fungal mycelium below it.`,
        },
        fruitingBody: {
          id: `learningBlock.fungalHyphaeAndMycelium.fruitingBody`,
          defaultMessage: `Fruiting body`,
        },
        hypha: {
          id: `learningBlock.fungalHyphaeAndMycelium.hypha`,
          defaultMessage: `Hypha`,
        },
        mycelium: {
          id: `learningBlock.fungalHyphaeAndMycelium.mycelium`,
          defaultMessage: `Mycelium`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-5f6b8c621ed8.js.map
