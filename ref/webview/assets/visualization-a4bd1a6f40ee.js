import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-2ff2490776d8.js";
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
            `immune-acute-inflammation-neutrophil-recruitment-v1-5a79adb764c9.json`,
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
            id: `learningBlock.pathogensAndImmuneDefense.immuneAcuteInflammationNeutrophilRecruitment.ariaLabel`,
            defaultMessage: `How does acute inflammation recruit a neutrophil from blood into infected tissue? Connect local inflammatory signaling, vascular leakage, neutrophil movement out of blood vessels, and directed migration to the rapid delivery of innate defenses into infected tissue.`,
          }),
          mode: `animated`,
          textReplacements: {
            signals: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.immuneAcuteInflammationNeutrophilRecruitment.label.signals`,
              defaultMessage: `Signals`,
            }),
            vessel: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.immuneAcuteInflammationNeutrophilRecruitment.label.vessel`,
              defaultMessage: `Blood vessel`,
            }),
            neutrophil: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.immuneAcuteInflammationNeutrophilRecruitment.label.neutrophil`,
              defaultMessage: `Neutrophil`,
            }),
            recruitment: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.immuneAcuteInflammationNeutrophilRecruitment.label.recruitment`,
              defaultMessage: `Recruitment`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as ImmuneAcuteInflammationNeutrophilRecruitmentVisualization };
//# sourceMappingURL=visualization-a4bd1a6f40ee.js.map
