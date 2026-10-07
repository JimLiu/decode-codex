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
import { n as s, t as c } from "./type-867ac10bacdb.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `normal-red-blood-cell-v1@3x-8423c75662ae.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `sickled-red-blood-cell-v1@3x-d28bb0ece450.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var p, m, h;
function g() {
  return (g = e(() => {
    (u(),
      f(),
      (p = { normalRedBloodCell: l, sickledRedBloodCell: d }),
      (m = p.normalRedBloodCell.slice(
        0,
        p.normalRedBloodCell.lastIndexOf(`/`) + 1,
      )),
      (h = {
        "normal-red-blood-cell-v1@3x.webp": l,
        "sickled-red-blood-cell-v1@3x.webp": d,
      }));
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(
        `mutation-dna-rna-protein-phenotype-v1-759993efe9a7.json`,
        import.meta.url,
      ).href;
  }))();
}
var y, b, x;
function S() {
  return (S = e(() => {
    (n(),
      g(),
      a(),
      c(),
      v(),
      (y = i()),
      (b = t({
        aria: {
          id: `learningBlock.mutationDnaRnaProteinPhenotype.aria`,
          defaultMessage: `In an HBB sickle-cell example, coding DNA GAG changes to GTG, messenger RNA GAG changes to GUG, and hemoglobin glutamate changes to valine; matching normal and sickled red blood cells illustrate how a DNA change can contribute to a cellular phenotype.`,
        },
        dna: {
          id: `learningBlock.mutationDnaRnaProteinPhenotype.dna`,
          defaultMessage: `DNA`,
        },
        rna: {
          id: `learningBlock.mutationDnaRnaProteinPhenotype.rna`,
          defaultMessage: `RNA`,
        },
        protein: {
          id: `learningBlock.mutationDnaRnaProteinPhenotype.protein`,
          defaultMessage: `Protein`,
        },
        normal: {
          id: `learningBlock.mutationDnaRnaProteinPhenotype.normal`,
          defaultMessage: `Normal`,
        },
        sickled: {
          id: `learningBlock.mutationDnaRnaProteinPhenotype.sickled`,
          defaultMessage: `Sickled`,
        },
      })),
      (x = ({ presentationMode: e }) => {
        let t = r();
        return (0, y.jsx)(o, {
          animationUrl: _,
          assetsPath: m,
          imageAssetUrls: h,
          ariaLabel: t.formatMessage(b.aria),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            dna: t.formatMessage(b.dna),
            rna: t.formatMessage(b.rna),
            protein: t.formatMessage(b.protein),
            normal: t.formatMessage(b.normal),
            sickled: t.formatMessage(b.sickled),
          },
        });
      }));
  }))();
}
S();
export { x as Visualization };
//# sourceMappingURL=visualization-49c1ce2287c1.js.map
