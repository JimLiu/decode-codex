import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-f00157b0e889.js";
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
            `skin-mucus-physical-chemical-barriers-v1-fa2271925955.json`,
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
            id: `learningBlock.pathogensAndImmuneDefense.skinMucusPhysicalChemicalBarriers.ariaLabel`,
            defaultMessage: `How can skin and mucus stop a pathogen before infection? Explain why intact epithelium, mucus trapping, and directed surface clearance prevent pathogens from reaching internal tissue.`,
          }),
          mode: `animated`,
          textReplacements: {
            skin: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.skinMucusPhysicalChemicalBarriers.label.skin`,
              defaultMessage: `Skin`,
            }),
            mucus: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.skinMucusPhysicalChemicalBarriers.label.mucus`,
              defaultMessage: `Mucus`,
            }),
            blocked: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.skinMucusPhysicalChemicalBarriers.label.blocked`,
              defaultMessage: `Blocked`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as SkinMucusPhysicalChemicalBarriersVisualization };
//# sourceMappingURL=visualization-9f089c67898f.js.map
