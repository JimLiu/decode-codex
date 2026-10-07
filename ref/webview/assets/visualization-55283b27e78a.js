import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, t as u } from "./learning-block-katex-c3eca68090f3.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./learning-block-image-icon-22e99e57012f.js";
import { n as v, t as y } from "./svg-arrow-110061980a04.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
var S;
function C() {
  return (C = e(() => {
    S =
      `` +
      new URL(
        `image-icon-mitochondrion-v1@3x-3987173fe5d4.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var w;
function T() {
  return (T = e(() => {
    (C(), (w = { mitochondrion: { colorMode: `semantic`, source: S } }));
  }))();
}
var E, D, O;
function k() {
  return (k = e(() => {
    ((E = { min: 1, max: 4, step: 1 }),
      (D = (e) => {
        let t = Number(e.glucose),
          n = Number.isFinite(t)
            ? Math.min(E.max, Math.max(E.min, Math.round(t)))
            : E.min,
          r = n * 6;
        return { glucose: n, oxygen: r, carbonDioxide: r, water: r };
      }),
      (O = (e, { formatNumber: t, energyLatex: n }) =>
        `${e.glucose === 1 ? `` : `${t(e.glucose)}\\,`}\\mathrm{C_6H_{12}O_6} + ${t(e.oxygen)}\\,\\mathrm{O_2} \\rightarrow ${t(e.carbonDioxide)}\\,\\mathrm{CO_2} + ${t(e.water)}\\,\\mathrm{H_2O} + ${n}`));
  }))();
}
var A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (n(),
      a(),
      d(),
      m(),
      b(),
      l(),
      g(),
      v(),
      T(),
      k(),
      (A = i()),
      (j = `var(--learning-block-color-primary)`),
      (M = `var(--learning-block-color-secondary)`),
      (N = `var(--learning-block-color-third)`),
      (P = `var(--learning-block-color-companion)`),
      (F = [1, 2, 3, 4]),
      (I = `clamp(18px, calc((100cqw - 450px) * 0.3 + 18px), 80px)`),
      (L = `clamp(0px, calc((100cqw - 450px) * 0.3), 88px)`),
      (R = ({ color: e }) =>
        (0, A.jsxs)(`span`, {
          "aria-hidden": !0,
          className: `block h-4 w-full min-w-4`,
          children: [
            (0, A.jsx)(`svg`, {
              className: `h-4 w-full @sm:hidden`,
              viewBox: `0 0 22 16`,
              children: (0, A.jsx)(y, {
                anchor: { x: 1, y: 8 },
                toward: { x: 22, y: 8 },
                size: 1,
                minLength: 19,
                maxLength: 19,
                strokeWidth: 2.5,
                color: e,
              }),
            }),
            (0, A.jsx)(`svg`, {
              className: `hidden h-4 w-full @sm:block`,
              viewBox: `0 0 82 16`,
              children: (0, A.jsx)(y, {
                anchor: { x: 1, y: 8 },
                toward: { x: 81, y: 8 },
                size: 1,
                minLength: 78,
                maxLength: 78,
                strokeWidth: 2.5,
                color: e,
              }),
            }),
          ],
        })),
      (z = ({ count: e }) =>
        (0, A.jsx)(`span`, {
          "aria-hidden": !0,
          className: `flex h-3 items-center gap-1 @sm:h-4 @sm:gap-1.5`,
          children: Array.from({ length: e }, (e, t) =>
            (0, A.jsx)(
              `svg`,
              {
                className: `h-3 w-3 @sm:h-4 @sm:w-4`,
                viewBox: `0 0 12 12`,
                children: (0, A.jsx)(`path`, {
                  d: `M6 0.8 10.5 3.4v5.2L6 11.2 1.5 8.6V3.4Z`,
                  fill: j,
                }),
              },
              t,
            ),
          ),
        })),
      (B = ({ groups: e, color: t }) =>
        (0, A.jsx)(`span`, {
          "aria-hidden": !0,
          className: `flex h-3 items-center gap-1 @sm:h-4 @sm:gap-1.5`,
          children: Array.from({ length: e }, (e, n) =>
            (0, A.jsx)(
              `span`,
              {
                className: `grid grid-cols-3 gap-[1px]`,
                children: Array.from({ length: 6 }, (e, n) =>
                  (0, A.jsx)(
                    `span`,
                    {
                      className: `block h-[3px] w-[3px] rounded-full @sm:h-1 @sm:w-1`,
                      style: { backgroundColor: t },
                    },
                    n,
                  ),
                ),
              },
              n,
            ),
          ),
        })),
      (V = ({ glucose: e }) => {
        let t = 0.68 + e * 0.13;
        return (0, A.jsx)(`svg`, {
          "aria-hidden": !0,
          className: `h-4 w-8 @sm:h-5 @sm:w-10`,
          viewBox: `0 0 32 16`,
          children: (0, A.jsxs)(`g`, {
            transform: `translate(16 8) scale(${t}) translate(-16 -8)`,
            children: [
              (0, A.jsx)(`path`, {
                d: `M17.5 1.2 11.4 8.2h4.2l-1 6.5 6.6-8.4h-4.4Z`,
                fill: N,
              }),
              (0, A.jsx)(`path`, {
                d: `M8 4.5 10 5.7M7 11.5l2-1.2M24 4.5l-2 1.2M25 11.5l-2-1.2`,
                fill: `none`,
                stroke: N,
                strokeLinecap: `round`,
                strokeWidth: 1.4,
              }),
            ],
          }),
        });
      }),
      (H = () =>
        (0, A.jsxs)(`div`, {
          className: `flex min-w-0 flex-col items-center justify-center gap-1`,
          children: [
            (0, A.jsx)(`svg`, {
              "aria-hidden": !0,
              className: `h-[98px] w-[96px] @sm:h-[136px] @sm:w-[150px]`,
              viewBox: `0 0 150 120`,
              children: (0, A.jsx)(_, {
                asset: w.mitochondrion,
                x: 23,
                y: 7,
                width: 104,
                height: 106,
              }),
            }),
            (0, A.jsx)(`span`, {
              className: `text-token-text-primary text-center text-xs font-semibold [overflow-wrap:anywhere]`,
              children: (0, A.jsx)(t, {
                id: `learningBlock.cellularRespiration.mitochondrion`,
                defaultMessage: `Mitochondrion`,
              }),
            }),
            (0, A.jsx)(`span`, {
              className: `text-token-text-secondary text-center text-xs [overflow-wrap:anywhere]`,
              children: (0, A.jsx)(t, {
                id: `learningBlock.cellularRespiration.plantAnimal`,
                defaultMessage: `Plant & animal cells`,
              }),
            }),
          ],
        })),
      (U = ({
        color: e,
        label: t,
        formula: n,
        count: i,
        marks: a,
        glucose: o,
        output: s = !1,
      }) => {
        let c = r(),
          l = (0, A.jsxs)(`div`, {
            className: s
              ? `flex min-w-0 flex-col items-start gap-0.5`
              : `flex min-w-0 flex-col items-end gap-0.5 text-end`,
            children: [
              (0, A.jsx)(`span`, {
                className: `text-token-text-primary w-full text-xs leading-4 font-semibold [overflow-wrap:anywhere]`,
                children: t,
              }),
              (0, A.jsxs)(`span`, {
                className: `text-token-text-secondary flex max-w-full items-center gap-1 text-xs`,
                children: [
                  i === void 0
                    ? null
                    : (0, A.jsx)(`span`, {
                        children: c.formatNumber(i, { useGrouping: !1 }),
                      }),
                  (0, A.jsx)(u, { latex: n }),
                ],
              }),
              a === `glucose` ? (0, A.jsx)(z, { count: o }) : null,
              a === `molecules` ? (0, A.jsx)(B, { groups: o, color: e }) : null,
              a === `energy` ? (0, A.jsx)(V, { glucose: o }) : null,
            ],
          });
        return (0, A.jsxs)(`div`, {
          className: `grid min-w-0 items-center gap-1 @sm:gap-2`,
          style: {
            gridTemplateColumns: s
              ? `${I} minmax(0, 1fr)`
              : `minmax(0, 1fr) ${I}`,
          },
          children: [
            s ? (0, A.jsx)(R, { color: e }) : l,
            s ? l : (0, A.jsx)(R, { color: e }),
          ],
        });
      }),
      (W = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = D(e),
          o = i.formatMessage(
            {
              id: `learningBlock.cellularRespiration.visualizationAria.cellLevel`,
              defaultMessage: `Across a whole plant or animal cell, aerobic cellular respiration consumes {glucose} glucose and {oxygen} oxygen molecules, producing {carbonDioxide} carbon dioxide and {water} water molecules plus usable energy captured in ATP. The mitochondrion is shown as the recognizable respiration organelle; glucose is initially broken down in the cytosol.`,
            },
            a,
          );
        if (n === `thumbnail`)
          return (0, A.jsx)(`div`, {
            role: `img`,
            "aria-label": o,
            className: `text-token-text-primary flex h-full w-full items-center justify-center`,
            children: (0, A.jsxs)(`svg`, {
              "aria-hidden": !0,
              className: `h-full w-full`,
              viewBox: `0 0 112 72`,
              children: [
                (0, A.jsx)(y, {
                  anchor: { x: 5, y: 25 },
                  toward: { x: 31, y: 25 },
                  size: 1,
                  minLength: 24,
                  maxLength: 24,
                  strokeWidth: 2,
                  color: j,
                }),
                (0, A.jsx)(y, {
                  anchor: { x: 5, y: 47 },
                  toward: { x: 31, y: 47 },
                  size: 1,
                  minLength: 24,
                  maxLength: 24,
                  strokeWidth: 2,
                  color: j,
                }),
                (0, A.jsx)(`path`, {
                  d: `M30 36c0-17 12-27 29-27 19 0 30 11 30 27S78 62 59 62c-17 0-29-10-29-26Z`,
                  fill: `var(--bg-secondary)`,
                  stroke: `var(--border-light)`,
                  strokeWidth: 1.8,
                }),
                (0, A.jsx)(`path`, {
                  d: `M38 36c0-12 9-19 21-19 14 0 23 8 23 19S73 55 59 55c-12 0-21-7-21-19Z`,
                  fill: `var(--bg-primary)`,
                  stroke: P,
                  strokeWidth: 2.4,
                }),
                (0, A.jsx)(`path`, {
                  d: `M42 37c4-5 3 5 8 5 5 0 3-17 9-17 5 0 3 23 9 23 5 0 3-16 9-16 2 0 3 2 4 4`,
                  fill: `none`,
                  stroke: P,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  strokeWidth: 2.2,
                }),
                [19, 36, 53].map((e, t) =>
                  (0, A.jsx)(
                    y,
                    {
                      anchor: { x: 91, y: e },
                      toward: { x: 109, y: e },
                      size: 1,
                      minLength: 16,
                      maxLength: 16,
                      strokeWidth: 2,
                      color: t === 2 ? N : M,
                    },
                    e,
                  ),
                ),
                Array.from({ length: a.glucose }, (e, t) =>
                  (0, A.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, A.jsx)(`circle`, {
                          cx: 10 + t * 6,
                          cy: 15,
                          r: 1.8,
                          fill: j,
                        }),
                        (0, A.jsx)(`circle`, {
                          cx: 94 + t * 4,
                          cy: 64,
                          r: 1.5,
                          fill: M,
                        }),
                      ],
                    },
                    t,
                  ),
                ),
              ],
            }),
          });
        let s = i.formatMessage({
            id: `learningBlock.cellularRespirationInputsOutputs.glucose`,
            defaultMessage: `Glucose`,
          }),
          c = i.formatMessage({
            id: `learningBlock.cellularRespiration.oxygen`,
            defaultMessage: `Oxygen`,
          }),
          l = i.formatMessage({
            id: `learningBlock.cellularRespiration.carbonDioxide`,
            defaultMessage: `Carbon dioxide`,
          }),
          u = i.formatMessage({
            id: `learningBlock.cellularRespiration.water`,
            defaultMessage: `Water`,
          }),
          d = i.formatMessage({
            id: `learningBlock.cellularRespiration.energy`,
            defaultMessage: `Usable energy`,
          });
        return (0, A.jsx)(`div`, {
          role: `img`,
          "aria-label": o,
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary @container flex h-[276px] w-full items-center justify-center px-6 pb-4`,
          children: (0, A.jsxs)(`div`, {
            className: `grid w-full max-w-[720px] items-center gap-1 @sm:gap-3`,
            style: {
              gridTemplateColumns: `minmax(0, 1fr) clamp(104px, 18cqw, 160px) minmax(0, 1fr)`,
            },
            children: [
              (0, A.jsxs)(`div`, {
                className: `flex min-w-0 flex-col gap-4`,
                children: [
                  (0, A.jsx)(`span`, {
                    className: `text-token-text-secondary text-right text-xs font-semibold [overflow-wrap:anywhere]`,
                    style: { paddingRight: L },
                    children: (0, A.jsx)(t, {
                      id: `learningBlock.cellularRespiration.inputs`,
                      defaultMessage: `INPUTS`,
                    }),
                  }),
                  (0, A.jsx)(U, {
                    color: j,
                    label: s,
                    formula: `C_6H_{12}O_6`,
                    count: a.glucose,
                    marks: `glucose`,
                    glucose: a.glucose,
                  }),
                  (0, A.jsx)(U, {
                    color: j,
                    label: c,
                    formula: `O_2`,
                    count: a.oxygen,
                    marks: `molecules`,
                    glucose: a.glucose,
                  }),
                ],
              }),
              (0, A.jsx)(H, {}),
              (0, A.jsxs)(`div`, {
                className: `flex min-w-0 flex-col gap-2`,
                children: [
                  (0, A.jsx)(`span`, {
                    className: `text-token-text-secondary text-xs font-semibold [overflow-wrap:anywhere]`,
                    style: { paddingLeft: L },
                    children: (0, A.jsx)(t, {
                      id: `learningBlock.cellularRespiration.outputs`,
                      defaultMessage: `OUTPUTS`,
                    }),
                  }),
                  (0, A.jsx)(U, {
                    output: !0,
                    color: M,
                    label: l,
                    formula: `CO_2`,
                    count: a.carbonDioxide,
                    marks: `molecules`,
                    glucose: a.glucose,
                  }),
                  (0, A.jsx)(U, {
                    output: !0,
                    color: M,
                    label: u,
                    formula: `H_2O`,
                    count: a.water,
                    marks: `molecules`,
                    glucose: a.glucose,
                  }),
                  (0, A.jsx)(U, {
                    output: !0,
                    color: N,
                    label: d,
                    formula: `ATP`,
                    marks: `energy`,
                    glucose: a.glucose,
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (G = ({ values: e, setValues: n }) => {
        let i = r(),
          a = D(e),
          o = i.formatMessage({
            id: `learningBlock.cellularRespiration.glucoseControl`,
            defaultMessage: `Glucose molecules`,
          }),
          c = f(
            F.map((e) => ({
              value: e,
              label: i.formatNumber(e, { useGrouping: !1 }),
              ariaLabel: i.formatMessage(
                {
                  id: `learningBlock.cellularRespiration.glucoseValue`,
                  defaultMessage: `{glucose, plural, one {# glucose molecule} other {# glucose molecules}}`,
                },
                { glucose: e },
              ),
            })),
          );
        return (0, A.jsx)(s, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.cellularRespiration.controlsDescription`,
            defaultMessage: `Choose a glucose count to scale the oxygen input, material outputs, and usable energy.`,
          }),
          children: (0, A.jsx)(h, {
            inputs: [
              p(`glucose`, E, { glucose: a.glucose }, n, {
                ariaLabel: o,
                options: c,
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (K = ({ values: e }) => {
        let t = r(),
          n = D(e),
          i = x(
            t.formatMessage({
              id: `learningBlock.cellularRespiration.formulaEnergy`,
              defaultMessage: `energy`,
            }),
          );
        return (0, A.jsx)(c, {
          children: (0, A.jsx)(o, {
            format: `katex`,
            content: O(n, {
              formatNumber: (e) => x(t.formatNumber(e, { useGrouping: !1 })),
              energyLatex: i,
            }),
          }),
        });
      }));
  }))();
}
q();
export {
  K as CellularRespirationCaption,
  G as CellularRespirationControls,
  W as CellularRespirationVisualization,
};
//# sourceMappingURL=visualization-55283b27e78a.js.map
