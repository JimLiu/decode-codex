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
import { n as s, t as c } from "./type-4d8787b10dc9.js";
import { n as l, r as u, t as d } from "./asset-urls-ad847ea032bd.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`dna-and-rna-structure-v1-a16a4bc0f747.json`, import.meta.url)
        .href;
  }))();
}
var m, h, g, _;
function v() {
  return (v = e(() => {
    (n(),
      a(),
      c(),
      l(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.dnaAndRnaStructure.aria`,
          defaultMessage: `A coding DNA strand runs five prime to three prime above its antiparallel template strand. RNA polymerase connects the template to a complementary messenger RNA sequence that matches coding DNA except that uracil replaces thymine.`,
        },
        coding: {
          id: `learningBlock.dnaAndRnaStructure.coding`,
          defaultMessage: `Coding`,
        },
        template: {
          id: `learningBlock.dnaAndRnaStructure.template`,
          defaultMessage: `Template`,
        },
        mrna: {
          id: `learningBlock.dnaAndRnaStructure.mrna`,
          defaultMessage: `mRNA`,
        },
        polymerase: {
          id: `learningBlock.dnaAndRnaStructure.polymerase`,
          defaultMessage: `RNA polymerase`,
        },
      })),
      (g = (e) => ({
        coding: e.formatMessage(h.coding),
        template: e.formatMessage(h.template),
        mrna: e.formatMessage(h.mrna),
        polymerase: e.formatMessage(h.polymerase),
      })),
      (_ = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: d,
          imageAssetUrls: u,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: g(t),
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
v();
export { _ as DnaAndRnaStructureVisualization };
//# sourceMappingURL=visualization-1acccac27ad5.js.map
