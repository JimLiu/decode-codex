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
import { n as u, t as d } from "./type-253c0912488c.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `great-oxygenation-and-atmospheric-oxygen-rise-v1-27376be1046e.json`,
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
    mode: `animated`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      sinks: t.formatMessage(g.sinks),
      atmosphere: t.formatMessage(g.atmosphere),
      rise: t.formatMessage(g.rise),
    },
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
          id: `learningBlock.evolutionaryTime.greatOxygenationAndAtmosphericOxygenRise.aria`,
          defaultMessage: `Why did atmospheric oxygen accumulate only after early oxygen-consuming sinks were filled?`,
        },
        sinks: {
          id: `learningBlock.evolutionaryTime.greatOxygenationAndAtmosphericOxygenRise.sinks`,
          defaultMessage: `O₂ sinks`,
        },
        atmosphere: {
          id: `learningBlock.evolutionaryTime.greatOxygenationAndAtmosphericOxygenRise.atmosphere`,
          defaultMessage: `Atmosphere`,
        },
        rise: {
          id: `learningBlock.evolutionaryTime.greatOxygenationAndAtmosphericOxygenRise.rise`,
          defaultMessage: `O₂ rises`,
        },
      })));
  }))();
}
_();
export { m as GreatOxygenationAndAtmosphericOxygenRiseVisualization };
//# sourceMappingURL=visualization-e835edaaa375.js.map
