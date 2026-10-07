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
import { n as s, t as c } from "./type-514aee4664b9.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `enzyme-ph-activity-profiles-v1-a0432bce7ca1.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r(),
    n = {
      rate: t.formatMessage(p.rate),
      ph: t.formatMessage(p.ph),
      pepsin: t.formatMessage(p.pepsin),
      trypsin: t.formatMessage(p.trypsin),
      acidic: t.formatMessage(p.acidic),
      alkaline: t.formatMessage(p.alkaline),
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
          id: `learningBlock.enzymePhActivityProfiles.aria`,
          defaultMessage: `Why do different enzymes have different optimal pH values? Compare pepsin and trypsin on shared activity-versus-pH axes to infer that each enzyme has a distinct optimum reflecting its normal chemical environment.`,
        },
        rate: {
          id: `learningBlock.enzymePhActivityProfiles.rate`,
          defaultMessage: `Rate`,
        },
        ph: {
          id: `learningBlock.enzymePhActivityProfiles.ph`,
          defaultMessage: `pH`,
        },
        pepsin: {
          id: `learningBlock.enzymePhActivityProfiles.pepsin`,
          defaultMessage: `Pepsin`,
        },
        trypsin: {
          id: `learningBlock.enzymePhActivityProfiles.trypsin`,
          defaultMessage: `Trypsin`,
        },
        acidic: {
          id: `learningBlock.enzymePhActivityProfiles.acidic`,
          defaultMessage: `2`,
        },
        alkaline: {
          id: `learningBlock.enzymePhActivityProfiles.alkaline`,
          defaultMessage: `8`,
        },
      })));
  }))();
}
m();
export { d as Visualization };
//# sourceMappingURL=visualization-a857713679d5.js.map
