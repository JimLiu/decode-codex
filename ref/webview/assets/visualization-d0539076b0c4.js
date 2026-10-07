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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as g,
  i as _,
  n as v,
  o as y,
  r as b,
  s as x,
  t as S,
} from "./model-e01a7cfd8d48.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (s(),
      (C = i()),
      n(),
      c(),
      f(),
      m(),
      y(),
      (w = a()),
      (T = 480),
      (E = 176),
      (D = 40),
      (O = 440),
      (k = 82),
      (A = 368),
      (j = 62),
      (M = 102),
      (N = 70),
      (P = 94),
      (F = 132),
      (I = 11),
      (L = `var(--text-primary)`),
      (R = `var(--learning-block-accent)`),
      (z = (e) => Math.round(e).toString()),
      (B = (e, t) => D + (e / t) * A),
      (V = (e, t) => {
        switch (t) {
          case `zero`:
            return e.formatMessage({
              id: `learningBlock.fractionsNumberLine.classification.zero`,
              defaultMessage: `This fraction is at zero.`,
            });
          case `proper`:
            return e.formatMessage({
              id: `learningBlock.fractionsNumberLine.classification.proper`,
              defaultMessage: `This proper fraction is less than one whole.`,
            });
          case `one`:
            return e.formatMessage({
              id: `learningBlock.fractionsNumberLine.classification.one`,
              defaultMessage: `This fraction is exactly one whole.`,
            });
          case `whole`:
            return e.formatMessage({
              id: `learningBlock.fractionsNumberLine.classification.whole`,
              defaultMessage: `This improper fraction is equal to a whole number.`,
            });
          case `improper`:
            return e.formatMessage({
              id: `learningBlock.fractionsNumberLine.classification.improper`,
              defaultMessage: `This improper fraction is greater than one whole.`,
            });
        }
      }),
      (H = (e, t) =>
        t.remainder === 0
          ? e.formatNumber(t.whole)
          : t.whole > 0
            ? e.formatMessage(
                {
                  id: `learningBlock.fractionsNumberLine.position.mixedNumber`,
                  defaultMessage: `{whole} and {remainder} over {denominator}`,
                },
                {
                  denominator: t.denominator,
                  remainder: t.remainder,
                  whole: t.whole,
                },
              )
            : e.formatMessage(
                {
                  id: `learningBlock.fractionsNumberLine.position.fraction`,
                  defaultMessage: `{numerator} over {denominator}`,
                },
                { denominator: t.denominator, numerator: t.numerator },
              )),
      (U = ({ values: e }) => {
        "use forget";
        let n = b(e);
        return (0, w.jsx)(d, {
          children: (0, w.jsx)(l, {
            children: (0, w.jsx)(t, {
              id: `learningBlock.fractionsNumberLine.caption`,
              defaultMessage: `{numerator, plural, one {# part of size 1/{denominator} lands at #/{denominator}.} other {# parts of size 1/{denominator} land at #/{denominator}.}}`,
              values: { denominator: n.denominator, numerator: n.numerator },
            }),
          }),
        });
      }),
      (W = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = b(e),
          s = x(e),
          c = i.formatMessage({
            id: `learningBlock.fractionsNumberLine.numerator`,
            defaultMessage: `Numerator`,
          }),
          l = i.formatMessage({
            id: `learningBlock.fractionsNumberLine.denominator`,
            defaultMessage: `Denominator`,
          });
        return (0, w.jsx)(u, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.fractionsNumberLine.controlsDescription`,
            defaultMessage: `Choose a denominator to split each whole into equal parts. Choose a numerator to count that many parts from zero.`,
          }),
          children: (0, w.jsx)(p, {
            inputs: [
              {
                ariaLabel: c,
                variable: c,
                variableFormat: `text`,
                min: v.min,
                max: v.max,
                step: 1,
                value: a.numerator,
                formatValueForInput: z,
                onChange: (e) =>
                  n(
                    { ...s, numerator: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: l,
                variable: l,
                variableFormat: `text`,
                min: S.min,
                max: S.max,
                step: 1,
                value: a.denominator,
                formatValueForInput: z,
                onChange: (e) =>
                  n(
                    x({ ...s, denominator: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (G = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = (0, C.useRef)(null),
          s = (0, C.useRef)(null),
          c = b(e),
          l = n === `thumbnail`,
          u = _(c.denominator, c.visibleUnits),
          d = g(c.visibleUnits),
          f = D + c.positionRatio * A,
          p = H(i, c),
          m = i.formatMessage(
            {
              id: `learningBlock.fractionsNumberLine.visualizationDescription`,
              defaultMessage: `Fraction number line shown from 0 to {lineEnd}. Each whole is split into {denominator} equal parts. The marker is at {position}. {classification}`,
            },
            {
              classification: V(i, c.classification),
              denominator: c.denominator,
              lineEnd: c.visibleUnits,
              position: p,
            },
          ),
          v = i.formatMessage({
            id: `learningBlock.fractionsNumberLine.dragMarker`,
            defaultMessage: `Drag the dot`,
          }),
          y = (e, n) => {
            let r = Math.min(c.maxNumerator, Math.max(0, Math.round(e)));
            r !== c.numerator &&
              t({ denominator: c.denominator, numerator: r }, n);
          },
          x = (e) => {
            let t = a.current,
              n = t?.getScreenCTM();
            if (!t || !n) return c.numerator;
            let r = t.createSVGPoint();
            return (
              (r.x = e),
              ((r.matrixTransform(n.inverse()).x - D) / A) *
                c.visibleMaxNumerator
            );
          },
          S = (e) => {
            l ||
              (e.preventDefault(),
              (s.current = e.pointerId),
              e.currentTarget.setPointerCapture?.(e.pointerId),
              y(x(e.clientX), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT));
          },
          z = (e) => {
            s.current === e.pointerId &&
              y(x(e.clientX), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
          },
          U = (e) => {
            s.current === e.pointerId &&
              ((s.current = null),
              e.currentTarget.releasePointerCapture?.(e.pointerId));
          };
        return (0, w.jsxs)(`div`, {
          className: `flex h-full w-full min-w-0 flex-col items-center px-3 pb-4 sm:px-6 sm:pb-6`,
          children: [
            l
              ? null
              : (0, w.jsx)(`div`, {
                  "data-fraction-number-line-interaction-label": !0,
                  className: `text-token-text-secondary min-h-4 w-full max-w-[440px] shrink-0 px-12 text-center text-xs leading-4 font-semibold break-words sm:px-4`,
                  children: v,
                }),
            (0, w.jsxs)(`svg`, {
              ref: a,
              viewBox: l ? `0 40 ${T} 112` : `0 0 ${T} ${E}`,
              preserveAspectRatio: `xMidYMid meet`,
              className: l
                ? `w-full max-w-[440px] overflow-hidden`
                : `min-h-0 w-full max-w-[576px] flex-1 cursor-ew-resize overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-[var(--learning-block-accent)] focus-visible:ring-offset-2`,
              style: {
                height: l ? 120 : void 0,
                touchAction: l ? `auto` : `none`,
              },
              role: l ? `img` : `slider`,
              "aria-label": m,
              "aria-valuemin": l ? void 0 : 0,
              "aria-valuemax": l ? void 0 : c.maxNumerator,
              "aria-valuenow": l ? void 0 : c.numerator,
              "aria-valuetext": l ? void 0 : p,
              tabIndex: l ? void 0 : 0,
              onKeyDown: l
                ? void 0
                : (e) => {
                    let t = null;
                    (e.key === `ArrowLeft` || e.key === `ArrowDown`
                      ? (t = c.numerator - 1)
                      : e.key === `ArrowRight` || e.key === `ArrowUp`
                        ? (t = c.numerator + 1)
                        : e.key === `Home`
                          ? (t = 0)
                          : e.key === `End` && (t = c.maxNumerator),
                      t != null &&
                        (e.preventDefault(),
                        y(t, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT)));
                  },
              onPointerDown: l ? void 0 : S,
              onPointerMove: l ? void 0 : z,
              onPointerUp: l ? void 0 : U,
              onPointerCancel: l ? void 0 : U,
              children: [
                (0, w.jsx)(h, {
                  from: { x: f + I, y: k },
                  to: { x: O, y: k },
                  variant: `roundedArrowAccent`,
                  color: L,
                  strokeWidth: 4,
                  opacity: 0.72,
                  arrowHeadLength: 8,
                  arrowHeadHalfWidth: 4,
                }),
                c.numerator > 0
                  ? (0, w.jsx)(h, {
                      "data-fraction-counted-interval": ``,
                      from: { x: D, y: k },
                      to: { x: f, y: k },
                      variant: `solidAccent`,
                      strokeWidth: 4,
                    })
                  : null,
                u.map((e) => {
                  let t = e % c.denominator === 0,
                    n = B(e, c.visibleMaxNumerator);
                  return (0, w.jsx)(
                    h,
                    {
                      from: { x: n, y: t ? j : N },
                      to: { x: n, y: t ? M : P },
                      variant: `solidNeutral`,
                      strokeWidth: t ? 3 : 1.5,
                      opacity: t ? 0.72 : 0.32,
                    },
                    `tick-${e}`,
                  );
                }),
                d.map((e) =>
                  (0, w.jsx)(
                    `text`,
                    {
                      x: B(e * c.denominator, c.visibleMaxNumerator),
                      y: F,
                      textAnchor: `middle`,
                      fill: L,
                      className: `text-xs font-semibold`,
                      children: i.formatNumber(e),
                    },
                    `whole-${e}`,
                  ),
                ),
                (0, w.jsx)(`circle`, { cx: f, cy: k, r: I, fill: R }),
              ],
            }),
          ],
        });
      }));
  }))();
}
K();
export {
  U as FractionsNumberLineCaption,
  W as FractionsNumberLineControls,
  G as FractionsNumberLineVisualization,
};
//# sourceMappingURL=visualization-d0539076b0c4.js.map
