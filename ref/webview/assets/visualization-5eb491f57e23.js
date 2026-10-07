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
import { n as s, t as c } from "./type-191de9d49e6a.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `enzyme-substrate-saturation-kinetics-v1-d96fe4e8ccab.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r(),
    n = {
      rate: t.formatMessage(p.rate),
      substrate: t.formatMessage(p.substrate),
      maximum: t.formatMessage(p.maximum),
      saturation: t.formatMessage(p.saturation),
    };
  return (0, f.jsx)(o, {
    animationUrl: l,
    ariaLabel: t.formatMessage(p.aria),
    mode: `static`,
    textReplacements: n,
    thumbnailAssetKey: s.thumbnailAssetKey,
    presentationMode: e,
  });
}
var f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (f = i()),
      (p = t({
        aria: {
          id: `learningBlock.enzymeSubstrateSaturationKinetics.aria`,
          defaultMessage: `Why does more substrate eventually stop increasing reaction rate? Explain why increasing substrate concentration raises reaction rate only until a fixed population of enzyme active sites becomes saturated and the rate approaches its maximum.`,
        },
        rate: {
          id: `learningBlock.enzymeSubstrateSaturationKinetics.rate`,
          defaultMessage: `Rate`,
        },
        substrate: {
          id: `learningBlock.enzymeSubstrateSaturationKinetics.substrate`,
          defaultMessage: `Substrate [S]`,
        },
        maximum: {
          id: `learningBlock.enzymeSubstrateSaturationKinetics.maximum`,
          defaultMessage: `Maximum rate`,
        },
        saturation: {
          id: `learningBlock.enzymeSubstrateSaturationKinetics.saturation`,
          defaultMessage: `Saturation`,
        },
      })));
  }))();
}
m();
export { d as Visualization };
//# sourceMappingURL=visualization-5eb491f57e23.js.map
