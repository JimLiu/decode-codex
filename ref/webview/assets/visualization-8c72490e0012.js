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
import { n as u, t as d } from "./type-979021136373.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-diploblastic-versus-triploblastic-organization-v1-b126e527ccbf.json`,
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
          id: `learningBlock.animalDiploblasticVersusTriploblasticOrganization.aria`,
          defaultMessage: `Which germ layer distinguishes diploblastic from triploblastic animals: contrast two-layer cnidarian organization with the additional middle mesoderm of a triploblastic bilaterian.`,
        },
        ectoderm: {
          id: `learningBlock.animalDiploblasticVersusTriploblasticOrganization.ectoderm`,
          defaultMessage: `Ectoderm`,
        },
        mesoderm: {
          id: `learningBlock.animalDiploblasticVersusTriploblasticOrganization.mesoderm`,
          defaultMessage: `Mesoderm`,
        },
        endoderm: {
          id: `learningBlock.animalDiploblasticVersusTriploblasticOrganization.endoderm`,
          defaultMessage: `Endoderm`,
        },
        twoLayers: {
          id: `learningBlock.animalDiploblasticVersusTriploblasticOrganization.twoLayers`,
          defaultMessage: `2 layers`,
        },
        threeLayers: {
          id: `learningBlock.animalDiploblasticVersusTriploblasticOrganization.threeLayers`,
          defaultMessage: `3 layers`,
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
            ectoderm: t.formatMessage(h.ectoderm),
            mesoderm: t.formatMessage(h.mesoderm),
            endoderm: t.formatMessage(h.endoderm),
            twoLayers: t.formatMessage(h.twoLayers),
            threeLayers: t.formatMessage(h.threeLayers),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalDiploblasticVersusTriploblasticOrganizationVisualization };
//# sourceMappingURL=visualization-8c72490e0012.js.map
