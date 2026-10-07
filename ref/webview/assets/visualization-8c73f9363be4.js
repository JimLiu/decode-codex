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
import { i as f, r as p, t as ee } from "./format-number-input-b026fe0339b2.js";
import { r as te, t as ne } from "./input-selector-group-55b516b8b3e2.js";
import { n as re, t as m } from "./escape-latex-text-77b4ee5f398b.js";
var h,
  g,
  _,
  v,
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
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
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (s(),
      (h = i()),
      n(),
      te(),
      c(),
      re(),
      f(),
      (g = a()),
      (_ = { min: -5, max: 5, step: 1, defaultValue: 3 }),
      (v = { min: -4, max: 4, step: 0.5, defaultValue: 0.5 }),
      (y = { width: 280, height: 220 }),
      (b = { left: 34, right: 246, top: 38, bottom: 174 }),
      (x = { minX: -4.6, maxX: 4.6, minY: -0.7, maxY: 2.35 }),
      (S = { x: -2.4, y: 0 }),
      (C = { x: 2.4, y: 0 }),
      (w = 1.65),
      (T = 1),
      (E = 0.7),
      (D = 28),
      (O = 54),
      (k = 68),
      (A = 4),
      (j = 6),
      (M = {
        positive: `var(--orange-400)`,
        negative: `var(--blue-500)`,
        contribution: `var(--text-secondary)`,
        guide: `var(--border-subtle)`,
        net: `var(--purple-400)`,
        muted: `var(--text-secondary)`,
      }),
      (N = (e, t, n) => Math.min(Math.max(e, t), n)),
      (P = (e, t, n = 2) =>
        ee(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (F = (e, t) => P(e, Math.round(t), 0)),
      (I = (e) => ({
        q1: N(e.q1, _.min, _.max),
        q2: N(e.q2, _.min, _.max),
        probeX: N(e.probeX, v.min, v.max),
      })),
      (L = (e, t) => ({ x: e.x + t.x, y: e.y + t.y })),
      (R = (e) => Math.hypot(e.x, e.y)),
      (z = (e, t, n) => {
        let r = n.x - t.x,
          i = n.y - t.y,
          a = r * r + i * i,
          o = Math.max(a, E ** 2),
          s = Math.sqrt(o),
          c = (T * e) / o;
        return { x: (c * r) / s, y: (c * i) / s };
      }),
      (B = (e) => {
        let t = (e.x - x.minX) / (x.maxX - x.minX),
          n = (e.y - x.minY) / (x.maxY - x.minY);
        return {
          x: b.left + t * (b.right - b.left),
          y: b.bottom - n * (b.bottom - b.top),
        };
      }),
      (V = (e, t, n = 0) => {
        let r = R(e);
        if (r <= 2 ** -52) return { x: 0, y: 0, length: 0 };
        let i = N(r * D, n, t),
          a = i / r;
        return { x: e.x * a, y: -e.y * a, length: i };
      }),
      (H = (e) => 8 + (Math.abs(e) / _.max) * 9),
      (U = (e) =>
        e > 0 ? M.positive : e < 0 ? M.negative : `var(--constant-background)`),
      (W = (e) => (e > 0 ? `+` : e < 0 ? `-` : `0`)),
      (G = (e) => ({
        x: N(e.x, 20, y.width - 20),
        y: N(e.y, 20, y.height - 14),
      })),
      (K = (e, t) =>
        t.length <= A
          ? G({ x: e.x + 14, y: e.y + 18 })
          : G({
              x: e.x + t.x + (t.x >= 0 ? 10 : -10),
              y: e.y + t.y + (t.y >= 0 ? 12 : -8),
            })),
      (q = (e, t) =>
        t.length > A && t.x < -1
          ? G({ x: e.x + 9, y: e.y + 4 })
          : G({ x: e.x - 9, y: e.y + 4 })),
      (J = (e, t) => (t.x < e.x ? `end` : `start`)),
      (Y = (e, t) =>
        t.x < 0 && e.x <= 32
          ? `start`
          : t.x >= 0 && e.x >= y.width - 32
            ? `end`
            : t.x >= 0
              ? `start`
              : `end`),
      (X = ({ values: e }) => {
        let t = r(),
          n = I(e),
          i = { x: n.probeX, y: w },
          a = L(z(n.q1, S, i), z(n.q2, C, i)),
          o = m(
            t.formatMessage({
              id: `learningBlock.electricFieldMultipleCharges.relativeStrengthFormulaLabel`,
              defaultMessage: `relative strength`,
            }),
          );
        return (0, g.jsx)(d, {
          children: (0, g.jsx)(l, {
            content: `\\vec E_{\\mathrm{net}}=\\vec E_1+\\vec E_2,\\ ${o}=${m(P(t, R(a), 2))}`,
            format: `katex`,
          }),
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = p(i),
          s = I(e);
        return (0, g.jsx)(u, {
          screenReaderContent: (0, g.jsxs)(g.Fragment, {
            children: [
              (0, g.jsx)(t, {
                id: `learningBlock.electricFieldMultipleCharges.chargeSlidersChangeTheTwoSourceCharges`,
                defaultMessage: `Charge sliders change the two source charges. The probe position slider moves the observation point and updates the field contribution arrows and net field arrow.`,
              }),
              (0, g.jsx)(t, {
                id: `learningBlock.electricFieldMultipleCharges.theDisplayedFieldMagnitudeIsRelativeNot`,
                defaultMessage: `The displayed field magnitude is relative, not in physical units.`,
              }),
            ],
          }),
          children: (0, g.jsx)(ne, {
            inputs: [
              {
                variable: `q_1`,
                unit: `nC`,
                min: _.min,
                max: _.max,
                step: _.step,
                value: s.q1,
                ...a,
                formatValueForInput: (e) => F(i, e),
                onChange: (e) =>
                  n(
                    I({ ...s, q1: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `q_2`,
                unit: `nC`,
                min: _.min,
                max: _.max,
                step: _.step,
                value: s.q2,
                ...a,
                formatValueForInput: (e) => F(i, e),
                onChange: (e) =>
                  n(
                    I({ ...s, q2: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `x_p`,
                unit: `m`,
                min: v.min,
                max: v.max,
                step: v.step,
                value: s.probeX,
                ...a,
                onChange: (e) =>
                  n(
                    I({ ...s, probeX: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, h.useId)().replace(/:/g, ``),
          a = I(e),
          o = t === `thumbnail`,
          s = (0, h.useMemo)(() => {
            let e = B(S),
              t = B(C),
              n = { x: a.probeX, y: w },
              r = B(n),
              i = z(a.q1, S, n),
              o = z(a.q2, C, n),
              s = L(i, o),
              c = V(i, O),
              l = V(o, O),
              u = V(s, k, j);
            return {
              source1: e,
              source2: t,
              probePoint: r,
              contribution1: c,
              contribution2: l,
              net: u,
              netFieldMagnitude: R(s),
              netLabelPoint: K(r, u),
              probeLabelPoint: q(r, u),
            };
          }, [a.probeX, a.q1, a.q2]),
          c = n.formatMessage(
            {
              id: `learningBlock.electricFieldMultipleCharges.electricFieldFromMultipleChargesQOne`,
              defaultMessage: `Electric field from multiple charges. q one is {q1}, q two is {q2}, probe x is {probeX}, and relative net field magnitude is {field}.`,
            },
            {
              q1: P(n, a.q1, 0),
              q2: P(n, a.q2, 0),
              probeX: P(n, a.probeX, 1),
              field: P(n, s.netFieldMagnitude, 2),
            },
          ),
          l = o ? 0.46 : 0.58,
          u = s.netFieldMagnitude > 2 ** -52,
          d = Y(s.netLabelPoint, s.net),
          f = J(s.probePoint, s.probeLabelPoint),
          p = s.probePoint.y;
        return (0, g.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${o ? `p-1` : `p-4`}`,
          children: (0, g.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${y.width} ${y.height}`,
            role: `img`,
            "aria-label": c,
            className: o
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[240px] max-w-[300px]`,
            children: [
              (0, g.jsxs)(`defs`, {
                children: [
                  (0, g.jsx)(`marker`, {
                    id: `${i}-contribution-arrow`,
                    markerWidth: `7`,
                    markerHeight: `7`,
                    refX: `5.8`,
                    refY: `3.5`,
                    orient: `auto`,
                    children: (0, g.jsx)(`path`, {
                      d: `M0 0 L7 3.5 L0 7 z`,
                      fill: M.contribution,
                    }),
                  }),
                  (0, g.jsx)(`marker`, {
                    id: `${i}-net-arrow`,
                    markerWidth: `8`,
                    markerHeight: `8`,
                    refX: `6.7`,
                    refY: `4`,
                    orient: `auto`,
                    children: (0, g.jsx)(`path`, {
                      d: `M0 0 L8 4 L0 8 z`,
                      fill: M.net,
                    }),
                  }),
                ],
              }),
              (0, g.jsx)(`line`, {
                x1: b.left,
                y1: s.source1.y,
                x2: b.right,
                y2: s.source1.y,
                stroke: M.guide,
                strokeWidth: 1,
                strokeDasharray: `4 5`,
              }),
              (0, g.jsx)(`line`, {
                x1: b.left,
                y1: p,
                x2: b.right,
                y2: p,
                stroke: M.guide,
                strokeWidth: 1,
                strokeDasharray: `2 5`,
                opacity: 0.75,
              }),
              s.contribution1.length > A &&
                (0, g.jsx)(`line`, {
                  x1: s.probePoint.x,
                  y1: s.probePoint.y,
                  x2: s.probePoint.x + s.contribution1.x,
                  y2: s.probePoint.y + s.contribution1.y,
                  stroke: M.contribution,
                  strokeWidth: 1.45,
                  strokeLinecap: `round`,
                  markerEnd: `url(#${i}-contribution-arrow)`,
                  opacity: l,
                }),
              s.contribution2.length > A &&
                (0, g.jsx)(`line`, {
                  x1: s.probePoint.x,
                  y1: s.probePoint.y,
                  x2: s.probePoint.x + s.contribution2.x,
                  y2: s.probePoint.y + s.contribution2.y,
                  stroke: M.contribution,
                  strokeWidth: 1.45,
                  strokeLinecap: `round`,
                  markerEnd: `url(#${i}-contribution-arrow)`,
                  opacity: l,
                }),
              u
                ? (0, g.jsx)(`line`, {
                    x1: s.probePoint.x,
                    y1: s.probePoint.y,
                    x2: s.probePoint.x + s.net.x,
                    y2: s.probePoint.y + s.net.y,
                    stroke: M.net,
                    strokeWidth: 2.9,
                    strokeLinecap: `round`,
                    markerEnd: `url(#${i}-net-arrow)`,
                  })
                : (0, g.jsx)(`circle`, {
                    cx: s.probePoint.x,
                    cy: s.probePoint.y,
                    r: 7,
                    fill: `none`,
                    stroke: M.net,
                    strokeWidth: 1.8,
                    opacity: 0.8,
                  }),
              (0, g.jsx)(`circle`, {
                cx: s.source1.x,
                cy: s.source1.y,
                r: H(a.q1),
                fill: U(a.q1),
                fillOpacity: a.q1 === 0 ? 0.55 : 0.82,
                stroke: `var(--text-inverted-static)`,
                strokeOpacity: 0.8,
                strokeWidth: 1.2,
              }),
              (0, g.jsx)(`circle`, {
                cx: s.source2.x,
                cy: s.source2.y,
                r: H(a.q2),
                fill: U(a.q2),
                fillOpacity: a.q2 === 0 ? 0.55 : 0.82,
                stroke: `var(--text-inverted-static)`,
                strokeOpacity: 0.8,
                strokeWidth: 1.2,
              }),
              (0, g.jsx)(`circle`, {
                cx: s.probePoint.x,
                cy: s.probePoint.y,
                r: 4.2,
                fill: `var(--constant-background)`,
                stroke: M.net,
                strokeWidth: 1.8,
              }),
              (0, g.jsx)(`text`, {
                x: s.source1.x,
                y: s.source1.y + 4,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                className: `text-[12px] font-semibold`,
                children: W(a.q1),
              }),
              (0, g.jsx)(`text`, {
                x: s.source2.x,
                y: s.source2.y + 4,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                className: `text-[12px] font-semibold`,
                children: W(a.q2),
              }),
              !o &&
                (0, g.jsxs)(g.Fragment, {
                  children: [
                    (0, g.jsx)(`text`, {
                      x: s.source1.x,
                      y: s.source1.y + H(a.q1) + 14,
                      textAnchor: `middle`,
                      fill: M.muted,
                      className: `text-[10px]`,
                      children: `q1`,
                    }),
                    (0, g.jsx)(`text`, {
                      x: s.source2.x,
                      y: s.source2.y + H(a.q2) + 14,
                      textAnchor: `middle`,
                      fill: M.muted,
                      className: `text-[10px]`,
                      children: `q2`,
                    }),
                    (0, g.jsx)(`text`, {
                      x: s.probeLabelPoint.x,
                      y: s.probeLabelPoint.y,
                      textAnchor: f,
                      fill: M.muted,
                      className: `text-[9px]`,
                      children: `P`,
                    }),
                    (0, g.jsx)(`text`, {
                      x: s.netLabelPoint.x,
                      y: s.netLabelPoint.y,
                      textAnchor: d,
                      fill: M.net,
                      className: `text-[10px]`,
                      children: u ? `E_net` : `E_net = 0`,
                    }),
                  ],
                }),
            ],
          }),
        });
      }));
  }))();
}
$();
export {
  X as ElectricFieldMultipleChargesCaption,
  Z as ElectricFieldMultipleChargesControls,
  Q as ElectricFieldMultipleChargesVisualization,
};
//# sourceMappingURL=visualization-8c73f9363be4.js.map
