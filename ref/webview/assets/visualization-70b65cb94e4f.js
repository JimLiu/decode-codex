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
import { n as s, t as c } from "./type-215b73e31187.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `enzyme-inhibition-kinetics-comparison-v1-534de6d1a2fc.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r(),
    n = {
      rate: t.formatMessage(p.rate),
      substrate: t.formatMessage(p.substrate),
      control: t.formatMessage(p.control),
      competitive: t.formatMessage(p.competitive),
      noncompetitive: t.formatMessage(p.noncompetitive),
      maximum: t.formatMessage(p.maximum),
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
          id: `learningBlock.enzymeInhibitionKineticsComparison.aria`,
          defaultMessage: `Which inhibition can extra substrate overcome? Compare uninhibited, competitive, and pure noncompetitive reaction-rate curves to infer that additional substrate overcomes competitive inhibition but cannot restore the lower maximum rate caused by noncompetitive inhibition.`,
        },
        rate: {
          id: `learningBlock.enzymeInhibitionKineticsComparison.rate`,
          defaultMessage: `Rate`,
        },
        substrate: {
          id: `learningBlock.enzymeInhibitionKineticsComparison.substrate`,
          defaultMessage: `Substrate [S]`,
        },
        control: {
          id: `learningBlock.enzymeInhibitionKineticsComparison.control`,
          defaultMessage: `Control`,
        },
        competitive: {
          id: `learningBlock.enzymeInhibitionKineticsComparison.competitive`,
          defaultMessage: `Competitive`,
        },
        noncompetitive: {
          id: `learningBlock.enzymeInhibitionKineticsComparison.noncompetitive`,
          defaultMessage: `Noncompetitive`,
        },
        maximum: {
          id: `learningBlock.enzymeInhibitionKineticsComparison.maximum`,
          defaultMessage: `Same maximum`,
        },
      })));
  }))();
}
m();
export { d as Visualization };
//# sourceMappingURL=visualization-70b65cb94e4f.js.map
