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
import { n as s, t as c } from "./type-3944760eb043.js";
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
            `macromolecule-dehydration-hydrolysis-v1-6611ffeb8a56.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        dehydration: {
          id: `learningBlock.macromoleculeDehydrationHydrolysis.dehydration`,
          defaultMessage: `Dehydration synthesis`,
        },
        hydrolysis: {
          id: `learningBlock.macromoleculeDehydrationHydrolysis.hydrolysis`,
          defaultMessage: `Hydrolysis`,
        },
        monomers: {
          id: `learningBlock.macromoleculeDehydrationHydrolysis.monomers`,
          defaultMessage: `Monomers`,
        },
        polymer: {
          id: `learningBlock.macromoleculeDehydrationHydrolysis.polymer`,
          defaultMessage: `Linked subunits`,
        },
        covalentBond: {
          id: `learningBlock.macromoleculeDehydrationHydrolysis.covalentBond`,
          defaultMessage: `Covalent bond`,
        },
        aria: {
          id: `learningBlock.macromoleculeDehydrationHydrolysis.aria`,
          defaultMessage: `Dehydration synthesis joins two biological subunits by forming one covalent bond and releasing one water molecule made from their H and OH; hydrolysis consumes that same water, breaks the bond, and restores H and OH to the separated subunits.`,
        },
      })),
      (f = ({ presentationMode: e }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.aria),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            dehydration: t.formatMessage(d.dehydration),
            hydrolysis: t.formatMessage(d.hydrolysis),
            monomers: t.formatMessage(d.monomers),
            polymer: t.formatMessage(d.polymer),
            covalentBond: t.formatMessage(d.covalentBond),
            hydrogen: `H`,
            hydroxyl: `OH`,
            water: `H₂O`,
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-411705ecfce7.js.map
