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
import { n as s, r as c, t as l } from "./asset-urls-d123914bbcd6.js";
import { n as u, t as d } from "./type-10c6b91f46d9.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `paramecium-conjugation-genetic-exchange-v1-8ca524fbf4d3.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      partners: t.formatMessage(g.partners),
      exchange: t.formatMessage(g.exchange),
      stillTwo: t.formatMessage(g.stillTwo),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: n,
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
          id: `learningBlock.parameciumConjugationGeneticExchange.aria`,
          defaultMessage: `Observe two paramecia temporarily connect, exchange nuclear genetic material in opposite directions, and separate as the same two cells.`,
        },
        partners: {
          id: `learningBlock.parameciumConjugationGeneticExchange.partners`,
          defaultMessage: `Two ciliates`,
        },
        exchange: {
          id: `learningBlock.parameciumConjugationGeneticExchange.exchange`,
          defaultMessage: `DNA exchanged`,
        },
        stillTwo: {
          id: `learningBlock.parameciumConjugationGeneticExchange.stillTwo`,
          defaultMessage: `Still two cells`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-bf7b438f41f4.js.map
