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
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as g,
  i as _,
  n as v,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as y, t as b } from "./type-50c9fc73ec1d.js";
var x,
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
  ee,
  te,
  ne,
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
  re,
  ie,
  ae,
  oe,
  se,
  Z,
  Q,
  $,
  ce;
function le() {
  return (le = e(() => {
    (s(),
      (x = i()),
      n(),
      v(),
      c(),
      f(),
      m(),
      b(),
      (S = a()),
      (C = y.parameters.a),
      (w = y.parameters.b),
      (T = y.parameters.c),
      (E = (e) => ({ baseMin: e.min, baseMax: e.max, step: 1 })),
      (D = E(C)),
      (O = E(w)),
      (k = E(T)),
      (A = 360),
      (j = 224),
      (M = A / 2),
      (ee = 128),
      (te = Math.min(248 / (w.max + T.max), 128 / C.max)),
      (ne = 48),
      (N = 28),
      (P = 48),
      (F = 4),
      (I = 16),
      (L = 4),
      (R = 8),
      (z = 8),
      (B = 160),
      (V = `color-mix(in srgb, var(--learning-block-color-primary) 34%, var(--bg-primary))`),
      (H = `color-mix(in srgb, var(--learning-block-color-companion) 34%, var(--bg-primary))`),
      (U = `var(--text-primary)`),
      (W = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (G = (e, t) => Math.round(_(e, t))),
      (K = (e) => ({ a: G(e.a, C), b: G(e.b, w), c: G(e.c, T) })),
      (q = (e) => e.toFixed(0)),
      (J = (e) => {
        let { a: t, b: n, c: r } = K(e);
        return `${q(t)}(${q(n)}+${q(r)})=${q(t * n)}+${q(t * r)}=${q(t * (n + r))}`;
      }),
      (Y = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 0, useGrouping: !1 })),
      (X = (e) => `\u2066${e}\u2069`),
      (re = (e, t) => {
        let { a: n, b: r, c: i } = K(t),
          a = (t, n) => X(t + ` = ` + Y(e, n));
        return e.formatMessage(
          {
            id: `learningBlock.distributiveProperty.visibleExplanation`,
            defaultMessage: `{aDimension} is the shared height; {bDimension} and {cDimension} split the width. The colored areas {leftArea} and {rightArea} add to {totalArea}.`,
          },
          {
            aDimension: a(`a`, n),
            bDimension: a(`b`, r),
            cDimension: a(`c`, i),
            leftArea: Y(e, n * r),
            rightArea: Y(e, n * i),
            totalArea: Y(e, n * (r + i)),
          },
        );
      }),
      (ie = (e, { a: t, b: n, c: r }) => {
        let i = (t, n) =>
            e.formatMessage(
              {
                id: `learningBlock.distributiveProperty.dimensionLabel`,
                defaultMessage: `{variable} = {value}`,
              },
              { value: Y(e, n), variable: t },
            ),
          a = (t, n, r) =>
            e.formatMessage(
              {
                id: `learningBlock.distributiveProperty.regionProductLabel`,
                defaultMessage: `{height} × {width} = {area}`,
              },
              { area: Y(e, r), height: Y(e, t), width: Y(e, n) },
            );
        return {
          a: i(`a`, t),
          b: i(`b`, n),
          c: i(`c`, r),
          leftArea: a(t, n, t * n),
          rightArea: a(t, r, t * r),
          totalWidth: e.formatMessage(
            {
              id: `learningBlock.distributiveProperty.totalWidthLabel`,
              defaultMessage: `{b} + {c} = {value}`,
            },
            { b: `b`, c: `c`, value: Y(e, n + r) },
          ),
        };
      }),
      (ae = ({ a: e, b: t, c: n }) => {
        let r = t + n,
          i = te,
          a = r * i,
          o = e * i;
        return {
          height: o,
          leftWidth: t * i,
          rightWidth: n * i,
          scale: i,
          width: a,
          x: M - a / 2,
          y: ee - o / 2,
        };
      }),
      (oe = ({ values: e, valuesVersion: n, setValues: r }) => {
        "use forget";
        let i = K(e),
          { inputSelectorProps: a } = g({
            allowed: C,
            control: D,
            onChange: (e) => {
              r({ ...i, a: e }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
            },
            options: { maxFractionDigits: 0 },
            value: i.a,
            valuesVersion: n,
          }),
          { inputSelectorProps: s } = g({
            allowed: w,
            control: O,
            onChange: (e) => {
              r({ ...i, b: e }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
            },
            options: { maxFractionDigits: 0 },
            value: i.b,
            valuesVersion: n,
          }),
          { inputSelectorProps: c } = g({
            allowed: T,
            control: k,
            onChange: (e) => {
              r({ ...i, c: e }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
            },
            options: { maxFractionDigits: 0 },
            value: i.c,
            valuesVersion: n,
          });
        return (0, S.jsx)(u, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.distributiveProperty.controlsDescription`,
            defaultMessage: `Use the {a}, {b}, and {c} sliders to resize an area model. The rectangle has height {a} and total width {bPlusC}. Its two parts have areas {ab} and {ac}.`,
            values: {
              a: X(`a`),
              ab: X(`ab`),
              ac: X(`ac`),
              b: X(`b`),
              bPlusC: X(`b + c`),
              c: X(`c`),
            },
          }),
          children: (0, S.jsx)(p, {
            inputs: [
              { variable: `a`, ...a },
              { variable: `b`, ...s },
              { variable: `c`, ...c },
            ],
          }),
        });
      }),
      (se = ({ values: e }) => {
        "use forget";
        let t = r();
        return (0, S.jsxs)(d, {
          children: [
            (0, S.jsx)(l, { content: J(e), format: `katex` }),
            (0, S.jsx)(l, { content: re(t, e) }),
          ],
        });
      }),
      (Z = ({ children: e, maxWidth: t, style: n, ...r }) => {
        let i = (0, x.useRef)(null),
          [a, o] = (0, x.useState)();
        return (
          (0, x.useLayoutEffect)(() => {
            let e = i.current;
            if (!e) return;
            let n = e.getComputedTextLength() > t ? Math.max(t, 1) : void 0;
            o((e) => (e === n ? e : n));
          }, [e, t]),
          (0, S.jsx)(`text`, {
            ref: i,
            direction: `auto`,
            lengthAdjust: a ? `spacingAndGlyphs` : void 0,
            textLength: a,
            style: { unicodeBidi: `plaintext`, ...n },
            ...r,
            children: e,
          })
        );
      }),
      (Q = ({
        end: e,
        extensionEnd: t,
        horizontal: n,
        label: r,
        labelMaxWidth: i,
        labelValue: a,
        omitStartExtension: o = !1,
        start: s,
        value: c,
      }) =>
        n
          ? (0, S.jsxs)(`g`, {
              children: [
                (0, S.jsx)(h, {
                  from: { x: s, y: c },
                  to: { x: e, y: c },
                  variant: `cappedNeutral`,
                  capLength: 8,
                  color: U,
                }),
                t != null &&
                  (0, S.jsxs)(S.Fragment, {
                    children: [
                      !o &&
                        (0, S.jsx)(h, {
                          from: { x: s, y: c + F },
                          to: { x: s, y: t },
                          variant: `solidNeutral`,
                          color: U,
                        }),
                      (0, S.jsx)(h, {
                        from: { x: e, y: c + F },
                        to: { x: e, y: t },
                        variant: `solidNeutral`,
                        color: U,
                      }),
                    ],
                  }),
                r &&
                  (0, S.jsx)(Z, {
                    x: (s + e) / 2,
                    y: a ?? c - R,
                    maxWidth: i ?? Math.max(e - s - z, 1),
                    textAnchor: `middle`,
                    fill: `var(--text-primary)`,
                    className: `text-xs font-semibold`,
                    children: r,
                  }),
              ],
            })
          : (0, S.jsxs)(`g`, {
              children: [
                (0, S.jsx)(h, {
                  from: { x: c, y: s },
                  to: { x: c, y: e },
                  variant: `cappedNeutral`,
                  capLength: 8,
                  color: U,
                }),
                t != null &&
                  (0, S.jsxs)(S.Fragment, {
                    children: [
                      (0, S.jsx)(h, {
                        from: { x: c + F, y: s },
                        to: { x: t, y: s },
                        variant: `solidNeutral`,
                        color: U,
                      }),
                      (0, S.jsx)(h, {
                        from: { x: c + F, y: e },
                        to: { x: t, y: e },
                        variant: `solidNeutral`,
                        color: U,
                      }),
                    ],
                  }),
                (0, S.jsx)(Z, {
                  x: c - R,
                  y: (s + e) / 2,
                  maxWidth: i ?? Math.max(c - z, 1),
                  textAnchor: `end`,
                  dominantBaseline: `middle`,
                  fill: `var(--text-primary)`,
                  className: `text-xs font-semibold`,
                  children: r,
                }),
              ],
            })),
      ($ = ({ height: e, label: t, width: n, x: r, y: i }) =>
        n < ne || e < N
          ? null
          : (0, S.jsx)(Z, {
              x: r,
              y: i,
              maxWidth: Math.max(n - 16, 1),
              textAnchor: `middle`,
              dominantBaseline: `middle`,
              fill: `var(--text-primary)`,
              className: `text-xs font-semibold`,
              children: t,
            })),
      (ce = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = K(e),
          a = t === `thumbnail`,
          o = ae(i),
          s = i.a * i.b,
          c = i.a * i.c,
          l = s + c,
          u = ie(n, i),
          d = o.x + o.leftWidth,
          f = o.y - I,
          p = f - I,
          m = o.y - L,
          g = o.x - I,
          _ = o.x - L,
          v = o.leftWidth >= P,
          y = o.rightWidth >= P,
          b = !v || !y,
          x = n.formatMessage(
            {
              id: `learningBlock.distributiveProperty.visualizationDescription`,
              defaultMessage: `Distributive property area model. One rectangle has height {aVariable} equal to {aValue} and total width {bPlusC} equal to {totalWidth}. The left area is {ab}, equal to {leftArea}. The right area is {ac}, equal to {rightArea}. Together they have area {totalArea}.`,
            },
            {
              aValue: X(Y(n, i.a)),
              aVariable: X(`a`),
              ab: X(`ab`),
              ac: X(`ac`),
              bPlusC: X(`b + c`),
              leftArea: X(Y(n, s)),
              rightArea: X(Y(n, c)),
              totalArea: X(Y(n, l)),
              totalWidth: X(Y(n, i.b + i.c)),
            },
          );
        return a
          ? (0, S.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-6`,
              children: (0, S.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${A} ${j}`,
                role: `img`,
                "aria-label": x,
                className: `h-full w-full`,
                children: [
                  (0, S.jsx)(`rect`, {
                    x: o.x,
                    y: o.y,
                    width: o.leftWidth,
                    height: o.height,
                    fill: V,
                  }),
                  (0, S.jsx)(`rect`, {
                    x: d,
                    y: o.y,
                    width: o.rightWidth,
                    height: o.height,
                    fill: H,
                  }),
                  (0, S.jsx)(h, {
                    from: { x: d, y: o.y },
                    to: { x: d, y: o.y + o.height },
                    variant: `solidNeutral`,
                    color: W,
                    strokeWidth: 1.5,
                  }),
                  (0, S.jsx)(Z, {
                    x: o.x + o.leftWidth / 2,
                    y: o.y + o.height / 2,
                    maxWidth: Math.max(o.leftWidth - z, 1),
                    textAnchor: `middle`,
                    dominantBaseline: `middle`,
                    fill: `var(--text-primary)`,
                    className: `text-xs font-semibold`,
                    children: `ab`,
                  }),
                  (0, S.jsx)(Z, {
                    x: d + o.rightWidth / 2,
                    y: o.y + o.height / 2,
                    maxWidth: Math.max(o.rightWidth - z, 1),
                    textAnchor: `middle`,
                    dominantBaseline: `middle`,
                    fill: `var(--text-primary)`,
                    className: `text-xs font-semibold`,
                    children: `ac`,
                  }),
                ],
              }),
            })
          : (0, S.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-6`,
              children: (0, S.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${A} ${j}`,
                role: `img`,
                "aria-label": x,
                className: `h-full w-full max-w-[460px]`,
                children: [
                  b &&
                    (0, S.jsx)(Z, {
                      x: M,
                      y: p,
                      maxWidth: B,
                      textAnchor: `middle`,
                      fill: `var(--text-primary)`,
                      className: `text-xs font-semibold`,
                      children: u.totalWidth,
                    }),
                  (0, S.jsx)(Q, {
                    start: o.x,
                    end: d,
                    extensionEnd: m,
                    horizontal: !0,
                    label: !b && v ? u.b : void 0,
                    labelValue: p,
                    value: f,
                  }),
                  (0, S.jsx)(Q, {
                    start: d,
                    end: o.x + o.width,
                    extensionEnd: m,
                    horizontal: !0,
                    label: !b && y ? u.c : void 0,
                    labelValue: p,
                    omitStartExtension: !0,
                    value: f,
                  }),
                  (0, S.jsx)(Q, {
                    start: o.y,
                    end: o.y + o.height,
                    extensionEnd: _,
                    horizontal: !1,
                    label: u.a,
                    value: g,
                  }),
                  (0, S.jsx)(`rect`, {
                    x: o.x,
                    y: o.y,
                    width: o.leftWidth,
                    height: o.height,
                    fill: V,
                  }),
                  (0, S.jsx)(`rect`, {
                    x: d,
                    y: o.y,
                    width: o.rightWidth,
                    height: o.height,
                    fill: H,
                  }),
                  (0, S.jsx)(h, {
                    from: { x: d, y: o.y },
                    to: { x: d, y: o.y + o.height },
                    variant: `solidNeutral`,
                    color: W,
                    strokeWidth: 1.5,
                  }),
                  (0, S.jsx)($, {
                    height: o.height,
                    label: u.leftArea,
                    width: o.leftWidth,
                    x: o.x + o.leftWidth / 2,
                    y: o.y + o.height / 2,
                  }),
                  (0, S.jsx)($, {
                    height: o.height,
                    label: u.rightArea,
                    width: o.rightWidth,
                    x: d + o.rightWidth / 2,
                    y: o.y + o.height / 2,
                  }),
                ],
              }),
            });
      }));
  }))();
}
le();
export {
  se as DistributivePropertyCaption,
  oe as DistributivePropertyControls,
  ce as DistributivePropertyVisualization,
};
//# sourceMappingURL=visualization-d7b3bf10da4a.js.map
