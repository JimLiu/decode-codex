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
import { n as s, t as c } from "./type-aad7ce449b9a.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `mutation-base-substitution-v1-a835c51ce867.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        aria: {
          id: `learningBlock.mutationBaseSubstitution.aria`,
          defaultMessage: `The original coding-DNA sequence ATG GAA TTT stays fixed while a single A is replaced by T to make ATG GTA TTT; the downstream codon remains aligned because a substitution does not shift the reading frame.`,
        },
        original: {
          id: `learningBlock.mutationBaseSubstitution.original`,
          defaultMessage: `Original`,
        },
        changed: {
          id: `learningBlock.mutationBaseSubstitution.changed`,
          defaultMessage: `Changed`,
        },
        frame: {
          id: `learningBlock.mutationBaseSubstitution.frame`,
          defaultMessage: `Frame unchanged`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            original: t.formatMessage(f.original),
            changed: t.formatMessage(f.changed),
            frame: t.formatMessage(f.frame),
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-7d288cff3ac4.js.map
