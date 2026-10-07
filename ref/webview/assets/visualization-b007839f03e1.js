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
import { n as s, t as c } from "./type-5a9db9c8f033.js";
var l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      a(),
      c(),
      (l = i()),
      (u = new URL(
        `` +
          new URL(
            `facilitated-diffusion-channel-v1-f39970c62dda.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        high: {
          id: `learningBlock.facilitatedDiffusionChannel.label.high`,
          defaultMessage: `High`,
        },
        channel: {
          id: `learningBlock.facilitatedDiffusionChannel.label.channel`,
          defaultMessage: `Channel`,
        },
        low: {
          id: `learningBlock.facilitatedDiffusionChannel.label.low`,
          defaultMessage: `Low`,
        },
        ariaLabel: {
          id: `learningBlock.facilitatedDiffusionChannel.ariaLabel`,
          defaultMessage: `A charged ion moves continuously from higher concentration through the open aqueous pore of a selective channel protein to lower concentration. The channel provides facilitated diffusion without consuming ATP.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            high: t.formatMessage(d.high),
            channel: t.formatMessage(d.channel),
            low: t.formatMessage(d.low),
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-b007839f03e1.js.map
