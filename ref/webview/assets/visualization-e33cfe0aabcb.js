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
import { n as u, t as d } from "./type-eab69d4e0986.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `meiosis-one-versus-meiosis-two-v1-6cc8bcf01fa3.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      divisionOne: t.formatMessage(g.divisionOne),
      divisionTwo: t.formatMessage(g.divisionTwo),
      homologs: t.formatMessage(g.homologs),
      sisters: t.formatMessage(g.sisters),
      reduction: t.formatMessage(g.reduction),
      equational: t.formatMessage(g.equational),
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
          id: `learningBlock.meiosisOneVersusMeiosisTwo.aria`,
          defaultMessage: `Meiosis I separates maternal and paternal homologs and changes 2n to n; meiosis II separates sister chromatids while preserving n.`,
        },
        divisionOne: {
          id: `learningBlock.meiosisOneVersusMeiosisTwo.divisionOne`,
          defaultMessage: `Meiosis I`,
        },
        divisionTwo: {
          id: `learningBlock.meiosisOneVersusMeiosisTwo.divisionTwo`,
          defaultMessage: `Meiosis II`,
        },
        homologs: {
          id: `learningBlock.meiosisOneVersusMeiosisTwo.homologs`,
          defaultMessage: `Homologs`,
        },
        sisters: {
          id: `learningBlock.meiosisOneVersusMeiosisTwo.sisters`,
          defaultMessage: `Sisters`,
        },
        reduction: {
          id: `learningBlock.meiosisOneVersusMeiosisTwo.reduction`,
          defaultMessage: `2n → n`,
        },
        equational: {
          id: `learningBlock.meiosisOneVersusMeiosisTwo.equational`,
          defaultMessage: `n → n`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-e33cfe0aabcb.js.map
