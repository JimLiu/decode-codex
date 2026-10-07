import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { i as d, r as f, t as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, n as _ } from "./adaptive-slider-field-38d0711e14bf.js";
import { n as v, t as y } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as b,
  n as x,
  p as S,
  s as C,
} from "./geometry-shapes-e8be07501c19.js";
import {
  a as w,
  n as T,
  o as E,
  r as D,
  t as O,
} from "./template-352a204d8f40.js";
var k, A, j, M, N;
function P() {
  return (P = e(() => {
    (S(),
      b(),
      (k = i()),
      (A = 14),
      (j = 8),
      (M = (e, t, n) => Math.min(Math.max(e, t), n)),
      (N = ({
        sideRatio: e,
        sideLabel: t,
        ariaLabel: n,
        presentationMode: r,
      }) => {
        "use forget";
        let i = r === `thumbnail`,
          a = M(e, 0, 1),
          o = (i ? 112 : 100) + a * 28,
          s = 120 - o / 2,
          c = 120 - o / 2 - (i ? 10 : 6),
          l = s + (o * C.frontFace.leftX) / C.viewBoxSize,
          u = s + (o * C.frontFace.rightX) / C.viewBoxSize,
          d = c + (o * C.frontFace.bottomY) / C.viewBoxSize,
          f = Math.min(240 - (i ? 18 : 24), d + (i ? 10 : 14)),
          p = f + (i ? 12 : 13),
          m = (l + u) / 2,
          h = i ? M(120 - (c + p) / 2, A - c, 226 - (p + j)) : 0;
        return (0, k.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${i ? `p-1` : `p-4`}`,
          children: (0, k.jsx)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 240 240`,
            role: `img`,
            "aria-label": n,
            className: i
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[240px] max-w-[240px]`,
            children: (0, k.jsxs)(`g`, {
              transform: h === 0 ? void 0 : `translate(0 ${h})`,
              children: [
                (0, k.jsx)(x, { x: s, y: c, width: o, height: o }),
                (0, k.jsx)(`line`, {
                  x1: l,
                  y1: f,
                  x2: u,
                  y2: f,
                  stroke: `var(--text-primary)`,
                  strokeWidth: 1.1,
                  strokeDasharray: `4 4`,
                  opacity: 0.72,
                }),
                (0, k.jsx)(`line`, {
                  x1: l,
                  y1: f - 4,
                  x2: l,
                  y2: f + 4,
                  stroke: `var(--text-primary)`,
                  strokeWidth: 1.1,
                  opacity: 0.72,
                }),
                (0, k.jsx)(`line`, {
                  x1: u,
                  y1: f - 4,
                  x2: u,
                  y2: f + 4,
                  stroke: `var(--text-primary)`,
                  strokeWidth: 1.1,
                  opacity: 0.72,
                }),
                (0, k.jsx)(`text`, {
                  x: m,
                  y: p,
                  textAnchor: `middle`,
                  dominantBaseline: `middle`,
                  fill: `var(--text-primary)`,
                  fontSize: 11,
                  children: t,
                }),
              ],
            }),
          }),
        });
      }));
  }))();
}
var F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (o(),
      n(),
      m(),
      _(),
      s(),
      v(),
      d(),
      P(),
      w(),
      (F = i()),
      (I = (e, t, n) => Math.min(Math.max(e, t), n)),
      (L = (e, t, n) =>
        !Number.isFinite(e) || t === n ? 0 : I((e - t) / (n - t), 0, 1)),
      (R = (e, t) =>
        p(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (z = (e, t) => p(e, t, { maximumFractionDigits: 2, useGrouping: !1 })),
      (B = ({ values: e }) => {
        "use forget";
        let t = r(),
          { sideLength: n } = E(e),
          i = 6 * n ** 2;
        return (0, F.jsx)(u, {
          children: (0, F.jsx)(c, {
            content: `SA=6(${y(z(t, n))})^2=${y(R(t, i))}`,
            format: `katex`,
          }),
        });
      }),
      (V = ({ values: e, setValues: n, valuesVersion: i }) => {
        "use forget";
        let o = r(),
          s = E(e),
          { inputSelectorProps: c } = g({
            allowed: O,
            bounds: s.sideLengthBounds,
            control: D,
            onChange: (e, t, r) => {
              n(
                { ...s, sideLength: e, sideLengthBounds: r },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: s.sideLength,
            valuesVersion: i,
          });
        return (0, F.jsx)(l, {
          screenReaderContent: (0, F.jsx)(F.Fragment, {
            children: (0, F.jsx)(t, {
              id: `learningBlock.surfaceAreaCube.sideLengthSliderUpdatesTheCubeSurface`,
              defaultMessage: `Side-length slider updates the cube surface area.`,
            }),
          }),
          children: (0, F.jsx)(h, {
            inputs: [{ variable: T.label, ...c, ...f(o) }],
          }),
        });
      }),
      (H = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { sideLength: i, sideLengthBounds: a } = E(e),
          o = 6 * i * i,
          s = L(i, a.min, a.max),
          c = z(n, i),
          l = R(n, o),
          u = n.formatMessage(
            { id: `AWr39I`, defaultMessage: `s = {sideLength}` },
            { sideLength: c },
          ),
          d = n.formatMessage(
            {
              id: `learningBlock.surfaceAreaCube.cubeSurfaceAreaAEqualsSurfaceareaFor`,
              defaultMessage: `Cube surface area A equals {surfaceArea} for side length {sideLength}.`,
            },
            { surfaceArea: l, sideLength: c },
          );
        return (0, F.jsx)(N, {
          sideRatio: s,
          sideLabel: u,
          ariaLabel: d,
          presentationMode: t,
        });
      }));
  }))();
}
U();
export {
  B as SurfaceAreaCubeCaption,
  V as SurfaceAreaCubeControls,
  H as SurfaceAreaCubeVisualization,
};
//# sourceMappingURL=visualization-c604f31e63e6.js.map
