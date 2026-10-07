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
import { t as l } from "./asset-urls-dd18001507b7.js";
import { n as u, t as d } from "./type-b439c29dc06d.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `cambrian-animal-body-plan-diversification-v1-27227a0f5158.json`,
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
    mode: `animated`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      cambrian: t.formatMessage(g.cambrian),
      boundary: t.formatMessage(g.boundary),
      earlier: t.formatMessage(g.earlier),
      diversification: t.formatMessage(g.diversification),
      duration: t.formatMessage(g.duration),
      opabinia: t.formatMessage(g.opabinia),
      trilobite: t.formatMessage(g.trilobite),
      anomalocarisFirstLine: t.formatMessage(g.anomalocarisFirstLine),
      anomalocarisSecondLine: t.formatMessage(g.anomalocarisSecondLine),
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
          id: `learningBlock.evolutionaryTime.cambrianAnimalBodyPlanDiversification.aria`,
          defaultMessage: `Why was the Cambrian diversification not the sudden origin of all life?`,
        },
        cambrian: {
          id: `learningBlock.evolutionaryTime.cambrianAnimalBodyPlanDiversification.cambrian`,
          defaultMessage: `Cambrian`,
        },
        boundary: {
          id: `learningBlock.evolutionaryTime.cambrianAnimalBodyPlanDiversification.boundary`,
          defaultMessage: `539 Ma`,
        },
        earlier: {
          id: `learningBlock.evolutionaryTime.cambrianAnimalBodyPlanDiversification.earlier`,
          defaultMessage: `Earlier life`,
        },
        diversification: {
          id: `learningBlock.evolutionaryTime.cambrianAnimalBodyPlanDiversification.diversification`,
          defaultMessage: `Animal lineages diversify`,
        },
        duration: {
          id: `learningBlock.evolutionaryTime.cambrianAnimalBodyPlanDiversification.duration`,
          defaultMessage: `Millions of years`,
        },
        opabinia: {
          id: `learningBlock.evolutionaryTime.cambrianAnimalBodyPlanDiversification.opabinia`,
          defaultMessage: `Opabinia`,
        },
        trilobite: {
          id: `learningBlock.evolutionaryTime.cambrianAnimalBodyPlanDiversification.trilobite`,
          defaultMessage: `Trilobite`,
        },
        anomalocarisFirstLine: {
          id: `learningBlock.evolutionaryTime.cambrianAnimalBodyPlanDiversification.anomalocarisFirstLine`,
          defaultMessage: `Anomalo-`,
        },
        anomalocarisSecondLine: {
          id: `learningBlock.evolutionaryTime.cambrianAnimalBodyPlanDiversification.anomalocarisSecondLine`,
          defaultMessage: `caris`,
        },
      })));
  }))();
}
_();
export { m as CambrianAnimalBodyPlanDiversificationVisualization };
//# sourceMappingURL=visualization-e045f4cc2aaa.js.map
