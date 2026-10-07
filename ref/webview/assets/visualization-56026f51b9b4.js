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
import { n as s, t as c } from "./type-c705ba5329ea.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `x-linked-dominant-father-daughter-transmission-v1-3c1f62c52faa.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        father: {
          id: `learningBlock.xLinkedDominantFatherDaughterTransmission.father`,
          defaultMessage: `Father`,
        },
        mother: {
          id: `learningBlock.xLinkedDominantFatherDaughterTransmission.mother`,
          defaultMessage: `Mother`,
        },
        allDaughters: {
          id: `learningBlock.xLinkedDominantFatherDaughterTransmission.allDaughters`,
          defaultMessage: `All daughters`,
        },
        noSons: {
          id: `learningBlock.xLinkedDominantFatherDaughterTransmission.noSons`,
          defaultMessage: `No sons`,
        },
        aria: {
          id: `learningBlock.xLinkedDominantFatherDaughterTransmission.aria`,
          defaultMessage: `An affected father with a dominant X-linked allele and an unaffected mother have two affected daughters and two unaffected sons. Every daughter inherits the father's affected X chromosome; every son inherits his Y, so no son receives the affected paternal X.`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            father: t.formatMessage(f.father),
            mother: t.formatMessage(f.mother),
            fatherGenotype: `XᴰY`,
            motherGenotype: `XᵈXᵈ`,
            daughterOne: `XᴰXᵈ`,
            daughterTwo: `XᴰXᵈ`,
            sonOne: `XᵈY`,
            sonTwo: `XᵈY`,
            allDaughters: t.formatMessage(f.allDaughters),
            noSons: t.formatMessage(f.noSons),
          },
        });
      }));
  }))();
}
m();
export { p as XLinkedDominantFatherDaughterTransmissionVisualization };
//# sourceMappingURL=visualization-56026f51b9b4.js.map
