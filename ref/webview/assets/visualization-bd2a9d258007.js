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
import { n as s, r as c, t as l } from "./asset-urls-11e07fa2eb2a.js";
import { n as u, t as d } from "./type-7b8c4c4307c7.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `homologous-chromosome-pairing-v1-6440729853bb.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      maternal: t.formatMessage(g.maternal),
      paternal: t.formatMessage(g.paternal),
      alleleA: t.formatMessage(g.alleleA),
      alleleLowerA: t.formatMessage(g.alleleLowerA),
      alleleB: t.formatMessage(g.alleleB),
      alleleLowerB: t.formatMessage(g.alleleLowerB),
      tetrad: t.formatMessage(g.tetrad),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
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
      l(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.homologousChromosomePairing.aria`,
          defaultMessage: `One maternal and one paternal replicated chromosome pair as a four-chromatid tetrad while corresponding A/a and B/b gene loci remain aligned.`,
        },
        maternal: {
          id: `learningBlock.homologousChromosomePairing.maternal`,
          defaultMessage: `Maternal`,
        },
        paternal: {
          id: `learningBlock.homologousChromosomePairing.paternal`,
          defaultMessage: `Paternal`,
        },
        alleleA: {
          id: `learningBlock.homologousChromosomePairing.alleleA`,
          defaultMessage: `A`,
        },
        alleleLowerA: {
          id: `learningBlock.homologousChromosomePairing.alleleLowerA`,
          defaultMessage: `a`,
        },
        alleleB: {
          id: `learningBlock.homologousChromosomePairing.alleleB`,
          defaultMessage: `B`,
        },
        alleleLowerB: {
          id: `learningBlock.homologousChromosomePairing.alleleLowerB`,
          defaultMessage: `b`,
        },
        tetrad: {
          id: `learningBlock.homologousChromosomePairing.tetrad`,
          defaultMessage: `4 chromatids`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-bd2a9d258007.js.map
