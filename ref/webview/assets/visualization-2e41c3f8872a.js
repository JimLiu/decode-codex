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
import { n as s, t as c } from "./type-fdaa35f99070.js";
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
            `secondary-active-cotransport-v1-93b636c62ec2.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        sodium: {
          id: `learningBlock.secondaryActiveCotransport.label.sodium`,
          defaultMessage: `Na⁺ downhill`,
        },
        glucose: {
          id: `learningBlock.secondaryActiveCotransport.label.glucose`,
          defaultMessage: `Glucose uphill`,
        },
        coupled: {
          id: `learningBlock.secondaryActiveCotransport.label.coupled`,
          defaultMessage: `Coupled`,
        },
        ariaLabel: {
          id: `learningBlock.secondaryActiveCotransport.ariaLabel`,
          defaultMessage: `A sodium-glucose symporter moves sodium inward down its pre-existing concentration gradient while coupling that favorable movement to inward glucose transport against glucose's gradient. The cotransporter itself does not consume ATP directly.`,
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
            sodium: t.formatMessage(d.sodium),
            glucose: t.formatMessage(d.glucose),
            coupled: t.formatMessage(d.coupled),
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-2e41c3f8872a.js.map
