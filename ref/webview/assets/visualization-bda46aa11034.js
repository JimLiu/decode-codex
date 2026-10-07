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
import { n as s, t as c } from "./type-48ac00d257e0.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `enzyme-temperature-activity-curve-v1-8539e77adcfa.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r(),
    n = {
      rate: t.formatMessage(p.rate),
      temperature: t.formatMessage(p.temperature),
      optimum: t.formatMessage(p.optimum),
      denatured: t.formatMessage(p.denatured),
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
          id: `learningBlock.enzymeTemperatureActivityCurve.aria`,
          defaultMessage: `Why does enzyme activity peak and then fall as temperature rises? Interpret a temperature-versus-activity curve to distinguish increasing reaction activity below an enzyme-specific optimum from loss of function caused by high-temperature denaturation.`,
        },
        rate: {
          id: `learningBlock.enzymeTemperatureActivityCurve.rate`,
          defaultMessage: `Rate`,
        },
        temperature: {
          id: `learningBlock.enzymeTemperatureActivityCurve.temperature`,
          defaultMessage: `Temperature`,
        },
        optimum: {
          id: `learningBlock.enzymeTemperatureActivityCurve.optimum`,
          defaultMessage: `Optimum`,
        },
        denatured: {
          id: `learningBlock.enzymeTemperatureActivityCurve.denatured`,
          defaultMessage: `Denatured`,
        },
      })));
  }))();
}
m();
export { d as Visualization };
//# sourceMappingURL=visualization-bda46aa11034.js.map
