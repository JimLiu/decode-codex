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
import { n as u, t as d } from "./type-61ce21314989.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-major-phyla-and-body-plan-traits-v1-36686704f240.json`,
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
          id: `learningBlock.animalMajorPhylaAndBodyPlanTraits.aria`,
          defaultMessage: `Which recognizable representatives summarize the major animal phyla: identify representative sponge, cnidarian, annelid, mollusk, arthropod, echinoderm, and chordate body plans.`,
        },
        sponge: {
          id: `learningBlock.animalMajorPhylaAndBodyPlanTraits.sponge`,
          defaultMessage: `Sponge`,
        },
        cnidarian: {
          id: `learningBlock.animalMajorPhylaAndBodyPlanTraits.cnidarian`,
          defaultMessage: `Cnidarian`,
        },
        arthropod: {
          id: `learningBlock.animalMajorPhylaAndBodyPlanTraits.arthropod`,
          defaultMessage: `Arthropod`,
        },
        echinoderm: {
          id: `learningBlock.animalMajorPhylaAndBodyPlanTraits.echinoderm`,
          defaultMessage: `Echinoderm`,
        },
        annelid: {
          id: `learningBlock.animalMajorPhylaAndBodyPlanTraits.annelid`,
          defaultMessage: `Annelid`,
        },
        mollusk: {
          id: `learningBlock.animalMajorPhylaAndBodyPlanTraits.mollusk`,
          defaultMessage: `Mollusk`,
        },
        chordate: {
          id: `learningBlock.animalMajorPhylaAndBodyPlanTraits.chordate`,
          defaultMessage: `Chordate`,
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
            sponge: t.formatMessage(h.sponge),
            cnidarian: t.formatMessage(h.cnidarian),
            arthropod: t.formatMessage(h.arthropod),
            echinoderm: t.formatMessage(h.echinoderm),
            annelid: t.formatMessage(h.annelid),
            mollusk: t.formatMessage(h.mollusk),
            chordate: t.formatMessage(h.chordate),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalMajorPhylaAndBodyPlanTraitsVisualization };
//# sourceMappingURL=visualization-6a43465308c5.js.map
