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
import { n as s, t as c } from "./type-d11021362679.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `transcription-unit-promoter-terminator-v1-6528bed1e8b2.json`,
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
        promoter: {
          id: `learningBlock.transcriptionUnitPromoterTerminator.promoter`,
          defaultMessage: `Promoter`,
        },
        start: {
          id: `learningBlock.transcriptionUnitPromoterTerminator.start`,
          defaultMessage: `+1`,
        },
        unit: {
          id: `learningBlock.transcriptionUnitPromoterTerminator.unit`,
          defaultMessage: `Transcription unit`,
        },
        terminator: {
          id: `learningBlock.transcriptionUnitPromoterTerminator.terminator`,
          defaultMessage: `Terminator`,
        },
        aria: {
          id: `learningBlock.transcriptionUnitPromoterTerminator.ariaLabel`,
          defaultMessage: `Where do transcription begin and end on a gene?`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            promoter: t.formatMessage(f.promoter),
            start: t.formatMessage(f.start),
            unit: t.formatMessage(f.unit),
            terminator: t.formatMessage(f.terminator),
          };
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          textReplacements: n,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-ad937da3f6b9.js.map
