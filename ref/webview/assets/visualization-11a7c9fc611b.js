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
import { n as f, t as p } from "./learning-block-katex-c3eca68090f3.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as ee, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as _, t as v } from "./type-b2d049022561.js";
var y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (v(),
      (y = { ..._.parameters.numerator, step: 1 }),
      (b = { ..._.parameters.denominator, step: 1 }),
      (x = (e, t, n) => Math.min(Math.max(e, t), n)),
      (S = (e, t, n, r) =>
        Number.isFinite(e) ? x(Math.round(e ?? t), n, r) : t),
      (C = (e, t) => {
        let n = Math.abs(Math.round(e)),
          r = Math.abs(Math.round(t));
        for (; r !== 0; ) {
          let e = n % r;
          ((n = r), (r = e));
        }
        return n;
      }),
      (w = (e) => {
        let t = S(e.denominator, b.defaultValue, b.min, b.max);
        return {
          numerator: S(e.numerator, y.defaultValue, y.min, y.max),
          denominator: t,
        };
      }),
      (T = (e) => {
        let { numerator: t, denominator: n } = w(e),
          r = C(t, n);
        return {
          numerator: t,
          denominator: n,
          greatestCommonDivisor: r,
          simplifiedNumerator: t / r,
          simplifiedDenominator: n / r,
          shadedProportion: t / n,
          isSimplified: r === 1,
        };
      }));
  }))();
}
var D,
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
    (s(),
      (D = i()),
      n(),
      c(),
      m(),
      f(),
      ee(),
      E(),
      (O = a()),
      (k = 480),
      (A = 380),
      (j = 56),
      (M = 368),
      (N = 36),
      (P = 28),
      (F = 44),
      (I = 80),
      (L = 236),
      (R = 96),
      (z = 248),
      (B = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (V =
        `color-mix(in srgb, var(--learning-block-color-companion) 22%, ` +
        B +
        `)`),
      (H = `var(--learning-block-color-companion)`),
      (U = (e, t) =>
        Array.from({ length: Math.max(e - 1, 0) }, (n, r) => ({
          key: String(t) + `-` + String(r + 1),
          x: j + (M * (r + 1)) / e,
        }))),
      (W = ({
        denominator: e,
        fillWidth: t,
        height: n,
        y: r,
        isThumbnail: i,
      }) => {
        let a = U(e, r);
        return (0, O.jsxs)(`g`, {
          children: [
            (0, O.jsx)(`rect`, { x: j, y: r, width: M, height: n, fill: V }),
            (0, O.jsx)(`rect`, {
              x: j,
              y: r,
              width: t,
              height: n,
              fill: `var(--learning-block-color-primary)`,
            }),
            a.map((e) =>
              (0, O.jsx)(
                g,
                {
                  from: { x: e.x, y: r },
                  to: { x: e.x, y: r + n },
                  variant: `solidNeutral`,
                  color: B,
                  strokeWidth: i ? 1 : 1.5,
                },
                e.key,
              ),
            ),
          ],
        });
      }),
      (G = ({ numerator: e, denominator: t, y: n, isThumbnail: r }) => {
        let i = Math.max(1, Math.ceil(e / t)),
          a = N,
          o = i * a;
        return (0, O.jsxs)(`g`, {
          "data-fraction-stack": !0,
          "data-row-count": i,
          children: [
            Array.from({ length: i }, (i, o) => {
              let s = Math.max(0, Math.min(t, e - o * t));
              return (0, O.jsx)(
                W,
                {
                  denominator: t,
                  fillWidth: (M * s) / t,
                  height: a,
                  y: n + o * a,
                  isThumbnail: r,
                },
                o,
              );
            }),
            Array.from({ length: i - 1 }, (e, t) => {
              let r = n + (t + 1) * a;
              return (0, O.jsx)(
                g,
                {
                  "data-stack-divider": !0,
                  from: { x: j, y: r },
                  to: { x: 424, y: r },
                  variant: `solidNeutral`,
                  color: B,
                  strokeWidth: 1.5,
                },
                `row-divider-` + String(t),
              );
            }),
            (0, O.jsx)(g, {
              "data-stack-border": `top`,
              from: { x: j, y: n },
              to: { x: 424, y: n },
              variant: `solidNeutral`,
              color: H,
              strokeWidth: 1.5,
            }),
            (0, O.jsx)(g, {
              "data-stack-border": `right`,
              from: { x: 424, y: n },
              to: { x: 424, y: n + o },
              variant: `solidNeutral`,
              color: H,
              strokeWidth: 1.5,
            }),
            (0, O.jsx)(g, {
              "data-stack-border": `bottom`,
              from: { x: 424, y: n + o },
              to: { x: j, y: n + o },
              variant: `solidNeutral`,
              color: H,
              strokeWidth: 1.5,
            }),
            (0, O.jsx)(g, {
              "data-stack-border": `left`,
              from: { x: j, y: n + o },
              to: { x: j, y: n },
              variant: `solidNeutral`,
              color: H,
              strokeWidth: 1.5,
            }),
          ],
        });
      }),
      (K = ({ fractionLatex: e, label: t, y: n }) =>
        (0, O.jsxs)(`div`, {
          "data-fraction-header": !0,
          dir: `auto`,
          className: `text-token-text-primary absolute flex items-center justify-center gap-3`,
          style: {
            top: String(((n - F) / A) * 100) + `%`,
            left: String((j / k) * 100) + `%`,
            width: String((M / k) * 100) + `%`,
            height: String(P) + `px`,
          },
          children: [
            (0, O.jsx)(`span`, {
              className: `min-w-0 truncate text-xs font-semibold`,
              children: t,
            }),
            (0, O.jsx)(p, { className: `shrink-0 text-lg`, latex: e }),
          ],
        })),
      (q = (e, t) => `\\frac{` + String(e) + `}{` + String(t) + `}`),
      (J = (e) => {
        if (e.isSimplified) return q(e.numerator, e.denominator);
        let t =
          e.simplifiedDenominator === 1
            ? String(e.simplifiedNumerator)
            : q(e.simplifiedNumerator, e.simplifiedDenominator);
        return (
          `\\frac{` +
          String(e.numerator) +
          ` \\div ` +
          String(e.greatestCommonDivisor) +
          `}{` +
          String(e.denominator) +
          ` \\div ` +
          String(e.greatestCommonDivisor) +
          `} = ` +
          t
        );
      }),
      (Y = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = T(e),
          i = n.isSimplified
            ? t.formatMessage({
                id: `learningBlock.simplifiedFraction.captionAlreadySimpleV2`,
                defaultMessage: `The greatest common divisor is 1, so this fraction is already simplest; the shaded amount stays equal`,
              })
            : t.formatMessage(
                {
                  id: `learningBlock.simplifiedFraction.captionReducedV2`,
                  defaultMessage: `Divide both terms by their greatest common divisor, {divisor}; the shaded amount stays equal`,
                },
                { divisor: n.greatestCommonDivisor },
              );
        return (0, O.jsxs)(d, {
          children: [
            (0, O.jsx)(l, { content: J(n), format: `katex`, variant: `title` }),
            (0, O.jsx)(l, { content: i }),
          ],
        });
      }),
      (X = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = T(e),
          s = i.formatMessage({
            id: `learningBlock.simplifiedFraction.numeratorLabel`,
            defaultMessage: `Numerator`,
          }),
          c = i.formatMessage({
            id: `learningBlock.simplifiedFraction.denominatorLabel`,
            defaultMessage: `Denominator`,
          }),
          l = (e) =>
            i.formatNumber(Math.round(e), { maximumFractionDigits: 0 }),
          d = (e) => {
            (0, D.startTransition)(() => {
              n(
                (t) => w({ ...t, ...e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, O.jsx)(u, {
          screenReaderContent: (0, O.jsx)(t, {
            id: `learningBlock.simplifiedFraction.controlsDescriptionV2`,
            defaultMessage: `Use the numerator and denominator sliders to choose a fraction. The lower stack divides both terms by their greatest common divisor while both stacks keep the same shaded amount.`,
          }),
          children: (0, O.jsx)(h, {
            inputs: [
              {
                variable: s,
                ariaLabel: s,
                formatValueForInput: l,
                min: y.min,
                max: y.max,
                step: y.step,
                value: a.numerator,
                onChange: (e) => d({ numerator: e }),
              },
              {
                variable: c,
                ariaLabel: c,
                formatValueForInput: l,
                min: b.min,
                max: b.max,
                step: b.step,
                value: a.denominator,
                onChange: (e) => d({ denominator: e }),
              },
            ],
          }),
        });
      }),
      (Z = (e, t) =>
        e.isSimplified
          ? t(
              {
                id: `learningBlock.simplifiedFraction.visualizationAlreadySimpleV2`,
                defaultMessage: `Fraction {numerator} over {denominator} is already in simplest form because its greatest common divisor is 1. Two stacks show the same shaded amount.`,
              },
              { numerator: e.numerator, denominator: e.denominator },
            )
          : e.simplifiedDenominator === 1
            ? t(
                {
                  id: `learningBlock.simplifiedFraction.visualizationWholeNumberV2`,
                  defaultMessage: `Fraction {numerator} over {denominator} simplifies to the whole number {wholeNumber} by dividing both terms by their greatest common divisor, {divisor}. Two stacks show the same shaded amount.`,
                },
                {
                  numerator: e.numerator,
                  denominator: e.denominator,
                  wholeNumber: e.simplifiedNumerator,
                  divisor: e.greatestCommonDivisor,
                },
              )
            : t(
                {
                  id: `learningBlock.simplifiedFraction.visualizationReducedV2`,
                  defaultMessage: `Fraction {numerator} over {denominator} simplifies to {simplifiedNumerator} over {simplifiedDenominator} by dividing both terms by their greatest common divisor, {divisor}. Two stacks show the same shaded amount.`,
                },
                {
                  numerator: e.numerator,
                  denominator: e.denominator,
                  simplifiedNumerator: e.simplifiedNumerator,
                  simplifiedDenominator: e.simplifiedDenominator,
                  divisor: e.greatestCommonDivisor,
                },
              )),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = T(e),
          a = t === `thumbnail`,
          o = n.formatMessage({
            id: `learningBlock.simplifiedFraction.originalLabel`,
            defaultMessage: `Original fraction`,
          }),
          s = n.formatMessage({
            id: `learningBlock.simplifiedFraction.simplifiedLabel`,
            defaultMessage: `Simplest form`,
          }),
          c = n.formatMessage({
            id: `learningBlock.simplifiedFraction.wholeNumberLabel`,
            defaultMessage: `Whole number`,
          }),
          l =
            i.simplifiedDenominator === 1
              ? String(i.simplifiedNumerator)
              : String(i.simplifiedNumerator) +
                `/` +
                String(i.simplifiedDenominator),
          u = Z(i, n.formatMessage);
        return (0, O.jsx)(`div`, {
          role: `img`,
          "aria-label": u,
          className: `grid h-full w-full place-items-center ${a ? `` : `learning-block-wide-safe-bottom`}`,
          children: (0, O.jsxs)(`div`, {
            className: `relative max-h-[380px] w-full max-w-[480px]`,
            style: { aspectRatio: k / A },
            children: [
              a
                ? null
                : (0, O.jsxs)(O.Fragment, {
                    children: [
                      (0, O.jsx)(K, {
                        label: o,
                        fractionLatex: q(i.numerator, i.denominator),
                        y: I,
                      }),
                      (0, O.jsx)(K, {
                        label: i.simplifiedDenominator === 1 ? c : s,
                        fractionLatex:
                          i.simplifiedDenominator === 1
                            ? l
                            : q(i.simplifiedNumerator, i.simplifiedDenominator),
                        y: L,
                      }),
                    ],
                  }),
              (0, O.jsxs)(`svg`, {
                "aria-hidden": !0,
                className: `absolute inset-0 h-full w-full`,
                viewBox: `0 0 ` + String(k) + ` ` + String(A),
                preserveAspectRatio: `xMidYMid meet`,
                children: [
                  (0, O.jsx)(G, {
                    numerator: i.numerator,
                    denominator: i.denominator,
                    y: a ? R : I,
                    isThumbnail: a,
                  }),
                  (0, O.jsx)(G, {
                    numerator: i.simplifiedNumerator,
                    denominator: i.simplifiedDenominator,
                    y: a ? z : L,
                    isThumbnail: a,
                  }),
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
$();
export {
  Y as SimplifiedFractionCaption,
  X as SimplifiedFractionControls,
  Q as SimplifiedFractionVisualization,
};
//# sourceMappingURL=visualization-11a7c9fc611b.js.map
