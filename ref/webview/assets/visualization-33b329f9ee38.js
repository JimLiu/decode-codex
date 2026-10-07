import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-88a050f8fd8d.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `population-finch-v1@3x-6785b6274984.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (l(),
      (u = c.slice(0, c.lastIndexOf(`/`) + 1)),
      (d = { "population-finch-v1@3x.webp": c }));
  }))();
}
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(
        `allopatric-versus-sympatric-speciation-v1-2379f22780e4.json`,
        import.meta.url,
      ).href;
  }))();
}
var h, g;
function _() {
  return (_ = e(() => {
    (t(),
      f(),
      i(),
      s(),
      m(),
      (h = r()),
      (g = ({ presentationMode: e = `standard` }) => {
        let t = n();
        return (0, h.jsx)(a, {
          animationUrl: p,
          ariaLabel: t.formatMessage({
            id: `learningBlock.allopatricVersusSympatricSpeciation.aria`,
            defaultMessage: `The upper allopatric habitat is split by a continuous river; the lower sympatric habitat remains unbroken while its populations experience a reproductive gene-flow barrier.`,
          }),
          assetsPath: u,
          imageAssetUrls: d,
          mode: `static`,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            allopatric: t.formatMessage({
              id: `learningBlock.allopatricVersusSympatricSpeciation.allopatric`,
              defaultMessage: `Allopatric`,
            }),
            riverBarrier: t.formatMessage({
              id: `learningBlock.allopatricVersusSympatricSpeciation.riverBarrier`,
              defaultMessage: `River barrier`,
            }),
            sympatric: t.formatMessage({
              id: `learningBlock.allopatricVersusSympatricSpeciation.sympatric`,
              defaultMessage: `Sympatric`,
            }),
            sharedHabitat: t.formatMessage({
              id: `learningBlock.allopatricVersusSympatricSpeciation.sharedHabitat`,
              defaultMessage: `Shared habitat`,
            }),
          },
        });
      }));
  }))();
}
_();
export { g as AllopatricVersusSympatricSpeciationVisualization };
//# sourceMappingURL=visualization-33b329f9ee38.js.map
