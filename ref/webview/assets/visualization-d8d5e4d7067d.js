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
import { n as s, t as c } from "./type-a6a40f3e6ad7.js";
var l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      a(),
      c(),
      (l = i()),
      (u = new URL(
        `` +
          new URL(
            `photosynthesis-water-splitting-oxygen-release-v1-aa8d8942eb05.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        ariaLabel: {
          id: `learningBlock.photosynthesisWaterSplittingOxygenRelease.ariaLabel`,
          defaultMessage: `Water is split beside photosystem two; molecular oxygen exits, replacement electrons enter photosystem two, and released protons remain in the thylakoid lumen, showing that photosynthetic oxygen does not come from carbon dioxide.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            water: `H₂O`,
            oxygen: `O₂`,
            photosystemTwo: `PSII`,
            protons: `H⁺`,
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-d8d5e4d7067d.js.map
