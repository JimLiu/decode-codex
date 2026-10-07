import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b6e1607abec3.js";
import { n as l, t as u } from "./type-c87ab31932ad.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `predator-removal-trophic-cascade-v1-b7163b31cbbf.json`,
        import.meta.url,
      ).href;
  }))();
}
function p({ presentationMode: e }) {
  let t = n(),
    r = {
      predator: t.formatMessage({
        id: `learningBlock.communityEcology.predatorRemovalTrophicCascade.predator`,
        defaultMessage: `Predator`,
      }),
      removed: t.formatMessage({
        id: `learningBlock.communityEcology.predatorRemovalTrophicCascade.removed`,
        defaultMessage: `Removed`,
      }),
      herbivores: t.formatMessage({
        id: `learningBlock.communityEcology.predatorRemovalTrophicCascade.herbivores`,
        defaultMessage: `Herbivores`,
      }),
      producers: t.formatMessage({
        id: `learningBlock.communityEcology.predatorRemovalTrophicCascade.producers`,
        defaultMessage: `Producers`,
      }),
    },
    i = t.formatMessage({
      id: `learningBlock.communityEcology.predatorRemovalTrophicCascade.ariaLabel`,
      defaultMessage: `Predict that removing a top predator first increases herbivores and then decreases producers through greater herbivory.`,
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
export { p as PredatorRemovalTrophicCascadeVisualization };
//# sourceMappingURL=visualization-95c71cc46754.js.map
