import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b6e1607abec3.js";
import { n as l, t as u } from "./type-b1c99b0e9519.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `primary-succession-community-assembly-v1-682b808ad471.json`,
        import.meta.url,
      ).href;
  }))();
}
function p({ presentationMode: e }) {
  let t = n(),
    r = {
      bareRock: t.formatMessage({
        id: `learningBlock.communityEcology.primarySuccessionCommunityAssembly.bareRock`,
        defaultMessage: `Bare rock`,
      }),
      soilForms: t.formatMessage({
        id: `learningBlock.communityEcology.primarySuccessionCommunityAssembly.soilForms`,
        defaultMessage: `Soil forms`,
      }),
      youngCommunity: t.formatMessage({
        id: `learningBlock.communityEcology.primarySuccessionCommunityAssembly.youngCommunity`,
        defaultMessage: `Young community`,
      }),
    },
    i = t.formatMessage({
      id: `learningBlock.communityEcology.primarySuccessionCommunityAssembly.ariaLabel`,
      defaultMessage: `Follow community assembly from bare rock through pioneer colonization and soil formation to a young plant community.`,
    });
  return (0, m.jsx)(a, {
    animationUrl: d,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: i,
    mode: `animated`,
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
export { p as PrimarySuccessionCommunityAssemblyVisualization };
//# sourceMappingURL=visualization-96960d6e88e0.js.map
