import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-d5f1f871ded8.js";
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
            `vaccine-induced-immune-memory-v1-308f519e5049.json`,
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
            id: `learningBlock.pathogensAndImmuneDefense.vaccineInducedImmuneMemory.ariaLabel`,
            defaultMessage: `How can a vaccine prepare a faster response without requiring the disease? Explain how exposure to a vaccine antigen establishes antigen-specific adaptive memory that supports a faster response to later encounter with the matching pathogen.`,
          }),
          mode: `animated`,
          textReplacements: {
            vaccine: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.vaccineInducedImmuneMemory.label.vaccine`,
              defaultMessage: `Vaccine`,
            }),
            memory: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.vaccineInducedImmuneMemory.label.memory`,
              defaultMessage: `Memory`,
            }),
            protected: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.vaccineInducedImmuneMemory.label.protected`,
              defaultMessage: `Protected`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as VaccineInducedImmuneMemoryVisualization };
//# sourceMappingURL=visualization-df3a4220ff3f.js.map
