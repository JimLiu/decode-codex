import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, r as c } from "./control-panel-8a714d48e044.js";
import { r as l, t as u } from "./input-selector-group-55b516b8b3e2.js";
import { i as d, r as f } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as p,
  i as m,
  n as h,
  o as g,
  r as _,
  s as v,
  t as y,
} from "./model-75b9f873ec1d.js";
var b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      n(),
      s(),
      l(),
      d(),
      g(),
      (b = i()),
      (x = { width: 448, height: 296 }),
      (S = { min: -3, max: 6 }),
      (C = 2),
      (w = 5),
      (T = (e, t, n) => t + ((e - S.min) / (S.max - S.min)) * (n - t)),
      (E = 112),
      (D = 424),
      (O = {
        labelLeft: 8,
        labelWidth: 88,
        axisLeftTip: 104,
        dataLeft: E,
        dataRight: D,
        axisRightTip: 432,
        criticalLabelTop: 44,
        criticalKindTop: 0,
        axisY: 48,
        criticalValueY: 72,
        testLabelTop: 76,
        testValueY: 96,
        intervalCenters: h.map(({ testPoint: e }) => T(e, E, D)),
        criticalXs: y.map(({ value: e }) => T(e, E, D)),
        factorRowYs: [128, 160, 192],
        quotientDividerY: 216,
        quotientLabelTop: 220,
        quotientRowY: 240,
        solutionTop: 264,
      }),
      (k = [
        { key: `numerator`, label: `x − 2` },
        { key: `denominator-left`, label: `x + 1` },
        { key: `denominator-right`, label: `x − 4` },
      ]),
      (A = (e) => (e > 0 ? `+` : `−`)),
      (j = ({
        align: e = `center`,
        className: t = `text-xs`,
        color: n,
        height: r,
        id: i,
        text: a,
        width: o,
        x: s,
        y: c,
      }) =>
        (0, b.jsx)(`foreignObject`, {
          "data-localized-label": i,
          x: s,
          y: c,
          width: o,
          height: r,
          pointerEvents: `none`,
          children: (0, b.jsx)(`div`, {
            className: t,
            dir: `auto`,
            style: {
              alignItems: `center`,
              color: n,
              display: `flex`,
              height: `100%`,
              justifyContent: e === `end` ? `flex-end` : `center`,
              overflowWrap: `anywhere`,
              textAlign: e === `end` ? `end` : `center`,
              width: `100%`,
              wordBreak: `normal`,
            },
            children: a,
          }),
        })),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = v(e),
          s = i.formatMessage({
            id: `learningBlock.rationalInequalitySignChart.stepLabel`,
            defaultMessage: `Step`,
          }),
          l = [
            {
              value: 1,
              ariaLabel: i.formatMessage({
                id: `learningBlock.rationalInequalitySignChart.step1AriaLabel`,
                defaultMessage: `Step 1: Find critical values`,
              }),
            },
            {
              value: 2,
              ariaLabel: i.formatMessage({
                id: `learningBlock.rationalInequalitySignChart.step2AriaLabel`,
                defaultMessage: `Step 2: Test factor signs`,
              }),
            },
            {
              value: 3,
              ariaLabel: i.formatMessage({
                id: `learningBlock.rationalInequalitySignChart.step3AriaLabel`,
                defaultMessage: `Step 3: Combine signs`,
              }),
            },
            {
              value: 4,
              ariaLabel: i.formatMessage({
                id: `learningBlock.rationalInequalitySignChart.step4AriaLabel`,
                defaultMessage: `Step 4: Select the solution`,
              }),
            },
          ],
          d =
            l.find(({ value: e }) => e === o.step)?.ariaLabel ?? l[0].ariaLabel,
          f = i.formatMessage({
            id: `learningBlock.rationalInequalitySignChart.stepControlAriaLabel`,
            defaultMessage: `Sign chart step`,
          });
        return (0, b.jsx)(c, {
          screenReaderContent: (0, b.jsx)(t, {
            id: `learningBlock.rationalInequalitySignChart.controlsDescription`,
            defaultMessage: `Use the four-step slider to reveal how to solve a rational inequality with a sign chart: find critical values, test factor signs, combine the signs, and select the solution intervals.`,
          }),
          children: (0, b.jsx)(u, {
            inputs: [
              {
                variable: s,
                min: _.min,
                max: _.max,
                step: _.step,
                value: o.step,
                formatValueForInput: (e) => String(e),
                sliderStyle: `stepped`,
                ariaLabel: f,
                ariaValueText: d,
                onChange: (e) => {
                  n(
                    v({ step: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (N = ({ x: e, included: t, y: n = O.axisY }) =>
        (0, b.jsxs)(`g`, {
          "data-endpoint-marker": t ? `included` : `excluded`,
          children: [
            (0, b.jsx)(`circle`, {
              cx: e,
              cy: n,
              r: t ? 5 : 7,
              fill: `var(--learning-block-color-primary)`,
            }),
            t
              ? null
              : (0, b.jsx)(`circle`, {
                  cx: e,
                  cy: n,
                  r: 5,
                  fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                }),
          ],
        })),
      (P = ({ sign: e, x: t, y: n }) => {
        let r =
          e < 0
            ? `var(--learning-block-color-primary)`
            : `var(--text-secondary)`;
        return (0, b.jsxs)(`g`, {
          children: [
            (0, b.jsx)(f, {
              from: { x: t - 12, y: n },
              to: { x: t + 12, y: n },
              variant: `solidNeutral`,
              color: r,
              strokeWidth: 7,
            }),
            e > 0
              ? (0, b.jsx)(f, {
                  from: { x: t, y: n - 12 },
                  to: { x: t, y: n + 12 },
                  variant: `solidNeutral`,
                  color: r,
                  strokeWidth: 7,
                })
              : null,
          ],
        });
      }),
      (F = ({ ariaLabel: e }) => {
        let t = m(),
          n = h.map(({ testPoint: e }) => T(e, 64, 384)),
          r = y.map(({ value: e }) => T(e, 64, 384));
        return (0, b.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${x.width} ${x.height}`,
          preserveAspectRatio: `xMidYMid meet`,
          role: `img`,
          "aria-label": e,
          className: `h-full w-full`,
          children: [
            (0, b.jsx)(f, {
              "data-thumbnail-axis-segment": `middle-left`,
              from: { x: r[0], y: 128 },
              to: { x: r[1], y: 128 },
              variant: `solidNeutral`,
              color: `var(--text-secondary)`,
              strokeWidth: w,
            }),
            (0, b.jsx)(f, {
              "data-thumbnail-axis-segment": `right`,
              from: { x: r[2], y: 128 },
              to: { x: 384, y: 128 },
              variant: `solidNeutral`,
              color: `var(--text-secondary)`,
              strokeWidth: w,
            }),
            (0, b.jsx)(f, {
              "data-thumbnail-solution-segment": `left`,
              from: { x: 64, y: 128 },
              to: { x: r[0], y: 128 },
              variant: `solidAccent`,
              color: `var(--learning-block-color-primary)`,
              strokeWidth: w,
            }),
            (0, b.jsx)(f, {
              "data-thumbnail-solution-segment": `middle`,
              from: { x: r[1], y: 128 },
              to: { x: r[2], y: 128 },
              variant: `solidAccent`,
              color: `var(--learning-block-color-primary)`,
              strokeWidth: w,
            }),
            (0, b.jsx)(f, {
              "data-thumbnail-arrow": `left`,
              from: { x: 64, y: 128 },
              to: { x: 56, y: 128 },
              variant: `roundedArrowAccent`,
              color: `var(--learning-block-color-primary)`,
              strokeWidth: w,
              arrowHeadLength: 8,
            }),
            (0, b.jsx)(f, {
              "data-thumbnail-arrow": `right`,
              from: { x: 384, y: 128 },
              to: { x: 392, y: 128 },
              variant: `roundedArrowAccent`,
              color: `var(--text-secondary)`,
              strokeWidth: w,
              arrowHeadLength: 8,
            }),
            [r[0], r[2]].map((e) =>
              (0, b.jsx)(N, { x: e, y: 128, included: !1 }, e),
            ),
            (0, b.jsx)(N, { x: r[1], y: 128, included: !0 }),
            t.map((e, t) =>
              (0, b.jsx)(P, { sign: e.quotient, x: n[t], y: 200 }, e.id),
            ),
          ],
        });
      }),
      (I = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = v(e),
          o = i ? _.max : a.step,
          s = m(),
          c = o >= 2,
          l = o >= 3,
          u = o >= 4,
          d = p()
            .map(({ notation: e }) => e.replaceAll(`-`, `−`))
            .join(` ∪ `),
          h = n.formatMessage({
            id: `learningBlock.rationalInequalitySignChart.undefinedLabel`,
            defaultMessage: `Undefined`,
          }),
          g = n.formatMessage({
            id: `learningBlock.rationalInequalitySignChart.zeroLabel`,
            defaultMessage: `Zero`,
          }),
          S = n.formatMessage({
            id: `learningBlock.rationalInequalitySignChart.quotientLabel`,
            defaultMessage: `Overall sign`,
          }),
          w = n.formatMessage({
            id: `learningBlock.rationalInequalitySignChart.criticalValuesLabel`,
            defaultMessage: `Critical values`,
          }),
          T = n.formatMessage({
            id: `learningBlock.rationalInequalitySignChart.testValuesLabel`,
            defaultMessage: `Test values`,
          }),
          E = n.formatMessage(
            {
              id: `learningBlock.rationalInequalitySignChart.solutionText`,
              defaultMessage: `Solution: {solution}`,
            },
            { solution: d },
          ),
          D = n.formatMessage(
            {
              id: `learningBlock.rationalInequalitySignChart.criticalPointsDescription`,
              defaultMessage: `Rational inequality sign chart, step {step} of 4. The critical values are {negativeOne} and {four}, where the expression is undefined, and {two}, where the numerator is zero.`,
            },
            { four: `4`, negativeOne: `−1`, step: o, two: `2` },
          ),
          M = n.formatMessage(
            {
              id: `learningBlock.rationalInequalitySignChart.factorSignsDescription`,
              defaultMessage: `Test values {negativeTwo}, {zero}, {three}, and {five} determine the signs of the factors {numerator}, {denominatorLeft}, and {denominatorRight} in the four intervals.`,
            },
            {
              denominatorLeft: `x + 1`,
              denominatorRight: `x − 4`,
              five: `5`,
              negativeTwo: `−2`,
              numerator: `x − 2`,
              three: `3`,
              zero: `0`,
            },
          ),
          P = n.formatMessage({
            id: `learningBlock.rationalInequalitySignChart.quotientSignsDescription`,
            defaultMessage: `The overall signs from left to right are negative, positive, negative, and positive.`,
          }),
          I = n.formatMessage(
            {
              id: `learningBlock.rationalInequalitySignChart.completedVisualizationDescription`,
              defaultMessage: `The solution is negative infinity to {negativeOne}, not including {negativeOne}, together with {two} through {four}, including {two} but not {four}.`,
            },
            { four: `4`, negativeOne: `−1`, two: `2` },
          ),
          L = [D, c ? M : null, l ? P : null, u ? I : null]
            .filter(Boolean)
            .join(` `);
        return i
          ? (0, b.jsx)(F, { ariaLabel: L })
          : (0, b.jsx)(`div`, {
              "data-visualization-frame": !0,
              className: `flex max-h-full w-full items-center justify-center self-center p-6`,
              style: { aspectRatio: `${x.width} / ${x.height}` },
              children: (0, b.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${x.width} ${x.height}`,
                preserveAspectRatio: `xMidYMid meet`,
                role: `img`,
                "aria-label": L,
                className: `h-full w-full max-w-[448px]`,
                "data-rational-inequality-step": o,
                children: [
                  (0, b.jsx)(j, {
                    id: `critical-values`,
                    x: O.labelLeft,
                    y: O.criticalLabelTop,
                    width: O.labelWidth,
                    height: 32,
                    color: `var(--text-secondary)`,
                    text: w,
                    align: `end`,
                  }),
                  u
                    ? (0, b.jsxs)(b.Fragment, {
                        children: [
                          (0, b.jsx)(f, {
                            "data-number-line-segment": `middle-left`,
                            from: { x: O.criticalXs[0], y: O.axisY },
                            to: { x: O.criticalXs[1], y: O.axisY },
                            variant: `solidNeutral`,
                            color: `var(--text-secondary)`,
                            strokeWidth: C,
                          }),
                          (0, b.jsx)(f, {
                            "data-number-line-segment": `right`,
                            from: { x: O.criticalXs[2], y: O.axisY },
                            to: { x: O.dataRight, y: O.axisY },
                            variant: `solidNeutral`,
                            color: `var(--text-secondary)`,
                            strokeWidth: C,
                          }),
                        ],
                      })
                    : (0, b.jsx)(f, {
                        "data-number-line-shaft": !0,
                        from: { x: O.dataLeft, y: O.axisY },
                        to: { x: O.dataRight, y: O.axisY },
                        variant: `solidNeutral`,
                        color: `var(--text-secondary)`,
                        strokeWidth: C,
                      }),
                  (0, b.jsx)(f, {
                    "data-number-line-arrow": `right`,
                    from: { x: O.dataRight, y: O.axisY },
                    to: { x: O.axisRightTip, y: O.axisY },
                    variant: `roundedArrowAccent`,
                    color: `var(--text-secondary)`,
                    strokeWidth: C,
                    arrowHeadLength: 8,
                  }),
                  u
                    ? (0, b.jsxs)(b.Fragment, {
                        children: [
                          (0, b.jsx)(f, {
                            "data-solution-segment": `left`,
                            from: { x: O.dataLeft, y: O.axisY },
                            to: { x: O.criticalXs[0], y: O.axisY },
                            variant: `solidAccent`,
                            color: `var(--learning-block-color-primary)`,
                            strokeWidth: C,
                          }),
                          (0, b.jsx)(f, {
                            "data-solution-segment": `middle`,
                            from: { x: O.criticalXs[1], y: O.axisY },
                            to: { x: O.criticalXs[2], y: O.axisY },
                            variant: `solidAccent`,
                            color: `var(--learning-block-color-primary)`,
                            strokeWidth: C,
                          }),
                          (0, b.jsx)(f, {
                            "data-number-line-arrow": `left-solution`,
                            from: { x: O.dataLeft, y: O.axisY },
                            to: { x: O.axisLeftTip, y: O.axisY },
                            variant: `roundedArrowAccent`,
                            color: `var(--learning-block-color-primary)`,
                            strokeWidth: C,
                            arrowHeadLength: 8,
                          }),
                        ],
                      })
                    : (0, b.jsx)(f, {
                        "data-number-line-arrow": `left`,
                        from: { x: O.dataLeft, y: O.axisY },
                        to: { x: O.axisLeftTip, y: O.axisY },
                        variant: `roundedArrowAccent`,
                        color: `var(--text-secondary)`,
                        strokeWidth: C,
                        arrowHeadLength: 8,
                      }),
                  O.criticalXs.map((e, t) => {
                    let n = y[t],
                      r = n.value,
                      i = n.source === `numerator`;
                    return (0, b.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, b.jsx)(N, { x: e, included: i }),
                          i
                            ? null
                            : (0, b.jsx)(f, {
                                "data-undefined-slash": r,
                                from: { x: e - 4, y: O.axisY + 4 },
                                to: { x: e + 4, y: O.axisY - 4 },
                                variant: `solidNeutral`,
                                color: `var(--text-secondary)`,
                                strokeWidth: 1.2,
                              }),
                          (0, b.jsx)(`text`, {
                            className: `text-xs font-semibold`,
                            x: e,
                            y: O.criticalValueY,
                            fill: `var(--text-primary)`,
                            textAnchor: `middle`,
                            children: r === -1 ? `−1` : r,
                          }),
                          (0, b.jsx)(j, {
                            id: `critical-kind-${r}`,
                            x: e - 36,
                            y: O.criticalKindTop,
                            width: 72,
                            height: 36,
                            color: i
                              ? `var(--learning-block-color-primary)`
                              : `var(--text-secondary)`,
                            text: i ? g : h,
                          }),
                        ],
                      },
                      r,
                    );
                  }),
                  c
                    ? (0, b.jsxs)(b.Fragment, {
                        children: [
                          (0, b.jsx)(j, {
                            id: `test-values`,
                            x: O.labelLeft,
                            y: O.testLabelTop,
                            width: O.labelWidth,
                            height: 40,
                            color: `var(--text-secondary)`,
                            text: T,
                            align: `end`,
                          }),
                          s.map((e, t) =>
                            (0, b.jsx)(
                              `text`,
                              {
                                className: `text-xs`,
                                x: O.intervalCenters[t],
                                y: O.testValueY,
                                fill: `var(--text-secondary)`,
                                textAnchor: `middle`,
                                children: e.testPoint,
                              },
                              `test-${e.id}`,
                            ),
                          ),
                        ],
                      })
                    : null,
                  c
                    ? k.map((e, t) =>
                        (0, b.jsxs)(
                          `g`,
                          {
                            children: [
                              (0, b.jsx)(`text`, {
                                className: `text-xs`,
                                x: O.labelLeft + O.labelWidth,
                                y: O.factorRowYs[t] + 4,
                                fill: `var(--text-secondary)`,
                                textAnchor: `end`,
                                children: e.label,
                              }),
                              s.map((n, r) => {
                                let i =
                                  e.key === `numerator`
                                    ? n.numerator
                                    : e.key === `denominator-left`
                                      ? n.denominatorLeft
                                      : n.denominatorRight;
                                return (0, b.jsx)(
                                  `text`,
                                  {
                                    className: `text-xs font-semibold`,
                                    x: O.intervalCenters[r],
                                    y: O.factorRowYs[t] + 4,
                                    fill: `var(--text-primary)`,
                                    textAnchor: `middle`,
                                    children: A(i),
                                  },
                                  `${e.key}-${n.id}`,
                                );
                              }),
                            ],
                          },
                          e.key,
                        ),
                      )
                    : null,
                  l
                    ? (0, b.jsxs)(`g`, {
                        children: [
                          (0, b.jsx)(f, {
                            "data-quotient-divider": !0,
                            from: { x: O.dataLeft, y: O.quotientDividerY },
                            to: { x: O.dataRight, y: O.quotientDividerY },
                            variant: `solidNeutral`,
                            color: `var(--text-secondary)`,
                            strokeWidth: 1.5,
                          }),
                          (0, b.jsx)(j, {
                            id: `quotient`,
                            x: O.labelLeft,
                            y: O.quotientLabelTop,
                            width: O.labelWidth,
                            height: 40,
                            color: `var(--text-primary)`,
                            className: `text-xs font-semibold`,
                            text: S,
                            align: `end`,
                          }),
                          s.map((e, t) =>
                            (0, b.jsx)(
                              `g`,
                              {
                                children: (0, b.jsx)(`text`, {
                                  className: `text-xs font-semibold`,
                                  x: O.intervalCenters[t],
                                  y: O.quotientRowY + 8,
                                  fill:
                                    e.quotient < 0
                                      ? `var(--learning-block-color-primary)`
                                      : `var(--text-primary)`,
                                  textAnchor: `middle`,
                                  children: A(e.quotient),
                                }),
                              },
                              `quotient-${e.id}`,
                            ),
                          ),
                        ],
                      })
                    : null,
                  u
                    ? (0, b.jsx)(j, {
                        id: `solution`,
                        x: 16,
                        y: O.solutionTop,
                        width: x.width - 32,
                        height: 32,
                        color: `var(--text-primary)`,
                        className: `text-xs font-semibold`,
                        text: E,
                      })
                    : null,
                ],
              }),
            });
      }));
  }))();
}
L();
export {
  M as RationalInequalitySignChartControls,
  I as RationalInequalitySignChartVisualization,
};
//# sourceMappingURL=visualization-126a8b85b6b3.js.map
