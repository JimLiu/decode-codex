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
import { n as u, t as d } from "./type-2d9552d87b54.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `dna-damage-repair-versus-apoptosis-v1-a567eaa4680f.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      repairable: t.formatMessage(g.repairable),
      severe: t.formatMessage(g.severe),
      survival: t.formatMessage(g.survival),
      apoptosis: t.formatMessage(g.apoptosis),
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
          id: `learningBlock.dnaDamageRepairVersusApoptosis.aria`,
          defaultMessage: `A functional damage-response checkpoint can arrest a repairably damaged cell until its chromosome is restored, while excessive irreparable damage directs a comparable cell into safely contained apoptosis.`,
        },
        repairable: {
          id: `learningBlock.dnaDamageRepairVersusApoptosis.repairable`,
          defaultMessage: `Repairable`,
        },
        severe: {
          id: `learningBlock.dnaDamageRepairVersusApoptosis.severe`,
          defaultMessage: `Too damaged`,
        },
        survival: {
          id: `learningBlock.dnaDamageRepairVersusApoptosis.survival`,
          defaultMessage: `Repair + live`,
        },
        apoptosis: {
          id: `learningBlock.dnaDamageRepairVersusApoptosis.apoptosis`,
          defaultMessage: `Apoptosis`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-9833d97c275e.js.map
