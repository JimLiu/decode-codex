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
import { n as u, t as d } from "./type-94770f08d250.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-acoelomate-pseudocoelomate-coelomate-v1-b100897b0069.json`,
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
          id: `learningBlock.animalAcoelomatePseudocoelomateCoelomate.aria`,
          defaultMessage: `How does mesoderm lining distinguish the three body-cavity plans: compare absent, partially mesoderm-lined, and completely mesoderm-lined body cavities in corresponding animal cross-sections.`,
        },
        ectoderm: {
          id: `learningBlock.animalAcoelomatePseudocoelomateCoelomate.ectoderm`,
          defaultMessage: `Ectoderm`,
        },
        mesoderm: {
          id: `learningBlock.animalAcoelomatePseudocoelomateCoelomate.mesoderm`,
          defaultMessage: `Mesoderm`,
        },
        endoderm: {
          id: `learningBlock.animalAcoelomatePseudocoelomateCoelomate.endoderm`,
          defaultMessage: `Endoderm`,
        },
        noCavity: {
          id: `learningBlock.animalAcoelomatePseudocoelomateCoelomate.noCavity`,
          defaultMessage: `No cavity`,
        },
        partial: {
          id: `learningBlock.animalAcoelomatePseudocoelomateCoelomate.partial`,
          defaultMessage: `Partial`,
        },
        complete: {
          id: `learningBlock.animalAcoelomatePseudocoelomateCoelomate.complete`,
          defaultMessage: `Complete`,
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
            noCavity: t.formatMessage(h.noCavity),
            partial: t.formatMessage(h.partial),
            complete: t.formatMessage(h.complete),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalAcoelomatePseudocoelomateCoelomateVisualization };
//# sourceMappingURL=visualization-6415729fc908.js.map
