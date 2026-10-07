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
import { i as s, r as c, t as l } from "./asset-urls-81f43b1f797a.js";
import { n as u, t as d } from "./type-9f05b607c84d.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `evolution-fossil-strata-relative-age-v1-f51c1dab3dd3.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      c(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.evolutionFossilStrataRelativeAge.aria`,
          defaultMessage: `How does undisturbed rock-layer position order fossil evidence through time?`,
        },
        younger: {
          id: `learningBlock.evolutionFossilStrataRelativeAge.younger`,
          defaultMessage: `Younger`,
        },
        middle: {
          id: `learningBlock.evolutionFossilStrataRelativeAge.middle`,
          defaultMessage: `Middle`,
        },
        older: {
          id: `learningBlock.evolutionFossilStrataRelativeAge.older`,
          defaultMessage: `Older`,
        },
        time: {
          id: `learningBlock.evolutionFossilStrataRelativeAge.time`,
          defaultMessage: `Time`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            younger: t.formatMessage(h.younger),
            middle: t.formatMessage(h.middle),
            older: t.formatMessage(h.older),
            time: t.formatMessage(h.time),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as EvolutionFossilStrataRelativeAgeVisualization };
//# sourceMappingURL=visualization-238b5dded46b.js.map
