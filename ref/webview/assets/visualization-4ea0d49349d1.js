import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  n as o,
  t as s,
} from "./use-learning-block-time-state-f74d8abc1740.js";
import { i as c, n as l } from "./visualization-animations-af8398eaaec2.js";
import { n as u, s as d } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as f,
  n as p,
  r as m,
  t as h,
} from "./control-panel-8a714d48e044.js";
import { n as g, r as _, t as v } from "./button-a9047f567576.js";
import { i as y, r as b } from "./visualization-4263b818a21a.js";
import { n as x, t as S } from "./type-654523ab98b5.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (S(),
      (C = [`matrixA`, `matrixB`, `matrixC`, `matrixD`]),
      (w = Object.fromEntries(
        C.map((e) => [e, { ...x.parameters[e], step: 0.25 }]),
      )),
      (T = { ...x.parameters.vectorX, step: 0.25 }),
      (E = { ...x.parameters.vectorY, step: 0.25 }),
      Math.max(
        Math.abs(w.matrixA.max) * Math.max(Math.abs(T.min), Math.abs(T.max)) +
          Math.abs(w.matrixB.max) * Math.max(Math.abs(E.min), Math.abs(E.max)),
        Math.abs(w.matrixC.max) * Math.max(Math.abs(T.min), Math.abs(T.max)) +
          Math.abs(w.matrixD.max) * Math.max(Math.abs(E.min), Math.abs(E.max)),
      ) + 0.75,
      (D = 1e-10),
      (O = (e, t, n) => Math.min(n, Math.max(t, e))),
      (k = (e) => (Object.is(e, -0) ? 0 : e)),
      (A = (e, t) =>
        k(
          O(
            typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue,
            t.min,
            t.max,
          ),
        )),
      (j = (e) => ({
        matrixA: A(e.matrixA, w.matrixA),
        matrixB: A(e.matrixB, w.matrixB),
        matrixC: A(e.matrixC, w.matrixC),
        matrixD: A(e.matrixD, w.matrixD),
        vectorX: A(e.vectorX, T),
        vectorY: A(e.vectorY, E),
        inverseApplied:
          typeof e.inverseApplied != `boolean` || e.inverseApplied,
        hasAppliedTransformation:
          typeof e.hasAppliedTransformation == `boolean`
            ? e.hasAppliedTransformation
            : e.inverseApplied === !1,
      })),
      (M = (e, t) => ({
        x: k(e.a * t.x + e.b * t.y),
        y: k(e.c * t.x + e.d * t.y),
      })),
      (N = (e) => {
        let t = k(e.a * e.d - e.b * e.c),
          n = Math.max(1, Math.hypot(e.a, e.c) * Math.hypot(e.b, e.d));
        return Math.abs(t) <= D * n
          ? null
          : { a: k(e.d / t), b: k(-e.b / t), c: k(-e.c / t), d: k(e.a / t) };
      }),
      (P = (e) => {
        let t = j(e),
          n = { a: t.matrixA, b: t.matrixB, c: t.matrixC, d: t.matrixD },
          r = { x: t.vectorX, y: t.vectorY },
          i = { x: n.a, y: n.c },
          a = { x: n.b, y: n.d },
          o = M(n, r),
          s = N(n);
        return {
          ...t,
          inverseApplied: t.inverseApplied && s != null,
          input: r,
          image: o,
          firstBasis: i,
          secondBasis: a,
          firstContribution: { x: k(i.x * r.x), y: k(i.y * r.x) },
          secondContribution: { x: k(a.x * r.y), y: k(a.y * r.y) },
          determinant: k(n.a * n.d - n.b * n.c),
          inverse: s,
          recoveredInput: s ? M(s, o) : null,
          isInvertible: s != null,
        };
      }),
      (F = (e, t) => {
        let n = e.isInvertible ? O(t, 0, 1) : 0,
          r = {
            a: k(e.matrixA + (1 - e.matrixA) * n),
            b: k(e.matrixB * (1 - n)),
            c: k(e.matrixC * (1 - n)),
            d: k(e.matrixD + (1 - e.matrixD) * n),
          },
          i = { x: r.a, y: r.c },
          a = { x: r.b, y: r.d };
        return {
          matrix: r,
          firstBasis: i,
          secondBasis: a,
          firstContribution: { x: k(i.x * e.input.x), y: k(i.y * e.input.x) },
          secondContribution: { x: k(a.x * e.input.y), y: k(a.y * e.input.y) },
          image: M(r, e.input),
        };
      }));
  }))();
}
var L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (d(),
      (L = i()),
      n(),
      _(),
      f(),
      s(),
      l(),
      y(),
      I(),
      (R = a()),
      (z = 0.8),
      (B = 0.5),
      (V = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: t !== 0 && Math.abs(t) < 0.001 ? 8 : 3,
          useGrouping: !1,
        })),
      (H = (e, t) =>
        `\\begin{bmatrix}` + V(e, t.x) + `\\\\` + V(e, t.y) + `\\end{bmatrix}`),
      (U = (e, t) =>
        `\\begin{bmatrix}` +
        V(e, t.a) +
        `&` +
        V(e, t.b) +
        `\\\\` +
        V(e, t.c) +
        `&` +
        V(e, t.d) +
        `\\end{bmatrix}`),
      (W = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = P(e);
        if (!n.inverse || !n.recoveredInput)
          return (0, R.jsx)(h, {
            reserveLines: 1,
            children: (0, R.jsx)(p, {
              content: t.formatMessage({
                id: `learningBlock.matrixInverse2d.singularCaption`,
                defaultMessage: `No inverse exists: the matrix collapses the plane.`,
              }),
            }),
          });
        let i = { a: n.matrixA, b: n.matrixB, c: n.matrixC, d: n.matrixD },
          a = n.inverseApplied
            ? n.hasAppliedTransformation
              ? `A^{-1}(Ax)=` +
                U(t, n.inverse) +
                H(t, n.image) +
                `=` +
                H(t, n.recoveredInput) +
                `=x`
              : `{A=` +
                U(t, i) +
                `}\\quad\\allowbreak{A^{-1}=` +
                U(t, n.inverse) +
                `}\\quad\\allowbreak{x=` +
                H(t, n.input) +
                `}`
            : `Ax=` + U(t, i) + H(t, n.input) + `=` + H(t, n.image);
        return (0, R.jsx)(h, {
          reserveLines: 1,
          children: (0, R.jsx)(p, { format: `katex`, content: a }),
        });
      }),
      (G = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = j(e),
          o = P(a);
        return (0, R.jsx)(m, {
          screenReaderContent: (0, R.jsx)(t, {
            id: `learningBlock.matrixInverse2d.controlsDescription`,
            defaultMessage: `Drag the input vector. Apply the transformation, then apply its inverse to return the vector, basis vectors, and coordinate grid to their original positions.`,
          }),
          children: (0, R.jsxs)(g, {
            columns: 2,
            "aria-label": i.formatMessage({
              id: `learningBlock.matrixInverse2d.inverseActionGroup`,
              defaultMessage: `Inverse transformation`,
            }),
            children: [
              (0, R.jsx)(v, {
                "aria-pressed": !o.inverseApplied,
                disabled: !o.inverseApplied,
                onClick: () =>
                  n(
                    { ...a, inverseApplied: !1, hasAppliedTransformation: !0 },
                    u.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                children: (0, R.jsx)(t, {
                  id: `learningBlock.matrixInverse2d.applyTransformationButton`,
                  defaultMessage: `Apply transformation`,
                }),
              }),
              (0, R.jsx)(v, {
                "aria-pressed": o.inverseApplied,
                disabled: !o.isInvertible || o.inverseApplied,
                onClick: () =>
                  n(
                    { ...a, inverseApplied: !0, hasAppliedTransformation: !0 },
                    u.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                children: (0, R.jsx)(t, {
                  id: `learningBlock.matrixInverse2d.applyInverseButton`,
                  defaultMessage: `Apply inverse`,
                }),
              }),
            ],
          }),
        });
      }),
      (K = (e) => {
        "use forget";
        let {
            values: t,
            setValues: n,
            presentationMode: r,
            animateTransition: i,
          } = e,
          a = P(t),
          s = r === `thumbnail`,
          l = c(),
          u = i && !s && l,
          d = o({
            durationSeconds: z,
            timeStepSeconds: 0.04,
            enabled: u,
            autoplay: u,
            loop: !1,
          }),
          f = u
            ? a.inverseApplied
              ? d.progress
              : 1 - d.progress
            : +!!a.inverseApplied,
          p = F(a, f),
          m = {
            matrixA: p.matrix.a,
            matrixB: p.matrix.b,
            matrixC: p.matrix.c,
            matrixD: p.matrix.d,
            vectorX: a.input.x,
            vectorY: a.input.y,
          },
          h = (e, t) =>
            n((t) => {
              let n = { ...m, vectorX: t.vectorX, vectorY: t.vectorY },
                r = typeof e == `function` ? e(n) : e;
              return { ...t, vectorX: r.vectorX, vectorY: r.vectorY };
            }, t),
          g = {
            ...m,
            input: a.input,
            firstBasis: p.firstBasis,
            secondBasis: p.secondBasis,
            firstContribution: p.firstContribution,
            secondContribution: p.secondContribution,
            output: p.image,
            determinant: p.matrix.a * p.matrix.d - p.matrix.b * p.matrix.c,
          },
          _ = (e) => {
            let t = j({
              ...a,
              vectorX: Math.round(e.x / B) * B,
              vectorY: Math.round(e.y / B) * B,
            });
            return { ...m, vectorX: t.vectorX, vectorY: t.vectorY };
          },
          v = (0, R.jsx)(b, {
            ...e,
            values: m,
            setValues: h,
            stateOverride: g,
            inputSnapStep: B,
            resolveMovedInput: _,
          });
        return s
          ? v
          : (0, R.jsx)(`div`, {
              ref: d.containerRef,
              className: `h-full min-h-0 w-full`,
              children: v,
            });
      }),
      (q = (e) => {
        "use forget";
        let t = P(e.values),
          n = (0, L.useRef)(t.inverseApplied),
          r = n.current !== t.inverseApplied;
        return (
          r && (n.current = t.inverseApplied),
          (0, R.jsx)(
            K,
            { animateTransition: r, ...e },
            t.inverseApplied ? `inverse` : `forward`,
          )
        );
      }));
  }))();
}
J();
export {
  W as MatrixInverseCaption,
  G as MatrixInverseControls,
  q as MatrixInverseVisualization,
};
//# sourceMappingURL=visualization-4ea0d49349d1.js.map
