import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { i as f, r as p, t as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as _,
  i as v,
  n as y,
  o as b,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as x, t as S } from "./escape-latex-text-77b4ee5f398b.js";
import { n as C, t as w } from "./thin-optics-509819bab7fc.js";
import { n as T, t as E } from "./type-763c6e0ad6c9.js";
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (s(),
      (D = i()),
      n(),
      y(),
      h(),
      c(),
      w(),
      E(),
      f(),
      x(),
      (O = a()),
      (k = { min: 8, max: 70, step: 0.1, defaultValue: 28 }),
      (A = { min: -30, max: 30, step: 1, defaultValue: 14 }),
      (j = T.parameters.objectDistance),
      (M = T.parameters.focalLength),
      (N = { baseMin: k.min, baseMax: k.max, step: k.step }),
      (P = { baseMin: A.min, baseMax: A.max, step: A.step }),
      (F = (e, t, n) => Math.min(Math.max(e, t), n)),
      (I = (e) => (e === 0 ? 1 : e)),
      (L = (e, t) =>
        m(e, t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (R = (e) => F(e, -120, 360)),
      (z = (e, t, n, r) => t + (r - e) * n),
      (B = ({ values: e }) => {
        let t = r(),
          n = v(e.objectDistance, j),
          i = I(v(e.focalLength, M)),
          { imageDistance: a, finiteImage: o } = C(n, i),
          s = o
            ? `\\frac{1}{${S(L(t, i))}}=\\frac{1}{${S(L(t, n))}}+\\frac{1}{${S(L(t, a))}}`
            : `v\\to\\infty`;
        return (0, O.jsx)(d, {
          children: (0, O.jsx)(l, { content: s, format: `katex` }),
        });
      }),
      (V = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = p(a),
          { inputSelectorProps: c } = _({
            allowed: j,
            control: N,
            onChange: (t) =>
              i(
                { ...e, objectDistance: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.objectDistance,
            valuesVersion: n,
          }),
          { inputSelectorProps: l } = _({
            allowed: M,
            control: P,
            onChange: (t) =>
              i(
                { ...e, focalLength: I(t) },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: I(e.focalLength),
            valuesVersion: n,
          });
        return (0, O.jsx)(u, {
          screenReaderContent: (0, O.jsx)(O.Fragment, {
            children: (0, O.jsx)(t, {
              id: `learningBlock.mirrorEquation.objectDistanceAndFocalLengthSlidersUpdate`,
              defaultMessage: `Object distance and focal length sliders update solved image distance and reflected rays.`,
            }),
          }),
          children: (0, O.jsx)(g, {
            inputs: [
              { variable: `u`, unit: `cm`, ...c, ...s },
              { variable: `f`, unit: `cm`, ...l, ...s },
            ],
          }),
        });
      }),
      (H = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = (0, D.useId)(),
          { bounds: i, safeValue: a } = b({
            allowed: j,
            control: N,
            value: e.objectDistance,
          }),
          { bounds: o, safeValue: s } = b({
            allowed: M,
            control: P,
            value: I(e.focalLength),
          }),
          c = C(a, s),
          l = Math.max(
            1,
            i.max / k.max,
            Math.max(Math.abs(o.min), Math.abs(o.max)) / A.max,
          ),
          {
            objectDistance: u,
            focalLength: d,
            imageDistance: f,
            magnification: p,
            finiteImage: m,
          } = C(a / l, s / l),
          h = 1.85,
          g = 208 - u * h,
          _ = 208 - (m ? F(f, -84, 84) : 84) * h,
          v = F(34 * p, -72, 72),
          y = 120 - v,
          x = m && f < 0,
          S = 208 - d * h,
          w = 208 - 2 * d * h,
          T = `M 208 62 Q ${d > 0 ? 226 : 190} 120 208 178`,
          E = 34 / (S - 208),
          B = R(z(208, 86, E, 20)),
          V = m ? (y - 120) / (_ - 208) : E,
          H = R(z(208, 120, V, 20)),
          U =
            d > 0
              ? t.formatMessage({
                  id: `learningBlock.mirrorEquation.concaveMirror`,
                  defaultMessage: `concave mirror`,
                })
              : t.formatMessage({
                  id: `learningBlock.mirrorEquation.convexMirror`,
                  defaultMessage: `convex mirror`,
                }),
          W = m
            ? x
              ? t.formatMessage({
                  id: `learningBlock.mirrorEquation.virtualImage`,
                  defaultMessage: `virtual image`,
                })
              : t.formatMessage({
                  id: `learningBlock.mirrorEquation.realImage`,
                  defaultMessage: `real image`,
                })
            : t.formatMessage({
                id: `learningBlock.mirrorEquation.imageAtInfinity`,
                defaultMessage: `image at infinity`,
              }),
          G = t.formatMessage(
            {
              id: `learningBlock.mirrorEquation.mirrorEquationVisualizationWithMirrortypeObjectDistance`,
              defaultMessage: `Mirror equation visualization with {mirrorType}. Object distance is {u}, focal length is {f}, image distance is {v}, magnification is {magnification}, and status is {status}.`,
            },
            {
              mirrorType: U,
              u: L(t, c.objectDistance),
              f: L(t, c.focalLength),
              v: c.finiteImage ? L(t, c.imageDistance) : `inf`,
              magnification: c.finiteImage ? L(t, c.magnification) : `0`,
              status: W,
            },
          );
        return (0, O.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-4`,
          children: (0, O.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 300 220`,
            role: `img`,
            "aria-label": G,
            className: `max-h-[250px] max-w-[330px]`,
            children: [
              (0, O.jsx)(`defs`, {
                children: (0, O.jsxs)(`linearGradient`, {
                  id: n,
                  x1: `0%`,
                  y1: `0%`,
                  x2: `0%`,
                  y2: `100%`,
                  children: [
                    (0, O.jsx)(`stop`, {
                      offset: `0%`,
                      stopColor: `var(--icon-accent)`,
                      stopOpacity: 0.85,
                    }),
                    (0, O.jsx)(`stop`, {
                      offset: `100%`,
                      stopColor: `var(--icon-accent)`,
                      stopOpacity: 0.45,
                    }),
                  ],
                }),
              }),
              (0, O.jsx)(`line`, {
                x1: 20,
                y1: 120,
                x2: 280,
                y2: 120,
                stroke: `var(--text-primary)`,
                strokeWidth: 1.5,
                opacity: 0.55,
              }),
              (0, O.jsx)(`path`, {
                d: T,
                fill: `none`,
                stroke: `url(#${n})`,
                strokeWidth: 3,
              }),
              (0, O.jsx)(`line`, {
                x1: S,
                y1: 116,
                x2: S,
                y2: 124,
                stroke: `var(--text-primary)`,
                strokeWidth: 1.5,
              }),
              (0, O.jsx)(`line`, {
                x1: w,
                y1: 117,
                x2: w,
                y2: 123,
                stroke: `var(--text-primary)`,
                strokeWidth: 1.4,
                opacity: 0.85,
              }),
              (0, O.jsx)(`text`, {
                x: S,
                y: 138,
                textAnchor: `middle`,
                fill: `var(--text-secondary)`,
                className: `text-[9px]`,
                children: `F`,
              }),
              (0, O.jsx)(`text`, {
                x: w,
                y: 138,
                textAnchor: `middle`,
                fill: `var(--text-secondary)`,
                className: `text-[9px]`,
                children: `C`,
              }),
              (0, O.jsx)(`line`, {
                x1: g,
                y1: 120,
                x2: g,
                y2: 86,
                stroke: `var(--text-primary)`,
                strokeWidth: 2.5,
              }),
              (0, O.jsx)(`polygon`, {
                points: `${g},78 ${g - 5},87 ${g + 5},87`,
                fill: `var(--text-primary)`,
              }),
              m &&
                (0, O.jsxs)(O.Fragment, {
                  children: [
                    (0, O.jsx)(`line`, {
                      x1: _,
                      y1: 120,
                      x2: _,
                      y2: y,
                      stroke: `var(--icon-warning)`,
                      strokeWidth: 2.2,
                      strokeDasharray: x ? `5 4` : void 0,
                    }),
                    (0, O.jsx)(`polygon`, {
                      points: `${_},${y + (v >= 0 ? -8 : 8)} ${_ - 5},${y + (v >= 0 ? 1 : -1)} ${_ + 5},${y + (v >= 0 ? 1 : -1)}`,
                      fill: `var(--icon-warning)`,
                    }),
                    (0, O.jsx)(`circle`, {
                      cx: _,
                      cy: y,
                      r: 2.3,
                      fill: `var(--icon-warning)`,
                      opacity: 0.85,
                    }),
                  ],
                }),
              (0, O.jsx)(`path`, {
                d: `M ${g} 86 L 208 86 L 20 ${B.toFixed(2)}`,
                fill: `none`,
                stroke: `var(--icon-accent)`,
                strokeWidth: 1.8,
                opacity: 0.9,
              }),
              (0, O.jsx)(`path`, {
                d: `M ${g} 86 L 208 120 L 20 ${H.toFixed(2)}`,
                fill: `none`,
                stroke: `var(--icon-accent)`,
                strokeWidth: 1.6,
                opacity: 0.8,
              }),
              m &&
                x &&
                (0, O.jsx)(`path`, {
                  d: `M 208 86 L ${_.toFixed(2)} ${y.toFixed(2)}`,
                  fill: `none`,
                  stroke: `var(--icon-accent)`,
                  strokeWidth: 1.5,
                  strokeDasharray: `4 4`,
                  opacity: 0.7,
                }),
              m &&
                x &&
                (0, O.jsx)(`path`, {
                  d: `M 208 120 L ${_.toFixed(2)} ${y.toFixed(2)}`,
                  fill: `none`,
                  stroke: `var(--icon-accent)`,
                  strokeWidth: 1.5,
                  strokeDasharray: `4 4`,
                  opacity: 0.7,
                }),
              (0, O.jsx)(`text`, {
                x: 150,
                y: 24,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                className: `text-[11px]`,
                children: U,
              }),
              (0, O.jsxs)(`text`, {
                x: 150,
                y: 42,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                className: `text-[10px]`,
                children: [
                  `v =`,
                  ` `,
                  c.finiteImage ? L(t, c.imageDistance) : `inf`,
                  ` `,
                  `| m =`,
                  ` `,
                  c.finiteImage ? L(t, c.magnification) : `0`,
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
U();
export {
  B as MirrorEquationCaption,
  V as MirrorEquationControls,
  H as MirrorEquationVisualization,
};
//# sourceMappingURL=visualization-2eb9fb8208e7.js.map
