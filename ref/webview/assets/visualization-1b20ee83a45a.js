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
import { n as s, r as c, t as l } from "./asset-urls-b74085468ad7.js";
import { n as u, t as d } from "./type-84a825f34b15.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `dna-replication-fork-architecture-v1-e53fbe685c7a.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      leading: t.formatMessage(g.leading),
      lagging: t.formatMessage(g.lagging),
      helicase: t.formatMessage(g.helicase),
      primers: t.formatMessage(g.primers),
      upperThree: `3′`,
      upperFive: `5′`,
      lowerFive: `5′`,
      lowerThree: `3′`,
    },
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      a(),
      d(),
      s(),
      p(),
      (h = i()),
      (g = t({
        leading: {
          id: `learningBlock.dnaReplicationForkArchitecture.leading`,
          defaultMessage: `Leading`,
        },
        lagging: {
          id: `learningBlock.dnaReplicationForkArchitecture.lagging`,
          defaultMessage: `Lagging`,
        },
        helicase: {
          id: `learningBlock.dnaReplicationForkArchitecture.helicase`,
          defaultMessage: `Helicase`,
        },
        primers: {
          id: `learningBlock.dnaReplicationForkArchitecture.primers`,
          defaultMessage: `RNA primers`,
        },
        aria: {
          id: `learningBlock.dnaReplicationForkArchitecture.aria`,
          defaultMessage: `Y-shaped DNA replication fork: helicase separates antiparallel old parental templates; a DNA polymerase extends the upper continuous leading daughter toward the right-moving fork, and lagging-strand polymerase extends multiple RNA-primer-started Okazaki fragments away from the fork.`,
        },
      })));
  }))();
}
_();
export { m as DnaReplicationForkArchitectureVisualization };
//# sourceMappingURL=visualization-1b20ee83a45a.js.map
