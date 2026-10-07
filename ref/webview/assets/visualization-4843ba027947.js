import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b6e1607abec3.js";
import { n as l, t as u } from "./type-38f3976a9f65.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `predator-reintroduction-trophic-recovery-v1-7f636e3ae101.json`,
        import.meta.url,
      ).href;
  }))();
}
function p({ presentationMode: e }) {
  let t = n(),
    r = {
      predator: t.formatMessage({
        id: `learningBlock.communityEcology.predatorReintroductionTrophicRecovery.predator`,
        defaultMessage: `Predator`,
      }),
      herbivores: t.formatMessage({
        id: `learningBlock.communityEcology.predatorReintroductionTrophicRecovery.herbivores`,
        defaultMessage: `Herbivores`,
      }),
      producers: t.formatMessage({
        id: `learningBlock.communityEcology.predatorReintroductionTrophicRecovery.producers`,
        defaultMessage: `Producers`,
      }),
    },
    i = t.formatMessage({
      id: `learningBlock.communityEcology.predatorReintroductionTrophicRecovery.ariaLabel`,
      defaultMessage: `Predict that restoring a predator reduces herbivore pressure and indirectly allows producers to recover.`,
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
export { p as PredatorReintroductionTrophicRecoveryVisualization };
//# sourceMappingURL=visualization-4843ba027947.js.map
