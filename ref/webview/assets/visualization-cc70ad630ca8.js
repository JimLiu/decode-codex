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
import { r as s, t as c } from "./asset-urls-51f9c62405d9.js";
import { t as l } from "./asset-urls-c4d632059b62.js";
import { n as u, t as d } from "./type-216aa557c026.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `oldest-fossil-and-unsampled-ghost-lineage-v1-80c9fe9ee627.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      origin: t.formatMessage(g.origin),
      firstFossil: t.formatMessage(g.firstFossil),
      unsampled: t.formatMessage(g.unsampled),
      originAge: t.formatMessage(g.originAge),
      fossilAge: t.formatMessage(g.fossilAge),
      minimum: t.formatMessage(g.minimum),
      younger: t.formatMessage(g.younger),
    },
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      a(),
      d(),
      l(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.evolutionaryTime.oldestFossilAndUnsampledGhostLineage.aria`,
          defaultMessage: `Why does the oldest discovered fossil provide only a minimum age for its lineage?`,
        },
        origin: {
          id: `learningBlock.evolutionaryTime.oldestFossilAndUnsampledGhostLineage.origin`,
          defaultMessage: `Inferred origin`,
        },
        firstFossil: {
          id: `learningBlock.evolutionaryTime.oldestFossilAndUnsampledGhostLineage.firstFossil`,
          defaultMessage: `Oldest fossil`,
        },
        unsampled: {
          id: `learningBlock.evolutionaryTime.oldestFossilAndUnsampledGhostLineage.unsampled`,
          defaultMessage: `Unsampled gap`,
        },
        originAge: {
          id: `learningBlock.evolutionaryTime.oldestFossilAndUnsampledGhostLineage.originAge`,
          defaultMessage: `340 Ma`,
        },
        fossilAge: {
          id: `learningBlock.evolutionaryTime.oldestFossilAndUnsampledGhostLineage.fossilAge`,
          defaultMessage: `270 Ma`,
        },
        minimum: {
          id: `learningBlock.evolutionaryTime.oldestFossilAndUnsampledGhostLineage.minimum`,
          defaultMessage: `Minimum age`,
        },
        younger: {
          id: `learningBlock.evolutionaryTime.oldestFossilAndUnsampledGhostLineage.younger`,
          defaultMessage: `Younger`,
        },
      })));
  }))();
}
_();
export { m as OldestFossilAndUnsampledGhostLineageVisualization };
//# sourceMappingURL=visualization-cc70ad630ca8.js.map
