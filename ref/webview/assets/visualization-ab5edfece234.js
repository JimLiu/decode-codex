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
import { n as s, t as c } from "./type-f11541ad36ff.js";
function l({ presentationMode: e = `standard` }) {
  let t = r();
  return (0, u.jsx)(o, {
    animationUrl: d,
    ariaLabel: t.formatMessage(f.aria),
    mode: `static`,
    thumbnailAssetKey: s.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      monosaccharide: t.formatMessage(f.monosaccharide),
      monomer: t.formatMessage(f.monomer),
      polysaccharide: t.formatMessage(f.polysaccharide),
      polymer: t.formatMessage(f.polymer),
      covalentBond: t.formatMessage(f.covalentBond),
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
            `carbohydrates-overview-v1-10324e911af9.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = t({
        monosaccharide: {
          id: `learningBlock.carbohydratesOverview.monosaccharide`,
          defaultMessage: `Monosaccharide`,
        },
        monomer: {
          id: `learningBlock.carbohydratesOverview.monomer`,
          defaultMessage: `Monomer`,
        },
        polysaccharide: {
          id: `learningBlock.carbohydratesOverview.polysaccharide`,
          defaultMessage: `Polysaccharide`,
        },
        polymer: {
          id: `learningBlock.carbohydratesOverview.polymer`,
          defaultMessage: `Polymer`,
        },
        covalentBond: {
          id: `learningBlock.carbohydratesOverview.covalentBond`,
          defaultMessage: `Covalent bond`,
        },
        aria: {
          id: `learningBlock.carbohydratesOverview.aria`,
          defaultMessage: `A monosaccharide is one carbohydrate monomer; repeating copies of the same sugar unit joined by covalent bonds form a polysaccharide polymer.`,
        },
      })));
  }))();
}
p();
export { l as Visualization };
//# sourceMappingURL=visualization-ab5edfece234.js.map
