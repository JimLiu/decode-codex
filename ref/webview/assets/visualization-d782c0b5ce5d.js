import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Ein as n,
  Nin as r,
  Oin as i,
  Rin as a,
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
import { o as h, r as g } from "./input-selector-0899bf1ff342.js";
import { r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { a as y, t as b } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as x,
  t as S,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import { n as C, t as w } from "./escape-latex-text-77b4ee5f398b.js";
import { n as T, t as E } from "./type-d93f8783cbfc.js";
var D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (E(),
      (D = T.parameters.reaction_order),
      (O = { defaultValue: D.defaultValue, allowedValues: D.allowedValues }),
      (k = 0.8),
      (A = 4),
      (j = Array.from({ length: 7 }, (e, t) =>
        Number(((t * A) / 6).toFixed(6)),
      )),
      (M = Array.from({ length: 49 }, (e, t) =>
        Number(((t * A) / 48).toFixed(6)),
      )),
      (N = (e) =>
        e === `zero-order` || e === `first-order` || e === `second-order`),
      (P = (e) => ({
        reaction_order: N(e.reaction_order) ? e.reaction_order : O.defaultValue,
      })),
      (F = (e, t) =>
        e === `zero-order`
          ? k - 0.12 * t
          : e === `first-order`
            ? k * Math.exp(-0.35 * t)
            : 1 / (1 / k + 0.8 * t)),
      (I = (e, t, n) =>
        t.map((t) => {
          let r = F(e, t);
          return {
            x: t,
            y: n === `concentration` ? r : n === `log` ? Math.log(r) : 1 / r,
          };
        })),
      (L = (e) => {
        let { reaction_order: t } = P(e);
        return {
          order: t,
          initialConcentration: k,
          rateConstant:
            t === `zero-order` ? 0.12 : t === `first-order` ? 0.35 : 0.8,
          linearTransform:
            t === `zero-order`
              ? `concentration`
              : t === `first-order`
                ? `log`
                : `reciprocal`,
          slopeSign: t === `second-order` ? `+k` : `-k`,
          sampleTimes: j,
          concentration: I(t, j, `concentration`),
          log: I(t, j, `log`),
          reciprocal: I(t, j, `reciprocal`),
          concentrationCurve: I(t, M, `concentration`),
          logCurve: I(t, M, `log`),
          reciprocalCurve: I(t, M, `reciprocal`),
        };
      }));
  }))();
}
var z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (c(),
      i(),
      l(),
      h(),
      _(),
      C(),
      p(),
      y(),
      S(),
      R(),
      (z = o()),
      (B = t({
        zeroOrder: {
          id: `learningBlock.reactionOrderPlots.zeroOrder`,
          defaultMessage: `Zero order`,
        },
        firstOrder: {
          id: `learningBlock.reactionOrderPlots.firstOrder`,
          defaultMessage: `First order`,
        },
        secondOrder: {
          id: `learningBlock.reactionOrderPlots.secondOrder`,
          defaultMessage: `Second order`,
        },
        zeroOrderAria: {
          id: `learningBlock.reactionOrderPlots.zeroOrderAria`,
          defaultMessage: `Zero-order kinetics`,
        },
        firstOrderAria: {
          id: `learningBlock.reactionOrderPlots.firstOrderAria`,
          defaultMessage: `First-order kinetics`,
        },
        secondOrderAria: {
          id: `learningBlock.reactionOrderPlots.secondOrderAria`,
          defaultMessage: `Second-order kinetics`,
        },
        concentrationAria: {
          id: `learningBlock.reactionOrderPlots.concentrationAria`,
          defaultMessage: `concentration`,
        },
        logAria: {
          id: `learningBlock.reactionOrderPlots.logAria`,
          defaultMessage: `natural log of concentration`,
        },
        reciprocalAria: {
          id: `learningBlock.reactionOrderPlots.reciprocalAria`,
          defaultMessage: `reciprocal concentration`,
        },
        slope: {
          id: `learningBlock.reactionOrderPlots.slope`,
          defaultMessage: `slope`,
        },
      })),
      (V = [
        {
          transform: `concentration`,
          label: `[A]`,
          bounds: { yMin: 0, yMax: 1.1 },
        },
        {
          transform: `log`,
          label: `\\ln[A]`,
          bounds: { yMin: -1.8, yMax: -0.1 },
        },
        {
          transform: `reciprocal`,
          label: `1/[A]`,
          bounds: { yMin: 0, yMax: 5.2 },
        },
      ]),
      (H = ({ values: e, setValues: t }) => {
        let n = a(),
          i = L(e),
          o = O.allowedValues.indexOf(i.order),
          c = g([
            {
              value: 0,
              label: n.formatMessage(B.zeroOrder),
              ariaLabel: n.formatMessage(B.zeroOrderAria),
            },
            {
              value: 1,
              label: n.formatMessage(B.firstOrder),
              ariaLabel: n.formatMessage(B.firstOrderAria),
            },
            {
              value: 2,
              label: n.formatMessage(B.secondOrder),
              ariaLabel: n.formatMessage(B.secondOrderAria),
            },
          ]);
        return (0, z.jsx)(d, {
          screenReaderContent: (0, z.jsx)(r, {
            id: `learningBlock.reactionOrderPlots.controlsDescription`,
            defaultMessage: `Choose a reaction order to compare the three integrated-rate-law plots made from the same concentration-time data. The straight plot identifies the order.`,
          }),
          children: (0, z.jsx)(v, {
            inputs: [
              {
                min: 0,
                max: c.length - 1,
                step: 1,
                value: o,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.reactionOrderPlots.orderControl`,
                  defaultMessage: `Reaction order`,
                }),
                options: c,
                onChange: (e) =>
                  t(
                    {
                      reaction_order: O.allowedValues[Math.round(e)] ?? i.order,
                    },
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (U = ({ values: e }) => {
        let t = a(),
          n = L(e),
          r = w(t.formatMessage(B.slope)),
          i =
            n.order === `zero-order`
              ? `[A]=[A]_0-kt\\quad(${r}=-k)`
              : n.order === `first-order`
                ? `\\ln[A]=\\ln[A]_0-kt\\quad(${r}=-k)`
                : `\\frac{1}{[A]}=\\frac{1}{[A]_0}+kt\\quad(${r}=+k)`;
        return (0, z.jsx)(f, {
          children: (0, z.jsx)(u, { content: i, format: `katex` }),
        });
      }),
      (W = ({ values: e, presentationMode: t }) => {
        let i = a(),
          o = L(e),
          s = t === `thumbnail`,
          { isWideLayout: c, visualizationRef: l } = x({ disabled: s }),
          u =
            o.order === `zero-order`
              ? i.formatMessage(B.zeroOrderAria)
              : o.order === `first-order`
                ? i.formatMessage(B.firstOrderAria)
                : i.formatMessage(B.secondOrderAria),
          d =
            o.linearTransform === `concentration`
              ? i.formatMessage(B.concentrationAria)
              : o.linearTransform === `log`
                ? i.formatMessage(B.logAria)
                : i.formatMessage(B.reciprocalAria),
          f =
            o.linearTransform === `reciprocal` ? `concentration` : `reciprocal`,
          p = s
            ? V.filter(({ transform: e }) => e === o.linearTransform || e === f)
            : V,
          h = i.formatMessage(
            n(
              s
                ? {
                    id: `learningBlock.reactionOrderPlots.thumbnail`,
                    defaultMessage: `Two integrated-rate-law plots for the same concentration-time data. For {order}, the {linearPlot} versus time plot is the straight line with slope {slope}; the comparison plot is curved.`,
                  }
                : {
                    id: `learningBlock.reactionOrderPlots.visualization`,
                    defaultMessage: `Three integrated-rate-law plots for the same concentration-time data. For {order}, the {linearPlot} versus time plot is the straight line with slope {slope}; the other two plots are curved.`,
                  },
            ),
            { order: u, linearPlot: d, slope: o.slopeSign },
          );
        return (0, z.jsxs)(`div`, {
          ref: l,
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary flex w-full flex-col`,
          "data-reaction-order-plots-visualization": !0,
          role: `img`,
          "aria-label": h,
          children: [
            (0, z.jsx)(`div`, {
              className: s
                ? `flex w-full gap-0.5`
                : c
                  ? `flex w-full gap-2`
                  : `flex w-full flex-col gap-1`,
              children: p.map(({ transform: e, label: n, bounds: i }) => {
                let a = o.linearTransform === e,
                  l = o[e],
                  u =
                    e === `concentration`
                      ? o.concentrationCurve
                      : e === `log`
                        ? o.logCurve
                        : o.reciprocalCurve,
                  d = a
                    ? `var(--learning-block-accent)`
                    : `var(--learning-block-color-companion)`;
                return (0, z.jsxs)(
                  `div`,
                  {
                    className: `min-w-0 flex-1`,
                    children: [
                      s
                        ? null
                        : (0, z.jsxs)(`div`, {
                            className: `flex items-center gap-1 ${c ? `h-6 justify-center` : `h-5 justify-start ps-3`}`,
                            children: [
                              (0, z.jsx)(m, {
                                latex: n,
                                className: `text-xs font-semibold ${a ? `text-[var(--learning-block-accent)]` : `text-token-text-secondary`}`,
                              }),
                              a
                                ? (0, z.jsx)(`span`, {
                                    className: `text-xs font-semibold text-[var(--learning-block-accent)]`,
                                    children: (0, z.jsx)(r, {
                                      id: `learningBlock.reactionOrderPlots.straightLabel`,
                                      defaultMessage: `linear`,
                                    }),
                                  })
                                : null,
                            ],
                          }),
                      (0, z.jsx)(b, {
                        presentationMode: t,
                        canvasSize:
                          !s && !c
                            ? { width: 320, height: 68, padding: 0 }
                            : void 0,
                        viewport: {
                          mode: `bounds`,
                          bounds: { xMin: 0, xMax: 4, ...i },
                          equalScale: !1,
                          paddingUnits: 0,
                          refreshOnDataChange: !1,
                        },
                        series: [
                          {
                            id: `${e}-curve`,
                            kind: `polyline`,
                            points: u,
                            stroke: d,
                            strokeWidth: a ? 2.7 : 1.8,
                            strokeDasharray: a ? void 0 : `4 2`,
                          },
                          {
                            id: `${e}-samples`,
                            kind: `point-collection`,
                            points: l,
                            fill: d,
                            stroke: `var(--bg-primary)`,
                            strokeWidth: 1,
                            radius: a ? 3.2 : s ? 2.3 : 2.8,
                          },
                        ],
                        showAxisLabels: c,
                        showCoordinateTooltip: !1,
                        ariaLabel: void 0,
                      }),
                    ],
                  },
                  e,
                );
              }),
            }),
            s
              ? null
              : (0, z.jsx)(`div`, {
                  className: `text-token-text-secondary flex h-5 items-center justify-center text-xs`,
                  children: (0, z.jsx)(r, {
                    id: `learningBlock.reactionOrderPlots.timeAxis`,
                    defaultMessage: `Time, t`,
                  }),
                }),
          ],
        });
      }));
  }))();
}
G();
export {
  U as ReactionOrderPlotsCaption,
  H as ReactionOrderPlotsControls,
  W as ReactionOrderPlotsVisualization,
};
//# sourceMappingURL=visualization-d782c0b5ce5d.js.map
