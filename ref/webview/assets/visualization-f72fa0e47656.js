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
import { i as s, r as c, t as l } from "./asset-urls-81f43b1f797a.js";
import { n as u, t as d } from "./type-e455190d0e52.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`evidence-for-evolution-v1-46ae44ca0bad.json`, import.meta.url)
        .href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      c(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.evidenceForEvolution.aria`,
          defaultMessage: `Which independent observations support descent from common ancestors?`,
        },
        anatomy: {
          id: `learningBlock.evidenceForEvolution.anatomy`,
          defaultMessage: `Anatomy`,
        },
        embryos: {
          id: `learningBlock.evidenceForEvolution.embryos`,
          defaultMessage: `Embryos`,
        },
        fossils: {
          id: `learningBlock.evidenceForEvolution.fossils`,
          defaultMessage: `Fossils`,
        },
        dna: {
          id: `learningBlock.evidenceForEvolution.dna`,
          defaultMessage: `DNA`,
        },
        geography: {
          id: `learningBlock.evidenceForEvolution.geography`,
          defaultMessage: `Geography`,
        },
        ancestor: {
          id: `learningBlock.evidenceForEvolution.ancestor`,
          defaultMessage: `Ancestor`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            anatomy: t.formatMessage(h.anatomy),
            embryos: t.formatMessage(h.embryos),
            fossils: t.formatMessage(h.fossils),
            dna: t.formatMessage(h.dna),
            geography: t.formatMessage(h.geography),
            ancestor: t.formatMessage(h.ancestor),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as EvidenceForEvolutionVisualization };
//# sourceMappingURL=visualization-f72fa0e47656.js.map
