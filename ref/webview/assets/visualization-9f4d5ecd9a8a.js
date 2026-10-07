import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { n as p, t as m } from "./learning-block-katex-c3eca68090f3.js";
import { a as h, i as g, t as _ } from "./format-number-input-b026fe0339b2.js";
import { r as v, t as ee } from "./input-selector-group-55b516b8b3e2.js";
import { n as te, t as y } from "./escape-latex-text-77b4ee5f398b.js";
import { n as ne, t as re } from "./type-5afefdccef0f.js";
var b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (re(),
      (b = ne.parameters.hydronium_concentration_molar),
      (x = b.min),
      (S = b.max),
      (C = -Math.log10(S)),
      (w = -Math.log10(x)),
      (T = (e) => {
        let t = typeof e == `number` && Number.isFinite(e) ? e : b.defaultValue;
        return Math.min(Math.max(t, x), S);
      }),
      (E = (e) => {
        let t = T(e),
          n = -Math.log10(t),
          r = Number(t.toPrecision(3)),
          i = -Math.log10(r);
        return {
          concentration: t,
          ph: n,
          displayedConcentration: r,
          displayedPh: i,
          classification:
            Math.abs(i - 7) < 1e-10 ? `neutral` : i < 7 ? `acidic` : `basic`,
        };
      }),
      (D = (e) => T(10 ** e)));
  }))();
}
var k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (c(),
      (k = a()),
      r(),
      l(),
      v(),
      te(),
      g(),
      p(),
      O(),
      (A = o()),
      (j = Array.from({ length: 17 }, (e, t) => -1 + t)),
      (M = [0, 7, 14]),
      (N = -w),
      (P = -C),
      (F = 0.001),
      (I = `[H₃O⁺]`),
      (L = `var(--learning-block-color-orange)`),
      (R = `var(--learning-block-color-green)`),
      (z = `var(--learning-block-color-blue)`),
      (B = (e) => {
        switch (e) {
          case `acidic`:
            return t({
              id: `learningBlock.phFromConcentration.acidic`,
              defaultMessage: `Acidic`,
            });
          case `neutral`:
            return t({
              id: `learningBlock.phFromConcentration.neutral`,
              defaultMessage: `Neutral`,
            });
          case `basic`:
            return t({
              id: `learningBlock.phFromConcentration.basic`,
              defaultMessage: `Basic`,
            });
        }
      }),
      (V = (e) => {
        switch (e) {
          case `acidic`:
            return L;
          case `neutral`:
            return R;
          case `basic`:
            return z;
        }
      }),
      (H = (e) => {
        let [t, n] = e.toExponential(2).split(`e`);
        return { coefficient: Number(t), exponent: Number(n) };
      }),
      (U = (e, t) =>
        _(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (W = (e, t) => {
        let { coefficient: n, exponent: r } = H(t);
        return `${y(U(e, n))}\\times10^{${r}}`;
      }),
      (G = (e, t) => {
        let { coefficient: n, exponent: r } = H(t),
          i = _(e, r, {
            maximumFractionDigits: 0,
            signDisplay: `always`,
            useGrouping: !1,
          });
        return `${U(e, n)}e${i}`;
      }),
      (K = (e, t) => {
        let { coefficient: n, exponent: r } = H(t);
        return e.formatMessage(
          {
            id: `learningBlock.phFromConcentration.scientificAria`,
            defaultMessage: `{coefficient} times ten to the power of {exponent}`,
          },
          {
            coefficient: U(e, n),
            exponent: _(e, r, { maximumFractionDigits: 0, useGrouping: !1 }),
          },
        );
      }),
      (q = (e, t) =>
        _(e, t, {
          minimumFractionDigits: 3,
          maximumFractionDigits: 3,
          useGrouping: !1,
        })),
      (J = (e) => ((e - -1) / 16) * 100),
      (Y = (e) => 8 + ((e - -1) / 16) * 84),
      (X = ({ values: e }) => {
        "use forget";
        let t = i(),
          { displayedConcentration: n, displayedPh: r } = E(
            e.hydronium_concentration_molar,
          ),
          a = Math.abs(r - Number(r.toFixed(3))) < 1e-12 ? `=` : `\\approx`;
        return (0, A.jsx)(f, {
          children: (0, A.jsx)(u, {
            format: `katex`,
            content: `\\mathrm{pH}=-\\log_{10}(${W(t, n)})${a}${y(q(t, r))}`,
          }),
        });
      }),
      (Z = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          {
            concentration: a,
            displayedConcentration: o,
            displayedPh: c,
            classification: l,
          } = E(e.hydronium_concentration_molar),
          u = Math.log10(a),
          f = r.formatMessage(B(l)),
          p = K(r, o),
          m = q(r, c);
        return (0, A.jsx)(d, {
          screenReaderContent: (0, A.jsx)(n, {
            id: `learningBlock.phFromConcentration.controlsDescription`,
            defaultMessage: `Change the hydronium concentration. The current concentration is {concentrationCount, plural, one {{concentration} mole per liter} other {{concentration} moles per liter}}, pH {ph}, {classification}. Each tenfold concentration change moves pH by one in the opposite direction.`,
            values: {
              concentration: p,
              concentrationCount: o,
              ph: m,
              classification: f,
            },
          }),
          children: (0, A.jsx)(ee, {
            inputs: [
              {
                variable: `[\\mathrm{H_3O^+}]`,
                variableFormat: `katex`,
                unit: `M`,
                min: N,
                max: P,
                step: F,
                value: u,
                formatValueForInput: (e) => G(r, 10 ** e),
                parseInputValue: (e) => {
                  let t = h(r, e);
                  return t > 0 ? Math.log10(t) : NaN;
                },
                ariaLabel: r.formatMessage({
                  id: `learningBlock.phFromConcentration.concentrationInput`,
                  defaultMessage: `Hydronium concentration in moles per liter`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.phFromConcentration.sliderValue`,
                    defaultMessage: `{concentrationCount, plural, one {{concentration} mole per liter} other {{concentration} moles per liter}}, pH {ph}, {classification}`,
                  },
                  {
                    concentration: p,
                    concentrationCount: o,
                    ph: m,
                    classification: f,
                  },
                ),
                onChange: (e) => {
                  (0, k.startTransition)(() => {
                    t(
                      { hydronium_concentration_molar: D(e) },
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let r = i(),
          {
            ph: a,
            displayedConcentration: o,
            displayedPh: s,
            classification: c,
          } = E(e.hydronium_concentration_molar),
          l = t === `thumbnail`,
          u = r.formatMessage(B(c)),
          d = V(c),
          f = K(r, o),
          p = q(r, s),
          h = r.formatMessage(
            {
              id: `learningBlock.phFromConcentration.visualizationDescription`,
              defaultMessage: `Aligned pH and hydronium-concentration scales. The marker is at {concentrationCount, plural, one {{concentration} mole per liter} other {{concentration} moles per liter}} and pH {ph}, {classification}. Neutral is pH 7 and ten to the minus 7 moles per liter at 25 degrees Celsius. Faded outer ticks show the formal scale extension beyond the editable dilute range.`,
            },
            {
              concentration: f,
              concentrationCount: o,
              ph: p,
              classification: u,
            },
          );
        return l
          ? (0, A.jsx)(`div`, {
              role: `img`,
              "aria-label": h,
              className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center p-2`,
              children: (0, A.jsxs)(`div`, {
                className: `relative h-full min-h-0 w-full`,
                children: [
                  (0, A.jsxs)(`div`, {
                    className: `absolute top-[8%] bottom-[8%] left-1/2 w-1.5 -translate-x-1/2 overflow-hidden rounded-full`,
                    "aria-hidden": !0,
                    children: [
                      (0, A.jsx)(`div`, {
                        className: `h-1/2 w-full`,
                        style: { backgroundColor: L, opacity: 0.34 },
                      }),
                      (0, A.jsx)(`div`, {
                        className: `h-1/2 w-full`,
                        style: { backgroundColor: z, opacity: 0.34 },
                      }),
                    ],
                  }),
                  M.map((e, t) =>
                    (0, A.jsxs)(
                      `div`,
                      {
                        className: `absolute right-0 left-0 grid -translate-y-1/2 items-center`,
                        style: {
                          top: `${Y(e)}%`,
                          gridTemplateColumns: `minmax(0, 1fr) 10px minmax(0, 1fr)`,
                        },
                        children: [
                          (0, A.jsx)(`div`, {
                            className: `flex justify-end pe-1`,
                            children: (0, A.jsx)(`div`, {
                              className: `h-1 rounded-full`,
                              style: {
                                width: `${22 - t * 7}px`,
                                backgroundColor: L,
                                opacity: 0.82,
                              },
                            }),
                          }),
                          (0, A.jsx)(`div`, {
                            className: `h-px w-full`,
                            style: { backgroundColor: `var(--text-secondary)` },
                          }),
                          (0, A.jsx)(`div`, {
                            className: `flex justify-start ps-1`,
                            children: (0, A.jsx)(`div`, {
                              className: `h-1 rounded-full`,
                              style: {
                                width: `${8 + t * 7}px`,
                                backgroundColor: z,
                                opacity: 0.82,
                              },
                            }),
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                  (0, A.jsx)(`div`, {
                    className: `absolute right-0 left-0 h-1 -translate-y-1/2 rounded-full`,
                    style: {
                      top: `${Y(a)}%`,
                      backgroundColor: d,
                      opacity: 0.3,
                    },
                    "aria-hidden": !0,
                  }),
                  (0, A.jsx)(`div`, {
                    className: `absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2`,
                    style: {
                      top: `${Y(a)}%`,
                      borderColor: d,
                      backgroundColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    },
                    "aria-hidden": !0,
                  }),
                ],
              }),
            })
          : (0, A.jsxs)(`div`, {
              role: `img`,
              "aria-label": h,
              className: `text-token-text-primary mx-auto flex h-full w-full max-w-[520px] min-w-0 flex-col px-6 py-6`,
              children: [
                (0, A.jsxs)(`div`, {
                  className: `grid grid-cols-2 items-end gap-x-4`,
                  children: [
                    (0, A.jsxs)(`div`, {
                      className: `min-w-0 text-right`,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `text-token-text-secondary text-xs font-semibold`,
                          children: (0, A.jsx)(m, {
                            latex: `[\\mathrm{H_3O^+}]\\,(\\mathrm{M})`,
                          }),
                        }),
                        (0, A.jsx)(`div`, {
                          className: `text-lg whitespace-nowrap`,
                          children: (0, A.jsx)(m, { latex: W(r, o) }),
                        }),
                      ],
                    }),
                    (0, A.jsxs)(`div`, {
                      className: `min-w-0 text-left`,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `text-token-text-secondary text-xs font-semibold`,
                          children: `pH`,
                        }),
                        (0, A.jsx)(`div`, {
                          className: `text-lg`,
                          children: p,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, A.jsxs)(`div`, {
                  className: `mt-1 grid grid-cols-2 items-start gap-x-4 text-xs`,
                  children: [
                    (0, A.jsx)(`div`, {
                      className: `min-w-0 text-right font-semibold`,
                      style: { color: d },
                      children: u,
                    }),
                    (0, A.jsx)(`div`, {
                      className: `text-token-text-secondary min-w-0 text-left`,
                      children: (0, A.jsx)(n, {
                        id: `learningBlock.phFromConcentration.neutralReference`,
                        defaultMessage: `Neutral · 25 °C`,
                      }),
                    }),
                  ],
                }),
                (0, A.jsx)(`div`, {
                  className: `mt-2 text-xs font-semibold`,
                  style: { color: L },
                  children: (0, A.jsx)(n, {
                    id: `learningBlock.phFromConcentration.highHydronium`,
                    defaultMessage: `Acidic · higher {hydronium}`,
                    values: { hydronium: I },
                  }),
                }),
                (0, A.jsxs)(`div`, {
                  className: `relative mt-1 h-[204px] w-full shrink-0`,
                  children: [
                    (0, A.jsxs)(`div`, {
                      className: `absolute top-0 bottom-0 left-1/2 w-2 -translate-x-1/2 overflow-hidden rounded-full`,
                      "aria-hidden": !0,
                      children: [
                        (0, A.jsx)(`div`, {
                          className: `absolute inset-x-0 top-0 h-1/2`,
                          style: { backgroundColor: L, opacity: 0.23 },
                        }),
                        (0, A.jsx)(`div`, {
                          className: `absolute inset-x-0 bottom-0 h-1/2`,
                          style: { backgroundColor: z, opacity: 0.23 },
                        }),
                      ],
                    }),
                    (0, A.jsx)(`div`, {
                      className: `absolute right-0 left-0 h-4 -translate-y-1/2 rounded-full`,
                      style: {
                        top: `${J(a)}%`,
                        backgroundColor: d,
                        opacity: 0.14,
                      },
                      "aria-hidden": !0,
                    }),
                    (0, A.jsx)(`div`, {
                      className: `absolute left-1/2 z-10 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px]`,
                      style: {
                        top: `${J(a)}%`,
                        borderColor: d,
                        backgroundColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      },
                      "aria-hidden": !0,
                    }),
                    j.map((e) => {
                      let t = e === 7,
                        n = e < C || e > w;
                      return (0, A.jsxs)(
                        `div`,
                        {
                          className: `absolute right-0 left-0 grid -translate-y-1/2 items-center`,
                          style: {
                            top: `${J(e)}%`,
                            gridTemplateColumns: `minmax(0, 1fr) 26px 8px 26px minmax(0, 1fr)`,
                            opacity: n ? 0.48 : 1,
                          },
                          children: [
                            (0, A.jsx)(`div`, {
                              className: `pe-1 text-right text-xs ${t ? `font-semibold` : `text-token-text-secondary`}`,
                              children: (0, A.jsx)(m, { latex: `10^{${-e}}` }),
                            }),
                            (0, A.jsx)(`div`, {
                              className: `h-px w-full`,
                              style: {
                                backgroundColor: t ? R : `var(--text-tertiary)`,
                              },
                            }),
                            (0, A.jsx)(`div`, {}),
                            (0, A.jsx)(`div`, {
                              className: `h-px w-full`,
                              style: {
                                backgroundColor: t ? R : `var(--text-tertiary)`,
                              },
                            }),
                            (0, A.jsx)(`div`, {
                              className: `ps-1 text-left text-xs ${t ? `font-semibold` : `text-token-text-secondary`}`,
                              children: e,
                            }),
                          ],
                        },
                        e,
                      );
                    }),
                  ],
                }),
                (0, A.jsx)(`div`, {
                  className: `mt-1 text-right text-xs font-semibold`,
                  style: { color: z },
                  children: (0, A.jsx)(n, {
                    id: `learningBlock.phFromConcentration.lowHydronium`,
                    defaultMessage: `Basic · lower {hydronium}`,
                    values: { hydronium: I },
                  }),
                }),
              ],
            });
      }));
  }))();
}
$();
export {
  X as PhFromConcentrationCaption,
  Z as PhFromConcentrationControls,
  Q as PhFromConcentrationVisualization,
};
//# sourceMappingURL=visualization-9f4d5ecd9a8a.js.map
