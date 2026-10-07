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
import { i as s, r as c, t as l } from "./asset-urls-bc284ac40d1b.js";
import { n as u, t as d } from "./type-87edb06effd5.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `prokaryotic-cell-organization-v1-e7fc30c13808.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      dna: t.formatMessage(g.dna),
      ribosomes: t.formatMessage(g.ribosomes),
      membrane: t.formatMessage(g.membrane),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      c(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.prokaryoticCellOrganization.aria`,
          defaultMessage: `Where are DNA and ribosomes in a prokaryotic cell without a nucleus: DNA, Ribosomes, Membrane.`,
        },
        dna: {
          id: `learningBlock.prokaryoticCellOrganization.dna`,
          defaultMessage: `DNA`,
        },
        ribosomes: {
          id: `learningBlock.prokaryoticCellOrganization.ribosomes`,
          defaultMessage: `Ribosomes`,
        },
        membrane: {
          id: `learningBlock.prokaryoticCellOrganization.membrane`,
          defaultMessage: `Membrane`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-3e5cfd504b99.js.map
