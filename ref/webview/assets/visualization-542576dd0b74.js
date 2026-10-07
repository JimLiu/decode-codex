import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as _,
  c as v,
  i as y,
  l as b,
  n as x,
  r as S,
  s as C,
  t as w,
} from "./model-d8a30bda1b33.js";
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (c(),
      a(),
      r(),
      l(),
      p(),
      h(),
      v(),
      (T = o()),
      (E = { width: 384, height: 236 }),
      (D = E.width / 2),
      (O = 92),
      (k = 116),
      (A = 148),
      (j = 164),
      (M = 18),
      (N = Math.max(Math.abs(x.min), Math.abs(x.max))),
      (P = D - N * M),
      (F = D + N * M),
      (I = `var(--learning-block-accent)`),
      (L = `var(--text-primary)`),
      (R = `var(--text-secondary)`),
      (z = 0.68),
      (B = (e, t) => {
        let n = Math.max(0, Math.round(-Math.log10(t)));
        return e.toFixed(n);
      }),
      (V = (e) => String(Math.round(e))),
      (H = ({ values: e }) => {
        "use forget";
        return (0, T.jsx)(f, {
          children: (0, T.jsx)(u, { content: S(e), format: `katex` }),
        });
      }),
      (U = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = e.precision,
          o = C(a),
          c = y(e, a),
          l = r.formatMessage({
            id: `learningBlock.scientificNotation.coefficientLabel`,
            defaultMessage: `Coefficient`,
          }),
          u = r.formatMessage({
            id: `learningBlock.scientificNotation.exponentLabel`,
            defaultMessage: `Exponent`,
          }),
          f =
            c.direction === `none`
              ? r.formatMessage(
                  {
                    id: `learningBlock.scientificNotation.exponentValueZero`,
                    defaultMessage: `{exponent}; the decimal point stays in place`,
                  },
                  { exponent: c.safeValues.exponent },
                )
              : c.direction === `left`
                ? r.formatMessage(
                    {
                      id: `learningBlock.scientificNotation.exponentValueLeft`,
                      defaultMessage: `{exponent}; move the decimal point {places, plural, one {# place} other {# places}} to the left`,
                    },
                    { exponent: c.safeValues.exponent, places: c.places },
                  )
                : r.formatMessage(
                    {
                      id: `learningBlock.scientificNotation.exponentValueRight`,
                      defaultMessage: `{exponent}; move the decimal point {places, plural, one {# place} other {# places}} to the right`,
                    },
                    { exponent: c.safeValues.exponent, places: c.places },
                  ),
          p = (e, n) => {
            t(
              (t) => b({ ...t, [e]: n }),
              s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, T.jsx)(d, {
          screenReaderContent: (0, T.jsx)(n, {
            id: `learningBlock.scientificNotation.controlsDescription`,
            defaultMessage: `Choose a coefficient and an exponent. The exponent tells how many places and which direction to move the decimal point. The decimal notation updates immediately.`,
          }),
          children: (0, T.jsx)(m, {
            inputs: [
              {
                variable: l,
                variableFormat: `text`,
                min: w.min,
                max: _(a),
                step: o,
                value: c.safeValues.coefficient,
                displayValue: c.safeValues.coefficient,
                formatValueForInput: B,
                ariaLabel: l,
                ariaValueText: c.coefficientText,
                onChange: (e) => p(`coefficient`, e),
              },
              {
                variable: u,
                variableFormat: `text`,
                min: x.min,
                max: x.max,
                step: x.step,
                value: c.safeValues.exponent,
                displayValue: c.safeValues.exponent,
                formatValueForInput: V,
                ariaLabel: u,
                ariaValueText: f,
                onChange: (e) => p(`exponent`, e),
              },
            ],
          }),
        });
      }),
      (W = ({ values: e, presentationMode: n }) => {
        "use forget";
        let r = i(),
          a = y(e),
          o = r.formatMessage(
            {
              id: `learningBlock.scientificNotation.thumbnailDescription`,
              defaultMessage: `{coefficient} times ten to the power of {exponent} equals {expanded}.`,
            },
            {
              coefficient: a.coefficientText,
              exponent: a.safeValues.exponent,
              expanded: a.expandedText,
            },
          );
        if (n === `thumbnail`) {
          let e = a.paddedDigits.length,
            n = Math.min(10, 70 / e),
            r = (96 - e * n) / 2,
            i = (e) => r + e * n,
            s = i(a.sourceDecimalIndex),
            c = i(a.destinationDecimalIndex);
          return (0, T.jsxs)(`svg`, {
            viewBox: `0 0 96 96`,
            className: `h-full w-full`,
            role: `img`,
            "aria-label": o,
            children: [
              a.direction === `none`
                ? null
                : (0, T.jsx)(g, {
                    from: { x: s, y: 26 },
                    to: { x: c, y: 26 },
                    variant: `roundedArrowAccent`,
                    strokeWidth: 3,
                    arrowHeadLength: 7,
                    arrowHeadHalfWidth: 5,
                  }),
              (0, T.jsx)(g, {
                from: { x: r, y: 72 },
                to: { x: i(e), y: 72 },
                variant: `solidNeutral`,
                opacity: 0.24,
              }),
              a.paddedDigits.map((e, r) => {
                let o = a.sourceDecimalIndex - 1,
                  s = r >= o && r < o + a.digits.length;
                return (0, T.jsx)(
                  `text`,
                  {
                    x: i(r) + n / 2,
                    y: 58,
                    textAnchor: `middle`,
                    fill: s ? L : R,
                    fillOpacity: s ? 1 : z,
                    className: t(`text-xs`, s && `font-semibold`),
                    children: e,
                  },
                  `thumbnail-digit-${r}`,
                );
              }),
              s === c
                ? null
                : (0, T.jsx)(`circle`, {
                    cx: s,
                    cy: 72,
                    r: 3,
                    fill: I,
                    opacity: 0.4,
                  }),
              (0, T.jsx)(`circle`, { cx: c, cy: 72, r: 3, fill: I }),
            ],
          });
        }
        let s = a.paddedDigits.length,
          c = M,
          l = (e) => D + (e - a.sourceDecimalIndex) * c,
          u = D,
          d = l(a.destinationDecimalIndex),
          f = a.sourceDecimalIndex - 1,
          p = O,
          m = u,
          h = d,
          _ =
            a.direction === `none`
              ? r.formatMessage({
                  id: `learningBlock.scientificNotation.visibleMovementZero`,
                  defaultMessage: `Decimal stays in place`,
                })
              : a.direction === `left`
                ? r.formatMessage(
                    {
                      id: `learningBlock.scientificNotation.visibleMovementLeft`,
                      defaultMessage: `Move decimal {places, plural, one {# place} other {# places}} left`,
                    },
                    { places: a.places },
                  )
                : r.formatMessage(
                    {
                      id: `learningBlock.scientificNotation.visibleMovementRight`,
                      defaultMessage: `Move decimal {places, plural, one {# place} other {# places}} right`,
                    },
                    { places: a.places },
                  ),
          v = r.formatMessage({
            id: `learningBlock.scientificNotation.visibleStartLabel`,
            defaultMessage: `start`,
          }),
          b = r.formatMessage({
            id: `learningBlock.scientificNotation.visibleDestinationLabel`,
            defaultMessage: `new decimal`,
          }),
          x = r.formatMessage({
            id: `learningBlock.scientificNotation.visibleStationaryLabel`,
            defaultMessage: `decimal (start = new)`,
          }),
          S =
            a.direction === `none`
              ? r.formatMessage(
                  {
                    id: `learningBlock.scientificNotation.visualDescriptionZero`,
                    defaultMessage: `{coefficient} times ten to the power of {exponent}. The decimal point stays in place. In decimal notation, this is {expanded}.`,
                  },
                  {
                    coefficient: a.coefficientText,
                    exponent: a.safeValues.exponent,
                    expanded: a.expandedText,
                  },
                )
              : a.direction === `left`
                ? r.formatMessage(
                    {
                      id: `learningBlock.scientificNotation.visualDescriptionLeft`,
                      defaultMessage: `{coefficient} times ten to the power of {exponent}. Move the decimal point {places, plural, one {# place} other {# places}} to the left. In decimal notation, this is {expanded}.`,
                    },
                    {
                      coefficient: a.coefficientText,
                      exponent: a.safeValues.exponent,
                      places: a.places,
                      expanded: a.expandedText,
                    },
                  )
                : r.formatMessage(
                    {
                      id: `learningBlock.scientificNotation.visualDescriptionRight`,
                      defaultMessage: `{coefficient} times ten to the power of {exponent}. Move the decimal point {places, plural, one {# place} other {# places}} to the right. In decimal notation, this is {expanded}.`,
                    },
                    {
                      coefficient: a.coefficientText,
                      exponent: a.safeValues.exponent,
                      places: a.places,
                      expanded: a.expandedText,
                    },
                  );
        return (0, T.jsxs)(`svg`, {
          viewBox: `0 0 ${E.width} ${E.height}`,
          className: `h-full w-full`,
          role: `img`,
          "aria-label": S,
          children: [
            (0, T.jsx)(`text`, {
              x: D,
              y: 28,
              textAnchor: `middle`,
              fill: L,
              className: `text-xs font-semibold`,
              children: _,
            }),
            a.direction === `none`
              ? (0, T.jsxs)(`g`, {
                  children: [
                    (0, T.jsx)(`circle`, { cx: 118, cy: 52, r: 4, fill: I }),
                    (0, T.jsx)(`text`, {
                      x: 130,
                      y: 56,
                      fill: R,
                      className: `text-xs`,
                      children: x,
                    }),
                  ],
                })
              : (0, T.jsxs)(`g`, {
                  children: [
                    (0, T.jsx)(`circle`, {
                      cx: 104,
                      cy: 52,
                      r: 4,
                      fill: I,
                      opacity: 0.4,
                    }),
                    (0, T.jsx)(`text`, {
                      x: 116,
                      y: 56,
                      fill: R,
                      className: `text-xs`,
                      children: v,
                    }),
                    (0, T.jsx)(`circle`, { cx: 210, cy: 52, r: 4, fill: I }),
                    (0, T.jsx)(`text`, {
                      x: 222,
                      y: 56,
                      fill: R,
                      className: `text-xs`,
                      children: b,
                    }),
                  ],
                }),
            a.direction === `none`
              ? null
              : (0, T.jsx)(g, {
                  from: { x: m, y: p },
                  to: { x: h, y: p },
                  variant: `roundedArrowAccent`,
                  strokeWidth: 3,
                  arrowHeadLength: 9,
                  arrowHeadHalfWidth: 7,
                }),
            (0, T.jsx)(g, {
              from: { x: P, y: j },
              to: { x: F, y: j },
              variant: `solidNeutral`,
              opacity: 0.22,
            }),
            Array.from({ length: s + 1 }).map((e, t) => {
              let n = l(t);
              return (0, T.jsx)(
                g,
                {
                  from: { x: n, y: k },
                  to: { x: n, y: 172 },
                  variant: `guideDashed`,
                },
                `guide-${t}`,
              );
            }),
            a.paddedDigits.map((e, n) => {
              let r = n >= f && n < f + a.digits.length;
              return (0, T.jsx)(
                `text`,
                {
                  x: l(n) + c / 2,
                  y: A,
                  textAnchor: `middle`,
                  fill: r ? L : R,
                  fillOpacity: r ? 1 : z,
                  className: t(`text-xs`, r && `font-semibold`),
                  children: e,
                },
                `${n}-${e}`,
              );
            }),
            (0, T.jsx)(`circle`, { cx: d, cy: j, r: 4, fill: I }),
            u === d
              ? null
              : (0, T.jsx)(`circle`, {
                  cx: u,
                  cy: j,
                  r: 4,
                  fill: I,
                  opacity: 0.4,
                }),
          ],
        });
      }));
  }))();
}
G();
export {
  H as ScientificNotationCaption,
  U as ScientificNotationControls,
  W as ScientificNotationVisualization,
};
//# sourceMappingURL=visualization-542576dd0b74.js.map
