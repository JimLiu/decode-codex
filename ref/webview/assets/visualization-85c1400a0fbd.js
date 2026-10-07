import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, i as o, n as s } from "./visualization-animations-af8398eaaec2.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { i as m, r as h, t as g } from "./format-number-input-b026fe0339b2.js";
import { r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as y,
  i as b,
  n as x,
  o as S,
  t as C,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as ee, t as w } from "./escape-latex-text-77b4ee5f398b.js";
import {
  i as te,
  n as ne,
  r as re,
  t as T,
} from "./unselected-circle-bf00608eea50.js";
import { n as E, t as ie } from "./type-545469cf1dee.js";
var D,
  O,
  k,
  A,
  j,
  M,
  ae,
  N,
  P,
  F,
  I,
  L,
  oe,
  R,
  z,
  se,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  ce,
  Y,
  X,
  le,
  Z,
  Q,
  ue,
  de,
  fe,
  $,
  pe,
  me,
  he;
function ge() {
  return (ge = e(() => {
    (l(),
      (D = r()),
      t(),
      x(),
      te(),
      ne(),
      _(),
      u(),
      ee(),
      m(),
      s(),
      ie(),
      (O = i()),
      (k = [`P`, `V`, `n`, `T`]),
      (A = { P: `atm`, V: `L`, n: `mol`, T: `K` }),
      (j = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let i = n(),
          a = Y(e),
          { solveFor: o } = a,
          s = y({
            allowed: H.P,
            control: U.P,
            onChange: (e) =>
              r({ ...a, P: e }, c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: a.P,
            valuesVersion: t,
          }),
          l = y({
            allowed: H.V,
            control: U.V,
            onChange: (e) =>
              r({ ...a, V: e }, c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: a.V,
            valuesVersion: t,
          }),
          u = y({
            allowed: H.n,
            control: U.n,
            onChange: (e) =>
              r({ ...a, n: e }, c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: a.n,
            valuesVersion: t,
          }),
          d = y({
            allowed: H.T,
            control: U.T,
            onChange: (e) =>
              r({ ...a, T: e }, c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: a.T,
            valuesVersion: t,
          }),
          p = { P: s, V: l, n: u, T: d },
          m = Z(o, {
            P: s.inputSelectorProps.value,
            V: l.inputSelectorProps.value,
            n: u.inputSelectorProps.value,
            T: d.inputSelectorProps.value,
          }),
          g = K(o, m[o]),
          _ = y({
            allowed: g.allowed,
            bounds: g.bounds,
            control: U[o],
            onChange: () => {},
            options: W,
            value: g.safeValue,
            valuesVersion: t,
          });
        return (0, O.jsx)(f, {
          children: (0, O.jsx)(v, {
            inputs: k.map((e) => ({
              before: (0, O.jsx)(`button`, {
                type: `button`,
                onClick: () => {
                  (0, D.startTransition)(() => {
                    r(
                      (t) => ({ ...t, solveFor: e }),
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
                "aria-pressed": o === e,
                className: `cursor-pointer transition-colors ${o === e ? `text-token-text-primary` : `text-token-text-tertiary hover:text-token-text-primary`}`,
                children:
                  o === e
                    ? (0, O.jsx)(re, { className: `icon-sm` })
                    : (0, O.jsx)(T, { className: `icon-sm` }),
              }),
              variable: e,
              unit: A[e],
              ...(o === e ? _.inputSelectorProps : p[e].inputSelectorProps),
              ...h(i),
              disabled: o === e,
            })),
          }),
        });
      }),
      (M = 0.082057),
      (ae = 6),
      (N = 1.25),
      (P = 360),
      (F = 272),
      (I = 160),
      (L = 220),
      (oe = 0.03),
      (R = { x: 100, y: 26, width: 160, height: 220 }),
      (z = ({ x: e, y: t, width: n, height: r }) => ({
        left: `${(e / P) * 100}%`,
        top: `${(t / F) * 100}%`,
        width: `${(n / P) * 100}%`,
        height: `${(r / F) * 100}%`,
      })),
      (se = z(R)),
      (B = (e) => `translateY(${(e * 100).toFixed(2)}%)`),
      (V = {
        P: { min: 0.2, max: 5, step: 0.05, defaultValue: 1 },
        V: { min: 1, max: 50, step: 0.5, defaultValue: 24 },
        n: { min: 0.1, max: 5, step: 0.05, defaultValue: 1 },
        T: { min: 200, max: 600, step: 1, defaultValue: 298 },
      }),
      (H = {
        P: E.parameters.P,
        V: E.parameters.V,
        n: E.parameters.n,
        T: E.parameters.T,
      }),
      (U = {
        P: { baseMin: V.P.min, baseMax: V.P.max, step: V.P.step },
        V: { baseMin: V.V.min, baseMax: V.V.max, step: V.V.step },
        n: { baseMin: V.n.min, baseMax: V.n.max, step: V.n.step },
        T: { baseMin: V.T.min, baseMax: V.T.max, step: V.T.step },
      }),
      (W = { maxFractionDigits: 8 }),
      (G = 0.25),
      (K = (e, t) => {
        let n = H[e],
          r = Number.isFinite(t) ? t : n.defaultValue,
          i = Math.abs(r) * G,
          a = {
            ...n,
            min: Math.min(n.min, Math.max(0, r - i)),
            max: Math.max(n.max, r + i),
          },
          o = b(r, a);
        return { allowed: a, bounds: C(o, U[e], a, W), safeValue: o };
      }),
      (q = {
        min: (U.n.baseMin * M * U.T.baseMin) / U.P.baseMax,
        max: (U.n.baseMax * M * U.T.baseMax) / U.P.baseMin,
      }),
      (J = (e, t, n) => (Number.isFinite(e) ? Math.min(Math.max(e, t), n) : t)),
      (ce = (e) => (k.includes(e) ? e : `P`)),
      (Y = (e) => ({
        P: J(e.P, H.P.min, H.P.max),
        V: J(e.V, H.V.min, H.V.max),
        n: J(e.n, H.n.min, H.n.max),
        T: J(e.T, H.T.min, H.T.max),
        solveFor: ce(e.solveFor),
      })),
      (X = (e, t) =>
        !Number.isFinite(e) || !Number.isFinite(t) || t === 0 ? NaN : e / t),
      (le = (e, t) => {
        let { P: n, V: r, n: i, T: a } = t;
        switch (e) {
          case `P`:
            return X(i * M * a, r);
          case `V`:
            return X(i * M * a, n);
          case `n`:
            return X(n * r, M * a);
          case `T`:
            return X(n * r, i * M);
          default:
            return NaN;
        }
      }),
      (Z = (e, t) => ({ ...t, [e]: le(e, t) })),
      (Q = (e, t) => w(g(e, t, { maximumFractionDigits: 3, useGrouping: !1 }))),
      (ue = (e) => w(g(e, M, { maximumFractionDigits: 6, useGrouping: !1 }))),
      (de = ({ values: e }) => {
        let t = n(),
          r = Y(e),
          { P: i, V: a, n: o, T: s } = Z(r.solveFor, r),
          c = ue(t),
          l = (() => {
            switch (r.solveFor) {
              case `V`:
                return `V=\\frac{${Q(t, o)}(${c})(${Q(t, s)})}{${Q(t, i)}}=${Q(t, a)}\\,\\mathrm{L}`;
              case `n`:
                return `n=\\frac{${Q(t, i)}(${Q(t, a)})}{(${c})(${Q(t, s)})}=${Q(t, o)}\\,\\mathrm{mol}`;
              case `T`:
                return `T=\\frac{${Q(t, i)}(${Q(t, a)})}{${Q(t, o)}(${c})}=${Q(t, s)}\\,\\mathrm{K}`;
              case `P`:
                return `P=\\frac{${Q(t, o)}(${c})(${Q(t, s)})}{${Q(t, a)}}=${Q(t, i)}\\,\\mathrm{atm}`;
            }
          })();
        return (0, O.jsx)(p, {
          children: (0, O.jsx)(d, { content: l, format: `katex` }),
        });
      }),
      (fe = (e, t, n) =>
        !Number.isFinite(e) || t === n ? 0 : J((e - t) / (n - t), 0, 1)),
      ($ = (e, t, n, r) => (t ? fe(e, n, r) : 0.5)),
      (pe = (e, t, n) => $(e, t, 0, n)),
      (me = (e, t) => (e === `V` ? q.max : t)),
      (he = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = t !== `thumbnail`,
          r = Y(e),
          i = S({ allowed: H.P, control: U.P, value: r.P }),
          s = S({ allowed: H.V, control: U.V, value: r.V }),
          c = S({ allowed: H.n, control: U.n, value: r.n }),
          l = S({ allowed: H.T, control: U.T, value: r.T }),
          {
            P: u,
            V: d,
            n: f,
            T: p,
          } = Z(r.solveFor, {
            P: i.safeValue,
            V: s.safeValue,
            n: c.safeValue,
            T: l.safeValue,
          }),
          m =
            Number.isFinite(u) &&
            Number.isFinite(d) &&
            Number.isFinite(f) &&
            Number.isFinite(p) &&
            u > 0 &&
            d > 0 &&
            f > 0 &&
            p > 0,
          h = me(r.solveFor, s.bounds.max),
          g = pe(d, m, h),
          _ = $(u, m, i.bounds.min, i.bounds.max),
          v = $(f, m, c.bounds.min, c.bounds.max),
          y = $(p, m, l.bounds.min, l.bounds.max),
          b = (0, D.useRef)(null),
          x = (0, D.useRef)([]),
          C = (0, D.useRef)([]),
          ee = (0, D.useRef)([]),
          w = (0, D.useRef)(null),
          te = v ** 1.4,
          ne = y ** 1.35,
          re = Math.round(8 + te * 28),
          T = 0.5 + _ * 0.25,
          E = 20 + ne * 120,
          ie = Math.min(50, Math.max(0, g * 50)),
          k = o(),
          A = a(`pvnrt`),
          j = `M 0,19.2 a 80,19.2 0,0,0 160 0 a 80,19.2 0,0,0 -160 0 l 0,180 a 80,19.2 0,0,0 160 0 l 0,-180`,
          M = Math.min(190, Math.max(6, 200 - (ie / 50) * 180)),
          R = `M 0,0 a 80,19.2 0,0,0 160 0 a 80,19.2 0,0,0 -160 0 l 0,8 a 80,19.2 0,0,0 160 0 l 0,-8`,
          z = M / L,
          V = `path("${j}")`,
          W = (0, D.useRef)(z),
          G = B(z),
          K = (0, D.useRef)({
            bubbleScale: 1,
            bubbleOpacity: T,
            speedScale: E,
            topBoundRatio: z,
          });
        (0, D.useEffect)(() => {
          K.current = {
            bubbleScale: 1,
            bubbleOpacity: T,
            speedScale: E,
            topBoundRatio: z,
          };
        }, [T, 1, z, E]);
        let q = Array.from({ length: re }, (e, t) =>
          (0, O.jsx)(
            `span`,
            {
              ref: (e) => {
                C.current[t] = e;
              },
              className: `absolute rounded-full transition-[opacity] will-change-transform`,
              style: {
                width: `12px`,
                height: `12px`,
                opacity: T,
                backgroundColor: `var(--learning-block-accent)`,
              },
            },
            t,
          ),
        );
        return (
          (0, D.useEffect)(() => {
            if (!m) return;
            let e = performance.now(),
              t = (n) => {
                let r = k ? Math.min((n - e) / 1e3, 0.033) : 0;
                e = n;
                let i = b.current;
                if (!i) {
                  k && (w.current = requestAnimationFrame(t));
                  return;
                }
                let a = i.getBoundingClientRect(),
                  o = a.width,
                  s = a.height;
                if (o === 0 || s === 0) {
                  k && (w.current = requestAnimationFrame(t));
                  return;
                }
                let c = Math.max(o / I, 0.2),
                  l = Math.max(N, ae * c),
                  u = Math.max(1, l * 0.18),
                  {
                    bubbleScale: d,
                    bubbleOpacity: f,
                    speedScale: p,
                    topBoundRatio: m,
                  } = K.current,
                  h = ee.current,
                  g = C.current.length,
                  _ = k ? 1 - Math.exp(-r / oe) : 1;
                W.current += (m - W.current) * _;
                let v = W.current,
                  y = v * s,
                  S = B(v);
                for (
                  x.current.forEach((e) => {
                    e && (e.style.transform = S);
                  });
                  h.length < g;

                ) {
                  let e = l,
                    t = e + u,
                    n = Math.max(t, o - e - u),
                    r = y + e + u,
                    i = Math.max(r, s - e - u),
                    a = t + A() * Math.max(1, n - t),
                    c = r + A() * Math.max(1, i - r),
                    f = A() * Math.PI * 2,
                    m = 0.4 + A() * 0.6;
                  h.push({
                    x: a,
                    y: c,
                    vx: Math.cos(f) * m * p,
                    vy: Math.sin(f) * m * p,
                    r: e * d,
                    baseR: e,
                    baseSpeed: m,
                  });
                }
                h.length > g && (h.length = g);
                for (let e of h) {
                  e.baseR += (l - e.baseR) * 0.25;
                  let t = e.baseR * d;
                  e.r += (t - e.r) * 0.15;
                  let n = Math.hypot(e.vx, e.vy) || 0.001,
                    i = (e.baseSpeed * p * c) / n;
                  ((e.vx *= i),
                    (e.vy *= i),
                    (e.x += e.vx * r),
                    (e.y += e.vy * r));
                  let a = e.r + u,
                    f = Math.max(a, o - e.r - u);
                  e.x < a
                    ? ((e.x = a), (e.vx = Math.abs(e.vx)))
                    : e.x > f && ((e.x = f), (e.vx = -Math.abs(e.vx)));
                  let m = y + e.r + u,
                    h = Math.max(m, s - e.r - u);
                  e.y < m
                    ? ((e.y = m), (e.vy = Math.abs(e.vy)))
                    : e.y > h && ((e.y = h), (e.vy = -Math.abs(e.vy)));
                }
                (h.forEach((e, t) => {
                  let n = C.current[t];
                  n &&
                    ((n.style.transform = `translate(${e.x - e.r}px, ${e.y - e.r}px)`),
                    (n.style.width = `${e.r * 2}px`),
                    (n.style.height = `${e.r * 2}px`),
                    (n.style.opacity = String(f)));
                }),
                  k && (w.current = requestAnimationFrame(t)));
              };
            if (!k) {
              t(e);
              return;
            }
            return (
              (w.current = requestAnimationFrame(t)),
              () => {
                w.current !== null && cancelAnimationFrame(w.current);
              }
            );
          }, [k, m, A]),
          (0, O.jsx)(`div`, {
            className: `grid h-full w-full place-items-center`,
            children: (0, O.jsxs)(`div`, {
              className: `relative mx-auto max-w-full`,
              style: { width: `min(100%, ${P}px)`, aspectRatio: `${P} / ${F}` },
              children: [
                n &&
                  (0, O.jsxs)(`svg`, {
                    className: `pointer-events-none absolute inset-0 h-full w-full`,
                    viewBox: `0 0 360 272`,
                    preserveAspectRatio: `xMidYMid meet`,
                    "aria-hidden": !0,
                    children: [
                      (0, O.jsx)(`defs`, {
                        children: (0, O.jsxs)(`radialGradient`, {
                          id: `cylinder-shadow`,
                          cx: `50%`,
                          cy: `50%`,
                          r: `50%`,
                          children: [
                            (0, O.jsx)(`stop`, {
                              offset: `0%`,
                              stopColor: `var(--text-primary)`,
                              stopOpacity: `0.1`,
                            }),
                            (0, O.jsx)(`stop`, {
                              offset: `100%`,
                              stopColor: `var(--text-primary)`,
                              stopOpacity: `0`,
                            }),
                          ],
                        }),
                      }),
                      (0, O.jsx)(`ellipse`, {
                        cx: `180`,
                        cy: `246.4`,
                        rx: `160`,
                        ry: `25.6`,
                        fill: `url(#cylinder-shadow)`,
                      }),
                    ],
                  }),
                (0, O.jsxs)(`div`, {
                  className: `absolute overflow-hidden`,
                  style: se,
                  children: [
                    (0, O.jsxs)(`svg`, {
                      className: `absolute inset-0 h-full w-full`,
                      viewBox: `0 0 160 221`,
                      preserveAspectRatio: `xMidYMid meet`,
                      "aria-hidden": !0,
                      children: [
                        (0, O.jsxs)(`defs`, {
                          children: [
                            (0, O.jsxs)(`linearGradient`, {
                              id: `cylinder-body`,
                              x1: `0%`,
                              y1: `0%`,
                              x2: `100%`,
                              y2: `0%`,
                              children: [
                                (0, O.jsx)(`stop`, {
                                  offset: `0%`,
                                  stopColor: `var(--text-primary)`,
                                  stopOpacity: `0.1`,
                                }),
                                (0, O.jsx)(`stop`, {
                                  offset: `33%`,
                                  stopColor: `var(--text-primary)`,
                                  stopOpacity: `0.02`,
                                }),
                                (0, O.jsx)(`stop`, {
                                  offset: `66%`,
                                  stopColor: `var(--text-inverted-static)`,
                                  stopOpacity: `0.2`,
                                }),
                                (0, O.jsx)(`stop`, {
                                  offset: `100%`,
                                  stopColor: `var(--text-primary)`,
                                  stopOpacity: `0.08`,
                                }),
                              ],
                            }),
                            (0, O.jsxs)(`linearGradient`, {
                              id: `cylinder-edge`,
                              x1: `0%`,
                              y1: `0%`,
                              x2: `0%`,
                              y2: `100%`,
                              children: [
                                (0, O.jsx)(`stop`, {
                                  offset: `0%`,
                                  stopColor: `var(--text-inverted-static)`,
                                  stopOpacity: `0.6`,
                                }),
                                (0, O.jsx)(`stop`, {
                                  offset: `100%`,
                                  stopColor: `var(--text-primary)`,
                                  stopOpacity: `0.15`,
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, O.jsx)(`path`, {
                          ref: (e) => {
                            x.current[0] = e;
                          },
                          className: `will-change-transform`,
                          d: R,
                          fill: `url(#cylinder-body)`,
                          fillOpacity: `0.55`,
                          stroke: `var(--border-subtle)`,
                          style: { transform: G, transformBox: `view-box` },
                        }),
                        (0, O.jsx)(`path`, {
                          d: j,
                          fill: `url(#cylinder-body)`,
                          fillOpacity: `0.55`,
                          stroke: `var(--border-heavy)`,
                        }),
                      ],
                    }),
                    (0, O.jsx)(`div`, {
                      ref: b,
                      className: `absolute inset-0 overflow-hidden`,
                      style: { clipPath: V, WebkitClipPath: V },
                      children: m && q,
                    }),
                    (0, O.jsxs)(`svg`, {
                      className: `pointer-events-none absolute inset-0 h-full w-full`,
                      viewBox: `0 0 160 220`,
                      preserveAspectRatio: `xMidYMid meet`,
                      "aria-hidden": !0,
                      style: { zIndex: 10 },
                      children: [
                        (0, O.jsx)(`defs`, {
                          children: (0, O.jsxs)(`linearGradient`, {
                            id: `cylinder-lid`,
                            x1: `0%`,
                            y1: `0%`,
                            x2: `100%`,
                            y2: `0%`,
                            children: [
                              (0, O.jsx)(`stop`, {
                                offset: `0%`,
                                stopColor: `var(--text-tertiary)`,
                              }),
                              (0, O.jsx)(`stop`, {
                                offset: `50%`,
                                stopColor: `var(--text-secondary)`,
                              }),
                              (0, O.jsx)(`stop`, {
                                offset: `100%`,
                                stopColor: `var(--text-tertiary)`,
                              }),
                            ],
                          }),
                        }),
                        (0, O.jsx)(`path`, {
                          ref: (e) => {
                            x.current[1] = e;
                          },
                          className: `will-change-transform`,
                          d: R,
                          fill: `url(#cylinder-lid)`,
                          fillOpacity: `1`,
                          stroke: `var(--border-heavy)`,
                          style: { transform: G, transformBox: `view-box` },
                        }),
                      ],
                    }),
                    (0, O.jsx)(`div`, {
                      className: `pointer-events-none absolute inset-0 z-20 h-full w-full`,
                      children: (0, O.jsx)(`svg`, {
                        className: `absolute inset-0 h-full w-full translate-y-[1px]`,
                        viewBox: `0 0 160 222`,
                        preserveAspectRatio: `xMidYMid meet`,
                        "aria-hidden": !0,
                        children: (0, O.jsx)(`path`, {
                          d: j,
                          fill: `url(#cylinder-body)`,
                          fillOpacity: `0`,
                          stroke: `var(--text-inverted-static)`,
                          strokeOpacity: `0.2`,
                        }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
          })
        );
      }));
  }))();
}
ge();
export { de as PVNRTCaption, j as PVNRTControls, he as PVNRTVisualization };
//# sourceMappingURL=visualization-85c1400a0fbd.js.map
