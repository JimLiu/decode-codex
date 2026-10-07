import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b6e1607abec3.js";
import { n as l, t as u } from "./type-58e653f36fa9.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `secondary-succession-ecosystem-recovery-v1-9c2ec12d5d6d.json`,
        import.meta.url,
      ).href;
  }))();
}
function p({ presentationMode: e }) {
  let t = n(),
    r = {
      soilRemains: t.formatMessage({
        id: `learningBlock.communityEcology.secondarySuccessionEcosystemRecovery.soilRemains`,
        defaultMessage: `Soil remains`,
      }),
      regrowth: t.formatMessage({
        id: `learningBlock.communityEcology.secondarySuccessionEcosystemRecovery.regrowth`,
        defaultMessage: `Regrowth`,
      }),
      youngCommunity: t.formatMessage({
        id: `learningBlock.communityEcology.secondarySuccessionEcosystemRecovery.youngCommunity`,
        defaultMessage: `Young community`,
      }),
    },
    i = t.formatMessage({
      id: `learningBlock.communityEcology.secondarySuccessionEcosystemRecovery.ariaLabel`,
      defaultMessage: `Explain how a disturbed community recovers through grasses, shrubs, and young trees while retained soil and surviving roots persist.`,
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
export { p as SecondarySuccessionEcosystemRecoveryVisualization };
//# sourceMappingURL=visualization-de1f12e40271.js.map
