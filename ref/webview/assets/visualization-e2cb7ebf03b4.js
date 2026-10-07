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
import { n as u, t as d } from "./type-18c1051b36a2.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `vertebrate-shared-derived-innovation-cladogram-v1-b2cee92f940a.json`,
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
      jawless: t.formatMessage(g.jawless),
      jaws: t.formatMessage(g.jaws),
      limbs: t.formatMessage(g.limbs),
      amniote: t.formatMessage(g.amniote),
      birds: t.formatMessage(g.birds),
      mammals: t.formatMessage(g.mammals),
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
          id: `learningBlock.vertebrateDiversity.vertebrateSharedDerivedInnovationCladogram.aria`,
          defaultMessage: `Which shared innovations distinguish jawless fish, jawed fish, tetrapods, and amniotes?`,
        },
        jawless: {
          id: `learningBlock.vertebrateDiversity.vertebrateSharedDerivedInnovationCladogram.jawless`,
          defaultMessage: `Jawless`,
        },
        jaws: {
          id: `learningBlock.vertebrateDiversity.vertebrateSharedDerivedInnovationCladogram.jaws`,
          defaultMessage: `Jaws`,
        },
        limbs: {
          id: `learningBlock.vertebrateDiversity.vertebrateSharedDerivedInnovationCladogram.limbs`,
          defaultMessage: `Limbs`,
        },
        amniote: {
          id: `learningBlock.vertebrateDiversity.vertebrateSharedDerivedInnovationCladogram.amniote`,
          defaultMessage: `Amniote`,
        },
        birds: {
          id: `learningBlock.vertebrateDiversity.vertebrateSharedDerivedInnovationCladogram.birds`,
          defaultMessage: `Birds`,
        },
        mammals: {
          id: `learningBlock.vertebrateDiversity.vertebrateSharedDerivedInnovationCladogram.mammals`,
          defaultMessage: `Mammals`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-e2cb7ebf03b4.js.map
