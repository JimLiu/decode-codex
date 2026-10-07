import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-aa25796c05cc.js";
import { n as l, t as u } from "./type-432c209e1ce6.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      o(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `kinesin-dynein-vesicle-transport-v1-ad0d513eecab.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n();
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.kinesinDyneinVesicleTransport.ariaLabel`,
            defaultMessage: `Compare plus-end-directed kinesin transport with minus-end-directed dynein transport on the same polarized microtubule.`,
          }),
          mode: `animated`,
          textReplacements: {
            minusEnd: t.formatMessage({
              id: `learningBlock.kinesinDyneinVesicleTransport.minusEnd`,
              defaultMessage: `− end`,
            }),
            plusEnd: t.formatMessage({
              id: `learningBlock.kinesinDyneinVesicleTransport.plusEnd`,
              defaultMessage: `+ end`,
            }),
            kinesin: t.formatMessage({
              id: `learningBlock.kinesinDyneinVesicleTransport.kinesin`,
              defaultMessage: `Kinesin`,
            }),
            dynein: t.formatMessage({
              id: `learningBlock.kinesinDyneinVesicleTransport.dynein`,
              defaultMessage: `Dynein`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-5d21d8cf63bc.js.map
