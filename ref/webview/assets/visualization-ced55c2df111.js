import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./visualization-animations-af8398eaaec2.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import {
  i as ee,
  r as te,
  t as ne,
} from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as g,
  n as re,
  o as _,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as ie, t as v } from "./escape-latex-text-77b4ee5f398b.js";
import { n as y, t as b } from "./type-98e888d7432f.js";
var x, ae;
function S() {
  return (S = e(() => {
    ((x = (e, t, n) => Math.min(Math.max(e, t), n)),
      (ae = ({
        value: e,
        halfSaturationValue: t,
        windowMin: n,
        windowMax: r,
        localWeight: i = 0.1,
      }) => {
        let a = Math.max(e, 0),
          o = Math.max(t, 2 ** -52),
          s = x(i, 0, 1),
          c = a / (a + o),
          l = r === n ? 0 : x((a - n) / (r - n), 0, 1);
        return c * (1 - s) + l * s;
      }));
  }))();
}
var C, oe;
function w() {
  return (w = e(() => {
    ((C = 10),
      (oe = (e, t) => {
        let n = Math.max(Math.abs(e), Math.abs(t)),
          r = (e) => (n === 0 ? C : C + Math.sqrt(Math.abs(e) / n) * 15);
        return { leftRadius: r(e), rightRadius: r(t) };
      }));
  }))();
}
var se, T;
function E() {
  return (E = e(() => {
    ((se = (e, t) => {
      let n = e * t;
      return n === 0 ? `no-interaction` : n < 0 ? `attractive` : `repulsive`;
    }),
      (T = (e) => (e === 0 ? `0` : e > 0 ? `+` : `-`)));
  }))();
}
var ce, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, le, U, W, G;
function K() {
  return (K = e(() => {
    (l(),
      (ce = i()),
      n(),
      re(),
      m(),
      u(),
      o(),
      b(),
      S(),
      w(),
      E(),
      ee(),
      ie(),
      (D = a()),
      (O = { min: -6, max: 6, step: 0.5, defaultValue: 3 }),
      (k = { min: 0.8, max: 10, step: 0.2, defaultValue: 4 }),
      (A = y.parameters.q1),
      (j = y.parameters.q2),
      (M = y.parameters.distance),
      (N = { baseMin: O.min, baseMax: O.max, step: O.step }),
      (P = { baseMin: k.min, baseMax: k.max, step: k.step }),
      (F = 899e7),
      (I = (e, t, n) => Math.min(Math.max(e, t), n)),
      (L = (e, t) =>
        ne(e, t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (R = (e) => (e === 0 ? 0 : e)),
      (z = (e, t, n) => R(Math.abs((F * e * t) / (n * n)))),
      (B = (e, t) => (t === 0 ? `0` : `${L(e, t / 1e9)}\\times10^9`)),
      (V = (e, t) => I(8 + e * 6, 4, t)),
      (H = (e, t, n, r, i) => {
        let a = V(r, i),
          o = I(a * 0.62, 3, 8);
        return n > 0
          ? `${e},${t} ${e - a},${t - o} ${e - a},${t + o}`
          : `${e},${t} ${e + a},${t - o} ${e + a},${t + o}`;
      }),
      (le = (e, t, n, r, i) => {
        let a = n + r,
          o = n + r * (i ? 0.45 : 1.45),
          s = Math.max(16, (t - e) * 0.3);
        return `M ${e} ${a} C ${e + s} ${o} ${t - s} ${o} ${t} ${a}`;
      }),
      (U = ({ values: e }) => {
        let t = r(),
          { safeValue: n } = _({ allowed: A, control: N, value: e.q1 }),
          { safeValue: i } = _({ allowed: j, control: N, value: e.q2 }),
          { safeValue: a } = _({ allowed: M, control: P, value: e.distance }),
          o = z(n, i, a);
        return (0, D.jsx)(p, {
          children: (0, D.jsx)(d, {
            content: `|F|=k\\frac{|q_1q_2|}{r^2}=\\frac{(8.99\\times10^9)(|${v(L(t, n))}\\cdot${v(L(t, i))}|)}{${v(L(t, a))}^2}=${B(t, o)}\\,\\text{N}`,
            format: `katex`,
          }),
        });
      }),
      (W = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          o = te(a),
          { inputSelectorProps: s } = g({
            allowed: A,
            control: N,
            onChange: (t) =>
              i({ ...e, q1: t }, c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: e.q1,
            valuesVersion: n,
          }),
          { inputSelectorProps: l } = g({
            allowed: j,
            control: N,
            onChange: (t) =>
              i({ ...e, q2: t }, c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: e.q2,
            valuesVersion: n,
          }),
          { inputSelectorProps: u } = g({
            allowed: M,
            control: P,
            onChange: (t) =>
              i(
                { ...e, distance: t },
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.distance,
            valuesVersion: n,
          });
        return (0, D.jsx)(f, {
          screenReaderContent: (0, D.jsx)(D.Fragment, {
            children: (0, D.jsx)(t, {
              id: `learningBlock.coulombsLaw.chargeAndDistanceSlidersUpdateCoulombForce`,
              defaultMessage: `Charge and distance sliders update Coulomb force magnitude and direction.`,
            }),
          }),
          children: (0, D.jsx)(h, {
            inputs: [
              { variable: `q_1`, unit: `C`, ...s, ...o },
              { variable: `q_2`, unit: `C`, ...l, ...o },
              { variable: `r`, unit: `m`, ...u, ...o },
            ],
          }),
        });
      }),
      (G = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = (0, ce.useId)().replace(/:/g, ``),
          { bounds: o, safeValue: c } = _({
            allowed: A,
            control: N,
            value: e.q1,
          }),
          { bounds: l, safeValue: u } = _({
            allowed: j,
            control: N,
            value: e.q2,
          }),
          { bounds: d, safeValue: f } = _({
            allowed: M,
            control: P,
            value: e.distance,
          }),
          p = z(c, u, f),
          ee = Math.max(Math.abs(o.min), Math.abs(o.max)),
          te = Math.max(Math.abs(l.min), Math.abs(l.max)),
          ne = (F * ee * te) / (d.min * d.min),
          m = I(p / ne, 0, 1),
          { leftRadius: h, rightRadius: g } = oe(c, u),
          re = ae({
            value: f,
            halfSaturationValue: k.defaultValue,
            windowMin: d.min,
            windowMax: d.max,
          }),
          ie = Math.max(h + g + 16, 56),
          v = ie + re * (164 - ie),
          y = 130 - v / 2,
          b = 130 + v / 2,
          x = se(c, u),
          S = x !== `no-interaction`,
          C = x === `attractive`,
          w = 110 - (34 + m * 6),
          E = y + h + 8,
          O = b - g - 8,
          R = C ? 1 : -1,
          U = C ? -1 : 1,
          W = R > 0 ? O - y : y - 8,
          G = R > 0 ? y - 8 : O - y,
          K = U > 0 ? 252 - b : b - E,
          ue = U > 0 ? b - E : 252 - b,
          de = Math.max(5, Math.min(W, G) - 2),
          fe = Math.max(5, Math.min(K, ue) - 2),
          pe = Math.min(de, fe),
          q = I(14 + m * 52, 8, pe * 2),
          me = I((q - 2) / 12, 0.35, 1),
          J = Math.min(0.35 + m * 0.65, me),
          Y = Math.max(4.5, q * 0.72),
          he = V(J, Y),
          ge = y - (q / 2) * R,
          _e = y + (q / 2) * R,
          ve = _e - R * he,
          ye = b - (q / 2) * U,
          be = b + (q / 2) * U,
          xe = be - U * he,
          X = Math.min(2 + m * 2.8, Math.max(1.8, q * 0.28)),
          Se = X + Math.min(3.2, q * 0.25),
          Ce = 0.16 + m * 0.46,
          we = y + h + 4,
          Te = b - g - 4,
          Ee = 0.16 + m * 0.42,
          Z = I(2.8 - m * 1.3, 1.2, 2.8),
          De = `${a}-primary-charge`,
          Oe = `${a}-complement-charge`,
          Q = `${a}-primary-halo`,
          ke = `${a}-complement-halo`,
          Ae = `${a}-field-gradient`,
          $ = `${a}-force-gradient`,
          je = `${a}-force-glow-gradient`,
          Me = c >= 0 ? De : Oe,
          Ne = u >= 0 ? De : Oe,
          Pe = c === 0 ? `var(--text-tertiary)` : `url(#${Me})`,
          Fe = u === 0 ? `var(--text-tertiary)` : `url(#${Ne})`,
          Ie = c >= 0 ? Q : ke,
          Le = u >= 0 ? Q : ke,
          Re =
            x === `attractive`
              ? n.formatMessage({
                  id: `learningBlock.coulombsLaw.attractive`,
                  defaultMessage: `attractive`,
                })
              : x === `repulsive`
                ? n.formatMessage({
                    id: `learningBlock.coulombsLaw.repulsive`,
                    defaultMessage: `repulsive`,
                  })
                : n.formatMessage({
                    id: `learningBlock.coulombsLaw.noInteraction`,
                    defaultMessage: `no interaction`,
                  }),
          ze = n.formatMessage(
            {
              id: `learningBlock.coulombsLaw.coulombSLawVisualizationChargeOneIs`,
              defaultMessage: `Coulomb's law visualization. Charge one is {q1} coulombs. Charge two is {q2} coulombs. Separation r is {r} meters. Force magnitude is {f} newtons. Interaction: {interaction}.`,
            },
            {
              q1: L(n, c),
              q2: L(n, u),
              r: L(n, f),
              f: B(n, p).replace(`\\times`, ` × `),
              interaction: Re,
            },
          );
        return (0, D.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-4`,
          children: (0, D.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: i ? `40 50 180 125` : `0 0 260 220`,
            role: `img`,
            "aria-label": ze,
            className: `max-h-[240px] max-w-[280px]`,
            children: [
              (0, D.jsxs)(`defs`, {
                children: [
                  (0, D.jsxs)(`radialGradient`, {
                    id: De,
                    cx: `32%`,
                    cy: `28%`,
                    r: `78%`,
                    children: [
                      (0, D.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: `var(--text-inverted-static)`,
                        stopOpacity: 0.96,
                      }),
                      (0, D.jsx)(`stop`, {
                        offset: `30%`,
                        stopColor: `var(--learning-block-color-primary)`,
                      }),
                      (0, D.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: `var(--learning-block-color-primary)`,
                      }),
                    ],
                  }),
                  (0, D.jsxs)(`radialGradient`, {
                    id: Oe,
                    cx: `32%`,
                    cy: `28%`,
                    r: `78%`,
                    children: [
                      (0, D.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: `var(--text-inverted-static)`,
                        stopOpacity: 0.96,
                      }),
                      (0, D.jsx)(`stop`, {
                        offset: `34%`,
                        stopColor: `var(--learning-block-color-companion)`,
                        stopOpacity: 0.72,
                      }),
                      (0, D.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: `var(--learning-block-color-companion)`,
                      }),
                    ],
                  }),
                  (0, D.jsxs)(`radialGradient`, {
                    id: Q,
                    cx: `50%`,
                    cy: `50%`,
                    r: `50%`,
                    children: [
                      (0, D.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: `var(--learning-block-color-primary)`,
                        stopOpacity: 0.38,
                      }),
                      (0, D.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: `var(--learning-block-color-primary)`,
                        stopOpacity: 0,
                      }),
                    ],
                  }),
                  (0, D.jsxs)(`radialGradient`, {
                    id: ke,
                    cx: `50%`,
                    cy: `50%`,
                    r: `50%`,
                    children: [
                      (0, D.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: `var(--learning-block-color-companion)`,
                        stopOpacity: 0.4,
                      }),
                      (0, D.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: `var(--learning-block-color-companion)`,
                        stopOpacity: 0,
                      }),
                    ],
                  }),
                  (0, D.jsxs)(`radialGradient`, {
                    id: Ae,
                    cx: `50%`,
                    cy: `50%`,
                    r: `50%`,
                    children: [
                      (0, D.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: `var(--learning-block-color-primary)`,
                        stopOpacity: 0.2,
                      }),
                      (0, D.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: `var(--learning-block-color-primary)`,
                        stopOpacity: 0,
                      }),
                    ],
                  }),
                  (0, D.jsxs)(`linearGradient`, {
                    id: $,
                    x1: y,
                    y1: w,
                    x2: b,
                    y2: w,
                    gradientUnits: `userSpaceOnUse`,
                    children: [
                      (0, D.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: `var(--learning-block-color-primary)`,
                        stopOpacity: 0.9,
                      }),
                      (0, D.jsx)(`stop`, {
                        offset: `50%`,
                        stopColor: `var(--learning-block-color-primary)`,
                      }),
                      (0, D.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: `var(--learning-block-color-primary)`,
                        stopOpacity: 0.9,
                      }),
                    ],
                  }),
                  (0, D.jsxs)(`linearGradient`, {
                    id: je,
                    x1: y,
                    y1: w,
                    x2: b,
                    y2: w,
                    gradientUnits: `userSpaceOnUse`,
                    children: [
                      (0, D.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: `var(--learning-block-color-primary)`,
                        stopOpacity: 0,
                      }),
                      (0, D.jsx)(`stop`, {
                        offset: `50%`,
                        stopColor: `var(--learning-block-color-primary)`,
                      }),
                      (0, D.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: `var(--learning-block-color-primary)`,
                        stopOpacity: 0,
                      }),
                    ],
                  }),
                ],
              }),
              (c !== 0 || u !== 0) &&
                (0, D.jsx)(`ellipse`, {
                  cx: 130,
                  cy: 110,
                  rx: 102,
                  ry: 46,
                  fill: `url(#${Ae})`,
                  opacity: 0.62,
                }),
              S &&
                [-24, 0, 24].map((e, t) => {
                  let n = le(we, Te, 110, e, C),
                    r = (Ee * 0.7).toFixed(2),
                    i = (Ee * 1.05).toFixed(2),
                    a = `-${(t * Z * 0.25).toFixed(2)}s`;
                  return (0, D.jsx)(
                    `path`,
                    {
                      d: n,
                      fill: `none`,
                      stroke: `url(#${$})`,
                      strokeOpacity: Ee,
                      strokeWidth: t === 1 ? 1.9 : 1.35,
                      strokeLinecap: `round`,
                      strokeDasharray: t === 1 ? `4 4` : `3.5 5.5`,
                      children: (0, D.jsx)(s, {
                        attributeName: `stroke-opacity`,
                        values: `${r};${i};${r}`,
                        dur: `${Z.toFixed(2)}s`,
                        begin: a,
                        repeatCount: `indefinite`,
                      }),
                    },
                    e,
                  );
                }),
              (0, D.jsx)(`line`, {
                x1: y,
                y1: 110,
                x2: b,
                y2: 110,
                stroke: `var(--border-heavy)`,
                opacity: 0.35,
                strokeDasharray: `4 4`,
                strokeLinecap: `round`,
              }),
              S
                ? (0, D.jsxs)(D.Fragment, {
                    children: [
                      (0, D.jsx)(`line`, {
                        x1: ge,
                        y1: w,
                        x2: ve,
                        y2: w,
                        stroke: `url(#${je})`,
                        strokeWidth: Se,
                        strokeLinecap: `butt`,
                        opacity: Ce,
                      }),
                      (0, D.jsx)(`line`, {
                        x1: ge,
                        y1: w,
                        x2: ve,
                        y2: w,
                        stroke: `url(#${$})`,
                        strokeWidth: X,
                        strokeLinecap: `butt`,
                      }),
                      (0, D.jsx)(`polygon`, {
                        points: H(_e, w, R, J, Y),
                        fill: `url(#${$})`,
                      }),
                      (0, D.jsx)(`line`, {
                        x1: ye,
                        y1: w,
                        x2: xe,
                        y2: w,
                        stroke: `url(#${je})`,
                        strokeWidth: Se,
                        strokeLinecap: `butt`,
                        opacity: Ce,
                      }),
                      (0, D.jsx)(`line`, {
                        x1: ye,
                        y1: w,
                        x2: xe,
                        y2: w,
                        stroke: `url(#${$})`,
                        strokeWidth: X,
                        strokeLinecap: `butt`,
                      }),
                      (0, D.jsx)(`polygon`, {
                        points: H(be, w, U, J, Y),
                        fill: `url(#${$})`,
                      }),
                    ],
                  })
                : (0, D.jsx)(`text`, {
                    x: 130,
                    y: w + 4,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    className: `text-[11px] font-medium`,
                    children: Re,
                  }),
              c !== 0 &&
                (0, D.jsx)(`circle`, {
                  cx: y,
                  cy: 110,
                  r: h + 15,
                  fill: `url(#${Ie})`,
                  opacity: 0.65,
                  children: (0, D.jsx)(s, {
                    attributeName: `r`,
                    values: `${(h + 12).toFixed(2)};${(h + 16).toFixed(2)};${(h + 12).toFixed(2)}`,
                    dur: `${Z.toFixed(2)}s`,
                    repeatCount: `indefinite`,
                  }),
                }),
              u !== 0 &&
                (0, D.jsx)(`circle`, {
                  cx: b,
                  cy: 110,
                  r: g + 15,
                  fill: `url(#${Le})`,
                  opacity: 0.65,
                  children: (0, D.jsx)(s, {
                    attributeName: `r`,
                    values: `${(g + 12).toFixed(2)};${(g + 16).toFixed(2)};${(g + 12).toFixed(2)}`,
                    dur: `${Z.toFixed(2)}s`,
                    begin: `-${(Z * 0.35).toFixed(2)}s`,
                    repeatCount: `indefinite`,
                  }),
                }),
              (0, D.jsx)(`circle`, {
                cx: y,
                cy: 110,
                r: h,
                fill: Pe,
                stroke: `var(--text-inverted-static)`,
                strokeOpacity: 0.75,
                strokeWidth: 1.4,
              }),
              (0, D.jsx)(`circle`, {
                cx: b,
                cy: 110,
                r: g,
                fill: Fe,
                stroke: `var(--text-inverted-static)`,
                strokeOpacity: 0.75,
                strokeWidth: 1.4,
              }),
              (0, D.jsx)(`text`, {
                x: y,
                y: 115,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                className: `text-[14px] font-semibold`,
                children: T(c),
              }),
              (0, D.jsx)(`text`, {
                x: b,
                y: 115,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                className: `text-[14px] font-semibold`,
                children: T(u),
              }),
              !i &&
                (0, D.jsxs)(D.Fragment, {
                  children: [
                    (0, D.jsx)(`text`, {
                      x: y,
                      y: 110 + h + 18,
                      textAnchor: `middle`,
                      fill: `var(--text-primary)`,
                      className: `text-[11px] font-medium`,
                      children: `q₁ = ${L(n, c)} C`,
                    }),
                    (0, D.jsx)(`text`, {
                      x: b,
                      y: 110 + g + 18,
                      textAnchor: `middle`,
                      fill: `var(--text-primary)`,
                      className: `text-[11px] font-medium`,
                      children: `q₂ = ${L(n, u)} C`,
                    }),
                    (0, D.jsx)(`text`, {
                      x: 130,
                      y: 178,
                      textAnchor: `middle`,
                      fill: `var(--text-secondary)`,
                      className: `text-[11px] font-medium`,
                      children: `r = ${L(n, f)} m`,
                    }),
                  ],
                }),
            ],
          }),
        });
      }));
  }))();
}
K();
export {
  U as CoulombsLawCaption,
  W as CoulombsLawControls,
  G as CoulombsLawVisualization,
};
//# sourceMappingURL=visualization-ced55c2df111.js.map
