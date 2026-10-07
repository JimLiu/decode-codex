import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b6e1607abec3.js";
import { n as l, t as u } from "./type-fccea7da84e7.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `symbiosis-outcome-comparison-v1-60fa9752058b.json`,
        import.meta.url,
      ).href;
  }))();
}
function p({ presentationMode: e }) {
  let t = n(),
    r = {
      mutualism: t.formatMessage({
        id: `learningBlock.communityEcology.symbiosisOutcomeComparison.mutualism`,
        defaultMessage: `Mutualism`,
      }),
      commensalism: t.formatMessage({
        id: `learningBlock.communityEcology.symbiosisOutcomeComparison.commensalism`,
        defaultMessage: `Commensalism`,
      }),
      parasitism: t.formatMessage({
        id: `learningBlock.communityEcology.symbiosisOutcomeComparison.parasitism`,
        defaultMessage: `Parasitism`,
      }),
    },
    i = t.formatMessage({
      id: `learningBlock.communityEcology.symbiosisOutcomeComparison.ariaLabel`,
      defaultMessage: `Compare mutualism, commensalism, and parasitism by the effect each partnership has on both participants.`,
    });
  return (0, m.jsx)(a, {
    animationUrl: d,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: i,
    mode: `static`,
    textReplacements: r,
    thumbnailAssetKey: l.thumbnailAssetKey,
    presentationMode: e,
  });
}
var m;
function h() {
  return (h = e(() => {
    (t(), i(), u(), o(), f(), (m = r()));
  }))();
}
h();
export { p as SymbiosisOutcomeComparisonVisualization };
//# sourceMappingURL=visualization-fc2a43a7bf98.js.map
