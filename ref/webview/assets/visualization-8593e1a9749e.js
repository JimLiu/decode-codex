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
import { n as u, t as d } from "./type-fac0216447fb.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `golgi-apparatus-structure-and-sorting-v1-e4561c27210d.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      roughEr: t.formatMessage(g.roughEr),
      golgi: t.formatMessage(g.golgi),
      cis: t.formatMessage(g.cis),
      trans: t.formatMessage(g.trans),
      vesicle: t.formatMessage(g.vesicle),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      c(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.golgiApparatusStructureAndSorting.aria`,
          defaultMessage: `How does the Golgi apparatus receive, modify, and sort cellular cargo: Golgi, cis, trans, Vesicle.`,
        },
        golgi: {
          id: `learningBlock.golgiApparatusStructureAndSorting.golgi`,
          defaultMessage: `Golgi`,
        },
        roughEr: {
          id: `learningBlock.golgiApparatusStructureAndSorting.roughEr`,
          defaultMessage: `Rough ER`,
        },
        cis: {
          id: `learningBlock.golgiApparatusStructureAndSorting.cis`,
          defaultMessage: `cis`,
        },
        trans: {
          id: `learningBlock.golgiApparatusStructureAndSorting.trans`,
          defaultMessage: `trans`,
        },
        vesicle: {
          id: `learningBlock.golgiApparatusStructureAndSorting.vesicle`,
          defaultMessage: `Vesicles`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-8593e1a9749e.js.map
