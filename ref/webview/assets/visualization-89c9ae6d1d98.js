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
import { n as s, t as c } from "./type-92ba5f9b9ddc.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `coding-strand-mrna-sequence-relationship-v1-fd5d91836415.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        aria: {
          id: `learningBlock.codingStrandMrnaSequenceRelationship.aria`,
          defaultMessage: `The coding DNA sequence A T G C A is antiparallel and complementary to template DNA T A C G T. The RNA sequence A U G C A matches coding DNA except that uracil replaces thymine.`,
        },
        coding: {
          id: `learningBlock.codingStrandMrnaSequenceRelationship.coding`,
          defaultMessage: `Coding`,
        },
        template: {
          id: `learningBlock.codingStrandMrnaSequenceRelationship.template`,
          defaultMessage: `Template`,
        },
        mrna: {
          id: `learningBlock.codingStrandMrnaSequenceRelationship.mrna`,
          defaultMessage: `mRNA`,
        },
        thymineUracil: {
          id: `learningBlock.codingStrandMrnaSequenceRelationship.thymineUracil`,
          defaultMessage: `DNA T → RNA U`,
        },
      })),
      (p = (e) => ({
        coding: e.formatMessage(f.coding),
        template: e.formatMessage(f.template),
        mrna: e.formatMessage(f.mrna),
        thymineUracil: e.formatMessage(f.thymineUracil),
      })),
      (m = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          textReplacements: p(t),
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as CodingStrandMrnaSequenceRelationshipVisualization };
//# sourceMappingURL=visualization-89c9ae6d1d98.js.map
