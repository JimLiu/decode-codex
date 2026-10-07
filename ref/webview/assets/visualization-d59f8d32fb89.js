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
import { i as d, r as f, t as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as S,
  i as C,
  n as w,
  o as T,
  r as E,
  s as D,
  t as O,
} from "./model-57d17e7a5c30.js";
var k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (o(),
      n(),
      s(),
      m(),
      b(),
      d(),
      g(),
      v(),
      S(),
      (k = i()),
      (A = `var(--learning-block-accent)`),
      (j = `var(--learning-block-color-secondary)`),
      (M = `var(--learning-block-color-primary)`),
      (N = `var(--learning-block-color-secondary)`),
      (P = `var(--learning-block-color-companion)`),
      (F = ({ values: e, setValues: n }) => {
        let i = r(),
          o = T(e);
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.solubilityEquilibrium.controls.description`,
            defaultMessage: `Adjust the initial ion product relative to the solubility-product constant to compare unsaturated, saturated, and supersaturated solutions.`,
          }),
          children: (0, k.jsx)(h, {
            inputs: [
              {
                variable: `Q_{sp,0}/K_{sp}`,
                variableFormat: `katex`,
                min: O.min,
                max: O.max,
                step: O.step,
                value: o.initialIonProductRatio,
                ...f(i),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.solubilityEquilibrium.controls.initialIonProduct`,
                  defaultMessage: `Initial ion product relative to Ksp`,
                }),
                onChange: (e) =>
                  n(
                    { ...o, initialIonProductRatio: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (I = ({ values: e }) => {
        let t = r(),
          n = w(e),
          i =
            n.state === `unsaturated`
              ? `<`
              : n.state === `supersaturated`
                ? `>`
                : `=`,
          a =
            n.state === `unsaturated`
              ? t.formatMessage({
                  id: `learningBlock.solubilityEquilibrium.caption.unsaturated`,
                  defaultMessage: `Unsaturated: solid dissolves; Qsp rises toward Ksp`,
                })
              : n.state === `supersaturated`
                ? t.formatMessage({
                    id: `learningBlock.solubilityEquilibrium.caption.supersaturated`,
                    defaultMessage: `Supersaturated: solid precipitates; Qsp falls toward Ksp`,
                  })
                : t.formatMessage({
                    id: `learningBlock.solubilityEquilibrium.caption.saturated`,
                    defaultMessage: `Saturated: equal opposing rates; no net change`,
                  });
        return (0, k.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, k.jsx)(c, {
              format: `katex`,
              content: `${n.equationLatex}\\quad Q_{sp,0}=${n.ionProductLatex}${i}K_{sp}=${C(n.ksp, (e) => x(p(t, e, { maximumSignificantDigits: 3, useGrouping: !1 })))}`,
            }),
            (0, k.jsx)(c, { content: a }),
          ],
        });
      }),
      (L = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = w(e),
          a = t === `thumbnail`,
          o = 1.1,
          s = 2.45,
          c = n.formatMessage(
            {
              id: `learningBlock.solubilityEquilibrium.visualization.description`,
              defaultMessage: `Schematic ion-product-versus-time plot. The initial ion product is {ratio} times Ksp, so the solution is {state}. The trajectory {direction} the saturation line as time passes; the time scale does not show reaction rate.`,
            },
            {
              ratio: n.formatNumber(i.initialIonProductRatio, {
                maximumFractionDigits: 2,
              }),
              state:
                i.state === `unsaturated`
                  ? n.formatMessage({
                      id: `learningBlock.solubilityEquilibrium.aria.unsaturated`,
                      defaultMessage: `unsaturated`,
                    })
                  : i.state === `supersaturated`
                    ? n.formatMessage({
                        id: `learningBlock.solubilityEquilibrium.aria.supersaturated`,
                        defaultMessage: `supersaturated`,
                      })
                    : n.formatMessage({
                        id: `learningBlock.solubilityEquilibrium.aria.saturated`,
                        defaultMessage: `saturated`,
                      }),
              direction:
                i.state === `unsaturated`
                  ? n.formatMessage({
                      id: `learningBlock.solubilityEquilibrium.aria.rises`,
                      defaultMessage: `rises toward`,
                    })
                  : i.state === `supersaturated`
                    ? n.formatMessage({
                        id: `learningBlock.solubilityEquilibrium.aria.falls`,
                        defaultMessage: `falls toward`,
                      })
                    : n.formatMessage({
                        id: `learningBlock.solubilityEquilibrium.aria.remains`,
                        defaultMessage: `remains on`,
                      }),
            },
          ),
          l =
            i.state === `saturated`
              ? [0.05, 2.15]
              : i.state === `supersaturated`
                ? [0.05]
                : [2.15],
          u = {
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 8, yMin: 0, yMax: 2.2 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            polygons: [
              {
                kind: `highlight`,
                points: [
                  { x: 0, y: 0 },
                  { x: 8, y: 0 },
                  { x: 8, y: 1 },
                  { x: 0, y: 1 },
                ],
                fill: N,
                opacity: i.state === `unsaturated` ? 0.1 : 0.045,
              },
              {
                kind: `highlight`,
                points: [
                  { x: 0, y: 1 },
                  { x: 8, y: 1 },
                  { x: 8, y: 2.2 },
                  { x: 0, y: 2.2 },
                ],
                fill: P,
                opacity: i.state === `supersaturated` ? 0.1 : 0.045,
              },
            ],
            series: [
              {
                id: `equilibrium`,
                kind: `line-segment`,
                from: { x: 0, y: 1 },
                to: { x: 8, y: 1 },
                stroke: j,
                strokeWidth: a ? 2.4 : 2,
                opacity: 0.85,
              },
              ...(a
                ? l.map((e, t) => ({
                    id: `context-trajectory-${t}`,
                    kind: `polyline`,
                    points: E(e),
                    stroke: M,
                    strokeWidth: 2.5,
                    opacity: 0.48,
                  }))
                : []),
              {
                id: `trajectory`,
                kind: `polyline`,
                points: E(i.initialIonProductRatio),
                stroke: A,
                strokeWidth: a ? 3 : 2.6,
              },
            ],
            segments:
              i.state === `saturated`
                ? []
                : [
                    {
                      from: { x: o, y: D(i.initialIonProductRatio, o) },
                      to: { x: s, y: D(i.initialIonProductRatio, s) },
                      stroke: A,
                      strokeWidth: a ? 2.8 : 2.5,
                      endMarker: `arrow`,
                    },
                  ],
            points: [
              {
                x: 0,
                y: i.initialIonProductRatio,
                appearance: {
                  fill: A,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: a ? 2 : 1.5,
                  radius: a ? 5 : 4.6,
                },
              },
            ],
            annotations: a
              ? []
              : [
                  {
                    kind: `horizontalLineWithLabel`,
                    y: 1,
                    label: `Qₛₚ = Kₛₚ`,
                    labelFormat: `text`,
                    labelStyle: `foreground_text`,
                    anchor: `left`,
                    line: `none`,
                    offsetPx: i.state === `supersaturated` ? 13 : -13,
                  },
                ],
            ariaLabel: c,
            showCoordinateTooltip: !1,
            xAxisLabel: n.formatMessage({
              id: `learningBlock.solubilityEquilibrium.visual.timeAxis`,
              defaultMessage: `Time (schematic)`,
            }),
            yAxisLabel: `Qₛₚ/Kₛₚ`,
          };
        return a
          ? (0, k.jsx)(_, { ...y(t), ...u })
          : (0, k.jsx)(`div`, {
              "data-learning-block-time-loop": ``,
              className: `w-full`,
              children: (0, k.jsx)(_, { ...u }),
            });
      }));
  }))();
}
R();
export {
  I as SolubilityEquilibriumCaption,
  F as SolubilityEquilibriumControls,
  L as SolubilityEquilibriumVisualization,
};
//# sourceMappingURL=visualization-d59f8d32fb89.js.map
