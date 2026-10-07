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
import { n as s, t as c } from "./asset-urls-b706ca73507e.js";
import { n as l, t as u } from "./type-eceb82f62656.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(`human-body-scaffold-v1@3x-4d133925fe3e.webp`, import.meta.url)
        .href;
  }))();
}
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(
        `nervous-muscular-skeletal-movement-v1-f50e918e7f0f.json`,
        import.meta.url,
      ).href;
  }))();
}
var h, g, _, v;
function y() {
  return (y = e(() => {
    (c(),
      n(),
      a(),
      u(),
      f(),
      m(),
      (h = i()),
      (g = t({
        brain: {
          id: `learningBlock.nervousMuscularSkeletalMovement.brain`,
          defaultMessage: `Brain`,
        },
        muscle: {
          id: `learningBlock.nervousMuscularSkeletalMovement.muscle`,
          defaultMessage: `Muscle`,
        },
        elbow: {
          id: `learningBlock.nervousMuscularSkeletalMovement.elbow`,
          defaultMessage: `Elbow`,
        },
        ariaLabel: {
          id: `learningBlock.nervousMuscularSkeletalMovement.ariaLabel`,
          defaultMessage: `A nervous signal reaches the biceps in a recognizable arm; the muscle contracts, then the forearm rotates around the fixed elbow joint to produce movement.`,
        },
      })),
      (_ = d.slice(0, d.lastIndexOf(`/`) + 1)),
      (v = ({ presentationMode: e }) => {
        let t = r();
        return (0, h.jsx)(o, {
          animationUrl: p,
          assetsPath: _,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(g.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            brain: t.formatMessage(g.brain),
            muscle: t.formatMessage(g.muscle),
            elbow: t.formatMessage(g.elbow),
          },
        });
      }));
  }))();
}
y();
export { v as Visualization };
//# sourceMappingURL=visualization-4883e658b544.js.map
