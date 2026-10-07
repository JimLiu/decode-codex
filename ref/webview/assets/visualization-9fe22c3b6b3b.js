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
import { n as s, t as c } from "./type-da74e4fc3144.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `skin-sweat-evaporation-cooling-v1-8a6aade15534.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        ariaLabel: {
          id: `learningBlock.skinSweatEvaporationCooling.ariaLabel`,
          defaultMessage: `A coiled dermal sweat gland secretes fluid through a continuous duct to the skin surface, where evaporation absorbs heat from the skin.`,
        },
        gland: {
          id: `learningBlock.skinSweatEvaporationCooling.label.gland`,
          defaultMessage: `Sweat gland`,
        },
        surface: {
          id: `learningBlock.skinSweatEvaporationCooling.label.surface`,
          defaultMessage: `Sweat at skin`,
        },
        evaporation: {
          id: `learningBlock.skinSweatEvaporationCooling.label.evaporation`,
          defaultMessage: `Evaporation cools`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            gland: t.formatMessage(f.gland),
            surface: t.formatMessage(f.surface),
            evaporation: t.formatMessage(f.evaporation),
          },
        });
      }));
  }))();
}
m();
export { p as SkinSweatEvaporationCoolingVisualization };
//# sourceMappingURL=visualization-9fe22c3b6b3b.js.map
