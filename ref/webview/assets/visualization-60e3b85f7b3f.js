import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-65e5956bead2.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `protocell-membrane-self-assembly-v1-7c870f3aaa28.json`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      s(),
      l(),
      (u = r()),
      (d = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.originOfLife.protocellMembraneSelfAssembly.aria`,
            defaultMessage: `Simple amphiphilic molecules self-assemble into a closed membrane-like protocell vesicle that encloses organic molecules; this simple compartment is not a complete modern living cell.`,
          });
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: {
            amphiphiles: t.formatMessage({
              id: `learningBlock.originOfLife.protocellMembraneSelfAssembly.amphiphiles`,
              defaultMessage: `Amphiphiles`,
            }),
            assembly: t.formatMessage({
              id: `learningBlock.originOfLife.protocellMembraneSelfAssembly.assembly`,
              defaultMessage: `Self-assemble`,
            }),
            protocell: t.formatMessage({
              id: `learningBlock.originOfLife.protocellMembraneSelfAssembly.protocell`,
              defaultMessage: `Protocell`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as Visualization };
//# sourceMappingURL=visualization-60e3b85f7b3f.js.map
