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
import { n as s, r as c, t as l } from "./asset-urls-5fa07803599d.js";
import { n as u, t as d } from "./type-cca550000786.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `vertebrate-endothermy-versus-ectothermy-v1-77b71203acec.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    textReplacements: {
      ectotherm: t.formatMessage(g.ectotherm),
      endotherms: t.formatMessage(g.endotherms),
      outsideHeat: t.formatMessage(g.outsideHeat),
      bodyHeat: t.formatMessage(g.bodyHeat),
      variable: t.formatMessage(g.variable),
      stable: t.formatMessage(g.stable),
    },
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.vertebrateDiversity.vertebrateEndothermyVersusEctothermy.aria`,
          defaultMessage: `How do an ectothermic lizard and endothermic birds and mammals differ in their heat sources and body-temperature stability?`,
        },
        ectotherm: {
          id: `learningBlock.vertebrateDiversity.vertebrateEndothermyVersusEctothermy.ectotherm`,
          defaultMessage: `Ectotherm`,
        },
        endotherms: {
          id: `learningBlock.vertebrateDiversity.vertebrateEndothermyVersusEctothermy.endotherms`,
          defaultMessage: `Endotherms`,
        },
        outsideHeat: {
          id: `learningBlock.vertebrateDiversity.vertebrateEndothermyVersusEctothermy.outsideHeat`,
          defaultMessage: `Outside heat`,
        },
        bodyHeat: {
          id: `learningBlock.vertebrateDiversity.vertebrateEndothermyVersusEctothermy.bodyHeat`,
          defaultMessage: `Body heat`,
        },
        variable: {
          id: `learningBlock.vertebrateDiversity.vertebrateEndothermyVersusEctothermy.variable`,
          defaultMessage: `Variable`,
        },
        stable: {
          id: `learningBlock.vertebrateDiversity.vertebrateEndothermyVersusEctothermy.stable`,
          defaultMessage: `Stable`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-3780258a7718.js.map
