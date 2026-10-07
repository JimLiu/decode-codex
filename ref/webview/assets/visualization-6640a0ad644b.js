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
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { n as h, r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { a as v, t as y } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as b,
  t as x,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
var S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    ((S = (e, t) => Math.abs(e - t) < 0.011),
      (C = 0.1),
      (w = 0.1),
      (T = 1e-14),
      (E = (e, t) =>
        (t === `close` ? [4.2, 5.4, 6.6] : [2.6, 7, 11.2]).slice(0, e)),
      (D = (e, t) => {
        let n = e - t;
        return `\\mathrm{${n === 0 ? `` : n === 1 ? `H` : `H_${n}`}A${t === 0 ? `` : t === 1 ? `^{-}` : `^{${t}-}`}}`;
      }),
      (O = (e, t) => {
        let n = t.reduce((t, n) => [...t, t[t.length - 1] + e - n], [0]),
          r = Math.max(...n),
          i = n.map((e) => 10 ** (e - r)),
          a = i.reduce((e, t) => e + t, 0);
        return i.map((e) => e / a);
      }),
      (k = (e, t) => {
        let n = Math.max(0, e),
          r = 1 + (n * C) / w,
          i = C / r,
          a = (n * C) / r,
          o = (e) => {
            let n = 10 ** -e,
              r = T / n,
              o = O(e, t).reduce((e, t, n) => e + n * t, 0);
            return n + a - r - i * o;
          },
          s = 0,
          c = 14;
        for (let e = 0; e < 64; e += 1) {
          let e = (s + c) / 2;
          o(e) > 0 ? (s = e) : (c = e);
        }
        return (s + c) / 2;
      }),
      (A = (e) => {
        let t = e.acid_proticity === `triprotic` ? `triprotic` : `diprotic`,
          n = e.pka_spacing === `close` ? `close` : `well-separated`,
          r = t === `triprotic` ? 3 : 2,
          i = r + 0.5,
          a = Number.isFinite(e.equivalents)
            ? Math.min(i, Math.max(0, e.equivalents))
            : 0.5,
          o = E(r, n),
          s = k(a, o),
          c = Math.min(r, Math.floor(a) + 1),
          l = Math.min(r - 1, Math.floor(a)),
          u = D(r, l),
          d = D(r, l + 1),
          f = `buffer`;
        a === 0
          ? (f = `initial`)
          : a > r
            ? (f = `excess-base`)
            : S(a % 1, 0.5)
              ? (f = `half-equivalence`)
              : S(a, Math.round(a)) && (f = `equivalence`);
        let p = O(s, o),
          m = p.indexOf(Math.max(...p)),
          h = f === `half-equivalence` ? null : D(r, m);
        return {
          acidProticity: t,
          pkaSpacing: n,
          protonCount: r,
          equivalents: a,
          maxEquivalents: i,
          pkas: o,
          ph: s,
          stage: f,
          stageNumber: c,
          acidForm: u,
          baseForm: d,
          predominantForm: h,
          highlightedForms:
            f === `half-equivalence` ? [u, d] : h == null ? [] : [h],
        };
      }),
      (j = (e) =>
        Array.from({ length: 241 }, (t, n) => {
          let r = (e.maxEquivalents * n) / 240;
          return { x: r, y: k(r, e.pkas) };
        })));
  }))();
}
var N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (o(),
      n(),
      s(),
      p(),
      g(),
      d(),
      v(),
      b(),
      M(),
      (N = i()),
      (P = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })),
      (F = (e, t) =>
        t.stage === `initial`
          ? e.formatMessage({
              id: `learningBlock.polyproticTitration.stage.initial`,
              defaultMessage: `Initial acid`,
            })
          : t.stage === `excess-base`
            ? e.formatMessage({
                id: `learningBlock.polyproticTitration.stage.excess`,
                defaultMessage: `Excess base`,
              })
            : t.stage === `equivalence`
              ? e.formatMessage(
                  {
                    id: `learningBlock.polyproticTitration.stage.equivalence`,
                    defaultMessage: `Equivalence {number}`,
                  },
                  { number: Math.round(t.equivalents) },
                )
              : t.stage === `half-equivalence`
                ? e.formatMessage(
                    {
                      id: `learningBlock.polyproticTitration.stage.halfEquivalence`,
                      defaultMessage: `Half-equivalence {number}`,
                    },
                    { number: t.stageNumber },
                  )
                : e.formatMessage(
                    {
                      id: `learningBlock.polyproticTitration.stage.buffer`,
                      defaultMessage: `Buffer region {number}`,
                    },
                    { number: t.stageNumber },
                  )),
      (I = (e, t, n) =>
        e.formatMessage(
          {
            id: `learningBlock.polyproticTitration.speciesSpoken`,
            defaultMessage: `{hydrogens, plural, =0 {A} =1 {H A} other {H {hydrogens} A}}{charge, plural, =0 {} =1 {, one minus} other {, {charge} minus}}`,
          },
          { charge: n, hydrogens: t - n },
        )),
      (L = (e, t) => {
        if (t.stage === `half-equivalence`) {
          let n = t.stageNumber - 1;
          return e.formatMessage(
            {
              id: `learningBlock.polyproticTitration.visualSummary.half`,
              defaultMessage: `Half-equivalence {number}: {acidForm} and {baseForm} are approximately equal; pH is close to pKa {number}.`,
            },
            {
              acidForm: I(e, t.protonCount, n),
              baseForm: I(e, t.protonCount, n + 1),
              number: t.stageNumber,
            },
          );
        }
        if (t.stage === `equivalence`) {
          let n = Math.round(t.equivalents);
          return e.formatMessage(
            {
              id: `learningBlock.polyproticTitration.visualSummary.equivalence`,
              defaultMessage: `Equivalence {number}: proton {number} has been removed; equivalence is stoichiometric and does not require pH 7.`,
            },
            { number: n },
          );
        }
        return t.stage === `excess-base`
          ? e.formatMessage(
              {
                id: `learningBlock.polyproticTitration.visualSummary.excess`,
                defaultMessage: `All {count} acidic protons have been removed and excess strong base controls the pH.`,
              },
              { count: t.protonCount },
            )
          : t.stage === `initial`
            ? e.formatMessage({
                id: `learningBlock.polyproticTitration.visualSummary.initial`,
                defaultMessage: `The fully protonated acid predominates before base is added.`,
              })
            : e.formatMessage(
                {
                  id: `learningBlock.polyproticTitration.visualSummary.buffer`,
                  defaultMessage: `Buffer region {number}: the adjacent acid-base pair buffers the next proton-removal stage.`,
                },
                { number: t.stageNumber },
              );
      }),
      (R = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = A(e),
          a = t === `thumbnail`,
          o = j(i),
          s = i.pkas.map((e, t) => ({
            x: t + 0.5,
            y: k(t + 0.5, i.pkas),
            appearance: {
              fill: `var(--learning-block-color-companion)`,
              stroke: `var(--learning-block-color-companion)`,
              radius: a ? 4.5 : 3.5,
            },
          })),
          c = Array.from({ length: i.protonCount }, (e, t) => ({
            x: t + 1,
            y: k(t + 1, i.pkas),
            appearance: {
              fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: 2,
              radius: a ? 5 : 4.5,
            },
          })),
          l = Array.from({ length: i.protonCount + 1 }, (e, t) =>
            D(i.protonCount, t),
          ),
          u = n.formatMessage(
            {
              id: `learningBlock.polyproticTitration.visualAria`,
              defaultMessage: `{acid} titration curve at {equivalents} equivalents of 0.10 molar strong base, pH {ph}. {summary} The curve has {count} stoichiometric equivalence points.`,
            },
            {
              acid:
                i.acidProticity === `triprotic`
                  ? n.formatMessage({
                      id: `learningBlock.polyproticTitration.acid.triprotic`,
                      defaultMessage: `Triprotic acid`,
                    })
                  : n.formatMessage({
                      id: `learningBlock.polyproticTitration.acid.diprotic`,
                      defaultMessage: `Diprotic acid`,
                    }),
              count: i.protonCount,
              equivalents: P(n, i.equivalents),
              ph: P(n, i.ph),
              summary: L(n, i),
            },
          ),
          d = Array.from({ length: i.protonCount }, (e, t) => ({
            kind: `guide`,
            from: { x: t + 1, y: 0 },
            to: { x: t + 1, y: k(t + 1, i.pkas) },
            stroke: `var(--learning-block-color-secondary)`,
            strokeDasharray: `4 4`,
            opacity: a ? 0.9 : 0.7,
          }));
        if (a)
          return (0, N.jsxs)(`div`, {
            className: `text-token-text-primary relative h-full w-full`,
            children: [
              (0, N.jsx)(y, {
                ...x(t),
                ariaLabel: u,
                canvasSize: { width: 180, height: 150, padding: 10 },
                viewport: {
                  mode: `bounds`,
                  bounds: {
                    xMin: 0,
                    xMax: i.maxEquivalents,
                    yMin: 0,
                    yMax: 14,
                  },
                  paddingFraction: 0.02,
                  equalScale: !1,
                },
                showAxisLabels: !1,
                showCoordinateTooltip: !1,
                targetGridSpacingPx: 999,
                series: [
                  {
                    kind: `polyline`,
                    points: o,
                    stroke: `var(--learning-block-color-primary)`,
                    strokeWidth: 4,
                  },
                ],
                segments: d,
                points: [...s, ...c],
              }),
              (0, N.jsx)(`div`, {
                className: `text-token-text-secondary pointer-events-none absolute top-1 left-1 text-xs font-semibold`,
                children: `pH`,
              }),
              (0, N.jsx)(`div`, {
                className: `text-token-text-secondary pointer-events-none absolute right-1 bottom-1 text-xs font-semibold`,
                children: n.formatMessage(
                  {
                    id: `learningBlock.polyproticTitration.thumbnailEquivalents`,
                    defaultMessage: `{points} eq`,
                  },
                  { points: i.protonCount === 3 ? `1·2·3` : `1·2` },
                ),
              }),
            ],
          });
        let p = (0, N.jsx)(y, {
          ariaLabel: u,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: i.maxEquivalents, yMin: 0, yMax: 14 },
            paddingUnits: 0,
            equalScale: !1,
            refreshOnDataChange: !0,
          },
          xAxisLabel: n.formatMessage({
            id: `learningBlock.polyproticTitration.xAxis`,
            defaultMessage: `Strong base added (equiv.)`,
          }),
          yAxisLabel: `pH`,
          showCoordinateTooltip: !1,
          series: [
            {
              kind: `polyline`,
              points: o,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: 3,
            },
          ],
          segments: d,
          annotations: i.pkas.map((e, t) => ({
            kind: `horizontalLineWithLabel`,
            y: e,
            label:
              `pKₐ` + (t === 0 ? `₁` : t === 1 ? `₂` : `₃`) + ` = ${P(n, e)}`,
            labelStyle: `foreground_text`,
            line: `dashed`,
          })),
          points: [
            ...s,
            ...c,
            {
              x: i.equivalents,
              y: i.ph,
              active: !0,
              appearance: {
                fill: `var(--learning-block-accent)`,
                stroke: `var(--learning-block-accent)`,
                radius: 5,
              },
            },
          ],
        });
        return (0, N.jsxs)(`div`, {
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary w-full`,
          children: [
            (0, N.jsx)(`div`, {
              className: `text-token-text-secondary text-center text-xs font-semibold`,
              children: F(n, i),
            }),
            (0, N.jsx)(`div`, {
              className: `text-token-text-tertiary grid text-xs ${i.protonCount === 3 ? `grid-cols-4` : `grid-cols-3`}`,
              children: l.map((e) =>
                (0, N.jsx)(
                  f,
                  {
                    latex: e,
                    className: `justify-self-center ${i.highlightedForms.includes(e) ? `text-token-text-primary font-semibold` : `text-token-text-tertiary`}`,
                  },
                  e,
                ),
              ),
            }),
            p,
          ],
        });
      }),
      (z = ({ values: e, setValues: n }) => {
        let i = r(),
          o = A(e),
          s = m([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.polyproticTitration.spacing.separated`,
                defaultMessage: `Well-separated`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.polyproticTitration.spacing.close`,
                defaultMessage: `Close pKa values`,
              }),
            },
          ]),
          c = m([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.polyproticTitration.proticity.diprotic`,
                defaultMessage: `Diprotic`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.polyproticTitration.proticity.triprotic`,
                defaultMessage: `Triprotic`,
              }),
            },
          ]);
        return (0, N.jsx)(l, {
          screenReaderContent: (0, N.jsx)(t, {
            id: `learningBlock.polyproticTitration.controlsHelp`,
            defaultMessage: `Change the amount of strong base, pKa spacing, or number of acidic protons to explore successive buffer and equivalence regions.`,
          }),
          children: (0, N.jsx)(_, {
            inputs: [
              h(
                `equivalents`,
                {
                  variable: i.formatMessage({
                    id: `learningBlock.polyproticTitration.control.baseAdded`,
                    defaultMessage: `Base added`,
                  }),
                  unit: i.formatMessage({
                    id: `learningBlock.polyproticTitration.control.equivUnit`,
                    defaultMessage: `equiv.`,
                  }),
                  min: 0,
                  max: o.maxEquivalents,
                  step: 0.1,
                },
                e,
                n,
                {
                  value: o.equivalents,
                  formatValueForInput: (e) => P(i, e),
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.polyproticTitration.control.baseAria`,
                    defaultMessage: `Equivalents of strong base added`,
                  }),
                  ariaValueText: i.formatMessage(
                    {
                      id: `learningBlock.polyproticTitration.control.baseValueAria`,
                      defaultMessage: `{equivalents} equivalents, pH {ph}`,
                    },
                    { equivalents: P(i, o.equivalents), ph: P(i, o.ph) },
                  ),
                },
              ),
              h(
                `pka_spacing`,
                {
                  variable: i.formatMessage({
                    id: `learningBlock.polyproticTitration.control.spacing`,
                    defaultMessage: `pKa spacing`,
                  }),
                  min: 0,
                  max: 1,
                  step: 1,
                },
                e,
                n,
                {
                  value: +(o.pkaSpacing === `close`),
                  options: s,
                  mapValue: (e) => (e === 1 ? `close` : `well-separated`),
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.polyproticTitration.control.spacingAria`,
                    defaultMessage: `Spacing between successive pKa values`,
                  }),
                },
              ),
              {
                variable: i.formatMessage({
                  id: `learningBlock.polyproticTitration.control.acid`,
                  defaultMessage: `Acid`,
                }),
                min: 0,
                max: 1,
                step: 1,
                value: +(o.acidProticity === `triprotic`),
                options: c,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.polyproticTitration.control.acidAria`,
                  defaultMessage: `Number of ionizable protons`,
                }),
                onChange: (e) => {
                  let t = e === 1 ? `triprotic` : `diprotic`,
                    r = t === `triprotic` ? 3.5 : 2.5;
                  n(
                    (e) => ({
                      ...e,
                      acid_proticity: t,
                      equivalents: Math.min(e.equivalents, r),
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        let t = r(),
          n = A(e),
          i = P(t, n.ph),
          a;
        if (n.stage === `half-equivalence`)
          a = `${n.acidForm}\\approx${n.baseForm}\\quad \\mathrm{pH}=${i}\\approx\\mathrm{p}K_{a,${n.stageNumber}}=${P(t, n.pkas[n.stageNumber - 1])}`;
        else if (n.stage === `equivalence`) {
          let e = Math.round(n.equivalents);
          a = `${e}\\,\\mathrm{eq}\\longrightarrow${D(n.protonCount, e)}\\quad \\mathrm{pH}=${i}`;
        } else
          a =
            n.stage === `excess-base`
              ? `${D(n.protonCount, n.protonCount)}+\\mathrm{OH^-}\\quad \\mathrm{pH}=${i}`
              : n.stage === `initial`
                ? `${D(n.protonCount, 0)}\\quad \\mathrm{pH}=${i}`
                : `${n.acidForm}\\rightleftharpoons${n.baseForm}\\quad \\mathrm{pH}=${i}`;
        return (0, N.jsx)(u, {
          reserveLines: 1,
          children: (0, N.jsx)(c, { format: `katex`, content: a }),
        });
      }));
  }))();
}
V();
export { B as Caption, z as Controls, R as Visualization };
//# sourceMappingURL=visualization-6640a0ad644b.js.map
