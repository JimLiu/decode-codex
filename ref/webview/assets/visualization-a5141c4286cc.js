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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, n as ee } from "./math-block-plane-d8cc6fa3a926.js";
import { a as h, n as g } from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as _,
  t as te,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as v, t as y } from "./escape-latex-text-77b4ee5f398b.js";
import { n as b, t as ne } from "./math-block-drag-point-7840c60eb654.js";
import { n as x, t as S } from "./type-9dd1c641b080.js";
var C, w, T, E, D, O;
function re() {
  return (re = e(() => {
    ((C = 1e-9),
      (w = (e) =>
        Math.max(
          1,
          Math.abs(e.a11),
          Math.abs(e.a12),
          Math.abs(e.a21),
          Math.abs(e.a22),
        )),
      (T = ({ x: e, y: t }) => {
        let n = Math.hypot(e, t);
        if (n <= C) return { x: 1, y: 0 };
        let r = e / n,
          i = t / n;
        return (
          (r < -1e-9 || (Math.abs(r) <= C && i < 0)) && ((r *= -1), (i *= -1)),
          { x: Math.abs(r) <= C ? 0 : r, y: Math.abs(i) <= C ? 0 : i }
        );
      }),
      (E = (e, t) => {
        let n = { x: -e.a12, y: e.a11 - t },
          r = { x: e.a22 - t, y: -e.a21 };
        return T(Math.hypot(n.x, n.y) >= Math.hypot(r.x, r.y) ? n : r);
      }),
      (D = (e, t) => ({
        x: e.a11 * t.x + e.a12 * t.y,
        y: e.a21 * t.x + e.a22 * t.y,
      })),
      (O = (e) => {
        let t = w(e),
          n = C * t;
        if (
          Math.abs(e.a12) <= n &&
          Math.abs(e.a21) <= n &&
          Math.abs(e.a11 - e.a22) <= n
        )
          return {
            kind: `all-directions`,
            eigenvalue: (e.a11 + e.a22) / 2,
            eigenpairs: [],
          };
        let r = e.a11 + e.a22,
          i = e.a11 * e.a22 - e.a12 * e.a21,
          a = r * r - 4 * i,
          o = C * Math.max(1, r * r, Math.abs(4 * i));
        if (a < -o)
          return {
            kind: `complex`,
            realPart: r / 2,
            imaginaryPart: Math.sqrt(-a) / 2,
            eigenpairs: [],
          };
        if (Math.abs(a) <= o) {
          let t = r / 2;
          return {
            kind: `repeated-real`,
            eigenpairs: [{ value: t, direction: E(e, t) }],
          };
        }
        let s = Math.sqrt(a),
          c = (r + s) / 2,
          l = (r - s) / 2;
        return {
          kind: `distinct-real`,
          eigenpairs: [
            { value: c, direction: E(e, c) },
            { value: l, direction: E(e, l) },
          ],
        };
      }));
  }))();
}
var k,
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
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q,
  $,
  ie,
  ae,
  oe,
  se;
function ce() {
  return (ce = e(() => {
    (v(),
      s(),
      (k = i()),
      n(),
      g(),
      c(),
      f(),
      b(),
      m(),
      _(),
      S(),
      re(),
      (A = a()),
      (j = x.parameters),
      (M = { baseMin: j.a11.min, baseMax: j.a11.max, step: 0.25 }),
      (N = 5),
      (P = 0.6),
      (F = N),
      (I = { x: 1, y: 0.5 }),
      (L = [-4, -3, -2, -1, 1, 2, 3, 4]),
      (R = 0.42),
      (z = `var(--learning-block-color-primary)`),
      (B = `var(--learning-block-color-secondary)`),
      (V = `var(--learning-block-color-third)`),
      (H = `var(--text-primary)`),
      (U = `var(--text-tertiary)`),
      (W = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (G = [0, 30, 60, 90, 120, 150].map((e) => (e * Math.PI) / 180)),
      (K = (e, t, n) => Math.min(Math.max(e, t), n)),
      (q = (e) => ({
        a11: K(
          Number.isFinite(e.a11) ? e.a11 : j.a11.defaultValue,
          j.a11.min,
          j.a11.max,
        ),
        a12: K(
          Number.isFinite(e.a12) ? e.a12 : j.a12.defaultValue,
          j.a12.min,
          j.a12.max,
        ),
        a21: K(
          Number.isFinite(e.a21) ? e.a21 : j.a21.defaultValue,
          j.a21.min,
          j.a21.max,
        ),
        a22: K(
          Number.isFinite(e.a22) ? e.a22 : j.a22.defaultValue,
          j.a22.min,
          j.a22.max,
        ),
      })),
      (J = (e) => ({
        x: K(Number.isFinite(e.probeX) ? e.probeX : I.x, -5, F),
        y: K(Number.isFinite(e.probeY) ? e.probeY : I.y, -5, F),
      })),
      (Y = (e) =>
        L.flatMap((t) =>
          L.flatMap((n) => {
            let r = D(e, { x: n, y: t }),
              i = Math.hypot(r.x, r.y);
            if (i < 1e-8) return [];
            let a = (r.x / i) * R,
              o = (r.y / i) * R;
            return [
              {
                from: { x: n - a * 0.42, y: t - o * 0.42 },
                to: { x: n + a * 0.58, y: t + o * 0.58 },
                stroke: H,
                strokeWidth: 1.2,
                opacity: 0.45,
                endMarker: `arrow`,
              },
            ];
          }),
        )),
      (X = (e) =>
        L.flatMap((t) =>
          L.flatMap((n) => {
            let r = D(e, { x: n, y: t });
            return Math.hypot(r.x, r.y) >= 1e-8
              ? []
              : [
                  {
                    x: n,
                    y: t,
                    appearance: {
                      fill: U,
                      stroke: `none`,
                      strokeWidth: 0,
                      radius: 1.5,
                    },
                  },
                ];
          }),
        )),
      (Z = (e) => {
        let t = Math.abs(e.x) < 1e-9 ? 1 / 0 : N / Math.abs(e.x),
          n = Math.abs(e.y) < 1e-9 ? 1 / 0 : N / Math.abs(e.y),
          r = Math.min(t, n);
        return {
          from: { x: -e.x * r, y: -e.y * r },
          to: { x: e.x * r, y: e.y * r },
        };
      }),
      (Q = (e) =>
        (e.kind === `all-directions`
          ? G.map((e) => ({
              direction: { x: Math.cos(e), y: Math.sin(e) },
              opacity: 0.42,
            }))
          : e.kind === `distinct-real` || e.kind === `repeated-real`
            ? e.eigenpairs.map((e) => ({
                direction: e.direction,
                opacity: 0.95,
              }))
            : []
        ).map(({ direction: e, opacity: t }) => ({
          ...Z(e),
          stroke: V,
          strokeWidth: 2.4,
          opacity: t,
        }))),
      ($ = (e, t) =>
        e.kind === `distinct-real`
          ? t.formatMessage({
              id: `learningBlock.eigendirections.twoRealDirections`,
              defaultMessage: `Two real eigendirections`,
            })
          : e.kind === `repeated-real`
            ? t.formatMessage({
                id: `learningBlock.eigendirections.oneRealDirection`,
                defaultMessage: `One real eigendirection`,
              })
            : e.kind === `all-directions`
              ? t.formatMessage({
                  id: `learningBlock.eigendirections.allDirections`,
                  defaultMessage: `Every direction is an eigendirection`,
                })
              : t.formatMessage({
                  id: `learningBlock.eigendirections.noRealDirections`,
                  defaultMessage: `No real eigendirections`,
                })),
      (ie = (e, t) => {
        let n = (e) =>
          y(t.formatNumber(e, { maximumFractionDigits: 2, useGrouping: !1 }));
        return e.kind === `distinct-real`
          ? `\\lambda_1 = ${n(e.eigenpairs[0].value)}, \\quad \\lambda_2 = ${n(e.eigenpairs[1].value)}`
          : e.kind === `repeated-real`
            ? `\\lambda = ${n(e.eigenpairs[0].value)}`
            : e.kind === `all-directions`
              ? `\\lambda = ${n(e.eigenvalue)}`
              : `\\lambda = ${n(e.realPart)} \\pm ${n(e.imaginaryPart)}i`;
      }),
      (ae = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = O(q(e));
        return (0, A.jsxs)(d, {
          children: [
            (0, A.jsx)(l, { content: $(n, t) }),
            (0, A.jsx)(l, { content: ie(n, t), format: `katex` }),
          ],
        });
      }),
      (oe = ({ values: e, valuesVersion: n, setValues: r }) => {
        "use forget";
        let i = q(e),
          { inputSelectorProps: a } = h({
            allowed: j.a11,
            control: M,
            onChange: (t) =>
              r(
                { ...e, ...i, a11: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: i.a11,
            valuesVersion: n,
          }),
          { inputSelectorProps: s } = h({
            allowed: j.a12,
            control: M,
            onChange: (t) =>
              r(
                { ...e, ...i, a12: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: i.a12,
            valuesVersion: n,
          }),
          { inputSelectorProps: c } = h({
            allowed: j.a21,
            control: M,
            onChange: (t) =>
              r(
                { ...e, ...i, a21: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: i.a21,
            valuesVersion: n,
          }),
          { inputSelectorProps: l } = h({
            allowed: j.a22,
            control: M,
            onChange: (t) =>
              r(
                { ...e, ...i, a22: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: i.a22,
            valuesVersion: n,
          });
        return (0, A.jsx)(u, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.eigendirections.controlsDescription`,
            defaultMessage: `Change the four entries of matrix {matrixName}. The vector field and its real eigendirections update immediately.`,
            values: { matrixName: `A` },
          }),
          children: (0, A.jsx)(p, {
            inputs: [
              { variable: `a_{11}`, variableFormat: `katex`, ...a },
              { variable: `a_{12}`, variableFormat: `katex`, ...s },
              { variable: `a_{21}`, variableFormat: `katex`, ...c },
              { variable: `a_{22}`, variableFormat: `katex`, ...l },
            ],
          }),
        });
      }),
      (se = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = (e) =>
            i.formatNumber(e, { maximumFractionDigits: 2, useGrouping: !1 }),
          o = q(e),
          s = J(e),
          c = (0, k.useMemo)(() => O(o), [o.a11, o.a12, o.a21, o.a22]),
          l = D(o, s),
          u = n === `thumbnail`,
          d = Math.hypot(l.x - s.x, l.y - s.y) < 1e-8,
          f = i.formatMessage({
            id: `learningBlock.eigendirections.inputVectorLabel`,
            defaultMessage: `Input`,
          }),
          p = i.formatMessage({
            id: `learningBlock.eigendirections.mappedVectorLabel`,
            defaultMessage: `Mapped`,
          }),
          m = i.formatMessage({
            id: `learningBlock.eigendirections.matchingVectorLabel`,
            defaultMessage: `Same endpoint`,
          }),
          h = i.formatMessage({
            id: `learningBlock.eigendirections.probeHandle`,
            defaultMessage: `Draggable probe vector. Use arrow keys to move it.`,
          }),
          g = i.formatMessage({
            id: `learningBlock.eigendirections.dragInputPoint`,
            defaultMessage: `Drag input point`,
          }),
          _ = u
            ? void 0
            : [
                {
                  kind: `frameLabel`,
                  label: g,
                  labelStyle: `background_text`,
                  anchor: `top-center`,
                },
              ],
          v = (e) => (u ? void 0 : e),
          y = [
            ...(d
              ? [
                  {
                    ...s,
                    label: v(m),
                    labelStyle: `interactive_pill`,
                    labelPillColorOverride: { fill: z, stroke: W },
                    draggable: !u,
                    ariaLabel: h,
                    keyboardStep: 0.1,
                    appearance: {
                      fill: z,
                      stroke: W,
                      strokeWidth: 2,
                      radius: 5,
                    },
                  },
                ]
              : [
                  {
                    ...s,
                    label: v(f),
                    labelStyle: `interactive_pill`,
                    labelPillColorOverride: { fill: z, stroke: W },
                    draggable: !u,
                    ariaLabel: h,
                    keyboardStep: 0.1,
                    appearance: {
                      fill: z,
                      stroke: W,
                      strokeWidth: 2,
                      radius: 5,
                    },
                  },
                  {
                    ...l,
                    label: v(p),
                    labelStyle: `background_text`,
                    labelPillColorOverride: { fill: B, stroke: W },
                    appearance: {
                      fill: B,
                      stroke: W,
                      strokeWidth: 2,
                      radius: 5,
                    },
                  },
                ]),
            ...X(o),
          ],
          b = [
            { from: { x: -5, y: 0 }, to: { x: N, y: 0 }, kind: `axis` },
            { from: { x: 0, y: -5 }, to: { x: 0, y: N }, kind: `axis` },
            ...Y(o),
            ...Q(c),
            {
              from: { x: 0, y: 0 },
              to: s,
              stroke: z,
              strokeWidth: 2,
              strokeDasharray: `4 4`,
            },
            { from: { x: 0, y: 0 }, to: l, stroke: B, strokeWidth: 3 },
          ],
          x = ne(t, (t, n, r) =>
            t === 0
              ? { ...e, ...o, probeX: K(r.x, -5, F), probeY: K(r.y, -5, F) }
              : null,
          ),
          S = $(c, i),
          C =
            c.kind === `complex`
              ? i.formatMessage({
                  id: `learningBlock.eigendirections.noHighlightedDirections`,
                  defaultMessage: `No eigendirection lines are highlighted.`,
                })
              : c.kind === `all-directions`
                ? i.formatMessage({
                    id: `learningBlock.eigendirections.representativeDirections`,
                    defaultMessage: `Representative highlighted lines show that every direction is an eigendirection.`,
                  })
                : i.formatMessage({
                    id: `learningBlock.eigendirections.highlightedDirections`,
                    defaultMessage: `Highlighted lines show the real eigendirections.`,
                  }),
          w = i.formatMessage(
            {
              id: `learningBlock.eigendirections.visualizationDescription`,
              defaultMessage: `Linear vector field for matrix {matrixName} with rows {row1} and {row2}. {status}. Probe vector {probeName} is {probe}; {mappedVector} is {mapped}. Arrows at each point show the direction of {fieldVector}. {displayNote}`,
            },
            {
              matrixName: `A`,
              row1: `${a(o.a11)}, ${a(o.a12)}`,
              row2: `${a(o.a21)}, ${a(o.a22)}`,
              status: S,
              probeName: `v`,
              probe: `${a(s.x)}, ${a(s.y)}`,
              mappedVector: `A v`,
              mapped: `${a(l.x)}, ${a(l.y)}`,
              fieldVector: `A x`,
              displayNote: C,
            },
          );
        return (0, A.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center`,
          children: (0, A.jsx)(ee, {
            ...te(n),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: -5, xMax: N, yMin: -5, yMax: N },
              paddingUnits: P,
              refreshOnDataChange: !1,
            },
            grid: { targetCellCount: 6 },
            annotations: _,
            segments: b,
            points: y,
            onDragPoint: u ? void 0 : x,
            svgStyle: { width: `100%`, height: `100%` },
            preserveAspectRatio: `xMidYMid meet`,
            ariaLabel: w,
          }),
        });
      }));
  }))();
}
ce();
export {
  ae as EigendirectionsCaption,
  oe as EigendirectionsControls,
  se as EigendirectionsVisualization,
};
//# sourceMappingURL=visualization-a5141c4286cc.js.map
