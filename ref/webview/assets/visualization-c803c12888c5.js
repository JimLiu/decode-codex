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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { i as b, n as x, r as S } from "./model-cec47be50a46.js";
var C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      n(),
      s(),
      d(),
      m(),
      g(),
      v(),
      b(),
      (C = i()),
      (w = `var(--learning-block-color-primary)`),
      (T = `var(--learning-block-color-companion)`),
      (E = `var(--learning-block-accent)`),
      (D = [`balanced`, `prey-surge`, `predator-surge`]),
      (O = 3.5),
      (k = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
          useGrouping: !1,
        })),
      (A = (e) => (e === `rising` ? `↑` : e === `falling` ? `↓` : `→`)),
      (j = (e, t) =>
        t === `rising`
          ? e.formatMessage({
              id: `learningBlock.predatorPreyDynamics.rising`,
              defaultMessage: `rising`,
            })
          : t === `falling`
            ? e.formatMessage({
                id: `learningBlock.predatorPreyDynamics.falling`,
                defaultMessage: `falling`,
              })
            : e.formatMessage({
                id: `learningBlock.predatorPreyDynamics.steady`,
                defaultMessage: `steady`,
              })),
      (M = ({ values: e }) => {
        let n = r(),
          i = S(e),
          a = {
            prey: k(n, i.prey),
            predator: k(n, i.predator),
            preyArrow: A(i.preyDirection),
            predatorArrow: A(i.predatorDirection),
          },
          o = i.isEquilibrium
            ? (0, C.jsx)(t, {
                id: `learningBlock.predatorPreyDynamics.captionEquilibrium`,
                defaultMessage: `Prey {preyArrow} {prey} · Predators {predatorArrow} {predator} — both populations stay in balance`,
                values: a,
              })
            : i.preyDirection === `steady`
              ? (0, C.jsx)(t, {
                  id: `learningBlock.predatorPreyDynamics.captionPreyTurning`,
                  defaultMessage: `Prey {preyArrow} {prey} · Predators {predatorArrow} {predator} — prey is at a turning point`,
                  values: a,
                })
              : i.predatorDirection === `steady`
                ? (0, C.jsx)(t, {
                    id: `learningBlock.predatorPreyDynamics.captionPredatorTurning`,
                    defaultMessage: `Prey {preyArrow} {prey} · Predators {predatorArrow} {predator} — predators are at a turning point`,
                    values: a,
                  })
                : i.preyDirection === `rising` &&
                    i.predatorDirection === `rising`
                  ? (0, C.jsx)(t, {
                      id: `learningBlock.predatorPreyDynamics.captionBothRising`,
                      defaultMessage: `Prey {preyArrow} {prey} · Predators {predatorArrow} {predator} — prey growth supports predators`,
                      values: a,
                    })
                  : i.preyDirection === `falling` &&
                      i.predatorDirection === `rising`
                    ? (0, C.jsx)(t, {
                        id: `learningBlock.predatorPreyDynamics.captionPreyFalling`,
                        defaultMessage: `Prey {preyArrow} {prey} · Predators {predatorArrow} {predator} — rising predation drives prey down`,
                        values: a,
                      })
                    : i.preyDirection === `falling` &&
                        i.predatorDirection === `falling`
                      ? (0, C.jsx)(t, {
                          id: `learningBlock.predatorPreyDynamics.captionBothFalling`,
                          defaultMessage: `Prey {preyArrow} {prey} · Predators {predatorArrow} {predator} — scarce prey is followed by predator decline`,
                          values: a,
                        })
                      : (0, C.jsx)(t, {
                          id: `learningBlock.predatorPreyDynamics.captionPreyRecovering`,
                          defaultMessage: `Prey {preyArrow} {prey} · Predators {predatorArrow} {predator} — lower predation lets prey recover`,
                          values: a,
                        });
        return (0, C.jsx)(u, {
          reserveLines: 2,
          children: (0, C.jsx)(c, { content: o }),
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        let i = r(),
          o = S(e),
          s = f([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.predatorPreyDynamics.balancedStart`,
                defaultMessage: `Balanced start`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.predatorPreyDynamics.preySurge`,
                defaultMessage: `Prey surge`,
              }),
            },
            {
              value: 2,
              label: i.formatMessage({
                id: `learningBlock.predatorPreyDynamics.predatorSurge`,
                defaultMessage: `Predator surge`,
              }),
            },
          ]);
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.predatorPreyDynamics.controlsDescription`,
            defaultMessage: `Choose a starting balance, then move through time to compare when prey and predator populations rise, peak, and fall.`,
          }),
          children: (0, C.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: 2,
                step: 1,
                value: D.indexOf(o.values.startingBalance),
                options: s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.predatorPreyDynamics.balanceAriaLabel`,
                  defaultMessage: `Starting balance`,
                }),
                onChange: (e) =>
                  n(
                    { ...o.values, startingBalance: D[e] ?? `balanced` },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              p(`selectedTime`, x, o.values, n, {
                variable: i.formatMessage({
                  id: `learningBlock.predatorPreyDynamics.timeLabel`,
                  defaultMessage: `Time`,
                }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.predatorPreyDynamics.timeAriaLabel`,
                  defaultMessage: `Selected time`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.predatorPreyDynamics.timeAriaValue`,
                    defaultMessage: `Time {time}. Prey {prey} and {preyDirection}; predators {predator} and {predatorDirection}.`,
                  },
                  {
                    time: i.formatNumber(o.values.selectedTime, {
                      maximumFractionDigits: 2,
                      useGrouping: !1,
                    }),
                    prey: k(i, o.prey),
                    predator: k(i, o.predator),
                    preyDirection: j(i, o.preyDirection),
                    predatorDirection: j(i, o.predatorDirection),
                  },
                ),
              }),
            ],
          }),
        });
      }),
      (P = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = S(e),
          a = t === `thumbnail`,
          o = n.formatMessage({
            id: `learningBlock.predatorPreyDynamics.preyLegend`,
            defaultMessage: `Prey`,
          }),
          s = n.formatMessage({
            id: `learningBlock.predatorPreyDynamics.predatorLegend`,
            defaultMessage: `Predators`,
          }),
          c = i.isEquilibrium
            ? n.formatMessage(
                {
                  id: `learningBlock.predatorPreyDynamics.visualizationEquilibriumAria`,
                  defaultMessage: `Predator-prey abundance over time. Prey and predators both remain steady at {abundance}; this starting balance produces no population cycle.`,
                },
                { abundance: k(n, i.prey) },
              )
            : n.formatMessage(
                {
                  id: `learningBlock.predatorPreyDynamics.visualizationAria`,
                  defaultMessage: `Predator-prey abundance over time. At time {time}, prey is {prey} and {preyDirection}; predators are {predator} and {predatorDirection}. Prey peaks and troughs occur before the corresponding predator peaks and troughs.`,
                },
                {
                  time: n.formatNumber(i.values.selectedTime, {
                    maximumFractionDigits: 2,
                    useGrouping: !1,
                  }),
                  prey: k(n, i.prey),
                  predator: k(n, i.predator),
                  preyDirection: j(n, i.preyDirection),
                  predatorDirection: j(n, i.predatorDirection),
                },
              ),
          l = (0, C.jsx)(_, {
            ...y(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 20, yMin: 0, yMax: O },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                id: `prey`,
                kind: `polyline`,
                points: i.preyPoints,
                stroke: w,
                strokeWidth: a ? 6 : 2.7,
              },
              {
                id: `predator`,
                kind: `polyline`,
                points: i.predatorPoints,
                stroke: T,
                strokeWidth: a ? 6 : 2.7,
                strokeDasharray: a ? `12 5` : `7 3`,
              },
              {
                id: `selected-time`,
                kind: `line-segment`,
                from: { x: i.values.selectedTime, y: 0 },
                to: { x: i.values.selectedTime, y: O },
                stroke: E,
                strokeWidth: a ? 2.5 : 1.5,
                strokeDasharray: a ? `8 5` : `4 4`,
              },
            ],
            points: [
              {
                x: i.values.selectedTime,
                y: i.prey,
                appearance: {
                  fill: w,
                  stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  strokeWidth: a ? 2 : 1.5,
                  radius: a ? 7 : 4.4,
                },
              },
              {
                x: i.values.selectedTime,
                y: i.predator,
                appearance: {
                  fill: T,
                  stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  strokeWidth: a ? 2 : 1.5,
                  radius: a ? 7 : 4.4,
                },
              },
            ],
            legend: a
              ? void 0
              : [
                  { label: o, stroke: w, strokeWidth: 2.7 },
                  {
                    label: s,
                    stroke: T,
                    strokeWidth: 2.7,
                    strokeDasharray: `7 3`,
                  },
                ],
            xAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.predatorPreyDynamics.timeAxis`,
                  defaultMessage: `time`,
                }),
            yAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.predatorPreyDynamics.populationAxis`,
                  defaultMessage: `abundance`,
                }),
            formatCoordinateValue: (e) =>
              n.formatNumber(e, {
                maximumFractionDigits: +!Number.isInteger(e),
                useGrouping: !1,
              }),
            showCoordinateTooltip: !1,
            presentationMode: t,
            ariaLabel: c,
          });
        return a
          ? l
          : (0, C.jsx)(`div`, {
              "data-learning-block-wide-width": `full`,
              className: `text-token-text-primary w-full min-w-0`,
              children: l,
            });
      }));
  }))();
}
F();
export {
  M as PredatorPreyCaption,
  N as PredatorPreyControls,
  P as PredatorPreyVisualization,
};
//# sourceMappingURL=visualization-c803c12888c5.js.map
