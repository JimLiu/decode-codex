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
import { n as s, t as c } from "./type-42aa1ee5e675.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `enzyme-activation-energy-profile-v1-3503204fe875.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r(),
    n = {
      energy: t.formatMessage(p.energy),
      progress: t.formatMessage(p.progress),
      uncatalyzed: t.formatMessage(p.uncatalyzed),
      catalyzed: t.formatMessage(p.catalyzed),
      deltaG: t.formatMessage(p.deltaG),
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
          id: `learningBlock.enzymeActivationEnergyProfile.aria`,
          defaultMessage: `What does an enzyme change on a reaction-energy diagram? Compare catalyzed and uncatalyzed reaction-energy profiles to infer that enzymes lower activation energy without changing reactant energy, product energy, or the net free-energy change.`,
        },
        energy: {
          id: `learningBlock.enzymeActivationEnergyProfile.energy`,
          defaultMessage: `Energy`,
        },
        progress: {
          id: `learningBlock.enzymeActivationEnergyProfile.progress`,
          defaultMessage: `Progress`,
        },
        uncatalyzed: {
          id: `learningBlock.enzymeActivationEnergyProfile.uncatalyzed`,
          defaultMessage: `No enzyme`,
        },
        catalyzed: {
          id: `learningBlock.enzymeActivationEnergyProfile.catalyzed`,
          defaultMessage: `With enzyme`,
        },
        deltaG: {
          id: `learningBlock.enzymeActivationEnergyProfile.deltaG`,
          defaultMessage: `Same ΔG`,
        },
      })));
  }))();
}
m();
export { d as Visualization };
//# sourceMappingURL=visualization-6821d94adf32.js.map
