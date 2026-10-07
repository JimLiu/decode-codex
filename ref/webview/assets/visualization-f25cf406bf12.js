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
import {
  i as f,
  o as p,
  r as m,
  t as h,
} from "./format-number-input-b026fe0339b2.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { n as v, t as y } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as b,
  i as x,
  n as S,
  o as C,
  r as w,
  t as T,
} from "./model-e1311981a87b.js";
var E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (s(),
      (E = i()),
      n(),
      c(),
      g(),
      b(),
      f(),
      v(),
      (D = a()),
      (O = { width: 320, height: 220 }),
      (k = 108),
      (A = 82),
      (j = 24),
      (M = (e, t, n) => Math.min(Math.max(e, t), n)),
      (N = (e, t, n) => M((e - t) / (n - t), 0, 1)),
      (P = (e, t, n = 2) =>
        h(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (F = ({ values: e }) => {
        let t = r(),
          n = x(e);
        return (0, D.jsx)(d, {
          children: (0, D.jsx)(l, {
            content: `R=\\frac{\\rho L}{A}=\\frac{${y(P(t, n.resistivity))}\\times${y(P(t, n.length))}}{${y(P(t, n.area))}}=${y(P(t, n.resistance))}\\,\\Omega`,
            format: `katex`,
          }),
        });
      }),
      (I = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = m(i),
          s = C(e),
          c = (e, t) => {
            n(
              C({ ...s, [e]: t }),
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, D.jsx)(u, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.electricalResistanceFactors.controlsSummary`,
            defaultMessage: `Length, cross-sectional area, and resistivity update a uniform wire's resistance using R equals rho L over A. Temperature and circuit current are intentionally not included.`,
          }),
          children: (0, D.jsx)(_, {
            inputs: [
              {
                variable: `L`,
                unit: `m`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: s.length,
                onChange: (e) => c(`length`, e),
                ...a,
              },
              {
                variable: `A`,
                unit: `mm²`,
                min: T.min,
                max: T.max,
                step: T.step,
                value: s.area,
                onChange: (e) => c(`area`, e),
                ...a,
              },
              {
                variable: `\\rho`,
                unit: `Ω mm²/m`,
                min: w.min,
                max: w.max,
                step: w.step,
                value: s.resistivity,
                onChange: (e) => c(`resistivity`, e),
                ...a,
              },
            ],
          }),
        });
      }),
      (L = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, E.useId)().replace(/:/g, ``),
          a = x(e),
          o = t === `thumbnail`,
          s = N(a.length, S.min, S.max),
          c = N(a.area, T.min, T.max),
          l = N(a.resistivity, w.min, w.max),
          u = A + s * 132,
          d = j + Math.sqrt(c) * 44,
          f = (O.width - u) / 2,
          m = k - d / 2,
          h = M(d * 0.18, 5, 12),
          g = d / 2,
          _ = f + u,
          v = _ + h * 0.8,
          y = Math.min(O.width - 28, _ + h + 11),
          b = Math.min(O.width - 16, y + 10),
          C = 1.8 + l * 0.7,
          F = f + h * 2,
          I = _ - h * 2,
          L = Math.max(3, Math.floor((I - F) / Math.max(1, C * 4)) + 1),
          R = Math.min(3 + Math.round(l * 4), L),
          z = R === 1 ? 0 : (I - F) / (R - 1),
          B = [0.27, 0.5, 0.73].flatMap((e, t) => {
            let n = t === 1,
              r = n ? Math.max(1, R - 1) : R;
            return Array.from({ length: r }, (r, i) => ({
              key: `${t}-${i}`,
              x: R === 1 ? (F + I) / 2 : F + i * z + (n ? z / 2 : 0),
              y: m + d * e,
            }));
          }),
          V = [
            `M ${f} ${m}`,
            `L ${_} ${m}`,
            `A ${h} ${g} 0 0 1 ${_} ${m + d}`,
            `L ${f} ${m + d}`,
            `A ${h} ${g} 0 0 1 ${f} ${m}`,
            `Z`,
          ].join(` `),
          H = `var(--text-secondary)`,
          U = `${i}-wire-clip`,
          W = `${i}-wire-gradient`,
          G = `${i}-end-gradient`,
          K = n.formatMessage(
            {
              id: `learningBlock.electricalResistanceFactors.visualSummary`,
              defaultMessage: `Uniform wire resistance model. Length is {lengthCount, plural, one {{length} meter} other {{length} meters}}, area is {areaCount, plural, one {{area} square millimeter} other {{area} square millimeters}}, resistivity is {resistivityCount, plural, one {{resistivity} ohm square millimeter per meter} other {{resistivity} ohm square millimeters per meter}}, and resistance is {resistanceCount, plural, one {{resistance} ohm} other {{resistance} ohms}}.`,
            },
            {
              lengthCount: p(a.length, { maximumFractionDigits: 2 }),
              areaCount: p(a.area, { maximumFractionDigits: 2 }),
              resistivityCount: p(a.resistivity, { maximumFractionDigits: 2 }),
              resistanceCount: p(a.resistance, { maximumFractionDigits: 2 }),
              length: P(n, a.length),
              area: P(n, a.area),
              resistivity: P(n, a.resistivity),
              resistance: P(n, a.resistance),
            },
          );
        return (0, D.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${O.width} ${O.height}`,
          role: `img`,
          "aria-label": K,
          className: o
            ? `mx-auto block h-full w-full p-2`
            : `mx-auto block h-full max-h-[250px] w-full max-w-[340px] p-4`,
          children: [
            (0, D.jsxs)(`defs`, {
              children: [
                (0, D.jsxs)(`linearGradient`, {
                  id: W,
                  x1: `0%`,
                  y1: `0%`,
                  x2: `100%`,
                  y2: `100%`,
                  children: [
                    (0, D.jsx)(`stop`, {
                      offset: `0%`,
                      stopColor: `var(--learning-block-accent)`,
                    }),
                    (0, D.jsx)(`stop`, {
                      offset: `100%`,
                      stopColor: `var(--learning-block-accent-surface)`,
                    }),
                  ],
                }),
                (0, D.jsxs)(`radialGradient`, {
                  id: G,
                  cx: `44%`,
                  cy: `38%`,
                  r: `72%`,
                  children: [
                    (0, D.jsx)(`stop`, {
                      offset: `0%`,
                      stopColor: `var(--learning-block-accent)`,
                    }),
                    (0, D.jsx)(`stop`, {
                      offset: `100%`,
                      stopColor: `var(--learning-block-accent-surface)`,
                    }),
                  ],
                }),
                (0, D.jsx)(`clipPath`, {
                  id: U,
                  children: (0, D.jsx)(`path`, { d: V }),
                }),
              ],
            }),
            o
              ? null
              : (0, D.jsxs)(D.Fragment, {
                  children: [
                    (0, D.jsx)(`line`, {
                      x1: f,
                      x2: f + u,
                      y1: m - 22,
                      y2: m - 22,
                      stroke: H,
                      strokeWidth: 1.2,
                    }),
                    (0, D.jsx)(`path`, {
                      d: `M ${f + 5} ${m - 27} L ${f} ${m - 22} L ${f + 5} ${m - 17}`,
                      fill: `none`,
                      stroke: H,
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                      strokeWidth: 1.2,
                    }),
                    (0, D.jsx)(`path`, {
                      d: `M ${f + u - 5} ${m - 27} L ${f + u} ${m - 22} L ${f + u - 5} ${m - 17}`,
                      fill: `none`,
                      stroke: H,
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                      strokeWidth: 1.2,
                    }),
                    (0, D.jsx)(`text`, {
                      x: O.width / 2,
                      y: m - 32,
                      textAnchor: `middle`,
                      fill: `var(--text-primary)`,
                      className: `text-xs font-semibold`,
                      children: `L`,
                    }),
                  ],
                }),
            (0, D.jsxs)(`g`, {
              "aria-hidden": !0,
              children: [
                (0, D.jsx)(`path`, {
                  d: V,
                  fill: `url(#${W})`,
                  stroke: `var(--learning-block-accent)`,
                  strokeOpacity: 0.58,
                  strokeWidth: 1.5,
                }),
                (0, D.jsx)(`g`, {
                  clipPath: `url(#${U})`,
                  children: B.map(({ key: e, x: t, y: n }) =>
                    (0, D.jsx)(
                      `circle`,
                      {
                        cx: t,
                        cy: n,
                        r: C,
                        fill: `var(--learning-block-accent)`,
                        stroke: `var(--learning-block-accent)`,
                        strokeOpacity: 0.88,
                        strokeWidth: 0.7,
                      },
                      e,
                    ),
                  ),
                }),
                (0, D.jsx)(`ellipse`, {
                  cx: f,
                  cy: k,
                  rx: h,
                  ry: g,
                  fill: `var(--learning-block-accent-surface)`,
                  fillOpacity: 0.16,
                  stroke: `var(--learning-block-accent)`,
                  strokeOpacity: 0.34,
                  strokeWidth: 1.2,
                }),
                (0, D.jsx)(`ellipse`, {
                  cx: _,
                  cy: k,
                  rx: h,
                  ry: g,
                  fill: `url(#${G})`,
                  stroke: `var(--learning-block-accent)`,
                  strokeOpacity: 0.68,
                  strokeWidth: 1.4,
                }),
              ],
            }),
            o
              ? null
              : (0, D.jsxs)(D.Fragment, {
                  children: [
                    (0, D.jsx)(`ellipse`, {
                      cx: _,
                      cy: k,
                      rx: Math.max(2.8, h - 2.1),
                      ry: Math.max(4, d / 2 - 3),
                      fill: `var(--text-inverted-static)`,
                      fillOpacity: 0.28,
                      stroke: `var(--text-secondary)`,
                      strokeOpacity: 0.72,
                      strokeDasharray: `2 2`,
                      strokeWidth: 1,
                    }),
                    (0, D.jsx)(`line`, {
                      x1: v,
                      x2: y,
                      y1: k,
                      y2: k,
                      stroke: H,
                      strokeWidth: 1.1,
                    }),
                    (0, D.jsx)(`text`, {
                      x: b,
                      y: 112,
                      fill: `var(--text-primary)`,
                      className: `text-xs font-semibold`,
                      children: `A`,
                    }),
                    (0, D.jsx)(`text`, {
                      x: O.width / 2,
                      y: 188,
                      textAnchor: `middle`,
                      fill: `var(--text-primary)`,
                      className: `text-xs font-semibold`,
                      children: `R = ${P(n, a.resistance)} Ω`,
                    }),
                    (0, D.jsx)(`text`, {
                      x: O.width / 2,
                      y: 205,
                      textAnchor: `middle`,
                      fill: `var(--text-secondary)`,
                      className: `text-xs`,
                      children: `ρ = ${P(n, a.resistivity)} Ω mm²/m`,
                    }),
                  ],
                }),
          ],
        });
      }));
  }))();
}
R();
export {
  F as ElectricalResistanceFactorsCaption,
  I as ElectricalResistanceFactorsControls,
  L as ElectricalResistanceFactorsVisualization,
};
//# sourceMappingURL=visualization-f25cf406bf12.js.map
