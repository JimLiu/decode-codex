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
import { n as u, t as d } from "./type-feeae5b7bea7.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `root-gravitropism-auxin-reorientation-v1-e075d5cc77c9.json`,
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
      gravity: t.formatMessage(g.gravity),
      auxin: t.formatMessage(g.auxin),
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
          id: `learningBlock.plantHormones.rootGravitropismAuxinReorientation.ariaLabel`,
          defaultMessage: `Why does a sideways root bend downward after it senses gravity?`,
        },
        gravity: {
          id: `learningBlock.plantHormones.rootGravitropismAuxinReorientation.gravity`,
          defaultMessage: `Gravity`,
        },
        auxin: {
          id: `learningBlock.plantHormones.rootGravitropismAuxinReorientation.auxin`,
          defaultMessage: `Auxin`,
        },
        root: {
          id: `learningBlock.plantHormones.rootGravitropismAuxinReorientation.root`,
          defaultMessage: `Root`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-1a02e834025d.js.map
