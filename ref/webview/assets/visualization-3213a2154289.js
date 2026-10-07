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
import { i as s, r as c, t as l } from "./asset-urls-bc284ac40d1b.js";
import { n as u, t as d } from "./type-453b4ad324ee.js";
var f, p, m, h;
function g() {
  return (g = e(() => {
    (n(),
      c(),
      a(),
      d(),
      (f = i()),
      (p = new URL(
        `` +
          new URL(
            `organelle-membrane-surface-area-v1-386392d714db.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        aria: {
          id: `learningBlock.organelleMembraneSurfaceArea.aria`,
          defaultMessage: `Mitochondrion with a smooth outer membrane, a separate matrix, and folded inner membranes containing many ATP-forming reaction sites`,
        },
        outerMembrane: {
          id: `learningBlock.organelleMembraneSurfaceArea.outerMembrane`,
          defaultMessage: `Outer membrane`,
        },
        innerFolds: {
          id: `learningBlock.organelleMembraneSurfaceArea.innerFolds`,
          defaultMessage: `Inner folds`,
        },
        matrix: {
          id: `learningBlock.organelleMembraneSurfaceArea.matrix`,
          defaultMessage: `Matrix`,
        },
        atpSites: {
          id: `learningBlock.organelleMembraneSurfaceArea.atpSites`,
          defaultMessage: `ATP sites`,
        },
      })),
      (h = ({ presentationMode: e }) => {
        let t = r();
        return (0, f.jsx)(o, {
          animationUrl: p,
          assetsPath: l,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(m.aria),
          mode: `static`,
          textReplacements: {
            outerMembrane: t.formatMessage(m.outerMembrane),
            innerFolds: t.formatMessage(m.innerFolds),
            matrix: t.formatMessage(m.matrix),
            atpSites: t.formatMessage(m.atpSites),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
g();
export { h as Visualization };
//# sourceMappingURL=visualization-3213a2154289.js.map
