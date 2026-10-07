import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-3f98a719cdac.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(
            `water-molecule-polarity-v1-1e42ac2637c6.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.waterMoleculePolarity.ariaLabel`,
            defaultMessage: `One neutral water molecule has a bent 104.5-degree hydrogen-oxygen-hydrogen angle, two oxygen lone pairs, partially negative oxygen, two partially positive hydrogens, and a net dipole toward oxygen.`,
          });
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: r,
          mode: `static`,
          textReplacements: {
            bondAngle: `104.5°`,
            netDipole: t.formatMessage({
              id: `learningBlock.waterMoleculePolarity.label.netDipole`,
              defaultMessage: `Dipole`,
            }),
            lonePairs: t.formatMessage({
              id: `learningBlock.waterMoleculePolarity.label.lonePairs`,
              defaultMessage: `Lone pairs`,
            }),
            oxygenSymbol: `O`,
            hydrogenOneSymbol: `H`,
            hydrogenTwoSymbol: `H`,
            oxygenNegative: `δ−`,
            hydrogenOnePositive: `δ+`,
            hydrogenTwoPositive: `δ+`,
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-a32eb6c8404c.js.map
