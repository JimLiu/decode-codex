import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, t as _ } from "./model-e852ad5f07c0.js";
var v, y, b, x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    ((v = a()),
      r(),
      s(),
      f(),
      m(),
      g(),
      (y = o()),
      (b = t({
        saturated: {
          id: `learningBlock.saturatedSolution.state.saturated`,
          defaultMessage: `Saturated`,
        },
        unsaturated: {
          id: `learningBlock.saturatedSolution.state.unsaturated`,
          defaultMessage: `Unsaturated`,
        },
      })),
      (x = `var(--border-heavy)`),
      (S = `var(--learning-block-accent-surface)`),
      (C = `var(--learning-block-color-primary)`),
      (w = `var(--learning-block-color-secondary)`),
      (T = (e, t) => e.formatNumber(t, { maximumFractionDigits: 1 })),
      (E = (e, t, n, r) => ({
        x: t + 20 + ((e * 31) % (r - 40)),
        y: n + 15 + ((e * 43 + Math.floor(e / 5) * 11) % 98),
      })),
      (D = ({ id: e, x: t, dissolvedGrams: n, excessGrams: r, compact: i }) => {
        let a = i ? 128 : 144,
          o = Math.round((n / 36) * (i ? 12 : 36)),
          s = Math.round((r / 36) * (i ? 12 : 30)),
          c = `M ${t + 5} 22 L ${t + 10} 191 Q ${t + 10} 204 ${t + a / 2} 204 Q ${t + a - 10} 204 ${t + a - 10} 191 L ${t + a - 5} 22`,
          l = `M ${t + 13} 24 L ${t + 16} 191 Q ${t + 16} 199 ${t + a / 2} 199 Q ${t + a - 16} 199 ${t + a - 16} 191 L ${t + a - 13} 24 Z`;
        return (0, y.jsxs)(`g`, {
          children: [
            (0, y.jsx)(`defs`, {
              children: (0, y.jsx)(`clipPath`, {
                id: e,
                children: (0, y.jsx)(`path`, { d: l }),
              }),
            }),
            (0, y.jsxs)(`g`, {
              clipPath: `url(#${e})`,
              children: [
                (0, y.jsx)(`rect`, {
                  x: t + 13,
                  y: 66,
                  width: a - 26,
                  height: 138,
                  fill: S,
                }),
                (0, y.jsx)(`ellipse`, {
                  cx: t + a / 2,
                  cy: 66,
                  rx: a / 2 - 13,
                  ry: `6`,
                  fill: C,
                  opacity: `0.18`,
                }),
                Array.from({ length: o }, (n, r) => {
                  let o = E(r, t, 66, a);
                  return (0, y.jsx)(
                    `circle`,
                    {
                      cx: o.x,
                      cy: o.y,
                      r: i ? 5.4 : 3.8,
                      fill: C,
                      opacity: `0.9`,
                    },
                    `${e}-dissolved-${r}`,
                  );
                }),
                Array.from({ length: s }, (n, r) => {
                  let a = i ? 6 : 10,
                    o = r % a,
                    s = Math.floor(r / a);
                  return (0, y.jsx)(
                    `rect`,
                    {
                      x: t + 20 + o * (i ? 15 : 10.5) + (s % 2) * 4,
                      y: 191 - s * (i ? 10 : 8),
                      width: i ? 12 : 7,
                      height: i ? 8 : 6,
                      rx: `1.5`,
                      fill: w,
                      opacity: `0.94`,
                    },
                    `${e}-solid-${r}`,
                  );
                }),
                s > 0
                  ? (0, y.jsxs)(y.Fragment, {
                      children: [
                        (0, y.jsx)(h, {
                          from: { x: t + 48, y: 168 },
                          to: { x: t + 48, y: 143 },
                          variant: `roundedArrowAccent`,
                          strokeWidth: i ? 3.5 : 2.5,
                          arrowHeadLength: i ? 9 : 7,
                          arrowHeadHalfWidth: i ? 5 : 4,
                        }),
                        (0, y.jsx)(h, {
                          from: { x: t + 78, y: 143 },
                          to: { x: t + 78, y: 168 },
                          variant: `roundedArrowAccent`,
                          strokeWidth: i ? 3.5 : 2.5,
                          arrowHeadLength: i ? 9 : 7,
                          arrowHeadHalfWidth: i ? 5 : 4,
                        }),
                      ],
                    })
                  : null,
              ],
            }),
            (0, y.jsx)(`path`, {
              d: c,
              fill: `none`,
              stroke: x,
              strokeWidth: i ? 4 : 3,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, y.jsx)(`ellipse`, {
              cx: t + a / 2,
              cy: 22,
              rx: a / 2 - 5,
              ry: `7`,
              fill: `none`,
              stroke: x,
              strokeWidth: i ? 3.5 : 2.5,
            }),
          ],
        });
      }),
      (O = ({
        id: e,
        dissolvedGrams: t,
        excessGrams: n,
        compact: r,
        wide: i = !1,
      }) => {
        let a = r ? `0 0 304 220` : i ? `0 0 520 220` : `0 0 408 220`,
          o = r ? 10 : i ? 58 : 18,
          s = r ? 166 : i ? 318 : 246;
        return (0, y.jsxs)(`svg`, {
          "aria-hidden": !0,
          className: r
            ? `h-full max-h-[116px] w-full max-w-[156px]`
            : i
              ? `hidden h-[236px] min-h-[236px] w-full max-w-[558px] sm:block`
              : `h-full max-h-[220px] min-h-0 w-full max-w-[408px] sm:hidden`,
          viewBox: a,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, y.jsx)(D, {
              id: `${e}-reference`,
              x: o,
              dissolvedGrams: 24,
              excessGrams: 0,
              compact: r,
            }),
            (0, y.jsx)(D, {
              id: `${e}-adjustable`,
              x: s,
              dissolvedGrams: t,
              excessGrams: n,
              compact: r,
            }),
          ],
        });
      }),
      (k = ({ values: e, presentationMode: t }) => {
        let r = i(),
          a = (0, v.useId)().replace(/:/g, ``),
          o = t === `thumbnail`,
          s = _(e),
          c = r.formatMessage(s.isSaturated ? b.saturated : b.unsaturated),
          l = r.formatMessage(
            {
              id: `learningBlock.saturatedSolution.visualizationDescription`,
              defaultMessage: `Illustrative solution comparison. Both beakers contain {solventCount, plural, one {{solvent} milliliter} other {{solvent} milliliters}} of solvent at {temperatureCount, plural, one {{temperature} degree Celsius} other {{temperature} degrees Celsius}} with a solubility limit of {limitCount, plural, one {{limit} gram} other {{limit} grams}}. The unsaturated reference has {referenceCount, plural, one {{reference} gram} other {{reference} grams}} dissolved and no solid remaining. The adjustable beaker has {addedCount, plural, one {{added} gram} other {{added} grams}} added: {dissolvedCount, plural, one {{dissolved} gram} other {{dissolved} grams}} dissolved and {excessCount, plural, one {{excess} gram} other {{excess} grams}} undissolved. It is {state, select, saturated {saturated} other {unsaturated}}.`,
            },
            {
              solvent: r.formatNumber(100),
              solventCount: 100,
              temperature: r.formatNumber(20),
              temperatureCount: 20,
              limit: T(r, 36),
              limitCount: 36,
              reference: T(r, 24),
              referenceCount: 24,
              added: T(r, s.addedGrams),
              addedCount: s.addedGrams,
              dissolved: T(r, s.dissolvedGrams),
              dissolvedCount: s.dissolvedGrams,
              excess: T(r, s.excessGrams),
              excessCount: s.excessGrams,
              state: s.isSaturated ? `saturated` : `unsaturated`,
            },
          );
        return (0, y.jsxs)(`div`, {
          role: `img`,
          "aria-label": l,
          "data-learning-block-wide-width": `42rem`,
          className: o
            ? `text-token-text-primary mx-auto flex h-full w-full items-center justify-center`
            : `text-token-text-primary mx-auto flex h-full min-h-0 w-full max-w-[606px] min-w-0 flex-col items-center justify-center px-6 pb-6 sm:pb-3`,
          children: [
            o
              ? null
              : (0, y.jsxs)(`div`, {
                  className: `grid min-h-10 w-full grid-cols-2 gap-4 text-center`,
                  children: [
                    (0, y.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, y.jsx)(`div`, {
                          className: `text-xs font-semibold`,
                          children: (0, y.jsx)(n, {
                            id: `learningBlock.saturatedSolution.referenceTitle`,
                            defaultMessage: `Unsaturated reference`,
                          }),
                        }),
                        (0, y.jsx)(`div`, {
                          className: `text-token-text-secondary text-xs`,
                          children: (0, y.jsx)(n, {
                            id: `learningBlock.saturatedSolution.referenceAmount`,
                            defaultMessage: `{reference} g dissolved`,
                            values: { reference: T(r, 24) },
                          }),
                        }),
                      ],
                    }),
                    (0, y.jsxs)(`div`, {
                      className: `min-w-0`,
                      children: [
                        (0, y.jsx)(`div`, {
                          className: `text-xs font-semibold`,
                          children: c,
                        }),
                        (0, y.jsx)(`div`, {
                          className: `text-token-text-secondary text-xs`,
                          children: (0, y.jsx)(n, {
                            id: `learningBlock.saturatedSolution.adjustableAmount`,
                            defaultMessage: `{dissolved} g dissolved`,
                            values: { dissolved: T(r, s.dissolvedGrams) },
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
            (0, y.jsx)(O, {
              id: `${a}-${o ? `thumbnail` : `narrow`}`,
              dissolvedGrams: s.dissolvedGrams,
              excessGrams: s.excessGrams,
              compact: o,
            }),
            o
              ? null
              : (0, y.jsx)(O, {
                  id: `${a}-wide`,
                  dissolvedGrams: s.dissolvedGrams,
                  excessGrams: s.excessGrams,
                  compact: !1,
                  wide: !0,
                }),
            o
              ? null
              : (0, y.jsxs)(y.Fragment, {
                  children: [
                    (0, y.jsxs)(`div`, {
                      className: `grid min-h-10 w-full grid-cols-2 gap-4 text-center`,
                      children: [
                        (0, y.jsx)(`div`, {
                          className: `text-token-text-secondary text-xs`,
                          children: (0, y.jsx)(n, {
                            id: `learningBlock.saturatedSolution.noSolid`,
                            defaultMessage: `All solute dissolved`,
                          }),
                        }),
                        (0, y.jsx)(`div`, {
                          className: `text-xs font-semibold`,
                          children:
                            s.excessGrams > 0
                              ? (0, y.jsx)(n, {
                                  id: `learningBlock.saturatedSolution.excessSolid`,
                                  defaultMessage: `{excess} g excess solid`,
                                  values: { excess: T(r, s.excessGrams) },
                                })
                              : (0, y.jsx)(`span`, {
                                  className: `text-token-text-secondary`,
                                  children: (0, y.jsx)(n, {
                                    id: `learningBlock.saturatedSolution.noExcess`,
                                    defaultMessage: `All solute dissolved`,
                                  }),
                                }),
                        }),
                      ],
                    }),
                    (0, y.jsx)(`div`, {
                      className: `text-token-text-tertiary min-h-5 text-center text-xs`,
                      children: (0, y.jsx)(n, {
                        id: `learningBlock.saturatedSolution.fixedConditions`,
                        defaultMessage: `Example: {limit} g limit · {solvent} mL · {temperature} °C`,
                        values: {
                          limit: T(r, 36),
                          solvent: r.formatNumber(100),
                          temperature: r.formatNumber(20),
                        },
                      }),
                    }),
                  ],
                }),
          ],
        });
      }),
      (A = ({ values: e, setValues: t }) => {
        let n = i(),
          r = _(e);
        return (0, y.jsx)(l, {
          screenReaderContent: n.formatMessage(
            {
              id: `learningBlock.saturatedSolution.controlsDescription`,
              defaultMessage: `Change the amount of solid solute added in this illustrative example. Below {limitCount, plural, one {{limit} gram} other {{limit} grams}} all of it dissolves. At and above {limitCount, plural, one {{limit} gram} other {{limit} grams}} the dissolved amount stays fixed and any additional solute remains as solid.`,
            },
            { limit: T(n, 36), limitCount: 36 },
          ),
          children: (0, y.jsx)(p, {
            inputs: [
              d(
                `soluteAddedGrams`,
                { min: 0, max: 72, step: 1, unit: `g` },
                e,
                t,
                {
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.saturatedSolution.soluteAddedControl`,
                    defaultMessage: `Solid solute added`,
                  }),
                  ariaValueText: n.formatMessage(
                    {
                      id: `learningBlock.saturatedSolution.soluteAddedValue`,
                      defaultMessage: `{addedCount, plural, one {{added} gram} other {{added} grams}} added, {dissolvedCount, plural, one {{dissolved} gram} other {{dissolved} grams}} dissolved, {excessCount, plural, one {{excess} gram} other {{excess} grams}} undissolved`,
                    },
                    {
                      added: T(n, r.addedGrams),
                      addedCount: r.addedGrams,
                      dissolved: T(n, r.dissolvedGrams),
                      dissolvedCount: r.dissolvedGrams,
                      excess: T(n, r.excessGrams),
                      excessCount: r.excessGrams,
                    },
                  ),
                  value: r.addedGrams,
                  variable: n.formatMessage({
                    id: `learningBlock.saturatedSolution.soluteAddedLabel`,
                    defaultMessage: `Solute added`,
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (j = ({ values: e }) => {
        let t = i(),
          r = _(e);
        return (0, y.jsx)(u, {
          reserveLines: 2,
          children: (0, y.jsx)(c, {
            children:
              r.addedGrams < 36
                ? (0, y.jsx)(n, {
                    id: `learningBlock.saturatedSolution.caption.unsaturated`,
                    defaultMessage: `All {added} g dissolves; the solution can dissolve more`,
                    values: { added: T(t, r.addedGrams) },
                  })
                : r.excessGrams === 0
                  ? (0, y.jsx)(n, {
                      id: `learningBlock.saturatedSolution.caption.limit`,
                      defaultMessage: `At the {limit} g limit; any more remains undissolved`,
                      values: { limit: T(t, 36) },
                    })
                  : (0, y.jsx)(n, {
                      id: `learningBlock.saturatedSolution.caption.saturated`,
                      defaultMessage: `Dissolved amount stays at {limit} g; particles still exchange at equilibrium`,
                      values: { limit: T(t, 36) },
                    }),
          }),
        });
      }));
  }))();
}
M();
export { j as Caption, A as Controls, k as Visualization };
//# sourceMappingURL=visualization-6997bc9fc185.js.map
