import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7b221e9a12f7.js";
import { n as l, t as u } from "./type-9c47921fc211.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `nervous-system-central-peripheral-organization-v1-b60f3c9d95d3.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      c(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            cns: t.formatMessage({
              id: `learningBlock.nervousSystemCentralPeripheralOrganization.label.cns`,
              defaultMessage: `CNS`,
            }),
            pns: t.formatMessage({
              id: `learningBlock.nervousSystemCentralPeripheralOrganization.label.pns`,
              defaultMessage: `PNS`,
            }),
            sensory: t.formatMessage({
              id: `learningBlock.nervousSystemCentralPeripheralOrganization.label.sensory`,
              defaultMessage: `Sensory`,
            }),
            somatic: t.formatMessage({
              id: `learningBlock.nervousSystemCentralPeripheralOrganization.label.somatic`,
              defaultMessage: `Somatic`,
            }),
            autonomic: t.formatMessage({
              id: `learningBlock.nervousSystemCentralPeripheralOrganization.label.autonomic`,
              defaultMessage: `Autonomic`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.nervousSystemCentralPeripheralOrganization.ariaLabel`,
            defaultMessage: `The brain and spinal cord form the central nervous system. The peripheral nervous system carries sensory input inward and branches into somatic and autonomic motor output.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as NervousSystemCentralPeripheralOrganizationVisualization };
//# sourceMappingURL=visualization-850d3b44a9db.js.map
