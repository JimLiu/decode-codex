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
import { n as s, r as c, t as l } from "./asset-urls-b74085468ad7.js";
import { n as u, t as d } from "./type-fd02dcfeacd9.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `dna-replication-okazaki-fragment-joining-v1-a0ec2a0d437e.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      primer: t.formatMessage(g.primer),
      replace: t.formatMessage(g.replace),
      ligase: t.formatMessage(g.ligase),
      continuous: t.formatMessage(g.continuous),
    },
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      a(),
      d(),
      s(),
      p(),
      (h = i()),
      (g = t({
        primer: {
          id: `learningBlock.dnaReplicationOkazakiFragmentJoining.primer`,
          defaultMessage: `RNA primer`,
        },
        replace: {
          id: `learningBlock.dnaReplicationOkazakiFragmentJoining.replace`,
          defaultMessage: `Replace with DNA`,
        },
        ligase: {
          id: `learningBlock.dnaReplicationOkazakiFragmentJoining.ligase`,
          defaultMessage: `Ligase seals`,
        },
        continuous: {
          id: `learningBlock.dnaReplicationOkazakiFragmentJoining.continuous`,
          defaultMessage: `Continuous DNA`,
        },
        aria: {
          id: `learningBlock.dnaReplicationOkazakiFragmentJoining.aria`,
          defaultMessage: `Okazaki-fragment joining: an RNA primer between adjacent lagging fragments is removed, DNA polymerase replaces the primer region with DNA, and DNA ligase seals the remaining backbone nick to produce one continuous DNA daughter.`,
        },
      })));
  }))();
}
_();
export { m as DnaReplicationOkazakiFragmentJoiningVisualization };
//# sourceMappingURL=visualization-59c2fea8d950.js.map
