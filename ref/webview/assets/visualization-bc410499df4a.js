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
import { n as s, t as c } from "./type-38c90aa02cfd.js";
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
            `photosynthesis-thylakoid-proton-gradient-v1-f4fee88f2845.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        stroma: {
          id: `learningBlock.photosynthesisThylakoidProtonGradient.label.stroma`,
          defaultMessage: `Stroma`,
        },
        lumen: {
          id: `learningBlock.photosynthesisThylakoidProtonGradient.label.lumen`,
          defaultMessage: `Lumen`,
        },
        atpSynthase: {
          id: `learningBlock.photosynthesisThylakoidProtonGradient.label.atpSynthase`,
          defaultMessage: `ATP synthase`,
        },
        ariaLabel: {
          id: `learningBlock.photosynthesisThylakoidProtonGradient.ariaLabel`,
          defaultMessage: `A thylakoid membrane separates a stroma with few protons from a lumen with many protons; the stored concentration gradient favors proton movement out of the lumen into the stroma.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            stroma: t.formatMessage(d.stroma),
            lumen: t.formatMessage(d.lumen),
            atpSynthase: t.formatMessage(d.atpSynthase),
            protons: `H⁺`,
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-bc410499df4a.js.map
