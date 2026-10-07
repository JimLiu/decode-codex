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
import { n as s, r as c, t as l } from "./asset-urls-e424889de0f5.js";
import { n as u, t as d } from "./type-a683f46ddd5d.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-diversity-and-body-plans-v1-e0f160666bfe.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.animalDiversityAndBodyPlans.aria`,
          defaultMessage: `Which body-plan innovations organize the major animal lineages: orient the major animal lineages using true tissues, bilateral organization, and the protostome-deuterostome split.`,
        },
        tissues: {
          id: `learningBlock.animalDiversityAndBodyPlans.tissues`,
          defaultMessage: `Tissues`,
        },
        bilateral: {
          id: `learningBlock.animalDiversityAndBodyPlans.bilateral`,
          defaultMessage: `Bilateral`,
        },
        protostomes: {
          id: `learningBlock.animalDiversityAndBodyPlans.protostomes`,
          defaultMessage: `Protostomes`,
        },
        deuterostomes: {
          id: `learningBlock.animalDiversityAndBodyPlans.deuterostomes`,
          defaultMessage: `Deuterostomes`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            tissues: t.formatMessage(h.tissues),
            bilateral: t.formatMessage(h.bilateral),
            protostomes: t.formatMessage(h.protostomes),
            deuterostomes: t.formatMessage(h.deuterostomes),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalDiversityAndBodyPlansVisualization };
//# sourceMappingURL=visualization-7a0e4064097e.js.map
