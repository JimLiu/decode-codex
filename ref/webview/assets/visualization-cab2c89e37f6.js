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
import { n as s, t as c } from "./type-6985a3ff1284.js";
function l({ presentationMode: e = `standard` }) {
  let t = r();
  return (0, u.jsx)(o, {
    animationUrl: d,
    ariaLabel: t.formatMessage(f.aria),
    mode: `animated`,
    thumbnailAssetKey: s.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      dehydration: t.formatMessage(f.dehydration),
      hydrolysis: t.formatMessage(f.hydrolysis),
      monosaccharides: t.formatMessage(f.monosaccharides),
      covalentBond: t.formatMessage(f.covalentBond),
      water: `H₂O`,
    },
  });
}
var u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      a(),
      c(),
      (u = i()),
      (d = new URL(
        `` +
          new URL(
            `glycosidic-bond-formation-hydrolysis-v1-91f203124c90.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = t({
        dehydration: {
          id: `learningBlock.glycosidicBondFormationHydrolysis.dehydration`,
          defaultMessage: `Dehydration`,
        },
        hydrolysis: {
          id: `learningBlock.glycosidicBondFormationHydrolysis.hydrolysis`,
          defaultMessage: `Hydrolysis`,
        },
        monosaccharides: {
          id: `learningBlock.glycosidicBondFormationHydrolysis.monosaccharides`,
          defaultMessage: `Monosaccharides`,
        },
        covalentBond: {
          id: `learningBlock.glycosidicBondFormationHydrolysis.covalentBond`,
          defaultMessage: `Covalent bond`,
        },
        aria: {
          id: `learningBlock.glycosidicBondFormationHydrolysis.aria`,
          defaultMessage: `Two monosaccharides join as dehydration forms a covalent carbohydrate bond and releases water; the water then returns and hydrolysis breaks the same bond, restoring the original sugar monomers.`,
        },
      })));
  }))();
}
p();
export { l as Visualization };
//# sourceMappingURL=visualization-cab2c89e37f6.js.map
