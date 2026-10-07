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
import { n as u, t as d } from "./type-9cc835a152fb.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `mitochondrial-maternal-inheritance-v1-d5d841ac93e5.json`,
        import.meta.url,
      ).href;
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
        maternal: {
          id: `learningBlock.mitochondrialMaternalInheritance.maternal`,
          defaultMessage: `Maternal`,
        },
        paternal: {
          id: `learningBlock.mitochondrialMaternalInheritance.paternal`,
          defaultMessage: `Paternal`,
        },
        mother: {
          id: `learningBlock.mitochondrialMaternalInheritance.mother`,
          defaultMessage: `Mother`,
        },
        father: {
          id: `learningBlock.mitochondrialMaternalInheritance.father`,
          defaultMessage: `Father`,
        },
        children: {
          id: `learningBlock.mitochondrialMaternalInheritance.children`,
          defaultMessage: `Children`,
        },
        aria: {
          id: `learningBlock.mitochondrialMaternalInheritance.aria`,
          defaultMessage: `A mother transmits her mitochondrial DNA to both a daughter and a son, while a father's mitochondrial DNA is not transmitted to his children in the typical animal inheritance pattern.`,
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
            maternal: t.formatMessage(h.maternal),
            paternal: t.formatMessage(h.paternal),
            mitochondrialDna: `mtDNA`,
            mother: t.formatMessage(h.mother),
            father: t.formatMessage(h.father),
            children: t.formatMessage(h.children),
          },
        });
      }));
  }))();
}
_();
export { g as MitochondrialMaternalInheritanceVisualization };
//# sourceMappingURL=visualization-6d19bd7dece8.js.map
