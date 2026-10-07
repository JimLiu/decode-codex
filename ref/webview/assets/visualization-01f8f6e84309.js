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
import { n as s, r as c, t as l } from "./asset-urls-e424889de0f5.js";
import { n as u, t as d } from "./type-b96e0196f8fc.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-radial-versus-bilateral-symmetry-v1-d27cc816c8f2.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.animalRadialVersusBilateralSymmetry.aria`,
          defaultMessage: `How do radial and bilateral animal symmetry planes differ: compare multiple equal radial symmetry planes with the single left-right plane of a bilateral animal.`,
        },
        radial: {
          id: `learningBlock.animalRadialVersusBilateralSymmetry.radial`,
          defaultMessage: `Radial`,
        },
        bilateral: {
          id: `learningBlock.animalRadialVersusBilateralSymmetry.bilateral`,
          defaultMessage: `Bilateral`,
        },
        fivePlanes: {
          id: `learningBlock.animalRadialVersusBilateralSymmetry.fivePlanes`,
          defaultMessage: `5 planes`,
        },
        onePlane: {
          id: `learningBlock.animalRadialVersusBilateralSymmetry.onePlane`,
          defaultMessage: `1 plane`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            radial: t.formatMessage(h.radial),
            bilateral: t.formatMessage(h.bilateral),
            fivePlanes: t.formatMessage(h.fivePlanes),
            onePlane: t.formatMessage(h.onePlane),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalRadialVersusBilateralSymmetryVisualization };
//# sourceMappingURL=visualization-01f8f6e84309.js.map
