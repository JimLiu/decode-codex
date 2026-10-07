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
import { n as s, t as c } from "./type-592424351345.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `gradual-versus-punctuated-fossil-change-v1-34e7800f8616.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: l,
    ariaLabel: t.formatMessage(p.aria),
    mode: `static`,
    thumbnailAssetKey: s.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      gradual: t.formatMessage(p.gradual),
      punctuated: t.formatMessage(p.punctuated),
      stasis: t.formatMessage(p.stasis),
      rapid: t.formatMessage(p.rapid),
      time: t.formatMessage(p.time),
    },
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
          id: `learningBlock.evolutionaryTime.gradualVersusPunctuatedFossilChange.aria`,
          defaultMessage: `How do gradual change and punctuated equilibrium differ in the fossil record?`,
        },
        gradual: {
          id: `learningBlock.evolutionaryTime.gradualVersusPunctuatedFossilChange.gradual`,
          defaultMessage: `Gradual`,
        },
        punctuated: {
          id: `learningBlock.evolutionaryTime.gradualVersusPunctuatedFossilChange.punctuated`,
          defaultMessage: `Punctuated`,
        },
        stasis: {
          id: `learningBlock.evolutionaryTime.gradualVersusPunctuatedFossilChange.stasis`,
          defaultMessage: `Stasis`,
        },
        rapid: {
          id: `learningBlock.evolutionaryTime.gradualVersusPunctuatedFossilChange.rapid`,
          defaultMessage: `Brief change`,
        },
        time: {
          id: `learningBlock.evolutionaryTime.gradualVersusPunctuatedFossilChange.time`,
          defaultMessage: `Time`,
        },
      })));
  }))();
}
m();
export { d as GradualVersusPunctuatedFossilChangeVisualization };
//# sourceMappingURL=visualization-1daa479026ba.js.map
