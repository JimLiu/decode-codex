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
import { n as s, t as c } from "./type-d944714824d1.js";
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
            `photosynthesis-chemiosmosis-atp-production-v1-5edf235d156f.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        stroma: {
          id: `learningBlock.photosynthesisChemiosmosisAtpProduction.label.stroma`,
          defaultMessage: `Stroma`,
        },
        lumen: {
          id: `learningBlock.photosynthesisChemiosmosisAtpProduction.label.lumen`,
          defaultMessage: `Lumen`,
        },
        ariaLabel: {
          id: `learningBlock.photosynthesisChemiosmosisAtpProduction.ariaLabel`,
          defaultMessage: `A proton starts in the proton-rich thylakoid lumen, travels continuously through ATP synthase into the stroma, turns the stromal catalytic head, and triggers ATP production from ADP and phosphate.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            stroma: t.formatMessage(d.stroma),
            lumen: t.formatMessage(d.lumen),
            atp: `ATP`,
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-933173f0389f.js.map
