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
import { n as s, t as c } from "./type-ea66978c4070.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `vertebrate-amniotic-egg-structure-v1-39ef23763cb1.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: l,
    ariaLabel: t.formatMessage(p.aria),
    mode: `static`,
    textReplacements: {
      shell: t.formatMessage(p.shell),
      outerLayer: t.formatMessage(p.outerLayer),
      amnion: t.formatMessage(p.amnion),
      embryo: t.formatMessage(p.embryo),
      yolkSac: t.formatMessage(p.yolkSac),
      allantois: t.formatMessage(p.allantois),
    },
    thumbnailAssetKey: s.thumbnailAssetKey,
    presentationMode: e,
  });
}
var f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (f = i()),
      (p = t({
        aria: {
          id: `learningBlock.vertebrateDiversity.vertebrateAmnioticEggStructure.aria`,
          defaultMessage: `How do the shell, outer layer, amnion, yolk sac, and allantois support an embryo developing away from water?`,
        },
        shell: {
          id: `learningBlock.vertebrateDiversity.vertebrateAmnioticEggStructure.shell`,
          defaultMessage: `Shell`,
        },
        outerLayer: {
          id: `learningBlock.vertebrateDiversity.vertebrateAmnioticEggStructure.outerLayer`,
          defaultMessage: `Outer layer`,
        },
        amnion: {
          id: `learningBlock.vertebrateDiversity.vertebrateAmnioticEggStructure.amnion`,
          defaultMessage: `Amnion`,
        },
        embryo: {
          id: `learningBlock.vertebrateDiversity.vertebrateAmnioticEggStructure.embryo`,
          defaultMessage: `Embryo`,
        },
        yolkSac: {
          id: `learningBlock.vertebrateDiversity.vertebrateAmnioticEggStructure.yolkSac`,
          defaultMessage: `Yolk sac`,
        },
        allantois: {
          id: `learningBlock.vertebrateDiversity.vertebrateAmnioticEggStructure.allantois`,
          defaultMessage: `Allantois`,
        },
      })));
  }))();
}
m();
export { d as Visualization };
//# sourceMappingURL=visualization-e70db876b0c0.js.map
