import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { i as f, r as p } from "./learning-block-stroke-9948196f3e51.js";
import { a as m, n as h } from "./adaptive-slider-field-38d0711e14bf.js";
import { n as g, t as _ } from "./type-eb0199ee4cef.js";
var v,
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  ee,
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
  te,
  X,
  Z,
  Q,
  $,
  ne,
  re,
  ie;
function ae() {
  return (ae = e(() => {
    (a(),
      t(),
      h(),
      o(),
      u(),
      f(),
      _(),
      (v = r()),
      (y = g.parameters.dividend),
      (b = g.parameters.divisor),
      (x = { baseMin: 100, baseMax: 999, step: 1 }),
      (S = { baseMin: 2, baseMax: 12, step: 1 }),
      (C = 480),
      (w = 480),
      (T = C / 2),
      (E = 16),
      (D = 16),
      (O = 448),
      (k = 72),
      (A = 40),
      (ee = 108),
      (j = 144),
      (M = 176),
      (N = 56),
      (P = 8),
      (F = 32),
      (I = 24),
      (L = 64),
      (R = 396),
      (z = 352),
      (B = 60),
      (V = `color-mix(in srgb, var(--learning-block-accent) 92%, var(--text-primary))`),
      (H = (e, t, n) => Math.min(Math.max(e, t), n)),
      (U = (e, t, n, r) =>
        H(Math.round(Number.isFinite(e) ? Number(e) : t), n, r)),
      (W = (e) => ({
        dividend: U(e.dividend, y.defaultValue, y.min, y.max),
        divisor: U(e.divisor, b.defaultValue, b.min, b.max),
        stepIndex: Math.max(0, Math.round(e.stepIndex ?? 0)),
      })),
      (G = (e, t) => {
        let n = U(e, y.defaultValue, y.min, y.max),
          r = U(t, b.defaultValue, b.min, b.max),
          i = String(n).split(``),
          a = i.map(Number),
          o = [],
          s = [{ kind: `setup` }],
          c = 0,
          l = a[0] ?? 0;
        for (; l < r && c < a.length - 1; )
          ((c += 1), (l = l * 10 + (a[c] ?? 0)));
        for (; c < a.length; ) {
          let e = o.length,
            t = Math.floor(l / r),
            n = t * r,
            i = l - n,
            u = s.length;
          s.push({ kind: `divide`, cycleIndex: e });
          let d = s.length;
          s.push({ kind: `multiply`, cycleIndex: e });
          let f = s.length;
          s.push({ kind: `subtract`, cycleIndex: e });
          let p = a[c + 1],
            m,
            h;
          if (
            (p !== void 0 &&
              ((h = i * 10 + p),
              (m = s.length),
              s.push({ kind: `bring`, cycleIndex: e })),
            o.push({
              partialDividend: l,
              quotientDigit: t,
              quotientColumn: c,
              product: n,
              remainder: i,
              nextDigit: p,
              nextPartialDividend: h,
              divideStep: u,
              multiplyStep: d,
              subtractStep: f,
              bringStep: m,
            }),
            p === void 0 || h === void 0)
          )
            break;
          ((c += 1), (l = h));
        }
        let u = o.map((e) => String(e.quotientDigit)).join(``) || `0`,
          d = Number(u),
          f = o.at(-1)?.remainder ?? n;
        return (
          s.push({ kind: `final` }),
          {
            dividend: n,
            divisor: r,
            dividendDigits: i,
            cycles: o,
            steps: s,
            quotient: d,
            quotientText: u,
            remainder: f,
          }
        );
      }),
      (K = (e) => String(Math.round(e))),
      (q = (e, t) => {
        switch (t) {
          case `divide`:
            return e.formatMessage({
              id: `learningBlock.longDivision.step.divide`,
              defaultMessage: `Divide`,
            });
          case `multiply`:
            return e.formatMessage({
              id: `learningBlock.longDivision.step.multiply`,
              defaultMessage: `Multiply`,
            });
          case `subtract`:
            return e.formatMessage({
              id: `learningBlock.longDivision.step.subtract`,
              defaultMessage: `Subtract`,
            });
          case `bring`:
            return e.formatMessage({
              id: `learningBlock.longDivision.step.bringDown`,
              defaultMessage: `Bring down`,
            });
        }
      }),
      (J = (e, t, n) => {
        let r = t.steps[n] ?? t.steps[0],
          i = r.cycleIndex === void 0 ? void 0 : t.cycles[r.cycleIndex];
        switch (r.kind) {
          case `setup`:
            return {
              label: e.formatMessage({
                id: `learningBlock.longDivision.step.setUp`,
                defaultMessage: `Set up`,
              }),
              instruction: e.formatMessage(
                {
                  id: `learningBlock.longDivision.instruction.setUp`,
                  defaultMessage: `Put {dividend} inside the bracket and {divisor} outside.`,
                },
                { dividend: t.dividend, divisor: t.divisor },
              ),
            };
          case `divide`:
            return {
              label: q(e, `divide`),
              instruction: e.formatMessage(
                {
                  id: `learningBlock.longDivision.instruction.divide`,
                  defaultMessage: `How many times does {divisor} fit into {partialDividend}? Write {quotientDigit} on top.`,
                },
                {
                  divisor: t.divisor,
                  partialDividend: i?.partialDividend ?? 0,
                  quotientDigit: i?.quotientDigit ?? 0,
                },
              ),
            };
          case `multiply`:
            return {
              label: q(e, `multiply`),
              instruction: e.formatMessage(
                {
                  id: `learningBlock.longDivision.instruction.multiply`,
                  defaultMessage: `{divisor} × {quotientDigit} = {product}. Write the product below.`,
                },
                {
                  divisor: t.divisor,
                  quotientDigit: i?.quotientDigit ?? 0,
                  product: i?.product ?? 0,
                },
              ),
            };
          case `subtract`:
            return {
              label: q(e, `subtract`),
              instruction: e.formatMessage(
                {
                  id: `learningBlock.longDivision.instruction.subtract`,
                  defaultMessage: `{partialDividend} − {product} = {remainder}.`,
                },
                {
                  partialDividend: i?.partialDividend ?? 0,
                  product: i?.product ?? 0,
                  remainder: i?.remainder ?? 0,
                },
              ),
            };
          case `bring`:
            return {
              label: q(e, `bring`),
              instruction: e.formatMessage(
                {
                  id: `learningBlock.longDivision.instruction.bringDown`,
                  defaultMessage: `Bring down the next digit, {nextDigit}, to make {nextPartialDividend}.`,
                },
                {
                  nextDigit: i?.nextDigit ?? 0,
                  nextPartialDividend: i?.nextPartialDividend ?? 0,
                },
              ),
            };
          case `final`:
            return {
              label: e.formatMessage({
                id: `learningBlock.longDivision.step.answer`,
                defaultMessage: `Answer`,
              }),
              instruction: e.formatMessage(
                {
                  id: `learningBlock.longDivision.instruction.answer`,
                  defaultMessage: `The quotient is {quotient}, with remainder {remainder}.`,
                },
                { quotient: t.quotient, remainder: t.remainder },
              ),
            };
        }
      }),
      (Y = (e, t, n) => {
        let r = t.steps[n] ?? t.steps[0],
          i = r.cycleIndex === void 0 ? void 0 : t.cycles[r.cycleIndex];
        switch (r.kind) {
          case `setup`:
            return e.formatMessage(
              {
                id: `learningBlock.longDivision.caption.setUp`,
                defaultMessage: `We put {dividend} inside the bracket and {divisor} outside.`,
              },
              { dividend: t.dividend, divisor: t.divisor },
            );
          case `divide`:
            return e.formatMessage(
              {
                id: `learningBlock.longDivision.caption.divide`,
                defaultMessage: `{divisor} fits into {partialDividend} {quotientDigit, plural, one {# time} other {# times}}, so we write {quotientDigit} on top.`,
              },
              {
                divisor: t.divisor,
                partialDividend: i?.partialDividend ?? 0,
                quotientDigit: i?.quotientDigit ?? 0,
              },
            );
          case `multiply`:
            return e.formatMessage(
              {
                id: `learningBlock.longDivision.caption.multiply`,
                defaultMessage: `We multiply {divisor} × {quotientDigit} = {product} and write {product} below.`,
              },
              {
                divisor: t.divisor,
                quotientDigit: i?.quotientDigit ?? 0,
                product: i?.product ?? 0,
              },
            );
          case `subtract`:
            return e.formatMessage(
              {
                id: `learningBlock.longDivision.caption.subtract`,
                defaultMessage: `We subtract {product} from {partialDividend} to get {remainder}.`,
              },
              {
                product: i?.product ?? 0,
                partialDividend: i?.partialDividend ?? 0,
                remainder: i?.remainder ?? 0,
              },
            );
          case `bring`:
            return e.formatMessage(
              {
                id: `learningBlock.longDivision.caption.bringDown`,
                defaultMessage: `We bring down {nextDigit} to make {nextPartialDividend}.`,
              },
              {
                nextDigit: i?.nextDigit ?? 0,
                nextPartialDividend: i?.nextPartialDividend ?? 0,
              },
            );
          case `final`:
            return e.formatMessage(
              {
                id: `learningBlock.longDivision.caption.answer`,
                defaultMessage: `The quotient is {quotient} with remainder {remainder}.`,
              },
              { quotient: t.quotient, remainder: t.remainder },
            );
        }
      }),
      (te = (e) =>
        e === `divide` || e === `multiply` || e === `subtract` || e === `bring`
          ? e
          : null),
      (X = (e) => T - ((e - 1) * A) / 2),
      (Z = (e, t) => X(t) + e * A),
      (Q = (e, t, n) => Z(t, n) - (String(e).length - 1) * A),
      ($ = ({
        value: e,
        endColumn: t,
        digitCount: n,
        y: r,
        active: i = !1,
        muted: a = !1,
      }) => {
        let o = String(e).split(``),
          s = t - o.length + 1;
        return (0, v.jsx)(`g`, {
          children: o.map((e, t) =>
            (0, v.jsx)(
              `text`,
              {
                x: Z(s + t, n),
                y: r,
                textAnchor: `middle`,
                fill: i
                  ? V
                  : a
                    ? `var(--text-secondary)`
                    : `var(--text-primary)`,
                className: i ? `text-xs font-semibold` : `text-xs`,
                children: e,
              },
              `${e}-${t}`,
            ),
          ),
        });
      }),
      (ne = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = W(e),
          i = G(r.dividend, r.divisor),
          a = H(r.stepIndex, 0, i.steps.length - 1);
        return (0, v.jsx)(l, {
          children: (0, v.jsx)(s, { children: Y(t, i, a) }),
        });
      }),
      (re = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let a = n(),
          o = W(e),
          { inputSelectorProps: s, safeValue: l } = m({
            allowed: y,
            control: x,
            onChange: (t) =>
              r(
                W({ ...e, dividend: t, stepIndex: 0 }),
                i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            options: { maxFractionDigits: 0 },
            value: o.dividend,
            valuesVersion: t,
          }),
          { inputSelectorProps: u, safeValue: f } = m({
            allowed: b,
            control: S,
            onChange: (t) =>
              r(
                W({ ...e, divisor: t, stepIndex: 0 }),
                i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            options: { maxFractionDigits: 0 },
            value: o.divisor,
            valuesVersion: t,
          }),
          p = G(l, f),
          h = H(o.stepIndex, 0, p.steps.length - 1),
          g = J(a, p, h),
          _ = a.formatMessage({
            id: `learningBlock.longDivision.control.dividend`,
            defaultMessage: `Dividend`,
          }),
          C = a.formatMessage({
            id: `learningBlock.longDivision.control.divisor`,
            defaultMessage: `Divisor`,
          }),
          w = a.formatMessage({
            id: `learningBlock.longDivision.control.step`,
            defaultMessage: `Step`,
          }),
          T = a.formatMessage(
            {
              id: `learningBlock.longDivision.control.stepCount`,
              defaultMessage: `of {stepCount}`,
            },
            { stepCount: p.steps.length },
          ),
          E = a.formatMessage(
            {
              id: `learningBlock.longDivision.stepAriaValue`,
              defaultMessage: `{stepLabel}. {instruction}`,
            },
            { stepLabel: g.label, instruction: g.instruction },
          );
        return (0, v.jsx)(c, {
          children: (0, v.jsx)(d, {
            inputs: [
              { variable: _, ...s, formatValueForInput: K },
              { variable: C, ...u, formatValueForInput: K },
              {
                variable: w,
                unit: T,
                min: 1,
                max: p.steps.length,
                step: 1,
                value: h + 1,
                sliderStyle: `stepped`,
                ariaValueText: E,
                onChange: (e) =>
                  r(
                    {
                      ...o,
                      stepIndex: H(Math.round(e) - 1, 0, p.steps.length - 1),
                    },
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                formatValueForInput: K,
              },
            ],
          }),
        });
      }),
      (ie = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = W(e),
          a = G(i.dividend, i.divisor),
          o = t === `thumbnail`,
          s = o ? a.steps.length - 1 : H(i.stepIndex, 0, a.steps.length - 1),
          c = a.steps[s] ?? a.steps[0],
          l = J(r, a, s),
          u = te(c.kind),
          d = [
            { kind: `divide`, label: q(r, `divide`) },
            { kind: `multiply`, label: q(r, `multiply`) },
            { kind: `subtract`, label: q(r, `subtract`) },
            { kind: `bring`, label: q(r, `bring`) },
          ],
          f =
            s === a.steps.length - 1
              ? r.formatMessage(
                  {
                    id: `learningBlock.longDivision.visualizationAriaLabel.final`,
                    defaultMessage: `Long division of {dividend} by {divisor}. Step {stepNumber} of {stepCount}: {stepLabel}. {instruction} The answer is {quotient} remainder {remainder}.`,
                  },
                  {
                    dividend: a.dividend,
                    divisor: a.divisor,
                    stepNumber: s + 1,
                    stepCount: a.steps.length,
                    stepLabel: l.label,
                    instruction: l.instruction,
                    quotient: a.quotient,
                    remainder: a.remainder,
                  },
                )
              : r.formatMessage(
                  {
                    id: `learningBlock.longDivision.visualizationAriaLabel`,
                    defaultMessage: `Long division of {dividend} by {divisor}. Step {stepNumber} of {stepCount}: {stepLabel}. {instruction}`,
                  },
                  {
                    dividend: a.dividend,
                    divisor: a.divisor,
                    stepNumber: s + 1,
                    stepCount: a.steps.length,
                    stepLabel: l.label,
                    instruction: l.instruction,
                  },
                ),
          m = r.formatMessage({
            id: `learningBlock.longDivision.answerLabel`,
            defaultMessage: `Answer`,
          }),
          h = r.formatMessage(
            {
              id: `learningBlock.longDivision.answerValue`,
              defaultMessage: `{quotient} remainder {remainder}`,
            },
            { quotient: a.quotient, remainder: a.remainder },
          ),
          g = a.dividendDigits.length,
          _ = X(g) - 20,
          y = _ - 16,
          b = Z(g - 1, g) + 20;
        return (0, v.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-6`,
          children: (0, v.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: o ? `120 72 240 320` : `0 0 ${C} ${w}`,
            role: `img`,
            "aria-label": f,
            className: `h-full w-full max-w-[480px]`,
            children: [
              o
                ? null
                : (0, v.jsx)(`foreignObject`, {
                    x: E,
                    y: D,
                    width: O,
                    height: k,
                    children: (0, v.jsx)(`div`, {
                      className: `grid h-full grid-cols-2 grid-rows-2 items-center gap-x-8 text-center`,
                      dir: `ltr`,
                      children: d.map((e) => {
                        let t = u === e.kind;
                        return (0, v.jsx)(
                          `div`,
                          {
                            className: `flex min-w-0 items-center justify-center`,
                            dir: `auto`,
                            children: (0, v.jsx)(`span`, {
                              className: t
                                ? `text-xs font-semibold`
                                : `text-xs`,
                              style: {
                                color: t ? V : `var(--text-secondary)`,
                                overflowWrap: `break-word`,
                              },
                              children: e.label,
                            }),
                          },
                          e.kind,
                        );
                      }),
                    }),
                  }),
              (0, v.jsxs)(`g`, {
                children: [
                  (0, v.jsx)(`text`, {
                    x: y,
                    y: j,
                    textAnchor: `end`,
                    fill: c.kind === `divide` ? V : `var(--text-primary)`,
                    className: `text-xs font-semibold`,
                    children: a.divisor,
                  }),
                  (0, v.jsx)(p, {
                    from: { x: _, y: 152 },
                    to: { x: _, y: 120 },
                    variant: `solidNeutral`,
                    strokeWidth: 2.5,
                  }),
                  (0, v.jsx)(p, {
                    from: { x: _, y: 120 },
                    to: { x: _ + 8, y: 112 },
                    variant: `solidNeutral`,
                    strokeWidth: 2.5,
                  }),
                  (0, v.jsx)(p, {
                    from: { x: _ + 8, y: 112 },
                    to: { x: b, y: 112 },
                    variant: `solidNeutral`,
                    strokeWidth: 2.5,
                  }),
                  a.dividendDigits.map((e, t) => {
                    let n = a.cycles[0],
                      r =
                        c.kind === `divide` &&
                        c.cycleIndex === 0 &&
                        t <= n.quotientColumn;
                    return (0, v.jsx)(
                      `text`,
                      {
                        x: Z(t, g),
                        y: j,
                        textAnchor: `middle`,
                        fill: r ? V : `var(--text-primary)`,
                        className: r ? `text-xs font-semibold` : `text-xs`,
                        children: e,
                      },
                      `dividend-${t}`,
                    );
                  }),
                  a.cycles.map((e, t) => {
                    let n = M + t * N,
                      r = n + F,
                      i = e.multiplyStep <= s,
                      a = e.subtractStep <= s,
                      o = e.bringStep !== void 0 && e.bringStep <= s,
                      l = c.kind === `divide` && c.cycleIndex === t,
                      u = c.kind === `multiply` && c.cycleIndex === t,
                      d = c.kind === `subtract` && c.cycleIndex === t,
                      f = c.kind === `bring` && c.cycleIndex === t,
                      m = c.kind === `divide` && c.cycleIndex === t + 1;
                    return (0, v.jsxs)(
                      `g`,
                      {
                        children: [
                          e.divideStep <= s
                            ? (0, v.jsx)(`text`, {
                                x: Z(e.quotientColumn, g),
                                y: ee,
                                textAnchor: `middle`,
                                fill: l ? V : `var(--text-primary)`,
                                className: `text-xs font-semibold`,
                                children: e.quotientDigit,
                              })
                            : null,
                          i
                            ? (0, v.jsx)($, {
                                value: e.product,
                                endColumn: e.quotientColumn,
                                digitCount: g,
                                y: n,
                                active: u,
                                muted: !u,
                              })
                            : null,
                          a
                            ? (0, v.jsxs)(v.Fragment, {
                                children: [
                                  (0, v.jsx)(`text`, {
                                    x: Q(e.product, e.quotientColumn, g) - 24,
                                    y: n,
                                    fill: d ? V : `var(--text-secondary)`,
                                    className: `text-xs font-semibold`,
                                    children: `−`,
                                  }),
                                  (0, v.jsx)(p, {
                                    from: {
                                      x:
                                        Q(
                                          Math.max(
                                            e.partialDividend,
                                            e.product,
                                            e.remainder,
                                          ),
                                          e.quotientColumn,
                                          g,
                                        ) - 24,
                                      y: n + P,
                                    },
                                    to: {
                                      x: Z(e.quotientColumn, g) + 16,
                                      y: n + P,
                                    },
                                    variant: d ? `solidAccent` : `solidNeutral`,
                                    color: d ? V : `var(--border-heavy)`,
                                    strokeWidth: 2,
                                    className: `transition-colors duration-200`,
                                  }),
                                  (0, v.jsx)($, {
                                    value: o
                                      ? (e.nextPartialDividend ?? e.remainder)
                                      : e.remainder,
                                    endColumn: o
                                      ? e.quotientColumn + 1
                                      : e.quotientColumn,
                                    digitCount: g,
                                    y: r,
                                    active: d || f || m,
                                  }),
                                  f
                                    ? (0, v.jsx)(p, {
                                        from: {
                                          x: Z(e.quotientColumn + 1, g),
                                          y: 154,
                                        },
                                        to: {
                                          x: Z(e.quotientColumn + 1, g),
                                          y: r - I,
                                        },
                                        variant: `roundedArrowAccent`,
                                        color: V,
                                      })
                                    : null,
                                ],
                              })
                            : null,
                        ],
                      },
                      `cycle-${t}`,
                    );
                  }),
                  s === a.steps.length - 1
                    ? (0, v.jsx)(`foreignObject`, {
                        x: L,
                        y: R,
                        width: z,
                        height: B,
                        children: (0, v.jsxs)(`div`, {
                          className: `flex h-full flex-col items-center justify-center text-center`,
                          dir: `auto`,
                          children: [
                            (0, v.jsx)(`span`, {
                              className: `text-xs`,
                              style: { color: `var(--text-secondary)` },
                              children: m,
                            }),
                            (0, v.jsx)(`span`, {
                              className: `text-xs font-semibold`,
                              style: { color: V, overflowWrap: `anywhere` },
                              children: h,
                            }),
                          ],
                        }),
                      })
                    : null,
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
ae();
export {
  ne as LongDivisionCaption,
  re as LongDivisionControls,
  ie as LongDivisionVisualization,
};
//# sourceMappingURL=visualization-a09d187c507c.js.map
