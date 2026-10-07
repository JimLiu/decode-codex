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
import { n as s, t as c } from "./type-865ce1221646.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `dna-replication-semiconservative-inheritance-v1-d92f62fe2d89.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: l,
    ariaLabel: t.formatMessage(p.aria),
    mode: `static`,
    thumbnailAssetKey: s.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      parent: t.formatMessage(p.parent),
      daughterOne: t.formatMessage(p.daughterOne),
      daughterTwo: t.formatMessage(p.daughterTwo),
      old: t.formatMessage(p.old),
      new: t.formatMessage(p.new),
    },
  });
}
var f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (f = i()),
      (p = t({
        parent: {
          id: `learningBlock.dnaReplicationSemiconservativeInheritance.parent`,
          defaultMessage: `Parent`,
        },
        daughterOne: {
          id: `learningBlock.dnaReplicationSemiconservativeInheritance.daughterOne`,
          defaultMessage: `Daughter 1`,
        },
        daughterTwo: {
          id: `learningBlock.dnaReplicationSemiconservativeInheritance.daughterTwo`,
          defaultMessage: `Daughter 2`,
        },
        old: {
          id: `learningBlock.dnaReplicationSemiconservativeInheritance.old`,
          defaultMessage: `Old`,
        },
        new: {
          id: `learningBlock.dnaReplicationSemiconservativeInheritance.new`,
          defaultMessage: `New`,
        },
        aria: {
          id: `learningBlock.dnaReplicationSemiconservativeInheritance.aria`,
          defaultMessage: `Semiconservative inheritance: an original DNA duplex separates into two daughters. Daughter one contains the first old strand plus one new complementary strand; daughter two contains the second old strand plus one new complementary strand.`,
        },
      })));
  }))();
}
m();
export { d as DnaReplicationSemiconservativeInheritanceVisualization };
//# sourceMappingURL=visualization-767a6558c23e.js.map
