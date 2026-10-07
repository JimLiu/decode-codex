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
import { n as s, r as c, t as l } from "./asset-urls-36fb1626ecce.js";
import { n as u, t as d } from "./type-f3b8a5dd0737.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`abo-multiple-alleles-v1-d7d65b119d39.json`, import.meta.url)
        .href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.aboMultipleAlleles.aria`,
          defaultMessage: `Three population-level ABO alleles produce four blood phenotypes: A from AA or AO, B from BB or BO, AB from AB with both antigens, and O from OO with neither antigen.`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            alleles: `A · B · O`,
            typeA: `A`,
            typeB: `B`,
            typeAB: `AB`,
            typeO: `O`,
            genotypeA: `AA / AO`,
            genotypeB: `BB / BO`,
            genotypeAB: `AB`,
            genotypeO: `OO`,
          },
        });
      }));
  }))();
}
_();
export { g as AboMultipleAllelesVisualization };
//# sourceMappingURL=visualization-878220f2d76e.js.map
