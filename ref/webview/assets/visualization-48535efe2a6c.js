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
import { n as s, r as c, t as l } from "./asset-urls-e424889de0f5.js";
import { n as u, t as d } from "./type-23c40861ef25.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-incomplete-versus-complete-digestive-tract-v1-84bffe2f33c3.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.animalIncompleteVersusCompleteDigestiveTract.aria`,
          defaultMessage: `How do one-opening and two-opening digestive plans change food movement: follow food into a gastrovascular cavity with one shared opening and through a complete gut with separate mouth and anus.`,
        },
        oneOpening: {
          id: `learningBlock.animalIncompleteVersusCompleteDigestiveTract.oneOpening`,
          defaultMessage: `One opening`,
        },
        twoOpenings: {
          id: `learningBlock.animalIncompleteVersusCompleteDigestiveTract.twoOpenings`,
          defaultMessage: `Two openings`,
        },
        oneWayFlow: {
          id: `learningBlock.animalIncompleteVersusCompleteDigestiveTract.oneWayFlow`,
          defaultMessage: `One-way flow`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            oneOpening: t.formatMessage(h.oneOpening),
            twoOpenings: t.formatMessage(h.twoOpenings),
            oneWayFlow: t.formatMessage(h.oneWayFlow),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalIncompleteVersusCompleteDigestiveTractVisualization };
//# sourceMappingURL=visualization-48535efe2a6c.js.map
