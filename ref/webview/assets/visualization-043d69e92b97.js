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
} from "./template-3accb3ed8f85.js";
var k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (o(),
      n(),
      m(),
      _(),
      s(),
      v(),
      d(),
      S(),
      b(),
      w(),
      (k = i()),
      (A = (e, t, n) => Math.min(Math.max(e, t), n)),
      (j = (e, t) =>
        p(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (M = (e, t) => p(e, t, { maximumFractionDigits: 2, useGrouping: !1 })),
      (N = 240),
      (P = 160),
      (F = 16),
      (I = 14),
      (L = ({
        sideLength: e,
        visibleMaximum: t,
        sideLabel: n,
        ariaLabel: r,
        presentationMode: i,
      }) => {
        "use forget";
        let a = i === `thumbnail`,
          o = a ? 112 : A((e / Math.max(e, t, 2 ** -52)) * P, F, P),
          s = (N - o) / 2,
          c = (N - o) / 2 - (a ? 12 : 8),
          l = s + (o * C.frontFace.leftX) / C.viewBoxSize,
          u = s + (o * C.frontFace.rightX) / C.viewBoxSize,
          d = c + (o * C.frontFace.bottomY) / C.viewBoxSize,
          f = Math.min(N - (a ? 20 : 25), d + I),
          p = f + 13,
          m = (l + u) / 2;
        return (0, k.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${a ? `p-1` : `p-4`}`,
          children: (0, k.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${N} ${N}`,
            role: `img`,
            "aria-label": r,
            className: a
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[240px] max-w-[240px]`,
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
                children: n,
              }),
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        "use forget";
        let t = r(),
          { sideLength: n } = E(e),
          i = n ** 3;
        return (0, k.jsx)(u, {
          children: (0, k.jsx)(c, {
            content: `V=(${y(M(t, n))})^3=${y(j(t, i))}`,
            format: `katex`,
          }),
        });
      }),
      (z = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          s = E(e),
          { inputSelectorProps: c } = g({
            allowed: O,
            bounds: s.sideLengthBounds,
            control: D,
            onChange: (e, t, n) => {
              i(
                { ...s, sideLength: e, sideLengthBounds: n },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: s.sideLength,
            valuesVersion: n,
          });
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(k.Fragment, {
            children: (0, k.jsx)(t, {
              id: `learningBlock.volumeCube.sideLengthSliderUpdatesTheCubeVolume`,
              defaultMessage: `Side-length slider updates the cube volume.`,
            }),
          }),
          children: (0, k.jsx)(h, {
            inputs: [{ variable: T.label, ...c, ...f(o) }],
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { sideLength: i, sideLengthBounds: a } = E(e),
          o = i * i * i,
          s = M(n, i),
          c = j(n, o),
          l = n.formatMessage(
            {
              id: `learningBlock.volumeCube.sideLengthLabel`,
              defaultMessage: `s = {sideLength}`,
            },
            { sideLength: s },
          ),
          u = n.formatMessage(
            {
              id: `learningBlock.volumeCube.cubeVolumeVEqualsVolumeForSide`,
              defaultMessage: `Cube volume V equals {volume} for side length {sideLength}.`,
            },
            { volume: c, sideLength: s },
          );
        return (0, k.jsx)(L, {
          sideLength: i,
          visibleMaximum: a.max,
          sideLabel: l,
          ariaLabel: u,
          presentationMode: t,
        });
      }));
  }))();
}
V();
export {
  R as VolumeCubeCaption,
  z as VolumeCubeControls,
  B as VolumeCubeVisualization,
};
//# sourceMappingURL=visualization-043d69e92b97.js.map
