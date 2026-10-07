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
import { n as s, r as c, t as l } from "./asset-urls-3779e7102bbf.js";
import { n as u, t as d } from "./type-87446c096512.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `biodiversity-conservation-population-risk-v1-f6c0e80bec61.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      isolated: t.formatMessage(g.isolated),
      connected: t.formatMessage(g.connected),
      fewIndividuals: t.formatMessage(g.fewIndividuals),
      manyIndividuals: t.formatMessage(g.manyIndividuals),
      oneVariant: t.formatMessage(g.oneVariant),
      twoVariants: t.formatMessage(g.twoVariants),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.ariaLabel),
    mode: `static`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        isolated: {
          id: `learningBlock.biodiversityConservationPopulationRisk.isolated`,
          defaultMessage: `Isolated`,
        },
        connected: {
          id: `learningBlock.biodiversityConservationPopulationRisk.connected`,
          defaultMessage: `Connected`,
        },
        fewIndividuals: {
          id: `learningBlock.biodiversityConservationPopulationRisk.fewIndividuals`,
          defaultMessage: `2 individuals`,
        },
        manyIndividuals: {
          id: `learningBlock.biodiversityConservationPopulationRisk.manyIndividuals`,
          defaultMessage: `6 individuals`,
        },
        oneVariant: {
          id: `learningBlock.biodiversityConservationPopulationRisk.oneVariant`,
          defaultMessage: `1 variant`,
        },
        twoVariants: {
          id: `learningBlock.biodiversityConservationPopulationRisk.twoVariants`,
          defaultMessage: `2 variants`,
        },
        ariaLabel: {
          id: `learningBlock.biodiversityConservationPopulationRisk.ariaLabel`,
          defaultMessage: `Two individuals in an isolated habitat carry one inherited variant, while six individuals in two connected habitats carry two inherited variants; larger connected populations can retain more genetic diversity, without guaranteeing survival.`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-fb909007c097.js.map
