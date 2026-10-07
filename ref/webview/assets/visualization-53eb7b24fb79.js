import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-7503dd5d9f07.js";
import { n as c, r as l, t as u } from "./asset-urls-b6e1607abec3.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `commensalism-nesting-partnership-v1-746e669f9e23.json`,
        import.meta.url,
      ).href;
  }))();
}
function p({ presentationMode: e }) {
  let t = n(),
    r = {
      bird: t.formatMessage({
        id: `learningBlock.communityEcology.commensalismNestingPartnership.bird`,
        defaultMessage: `Bird`,
      }),
      tree: t.formatMessage({
        id: `learningBlock.communityEcology.commensalismNestingPartnership.tree`,
        defaultMessage: `Tree`,
      }),
      unaffected: t.formatMessage({
        id: `learningBlock.communityEcology.commensalismNestingPartnership.unaffected`,
        defaultMessage: `Unaffected`,
      }),
    },
    i = t.formatMessage({
      id: `learningBlock.communityEcology.commensalismNestingPartnership.ariaLabel`,
      defaultMessage: `Identify a relationship in which a nesting bird benefits while the supporting tree is not measurably affected.`,
    });
  return (0, m.jsx)(a, {
    animationUrl: d,
    assetsPath: u,
    imageAssetUrls: l,
    ariaLabel: i,
    mode: `static`,
    textReplacements: r,
    thumbnailAssetKey: o.thumbnailAssetKey,
    presentationMode: e,
  });
}
var m;
function h() {
  return (h = e(() => {
    (t(), i(), s(), c(), f(), (m = r()));
  }))();
}
h();
export { p as CommensalismNestingPartnershipVisualization };
//# sourceMappingURL=visualization-53eb7b24fb79.js.map
