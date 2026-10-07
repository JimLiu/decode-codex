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
import { n as s, t as c } from "./type-60c0f2051182.js";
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
            `passive-versus-active-membrane-transport-v1-5cdddd8fda5d.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        passive: {
          id: `learningBlock.passiveVersusActiveMembraneTransport.label.passive`,
          defaultMessage: `Passive`,
        },
        active: {
          id: `learningBlock.passiveVersusActiveMembraneTransport.label.active`,
          defaultMessage: `Active`,
        },
        atp: {
          id: `learningBlock.passiveVersusActiveMembraneTransport.label.atp`,
          defaultMessage: `ATP`,
        },
        ariaLabel: {
          id: `learningBlock.passiveVersusActiveMembraneTransport.ariaLabel`,
          defaultMessage: `On the left, a channel allows passive solute transport from higher to lower concentration without ATP. On the right, an active pump uses ATP to move solute from lower to higher concentration across the same plasma membrane.`,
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
            passive: t.formatMessage(d.passive),
            active: t.formatMessage(d.active),
            atp: t.formatMessage(d.atp),
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-b56b9524f699.js.map
