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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import { a as h, n as g } from "./adaptive-slider-field-38d0711e14bf.js";
import { i as _, n as v, r as y, t as b } from "./model-6ab8da229be6.js";
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      n(),
      d(),
      g(),
      s(),
      p(),
      y(),
      (x = i()),
      (S = 6),
      (C = 50),
      (w = 43),
      (T = 41.8),
      (E = Math.ceil(b.max / S)),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--bg-secondary)`),
      (k = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (A = (e) => String(Math.round(e))),
      (j = (e, t = w) => {
        let n = ((e - 90) * Math.PI) / 180;
        return { x: C + t * Math.cos(n), y: C + t * Math.sin(n) };
      }),
      (M = (e) => {
        let t = j((e * 360) / S),
          n = j(((e + 1) * 360) / S);
        return [
          `M ${C} ${C}`,
          `L ${t.x} ${t.y}`,
          `A ${w} ${w} 0 0 1 ${n.x} ${n.y}`,
          `Z`,
        ].join(` `);
      }),
      (N = ({ compact: e, filledSectors: t }) =>
        (0, x.jsx)(`div`, {
          "data-filled-sixths": t,
          className: `flex shrink-0 items-center justify-center`,
          children: (0, x.jsxs)(`svg`, {
            viewBox: `0 0 100 100`,
            "aria-hidden": `true`,
            className: e ? `size-6 overflow-hidden` : `size-20 overflow-hidden`,
            children: [
              Array.from({ length: S }, (e, n) =>
                (0, x.jsx)(`path`, { d: M(n), fill: n < t ? D : O }, n),
              ),
              Array.from({ length: S }, (e, t) =>
                (0, x.jsx)(
                  m,
                  {
                    from: { x: C, y: C },
                    to: j((t * 360) / S, T),
                    variant: `solidNeutral`,
                    color: k,
                    strokeWidth: 2.4,
                  },
                  t,
                ),
              ),
            ],
          }),
        })),
      (P = ({ values: e, setValues: n, valuesVersion: i }) => {
        "use forget";
        let o = r(),
          s = _(e),
          { inputSelectorProps: c } = h({
            allowed: b,
            control: v,
            onChange: (t) => {
              n(
                { ...e, numerator: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: s.numerator,
            valuesVersion: i,
          }),
          u = o.formatMessage({
            id: `learningBlock.mixedNumbers.numberOfSixths`,
            defaultMessage: `Number of sixth-size pieces`,
          }),
          d = o.formatMessage({
            id: `learningBlock.mixedNumbers.numerator`,
            defaultMessage: `Numerator`,
          });
        return (0, x.jsx)(l, {
          screenReaderContent: (0, x.jsx)(t, {
            id: `learningBlock.mixedNumbers.controlInstructions`,
            defaultMessage: `Change the number of sixth-size pieces. The circles regroup the pieces into full circles and show any sixths left over.`,
          }),
          children: (0, x.jsx)(f, {
            inputs: [
              {
                ...c,
                ariaLabel: u,
                displayValue: s.numerator,
                formatValueForInput: A,
                variable: d,
                variableFormat: `text`,
              },
            ],
          }),
        });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { denominator: i, numerator: a, remainder: o, whole: s } = _(e),
          c = t === `thumbnail`,
          l = s + +(o > 0),
          u =
            o === 0
              ? n.formatMessage(
                  {
                    id: `learningBlock.mixedNumbers.visualizationExactSummary`,
                    defaultMessage: `The improper fraction {numerator} over {denominator} is shown as {whole, plural, one {# whole circle} other {# whole circles}}, with no sixths left over. It equals the whole number {whole}.`,
                  },
                  { denominator: i, numerator: a, whole: s },
                )
              : n.formatMessage(
                  {
                    id: `learningBlock.mixedNumbers.visualizationSummary`,
                    defaultMessage: `The improper fraction {numerator} over {denominator} is shown as {whole, plural, one {# whole circle} other {# whole circles}} and {remainder, plural, one {# sixth} other {# sixths}} of another circle. It equals the mixed number {whole} and {remainder, plural, one {# sixth} other {# sixths}}.`,
                  },
                  { denominator: i, numerator: a, remainder: o, whole: s },
                );
        return (0, x.jsx)(`div`, {
          className: c
            ? `flex h-full w-full items-center justify-center p-1.5`
            : `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center p-6`,
          children: (0, x.jsx)(`div`, {
            role: `img`,
            "aria-label": u,
            className: `flex w-full max-w-[420px] items-center justify-center`,
            children: (0, x.jsx)(`div`, {
              "data-mixed-number-section": `circle-grid`,
              className: c
                ? `grid grid-cols-3 grid-rows-2 gap-1`
                : `grid grid-cols-3 grid-rows-2 gap-4`,
              children: Array.from({ length: E }, (e, t) => {
                let n = t < l;
                return (0, x.jsx)(
                  `div`,
                  {
                    "data-mixed-number-slot": t,
                    className: c ? `size-6` : `size-20`,
                    children: n
                      ? (0, x.jsx)(N, {
                          compact: c,
                          filledSectors: n && t === s && o > 0 ? o : S,
                        })
                      : null,
                  },
                  t,
                );
              }),
            }),
          }),
        });
      }),
      (I = ({ values: e }) => {
        "use forget";
        let t = r(),
          { numerator: n, remainder: i, whole: a } = _(e),
          o =
            i === 0
              ? t.formatMessage(
                  {
                    id: `learningBlock.mixedNumbers.regroupingExactResult`,
                    defaultMessage: `{numerator} sixths regroup into {whole, plural, one {# whole} other {# wholes}} with no sixths left over`,
                  },
                  { numerator: n, whole: a },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.mixedNumbers.regroupingResult`,
                    defaultMessage: `{numerator} sixths regroup into {whole, plural, one {# whole} other {# wholes}} and {remainder, plural, one {# sixth} other {# sixths}} left over`,
                  },
                  { numerator: n, remainder: i, whole: a },
                );
        return (0, x.jsx)(u, { children: (0, x.jsx)(c, { children: o }) });
      }));
  }))();
}
L();
export {
  I as MixedNumbersCaption,
  P as MixedNumbersControls,
  F as MixedNumbersVisualization,
};
//# sourceMappingURL=visualization-f92034cd9560.js.map
