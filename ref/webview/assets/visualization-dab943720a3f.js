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
import { n as u, t as d } from "./type-a2eb70ab697d.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `g1-dna-damage-checkpoint-arrest-v1-da7e773905d2.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      damage: t.formatMessage(g.damage),
      arrest: t.formatMessage(g.arrest),
      sPhase: t.formatMessage(g.sPhase),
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
          id: `learningBlock.g1DnaDamageCheckpointArrest.aria`,
          defaultMessage: `G1/S DNA-damage checkpoint: visible damage in an unreplicated chromosome closes the checkpoint and arrests entry into S phase; after repair removes the lesion, the gate opens and safe DNA replication can begin.`,
        },
        damage: {
          id: `learningBlock.g1DnaDamageCheckpointArrest.damage`,
          defaultMessage: `DNA damage`,
        },
        arrest: {
          id: `learningBlock.g1DnaDamageCheckpointArrest.arrest`,
          defaultMessage: `Arrest + repair`,
        },
        sPhase: {
          id: `learningBlock.g1DnaDamageCheckpointArrest.sPhase`,
          defaultMessage: `Safe S phase`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-dab943720a3f.js.map
