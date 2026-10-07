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
import { n as s, r as c, t as l } from "./asset-urls-a7dfdc097335.js";
import { n as u, t as d } from "./type-5d3c82dc48a7.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `programmed-cell-death-apoptosis-v1-fd127f7bb664.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      neighbor: t.formatMessage(g.neighbor),
      damage: t.formatMessage(g.damage),
      packaged: t.formatMessage(g.packaged),
      cleared: t.formatMessage(g.cleared),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.programmedCellDeathApoptosis.aria`,
          defaultMessage: `Severe irreparable cellular damage triggers programmed apoptosis: the affected cell contracts, packages its contents into membrane-bound apoptotic bodies, and is cleared while a neighboring healthy cell remains intact.`,
        },
        neighbor: {
          id: `learningBlock.programmedCellDeathApoptosis.neighbor`,
          defaultMessage: `Healthy cell`,
        },
        damage: {
          id: `learningBlock.programmedCellDeathApoptosis.damage`,
          defaultMessage: `Severe damage`,
        },
        packaged: {
          id: `learningBlock.programmedCellDeathApoptosis.packaged`,
          defaultMessage: `Safely packaged`,
        },
        cleared: {
          id: `learningBlock.programmedCellDeathApoptosis.cleared`,
          defaultMessage: `Safely cleared`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-7a5661702011.js.map
