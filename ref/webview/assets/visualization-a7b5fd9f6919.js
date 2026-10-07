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
import { n as m, s as h } from "./build-graph-data-26a534f8bbfd.js";
import { a as ee, n as te } from "./adaptive-slider-field-38d0711e14bf.js";
import { n as ne, t as re } from "./escape-latex-text-77b4ee5f398b.js";
import { n as ie, t as ae } from "./interactive-chart-a6cd716b321f.js";
import { n as oe, t as se } from "./math-block-graph-a434ba164e72.js";
import {
  a as ce,
  n as le,
  r as ue,
  t as g,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import { n as de, r as _ } from "./tokenize-math-block-92dba400da42.js";
import { i as fe, n as pe, r as me } from "./x-like-435c693d8722.js";
import { n as v, t as he } from "./type-b5036e205e38.js";
var y, ge, b, x, S, C, _e, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (h(),
      de(),
      me(),
      he(),
      (y = {
        min: v.parameters.h.min,
        max: v.parameters.h.max,
        step: 0.05,
        defaultValue: v.parameters.h.defaultValue,
      }),
      (ge = v.parameters.functionExpression),
      (b = v.parameters.xValue),
      (x = {
        functionExpression: ge.defaultValue,
        xValue: b.defaultValue,
        h: y.defaultValue,
      }),
      (S = (e, t, n) => Math.min(Math.max(e, t), n)),
      (C = (e, t) => (typeof e == `number` && Number.isFinite(e) ? e : t)),
      (_e = (e) => {
        let t = e.trim(),
          n = t.indexOf(`=`);
        return n < 0 ? t : t.slice(n + 1).trim();
      }),
      (w = (e) => ({
        functionExpression:
          typeof e.functionExpression == `string` && e.functionExpression.trim()
            ? _e(e.functionExpression)
            : x.functionExpression,
        xValue: S(C(e.xValue, x.xValue), b.min, b.max),
        h: S(Math.abs(C(e.h, x.h)), y.min, y.max),
      })),
      (T = (e, t) => {
        let n = m(e, t);
        return Number.isFinite(n) && Math.abs(n) < 1e100 ? n : null;
      }),
      (E = (e, t, n) => {
        let r = Math.max(1, Math.abs(t)),
          i = [0.001, 5e-4, 25e-5].map((e) => e * r),
          a = [];
        for (let r of i) {
          let i = T(e, t - r),
            o = T(e, t + r);
          if (i == null || o == null) return null;
          let s = (n - i) / r,
            c = (o - n) / r,
            l = Math.max(1, Math.abs(s), Math.abs(c));
          if (
            !Number.isFinite(s) ||
            !Number.isFinite(c) ||
            Math.abs(s - c) > 0.03 * l + 0.01
          )
            return null;
          a.push((s + c) / 2);
        }
        let o = a[0],
          s = a[a.length - 1];
        return Math.abs(o) > 1e6 ||
          Math.abs(s - o) > 0.02 * Math.max(1, Math.abs(s))
          ? null
          : s;
      }),
      (D = (e, t) => {
        let n = t.y - e * t.x;
        return _(`y=${e}*x+${n}`);
      }),
      (O = 1.5),
      (k = (e, t) => {
        let n = [t.x - O, t.x + y.max + O],
          r = Array.from({ length: 81 }, (t, r) => {
            let i = n[0] + ((n[1] - n[0]) * r) / 80;
            return T(e, i);
          }).filter((e) => e != null);
        if (r.length < 2) return { xDomain: n };
        let i = r.sort((e, t) => e - t),
          a = [
            i[Math.floor(i.length * 0.05)] ?? t.y,
            i[Math.ceil(i.length * 0.95) - 1] ?? t.y,
            t.y,
          ],
          o = Math.min(...a),
          s = Math.max(...a),
          c = Math.max(2, (s - o) * 0.28);
        return { xDomain: n, yDomain: [o - c, s + c] };
      }),
      (A = (e) => {
        let t = w(e),
          n = _(`y=${t.functionExpression}`),
          r = n ? fe(n) : null;
        if (
          !r ||
          pe(r) ||
          !r.some((e) => e.type === `identifier` && e.value === `x`) ||
          !r
        )
          return {
            expression: t.functionExpression,
            rpn: null,
            status: `invalid-function`,
            basePoint: null,
            movingPoint: null,
            secantSlope: null,
            derivativeSlope: null,
            tangentRpn: null,
            secantRpn: null,
            viewport: { xDomain: [-5, 5], yDomain: [-5, 5] },
          };
        let i = T(r, t.xValue);
        if (i == null)
          return {
            expression: t.functionExpression,
            rpn: r,
            status: `undefined-at-point`,
            basePoint: null,
            movingPoint: null,
            secantSlope: null,
            derivativeSlope: null,
            tangentRpn: null,
            secantRpn: null,
            viewport: { xDomain: [t.xValue - 3, t.xValue + 3] },
          };
        let a = { x: t.xValue, y: i },
          o = t.xValue + t.h,
          s = T(r, o),
          c = s == null ? null : { x: o, y: s },
          l = c ? (c.y - a.y) / t.h : null,
          u = E(r, t.xValue, i);
        return {
          expression: t.functionExpression,
          rpn: r,
          status: `ready`,
          basePoint: a,
          movingPoint: c,
          secantSlope: l,
          derivativeSlope: u,
          tangentRpn: u == null ? null : D(u, a),
          secantRpn: l == null ? null : D(l, a),
          viewport: k(r, a),
        };
      }),
      (j = (e) => Number((Math.abs(e) < 5e-7 ? 0 : e).toFixed(3)).toString()));
  }))();
}
var N,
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
  ve,
  W,
  ye,
  G,
  K,
  q,
  be,
  xe,
  Se,
  J,
  Ce,
  Y,
  X,
  we,
  Z,
  Te,
  Ee,
  De,
  Oe,
  Q,
  ke;
function $() {
  return ($ = e(() => {
    (s(),
      (N = i()),
      n(),
      c(),
      te(),
      f(),
      ie(),
      oe(),
      ce(),
      ne(),
      M(),
      he(),
      (P = a()),
      (F = `var(--gray-200, #CDCDCD)`),
      (I = `var(--learning-block-color-primary)`),
      (L = `var(--learning-block-color-companion)`),
      (R = `var(--text-secondary)`),
      (z = 2.4),
      (B = 1.2),
      (V = 10),
      (H = 8),
      (U = 10),
      (ve = v.parameters.h),
      (W = { baseMin: y.min, baseMax: y.max, step: y.step }),
      (ye = 0.25),
      (G = new Set()),
      (K = null),
      (q = () => {
        G.forEach((e) => e());
      }),
      (be = (e) => (
        G.add(e),
        () => {
          G.delete(e);
        }
      )),
      (xe = () => K),
      (Se = () => null),
      (J = (e, t) =>
        e.functionExpression === t.functionExpression && e.xValue === t.xValue),
      (Ce = (e) => {
        ((K = { values: e }), q());
      }),
      (Y = (e) => {
        let t = K;
        !t || (e && !J(t.values, e)) || ((K = null), q());
      }),
      (X = (e) => {
        let t = K;
        t && J(t.values, e) && t.values.h === e.h && Y(e);
      }),
      (we = (e, t) => (t && J(t.values, e) ? t.values : e)),
      (Z = (e) => {
        let t = (0, N.useSyncExternalStore)(be, xe, Se);
        return we(e, t);
      }),
      (Te = ({
        derivativeSlope: e,
        errorText: t,
        h: n,
        secantSlope: r,
        undefinedText: i,
        xValue: a,
      }) => {
        let o = j(a),
          s = j(n);
        return `\\frac{f(${o} + ${s}) - f(${o})}{${s}} = ${r == null ? i : j(r)}\\quad ${t} = ${r == null || e == null ? i : j(Math.abs(r - e))}`;
      }),
      (Ee = ({
        basePoint: e,
        canvasSize: t,
        h: n,
        movingPoint: r,
        viewport: i,
      }) => {
        if (!r || n < ye) return [];
        let a = (i.xDomain[1] - i.xDomain[0]) / Math.max(t.width, 1),
          o = (i.yDomain[1] - i.yDomain[0]) / Math.max(t.height, 1),
          s = (H * a) / 2,
          c = (H * o) / 2,
          l = e.y - V * o,
          u = r.x + V * a,
          d = { x: e.x, y: l },
          f = { x: r.x, y: l },
          p = { x: u, y: e.y },
          m = { x: u, y: r.y },
          h = { stroke: R, strokeWidth: B };
        return [
          {
            id: `run-dimension`,
            from: d,
            to: f,
            label: `h`,
            labelPlacement: `below`,
            labelOffsetPx: U,
            ...h,
          },
          {
            id: `run-start-cap`,
            from: { x: d.x, y: d.y - c },
            to: { x: d.x, y: d.y + c },
            ...h,
          },
          {
            id: `run-end-cap`,
            from: { x: f.x, y: f.y - c },
            to: { x: f.x, y: f.y + c },
            ...h,
          },
          {
            id: `rise-dimension`,
            from: p,
            to: m,
            label: `f(a + h) - f(a)`,
            labelPlacement: `right`,
            labelOffsetPx: U,
            ...h,
          },
          {
            id: `rise-start-cap`,
            from: { x: p.x - s, y: p.y },
            to: { x: p.x + s, y: p.y },
            ...h,
          },
          {
            id: `rise-end-cap`,
            from: { x: m.x - s, y: m.y },
            to: { x: m.x + s, y: m.y },
            ...h,
          },
        ];
      }),
      (De = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = Z(e),
          i = w(n),
          a = A(i),
          o = re(
            t.formatMessage({
              id: `learningBlock.derivativeAsSecant.undefinedValue`,
              defaultMessage: `Undefined`,
            }),
          ),
          s = re(
            t.formatMessage({
              id: `learningBlock.derivativeAsSecant.errorLabel`,
              defaultMessage: `error`,
            }),
          );
        return (0, P.jsx)(d, {
          children: (0, P.jsx)(l, {
            content: Te({
              derivativeSlope: a.derivativeSlope,
              errorText: s,
              h: i.h,
              secantSlope: a.secantSlope,
              undefinedText: o,
              xValue: i.xValue,
            }),
            format: `katex`,
          }),
        });
      }),
      (Oe = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = w(e),
          c = (0, N.useRef)(!1),
          l = (0, N.useRef)(n),
          { inputSelectorProps: d, safeValue: f } = ee({
            allowed: ve,
            control: W,
            onChange: (e) => {
              let t = w({ ...s, h: e });
              (Ce(t), i(t, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE));
            },
            value: s.h,
            valuesVersion: n,
          });
        return (
          (0, N.useEffect)(() => {
            let e = n !== l.current;
            if (((l.current = n), e && !c.current)) {
              Y(s);
              return;
            }
            X(s);
          }, [s, n]),
          (0, P.jsx)(u, {
            screenReaderContent: (0, P.jsx)(t, {
              id: `learningBlock.derivativeAsSecant.controlsDescription`,
              defaultMessage: `Move the positive h slider toward zero. Point Q approaches point P from the right, and the solid secant line approaches the dashed tangent line.`,
            }),
            children: (0, P.jsx)(p, {
              inputs: [
                {
                  variable: `h`,
                  variableFormat: `katex`,
                  ...d,
                  onActiveChange: (e) => {
                    c.current = e;
                  },
                  ariaLabel: a.formatMessage({
                    id: `learningBlock.derivativeAsSecant.hControlLabel`,
                    defaultMessage: `Positive horizontal change h from P to Q`,
                  }),
                  ariaValueText: a.formatMessage(
                    {
                      id: `learningBlock.derivativeAsSecant.hControlValue`,
                      defaultMessage: `h equals {value}`,
                    },
                    { value: j(f) },
                  ),
                },
              ],
            }),
          })
        );
      }),
      (Q = ({ body: e, title: t }) =>
        (0, P.jsx)(`div`, {
          className: `flex h-56 w-full min-w-0 items-center justify-center px-6 py-8 text-center`,
          children: (0, P.jsxs)(`div`, {
            className: `w-full max-w-80 min-w-0`,
            children: [
              (0, P.jsx)(`div`, {
                className: `text-token-text-primary text-lg break-words`,
                children: t,
              }),
              (0, P.jsx)(`div`, {
                className: `text-token-text-secondary mt-1 text-xs break-words`,
                children: e,
              }),
            ],
          }),
        })),
      (ke = ({ values: e, presentationMode: t, logEdit: n }) => {
        "use forget";
        let i = r(),
          a = Z(e),
          s = w(a),
          c = (0, N.useMemo)(() => A(s), [s.functionExpression, s.h, s.xValue]),
          l = (0, N.useMemo)(
            () =>
              c.rpn
                ? g(c.rpn, {}, c.viewport, t, {
                    discontinuityMode: `interactive`,
                  })
                : null,
            [c.rpn, c.viewport, t],
          );
        if (c.status === `invalid-function`)
          return (0, P.jsx)(Q, {
            title: i.formatMessage({
              id: `learningBlock.derivativeAsSecant.derivativeUnavailableTitle`,
              defaultMessage: `Derivative unavailable`,
            }),
            body: i.formatMessage({
              id: `learningBlock.derivativeAsSecant.invalidFunctionBody`,
              defaultMessage: `Use a real-valued function of x.`,
            }),
          });
        if (c.status === `undefined-at-point`)
          return (0, P.jsx)(Q, {
            title: i.formatMessage({
              id: `learningBlock.derivativeAsSecant.derivativeUnavailableTitle`,
              defaultMessage: `Derivative unavailable`,
            }),
            body: i.formatMessage({
              id: `learningBlock.derivativeAsSecant.undefinedAtPointBody`,
              defaultMessage: `The function is not defined at the selected x-value, so there is no point P to differentiate.`,
            }),
          });
        if (!c.rpn || !c.basePoint || !l) return null;
        let u = [
            { ...c.basePoint, label: `a` },
            ...(c.movingPoint ? [{ ...c.movingPoint, label: `a + h` }] : []),
          ],
          d = [
            {
              id: `function`,
              rpn: c.rpn,
              stroke: F,
              strokeWidth: z,
              opacity: 1,
            },
            ...(c.secantRpn
              ? [
                  {
                    id: `secant`,
                    rpn: c.secantRpn,
                    stroke: I,
                    strokeWidth: z,
                    opacity: 1,
                  },
                ]
              : []),
            ...(c.tangentRpn
              ? [
                  {
                    id: `tangent`,
                    rpn: c.tangentRpn,
                    stroke: L,
                    strokeWidth: z,
                    strokeDasharray: `7 5`,
                    opacity: 1,
                  },
                ]
              : []),
          ],
          f = Ee({
            basePoint: c.basePoint,
            canvasSize: le(t),
            h: s.h,
            movingPoint: c.movingPoint,
            viewport: l,
          });
        if (t === `thumbnail`) {
          let e = d
            .map((e) => {
              let n = g(
                e.rpn,
                {},
                { xDomain: l.xDomain, yDomain: l.yDomain },
                t,
              );
              return n
                ? {
                    id: e.id,
                    paths: n.paths,
                    stroke: e.stroke,
                    strokeWidth: e.strokeWidth,
                    strokeDasharray: e.strokeDasharray,
                    opacity: e.opacity,
                    rpn: e.rpn,
                  }
                : null;
            })
            .filter((e) => e != null);
          return (0, P.jsx)(`div`, {
            className: `h-full w-full p-6`,
            children: (0, P.jsx)(se, {
              ...ue(t),
              viewport: l,
              series: e,
              points: u,
              showPointLabels: !1,
              showHoverTooltip: !1,
            }),
          });
        }
        return (0, P.jsx)(`div`, {
          className: `h-full w-full p-6`,
          children: (0, P.jsx)(
            ae,
            {
              viewport: { xDomain: l.xDomain, yDomain: l.yDomain },
              series: d,
              points: u,
              geometrySegments: f,
              showPointLabels: !0,
              showHoverTooltip: !1,
              ariaLabel: i.formatMessage(
                {
                  id: `learningBlock.derivativeAsSecant.graphDescription`,
                  defaultMessage: `Graph of f of x equals {expression}. Point P is fixed at x equals {xValue}. Point Q is h equals {hValueCount, plural, one {{hValue} unit} other {{hValue} units}} to the right. The solid secant approaches the dashed tangent as positive h approaches zero.`,
                },
                {
                  hValueCount: Number(s.h.toFixed(3)),
                  expression: c.expression,
                  hValue: j(s.h),
                  xValue: j(s.xValue),
                },
              ),
              onViewportPan: () =>
                n?.(o.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_PAN),
              onViewportReset: () =>
                n?.(o.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_RESET),
            },
            `${c.expression}:${s.xValue}`,
          ),
        });
      }));
  }))();
}
$();
export {
  De as DerivativeAsSecantCaption,
  Oe as DerivativeAsSecantControls,
  ke as DerivativeAsSecantVisualization,
};
//# sourceMappingURL=visualization-a7b5fd9f6919.js.map
