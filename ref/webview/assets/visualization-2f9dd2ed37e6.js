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
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as g,
  t as _,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as v, t as y } from "./type-3465f183219c.js";
var b, x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (y(),
      (b = v.parameters.population_pair),
      (x = {
        defaultPair: b.defaultValue,
        allowedPairs: b.allowedValues,
        minPhase: 0,
        maxPhase: 3,
        step: 1,
        xMin: 0,
        xMax: 12,
        yMin: 0,
        yMax: 100,
      }),
      (S = [
        { time: 4.55, preyDirection: `rising`, predatorDirection: `falling` },
        { time: 5.55, preyDirection: `rising`, predatorDirection: `rising` },
        { time: 6.55, preyDirection: `falling`, predatorDirection: `rising` },
        { time: 7.55, preyDirection: `falling`, predatorDirection: `falling` },
      ]),
      (C = (e, t) => {
        let n = ((e - t) * Math.PI) / 2;
        return Math.sin(n) + 0.12 * Math.sin(n * 2 + 0.4);
      }),
      (w = (e) =>
        53 +
        (26 + 7 * Math.sin(e * 0.53 + 0.4)) * C(e, 1.05) +
        4.2 * Math.sin(e * 0.72 + 0.15)),
      (T = (e) =>
        42 +
        (21 + 5.5 * Math.cos(e * 0.47 - 0.15)) * C(e, 2.05) +
        3.6 * Math.cos(e * 0.69 + 0.5)),
      (E = (e, t = 181) =>
        Array.from({ length: t }, (n, r) => {
          let i = x.xMin + ((x.xMax - x.xMin) * r) / (t - 1);
          return { x: i, y: e(i) };
        })),
      (D = E(w)),
      (O = E(T)),
      (k = (e) => ({
        population_pair: x.allowedPairs.includes(e.population_pair ?? ``)
          ? e.population_pair
          : x.defaultPair,
        phaseIndex: Number.isFinite(e.phaseIndex)
          ? Math.min(
              x.maxPhase,
              Math.max(x.minPhase, Math.round(e.phaseIndex ?? x.minPhase)),
            )
          : x.minPhase,
      })),
      (A = (e, t) => k({ ...e, phaseIndex: t })),
      (j = (e) => {
        let t = k(e),
          n = S[t.phaseIndex];
        return { ...t, phase: n, prey: w(n.time), predator: T(n.time) };
      }));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (s(),
      (N = i()),
      n(),
      c(),
      f(),
      m(),
      g(),
      M(),
      (P = a()),
      (F = `var(--learning-block-color-primary)`),
      (I = `var(--learning-block-color-secondary)`),
      (L = `var(--learning-block-accent)`),
      (R = (e, t) =>
        t === `rabbit-and-fox`
          ? {
              prey: e.formatMessage({
                id: `learningBlock.predatorPreyCycle.rabbitLabel`,
                defaultMessage: `Rabbit (prey)`,
              }),
              compactPrey: e.formatMessage({
                id: `learningBlock.predatorPreyCycle.rabbitCompactLabel`,
                defaultMessage: `Rabbit`,
              }),
              predator: e.formatMessage({
                id: `learningBlock.predatorPreyCycle.foxLabel`,
                defaultMessage: `Fox (predator)`,
              }),
              compactPredator: e.formatMessage({
                id: `learningBlock.predatorPreyCycle.foxCompactLabel`,
                defaultMessage: `Fox`,
              }),
            }
          : t === `generic-prey-and-predator`
            ? {
                prey: e.formatMessage({
                  id: `learningBlock.predatorPreyCycle.preyLabel`,
                  defaultMessage: `Prey`,
                }),
                compactPrey: e.formatMessage({
                  id: `learningBlock.predatorPreyCycle.preyCompactLabel`,
                  defaultMessage: `Prey`,
                }),
                predator: e.formatMessage({
                  id: `learningBlock.predatorPreyCycle.predatorLabel`,
                  defaultMessage: `Predator`,
                }),
                compactPredator: e.formatMessage({
                  id: `learningBlock.predatorPreyCycle.predatorCompactLabel`,
                  defaultMessage: `Predator`,
                }),
              }
            : {
                prey: e.formatMessage({
                  id: `learningBlock.predatorPreyCycle.hareLabel`,
                  defaultMessage: `Hare (prey)`,
                }),
                compactPrey: e.formatMessage({
                  id: `learningBlock.predatorPreyCycle.hareCompactLabel`,
                  defaultMessage: `Hare`,
                }),
                predator: e.formatMessage({
                  id: `learningBlock.predatorPreyCycle.lynxLabel`,
                  defaultMessage: `Lynx (predator)`,
                }),
                compactPredator: e.formatMessage({
                  id: `learningBlock.predatorPreyCycle.lynxCompactLabel`,
                  defaultMessage: `Lynx`,
                }),
              }),
      (z = (e, t) =>
        [
          e.formatMessage({
            id: `learningBlock.predatorPreyCycle.phase.preyRecovering`,
            defaultMessage: `Prey recovering`,
          }),
          e.formatMessage({
            id: `learningBlock.predatorPreyCycle.phase.preyAbundant`,
            defaultMessage: `Prey abundant`,
          }),
          e.formatMessage({
            id: `learningBlock.predatorPreyCycle.phase.predatorsAbundant`,
            defaultMessage: `Predators abundant`,
          }),
          e.formatMessage({
            id: `learningBlock.predatorPreyCycle.phase.preyScarce`,
            defaultMessage: `Prey scarce`,
          }),
        ][t] ?? ``),
      (B = (e, t) =>
        t === `rising`
          ? e.formatMessage({
              id: `learningBlock.predatorPreyCycle.direction.rising`,
              defaultMessage: `rising`,
            })
          : e.formatMessage({
              id: `learningBlock.predatorPreyCycle.direction.falling`,
              defaultMessage: `falling`,
            })),
      (V = ({ values: e }) => {
        let t = r(),
          n = j(e),
          i = [
            t.formatMessage({
              id: `learningBlock.predatorPreyCycle.caption.preyRecovering`,
              defaultMessage: `Few predators mean less predation, so prey can recover.`,
            }),
            t.formatMessage({
              id: `learningBlock.predatorPreyCycle.caption.preyAbundant`,
              defaultMessage: `More prey provides food, so the predator population rises after a delay.`,
            }),
            t.formatMessage({
              id: `learningBlock.predatorPreyCycle.caption.predatorsAbundant`,
              defaultMessage: `Many predators increase predation, so the prey population falls.`,
            }),
            t.formatMessage({
              id: `learningBlock.predatorPreyCycle.caption.preyScarce`,
              defaultMessage: `With little prey, predators also fall; food, disease, and weather can shift real cycles.`,
            }),
          ][n.phaseIndex];
        return (0, P.jsxs)(d, {
          children: [
            (0, P.jsx)(l, { content: z(t, n.phaseIndex), variant: `title` }),
            (0, P.jsx)(l, { content: i }),
          ],
        });
      }),
      (H = ({ values: e, setValues: n }) => {
        let i = r(),
          a = j(e);
        return (0, P.jsx)(u, {
          screenReaderContent: (0, P.jsx)(t, {
            id: `learningBlock.predatorPreyCycle.controlsDescription`,
            defaultMessage: `Step through four phases of the predator-prey cycle. The time guide compares the prey and predator populations and whether each is rising or falling.`,
          }),
          children: (0, P.jsx)(p, {
            inputs: [
              {
                min: x.minPhase,
                max: x.maxPhase,
                step: x.step,
                value: a.phaseIndex,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.predatorPreyCycle.phaseSelectorAriaLabel`,
                  defaultMessage: `Predator-prey cycle phase`,
                }),
                ariaValueText: z(i, a.phaseIndex),
                onChange: (t) =>
                  n(A(e, t), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
              },
            ],
          }),
        });
      }),
      (U = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = j(e),
          a = t === `thumbnail`,
          o = (0, N.useRef)(null),
          [s, c] = (0, N.useState)(360);
        (0, N.useEffect)(() => {
          if (a) return;
          let e = o.current;
          if (!e) return;
          let t = () => {
            let t = Math.max(320, Math.round(e.clientWidth));
            c((e) => (e === t ? e : t));
          };
          if ((t(), typeof ResizeObserver > `u`)) return;
          let n = new ResizeObserver(t);
          return (n.observe(e), () => n.disconnect());
        }, [a]);
        let l = R(n, i.population_pair),
          u = !a && s < 440,
          d = i.phase.preyDirection === `rising` ? `↑` : `↓`,
          f = i.phase.predatorDirection === `rising` ? `↑` : `↓`,
          p = n.formatMessage(
            {
              id: `learningBlock.predatorPreyCycle.visualizationAriaLabel`,
              defaultMessage: `Illustrative population-over-time graph at {phase}. {prey} is {preyDirection} and {predator} is {predatorDirection}. Prey peaks before predators, both populations remain above zero, and real cycles can vary with food, disease, and weather.`,
            },
            {
              phase: z(n, i.phaseIndex),
              prey: l.prey,
              predator: l.predator,
              preyDirection: B(n, i.phase.preyDirection),
              predatorDirection: B(n, i.phase.predatorDirection),
            },
          );
        return (0, P.jsx)(`div`, {
          ref: o,
          "data-predator-prey-cycle-visualization": ``,
          "data-learning-block-wide-width": `full`,
          className: a
            ? `text-token-text-primary relative h-full w-full`
            : `text-token-text-primary relative w-full`,
          children: (0, P.jsx)(h, {
            ..._(t),
            viewport: {
              mode: `bounds`,
              bounds: {
                xMin: a ? 3.7 : x.xMin,
                xMax: a ? 8.7 : x.xMax,
                yMin: x.yMin,
                yMax: x.yMax,
              },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                id: `prey`,
                kind: `polyline`,
                points: D,
                stroke: F,
                strokeWidth: 2.6,
              },
              {
                id: `predator`,
                kind: `polyline`,
                points: O,
                stroke: I,
                strokeWidth: 2.5,
                strokeDasharray: `7 3`,
              },
            ],
            segments: [
              {
                from: { x: i.phase.time, y: 0 },
                to: { x: i.phase.time, y: 100 },
                kind: `guide`,
                stroke: L,
                strokeWidth: a ? 1.1 : 1.3,
                strokeDasharray: `3 4`,
              },
            ],
            points: [
              {
                x: i.phase.time,
                y: i.prey,
                label: a ? void 0 : `${l.compactPrey} ${d}`,
                labelPosition:
                  i.phaseIndex === 2
                    ? `above`
                    : i.phaseIndex === 3
                      ? `left`
                      : `right`,
                labelPillColorOverride: {
                  fill: `var(--bg-primary)`,
                  stroke: F,
                  text: `var(--text-primary)`,
                },
                appearance: {
                  fill: F,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: 1.5,
                  radius: a ? 3.4 : 4.6,
                },
              },
              {
                x: i.phase.time,
                y: i.predator,
                label: a ? void 0 : `${l.compactPredator} ${f}`,
                labelPosition:
                  i.phaseIndex === 2
                    ? `below`
                    : i.phaseIndex === 3
                      ? `left`
                      : `right`,
                labelPillColorOverride: {
                  fill: `var(--bg-primary)`,
                  stroke: I,
                  text: `var(--text-primary)`,
                },
                appearance: {
                  fill: I,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: 1.5,
                  radius: a ? 3.4 : 4.6,
                },
              },
            ],
            legend:
              a || u
                ? void 0
                : [
                    { label: l.prey, stroke: F, strokeWidth: 2.6 },
                    {
                      label: l.predator,
                      stroke: I,
                      strokeWidth: 2.5,
                      strokeDasharray: `7 3`,
                    },
                  ],
            ariaLabel: p,
            showCoordinateTooltip: !1,
            seriesStrokeWidthScale: a ? 3 : 1,
            xAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.predatorPreyCycle.timeAxisLabel`,
                  defaultMessage: `Time`,
                }),
            yAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.predatorPreyCycle.populationAxisLabel`,
                  defaultMessage: `Population`,
                }),
          }),
        });
      }));
  }))();
}
W();
export {
  V as PredatorPreyCycleCaption,
  H as PredatorPreyCycleControls,
  U as PredatorPreyCycleVisualization,
};
//# sourceMappingURL=visualization-2f9dd2ed37e6.js.map
