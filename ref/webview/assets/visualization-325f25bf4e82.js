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
import { n as u, t as d } from "./type-2a19f75221d6.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `fungal-extracellular-digestion-v1-87730456f55c.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      food: t.formatMessage(g.food),
      enzymes: t.formatMessage(g.enzymes),
      nutrients: t.formatMessage(g.nutrients),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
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
          id: `learningBlock.fungalExtracellularDigestion.aria`,
          defaultMessage: `Watch a fungal hypha release enzymes onto external food and then absorb the resulting small nutrient molecules back into the fungus.`,
        },
        food: {
          id: `learningBlock.fungalExtracellularDigestion.food`,
          defaultMessage: `Food`,
        },
        enzymes: {
          id: `learningBlock.fungalExtracellularDigestion.enzymes`,
          defaultMessage: `Enzymes`,
        },
        nutrients: {
          id: `learningBlock.fungalExtracellularDigestion.nutrients`,
          defaultMessage: `Nutrients`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-325f25bf4e82.js.map
