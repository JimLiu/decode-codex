import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-f93b24b63058.js";
import { n as u, t as d } from "./type-4842463d2b9c.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacterial-horizontal-gene-transfer-routes-v1-f597e5cc4bcf.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = {
        conjugation: t({
          id: `learningBlock.bacterialHorizontalGeneTransferRoutes.label.conjugation`,
          defaultMessage: `Conjugation`,
        }),
        transformation: t({
          id: `learningBlock.bacterialHorizontalGeneTransferRoutes.label.transformation`,
          defaultMessage: `Transformation`,
        }),
        transduction: t({
          id: `learningBlock.bacterialHorizontalGeneTransferRoutes.label.transduction`,
          defaultMessage: `Transduction`,
        }),
        aria: t({
          id: `learningBlock.bacterialHorizontalGeneTransferRoutes.aria`,
          defaultMessage: `Three bacterial gene-transfer routes compare direct donor-recipient contact in conjugation, free environmental DNA uptake in transformation, and bacteriophage transport of donor bacterial DNA in transduction.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            conjugation: t.formatMessage(h.conjugation),
            transformation: t.formatMessage(h.transformation),
            transduction: t.formatMessage(h.transduction),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacterialHorizontalGeneTransferRoutesVisualization };
//# sourceMappingURL=visualization-8ffb73e5d1b8.js.map
