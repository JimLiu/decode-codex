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
import { n as u, t as d } from "./type-582c2660c9dc.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `phanerozoic-paleozoic-mesozoic-cenozoic-eras-v1-598d280d09f0.json`,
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
      paleozoic: t.formatMessage(g.paleozoic),
      mesozoic: t.formatMessage(g.mesozoic),
      cenozoic: t.formatMessage(g.cenozoic),
      start: t.formatMessage(g.start),
      permianBoundary: t.formatMessage(g.permianBoundary),
      cretaceousBoundary: t.formatMessage(g.cretaceousBoundary),
      today: t.formatMessage(g.today),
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
          id: `learningBlock.evolutionaryTime.phanerozoicPaleozoicMesozoicCenozoicEras.aria`,
          defaultMessage: `How do the Paleozoic, Mesozoic, and Cenozoic divide the Phanerozoic?`,
        },
        paleozoic: {
          id: `learningBlock.evolutionaryTime.phanerozoicPaleozoicMesozoicCenozoicEras.paleozoic`,
          defaultMessage: `Paleozoic`,
        },
        mesozoic: {
          id: `learningBlock.evolutionaryTime.phanerozoicPaleozoicMesozoicCenozoicEras.mesozoic`,
          defaultMessage: `Mesozoic`,
        },
        cenozoic: {
          id: `learningBlock.evolutionaryTime.phanerozoicPaleozoicMesozoicCenozoicEras.cenozoic`,
          defaultMessage: `Cenozoic`,
        },
        start: {
          id: `learningBlock.evolutionaryTime.phanerozoicPaleozoicMesozoicCenozoicEras.start`,
          defaultMessage: `539 Ma`,
        },
        permianBoundary: {
          id: `learningBlock.evolutionaryTime.phanerozoicPaleozoicMesozoicCenozoicEras.permianBoundary`,
          defaultMessage: `252 Ma`,
        },
        cretaceousBoundary: {
          id: `learningBlock.evolutionaryTime.phanerozoicPaleozoicMesozoicCenozoicEras.cretaceousBoundary`,
          defaultMessage: `66 Ma`,
        },
        today: {
          id: `learningBlock.evolutionaryTime.phanerozoicPaleozoicMesozoicCenozoicEras.today`,
          defaultMessage: `Today`,
        },
      })));
  }))();
}
_();
export { m as PhanerozoicPaleozoicMesozoicCenozoicErasVisualization };
//# sourceMappingURL=visualization-b1cebc2b0011.js.map
