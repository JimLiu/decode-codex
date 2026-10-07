import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, r as u } from "./format-number-input-b026fe0339b2.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as g, t as _ } from "./escape-latex-text-77b4ee5f398b.js";
import { n as v, r as y, t as b } from "./model-5a84276bd5aa.js";
var x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (n(),
      a(),
      f(),
      g(),
      l(),
      m(),
      y(),
      (x = i()),
      (S = 128),
      (C = 4),
      (w = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: C,
          useGrouping: !1,
        })),
      (T = (e) => Number(e.toFixed(C))),
      (E = (e, t) =>
        Math.abs(e - t) <= Math.max(1, Math.abs(e), Math.abs(t)) * 1e-8),
      (D = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = v(e),
          o = n === `thumbnail`,
          s = a.referenceAmount * b.max,
          c = a.referenceVolume * b.max,
          l = i.formatMessage(
            t(
              o
                ? {
                    id: `learningBlock.avogadrosLaw.thumbnailAria`,
                    defaultMessage: `Volume versus amount graph. At constant temperature and pressure, {amount, plural, one {{formattedAmount} mole occupies} other {{formattedAmount} moles occupy}} {volume, plural, one {{formattedVolume} liter} other {{formattedVolume} liters}}; the reference is {referenceAmount, plural, one {{formattedReferenceAmount} mole} other {{formattedReferenceAmount} moles}} and {referenceVolume, plural, one {{formattedReferenceVolume} liter} other {{formattedReferenceVolume} liters}}.`,
                  }
                : {
                    id: `learningBlock.avogadrosLaw.visualAria`,
                    defaultMessage: `Volume versus amount graph and piston. At constant temperature and pressure, {amount, plural, one {{formattedAmount} mole occupies} other {{formattedAmount} moles occupy}} {volume, plural, one {{formattedVolume} liter} other {{formattedVolume} liters}}. The reference is {referenceAmount, plural, one {{formattedReferenceAmount} mole} other {{formattedReferenceAmount} moles}} and {referenceVolume, plural, one {{formattedReferenceVolume} liter} other {{formattedReferenceVolume} liters}}. Volume per mole remains {ratio, plural, one {{formattedRatio} liter} other {{formattedRatio} liters}} per mole.`,
                  },
            ),
            {
              amount: T(a.amount),
              formattedAmount: w(i, a.amount),
              volume: T(a.volume),
              formattedVolume: w(i, a.volume),
              referenceAmount: T(a.referenceAmount),
              formattedReferenceAmount: w(i, a.referenceAmount),
              referenceVolume: T(a.referenceVolume),
              formattedReferenceVolume: w(i, a.referenceVolume),
              ratio: T(a.volumePerMole),
              formattedRatio: w(i, a.volumePerMole),
            },
          ),
          u = (0, x.jsx)(h, {
            presentationMode: n,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: s * 1.1, yMin: 0, yMax: c * 1.1 },
              paddingUnits: 0,
              equalScale: !1,
            },
            series: [
              {
                kind: `line-segment`,
                from: { x: 0, y: 0 },
                to: { x: s, y: c },
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: o ? 2.5 : 3,
              },
            ],
            segments: [
              {
                from: { x: a.amount, y: 0 },
                to: { x: a.amount, y: a.volume },
                kind: `guide`,
                stroke: `var(--learning-block-color-companion)`,
                strokeWidth: o ? 1.4 : 1.8,
                opacity: 1,
                strokeDasharray: o ? `3 3` : `4 4`,
              },
              {
                from: { x: 0, y: a.volume },
                to: { x: a.amount, y: a.volume },
                kind: `guide`,
                stroke: `var(--learning-block-color-companion)`,
                strokeWidth: o ? 1.4 : 1.8,
                opacity: 1,
                strokeDasharray: o ? `3 3` : `4 4`,
              },
            ],
            points: [
              {
                x: a.referenceAmount,
                y: a.referenceVolume,
                label: o
                  ? void 0
                  : i.formatMessage({
                      id: `learningBlock.avogadrosLaw.referencePoint`,
                      defaultMessage: `ref.`,
                    }),
                labelPosition: `left`,
                labelStyle: `background_text`,
                style: `dot`,
                appearance: {
                  fill: `var(--learning-block-color-companion)`,
                  radius: o ? 2.8 : 4,
                },
              },
              {
                x: a.amount,
                y: a.volume,
                label: o
                  ? void 0
                  : i.formatMessage(
                      {
                        id: `learningBlock.avogadrosLaw.selectedPoint`,
                        defaultMessage: `{amount} mol, {volume} L`,
                      },
                      { amount: w(i, a.amount), volume: w(i, a.volume) },
                    ),
                labelPosition: a.amountFactor <= 1.5 ? `right` : `left`,
                labelStyle: `active_pill`,
                style: `dot`,
                appearance: {
                  fill: `var(--learning-block-accent)`,
                  radius: o ? 3.2 : 5,
                },
              },
            ],
            xAxisLabel: o ? void 0 : `n (mol)`,
            xAxisLabelFormat: `text`,
            xAxisLabelStyle: `foreground_text`,
            yAxisLabel: o ? void 0 : `V (L)`,
            yAxisLabelFormat: `text`,
            yAxisLabelStyle: `foreground_text`,
            showCoordinateTooltip: !1,
            formatCoordinateValue: (e) => w(i, e),
            ariaLabel: l,
          });
        if (o)
          return (0, x.jsx)(`div`, {
            className: `text-token-text-primary flex h-full w-full items-center justify-center`,
            role: `img`,
            "aria-label": l,
            children: u,
          });
        let d = a.pistonFillRatio * S,
          f = Array.from({ length: a.particleCount }, (e, t) => {
            let n = t % 6,
              r = Math.floor(t / 6);
            return { left: 6 + n * 10 + (r % 2) * 3, bottom: 8 + r * 25 };
          });
        return (0, x.jsxs)(`div`, {
          className: `text-token-text-primary grid w-full min-w-0 items-center gap-2`,
          style: { gridTemplateColumns: `minmax(0,1fr) 80px` },
          role: `img`,
          "aria-label": l,
          children: [
            u,
            (0, x.jsxs)(`div`, {
              className: `flex min-w-0 flex-col items-center justify-center gap-1.5 text-center`,
              "aria-hidden": `true`,
              children: [
                (0, x.jsx)(`span`, {
                  className: `text-token-text-secondary text-xs font-semibold`,
                  children: i.formatMessage({
                    id: `learningBlock.avogadrosLaw.fixedConditions`,
                    defaultMessage: `T, P fixed`,
                  }),
                }),
                (0, x.jsxs)(`div`, {
                  className: `relative h-[144px] w-[72px] border-x-2 border-b-2`,
                  style: { borderColor: `var(--text-tertiary)` },
                  children: [
                    (0, x.jsx)(`div`, {
                      className: `bg-token-main-surface-primary absolute inset-x-[-5px] h-2 border`,
                      style: {
                        bottom: d,
                        borderColor: `var(--text-secondary)`,
                      },
                    }),
                    (0, x.jsx)(`div`, {
                      className: `absolute inset-x-0 bottom-0 overflow-hidden`,
                      style: {
                        height: d,
                        backgroundColor: `var(--learning-block-accent-surface)`,
                      },
                      children: f.map((e, t) =>
                        (0, x.jsx)(
                          `span`,
                          {
                            className: `absolute block h-[7px] w-[7px] rounded-full`,
                            style: {
                              left: e.left,
                              bottom: e.bottom,
                              backgroundColor: `var(--learning-block-color-primary)`,
                            },
                          },
                          t,
                        ),
                      ),
                    }),
                  ],
                }),
                (0, x.jsx)(`span`, {
                  className: `text-token-text-secondary text-xs`,
                  children: i.formatMessage(
                    {
                      id: `learningBlock.avogadrosLaw.particles`,
                      defaultMessage: `{count, plural, one {# gas marker} other {# gas markers}}`,
                    },
                    { count: a.particleCount },
                  ),
                }),
              ],
            }),
          ],
        });
      }),
      (O = ({ values: e, setValues: t }) => {
        let n = r(),
          i = v(e);
        return (0, x.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.avogadrosLaw.controlHelp`,
            defaultMessage: `Change the amount of gas relative to the reference state.`,
          }),
          children: (0, x.jsx)(p, {
            inputs: [
              d(`amountFactor`, b, e, t, {
                ...u(n),
                variable: n.formatMessage({
                  id: `learningBlock.avogadrosLaw.amountControl`,
                  defaultMessage: `Amount × ref.`,
                }),
                displayValue: i.amountFactor,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.avogadrosLaw.amountAria`,
                  defaultMessage: `Amount of gas relative to the reference`,
                }),
                ariaValueText: n.formatMessage(
                  {
                    id: `learningBlock.avogadrosLaw.amountValueAria`,
                    defaultMessage: `{factor} times the reference, {amount, plural, one {{formattedAmount} mole} other {{formattedAmount} moles}}`,
                  },
                  {
                    factor: w(n, i.amountFactor),
                    amount: T(i.amount),
                    formattedAmount: w(n, i.amount),
                  },
                ),
              }),
            ],
          }),
        });
      }),
      (k = ({ values: e }) => {
        let t = r(),
          n = v(e),
          i = T(n.referenceVolume) / T(n.referenceAmount),
          a = T(n.volume) / T(n.amount),
          s = T(n.volumePerMole),
          l = E(i, a) ? `=` : `\\approx`,
          u = E(i, s) ? `=` : `\\approx`,
          d = (e) => _(w(t, e));
        return (0, x.jsx)(c, {
          children: (0, x.jsx)(o, {
            format: `katex`,
            content: `\\frac{${d(n.referenceVolume)}\\,\\mathrm{L}}{${d(n.referenceAmount)}\\,\\mathrm{mol}}${l}\\frac{${d(n.volume)}\\,\\mathrm{L}}{${d(n.amount)}\\,\\mathrm{mol}}${u}${d(n.volumePerMole)}\\,\\mathrm{L/mol}`,
          }),
        });
      }));
  }))();
}
A();
export { k as Caption, O as Controls, D as Visualization };
//# sourceMappingURL=visualization-f89126d42e2b.js.map
