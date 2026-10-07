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
import { n as s, t as c } from "./type-23e85f38633a.js";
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
            `plasma-membrane-lateral-fluidity-v1-8526d2acc82f.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        outside: {
          id: `learningBlock.plasmaMembraneLateralFluidity.label.outside`,
          defaultMessage: `Outside`,
        },
        lateral: {
          id: `learningBlock.plasmaMembraneLateralFluidity.label.lateral`,
          defaultMessage: `Lateral motion`,
        },
        inside: {
          id: `learningBlock.plasmaMembraneLateralFluidity.label.inside`,
          defaultMessage: `Cytoplasm`,
        },
        ariaLabel: {
          id: `learningBlock.plasmaMembraneLateralFluidity.ariaLabel`,
          defaultMessage: `A highlighted phospholipid slides sideways within the outer leaflet while a transmembrane protein moves laterally within the same intact bilayer. Neither component crosses the membrane or changes its sidedness.`,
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
            outside: t.formatMessage(d.outside),
            lateral: t.formatMessage(d.lateral),
            inside: t.formatMessage(d.inside),
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-76209c3c0dbf.js.map
