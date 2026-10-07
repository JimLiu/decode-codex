import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-2743436748f9.js";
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
            `complement-opsonization-phagocyte-recognition-v1-be634058eaca.json`,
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
            id: `learningBlock.pathogensAndImmuneDefense.complementOpsonizationPhagocyteRecognition.ariaLabel`,
            defaultMessage: `How do complement tags make a pathogen easier for phagocytes to recognize? Explain how deposited complement proteins opsonize a pathogen and improve recognition by a phagocyte's complement receptors.`,
          }),
          mode: `animated`,
          textReplacements: {
            complement: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.complementOpsonizationPhagocyteRecognition.label.complement`,
              defaultMessage: `Complement`,
            }),
            tagged: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.complementOpsonizationPhagocyteRecognition.label.tagged`,
              defaultMessage: `Tagged`,
            }),
            phagocyte: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.complementOpsonizationPhagocyteRecognition.label.phagocyte`,
              defaultMessage: `Phagocyte`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as ComplementOpsonizationPhagocyteRecognitionVisualization };
//# sourceMappingURL=visualization-b9791cf84868.js.map
