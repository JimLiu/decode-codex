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
import { n as u, t as d } from "./type-a3f39ff38550.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `geologic-deep-time-precambrian-phanerozoic-scale-v1-21f52cbd9d11.json`,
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
      precambrian: t.formatMessage(g.precambrian),
      phanerozoic: t.formatMessage(g.phanerozoic),
      formation: t.formatMessage(g.formation),
      boundary: t.formatMessage(g.boundary),
      today: t.formatMessage(g.today),
      life: t.formatMessage(g.life),
      oxygen: t.formatMessage(g.oxygen),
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
          id: `learningBlock.evolutionaryTime.geologicDeepTimePrecambrianPhanerozoicScale.aria`,
          defaultMessage: `How much of Earth's history elapsed before abundant animal fossils appeared?`,
        },
        precambrian: {
          id: `learningBlock.evolutionaryTime.geologicDeepTimePrecambrianPhanerozoicScale.precambrian`,
          defaultMessage: `Precambrian`,
        },
        phanerozoic: {
          id: `learningBlock.evolutionaryTime.geologicDeepTimePrecambrianPhanerozoicScale.phanerozoic`,
          defaultMessage: `Phanerozoic`,
        },
        formation: {
          id: `learningBlock.evolutionaryTime.geologicDeepTimePrecambrianPhanerozoicScale.formation`,
          defaultMessage: `4.54 Ga`,
        },
        boundary: {
          id: `learningBlock.evolutionaryTime.geologicDeepTimePrecambrianPhanerozoicScale.boundary`,
          defaultMessage: `0.54 Ga`,
        },
        today: {
          id: `learningBlock.evolutionaryTime.geologicDeepTimePrecambrianPhanerozoicScale.today`,
          defaultMessage: `Today`,
        },
        life: {
          id: `learningBlock.evolutionaryTime.geologicDeepTimePrecambrianPhanerozoicScale.life`,
          defaultMessage: `Life`,
        },
        oxygen: {
          id: `learningBlock.evolutionaryTime.geologicDeepTimePrecambrianPhanerozoicScale.oxygen`,
          defaultMessage: `O₂`,
        },
      })));
  }))();
}
_();
export { m as GeologicDeepTimePrecambrianPhanerozoicScaleVisualization };
//# sourceMappingURL=visualization-3f7d5d1b898b.js.map
