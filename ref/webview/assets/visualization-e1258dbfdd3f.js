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
  t as ee,
} from "./control-panel-8a714d48e044.js";
import { o as te, r as ne } from "./input-selector-0899bf1ff342.js";
import { r as u, t as re } from "./input-selector-group-55b516b8b3e2.js";
import { i as ie, r as d } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as f,
  o as p,
  s as m,
  u as h,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as g, t as _ } from "./type-9e89df8b418e.js";
var v, y, b, x;
function S() {
  return (S = e(() => {
    (_(),
      (v = g.parameters.initial_example.allowedValues),
      (y = {
        methane: {
          formula: `CH₄`,
          forces: [`dispersion`],
          boilingPointCelsius: -162,
        },
        "hydrogen chloride": {
          formula: `HCl`,
          forces: [`dispersion`, `dipole`],
          boilingPointCelsius: -85,
        },
        water: {
          formula: `H₂O`,
          forces: [`dispersion`, `dipole`, `hydrogen`],
          boilingPointCelsius: 100,
        },
      }),
      (b = (e) => ({
        initial_example:
          v.find((t) => t === e.initial_example) ??
          g.parameters.initial_example.defaultValue,
      })),
      (x = (e) => {
        let { initial_example: t } = b(e);
        return { example: t, index: v.indexOf(t), ...y[t] };
      }));
  }))();
}
var C,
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
    (o(),
      n(),
      s(),
      te(),
      u(),
      h(),
      ie(),
      S(),
      (C = i()),
      (w = ne([
        { value: 0, label: `CH₄` },
        { value: 1, label: `HCl` },
        { value: 2, label: `H₂O` },
      ])),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-color-secondary)`),
      (D = `var(--learning-block-color-companion)`),
      (O = `var(--learning-block-accent)`),
      (k = `var(--text-primary)`),
      (A = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (j = 600),
      (M = 242),
      (N = {
        dispersion: {
          color: D,
          dashArray: `2 8`,
          opacity: 0.86,
          strokeWidth: 3,
        },
        dipole: { color: E, dashArray: `8 6`, opacity: 0.9, strokeWidth: 3 },
        hydrogen: { color: O, dashArray: `1 7`, opacity: 1, strokeWidth: 4 },
      }),
      (P = (e, t) => {
        switch (t) {
          case `methane`:
            return e.formatMessage({
              id: `learningBlock.intermolecularForces.moleculeMethane`,
              defaultMessage: `Methane`,
            });
          case `hydrogen chloride`:
            return e.formatMessage({
              id: `learningBlock.intermolecularForces.moleculeHcl`,
              defaultMessage: `Hydrogen chloride`,
            });
          case `water`:
            return e.formatMessage({
              id: `learningBlock.intermolecularForces.moleculeWater`,
              defaultMessage: `Water`,
            });
        }
      }),
      (F = (e, t) => {
        switch (t) {
          case `methane`:
            return e.formatMessage({
              id: `learningBlock.intermolecularForces.attractionTemporary`,
              defaultMessage: `temporary dipoles`,
            });
          case `hydrogen chloride`:
            return e.formatMessage({
              id: `learningBlock.intermolecularForces.attractionPermanent`,
              defaultMessage: `permanent dipoles`,
            });
          case `water`:
            return e.formatMessage({
              id: `learningBlock.intermolecularForces.attractionHydrogen`,
              defaultMessage: `O–H⋯O hydrogen bond`,
            });
        }
      }),
      (I = (e, t) => {
        switch (t) {
          case `dispersion`:
            return e.formatMessage({
              id: `learningBlock.intermolecularForces.forceDispersion`,
              defaultMessage: `London dispersion`,
            });
          case `dipole`:
            return e.formatMessage({
              id: `learningBlock.intermolecularForces.forceDipole`,
              defaultMessage: `dipole–dipole`,
            });
          case `hydrogen`:
            return e.formatMessage({
              id: `learningBlock.intermolecularForces.forceHydrogen`,
              defaultMessage: `hydrogen bonding`,
            });
        }
      }),
      (L = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 0, useGrouping: !1 })),
      (R = ({ x: e, y: t, radius: n, fill: r }) =>
        (0, C.jsx)(`circle`, {
          cx: e,
          cy: t,
          r: n,
          fill: r,
          fillOpacity: 0.2,
          stroke: r,
          strokeOpacity: 0.86,
          strokeWidth: 2,
        })),
      (z = ({ x: e, y: t, children: n }) =>
        (0, C.jsx)(p, {
          ...f,
          "aria-hidden": !0,
          bodyHeight: 18,
          className: `pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2`,
          contentClassName: `text-token-text-primary text-xs font-semibold`,
          fill: A,
          paddingX: 2,
          style: { left: `${(e / j) * 100}%`, top: `${(t / M) * 100}%` },
          children: n,
        })),
      (B = ({ x: e, y: t, sign: n }) =>
        (0, C.jsx)(m, {
          ...f,
          "aria-hidden": !0,
          bodyHeight: 18,
          className: `pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2`,
          contentClassName: `text-token-text-secondary text-xs font-semibold`,
          fill: A,
          latex: n === `+` ? `\\delta^+` : `\\delta^-`,
          paddingX: 2,
          style: { left: `${(e / j) * 100}%`, top: `${(t / M) * 100}%` },
        })),
      (V = ({ forces: e, fromX: t, toX: n, y: r }) =>
        (0, C.jsx)(C.Fragment, {
          children: e.map((i, a) => {
            let o = N[i],
              s = (e.length - a - 1) * 12;
            return (0, C.jsx)(
              d,
              {
                from: { x: t, y: r + s },
                to: { x: n, y: r + s },
                variant: `guideDashed`,
                color: o.color,
                dashArray: o.dashArray,
                opacity: o.opacity,
                strokeWidth: o.strokeWidth,
              },
              i,
            );
          }),
        })),
      (H = () => {
        let e = [154, 446];
        return (0, C.jsxs)(C.Fragment, {
          children: [
            (0, C.jsxs)(`svg`, {
              "aria-hidden": `true`,
              viewBox: `0 0 600 242`,
              className: `h-full w-full`,
              children: [
                e.map((e) =>
                  (0, C.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, C.jsx)(`ellipse`, {
                          cx: e,
                          cy: 126,
                          rx: 112,
                          ry: 88,
                          fill: A,
                          stroke: D,
                          strokeOpacity: 0.44,
                          strokeWidth: 2,
                        }),
                        (0, C.jsx)(`ellipse`, {
                          cx: e + 30,
                          cy: 126,
                          rx: 66,
                          ry: 76,
                          fill: D,
                          fillOpacity: 0.13,
                        }),
                        (0, C.jsx)(d, {
                          from: { x: e, y: 126 },
                          to: { x: e - 54, y: 58 },
                          variant: `solidAccent`,
                          color: k,
                          opacity: 0.74,
                          strokeWidth: 3,
                        }),
                        (0, C.jsx)(d, {
                          from: { x: e, y: 126 },
                          to: { x: e + 60, y: 72 },
                          variant: `solidAccent`,
                          color: k,
                          opacity: 0.74,
                          strokeWidth: 3,
                        }),
                        (0, C.jsx)(`path`, {
                          d: `M ${e - 3} 129 L ${e - 43} 194 L ${e - 25} 202 Z`,
                          fill: k,
                          fillOpacity: 0.62,
                        }),
                        (0, C.jsx)(d, {
                          from: { x: e + 5, y: 130 },
                          to: { x: e + 58, y: 201 },
                          variant: `guideDashed`,
                          color: k,
                          dashArray: `4 5`,
                          opacity: 0.7,
                          strokeWidth: 3,
                        }),
                        (0, C.jsx)(R, { x: e, y: 126, radius: 23, fill: T }),
                        (0, C.jsx)(R, {
                          x: e - 54,
                          y: 58,
                          radius: 15,
                          fill: D,
                        }),
                        (0, C.jsx)(R, {
                          x: e + 60,
                          y: 72,
                          radius: 15,
                          fill: D,
                        }),
                        (0, C.jsx)(R, {
                          x: e - 38,
                          y: 201,
                          radius: 15,
                          fill: D,
                        }),
                        (0, C.jsx)(R, {
                          x: e + 61,
                          y: 206,
                          radius: 15,
                          fill: D,
                        }),
                      ],
                    },
                    e,
                  ),
                ),
                (0, C.jsx)(V, {
                  forces: [`dispersion`],
                  fromX: 266,
                  toX: 334,
                  y: 126,
                }),
              ],
            }),
            e.map((e) => (0, C.jsx)(z, { x: e, y: 126, children: `C` }, e)),
            (0, C.jsx)(B, { x: 67, y: 126, sign: `+` }),
            (0, C.jsx)(B, { x: 240, y: 99, sign: `-` }),
            (0, C.jsx)(B, { x: 360, y: 99, sign: `+` }),
            (0, C.jsx)(B, { x: 533, y: 126, sign: `-` }),
          ],
        });
      }),
      (U = () =>
        (0, C.jsxs)(C.Fragment, {
          children: [
            (0, C.jsxs)(`svg`, {
              "aria-hidden": `true`,
              viewBox: `0 0 600 242`,
              className: `h-full w-full`,
              children: [
                (0, C.jsx)(d, {
                  from: { x: 80, y: 116 },
                  to: { x: 214, y: 116 },
                  variant: `solidAccent`,
                  color: k,
                  opacity: 0.74,
                  strokeWidth: 3,
                }),
                (0, C.jsx)(d, {
                  from: { x: 386, y: 116 },
                  to: { x: 520, y: 116 },
                  variant: `solidAccent`,
                  color: k,
                  opacity: 0.74,
                  strokeWidth: 3,
                }),
                (0, C.jsx)(V, {
                  forces: [`dispersion`, `dipole`],
                  fromX: 252,
                  toX: 368,
                  y: 116,
                }),
                (0, C.jsx)(R, { x: 78, y: 116, radius: 23, fill: D }),
                (0, C.jsx)(R, { x: 214, y: 116, radius: 40, fill: E }),
                (0, C.jsx)(R, { x: 386, y: 116, radius: 23, fill: D }),
                (0, C.jsx)(R, { x: 522, y: 116, radius: 40, fill: E }),
              ],
            }),
            (0, C.jsx)(z, { x: 78, y: 116, children: `H` }),
            (0, C.jsx)(z, { x: 214, y: 116, children: `Cl` }),
            (0, C.jsx)(z, { x: 386, y: 116, children: `H` }),
            (0, C.jsx)(z, { x: 522, y: 116, children: `Cl` }),
            (0, C.jsx)(B, { x: 78, y: 72, sign: `+` }),
            (0, C.jsx)(B, { x: 214, y: 53, sign: `-` }),
            (0, C.jsx)(B, { x: 386, y: 72, sign: `+` }),
            (0, C.jsx)(B, { x: 522, y: 53, sign: `-` }),
          ],
        })),
      (W = () =>
        (0, C.jsxs)(C.Fragment, {
          children: [
            (0, C.jsxs)(`svg`, {
              "aria-hidden": `true`,
              viewBox: `0 0 600 242`,
              className: `h-full w-full`,
              children: [
                (0, C.jsx)(d, {
                  from: { x: 134, y: 137 },
                  to: { x: 226, y: 116 },
                  variant: `solidAccent`,
                  color: k,
                  opacity: 0.74,
                  strokeWidth: 3,
                }),
                (0, C.jsx)(d, {
                  from: { x: 134, y: 137 },
                  to: { x: 91, y: 56 },
                  variant: `solidAccent`,
                  color: k,
                  opacity: 0.74,
                  strokeWidth: 3,
                }),
                (0, C.jsx)(d, {
                  from: { x: 394, y: 116 },
                  to: { x: 486, y: 87 },
                  variant: `solidAccent`,
                  color: k,
                  opacity: 0.74,
                  strokeWidth: 3,
                }),
                (0, C.jsx)(d, {
                  from: { x: 394, y: 116 },
                  to: { x: 401, y: 208 },
                  variant: `solidAccent`,
                  color: k,
                  opacity: 0.74,
                  strokeWidth: 3,
                }),
                (0, C.jsx)(V, {
                  forces: [`dispersion`, `dipole`, `hydrogen`],
                  fromX: 246,
                  toX: 355,
                  y: 116,
                }),
                (0, C.jsx)(`circle`, {
                  cx: 365,
                  cy: 104,
                  r: 3.5,
                  fill: k,
                  opacity: 0.7,
                }),
                (0, C.jsx)(`circle`, {
                  cx: 365,
                  cy: 128,
                  r: 3.5,
                  fill: k,
                  opacity: 0.7,
                }),
                (0, C.jsx)(R, { x: 134, y: 137, radius: 38, fill: T }),
                (0, C.jsx)(R, { x: 226, y: 116, radius: 20, fill: D }),
                (0, C.jsx)(R, { x: 91, y: 56, radius: 20, fill: D }),
                (0, C.jsx)(R, { x: 394, y: 116, radius: 38, fill: T }),
                (0, C.jsx)(R, { x: 486, y: 87, radius: 20, fill: D }),
                (0, C.jsx)(R, { x: 401, y: 208, radius: 20, fill: D }),
              ],
            }),
            (0, C.jsx)(z, { x: 134, y: 137, children: `O` }),
            (0, C.jsx)(z, { x: 226, y: 116, children: `H` }),
            (0, C.jsx)(z, { x: 394, y: 116, children: `O` }),
            (0, C.jsx)(B, { x: 133, y: 193, sign: `-` }),
            (0, C.jsx)(B, { x: 226, y: 73, sign: `+` }),
            (0, C.jsx)(B, { x: 394, y: 172, sign: `-` }),
            (0, C.jsx)(B, { x: 522, y: 74, sign: `+` }),
          ],
        })),
      (G = ({ state: e }) => {
        switch (e.example) {
          case `methane`:
            return (0, C.jsx)(H, {});
          case `hydrogen chloride`:
            return (0, C.jsx)(U, {});
          case `water`:
            return (0, C.jsx)(W, {});
        }
      }),
      (K = ({ forces: e, y: t }) =>
        (0, C.jsx)(V, { forces: e, fromX: 43, toX: 57, y: t })),
      (q = ({ state: e }) =>
        e.example === `methane`
          ? (0, C.jsxs)(`svg`, {
              "aria-hidden": `true`,
              viewBox: `0 0 100 68`,
              className: `h-full w-full`,
              children: [
                (0, C.jsx)(`ellipse`, {
                  cx: 25,
                  cy: 34,
                  rx: 22,
                  ry: 19,
                  fill: D,
                  fillOpacity: 0.14,
                  stroke: D,
                  strokeWidth: 2,
                }),
                (0, C.jsx)(`ellipse`, {
                  cx: 75,
                  cy: 34,
                  rx: 22,
                  ry: 19,
                  fill: D,
                  fillOpacity: 0.14,
                  stroke: D,
                  strokeWidth: 2,
                }),
                (0, C.jsx)(`circle`, {
                  cx: 28,
                  cy: 34,
                  r: 7,
                  fill: T,
                  fillOpacity: 0.7,
                }),
                (0, C.jsx)(`circle`, {
                  cx: 78,
                  cy: 34,
                  r: 7,
                  fill: T,
                  fillOpacity: 0.7,
                }),
                (0, C.jsx)(K, { forces: e.forces, y: 34 }),
              ],
            })
          : e.example === `hydrogen chloride`
            ? (0, C.jsxs)(`svg`, {
                "aria-hidden": `true`,
                viewBox: `0 0 100 68`,
                className: `h-full w-full`,
                children: [
                  (0, C.jsx)(d, {
                    from: { x: 8, y: 28 },
                    to: { x: 31, y: 28 },
                    variant: `solidAccent`,
                    color: k,
                    strokeWidth: 2,
                  }),
                  (0, C.jsx)(d, {
                    from: { x: 59, y: 28 },
                    to: { x: 84, y: 28 },
                    variant: `solidAccent`,
                    color: k,
                    strokeWidth: 2,
                  }),
                  (0, C.jsx)(K, { forces: e.forces, y: 28 }),
                  (0, C.jsx)(R, { x: 8, y: 28, radius: 6, fill: D }),
                  (0, C.jsx)(R, { x: 31, y: 28, radius: 11, fill: E }),
                  (0, C.jsx)(R, { x: 59, y: 28, radius: 6, fill: D }),
                  (0, C.jsx)(R, { x: 84, y: 28, radius: 11, fill: E }),
                ],
              })
            : (0, C.jsxs)(`svg`, {
                "aria-hidden": `true`,
                viewBox: `0 0 100 68`,
                className: `h-full w-full`,
                children: [
                  (0, C.jsx)(d, {
                    from: { x: 21, y: 39 },
                    to: { x: 38, y: 24 },
                    variant: `solidAccent`,
                    color: k,
                    strokeWidth: 2,
                  }),
                  (0, C.jsx)(d, {
                    from: { x: 21, y: 39 },
                    to: { x: 9, y: 18 },
                    variant: `solidAccent`,
                    color: k,
                    strokeWidth: 2,
                  }),
                  (0, C.jsx)(d, {
                    from: { x: 67, y: 24 },
                    to: { x: 87, y: 17 },
                    variant: `solidAccent`,
                    color: k,
                    strokeWidth: 2,
                  }),
                  (0, C.jsx)(d, {
                    from: { x: 67, y: 24 },
                    to: { x: 70, y: 48 },
                    variant: `solidAccent`,
                    color: k,
                    strokeWidth: 2,
                  }),
                  (0, C.jsx)(K, { forces: e.forces, y: 24 }),
                  (0, C.jsx)(R, { x: 21, y: 39, radius: 10, fill: T }),
                  (0, C.jsx)(R, { x: 38, y: 24, radius: 6, fill: D }),
                  (0, C.jsx)(R, { x: 9, y: 18, radius: 6, fill: D }),
                  (0, C.jsx)(R, { x: 67, y: 24, radius: 10, fill: T }),
                  (0, C.jsx)(R, { x: 87, y: 17, radius: 6, fill: D }),
                  (0, C.jsx)(R, { x: 70, y: 48, radius: 6, fill: D }),
                ],
              })),
      (J = (e, t) => {
        let n = L(e, t.boilingPointCelsius);
        switch (t.example) {
          case `methane`:
            return e.formatMessage(
              {
                id: `learningBlock.intermolecularForces.ariaMethane`,
                defaultMessage: `Two tetrahedral methane molecules show opposite temporary partial charges across the gap. The dotted line is London dispersion; the solid lines are covalent bonds. Methane is easiest to separate in this comparison and boils at {boilingPointCount, plural, one {{boilingPoint} degree Celsius} other {{boilingPoint} degrees Celsius}}.`,
              },
              { boilingPoint: n, boilingPointCount: t.boilingPointCelsius },
            );
          case `hydrogen chloride`:
            return e.formatMessage(
              {
                id: `learningBlock.intermolecularForces.ariaHcl`,
                defaultMessage: `Two hydrogen chloride molecules orient their permanent opposite partial charges across the gap. London dispersion and dipole-dipole attraction are dotted; the solid lines are covalent bonds. Hydrogen chloride is harder to separate and boils at {boilingPointCount, plural, one {{boilingPoint} degree Celsius} other {{boilingPoint} degrees Celsius}}.`,
              },
              { boilingPoint: n, boilingPointCount: t.boilingPointCelsius },
            );
          case `water`:
            return e.formatMessage(
              {
                id: `learningBlock.intermolecularForces.ariaWater`,
                defaultMessage: `Two bent water molecules show an O-H group pointing toward the oxygen of its neighbor. London dispersion, dipole-dipole attraction, and the O-H to O hydrogen bond are dotted; the solid lines are covalent bonds. Water is hardest to separate here and boils at {boilingPointCount, plural, one {{boilingPoint} degree Celsius} other {{boilingPoint} degrees Celsius}}.`,
              },
              { boilingPoint: n, boilingPointCount: t.boilingPointCelsius },
            );
        }
      }),
      (Y = ({ intl: e, forces: t }) =>
        (0, C.jsx)(`div`, {
          className: `flex min-h-[60px] w-full max-w-[620px] flex-wrap content-center items-center justify-center gap-x-3 gap-y-1 text-xs`,
          children: t.map((t) => {
            let n = N[t];
            return (0, C.jsxs)(
              `span`,
              {
                className: `inline-flex items-center gap-1.5`,
                children: [
                  (0, C.jsx)(`svg`, {
                    "aria-hidden": `true`,
                    viewBox: `0 0 30 8`,
                    className: `h-2 w-[30px] shrink-0`,
                    children: (0, C.jsx)(d, {
                      from: { x: 1, y: 4 },
                      to: { x: 29, y: 4 },
                      variant: `guideDashed`,
                      color: n.color,
                      dashArray: n.dashArray,
                      opacity: n.opacity,
                      strokeWidth: n.strokeWidth,
                    }),
                  }),
                  (0, C.jsx)(`span`, {
                    className: `text-token-text-secondary`,
                    children: I(e, t),
                  }),
                ],
              },
              t,
            );
          }),
        })),
      (X = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = x(e),
          a = J(n, i);
        return t === `thumbnail`
          ? (0, C.jsx)(`div`, {
              role: `img`,
              "aria-label": a,
              className: `flex h-full w-full items-center justify-center p-1`,
              children: (0, C.jsx)(q, { state: i }),
            })
          : (0, C.jsxs)(`div`, {
              role: `img`,
              "aria-label": a,
              className: `text-token-text-primary flex h-full min-h-0 w-full flex-col items-center justify-center px-6 pb-6`,
              children: [
                (0, C.jsxs)(`div`, {
                  className: `flex min-h-5 w-full max-w-[620px] flex-wrap items-center justify-center gap-x-2 text-xs`,
                  children: [
                    (0, C.jsx)(`span`, {
                      className: `text-token-text-primary font-semibold`,
                      children: i.formula,
                    }),
                    (0, C.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `text-token-text-tertiary`,
                      children: `·`,
                    }),
                    (0, C.jsx)(`span`, {
                      className: `text-token-text-secondary`,
                      children: F(n, i.example),
                    }),
                  ],
                }),
                (0, C.jsx)(`div`, {
                  className: `relative aspect-[600/242] w-full max-w-[520px]`,
                  children: (0, C.jsx)(G, { state: i }),
                }),
                (0, C.jsx)(Y, { intl: n, forces: i.forces }),
              ],
            });
      }),
      (Z = ({ values: e, setValues: n }) => {
        let i = r(),
          o = x(e);
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.intermolecularForces.controlsDescription`,
            defaultMessage: `Choose a molecule to compare temporary dipoles, permanent dipoles, and hydrogen bonding. London dispersion remains present for every example.`,
          }),
          children: (0, C.jsx)(re, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.intermolecularForces.exampleControl`,
                  defaultMessage: `Molecule`,
                }),
                variableFormat: `text`,
                min: 0,
                max: w.length - 1,
                step: 1,
                value: o.index,
                options: w.map((e, t) => ({ ...e, ariaLabel: P(i, v[t]) })),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.intermolecularForces.exampleControlAria`,
                  defaultMessage: `Choose a molecular example`,
                }),
                onChange: (e) => {
                  let t = v[Math.round(e)] ?? `water`;
                  n(
                    (e) => ({ ...e, initial_example: t }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        let n = r(),
          i = x(e),
          a = L(n, i.boilingPointCelsius);
        return (0, C.jsx)(ee, {
          reserveLines: 3,
          children: (0, C.jsx)(c, {
            children:
              i.example === `methane`
                ? (0, C.jsx)(t, {
                    id: `learningBlock.intermolecularForces.captionMethane`,
                    defaultMessage: `For similar-sized molecules, dispersion alone is weakest: methane separates most easily and boils at {boilingPoint} °C here`,
                    values: { boilingPoint: a },
                  })
                : i.example === `hydrogen chloride`
                  ? (0, C.jsx)(t, {
                      id: `learningBlock.intermolecularForces.captionHcl`,
                      defaultMessage: `Permanent dipoles add attraction: HCl is harder to separate and boils at {boilingPoint} °C here; size also matters`,
                      values: { boilingPoint: a },
                    })
                  : (0, C.jsx)(t, {
                      id: `learningBlock.intermolecularForces.captionWater`,
                      defaultMessage: `O–H⋯O hydrogen bonding adds attraction: water is harder to separate and boils at {boilingPoint} °C here despite its small size`,
                      values: { boilingPoint: a },
                    }),
          }),
        });
      }));
  }))();
}
$();
export {
  Q as IntermolecularForcesCaption,
  Z as IntermolecularForcesControls,
  X as IntermolecularForcesVisualization,
};
//# sourceMappingURL=visualization-e1258dbfdd3f.js.map
