import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, r as o, t as s } from "./asset-urls-618233c75fdc.js";
import {
  n as c,
  t as l,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as u, t as d } from "./type-ae71bdeade15.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `root-hydrotropism-moisture-gradient-v1-987ec1bc0c2a.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(l, {
    animationUrl: f,
    assetsPath: o,
    imageAssetUrls: a,
    ariaLabel: t.formatMessage(g.ariaLabel),
    mode: `animated`,
    textReplacements: {
      water: t.formatMessage(g.water),
      aba: t.formatMessage(g.aba),
      root: t.formatMessage(g.root),
    },
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      c(),
      d(),
      p(),
      (h = i()),
      (g = t({
        ariaLabel: {
          id: `learningBlock.plantHormones.rootHydrotropismMoistureGradient.ariaLabel`,
          defaultMessage: `How can a growing root change direction toward wetter soil?`,
        },
        water: {
          id: `learningBlock.plantHormones.rootHydrotropismMoistureGradient.water`,
          defaultMessage: `Water`,
        },
        aba: {
          id: `learningBlock.plantHormones.rootHydrotropismMoistureGradient.aba`,
          defaultMessage: `ABA`,
        },
        root: {
          id: `learningBlock.plantHormones.rootHydrotropismMoistureGradient.root`,
          defaultMessage: `Root`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-44aab307d1c5.js.map
