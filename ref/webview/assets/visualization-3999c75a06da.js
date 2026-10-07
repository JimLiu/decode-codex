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
import { n as u, t as d } from "./type-ed582bc170d9.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `gamete-chromosome-combination-diversity-v1-c09d00d9dff2.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      twoPairs: t.formatMessage(g.twoPairs),
      mm: t.formatMessage(g.mm),
      mp: t.formatMessage(g.mp),
      pm: t.formatMessage(g.pm),
      pp: t.formatMessage(g.pp),
      fourTypes: t.formatMessage(g.fourTypes),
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
          id: `learningBlock.gameteChromosomeCombinationDiversity.aria`,
          defaultMessage: `Across meiotic cells with two homologous chromosome pairs, four possible haploid gamete types contain maternal/maternal, maternal/paternal, paternal/maternal, or paternal/paternal chromosome combinations.`,
        },
        twoPairs: {
          id: `learningBlock.gameteChromosomeCombinationDiversity.twoPairs`,
          defaultMessage: `2 pairs`,
        },
        mm: {
          id: `learningBlock.gameteChromosomeCombinationDiversity.mm`,
          defaultMessage: `MM`,
        },
        mp: {
          id: `learningBlock.gameteChromosomeCombinationDiversity.mp`,
          defaultMessage: `MP`,
        },
        pm: {
          id: `learningBlock.gameteChromosomeCombinationDiversity.pm`,
          defaultMessage: `PM`,
        },
        pp: {
          id: `learningBlock.gameteChromosomeCombinationDiversity.pp`,
          defaultMessage: `PP`,
        },
        fourTypes: {
          id: `learningBlock.gameteChromosomeCombinationDiversity.fourTypes`,
          defaultMessage: `4 gamete types`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-3999c75a06da.js.map
