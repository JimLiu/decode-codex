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
import { i as m, r as ee } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as h,
  i as g,
  n as _,
  o as v,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as y, t as b } from "./type-b20da9986277.js";
var x, S, C, w, T, E, te, D, O, k, A, j, M, N, ne, P;
function re() {
  return (re = e(() => {
    (_(),
      b(),
      (x = y.parameters.initialConcentrationMolesPerLiter),
      (S = y.parameters.initialVolumeLiters),
      (C = y.parameters.waterAddedLiters),
      (w = { baseMin: 0.1, baseMax: 3, step: 0.1 }),
      (T = { baseMin: 0.5, baseMax: 5, step: 0.5 }),
      (E = { baseMin: 0, baseMax: 5, step: 0.5 }),
      (te = S.max + C.max),
      (D = x.max * S.max),
      (O = (e, t) => e.toFixed(t).replace(/\.?0+$/, ``)),
      (k = (e, t = 2) => {
        if (!Number.isFinite(e) || e === 0) return `0`;
        let n = Math.abs(e);
        if (n >= 0.01 && n < 1e4) return O(e, t);
        let [r, i] = e.toExponential(2).split(`e`);
        return `${O(Number(r), 2)}e${Number(i)}`;
      }),
      (A = (e) => {
        let t = k(e),
          n = t.match(/^(.+)e(-?\d+)$/);
        return n ? `${n[1]}\\times10^{${n[2]}}` : t;
      }),
      (j = (e) => {
        let t = Math.min(Math.max(e, w.baseMin), w.baseMax),
          n = Math.log10(w.baseMin),
          r = Math.log10(w.baseMax);
        return 0.2 + ((Math.log10(t) - n) / (r - n)) * 0.5;
      }),
      (M = (e, t) =>
        !Number.isFinite(e) || t <= 0 ? 0 : Math.min(Math.max(e / t, 0), 1)),
      (N = (e) => M(e, te)),
      (ne = (e) => {
        let t = M(e, D);
        return t === 0 ? 0 : Math.max(1, Math.ceil(t * 18));
      }),
      (P = (e) => {
        let t = g(e.initialConcentrationMolesPerLiter, x),
          n = g(e.initialVolumeLiters, S),
          r = g(e.waterAddedLiters, C),
          i = n + r,
          a = t * n;
        return {
          initialConcentrationMolesPerLiter: t,
          initialVolumeLiters: n,
          waterAddedLiters: r,
          v2: i,
          m2: a / i,
          soluteMoles: a,
          dilutionRatio: n / i,
        };
      }));
  }))();
}
var ie, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, ae, oe, Z, Q, $, se, ce;
function le() {
  return (le = e(() => {
    (s(),
      (ie = i()),
      n(),
      _(),
      f(),
      c(),
      m(),
      re(),
      (F = a()),
      (I = 400),
      (L = 272),
      (R = 200),
      (z = 96),
      (B = 40),
      (V = 264),
      (H = 88),
      (U = 312),
      (W = 128),
      (G = 112),
      (K = 232),
      (q = [
        [0.13, 0.15],
        [0.35, 0.1],
        [0.63, 0.18],
        [0.84, 0.09],
        [0.22, 0.34],
        [0.51, 0.31],
        [0.77, 0.4],
        [0.1, 0.54],
        [0.38, 0.51],
        [0.66, 0.58],
        [0.88, 0.55],
        [0.25, 0.7],
        [0.53, 0.75],
        [0.8, 0.72],
        [0.12, 0.88],
        [0.4, 0.91],
        [0.68, 0.87],
        [0.9, 0.92],
      ]),
      (J = `color-mix(in srgb, var(--text-primary) 42%, transparent)`),
      (Y = `color-mix(in srgb, var(--learning-block-accent) 68%, var(--text-primary))`),
      (X = (e) =>
        `M ${e + 6} 56 L ${e + 11} 187 Q ${e + 13} ${R} ${e + z / 2} ${R} Q ${e + z - 13} ${R} ${e + z - 11} 187 L ${e + z - 6} 56`),
      (ae = (e) =>
        `M ${e + 4} 56 A 44 10 0 1 0 ${e + z - 4} 56 A 44 10 0 1 0 ${e + 4} 56 Z M ${e + 6} 56 A 42 8 0 1 0 ${e + z - 6} 56 A 42 8 0 1 0 ${e + 6} 56 Z`),
      (oe = (e) =>
        `${X(e)} Z M ${e + 8} 58 L ${e + 13} 187 Q ${e + 15} 198 ${e + z / 2} 198 Q ${e + z - 15} 198 ${e + z - 13} 187 L ${e + z - 8} 58 Z`),
      (Z = ({
        className: e,
        color: t = `var(--text-primary)`,
        height: n,
        text: r,
        width: i,
        x: a,
        y: o,
      }) =>
        (0, F.jsx)(`foreignObject`, {
          x: a,
          y: o,
          width: i,
          height: n,
          children: (0, F.jsx)(`div`, {
            className: e,
            dir: `auto`,
            style: {
              alignItems: `center`,
              color: t,
              display: `flex`,
              height: `100%`,
              justifyContent: `center`,
              overflowWrap: `anywhere`,
              textAlign: `center`,
              width: `100%`,
            },
            children: r,
          }),
        })),
      (Q = ({
        clipId: e,
        concentrationOpacity: t,
        fillHeight: n,
        gradientId: r,
        particleCount: i,
        particleRadius: a,
        x: o,
      }) => {
        let s = R - n;
        return (0, F.jsxs)(`g`, {
          children: [
            (0, F.jsxs)(`defs`, {
              children: [
                (0, F.jsx)(`clipPath`, {
                  id: e,
                  children: (0, F.jsx)(`path`, { d: X(o) }),
                }),
                (0, F.jsx)(`clipPath`, {
                  id: `${e}-liquid`,
                  children: (0, F.jsx)(`rect`, {
                    x: o + 11,
                    y: s - 7,
                    width: 74,
                    height: n + 11,
                  }),
                }),
                (0, F.jsxs)(`linearGradient`, {
                  id: r,
                  x1: `0%`,
                  y1: `0%`,
                  x2: `0%`,
                  y2: `100%`,
                  children: [
                    (0, F.jsx)(`stop`, {
                      offset: `0%`,
                      stopColor: `var(--learning-block-accent)`,
                      stopOpacity: t * 0.72,
                    }),
                    (0, F.jsx)(`stop`, {
                      offset: `100%`,
                      stopColor: `var(--learning-block-accent)`,
                      stopOpacity: t,
                    }),
                  ],
                }),
              ],
            }),
            (0, F.jsxs)(`g`, {
              clipPath: `url(#${e})`,
              children: [
                (0, F.jsx)(`rect`, {
                  x: o + 11,
                  y: s,
                  width: 74,
                  height: n + 4,
                  fill: `url(#${r})`,
                }),
                (0, F.jsx)(`ellipse`, {
                  cx: o + z / 2,
                  cy: s,
                  rx: 37,
                  ry: `7`,
                  fill: `var(--learning-block-accent)`,
                  opacity: t * 0.9,
                }),
                (0, F.jsx)(`g`, {
                  clipPath: `url(#${e}-liquid)`,
                  children: q.slice(0, i).map(([e, t], r) =>
                    (0, F.jsx)(
                      `circle`,
                      {
                        cx: o + 16 + e * 64,
                        cy: s + a + t * Math.max(n - a * 2, 0),
                        r: a,
                        fill: Y,
                      },
                      `solute-${r}`,
                    ),
                  ),
                }),
              ],
            }),
            (0, F.jsx)(`path`, { d: oe(o), fill: J, fillRule: `evenodd` }),
            (0, F.jsx)(`path`, { d: ae(o), fill: J, fillRule: `evenodd` }),
          ],
        });
      }),
      ($ = ({ values: e, valuesVersion: n, setValues: r }) => {
        "use forget";
        let i = P(e),
          { inputSelectorProps: a } = h({
            allowed: x,
            control: w,
            value: i.initialConcentrationMolesPerLiter,
            valuesVersion: n,
            onChange: (e) =>
              r(
                {
                  initialConcentrationMolesPerLiter: e,
                  initialVolumeLiters: i.initialVolumeLiters,
                  waterAddedLiters: i.waterAddedLiters,
                },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
          }),
          { inputSelectorProps: s } = h({
            allowed: S,
            control: T,
            value: i.initialVolumeLiters,
            valuesVersion: n,
            onChange: (e) =>
              r(
                {
                  initialConcentrationMolesPerLiter:
                    i.initialConcentrationMolesPerLiter,
                  initialVolumeLiters: e,
                  waterAddedLiters: i.waterAddedLiters,
                },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
          }),
          { inputSelectorProps: c } = h({
            allowed: C,
            control: E,
            value: i.waterAddedLiters,
            valuesVersion: n,
            onChange: (e) =>
              r(
                {
                  initialConcentrationMolesPerLiter:
                    i.initialConcentrationMolesPerLiter,
                  initialVolumeLiters: i.initialVolumeLiters,
                  waterAddedLiters: e,
                },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
          });
        return (0, F.jsx)(u, {
          screenReaderContent: (0, F.jsx)(t, {
            id: `learningBlock.solutionDilution.controlsDescription`,
            defaultMessage: `Set the initial molarity, initial solution volume, and volume of water added. Volumes use {volumeUnit}. The final molarity is calculated while the amount of solute stays constant.`,
            values: { volumeUnit: `L` },
          }),
          children: (0, F.jsx)(p, {
            inputs: [
              { variable: `M_1`, unit: `mol/L`, ...a },
              { variable: `V_1`, unit: `L`, ...s },
              { variable: `V_{water}`, unit: `L`, ...c },
            ],
          }),
        });
      }),
      (se = ({ values: e }) => {
        "use forget";
        let t = P(e),
          n = `M_2=${A(t.initialConcentrationMolesPerLiter)}\\times\\frac{${A(t.initialVolumeLiters)}}{${A(t.v2)}}=${A(t.m2)}\\,\\mathrm{mol/L}`;
        return (0, F.jsx)(d, {
          children: (0, F.jsx)(l, { content: n, format: `katex` }),
        });
      }),
      (ce = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, ie.useId)().replace(/:/g, ``),
          a = t === `thumbnail`,
          { safeValue: o } = v({
            allowed: x,
            control: w,
            value: e.initialConcentrationMolesPerLiter,
          }),
          { safeValue: s } = v({
            allowed: S,
            control: T,
            value: e.initialVolumeLiters,
          }),
          { safeValue: c } = v({
            allowed: C,
            control: E,
            value: e.waterAddedLiters,
          }),
          l = P({
            initialConcentrationMolesPerLiter: o,
            initialVolumeLiters: s,
            waterAddedLiters: c,
          }),
          u = W * N(l.initialVolumeLiters),
          d = W * N(l.v2),
          f = j(l.initialConcentrationMolesPerLiter),
          p = j(l.m2),
          m = ne(l.soluteMoles),
          h = n.formatMessage({
            id: `learningBlock.solutionDilution.initialSolution`,
            defaultMessage: `Initial`,
          }),
          g = n.formatMessage({
            id: `learningBlock.solutionDilution.finalSolution`,
            defaultMessage: `Final`,
          }),
          _ =
            l.waterAddedLiters === 0
              ? n.formatMessage({
                  id: `learningBlock.solutionDilution.noWaterAdded`,
                  defaultMessage: `No water added`,
                })
              : n.formatMessage(
                  {
                    id: `learningBlock.solutionDilution.addWater`,
                    defaultMessage: `Add water to {volume} {volumeUnit}`,
                  },
                  { volume: k(l.v2), volumeUnit: `L` },
                ),
          y = {
            initialConcentrationMolesPerLiter: k(
              l.initialConcentrationMolesPerLiter,
            ),
            m2: k(l.m2),
            molarityUnit: `mol/L`,
            initialVolumeLiters: k(l.initialVolumeLiters),
            v2: k(l.v2),
            volumeUnit: `L`,
          },
          b =
            l.waterAddedLiters === 0
              ? n.formatMessage(
                  {
                    id: `learningBlock.solutionDilution.visualizationDescriptionNoWater`,
                    defaultMessage: `Schematic solution dilution diagram. The initial and final solutions are both {initialConcentrationMolesPerLiter} {molarityUnit} at {initialVolumeLiters} {volumeUnit}. Their liquid heights are equal on a fixed volume scale. Both beakers contain the same amount of solute, represented by matching solute particles.`,
                  },
                  y,
                )
              : n.formatMessage(
                  {
                    id: `learningBlock.solutionDilution.visualizationDescription`,
                    defaultMessage: `Schematic solution dilution diagram. The initial solution is {initialConcentrationMolesPerLiter} {molarityUnit} at {initialVolumeLiters} {volumeUnit}. Water is added until the total solution volume is {v2} {volumeUnit}, giving a final molarity of {m2} {molarityUnit}. The liquid heights use the same fixed volume scale. Both beakers contain the same amount of solute, represented by matching solute particles.`,
                  },
                  y,
                );
        return (0, F.jsx)(`div`, {
          className: `grid h-full w-full place-items-center`,
          children: (0, F.jsxs)(`svg`, {
            role: `img`,
            "aria-label": b,
            viewBox: a ? `24 32 352 192` : `0 0 ${I} ${L}`,
            preserveAspectRatio: `xMidYMid meet`,
            className: a
              ? `h-full max-h-[96px] w-full max-w-[160px]`
              : `h-full max-h-[288px] w-full max-w-[432px] p-6`,
            children: [
              a
                ? null
                : (0, F.jsxs)(F.Fragment, {
                    children: [
                      (0, F.jsx)(Z, {
                        x: 44,
                        y: 0,
                        width: 88,
                        height: 40,
                        className: `text-xs font-semibold`,
                        text: h,
                      }),
                      (0, F.jsx)(Z, {
                        x: 268,
                        y: 0,
                        width: 88,
                        height: 40,
                        className: `text-xs font-semibold`,
                        text: g,
                      }),
                    ],
                  }),
              (0, F.jsx)(Q, {
                x: B,
                clipId: `${i}-initial-clip`,
                gradientId: `${i}-initial-fluid`,
                fillHeight: u,
                concentrationOpacity: f,
                particleCount: m,
                particleRadius: a ? 2.4 : 2.8,
              }),
              (0, F.jsx)(Q, {
                x: V,
                clipId: `${i}-final-clip`,
                gradientId: `${i}-final-fluid`,
                fillHeight: d,
                concentrationOpacity: p,
                particleCount: m,
                particleRadius: a ? 2.4 : 2.8,
              }),
              (0, F.jsx)(ee, {
                from: { x: 152, y: G },
                to: { x: 248, y: G },
                variant: `roundedArrowAccent`,
              }),
              l.waterAddedLiters > 0
                ? (0, F.jsx)(`path`, {
                    d: `M 198 60 C 188 74 184 81 184 88 C 184 97 191 104 200 104 C 209 104 216 97 216 88 C 216 81 212 74 202 60 C 201 58 199 58 198 60 Z`,
                    fill: `var(--learning-block-accent)`,
                    opacity: `0.72`,
                  })
                : null,
              a
                ? null
                : (0, F.jsxs)(F.Fragment, {
                    children: [
                      (0, F.jsx)(Z, {
                        x: 148,
                        y: 124,
                        width: 104,
                        height: 56,
                        className: `text-xs`,
                        color: `var(--text-secondary)`,
                        text: _,
                      }),
                      (0, F.jsx)(`text`, {
                        x: H,
                        y: K,
                        textAnchor: `middle`,
                        fill: `var(--text-primary)`,
                        className: `text-xs font-semibold`,
                        children: `M₁ = ${k(l.initialConcentrationMolesPerLiter)} mol/L`,
                      }),
                      (0, F.jsx)(`text`, {
                        x: U,
                        y: K,
                        textAnchor: `middle`,
                        fill: `var(--text-primary)`,
                        className: `text-xs font-semibold`,
                        children: `M₂ = ${k(l.m2)} mol/L`,
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
le();
export {
  se as SolutionDilutionCaption,
  $ as SolutionDilutionControls,
  ce as SolutionDilutionVisualization,
};
//# sourceMappingURL=visualization-f25fb84251d2.js.map
