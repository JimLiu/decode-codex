import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import {
  i as d,
  o as f,
  r as p,
  t as m,
} from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { n as _, t as v } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as y,
  i as b,
  n as x,
  r as S,
  t as C,
} from "./model-df6cdf0cba2f.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (o(),
      n(),
      s(),
      h(),
      _(),
      d(),
      b(),
      (w = i()),
      (T = 360),
      (E = 272),
      (D = { x: 102, y: 24, width: 156, height: 218 }),
      (O = D.y + 214),
      (k = 52),
      (A = 68),
      (j = O - k - A),
      (M = 36),
      (N = `color-mix(in srgb, var(--text-primary) 8%, transparent)`),
      (P = `color-mix(in srgb, var(--text-primary) 14%, transparent)`),
      (F = `color-mix(in srgb, var(--text-primary) 34%, transparent)`),
      (I = `color-mix(in srgb, var(--text-primary) 22%, transparent)`),
      (L = (e, t, n = 2) =>
        m(e, t, { maximumFractionDigits: n, useGrouping: !1 })),
      (R = (e, t, n) => (e - t) / (n - t)),
      (z = (e) => e - Math.floor(e)),
      (B = (e) => z(Math.sin(e * 12.9898) * 43758.5453)),
      (V = (e) => {
        let t = [];
        for (let n = 0; n < e; n += 1) {
          let r = { xRatio: 0.5, yRatio: 0.5 },
            i = -1;
          for (let a = 0; a < 18; a += 1) {
            let o = e * 101 + n * 37 + a * 13,
              s = {
                xRatio: 0.03 + B(o) * 0.94,
                yRatio: 0.03 + B(o + 0.5) * 0.94,
              },
              c = t.reduce((e, t) => {
                let n = s.xRatio - t.xRatio,
                  r = s.yRatio - t.yRatio;
                return Math.min(e, n * n + r * r);
              }, 1 / 0);
            c > i && ((r = s), (i = c));
          }
          t.push(r);
        }
        return t;
      }),
      (H = `M 12 20 C 12 10 132 10 144 20 L 144 186 C 144 205 131 214 78 214 C 25 214 12 205 12 186 Z`),
      (U = `M 8 20 C 8 6 136 6 148 20 C 136 30 20 30 8 20 Z`),
      (W = ({ values: e }) => {
        let t = r(),
          n = S(e),
          i = `M=\\frac{${v(L(t, n.moles))}\\,\\mathrm{mol}}{${v(L(t, n.volumeLiters))}\\,\\mathrm{L}}=${v(L(t, n.molarity))}\\,\\mathrm{mol/L}`;
        return (0, w.jsx)(u, {
          children: (0, w.jsx)(c, { content: i, format: `katex` }),
        });
      }),
      (G = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = y(e);
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.molarityMolesPerLiter.controlsDescription`,
            defaultMessage: `Moles of solute and liters of solution update molarity. More moles at the same volume raise molarity. More solution volume at the same moles lowers molarity.`,
          }),
          children: (0, w.jsx)(g, {
            inputs: [
              {
                variable: C.variable,
                unit: C.unit,
                min: C.min,
                max: C.max,
                step: C.step,
                value: o.moles,
                ...p(i),
                onChange: (e) =>
                  n(
                    y({ ...o, moles: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: x.variable,
                unit: x.unit,
                min: x.min,
                max: x.max,
                step: x.step,
                value: o.volumeLiters,
                ...p(i),
                onChange: (e) =>
                  n(
                    y({ ...o, volumeLiters: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (K = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = S(e),
          a = t === `thumbnail`,
          o = R(i.volumeLiters, x.min, x.max),
          s = R(i.moles, C.min, C.max),
          c = R(i.molarity, C.min / x.max, C.max / x.min),
          l = A + o * j,
          u = O - l,
          d = Math.max(1, Math.round(s * M)),
          p = V(d),
          m = a ? 4.2 : 3.8,
          h = n.formatMessage(
            {
              id: `learningBlock.molarityMolesPerLiter.visualizationDescription`,
              defaultMessage: `Molarity visualization. A beaker shows {molesCount, plural, one {{moles} mole} other {{moles} moles}} of solute in {litersCount, plural, one {{liters} liter} other {{liters} liters}} of solution, giving {molarityCount, plural, one {{molarity} mole per liter} other {{molarity} moles per liter}}.`,
            },
            {
              molesCount: f(i.moles, { maximumFractionDigits: 2 }),
              litersCount: f(i.volumeLiters, { maximumFractionDigits: 2 }),
              molarityCount: f(i.molarity, { maximumFractionDigits: 2 }),
              moles: L(n, i.moles),
              liters: L(n, i.volumeLiters),
              molarity: L(n, i.molarity),
            },
          );
        return (0, w.jsx)(`div`, {
          role: `img`,
          "aria-label": h,
          className: `grid h-full w-full place-items-center`,
          children: (0, w.jsxs)(`svg`, {
            className: `h-full w-full ${a ? `max-h-[80px] max-w-[80px]` : `max-h-[272px] max-w-[360px]`}`,
            viewBox: `0 0 ${T} ${E}`,
            preserveAspectRatio: `xMidYMid meet`,
            "aria-hidden": !0,
            children: [
              (0, w.jsxs)(`defs`, {
                children: [
                  (0, w.jsxs)(`linearGradient`, {
                    id: `molarity-fluid`,
                    x1: `0%`,
                    y1: `0%`,
                    x2: `0%`,
                    y2: `100%`,
                    children: [
                      (0, w.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: `var(--learning-block-accent)`,
                        stopOpacity: 0.22 + c * 0.18,
                      }),
                      (0, w.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: `var(--learning-block-accent)`,
                        stopOpacity: 0.44 + c * 0.24,
                      }),
                    ],
                  }),
                  (0, w.jsxs)(`linearGradient`, {
                    id: `molarity-glass`,
                    x1: `0%`,
                    y1: `0%`,
                    x2: `100%`,
                    y2: `0%`,
                    children: [
                      (0, w.jsx)(`stop`, { offset: `0%`, stopColor: N }),
                      (0, w.jsx)(`stop`, { offset: `48%`, stopColor: P }),
                      (0, w.jsx)(`stop`, { offset: `100%`, stopColor: N }),
                    ],
                  }),
                  (0, w.jsx)(`clipPath`, {
                    id: `molarity-beaker-clip`,
                    children: (0, w.jsx)(`path`, {
                      d: H,
                      transform: `translate(${D.x} ${D.y})`,
                    }),
                  }),
                ],
              }),
              (0, w.jsx)(`ellipse`, {
                cx: D.x + D.width / 2,
                cy: `246`,
                rx: `92`,
                ry: `13`,
                fill: N,
              }),
              (0, w.jsxs)(`g`, {
                clipPath: `url(#molarity-beaker-clip)`,
                children: [
                  (0, w.jsx)(`rect`, {
                    x: D.x + 12,
                    y: u,
                    width: D.width - 24,
                    height: O - u + 6,
                    fill: `url(#molarity-fluid)`,
                  }),
                  (0, w.jsx)(`ellipse`, {
                    cx: D.x + D.width / 2,
                    cy: u,
                    rx: `66`,
                    ry: `10`,
                    fill: `var(--learning-block-accent)`,
                    opacity: 0.3 + c * 0.22,
                  }),
                  p.map(({ xRatio: e, yRatio: t }, n) =>
                    (0, w.jsx)(
                      `circle`,
                      {
                        cx: D.x + 15 + e * (D.width - 30),
                        cy: u + 8 + t * Math.max(l - 8, 10),
                        r: m,
                        fill: `var(--learning-block-accent)`,
                        opacity: 0.66 + c * 0.18,
                        stroke: I,
                        strokeWidth: `0.7`,
                      },
                      `molarity-particle-${n}`,
                    ),
                  ),
                ],
              }),
              (0, w.jsx)(`path`, {
                d: H,
                transform: `translate(${D.x} ${D.y})`,
                fill: `url(#molarity-glass)`,
                fillOpacity: `0.4`,
                stroke: F,
                strokeWidth: `2`,
              }),
              (0, w.jsx)(`path`, {
                d: U,
                transform: `translate(${D.x} ${D.y})`,
                fill: `none`,
                stroke: F,
                strokeWidth: `2`,
              }),
            ],
          }),
        });
      }));
  }))();
}
q();
export {
  W as MolarityMolesPerLiterCaption,
  G as MolarityMolesPerLiterControls,
  K as MolarityMolesPerLiterVisualization,
};
//# sourceMappingURL=visualization-a2e9dc40b998.js.map
