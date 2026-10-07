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
import { n as s, t as c } from "./type-9bb95b49538f.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `transcription-factor-combinatorial-control-v1-69d81a655535.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r(),
    n = {
      one: t.formatMessage(p.one),
      two: t.formatMessage(p.two),
      low: t.formatMessage(p.low),
      high: t.formatMessage(p.high),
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
          id: `learningBlock.transcriptionFactorCombinatorialControl.aria`,
          defaultMessage: `Two copies of the same regulatory sequence compare weak transcription with one activator against stronger expression when the full transcription-factor combination binds.`,
        },
        one: {
          id: `learningBlock.transcriptionFactorCombinatorialControl.one`,
          defaultMessage: `One factor`,
        },
        two: {
          id: `learningBlock.transcriptionFactorCombinatorialControl.two`,
          defaultMessage: `Two factors`,
        },
        low: {
          id: `learningBlock.transcriptionFactorCombinatorialControl.low`,
          defaultMessage: `Low RNA`,
        },
        high: {
          id: `learningBlock.transcriptionFactorCombinatorialControl.high`,
          defaultMessage: `High RNA`,
        },
      })));
  }))();
}
m();
export { d as Visualization };
//# sourceMappingURL=visualization-3ca6d43c6149.js.map
