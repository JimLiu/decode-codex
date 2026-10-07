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
import { n as u, t as d } from "./type-790391f33cd1.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`ethylene-leaf-abscission-v1-73a40cd77f2a.json`, import.meta.url)
        .href;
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
      ethylene: t.formatMessage(g.ethylene),
      zone: t.formatMessage(g.zone),
      leaf: t.formatMessage(g.leaf),
      boundary: t.formatMessage(g.boundary),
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
          id: `learningBlock.plantHormones.ethyleneLeafAbscission.ariaLabel`,
          defaultMessage: `How does a plant intentionally shed a leaf?`,
        },
        ethylene: {
          id: `learningBlock.plantHormones.ethyleneLeafAbscission.ethylene`,
          defaultMessage: `Ethylene`,
        },
        zone: {
          id: `learningBlock.plantHormones.ethyleneLeafAbscission.zone`,
          defaultMessage: `Zone`,
        },
        leaf: {
          id: `learningBlock.plantHormones.ethyleneLeafAbscission.leaf`,
          defaultMessage: `Leaf drops`,
        },
        boundary: {
          id: `learningBlock.plantHormones.ethyleneLeafAbscission.boundary`,
          defaultMessage: `Protective layer`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-e0196a7f85a1.js.map
