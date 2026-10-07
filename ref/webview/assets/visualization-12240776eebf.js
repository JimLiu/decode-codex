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
import { n as u, t as d } from "./learning-block-katex-c3eca68090f3.js";
import { i as f, r as p, t as m } from "./format-number-input-b026fe0339b2.js";
import { n as h, r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { n as v, t as y } from "./svg-arrow-110061980a04.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    ((S = i()),
      n(),
      g(),
      u(),
      f(),
      o(),
      v(),
      b(),
      (C = a()),
      (w = { min: 7, max: 10, step: 1, defaultValue: 8 }),
      (T = { min: 10, max: 18, step: 1, defaultValue: 14 }),
      (E = 6674e-14),
      (D = 320),
      (O = 220),
      (k = 60),
      (A = 158),
      (j = 116),
      (M = j / 2),
      (N = (e, t, n) => Math.min(Math.max(e, t), n)),
      (P = (e, t) => (Number.isFinite(e) ? e : t)),
      (F = (e, t) =>
        m(e, t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (I = (e) => {
        let [t, n] = e.toExponential(2).split(`e`);
        return { mantissa: Number(t), exponent: Number(n) };
      }),
      (L = (e, t) => {
        let { mantissa: n, exponent: r } = I(t);
        return `${m(e, n, { maximumFractionDigits: 2, minimumFractionDigits: 2, useGrouping: !1 })} × 10^${r}`;
      }),
      (R = (e, t) => {
        let { mantissa: n, exponent: r } = I(t);
        return `${x(m(e, n, { maximumFractionDigits: 2, minimumFractionDigits: 2, useGrouping: !1 }))}\\times 10^{${r}}`;
      }),
      (z = (e) => ({
        m1: N(P(e.m1, w.defaultValue), w.min, w.max),
        m2: N(P(e.m2, w.defaultValue), w.min, w.max),
        distance: N(P(e.distance, T.defaultValue), T.min, T.max),
      })),
      (B = ({ m1: e, m2: t, distance: n }) => (E * e * t) / (n * n)),
      (V = ({ values: e }) => {
        let t = r(),
          n = z(e),
          i = `F=G\\frac{(${x(F(t, n.m1))})(${x(F(t, n.m2))})}{(${x(F(t, n.distance))})^2}=${R(t, B(n))}\\,\\mathrm{N}`;
        return (0, C.jsx)(l, {
          children: (0, C.jsx)(s, { content: i, format: `katex` }),
        });
      }),
      (H = (e, t, n) => (n === t ? 0 : N((e - t) / (n - t), 0, 1))),
      (U = (e, t, n, r, i, a = `middle`, o = `var(--text-primary)`) =>
        (0, C.jsx)(`foreignObject`, {
          x: a === `start` ? t : a === `end` ? t - r : t - r / 2,
          y: n - i / 2,
          width: r,
          height: i,
          style: { overflow: `visible` },
          children: (0, C.jsx)(d, {
            className: `flex h-full w-full items-center justify-center font-normal`,
            latex: e,
            style: { color: o, fontSize: 10 },
          }),
        })),
      (W = (e, t, n, r = `var(--text-primary)`, i = 10, a = 500) =>
        (0, C.jsx)(`text`, {
          x: t,
          y: n,
          textAnchor: `middle`,
          dominantBaseline: `middle`,
          fill: r,
          fontSize: i,
          fontWeight: a,
          children: e,
        })),
      (G = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = p(i),
          o = z(e),
          s = (e, t) => {
            if (typeof e == `function`) {
              n((t) => z(e(t)), t);
              return;
            }
            n(z(e), t);
          };
        return (0, C.jsx)(c, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.newtonsGravitationLaw.massAndDistanceSlidersUpdateGravitationalForce`,
            defaultMessage: `Mass and distance sliders update gravitational force in the two-body diagram.`,
          }),
          children: (0, C.jsx)(_, {
            inputs: [
              h(`m1`, w, o, s, { variable: `m_1`, unit: `kg`, ...a }),
              h(`m2`, w, o, s, { variable: `m_2`, unit: `kg`, ...a }),
              h(`distance`, T, o, s, { variable: `r`, unit: `m`, ...a }),
            ],
          }),
        });
      }),
      (K = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { m1: i, m2: a, distance: o } = z(e),
          s = B({ m1: i, m2: a, distance: o }),
          c = (0, S.useRef)({ m1: i, m2: a }),
          [l, u] = (0, S.useState)({ m1: !1, m2: !1 });
        (0, S.useEffect)(() => {
          let e = { m1: c.current.m1 !== i, m2: c.current.m2 !== a };
          if (((c.current = { m1: i, m2: a }), !e.m1 && !e.m2)) return;
          u(e);
          let t = window.setTimeout(() => {
            u({ m1: !1, m2: !1 });
          }, 350);
          return () => window.clearTimeout(t);
        }, [i, a]);
        let d = (E * w.max * w.max) / (T.min * T.min),
          f = H(s, 0, d),
          p = 0.2 + f * 0.8,
          m = j + H(o, T.min, T.max) * 104,
          h = D / 2 - m / 2,
          g = D / 2 + m / 2,
          _ = 20 + H(i, w.min, w.max) * 6,
          v = 20 + H(a, w.min, w.max) * 6,
          b = 2 + f * 2.4,
          N = { x: h, y: A },
          P = { x: g, y: A },
          I = `F = ${R(n, s)}`,
          V = ({
            x: e,
            y: t,
            radius: r,
            variableName: i,
            value: a,
            active: o,
          }) => {
            let s = o ? `var(--text-inverted-static)` : `var(--icon-accent)`,
              c = o
                ? `color-mix(in srgb, var(--text-inverted-static) 82%, transparent)`
                : `var(--text-tertiary)`;
            return (0, C.jsxs)(C.Fragment, {
              children: [
                (0, C.jsx)(`circle`, {
                  cx: e,
                  cy: t,
                  r,
                  fill: o
                    ? `var(--learning-block-accent)`
                    : `var(--learning-block-accent-surface)`,
                  stroke: `var(--learning-block-accent)`,
                  strokeWidth: 1.5,
                }),
                W(i, e, t - 4, s, 10, 600),
                W(F(n, a), e, t + 9, c, 10, 500),
              ],
            });
          },
          G = n.formatMessage(
            {
              id: `learningBlock.newtonsGravitationLaw.newtonGravitationVisualizationMassOneIsM1`,
              defaultMessage: `Newton gravitation visualization. Mass one is {m1} kg, mass two is {m2} kg, distance r is {r} m, and gravitational force is {f} N.`,
            },
            { m1: F(n, i), m2: F(n, a), r: F(n, o), f: L(n, s) },
          );
        return t === `thumbnail`
          ? (0, C.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center`,
              children: (0, C.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 160 160`,
                role: `img`,
                "aria-label": G,
                children: [
                  (0, C.jsx)(`line`, {
                    x1: 24,
                    y1: 34,
                    x2: 136,
                    y2: 34,
                    stroke: `var(--text-secondary)`,
                    strokeWidth: `2`,
                  }),
                  (0, C.jsx)(`circle`, {
                    cx: 42,
                    cy: 78,
                    r: 18,
                    fill: `var(--learning-block-accent-surface)`,
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: `2.5`,
                  }),
                  (0, C.jsx)(`circle`, {
                    cx: 118,
                    cy: 78,
                    r: 18,
                    fill: `var(--learning-block-accent-surface)`,
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: `2.5`,
                  }),
                  (0, C.jsx)(y, {
                    anchor: { x: 42, y: 122 },
                    toward: { x: 80, y: 122 },
                    size: 1,
                    maxLength: 24,
                    strokeWidth: 3.5,
                  }),
                  (0, C.jsx)(y, {
                    anchor: { x: 118, y: 122 },
                    toward: { x: 80, y: 122 },
                    size: 1,
                    maxLength: 24,
                    strokeWidth: 3.5,
                  }),
                ],
              }),
            })
          : (0, C.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center`,
              children: (0, C.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${D} ${O}`,
                role: `img`,
                "aria-label": G,
                children: [
                  (0, C.jsx)(`line`, {
                    x1: h,
                    y1: 110,
                    x2: g,
                    y2: 110,
                    stroke: `var(--border-subtle)`,
                    strokeDasharray: `4 4`,
                  }),
                  (0, C.jsx)(y, {
                    anchor: N,
                    toward: { x: D / 2, y: A },
                    size: p,
                    anchorPointStyle: `hole`,
                    anchorPointRadius: Math.max(3, b * 0.8),
                    label: I,
                    labelFormat: `katex`,
                    labelOffsetPx: 16,
                    maxLength: M,
                    minLength: 0,
                    strokeWidth: b,
                  }),
                  (0, C.jsx)(y, {
                    anchor: P,
                    toward: { x: D / 2, y: A },
                    size: p,
                    anchorPointStyle: `hole`,
                    anchorPointRadius: Math.max(3, b * 0.8),
                    label: I,
                    labelFormat: `katex`,
                    labelOffsetPx: 16,
                    maxLength: M,
                    minLength: 0,
                    strokeWidth: b,
                  }),
                  V({
                    x: h,
                    y: 110,
                    radius: _,
                    variableName: `m_1`,
                    value: i,
                    active: l.m1,
                  }),
                  V({
                    x: g,
                    y: 110,
                    radius: v,
                    variableName: `m_2`,
                    value: a,
                    active: l.m2,
                  }),
                  (0, C.jsx)(`line`, {
                    x1: h,
                    y1: k,
                    x2: g,
                    y2: k,
                    stroke: `var(--text-secondary)`,
                    strokeWidth: `1.2`,
                  }),
                  [h, g].map((e, t) =>
                    (0, C.jsx)(
                      `line`,
                      {
                        x1: e,
                        y1: 55,
                        x2: e,
                        y2: 65,
                        stroke: `var(--text-secondary)`,
                        strokeWidth: `1.2`,
                      },
                      t,
                    ),
                  ),
                  U(`r = ${x(F(n, o))}`, D / 2, 50, 80, 16),
                ],
              }),
            });
      }));
  }))();
}
q();
export {
  V as NewtonsGravitationLawCaption,
  G as NewtonsGravitationLawControls,
  K as NewtonsGravitationLawVisualization,
};
//# sourceMappingURL=visualization-12240776eebf.js.map
