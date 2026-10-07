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
import { i as s, n as c, r as l } from "./asset-urls-81f43b1f797a.js";
import { n as u, t as d } from "./type-e38b20b2bf6b.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `evolution-homologous-vertebrate-forelimbs-v1-62efd1da7e77.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.evolutionHomologousVertebrateForelimbs.aria`,
          defaultMessage: `How can an arm, a wing, and a flipper reveal the same inherited forelimb plan?`,
        },
        arm: {
          id: `learningBlock.evolutionHomologousVertebrateForelimbs.arm`,
          defaultMessage: `Arm`,
        },
        wing: {
          id: `learningBlock.evolutionHomologousVertebrateForelimbs.wing`,
          defaultMessage: `Wing`,
        },
        flipper: {
          id: `learningBlock.evolutionHomologousVertebrateForelimbs.flipper`,
          defaultMessage: `Flipper`,
        },
        oneBone: {
          id: `learningBlock.evolutionHomologousVertebrateForelimbs.oneBone`,
          defaultMessage: `1 bone`,
        },
        twoBones: {
          id: `learningBlock.evolutionHomologousVertebrateForelimbs.twoBones`,
          defaultMessage: `2 bones`,
        },
        wrist: {
          id: `learningBlock.evolutionHomologousVertebrateForelimbs.wrist`,
          defaultMessage: `Wrist`,
        },
        digits: {
          id: `learningBlock.evolutionHomologousVertebrateForelimbs.digits`,
          defaultMessage: `Digits`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            arm: t.formatMessage(h.arm),
            wing: t.formatMessage(h.wing),
            flipper: t.formatMessage(h.flipper),
            oneBone: t.formatMessage(h.oneBone),
            twoBones: t.formatMessage(h.twoBones),
            wrist: t.formatMessage(h.wrist),
            digits: t.formatMessage(h.digits),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as EvolutionHomologousVertebrateForelimbsVisualization };
//# sourceMappingURL=visualization-e4444cbc3023.js.map
