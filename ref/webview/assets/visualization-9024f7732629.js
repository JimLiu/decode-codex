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
import { n as u, t as d } from "./type-b4b476228285.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`apoptosis-versus-necrosis-v1-a8a2c965b23b.json`, import.meta.url)
        .href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      apoptosis: t.formatMessage(g.apoptosis),
      necrosis: t.formatMessage(g.necrosis),
      contained: t.formatMessage(g.contained),
      spill: t.formatMessage(g.spill),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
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
      s(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.apoptosisVersusNecrosis.aria`,
          defaultMessage: `Programmed apoptosis shrinks a cell and packages its contents into sealed apoptotic bodies, while accidental necrotic damage swells and ruptures a comparable cell, releasing debris into nearby tissue.`,
        },
        apoptosis: {
          id: `learningBlock.apoptosisVersusNecrosis.apoptosis`,
          defaultMessage: `Apoptosis`,
        },
        necrosis: {
          id: `learningBlock.apoptosisVersusNecrosis.necrosis`,
          defaultMessage: `Necrosis`,
        },
        contained: {
          id: `learningBlock.apoptosisVersusNecrosis.contained`,
          defaultMessage: `Contained`,
        },
        spill: {
          id: `learningBlock.apoptosisVersusNecrosis.spill`,
          defaultMessage: `Spills out`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-9024f7732629.js.map
