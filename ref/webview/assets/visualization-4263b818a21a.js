import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { a as u, i as d } from "./format-number-input-b026fe0339b2.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as ee, t as h } from "./use-learning-block-drag-fe2770a378b9.js";
import { t as te } from "./interactive-chart-a6cd716b321f.js";
import { n as g, t as _ } from "./math-block-graph-13be93175bba.js";
import { t as ne } from "./math-block-graph-a434ba164e72.js";
import {
  a as v,
  n as re,
  r as ie,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import { n as y, t as ae } from "./math-block-drag-point-7840c60eb654.js";
import { n as b, t as x } from "./type-e537504d901a.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (x(),
      (S = [`matrixA`, `matrixB`, `matrixC`, `matrixD`]),
      (C = Object.fromEntries(
        S.map((e) => [e, { ...b.parameters[e], step: 0.25 }]),
      )),
      (w = { ...b.parameters.vectorX, step: 0.25 }),
      (T = { ...b.parameters.vectorY, step: 0.25 }),
      Math.max(
        Math.abs(C.matrixA.max) * Math.max(Math.abs(w.min), Math.abs(w.max)) +
          Math.abs(C.matrixB.max) * Math.max(Math.abs(T.min), Math.abs(T.max)),
        Math.abs(C.matrixC.max) * Math.max(Math.abs(w.min), Math.abs(w.max)) +
          Math.abs(C.matrixD.max) * Math.max(Math.abs(T.min), Math.abs(T.max)),
      ) + 0.75,
      (E = 2.15),
      (D = 0.35),
      (O = (e) => {
        let t = Math.max(
          Math.abs(e.input.x),
          Math.abs(e.input.y),
          Math.abs(e.firstBasis.x),
          Math.abs(e.firstBasis.y),
          Math.abs(e.secondBasis.x),
          Math.abs(e.secondBasis.y),
          Math.abs(e.output.x),
          Math.abs(e.output.y),
        );
        return Math.max(E, t + D);
      }),
      (k = (e, t, n = E) => {
        let r =
            Number.isFinite(e) && Number.isFinite(t) && e > 0 && t > 0
              ? e / t
              : 1,
          i = n * Math.max(1, r),
          a = n * Math.max(1, 1 / r);
        return { xDomain: [-i, i], yDomain: [-a, a] };
      }),
      (A = (e, t, n) => Math.min(n, Math.max(t, e))),
      (j = (e) => (Object.is(e, -0) ? 0 : e)),
      (M = (e, t) =>
        j(
          A(
            typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue,
            t.min,
            t.max,
          ),
        )),
      (N = (e) => ({
        matrixA: M(e.matrixA, C.matrixA),
        matrixB: M(e.matrixB, C.matrixB),
        matrixC: M(e.matrixC, C.matrixC),
        matrixD: M(e.matrixD, C.matrixD),
        vectorX: M(e.vectorX, w),
        vectorY: M(e.vectorY, T),
      })),
      (P = (e, t) => ({
        x: j(e.matrixA * t.x + e.matrixB * t.y),
        y: j(e.matrixC * t.x + e.matrixD * t.y),
      })),
      (F = (e) => {
        let t = N(e),
          n = { x: t.vectorX, y: t.vectorY },
          r = { x: t.matrixA, y: t.matrixC },
          i = { x: t.matrixB, y: t.matrixD };
        return {
          ...t,
          input: n,
          firstBasis: r,
          secondBasis: i,
          firstContribution: { x: j(r.x * n.x), y: j(r.y * n.x) },
          secondContribution: { x: j(i.x * n.y), y: j(i.y * n.y) },
          output: P(t, n),
          determinant: j(t.matrixA * t.matrixD - t.matrixB * t.matrixC),
        };
      }),
      (I = (e, t = 3) =>
        [-2, -1, 1, 2].flatMap((n) => [
          {
            family: `first`,
            from: P(e, { x: -t, y: n }),
            to: P(e, { x: t, y: n }),
          },
          {
            family: `second`,
            from: P(e, { x: n, y: -t }),
            to: P(e, { x: n, y: t }),
          },
        ])),
      (L = (e, t) =>
        N({
          ...e,
          vectorX: Math.round(t.x / w.step) * w.step,
          vectorY: Math.round(t.y / T.step) * T.step,
        })));
  }))();
}
var z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $, oe, se, ce, le;
function ue() {
  return (ue = e(() => {
    ((z = i()),
      n(),
      o(),
      p(),
      d(),
      g(),
      _(),
      v(),
      y(),
      h(),
      R(),
      (B = a()),
      (V = { x: 0, y: 0 }),
      (H = 1e-8),
      (U = 360 / 220),
      (W = {
        firstBasis: `var(--text-tertiary)`,
        secondBasis: `var(--text-tertiary)`,
        input: `var(--learning-block-color-primary)`,
        output: `var(--learning-block-color-secondary)`,
        firstGrid: `var(--learning-block-color-secondary)`,
        secondGrid: `var(--learning-block-color-third)`,
      }),
      (G = { "--learning-block-accent": W.firstBasis }),
      (K = { matrixA: `a`, matrixB: `b`, matrixC: `c`, matrixD: `d` }),
      (q = {
        matrixA: { row: 1, column: 1 },
        matrixB: { row: 1, column: 2 },
        matrixC: { row: 2, column: 1 },
        matrixD: { row: 2, column: 2 },
      }),
      (J = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: t !== 0 && Math.abs(t) < 0.001 ? 8 : 3,
          useGrouping: !1,
        })),
      (Y = (e, t) => u(e, t)),
      (X = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.matrixTransformation2d.coordinatePair`,
            defaultMessage: `({x}, {y})`,
          },
          { x: J(e, t.x), y: J(e, t.y) },
        )),
      (Z = (e) => Math.hypot(e.x, e.y) > H),
      (Q = (e, t, n, r, i) => {
        let a = Math.hypot(t.x, t.y);
        if (a <= H) return [];
        let o = { x: t.x / a, y: t.y / a },
          s = Math.min(0.34, a * 0.34),
          c = Math.min(0.16, a * 0.16),
          l = { x: t.x - o.x * s, y: t.y - o.y * s },
          u = { x: -o.y, y: o.x };
        return [
          {
            id: e,
            from: V,
            to: t,
            stroke: n,
            strokeWidth: r,
            strokeDasharray: i,
          },
          {
            id: `${e}-arrow-left`,
            from: t,
            to: { x: l.x + u.x * c, y: l.y + u.y * c },
            stroke: n,
            strokeWidth: r,
          },
          {
            id: `${e}-arrow-right`,
            from: t,
            to: { x: l.x - u.x * c, y: l.y - u.y * c },
            stroke: n,
            strokeWidth: r,
          },
        ];
      }),
      ($ = (e, t, n) => ({
        x:
          n.padding +
          ((e.x - t.xDomain[0]) / (t.xDomain[1] - t.xDomain[0])) *
            (n.width - n.padding * 2),
        y:
          n.height -
          n.padding -
          ((e.y - t.yDomain[0]) / (t.yDomain[1] - t.yDomain[0])) *
            (n.height - n.padding * 2),
      })),
      (oe = (e, t, n) => {
        let r = $(e.from, t, n),
          i = $(e.to, t, n);
        return `M ${r.x} ${r.y} L ${i.x} ${i.y}`;
      }),
      (se = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = F(e),
          i = (e) => J(t, e);
        return (0, B.jsx)(l, {
          reserveLines: 1,
          children: (0, B.jsx)(s, {
            format: `katex`,
            content: `\\begin{bmatrix}${i(n.matrixA)}&${i(n.matrixB)}\\\\${i(n.matrixC)}&${i(n.matrixD)}\\end{bmatrix}\\begin{bmatrix}${i(n.input.x)}\\\\${i(n.input.y)}\\end{bmatrix}=\\begin{bmatrix}${i(n.output.x)}\\\\${i(n.output.y)}\\end{bmatrix}`,
          }),
        });
      }),
      (ce = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = N(e);
        return (0, B.jsx)(c, {
          screenReaderContent: (0, B.jsx)(t, {
            id: `learningBlock.matrixTransformation2d.controlsDescription`,
            defaultMessage: `Adjust the four matrix entries. Drag the input vector on the graph, or use arrow keys on its endpoint, to update the transformed vector.`,
          }),
          children: (0, B.jsx)(m, {
            inputs: S.map((e) =>
              f(e, C[e], a, n, {
                variable: K[e],
                variableFormat: `katex`,
                displayValue: a[e],
                formatValueForInput: (e) => J(i, e),
                parseInputValue: (e) => Y(i, e),
                ariaLabel: i.formatMessage(
                  {
                    id: `learningBlock.matrixTransformation2d.matrixEntryAriaLabel`,
                    defaultMessage: `Matrix entry {entry}, row {row}, column {column}`,
                  },
                  { entry: K[e], row: q[e].row, column: q[e].column },
                ),
              }),
            ),
          }),
        });
      }),
      (le = ({
        values: e,
        setValues: n,
        presentationMode: i,
        stateOverride: a,
        viewportExtent: o,
        inputSnapStep: s = w.step,
        resolveMovedInput: c,
      }) => {
        "use forget";
        let l = r(),
          u = i === `thumbnail`,
          d = (0, z.useRef)(null),
          f = (0, z.useRef)(null),
          p = (0, z.useRef)(null),
          [m, h] = (0, z.useState)(U),
          [g, _] = (0, z.useState)(!1),
          v = a ?? F(e),
          y = o ?? (a ? 2.15 : O(v)),
          [b, x] = (0, z.useState)(y),
          S = k(u ? 1 : m, 1, o ?? Math.max(b, y));
        ((0, z.useEffect)(() => {
          o != null || a || x((e) => Math.max(e, y));
        }, [y, a, o]),
          (0, z.useEffect)(() => {
            if (u) return;
            let e = d.current;
            if (!e || typeof ResizeObserver > `u`) return;
            let t = (e, t) => {
                if (e <= 0 || t <= 0) return;
                let n = e / t;
                h((e) => (Math.abs(e - n) < 0.005 ? e : n));
              },
              n = e.getBoundingClientRect();
            t(n.width, n.height);
            let r = new ResizeObserver(([e]) => {
              e && t(e.contentRect.width, e.contentRect.height);
            });
            return (r.observe(e), () => r.disconnect());
          }, [u]));
        let C = l.formatMessage({
            id: `learningBlock.matrixTransformation2d.inputVectorDragLabel`,
            defaultMessage: `Input vector endpoint. Use arrow keys or drag to move it.`,
          }),
          T = ae(n, (e, t, n) => (e === 0 ? (c ? c(n) : L(v, n)) : null)),
          E = ee({
            elementRef: d,
            disabled: u,
            shouldThrottle: () => !1,
            onDrag: ({ bounds: e, clientX: t, clientY: n }) => {
              let r = f.current;
              if (((f.current = { clientX: t, clientY: n }), !r)) return;
              let i = {
                dx: ((t - r.clientX) / e.width) * (S.xDomain[1] - S.xDomain[0]),
                dy:
                  -((n - r.clientY) / e.height) * (S.yDomain[1] - S.yDomain[0]),
              };
              if (i.dx === 0 && i.dy === 0) return;
              let a = s == null ? v.input : (p.current ?? v.input),
                o = { x: a.x + i.dx, y: a.y + i.dy };
              (s != null && (p.current = o), _(!0), T(0, i, o));
            },
          }),
          D = [
            ...I(v).map((e, t) => ({
              id: `transformed-grid-${e.family}-${t}`,
              from: e.from,
              to: e.to,
              stroke: e.family === `first` ? W.firstGrid : W.secondGrid,
              strokeWidth: u ? 1.25 : 1.75,
              opacity: u ? 0.18 : 0.2,
            })),
            ...(Z(v.firstBasis)
              ? [
                  {
                    id: `first-transformed-basis`,
                    from: V,
                    to: v.firstBasis,
                    stroke: W.firstBasis,
                    strokeWidth: u ? 2 : 2.5,
                  },
                ]
              : []),
            ...(Z(v.secondBasis)
              ? [
                  {
                    id: `second-transformed-basis`,
                    from: V,
                    to: v.secondBasis,
                    stroke: W.secondBasis,
                    strokeWidth: u ? 2 : 2.5,
                  },
                ]
              : []),
            ...Q(
              `transformed-output-vector`,
              v.output,
              W.output,
              u ? 3 : 3.5,
              `6 5`,
            ),
            ...Q(`input-vector`, v.input, W.input, u ? 2.4 : 3),
          ],
          A = [v.firstBasis, v.secondBasis],
          j = l.formatMessage(
            {
              id: `learningBlock.matrixTransformation2d.visualizationDescription`,
              defaultMessage: `A fixed coordinate plane shows input vector {input} and its transformed output {output}. The first transformed basis vector is {firstBasis}, and the second transformed basis vector is {secondBasis}. The matrix determinant is {determinant}.`,
            },
            {
              input: X(l, v.input),
              output: X(l, v.output),
              firstBasis: X(l, v.firstBasis),
              secondBasis: X(l, v.secondBasis),
              determinant: J(l, v.determinant),
            },
          );
        if (u) {
          let e = re(i),
            t = D.map((t) => ({
              id: t.id,
              paths: [oe(t, S, e)],
              stroke: t.stroke,
              strokeWidth: t.strokeWidth,
              strokeDasharray: t.strokeDasharray,
              opacity: t.opacity,
            }));
          return (0, B.jsx)(ne, {
            ...ie(i),
            viewport: S,
            series: t,
            points: A,
            integerGrid: !0,
            showPointLabels: !1,
            showHoverTooltip: !1,
            svgStyle: G,
            ariaLabel: j,
          });
        }
        let M = (e) => {
            let t = s ?? w.step,
              n = {
                ArrowDown: { x: 0, y: -t },
                ArrowLeft: { x: -t, y: 0 },
                ArrowRight: { x: t, y: 0 },
                ArrowUp: { x: 0, y: t },
              }[e.key];
            n &&
              (e.preventDefault(),
              _(!0),
              T(
                0,
                { dx: n.x, dy: n.y },
                { x: v.input.x + n.x, y: v.input.y + n.y },
              ));
          },
          N = (e) => {
            ((p.current = s == null ? null : v.input), E.startDrag(0, e));
          },
          P = (e) => {
            if (e.buttons === 0) {
              E.handlePointerEnd(e) && ((f.current = null), (p.current = null));
              return;
            }
            E.handlePointerMove(e);
          },
          R = (e) => {
            E.handlePointerEnd(e) && ((f.current = null), (p.current = null));
          },
          H =
            ((v.input.x - S.xDomain[0]) / (S.xDomain[1] - S.xDomain[0])) * 100,
          K =
            ((S.yDomain[1] - v.input.y) / (S.yDomain[1] - S.yDomain[0])) * 100;
        return (0, B.jsxs)(`div`, {
          ref: d,
          className: `text-token-text-primary relative flex h-full w-full min-w-0 items-center justify-center`,
          style: G,
          onPointerMove: P,
          onPointerUp: R,
          onPointerCancel: R,
          onLostPointerCapture: R,
          children: [
            (0, B.jsx)(te, {
              viewport: S,
              points: A,
              geometrySegments: D,
              integerGrid: !0,
              showPointLabels: !1,
              showHoverTooltip: !1,
              enableViewportGestures: !1,
              ariaLabel: j,
            }),
            g
              ? null
              : (0, B.jsx)(`div`, {
                  className: `text-token-text-secondary pointer-events-none absolute start-4 top-3 z-10 text-xs`,
                  children: (0, B.jsx)(t, {
                    id: `learningBlock.matrixTransformation2d.dragInstruction`,
                    defaultMessage: `Drag the input vector`,
                  }),
                }),
            (0, B.jsx)(`button`, {
              type: `button`,
              className: `absolute z-10 size-7 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-[var(--learning-block-color-primary)] active:cursor-grabbing`,
              "aria-label": C,
              style: { left: `${H}%`, top: `${K}%` },
              onKeyDown: M,
              onPointerDown: N,
            }),
          ],
        });
      }));
  }))();
}
export { ue as i, ce as n, le as r, se as t };
//# sourceMappingURL=visualization-4263b818a21a.js.map
