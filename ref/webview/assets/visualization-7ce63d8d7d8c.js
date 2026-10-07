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
import { n as s, t as c } from "./type-36cf057d68b8.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(`dna-replication-v1-480a8814dc70.json`, import.meta.url).href;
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
      origin: t.formatMessage(p.origin),
      daughter: t.formatMessage(p.daughter),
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
          id: `learningBlock.dnaReplication.parent`,
          defaultMessage: `Parent DNA`,
        },
        origin: {
          id: `learningBlock.dnaReplication.origin`,
          defaultMessage: `Origin`,
        },
        daughter: {
          id: `learningBlock.dnaReplication.daughter`,
          defaultMessage: `2 DNA copies`,
        },
        old: { id: `learningBlock.dnaReplication.old`, defaultMessage: `Old` },
        new: { id: `learningBlock.dnaReplication.new`, defaultMessage: `New` },
        aria: {
          id: `learningBlock.dnaReplication.aria`,
          defaultMessage: `DNA replication overview: one parental DNA duplex opens at an origin and forms two daughter duplexes, each containing one original parental strand and one newly synthesized complementary strand.`,
        },
      })));
  }))();
}
m();
export { d as DnaReplicationVisualization };
//# sourceMappingURL=visualization-7ce63d8d7d8c.js.map
