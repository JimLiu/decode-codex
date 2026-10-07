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
import { n as s, r as c, t as l } from "./asset-urls-b706ca73507e.js";
import { n as u, t as d } from "./type-23270fc37604.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `specialized-cells-and-division-of-labor-v1-8d4c9689721b.json`,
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
      (h = t({
        blood: {
          id: `learningBlock.specializedCellsAndDivisionOfLabor.blood`,
          defaultMessage: `Blood`,
        },
        nerve: {
          id: `learningBlock.specializedCellsAndDivisionOfLabor.nerve`,
          defaultMessage: `Nerve`,
        },
        muscle: {
          id: `learningBlock.specializedCellsAndDivisionOfLabor.muscle`,
          defaultMessage: `Muscle`,
        },
        oxygen: {
          id: `learningBlock.specializedCellsAndDivisionOfLabor.oxygen`,
          defaultMessage: `O₂`,
        },
        signals: {
          id: `learningBlock.specializedCellsAndDivisionOfLabor.signals`,
          defaultMessage: `Signals`,
        },
        force: {
          id: `learningBlock.specializedCellsAndDivisionOfLabor.force`,
          defaultMessage: `Force`,
        },
        ariaLabel: {
          id: `learningBlock.specializedCellsAndDivisionOfLabor.ariaLabel`,
          defaultMessage: `Specialized cells divide labor: a nucleus-free red blood cell transports oxygen, a long branching nerve cell conducts signals, and an elongated muscle cell produces contractile force.`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            blood: t.formatMessage(h.blood),
            nerve: t.formatMessage(h.nerve),
            muscle: t.formatMessage(h.muscle),
            oxygen: t.formatMessage(h.oxygen),
            signals: t.formatMessage(h.signals),
            force: t.formatMessage(h.force),
          },
        });
      }));
  }))();
}
_();
export { g as Visualization };
//# sourceMappingURL=visualization-3d00069094a2.js.map
