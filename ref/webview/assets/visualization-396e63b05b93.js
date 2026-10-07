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
import { n as s, t as c } from "./type-5ff6311826ce.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `epidermal-keratinocyte-renewal-and-shedding-v1-9f8fd6f0db07.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        ariaLabel: {
          id: `learningBlock.epidermalKeratinocyteRenewalAndShedding.ariaLabel`,
          defaultMessage: `Basal keratinocytes divide, their descendants move superficially and flatten as they keratinize, and old outer cells eventually shed.`,
        },
        basal: {
          id: `learningBlock.epidermalKeratinocyteRenewalAndShedding.label.basal`,
          defaultMessage: `Basal cell`,
        },
        rising: {
          id: `learningBlock.epidermalKeratinocyteRenewalAndShedding.label.rising`,
          defaultMessage: `Cells rise`,
        },
        shed: {
          id: `learningBlock.epidermalKeratinocyteRenewalAndShedding.label.shed`,
          defaultMessage: `Cells shed`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            basal: t.formatMessage(f.basal),
            rising: t.formatMessage(f.rising),
            shed: t.formatMessage(f.shed),
          },
        });
      }));
  }))();
}
m();
export { p as EpidermalKeratinocyteRenewalAndSheddingVisualization };
//# sourceMappingURL=visualization-396e63b05b93.js.map
