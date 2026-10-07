import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-fa708737a87c.js";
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
            `pathogen-types-bacteria-viruses-fungi-protists-v1-c06593fa4a0a.json`,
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
            id: `learningBlock.pathogensAndImmuneDefense.pathogenTypesBacteriaVirusesFungiProtists.ariaLabel`,
            defaultMessage: `How do bacteria, viruses, fungi, and protists differ? Distinguish the cellular bacterium, acellular virus, budding fungus, and nucleated protist as four structurally different categories that may contain pathogens.`,
          }),
          mode: `static`,
          textReplacements: {
            bacterium: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.pathogenTypesBacteriaVirusesFungiProtists.label.bacterium`,
              defaultMessage: `Bacterium`,
            }),
            virus: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.pathogenTypesBacteriaVirusesFungiProtists.label.virus`,
              defaultMessage: `Virus`,
            }),
            fungus: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.pathogenTypesBacteriaVirusesFungiProtists.label.fungus`,
              defaultMessage: `Fungus`,
            }),
            protist: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.pathogenTypesBacteriaVirusesFungiProtists.label.protist`,
              defaultMessage: `Protist`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as PathogenTypesBacteriaVirusesFungiProtistsVisualization };
//# sourceMappingURL=visualization-ad8738d43f0c.js.map
