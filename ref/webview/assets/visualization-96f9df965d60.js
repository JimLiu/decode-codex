import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, t as u } from "./learning-block-katex-c3eca68090f3.js";
import {
  n as d,
  r as f,
  t as ee,
} from "./input-selector-group-55b516b8b3e2.js";
import { n as te, t as ne } from "./type-4b5ff0bb4ae8.js";
var p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    (ne(),
      (p = te.parameters),
      (m = (e, t) => {
        let n = Number.isFinite(e) ? e : t.defaultValue;
        return Math.min(t.max, Math.max(t.min, Math.round(n)));
      }),
      (h = (e) => {
        let t = m(
            e.firstDenominator ?? p.firstDenominator.defaultValue,
            p.firstDenominator,
          ),
          n = m(
            e.secondDenominator ?? p.secondDenominator.defaultValue,
            p.secondDenominator,
          );
        return {
          firstNumerator: m(
            e.firstNumerator ?? p.firstNumerator.defaultValue,
            p.firstNumerator,
          ),
          firstDenominator: t,
          secondNumerator: m(
            e.secondNumerator ?? p.secondNumerator.defaultValue,
            p.secondNumerator,
          ),
          secondDenominator: n,
        };
      }),
      (g = (e, t) => {
        let n = Math.abs(Math.round(e)),
          r = Math.abs(Math.round(t));
        for (; r !== 0; ) [n, r] = [r, n % r];
        return n || 1;
      }),
      (_ = (e, t) => Math.abs(e * t) / g(e, t)),
      (v = (e) => {
        let t = h(e),
          n = _(t.firstDenominator, t.secondDenominator),
          r = n / t.firstDenominator,
          i = n / t.secondDenominator,
          a = t.firstNumerator * r,
          o = t.secondNumerator * i,
          s = a + o,
          c = g(s, n);
        return {
          ...t,
          commonDenominator: n,
          firstFactor: r,
          secondFactor: i,
          firstEquivalentNumerator: a,
          secondEquivalentNumerator: o,
          totalNumerator: s,
          simplifiedNumerator: s / c,
          simplifiedDenominator: n / c,
          sameDenominator: t.firstDenominator === t.secondDenominator,
        };
      }));
  }))();
}
var b, x, S, C, w, re, ie, ae, oe, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    ((b = `_root_x000h_1`),
      (x = `_content_x000h_6`),
      (S = `_contentDense_x000h_14`),
      (C = `_thumbnail_x000h_20`),
      (w = `_controlScope_x000h_32`),
      (re = `_stageRow_x000h_35`),
      (ie = `_unitWidth_x000h_43`),
      (ae = `_thumbnailOperator_x000h_47`),
      (oe = `_operatorBar_x000h_55`),
      (T = `_plusHorizontal_x000h_62`),
      (E = `_plusVertical_x000h_68`),
      (D = `_equalsTop_x000h_76`),
      (O = `_equalsBottom_x000h_77`),
      (k = `_secondaryDescription_x000h_90`),
      (A = `_inlineMath_x000h_100`),
      (j = {
        root: b,
        content: x,
        contentDense: S,
        thumbnail: C,
        controlScope: w,
        stageRow: re,
        unitWidth: ie,
        thumbnailOperator: ae,
        operatorBar: oe,
        plusHorizontal: T,
        plusVertical: E,
        equalsTop: D,
        equalsBottom: O,
        secondaryDescription: k,
        inlineMath: A,
      }));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, se, ce, le;
function $() {
  return ($ = e(() => {
    (n(),
      a(),
      f(),
      l(),
      y(),
      M(),
      (N = i()),
      (P = `var(--learning-block-color-primary)`),
      (F = `var(--learning-block-color-secondary)`),
      (I = `var(--bg-tertiary)`),
      (L = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (R = (e) => `${Math.round(e)}`),
      (z = (e, t) => Math.max(1, Math.ceil(e / t))),
      (B = (e, t) => (t === 1 ? `${e}` : `\\frac{${e}}{${t}}`)),
      (V = (e, t) => {
        let n = e,
          r = B(t.simplifiedNumerator, t.simplifiedDenominator);
        return (
          (t.simplifiedNumerator !== t.totalNumerator ||
            t.simplifiedDenominator !== t.commonDenominator) &&
            (n += `=${r}`),
          n
        );
      }),
      (H = (e, t, n, r, i) => `${B(e, t)}\\times\\frac{${n}}{${n}}=${B(r, i)}`),
      (U = (e, t, n) =>
        `\\times\\frac{${e}}{${e}}\\;\\rightarrow\\;${B(t, n)}`),
      (W = (e) => {
        let t = e.sameDenominator
          ? `${B(e.firstNumerator, e.firstDenominator)}+${B(e.secondNumerator, e.secondDenominator)}=${B(e.totalNumerator, e.commonDenominator)}`
          : `${B(e.firstEquivalentNumerator, e.commonDenominator)}+${B(e.secondEquivalentNumerator, e.commonDenominator)}=${B(e.totalNumerator, e.commonDenominator)}`;
        return V(t, e);
      }),
      (G = (e, t, n) =>
        t === 1
          ? `${e}`
          : n.formatMessage(
              {
                id: `learningBlock.addFractions.fractionResult`,
                defaultMessage: `{numerator} over {denominator}`,
              },
              { numerator: e, denominator: t },
            )),
      (K = (e, t) => {
        let n = G(e.firstNumerator, e.firstDenominator, t),
          r = G(e.secondNumerator, e.secondDenominator, t),
          i = G(e.firstEquivalentNumerator, e.commonDenominator, t),
          a = G(e.secondEquivalentNumerator, e.commonDenominator, t),
          o = G(e.totalNumerator, e.commonDenominator, t),
          s = G(e.simplifiedNumerator, e.simplifiedDenominator, t),
          c =
            s === o
              ? ``
              : t.formatMessage(
                  {
                    id: `learningBlock.addFractions.simplificationClause`,
                    defaultMessage: `That simplifies to {result}.`,
                  },
                  { result: s },
                );
        return e.sameDenominator
          ? t.formatMessage(
              {
                id: `learningBlock.addFractions.visualizationDescription.sameDenominator`,
                defaultMessage: `{firstOriginal} plus {secondOriginal} already uses {commonDenominator} equal pieces in each whole. Add the numerators to make {unsimplifiedResult}.{simplificationClause}`,
              },
              {
                firstOriginal: n,
                secondOriginal: r,
                commonDenominator: e.commonDenominator,
                unsimplifiedResult: o,
                simplificationClause: c,
              },
            )
          : t.formatMessage(
              {
                id: `learningBlock.addFractions.visualizationDescription.unlikeDenominators`,
                defaultMessage: `{firstOriginal} becomes {firstEquivalent} by multiplying numerator and denominator by {firstFactor}. {secondOriginal} becomes {secondEquivalent} by multiplying numerator and denominator by {secondFactor}. Once both fractions use {commonDenominator} equal pieces, add the numerators to make {unsimplifiedResult}.{simplificationClause}`,
              },
              {
                firstOriginal: n,
                firstEquivalent: i,
                firstFactor: e.firstFactor,
                secondOriginal: r,
                secondEquivalent: a,
                secondFactor: e.secondFactor,
                commonDenominator: e.commonDenominator,
                unsimplifiedResult: o,
                simplificationClause: c,
              },
            );
      }),
      (q = (e, t) =>
        e.sameDenominator
          ? t.formatMessage(
              {
                id: `learningBlock.addFractions.caption.sameDenominator`,
                defaultMessage: `Both fractions already use {commonDenominator} equal pieces, so no repartitioning is needed; add the numerators and {resultAction}`,
              },
              {
                commonDenominator: e.commonDenominator,
                resultAction:
                  e.simplifiedNumerator === e.totalNumerator &&
                  e.simplifiedDenominator === e.commonDenominator
                    ? t.formatMessage({
                        id: `learningBlock.addFractions.caption.keepDenominator`,
                        defaultMessage: `keep that denominator`,
                      })
                    : t.formatMessage({
                        id: `learningBlock.addFractions.caption.simplifyResult`,
                        defaultMessage: `simplify the result`,
                      }),
              },
            )
          : t.formatMessage(
              {
                id: `learningBlock.addFractions.caption.unlikeDenominators`,
                defaultMessage: `Both fractions keep the same value, and once each whole uses {commonDenominator} equal pieces, add the numerators and {resultAction}`,
              },
              {
                commonDenominator: e.commonDenominator,
                resultAction:
                  e.simplifiedNumerator === e.totalNumerator &&
                  e.simplifiedDenominator === e.commonDenominator
                    ? t.formatMessage({
                        id: `learningBlock.addFractions.caption.keepCommonDenominator`,
                        defaultMessage: `keep that denominator`,
                      })
                    : t.formatMessage({
                        id: `learningBlock.addFractions.caption.simplifyConvertedResult`,
                        defaultMessage: `simplify the result`,
                      }),
              },
            )),
      (J = ({
        denominator: e,
        filledParts: t,
        groupSize: n,
        primaryParts: r = t,
        compact: i = !1,
        condensed: a = !1,
        dense: o = !1,
      }) => {
        let s = z(t, e),
          c = i ? 8 : a ? 12 : o ? 16 : 28;
        return (0, N.jsx)(`div`, {
          className: `flex w-full flex-col ${i || a || o ? `gap-0.5` : `gap-1`}`,
          "aria-hidden": `true`,
          children: Array.from({ length: s }, (i, a) =>
            (0, N.jsx)(
              `div`,
              {
                className: `flex w-full overflow-hidden rounded-md`,
                style: { border: `1px solid ${L}`, height: c },
                children: Array.from({ length: e }, (i, o) => {
                  let s = a * e + o,
                    c = s < t,
                    l = s < r,
                    u = o > 0 && o % n === 0;
                  return (0, N.jsx)(
                    `span`,
                    {
                      style: {
                        flex: `1 1 0%`,
                        minWidth: 0,
                        background: c ? (l ? P : F) : I,
                        borderInlineStart: `${u ? 2 : 1}px solid ${L}`,
                      },
                    },
                    o,
                  );
                }),
              },
              a,
            ),
          ),
        });
      }),
      (Y = ({ numerator: e, denominator: t, className: n }) =>
        (0, N.jsx)(u, {
          className: n,
          dir: `ltr`,
          "aria-hidden": `true`,
          latex: B(e, t),
        })),
      (X = ({ operator: e }) =>
        (0, N.jsx)(`span`, {
          className: j.thumbnailOperator,
          "data-thumbnail-operator": e,
          "aria-hidden": `true`,
          children:
            e === `plus`
              ? (0, N.jsxs)(N.Fragment, {
                  children: [
                    (0, N.jsx)(`span`, {
                      className: `${j.operatorBar} ${j.plusHorizontal}`,
                    }),
                    (0, N.jsx)(`span`, {
                      className: `${j.operatorBar} ${j.plusVertical}`,
                    }),
                  ],
                })
              : (0, N.jsxs)(N.Fragment, {
                  children: [
                    (0, N.jsx)(`span`, {
                      className: `${j.operatorBar} ${j.equalsTop}`,
                    }),
                    (0, N.jsx)(`span`, {
                      className: `${j.operatorBar} ${j.equalsBottom}`,
                    }),
                  ],
                }),
        })),
      (Z = ({
        color: e,
        condensed: t,
        label: n,
        numerator: r,
        denominator: i,
        isPrimary: a,
      }) =>
        (0, N.jsxs)(`div`, {
          className: `flex w-full min-w-0 flex-col items-center gap-2`,
          children: [
            (0, N.jsxs)(`div`, {
              className: `flex min-h-8 w-full items-center justify-center gap-2 text-center text-xs font-semibold`,
              children: [
                (0, N.jsx)(`span`, {
                  className: `inline-block h-3 w-3 shrink-0 rounded-sm`,
                  style: { background: e },
                }),
                (0, N.jsx)(`span`, { children: n }),
                (0, N.jsx)(Y, { numerator: r, denominator: i }),
              ],
            }),
            (0, N.jsx)(J, {
              denominator: i,
              filledParts: r,
              groupSize: 1,
              condensed: t,
              primaryParts: a ? r : 0,
              dense: !0,
            }),
          ],
        })),
      (Q = ({
        condensed: e,
        factor: t,
        numerator: n,
        denominator: r,
        isPrimary: i,
      }) =>
        (0, N.jsxs)(`div`, {
          className: `flex w-full min-w-0 flex-col items-center gap-2`,
          children: [
            (0, N.jsx)(u, {
              className: `text-center text-xs font-semibold`,
              dir: `ltr`,
              "aria-hidden": `true`,
              latex: U(t, n, r),
            }),
            (0, N.jsx)(J, {
              condensed: e,
              denominator: r,
              filledParts: n,
              groupSize: 1,
              primaryParts: i ? n : 0,
              dense: !0,
            }),
          ],
        })),
      (se = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = h(e),
          o = (e, t) => n((t) => h(typeof e == `function` ? e(t) : e), t),
          c = {
            firstNumerator: i.formatMessage({
              id: `learningBlock.addFractions.firstNumerator`,
              defaultMessage: `Numerator 1`,
            }),
            firstDenominator: i.formatMessage({
              id: `learningBlock.addFractions.firstDenominator`,
              defaultMessage: `Denominator 1`,
            }),
            secondNumerator: i.formatMessage({
              id: `learningBlock.addFractions.secondNumerator`,
              defaultMessage: `Numerator 2`,
            }),
            secondDenominator: i.formatMessage({
              id: `learningBlock.addFractions.secondDenominator`,
              defaultMessage: `Denominator 2`,
            }),
          },
          l = {
            firstNumerator: i.formatMessage({
              id: `learningBlock.addFractions.displayNumerator`,
              defaultMessage: `Numerator`,
            }),
            firstDenominator: i.formatMessage({
              id: `learningBlock.addFractions.displayDenominator`,
              defaultMessage: `Denominator`,
            }),
            secondNumerator: i.formatMessage({
              id: `learningBlock.addFractions.displayNumerator`,
              defaultMessage: `Numerator`,
            }),
            secondDenominator: i.formatMessage({
              id: `learningBlock.addFractions.displayDenominator`,
              defaultMessage: `Denominator`,
            }),
          },
          u = {
            firstNumerator: (0, N.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `text-token-text-secondary inline-flex h-6 w-4 items-center justify-center text-xs font-semibold`,
              children: `1`,
            }),
            firstDenominator: (0, N.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `text-token-text-secondary inline-flex h-6 w-4 items-center justify-center text-xs font-semibold`,
              children: `1`,
            }),
            secondNumerator: (0, N.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `text-token-text-secondary inline-flex h-6 w-4 items-center justify-center text-xs font-semibold`,
              children: `2`,
            }),
            secondDenominator: (0, N.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `text-token-text-secondary inline-flex h-6 w-4 items-center justify-center text-xs font-semibold`,
              children: `2`,
            }),
          },
          f = (e) =>
            d(
              e,
              {
                max: p[e].max,
                min: p[e].min,
                step: 1,
                variable: c[e],
                variableFormat: `text`,
              },
              a,
              o,
              {
                ariaLabel: c[e],
                before: u[e],
                formatValueForInput: R,
                variable: l[e],
              },
            );
        return (0, N.jsx)(s, {
          screenReaderContent: (0, N.jsx)(t, {
            id: `learningBlock.addFractions.controlsDescription`,
            defaultMessage: `Choose the numerator and denominator of two fractions. The diagram renames each fraction with equal-value common-denominator pieces, combines the shaded pieces, and simplifies the sum.`,
          }),
          children: (0, N.jsx)(`div`, {
            className: j.controlScope,
            children: (0, N.jsx)(ee, {
              inputs: [
                f(`firstNumerator`),
                f(`firstDenominator`),
                f(`secondNumerator`),
                f(`secondDenominator`),
              ],
            }),
          }),
        });
      }),
      (ce = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = v(e);
        return (0, N.jsxs)(c, {
          children: [
            n.sameDenominator
              ? null
              : (0, N.jsxs)(N.Fragment, {
                  children: [
                    (0, N.jsx)(o, {
                      content: H(
                        n.firstNumerator,
                        n.firstDenominator,
                        n.firstFactor,
                        n.firstEquivalentNumerator,
                        n.commonDenominator,
                      ),
                      format: `katex`,
                    }),
                    (0, N.jsx)(o, {
                      content: H(
                        n.secondNumerator,
                        n.secondDenominator,
                        n.secondFactor,
                        n.secondEquivalentNumerator,
                        n.commonDenominator,
                      ),
                      format: `katex`,
                    }),
                  ],
                }),
            (0, N.jsx)(o, { content: W(n), format: `katex` }),
            (0, N.jsx)(o, { content: q(n, t) }),
          ],
        });
      }),
      (le = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = v(e),
          o = n === `thumbnail`,
          s =
            a.simplifiedNumerator !== a.totalNumerator ||
            a.simplifiedDenominator !== a.commonDenominator,
          c =
            Math.max(
              z(a.firstNumerator, a.firstDenominator),
              z(a.secondNumerator, a.secondDenominator),
              z(a.firstEquivalentNumerator, a.commonDenominator),
              z(a.secondEquivalentNumerator, a.commonDenominator),
              z(a.totalNumerator, a.commonDenominator),
            ) > 1,
          l = i.formatMessage({
            id: `learningBlock.addFractions.firstFraction`,
            defaultMessage: `Fraction 1`,
          }),
          u = i.formatMessage({
            id: `learningBlock.addFractions.secondFraction`,
            defaultMessage: `Fraction 2`,
          }),
          d = s
            ? i.formatMessage({
                id: `learningBlock.addFractions.equivalentSumLabel`,
                defaultMessage: `Equivalent sum`,
              })
            : i.formatMessage({
                id: `learningBlock.addFractions.answerLabel`,
                defaultMessage: `Answer`,
              }),
          f = K(a, i);
        return o
          ? (0, N.jsxs)(`div`, {
              className: j.thumbnail,
              "aria-label": f,
              role: `img`,
              children: [
                (0, N.jsxs)(`div`, {
                  className: j.stageRow,
                  children: [
                    (0, N.jsx)(`div`, {
                      className: `min-w-0`,
                      children: (0, N.jsx)(J, {
                        denominator: a.commonDenominator,
                        filledParts: a.firstEquivalentNumerator,
                        groupSize: a.firstFactor,
                        compact: !0,
                      }),
                    }),
                    (0, N.jsx)(X, { operator: `plus` }),
                    (0, N.jsx)(`div`, {
                      className: `min-w-0`,
                      children: (0, N.jsx)(J, {
                        denominator: a.commonDenominator,
                        filledParts: a.secondEquivalentNumerator,
                        groupSize: a.secondFactor,
                        primaryParts: 0,
                        compact: !0,
                      }),
                    }),
                  ],
                }),
                (0, N.jsx)(X, { operator: `equals` }),
                (0, N.jsx)(`div`, {
                  className: `${j.unitWidth} mx-auto`,
                  children: (0, N.jsx)(J, {
                    denominator: a.commonDenominator,
                    filledParts: a.totalNumerator,
                    groupSize: 1,
                    primaryParts: a.firstEquivalentNumerator,
                    compact: !0,
                  }),
                }),
              ],
            })
          : (0, N.jsx)(`div`, {
              className: `${j.root} text-token-text-primary`,
              "aria-label": f,
              role: `img`,
              children: (0, N.jsxs)(`div`, {
                className: `learning-block-wide-safe-spacing ${j.content} ${c ? j.contentDense : ``}`,
                children: [
                  (0, N.jsxs)(`div`, {
                    className: j.stageRow,
                    children: [
                      (0, N.jsx)(Z, {
                        color: P,
                        condensed: c,
                        label: l,
                        numerator: a.firstNumerator,
                        denominator: a.firstDenominator,
                        isPrimary: !0,
                      }),
                      (0, N.jsx)(`div`, {
                        className: `text-token-text-secondary flex h-8 items-center justify-center text-lg font-semibold`,
                        children: `+`,
                      }),
                      (0, N.jsx)(Z, {
                        color: F,
                        condensed: c,
                        label: u,
                        numerator: a.secondNumerator,
                        denominator: a.secondDenominator,
                        isPrimary: !1,
                      }),
                    ],
                  }),
                  (0, N.jsx)(`div`, {
                    className: `text-token-text-secondary flex min-h-8 items-center justify-center px-2`,
                    children: (0, N.jsx)(`div`, {
                      className: `border-token-border-heavy bg-token-bg-secondary rounded-full border px-3 py-1 text-center text-xs font-semibold`,
                      children: (0, N.jsx)(t, {
                        id: `learningBlock.addFractions.commonDenominatorLabel`,
                        defaultMessage: `Common denominator {commonDenominator}`,
                        values: { commonDenominator: a.commonDenominator },
                      }),
                    }),
                  }),
                  a.sameDenominator
                    ? null
                    : (0, N.jsxs)(`div`, {
                        className: j.stageRow,
                        children: [
                          (0, N.jsx)(Q, {
                            condensed: c,
                            factor: a.firstFactor,
                            numerator: a.firstEquivalentNumerator,
                            denominator: a.commonDenominator,
                            isPrimary: !0,
                          }),
                          (0, N.jsx)(`div`, {
                            className: `text-token-text-secondary flex h-6 items-center justify-center text-lg font-semibold`,
                            children: `+`,
                          }),
                          (0, N.jsx)(Q, {
                            condensed: c,
                            factor: a.secondFactor,
                            numerator: a.secondEquivalentNumerator,
                            denominator: a.commonDenominator,
                            isPrimary: !1,
                          }),
                        ],
                      }),
                  (0, N.jsx)(`div`, {
                    className: `text-token-text-secondary flex min-h-6 items-center justify-center text-lg font-semibold`,
                    "aria-hidden": `true`,
                    children: `=`,
                  }),
                  (0, N.jsxs)(`div`, {
                    className: `${j.unitWidth} mx-auto flex flex-col items-center gap-2`,
                    children: [
                      (0, N.jsxs)(`div`, {
                        className: `flex min-h-8 items-center gap-2 text-center text-xs font-semibold`,
                        children: [
                          (0, N.jsx)(`span`, {
                            className: `inline-block h-3 w-3 rounded-sm`,
                            style: { background: P },
                          }),
                          (0, N.jsx)(`span`, {
                            className: `inline-block h-3 w-3 rounded-sm`,
                            style: { background: F },
                          }),
                          (0, N.jsx)(`span`, { children: d }),
                          (0, N.jsx)(Y, {
                            className: `text-lg`,
                            numerator: a.totalNumerator,
                            denominator: a.commonDenominator,
                          }),
                        ],
                      }),
                      (0, N.jsx)(J, {
                        condensed: c,
                        denominator: a.commonDenominator,
                        filledParts: a.totalNumerator,
                        groupSize: 1,
                        primaryParts: a.firstEquivalentNumerator,
                        dense: !0,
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
  ce as AddFractionsCaption,
  se as AddFractionsControls,
  le as AddFractionsVisualization,
};
//# sourceMappingURL=visualization-96f9df965d60.js.map
