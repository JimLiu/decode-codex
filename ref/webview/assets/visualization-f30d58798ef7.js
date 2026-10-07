import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-cfba3c82c3af.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(
            `antiparallel-dna-strands-v1-c6a89d98a838.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            leftFive: t.formatMessage({
              id: `learningBlock.antiparallelDnaStrands.leftFive`,
              defaultMessage: `5′`,
            }),
            leftThree: t.formatMessage({
              id: `learningBlock.antiparallelDnaStrands.leftThree`,
              defaultMessage: `3′`,
            }),
            rightThree: t.formatMessage({
              id: `learningBlock.antiparallelDnaStrands.rightThree`,
              defaultMessage: `3′`,
            }),
            rightFive: t.formatMessage({
              id: `learningBlock.antiparallelDnaStrands.rightFive`,
              defaultMessage: `5′`,
            }),
            topA: t.formatMessage({
              id: `learningBlock.antiparallelDnaStrands.topA`,
              defaultMessage: `A`,
            }),
            topT: t.formatMessage({
              id: `learningBlock.antiparallelDnaStrands.topT`,
              defaultMessage: `T`,
            }),
            middleG: t.formatMessage({
              id: `learningBlock.antiparallelDnaStrands.middleG`,
              defaultMessage: `G`,
            }),
            middleC: t.formatMessage({
              id: `learningBlock.antiparallelDnaStrands.middleC`,
              defaultMessage: `C`,
            }),
            bottomT: t.formatMessage({
              id: `learningBlock.antiparallelDnaStrands.bottomT`,
              defaultMessage: `T`,
            }),
            bottomA: t.formatMessage({
              id: `learningBlock.antiparallelDnaStrands.bottomA`,
              defaultMessage: `A`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.antiparallelDnaStrands.aria`,
            defaultMessage: `Two complementary DNA strands run antiparallel through a twisting double helix: one strand runs from 5-prime to 3-prime while its partner runs from 3-prime to 5-prime.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-f30d58798ef7.js.map
