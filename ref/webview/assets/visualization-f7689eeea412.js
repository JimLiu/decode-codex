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
import { n as s, t as c } from "./type-b152dcc3c867.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `epithelial-tight-junction-selective-barrier-v1-4a6226d1add2.json`,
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
          id: `learningBlock.epithelialTightJunctionSelectiveBarrier.ariaLabel`,
          defaultMessage: `Tight junctions close the extracellular cleft near the apical ends of neighboring epithelial cells, restricting paracellular entry while the underlying barrier stays intact.`,
        },
        outside: {
          id: `learningBlock.epithelialTightJunctionSelectiveBarrier.label.outside`,
          defaultMessage: `Outside`,
        },
        junction: {
          id: `learningBlock.epithelialTightJunctionSelectiveBarrier.label.junction`,
          defaultMessage: `Tight junction`,
        },
        blocked: {
          id: `learningBlock.epithelialTightJunctionSelectiveBarrier.label.blocked`,
          defaultMessage: `Blocked`,
        },
        inside: {
          id: `learningBlock.epithelialTightJunctionSelectiveBarrier.label.inside`,
          defaultMessage: `Inside`,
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
            outside: t.formatMessage(f.outside),
            junction: t.formatMessage(f.junction),
            blocked: t.formatMessage(f.blocked),
            inside: t.formatMessage(f.inside),
          },
        });
      }));
  }))();
}
m();
export { p as EpithelialTightJunctionSelectiveBarrierVisualization };
//# sourceMappingURL=visualization-f7689eeea412.js.map
