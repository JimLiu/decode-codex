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
  i as _,
  n as ee,
  p as v,
  r as y,
  s as b,
  t as x,
  u as S,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { a as C, n as w } from "./adaptive-slider-field-38d0711e14bf.js";
import { n as T, t as E } from "./escape-latex-text-77b4ee5f398b.js";
import { n as D, t as O } from "./type-4677b661e846.js";
var k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  te,
  R,
  z,
  B,
  V,
  ne,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  re,
  X,
  Z,
  ie,
  ae,
  Q,
  oe,
  $,
  se,
  ce,
  le,
  ue,
  de,
  fe,
  pe,
  me,
  he,
  ge;
function _e() {
  return (_e = e(() => {
    (s(),
      (k = i()),
      n(),
      w(),
      h(),
      c(),
      S(),
      T(),
      f(),
      O(),
      (A = a()),
      (j = { min: 0, max: 360, step: 1 }),
      (M = D.parameters.angleDeg),
      (N = { baseMin: j.min, baseMax: j.max, step: j.step }),
      (P = 240),
      (F = 120),
      (I = 70),
      (L = 24),
      (te = 8),
      (R = 10),
      (z = 4),
      (B = 4),
      (V = 10),
      (ne = { height: 32, width: 72 }),
      (H = [
        0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315,
        330,
      ]),
      (U = typeof document > `u` ? k.useEffect : k.useLayoutEffect),
      (W = (e) => {
        let t = Array.isArray(e.borderBoxSize)
          ? e.borderBoxSize[0]
          : e.borderBoxSize;
        return t
          ? { height: t.blockSize, width: t.inlineSize }
          : { height: e.contentRect.height, width: e.contentRect.width };
      }),
      (G = {
        0: { cosLatex: `1`, cosText: `1`, sinLatex: `0`, sinText: `0` },
        360: { cosLatex: `1`, cosText: `1`, sinLatex: `0`, sinText: `0` },
        30: {
          cosLatex: `\\frac{\\sqrt{3}}{2}`,
          cosText: `sqrt(3)/2`,
          sinLatex: `\\frac{1}{2}`,
          sinText: `1/2`,
        },
        45: {
          cosLatex: `\\frac{\\sqrt{2}}{2}`,
          cosText: `sqrt(2)/2`,
          sinLatex: `\\frac{\\sqrt{2}}{2}`,
          sinText: `sqrt(2)/2`,
        },
        60: {
          cosLatex: `\\frac{1}{2}`,
          cosText: `1/2`,
          sinLatex: `\\frac{\\sqrt{3}}{2}`,
          sinText: `sqrt(3)/2`,
        },
        90: { cosLatex: `0`, cosText: `0`, sinLatex: `1`, sinText: `1` },
        120: {
          cosLatex: `-\\frac{1}{2}`,
          cosText: `-1/2`,
          sinLatex: `\\frac{\\sqrt{3}}{2}`,
          sinText: `sqrt(3)/2`,
        },
        135: {
          cosLatex: `-\\frac{\\sqrt{2}}{2}`,
          cosText: `-sqrt(2)/2`,
          sinLatex: `\\frac{\\sqrt{2}}{2}`,
          sinText: `sqrt(2)/2`,
        },
        150: {
          cosLatex: `-\\frac{\\sqrt{3}}{2}`,
          cosText: `-sqrt(3)/2`,
          sinLatex: `\\frac{1}{2}`,
          sinText: `1/2`,
        },
        180: { cosLatex: `-1`, cosText: `-1`, sinLatex: `0`, sinText: `0` },
        210: {
          cosLatex: `-\\frac{\\sqrt{3}}{2}`,
          cosText: `-sqrt(3)/2`,
          sinLatex: `-\\frac{1}{2}`,
          sinText: `-1/2`,
        },
        225: {
          cosLatex: `-\\frac{\\sqrt{2}}{2}`,
          cosText: `-sqrt(2)/2`,
          sinLatex: `-\\frac{\\sqrt{2}}{2}`,
          sinText: `-sqrt(2)/2`,
        },
        240: {
          cosLatex: `-\\frac{1}{2}`,
          cosText: `-1/2`,
          sinLatex: `-\\frac{\\sqrt{3}}{2}`,
          sinText: `-sqrt(3)/2`,
        },
        270: { cosLatex: `0`, cosText: `0`, sinLatex: `-1`, sinText: `-1` },
        300: {
          cosLatex: `\\frac{1}{2}`,
          cosText: `1/2`,
          sinLatex: `-\\frac{\\sqrt{3}}{2}`,
          sinText: `-sqrt(3)/2`,
        },
        315: {
          cosLatex: `\\frac{\\sqrt{2}}{2}`,
          cosText: `sqrt(2)/2`,
          sinLatex: `-\\frac{\\sqrt{2}}{2}`,
          sinText: `-sqrt(2)/2`,
        },
        330: {
          cosLatex: `\\frac{\\sqrt{3}}{2}`,
          cosText: `sqrt(3)/2`,
          sinLatex: `-\\frac{1}{2}`,
          sinText: `-1/2`,
        },
      }),
      (K = (e, t, n) => Math.min(Math.max(e, t), n)),
      (q = (e) => {
        if (!Number.isFinite(e)) return M.defaultValue;
        let t = e % 360,
          n = t < 0 ? t + 360 : t;
        return Math.round(n) % 360;
      }),
      (J = (e) => {
        if (!Number.isFinite(e)) return M.defaultValue;
        let t = Math.round(e);
        return t === 360 ? 360 : q(t);
      }),
      (Y = (e) => (e * Math.PI) / 180),
      (re = (e) => (e * 180) / Math.PI),
      (X = (e, t) => {
        let n = Math.abs(e - t) % 360;
        return Math.min(n, 360 - n);
      }),
      (Z = (e) => H.reduce((t, n) => (X(e, n) < X(e, t) ? n : t))),
      (ie = (e) => Z(q(e))),
      (ae = (e) => {
        let t = Math.round(e);
        if (t === 0) return { denominator: 1, numerator: 0 };
        let n = Q(t, 180);
        return { denominator: 180 / n, numerator: t / n };
      }),
      (Q = (e, t) => {
        let n = Math.abs(e),
          r = Math.abs(t);
        for (; r !== 0; ) {
          let e = n % r;
          ((n = r), (r = e));
        }
        return n || 1;
      }),
      (oe = (e) => {
        let { numerator: t, denominator: n } = ae(e);
        return t === 0
          ? `0`
          : n === 1
            ? t === 1
              ? `π`
              : `${t}π`
            : `${t === 1 ? `π` : `${t}π`}/${n}`;
      }),
      ($ = (e, t) =>
        m(e, Math.abs(t) < 5e-4 ? 0 : t, {
          maximumFractionDigits: 3,
          useGrouping: !1,
        })),
      (se = (e, t) => {
        let n = Math.hypot(e, t);
        return n <= 2 ** -52 ? { x: 1, y: 0 } : { x: e / n, y: t / n };
      }),
      (ce = (e, t, n, r) =>
        G[t] ?? {
          cosLatex: E($(e, n)),
          cosText: $(e, n),
          sinLatex: E($(e, r)),
          sinText: $(e, r),
        }),
      (le = (e, t) => {
        let n = J(t.angleDeg),
          r = Y(q(n)),
          i = ce(e, n, Math.cos(r), Math.sin(r)),
          a = E(m(e, n, { maximumFractionDigits: 0, useGrouping: !1 }));
        return `P(${a}^\\circ)=(\\cos ${a}^\\circ,\\sin ${a}^\\circ)=(${i.cosLatex},${i.sinLatex})`;
      }),
      (ue = ({ values: e }) => {
        let t = r();
        return (0, A.jsx)(d, {
          children: (0, A.jsx)(l, { content: le(t, e), format: `katex` }),
        });
      }),
      (de = (e, t, n, r, i) => {
        let a = Math.max(1, n.width),
          o = Math.max(1, n.height),
          s = se(e - i.x, t - i.y),
          c = se(-s.y, s.x),
          l = [0, V, -10, 20, -20],
          u = Math.hypot(e - i.x, t - i.y),
          d = Math.abs(s.x) * (a / 2) + Math.abs(s.y) * (o / 2),
          f = u + R + B,
          p = f + d,
          m = a * 0.7,
          h = o * 0.7,
          g = -m - z,
          _ = r.width - a + m + z,
          ee = -h - z,
          v = r.height - o + h + z,
          y = (r.width - a) / 2,
          b = (r.height - o) / 2,
          x = null,
          S = 1 / 0;
        for (let e = 0; e < l.length; e += 1) {
          let t = l[e],
            n = i.x + s.x * p + c.x * t,
            r = i.y + s.y * p + c.y * t,
            u = n - a / 2,
            m = r - o / 2,
            h = g <= _ ? K(u, g, _) : y,
            C = ee <= v ? K(m, ee, v) : b,
            w = h + a / 2,
            T = C + o / 2,
            E = w - i.x,
            D = T - i.y,
            O = E * s.x + D * s.y - d,
            k = Math.max(0, f - O),
            A = Math.hypot(w - n, T - r),
            j = k * 4e3 + A + Math.abs(t) * 0.08;
          j < S &&
            ((S = j),
            (x = { centerX: w, centerY: T, height: o, width: a, x: h, y: C }));
        }
        return (
          (x ||= {
            centerX: y + a / 2,
            centerY: b + o / 2,
            height: o,
            width: a,
            x: y,
            y: b,
          }),
          {
            centerX: x.centerX,
            centerY: x.centerY,
            height: x.height,
            width: x.width,
            x: x.x,
            y: x.y,
          }
        );
      }),
      (fe = ({ angleDeg: e, anchorX: t, anchorY: n, x: r, y: i }) => {
        let a =
            e >= 45 && e <= 135
              ? `bottom`
              : e >= 225 && e <= 315
                ? `top`
                : e > 135 && e < 225
                  ? `right`
                  : `left`,
          o = a === `top` || a === `bottom` ? t - r : n - i;
        return { side: a, offset: o, tipOffset: o };
      }),
      (pe = ({
        anchorX: e,
        anchorY: t,
        height: n,
        pointerSide: r,
        width: i,
      }) => {
        let a = v(r);
        return r === `top` || r === `bottom`
          ? { x: e - i / 2, y: r === `top` ? t + a : t - n - a }
          : { x: r === `left` ? e + a : e - i - a, y: t - n / 2 };
      }),
      (me = (e) => {
        if (e <= 0) return ``;
        if (e >= 360)
          return [
            `M`,
            144,
            F,
            `A`,
            L,
            L,
            0,
            1,
            0,
            96,
            F,
            `A`,
            L,
            L,
            0,
            1,
            0,
            144,
            F,
          ].join(` `);
        let t = Y(e),
          n = F + L * Math.cos(t),
          r = F - L * Math.sin(t);
        return `M 144 ${F} A ${L} ${L} 0 ${+(e > 180)} 0 ${n} ${r}`;
      }),
      (he = ({ values: e, valuesVersion: n, setValues: i }) => {
        let a = r(),
          s = J(e.angleDeg),
          { inputSelectorProps: c } = C({
            allowed: M,
            control: N,
            onChange: (t) => {
              i(
                { ...e, angleDeg: J(t) },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: s,
            valuesVersion: n,
          });
        return (0, A.jsx)(u, {
          screenReaderContent: (0, A.jsx)(A.Fragment, {
            children: (0, A.jsx)(t, {
              id: `learningBlock.unitCircle.useTheSliderOrDragThePoint`,
              defaultMessage: `Use the slider or drag the point on the unit circle to change the angle.`,
            }),
          }),
          children: (0, A.jsx)(g, {
            inputs: [{ variable: `\\theta`, ...c, ...p(a) }],
          }),
        });
      }),
      (ge = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = (0, k.useRef)(null),
          a = (0, k.useRef)(null),
          s = (0, k.useRef)(null),
          c = (0, k.useRef)(null),
          [l, u] = (0, k.useState)({ height: P, width: P }),
          [d, f] = (0, k.useState)(ne),
          p = l.width < 120 || l.height < 120,
          h = J(e.angleDeg),
          g = q(h),
          S = Y(g),
          C = Math.cos(S),
          w = Math.sin(S),
          T = F + I * C,
          E = F - I * w,
          D = me(h),
          O = oe(h),
          j = ce(n, h, C, w),
          M = `\\bigl(${j.cosLatex},\\,${j.sinLatex}\\bigr)`,
          N = (0, k.useMemo)(
            () => ({ x: (F / P) * l.width, y: (F / P) * l.height }),
            [l.height, l.width],
          ),
          L = (0, k.useMemo)(
            () => ({ x: (T / P) * l.width, y: (E / P) * l.height }),
            [T, E, l.height, l.width],
          ),
          z = (0, k.useMemo)(
            () => de(L.x, L.y, d, l, N),
            [N, d, L.x, L.y, l.height, l.width],
          ),
          B = (0, k.useMemo)(
            () =>
              fe({ angleDeg: h, anchorX: L.x, anchorY: L.y, x: z.x, y: z.y }),
            [h, z.x, z.y, L.x, L.y],
          ),
          V = (0, k.useMemo)(() => {
            let { x: e, y: t } = pe({
              anchorX: L.x,
              anchorY: L.y,
              height: z.height,
              pointerSide: B.side,
              width: z.width,
            });
            return {
              ...z,
              centerX: e + z.width / 2,
              centerY: t + z.height / 2,
              x: e,
              y: t,
            };
          }, [z, B.side, L.x, L.y]),
          H = (0, k.useMemo)(
            () =>
              fe({ angleDeg: h, anchorX: L.x, anchorY: L.y, x: V.x, y: V.y }),
            [V.x, V.y, L.x, L.y, h],
          ),
          G = (0, k.useMemo)(
            () => ({
              x: V.x - (H.side === `left` ? v(`left`) : 0),
              y: V.y - (H.side === `top` ? 5 : 0),
            }),
            [V.x, V.y, H.side],
          );
        (U(() => {
          let e = i.current;
          if (!e) return;
          let t = ({ height: e, width: t }) => {
            t &&
              e &&
              u((n) =>
                Math.abs(t - n.width) < 0.5 && Math.abs(e - n.height) < 0.5
                  ? n
                  : { height: e, width: t },
              );
          };
          if (typeof ResizeObserver > `u`) {
            let n = e.getBoundingClientRect();
            t({ height: n.height, width: n.width });
            return;
          }
          let n = new ResizeObserver((e) => {
            let n = e[0];
            n && t(W(n));
          });
          return (n.observe(e, { box: `border-box` }), () => n.disconnect());
        }, []),
          U(() => {
            let e = a.current;
            if (!e) return;
            let t = ({ height: e, width: t }) => {
              t &&
                e &&
                f((n) =>
                  Math.abs(t - n.width) < 0.5 && Math.abs(e - n.height) < 0.5
                    ? n
                    : { width: t, height: e },
                );
            };
            if (typeof ResizeObserver > `u`) {
              let n = e.getBoundingClientRect();
              t({ height: n.height, width: n.width });
              return;
            }
            let n = new ResizeObserver((e) => {
              let n = e[0];
              n && t(W(n));
            });
            return (n.observe(e, { box: `border-box` }), () => n.disconnect());
          }, []));
        let K = n.formatMessage(
            {
              id: `math.block.unitCircle.standardAriaLabel`,
              defaultMessage: `Interactive unit circle. Angle theta is {angleRadians, plural, one {{anglePi} radian} other {{anglePi} radians}} ({angleDegCount, plural, one {{angleDeg} degree} other {{angleDeg} degrees}}), cosine is {cosValue}, and sine is {sinValue}.`,
            },
            {
              angleRadians: S,
              anglePi: O,
              angleDegCount: h,
              angleDeg: m(n, h, { maximumFractionDigits: 0, useGrouping: !1 }),
              cosValue: $(n, C),
              sinValue: $(n, w),
            },
          ),
          X = (e) => {
            let n = c.current;
            if (!n || !n.width || !n.height) return;
            let r = ((e.clientX - n.left) / n.width) * P,
              i = ((e.clientY - n.top) / n.height) * P,
              a = r - F,
              s = F - i;
            if (Math.hypot(a, s) < te) return;
            let l = re(Math.atan2(s, a));
            l < 0 && (l += 360);
            let u = ie(l);
            t(
              (e) => (q(e.angleDeg) === u ? e : { ...e, angleDeg: u }),
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
            );
          },
          Z = (e) => {
            let t = i.current;
            if (!t) return;
            let n = t.getBoundingClientRect();
            n.width &&
              n.height &&
              ((s.current = e.pointerId),
              (c.current = {
                height: n.height,
                left: n.left,
                top: n.top,
                width: n.width,
              }),
              t.setPointerCapture(e.pointerId),
              X(e),
              e.preventDefault());
          },
          ae = (e) => {
            s.current === e.pointerId && X(e);
          },
          Q = (e) => {
            s.current === e.pointerId &&
              ((s.current = null),
              (c.current = null),
              i.current?.hasPointerCapture(e.pointerId) &&
                i.current.releasePointerCapture(e.pointerId));
          };
        return (0, A.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center`,
          children: (0, A.jsxs)(`div`, {
            className: `relative aspect-square max-h-full w-full max-w-[240px]`,
            children: [
              (0, A.jsxs)(`svg`, {
                ref: i,
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${P} ${P}`,
                role: `img`,
                "aria-label": K,
                className: `h-full w-full`,
                onPointerMove: ae,
                onPointerUp: Q,
                onPointerCancel: Q,
                style: { touchAction: `none` },
                children: [
                  (0, A.jsx)(`circle`, {
                    cx: F,
                    cy: F,
                    r: I,
                    fill: `transparent`,
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: 2,
                  }),
                  (0, A.jsx)(`line`, {
                    x1: 50,
                    y1: F,
                    x2: 190,
                    y2: F,
                    stroke: `var(--text-primary)`,
                    strokeWidth: 1,
                    opacity: 0.35,
                  }),
                  (0, A.jsx)(`line`, {
                    x1: F,
                    y1: 50,
                    x2: F,
                    y2: 190,
                    stroke: `var(--text-primary)`,
                    strokeWidth: 1,
                    opacity: 0.35,
                  }),
                  (0, A.jsx)(`line`, {
                    x1: F,
                    y1: F,
                    x2: T,
                    y2: E,
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: 2,
                  }),
                  (0, A.jsx)(`line`, {
                    x1: F,
                    y1: F,
                    x2: T,
                    y2: F,
                    stroke: `var(--text-primary)`,
                    strokeWidth: 1.3,
                    strokeDasharray: `4 4`,
                    opacity: 0.75,
                  }),
                  (0, A.jsx)(`line`, {
                    x1: T,
                    y1: F,
                    x2: T,
                    y2: E,
                    stroke: `var(--text-primary)`,
                    strokeWidth: 1.3,
                    strokeDasharray: `4 4`,
                    opacity: 0.75,
                  }),
                  D
                    ? (0, A.jsx)(`path`, {
                        d: D,
                        fill: `none`,
                        stroke: `var(--text-primary)`,
                        strokeWidth: 1.1,
                        opacity: 0.7,
                      })
                    : null,
                  (0, A.jsx)(`circle`, {
                    cx: T,
                    cy: E,
                    r: R,
                    fill: `transparent`,
                    onPointerDown: Z,
                  }),
                  (0, A.jsx)(`circle`, {
                    cx: T,
                    cy: E,
                    r: 4,
                    fill: x,
                    stroke: ee,
                    strokeWidth: y,
                    style: { cursor: `grab` },
                    onPointerDown: Z,
                  }),
                ],
              }),
              (0, A.jsx)(`div`, {
                className: `pointer-events-none absolute inset-0`,
                children: (0, A.jsx)(b, {
                  bodyRef: a,
                  "data-thumbnail-label": !0,
                  className: `pointer-events-none absolute`,
                  style: {
                    left: `${G.x}px`,
                    top: `${G.y}px`,
                    visibility: p ? `hidden` : `visible`,
                  },
                  fill: _,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: 2,
                  contentClassName: `overflow-visible text-[var(--learning-block-tooltip-text)]`,
                  contentVariant: `jumbo_math`,
                  latex: M,
                  pointerSide: H.side,
                  pointerOffset: H.offset,
                  pointerTipOffset: H.tipOffset,
                }),
              }),
            ],
          }),
        });
      }));
  }))();
}
_e();
export {
  ue as UnitCircleCaption,
  he as UnitCircleControls,
  ge as UnitCircleVisualization,
};
//# sourceMappingURL=visualization-8df744f0f1b9.js.map
