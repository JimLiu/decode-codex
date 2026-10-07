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
import { r as s, t as c } from "./asset-urls-51f9c62405d9.js";
import { t as l } from "./asset-urls-dd18001507b7.js";
import { n as u, t as d } from "./type-c64579b37e0d.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `evolutionary-time-fossils-and-major-transitions-v1-bf279d2d2b4f.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      microbes: t.formatMessage(g.microbes),
      oxygen: t.formatMessage(g.oxygen),
      complexCells: t.formatMessage(g.complexCells),
      manyCells: t.formatMessage(g.manyCells),
      land: t.formatMessage(g.land),
      loss: t.formatMessage(g.loss),
    },
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      a(),
      d(),
      l(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.evolutionaryTime.evolutionaryTimeFossilsAndMajorTransitions.aria`,
          defaultMessage: `How do Earth's major biological transitions fit into one branching history of life?`,
        },
        microbes: {
          id: `learningBlock.evolutionaryTime.evolutionaryTimeFossilsAndMajorTransitions.microbes`,
          defaultMessage: `Microbes`,
        },
        oxygen: {
          id: `learningBlock.evolutionaryTime.evolutionaryTimeFossilsAndMajorTransitions.oxygen`,
          defaultMessage: `O₂`,
        },
        complexCells: {
          id: `learningBlock.evolutionaryTime.evolutionaryTimeFossilsAndMajorTransitions.complexCells`,
          defaultMessage: `Complex cells`,
        },
        manyCells: {
          id: `learningBlock.evolutionaryTime.evolutionaryTimeFossilsAndMajorTransitions.manyCells`,
          defaultMessage: `Many cells`,
        },
        land: {
          id: `learningBlock.evolutionaryTime.evolutionaryTimeFossilsAndMajorTransitions.land`,
          defaultMessage: `Land`,
        },
        loss: {
          id: `learningBlock.evolutionaryTime.evolutionaryTimeFossilsAndMajorTransitions.loss`,
          defaultMessage: `Loss`,
        },
      })));
  }))();
}
_();
export { m as EvolutionaryTimeFossilsAndMajorTransitionsVisualization };
//# sourceMappingURL=visualization-c29b8cda8e7c.js.map
