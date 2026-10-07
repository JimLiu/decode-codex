import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  cfn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as ee, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { n as te, t as p } from "./use-learning-block-drag-fe2770a378b9.js";
import {
  c as ne,
  d as re,
  f as ie,
  l as m,
  n as ae,
  o as h,
  p as g,
  r as oe,
  t as _,
  u as se,
} from "./triangle-visual-language-b231e2b57097.js";
import {
  a as v,
  o as ce,
} from "./triangle-family-visualization-a52e9b31b818.js";
var y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  le,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G;
function K() {
  return (K = e(() => {
    (c(),
      a(),
      (y = o()),
      r(),
      l(),
      ce(),
      g(),
      p(),
      (b = s()),
      (x = 320),
      (S = 240),
      (C = 24),
      (w = 78),
      (T = 232),
      (E = 200),
      (D = 110),
      (O = 110),
      (le = 74),
      (k = 5.5),
      (A = 16),
      (j = 8),
      (M = { x: 224, y: 192 }),
      (N = { x: 88, y: 78 }),
      (P = (e, t, n) => Math.min(Math.max(e, t), n)),
      (F = (e, t) => (Number.isFinite(e) ? e : t)),
      (I = (e) => ({ x: P(e.x, 36, 296), y: P(e.y, 36, 216) })),
      (L = (e, t) => {
        let n = { x: P(F(t.x, N.x), C, 122), y: P(F(t.y, N.y), w, 90) };
        return {
          pointB: {
            x: P(F(e.x, M.x), n.x + D, T),
            y: P(F(e.y, M.y), n.y + O, E),
          },
          pointC: n,
        };
      }),
      (R = (e, t) => ({ x: P(e.x, t.x + D, T), y: P(e.y, t.y + O, E) })),
      (z = (e, t) => ({ x: P(e.x, C, t.x - D), y: P(e.y, w, t.y - O) })),
      (B = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: 1,
          minimumFractionDigits: 0,
        })),
      (V = (e, t) => Math.abs(e.x - t.x) < 0.01 && Math.abs(e.y - t.y) < 0.01),
      (H = (e, t) => P(S / 2 - (e + t) / 2, A - e, 224 - t)),
      (U = ({ values: e }) => {
        "use forget";
        let t = i(),
          { pointB: n, pointC: r } = L(e.pointB, e.pointC),
          a = { x: r.x, y: n.y },
          o = v([a, n, r]);
        return (0, b.jsx)(f, {
          children: (0, b.jsx)(u, {
            children: t.formatMessage(
              {
                id: `learningBlock.rightTriangle.caption`,
                defaultMessage: `Angles {angleA}°, {angleB}°, and {angleC}° include one fixed right angle`,
              },
              { angleA: B(t, o[0]), angleB: B(t, o[1]), angleC: B(t, o[2]) },
            ),
          }),
        });
      }),
      (W = () => {
        "use forget";
        return (0, b.jsx)(d, {
          screenReaderContent: (0, b.jsx)(b.Fragment, {
            children: (0, b.jsx)(n, {
              id: `learningBlock.rightTriangle.dragEitherHighlightedVertexToReshapeThe`,
              defaultMessage: `Drag either highlighted vertex to reshape the right triangle. Side labels for adjacent, opposite, and hypotenuse update automatically.`,
            }),
          }),
        });
      }),
      (G = ({ values: e, setValues: n, presentationMode: r }) => {
        "use forget";
        let a = i(),
          o = (0, y.useRef)(null),
          s = r === `thumbnail`,
          c = (e, t) => {
            n((n) => {
              let r = L(n.pointB, n.pointC);
              if (e === `B`) {
                let e = R(t, r.pointC);
                return V(e, r.pointB)
                  ? n
                  : { ...n, pointB: e, pointC: r.pointC };
              }
              let i = z(t, r.pointB);
              return V(i, r.pointC) ? n : { ...n, pointB: r.pointB, pointC: i };
            }, ee.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
          },
          l = te({
            elementRef: o,
            disabled: s,
            shouldThrottle: () => !1,
            onDrag: ({ target: e, bounds: t, clientX: n, clientY: r }) => {
              c(e, {
                x: ((n - t.left) / t.width) * x,
                y: ((r - t.top) / t.height) * S,
              });
            },
          }),
          u = l.activeTarget != null,
          d = (0, y.useMemo)(() => L(e.pointB, e.pointC), [e.pointB, e.pointC]),
          f = d.pointB,
          p = d.pointC,
          g = { x: p.x, y: f.y },
          ce = [g, f, p],
          C = v([g, f, p]),
          w = { x: (g.x + f.x + p.x) / 3, y: (g.y + f.y + p.y) / 3 },
          T = ce.flatMap((e, t) =>
            t === 0 ? [] : [{ center: re(e, w), label: `${B(a, C[t])}°` }],
          ),
          E = f.x - g.x,
          D = g.y - p.y,
          O = Math.hypot(f.x - p.x, f.y - p.y),
          A = B(a, E),
          M = B(a, D),
          N = B(a, O),
          P = a.formatMessage({
            id: `learningBlock.rightTriangle.adjacent`,
            defaultMessage: `Adjacent`,
          }),
          F = a.formatMessage({
            id: `learningBlock.rightTriangle.opposite`,
            defaultMessage: `Opposite`,
          }),
          U = a.formatMessage({
            id: `learningBlock.rightTriangle.hypotenuse`,
            defaultMessage: `Hypotenuse`,
          }),
          W = a.formatMessage({
            id: `learningBlock.rightTriangle.dragHint`,
            defaultMessage: `Drag the points`,
          }),
          G = a.formatMessage({
            id: `learningBlock.rightTriangle.referenceAngle`,
            defaultMessage: `Reference`,
          }),
          K = a.formatMessage(
            {
              id: `learningBlock.rightTriangle.interactiveRightTriangleAdjacentSideIsAdjacent`,
              defaultMessage: `Interactive right triangle. The reference angle is at point B. Its angles are {angleACount, plural, one {{angleA} degree} other {{angleA} degrees}}, {angleBCount, plural, one {{angleB} degree} other {{angleB} degrees}}, and {angleCCount, plural, one {{angleC} degree} other {{angleC} degrees}}. Adjacent side is {adjacent}, opposite side is {opposite}, and hypotenuse is {hypotenuse}. Drag points B and C to adjust the shape.`,
            },
            {
              adjacent: A,
              opposite: M,
              hypotenuse: N,
              angleACount: Number(C[0].toFixed(1)),
              angleA: B(a, C[0]),
              angleBCount: Number(C[1].toFixed(1)),
              angleB: B(a, C[1]),
              angleCCount: Number(C[2].toFixed(1)),
              angleC: B(a, C[2]),
            },
          ),
          ue = a.formatMessage(
            {
              id: `learningBlock.rightTriangle.thumbnailAriaLabel`,
              defaultMessage: `Right triangle with one fixed right angle. Its acute angles are {angleBCount, plural, one {{angleB} degree} other {{angleB} degrees}} and {angleCCount, plural, one {{angleC} degree} other {{angleC} degrees}}.`,
            },
            {
              angleBCount: Number(C[1].toFixed(1)),
              angleB: B(a, C[1]),
              angleCCount: Number(C[2].toFixed(1)),
              angleC: B(a, C[2]),
            },
          ),
          q = (e) =>
            a.formatMessage(
              {
                id: `learningBlock.rightTriangle.vertexAriaLabel`,
                defaultMessage: `Draggable point {vertex}. Use arrow keys to reshape the right triangle.`,
              },
              { vertex: e },
            ),
          J = Math.min(18, Math.max(10, Math.min(E, D) * 0.24)),
          de = Math.max(O, 1e-6),
          Y = I({ x: (g.x + f.x) / 2, y: g.y + 20 }),
          X = I({ x: Math.max(g.x - 14, le), y: (g.y + p.y) / 2 }),
          Z = { x: (f.x + p.x) / 2, y: (f.y + p.y) / 2 },
          Q = { x: -(p.y - f.y) / de, y: (p.x - f.x) / de },
          fe = { x: g.x - Z.x, y: g.y - Z.y };
        fe.x * Q.x + fe.y * Q.y > 0 && (Q = { x: -Q.x, y: -Q.y });
        let $ = I({ x: Z.x + Q.x * 26, y: Z.y + Q.y * 26 }),
          pe = s
            ? H(
                Math.min(
                  g.y - J,
                  p.y - k,
                  ...T.map((e) => e.center.y - 16),
                  Y.y - j,
                  X.y - j,
                  $.y - j,
                  g.y + 6,
                  f.y - 4,
                  p.y - 16,
                ),
                Math.max(
                  g.y + k,
                  f.y + k,
                  p.y + k,
                  ...T.map((e) => e.center.y + 16),
                  Y.y + 4,
                  X.y + j,
                  $.y + j,
                  g.y + 16,
                  f.y + 8,
                  p.y - 4,
                ),
              )
            : 0,
          me = (e, t) => {
            n((n) => {
              let r = L(n.pointB, n.pointC);
              if (e === `B`) {
                let e = R(
                  { x: r.pointB.x + t.x, y: r.pointB.y + t.y },
                  r.pointC,
                );
                return V(e, r.pointB)
                  ? n
                  : { ...n, pointB: e, pointC: r.pointC };
              }
              let i = z({ x: r.pointC.x + t.x, y: r.pointC.y + t.y }, r.pointB);
              return V(i, r.pointC) ? n : { ...n, pointB: r.pointB, pointC: i };
            }, ee.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
          },
          he = (e) => (t) => {
            let n = ie(t.key, t.shiftKey ? 12 : 6);
            n && (me(e, n), t.preventDefault(), t.stopPropagation());
          };
        return (0, b.jsxs)(`svg`, {
          ref: o,
          viewBox: `0 0 ${x} ${S}`,
          role: s ? `img` : `group`,
          "aria-label": s ? ue : K,
          className: t(
            `h-auto max-h-full w-full`,
            !s && `learning-block-wide-safe-bottom`,
            u && !s && `cursor-grabbing`,
          ),
          style: s ? void 0 : { touchAction: `none` },
          onPointerMove: l.handlePointerMove,
          onPointerUp: l.handlePointerEnd,
          onPointerCancel: l.handlePointerEnd,
          children: [
            s
              ? null
              : (0, b.jsx)(`text`, {
                  x: x / 2,
                  y: 24,
                  fontSize: 12,
                  textAnchor: `middle`,
                  fill: `var(--text-secondary)`,
                  children: W,
                }),
            (0, b.jsxs)(`g`, {
              transform: pe === 0 ? void 0 : `translate(0 ${pe})`,
              children: [
                (0, b.jsx)(se, { points: [g, f, p] }),
                (0, b.jsx)(`line`, {
                  x1: g.x,
                  y1: g.y,
                  x2: f.x,
                  y2: f.y,
                  stroke: h,
                  strokeWidth: 2,
                  strokeLinecap: `round`,
                }),
                (0, b.jsx)(`line`, {
                  x1: g.x,
                  y1: g.y,
                  x2: p.x,
                  y2: p.y,
                  stroke: h,
                  strokeWidth: 2,
                  strokeLinecap: `round`,
                }),
                (0, b.jsx)(`line`, {
                  x1: f.x,
                  y1: f.y,
                  x2: p.x,
                  y2: p.y,
                  stroke: _,
                  strokeWidth: 2,
                  strokeLinecap: `round`,
                }),
                (0, b.jsx)(`path`, {
                  d: `M ${g.x} ${g.y} L ${g.x + J} ${g.y} L ${g.x + J} ${g.y - J} L ${g.x} ${g.y - J} Z`,
                  fill: `none`,
                  stroke: ae,
                  strokeWidth: oe,
                }),
                s
                  ? null
                  : (0, b.jsxs)(b.Fragment, {
                      children: [
                        (0, b.jsx)(`path`, {
                          d: `M ${f.x - 22} ${f.y} A 22 22 0 0 1 ${f.x - 13} ${f.y - 18}`,
                          fill: `none`,
                          stroke: _,
                          strokeWidth: 2,
                          strokeLinecap: `round`,
                          "aria-hidden": `true`,
                        }),
                        (0, b.jsx)(`text`, {
                          x: f.x + 34,
                          y: f.y - 26,
                          fontSize: 10,
                          fontWeight: 600,
                          textAnchor: `middle`,
                          fill: _,
                          children: G,
                        }),
                      ],
                    }),
                T.map((e, t) =>
                  (0, b.jsx)(ne, { center: e.center, label: e.label }, t),
                ),
                (0, b.jsx)(`text`, {
                  x: Y.x,
                  y: Y.y,
                  fontSize: 10,
                  fontWeight: 600,
                  textAnchor: `middle`,
                  fill: h,
                  children: P,
                }),
                (0, b.jsx)(`text`, {
                  x: X.x,
                  y: X.y,
                  fontSize: 10,
                  fontWeight: 600,
                  dominantBaseline: `middle`,
                  textAnchor: `end`,
                  paintOrder: `stroke`,
                  stroke: `var(--main-surface-primary)`,
                  strokeWidth: 3,
                  fill: h,
                  children: F,
                }),
                (0, b.jsx)(`text`, {
                  x: $.x,
                  y: $.y,
                  fontSize: 10,
                  fontWeight: 600,
                  textAnchor: `middle`,
                  dominantBaseline: `middle`,
                  fill: _,
                  children: U,
                }),
                (0, b.jsxs)(`g`, {
                  children: [
                    (0, b.jsx)(m, {
                      cx: f.x,
                      cy: f.y,
                      isThumbnail: s,
                      ariaLabel: q(`B`),
                      onKeyDown: he(`B`),
                      onPointerDown: (e) => l.startDrag(`B`, e),
                    }),
                    (0, b.jsx)(m, {
                      cx: p.x,
                      cy: p.y,
                      isThumbnail: s,
                      ariaLabel: q(`C`),
                      onKeyDown: he(`C`),
                      onPointerDown: (e) => l.startDrag(`C`, e),
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }));
  }))();
}
K();
export {
  U as RightTriangleCaption,
  W as RightTriangleControls,
  G as RightTriangleVisualization,
};
//# sourceMappingURL=visualization-662494a61be9.js.map
