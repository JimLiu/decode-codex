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
import { n as u, t as d } from "./type-ba1da8d050b8.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `dna-replication-rna-primer-initiation-v1-15df9eef7794.json`,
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
      template: t.formatMessage(g.template),
      primer: t.formatMessage(g.primer),
      primase: t.formatMessage(g.primase),
      polymerase: t.formatMessage(g.polymerase),
      threeHydroxyl: `3′-OH`,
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
        template: {
          id: `learningBlock.dnaReplicationRnaPrimerInitiation.template`,
          defaultMessage: `Template`,
        },
        primer: {
          id: `learningBlock.dnaReplicationRnaPrimerInitiation.primer`,
          defaultMessage: `RNA primer`,
        },
        primase: {
          id: `learningBlock.dnaReplicationRnaPrimerInitiation.primase`,
          defaultMessage: `Primase`,
        },
        polymerase: {
          id: `learningBlock.dnaReplicationRnaPrimerInitiation.polymerase`,
          defaultMessage: `Polymerase`,
        },
        aria: {
          id: `learningBlock.dnaReplicationRnaPrimerInitiation.aria`,
          defaultMessage: `RNA primer initiation: primase first lays a short RNA primer complementary to an exposed DNA template, producing a free three-prime hydroxyl. Only then can DNA polymerase extend new DNA from that existing three-prime end.`,
        },
      })));
  }))();
}
_();
export { m as DnaReplicationRnaPrimerInitiationVisualization };
//# sourceMappingURL=visualization-8f791da65d86.js.map
