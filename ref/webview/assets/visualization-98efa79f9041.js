import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-a79320848a80.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (s(),
      t(),
      i(),
      l(),
      (u = r()),
      (d = new URL(
        `` +
          new URL(
            `natural-killer-cell-missing-self-recognition-v1-b42fee0c9ede.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.pathogensAndImmuneDefense.naturalKillerCellMissingSelfRecognition.ariaLabel`,
            defaultMessage: `How does a natural killer cell detect an infected cell that has lost MHC I? Explain how natural killer cells preserve healthy MHC-I-positive host cells while recognizing reduced self-MHC I as one trigger for innate killing of an infected or abnormal cell.`,
          }),
          mode: `animated`,
          textReplacements: {
            mhcOne: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.naturalKillerCellMissingSelfRecognition.label.mhcOne`,
              defaultMessage: `MHC I`,
            }),
            missingSelf: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.naturalKillerCellMissingSelfRecognition.label.missingSelf`,
              defaultMessage: `Missing self`,
            }),
            nkCell: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.naturalKillerCellMissingSelfRecognition.label.nkCell`,
              defaultMessage: `NK cell`,
            }),
            cleared: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.naturalKillerCellMissingSelfRecognition.label.cleared`,
              defaultMessage: `Cleared`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as NaturalKillerCellMissingSelfRecognitionVisualization };
//# sourceMappingURL=visualization-98efa79f9041.js.map
