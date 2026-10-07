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
import { r as s, t as c } from "./asset-urls-51f9c62405d9.js";
import { t as l } from "./asset-urls-c4d632059b62.js";
import { n as u, t as d } from "./type-5dac37ab176d.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `relative-versus-radiometric-fossil-dating-v1-746225932eb2.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      relative: t.formatMessage(g.relative),
      numerical: t.formatMessage(g.numerical),
      younger: t.formatMessage(g.younger),
      older: t.formatMessage(g.older),
      upperAge: t.formatMessage(g.upperAge),
      lowerAge: t.formatMessage(g.lowerAge),
    },
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      a(),
      d(),
      l(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.evolutionaryTime.relativeVersusRadiometricFossilDating.aria`,
          defaultMessage: `How does a fossil's layer order differ from a radiometrically measured numerical age?`,
        },
        relative: {
          id: `learningBlock.evolutionaryTime.relativeVersusRadiometricFossilDating.relative`,
          defaultMessage: `Relative`,
        },
        numerical: {
          id: `learningBlock.evolutionaryTime.relativeVersusRadiometricFossilDating.numerical`,
          defaultMessage: `Numerical`,
        },
        younger: {
          id: `learningBlock.evolutionaryTime.relativeVersusRadiometricFossilDating.younger`,
          defaultMessage: `Younger`,
        },
        older: {
          id: `learningBlock.evolutionaryTime.relativeVersusRadiometricFossilDating.older`,
          defaultMessage: `Older`,
        },
        upperAge: {
          id: `learningBlock.evolutionaryTime.relativeVersusRadiometricFossilDating.upperAge`,
          defaultMessage: `110 Ma`,
        },
        lowerAge: {
          id: `learningBlock.evolutionaryTime.relativeVersusRadiometricFossilDating.lowerAge`,
          defaultMessage: `120 Ma`,
        },
      })));
  }))();
}
_();
export { m as RelativeVersusRadiometricFossilDatingVisualization };
//# sourceMappingURL=visualization-6fcad9b97b55.js.map
