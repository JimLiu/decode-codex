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
import { n as u, t as d } from "./type-cfb2e291bbf8.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `florigen-leaf-to-shoot-apex-v1-18e494acb3e9.json`,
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
      leaf: t.formatMessage(g.leaf),
      florigen: t.formatMessage(g.florigen),
      flower: t.formatMessage(g.flower),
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
          id: `learningBlock.plantHormones.florigenLeafToShootApex.ariaLabel`,
          defaultMessage: `How does a leaf's seasonal light cue make a distant shoot tip form a flower?`,
        },
        leaf: {
          id: `learningBlock.plantHormones.florigenLeafToShootApex.leaf`,
          defaultMessage: `Leaf`,
        },
        florigen: {
          id: `learningBlock.plantHormones.florigenLeafToShootApex.florigen`,
          defaultMessage: `Florigen`,
        },
        flower: {
          id: `learningBlock.plantHormones.florigenLeafToShootApex.flower`,
          defaultMessage: `Flower`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-bc8c9974d838.js.map
