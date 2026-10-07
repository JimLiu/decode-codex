import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b6e1607abec3.js";
import { n as l, t as u } from "./type-58a325bee689.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `mutualism-cleaning-partnership-v1-2b3b131ac870.json`,
        import.meta.url,
      ).href;
  }))();
}
function p({ presentationMode: e }) {
  let t = n(),
    r = {
      cleaner: t.formatMessage({
        id: `learningBlock.communityEcology.mutualismCleaningPartnership.cleaner`,
        defaultMessage: `Cleaner`,
      }),
      host: t.formatMessage({
        id: `learningBlock.communityEcology.mutualismCleaningPartnership.host`,
        defaultMessage: `Host`,
      }),
      bothBenefit: t.formatMessage({
        id: `learningBlock.communityEcology.mutualismCleaningPartnership.bothBenefit`,
        defaultMessage: `Both benefit`,
      }),
    },
    i = t.formatMessage({
      id: `learningBlock.communityEcology.mutualismCleaningPartnership.ariaLabel`,
      defaultMessage: `Explain how a cleaning bird obtains food while its mammal partner benefits from reduced parasite burden.`,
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
export { p as MutualismCleaningPartnershipVisualization };
//# sourceMappingURL=visualization-6ae63c7bb8b3.js.map
