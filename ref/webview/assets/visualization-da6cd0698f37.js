import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b6e1607abec3.js";
import { n as l, t as u } from "./type-e2995816cc04.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `parasitism-host-exploitation-v1-456e7145ed59.json`,
        import.meta.url,
      ).href;
  }))();
}
function p({ presentationMode: e }) {
  let t = n(),
    r = {
      parasite: t.formatMessage({
        id: `learningBlock.communityEcology.parasitismHostExploitation.parasite`,
        defaultMessage: `Parasite`,
      }),
      host: t.formatMessage({
        id: `learningBlock.communityEcology.parasitismHostExploitation.host`,
        defaultMessage: `Host`,
      }),
      hostHarmed: t.formatMessage({
        id: `learningBlock.communityEcology.parasitismHostExploitation.hostHarmed`,
        defaultMessage: `Host harmed`,
      }),
    },
    i = t.formatMessage({
      id: `learningBlock.communityEcology.parasitismHostExploitation.ariaLabel`,
      defaultMessage: `Explain how an attached parasite obtains resources while harming a living host.`,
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
export { p as ParasitismHostExploitationVisualization };
//# sourceMappingURL=visualization-da6cd0698f37.js.map
