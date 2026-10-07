import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, o as u } from "./format-number-input-b026fe0339b2.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { i as g, n as _, r as v } from "./model-af359ee5ae9b.js";
var y, b;
function x() {
  return (x = e(() => {
    ((y = `_visualization_1kw7x_2`), (b = { visualization: y }));
  }))();
}
var S, C, w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (l(),
      n(),
      a(),
      f(),
      m(),
      g(),
      x(),
      (S = i()),
      (C = `var(--learning-block-color-primary)`),
      (w = `var(--learning-block-accent)`),
      (T = `var(--learning-block-color-companion)`),
      (E = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (D = `var(--border-heavy)`),
      (O = { wake: 4, rem: 3, n1: 2, n2: 1, n3: 0 }),
      (k = (e) => {
        switch (e) {
          case `wake`:
            return t({
              id: `learningBlock.sleepCycleHypnogram.stage.wake`,
              defaultMessage: `Wake`,
            });
          case `rem`:
            return t({
              id: `learningBlock.sleepCycleHypnogram.stage.rem`,
              defaultMessage: `REM`,
            });
          case `n1`:
            return t({
              id: `learningBlock.sleepCycleHypnogram.stage.n1`,
              defaultMessage: `N1`,
            });
          case `n2`:
            return t({
              id: `learningBlock.sleepCycleHypnogram.stage.n2`,
              defaultMessage: `N2`,
            });
          case `n3`:
            return t({
              id: `learningBlock.sleepCycleHypnogram.stage.n3`,
              defaultMessage: `N3 · deep`,
            });
        }
      }),
      (A = (e, t) => e.formatMessage(k(t))),
      (j = (e, t) =>
        t.interval.stage === `wake` && t.elapsedHours === 0
          ? e.formatMessage({
              id: `learningBlock.sleepCycleHypnogram.caption.onset`,
              defaultMessage: `sleep onset leads into light N1`,
            })
          : t.interval.stage === `wake` &&
              t.elapsedHours >= t.sleep_duration_hours - 0.1
            ? e.formatMessage({
                id: `learningBlock.sleepCycleHypnogram.caption.finalWake`,
                defaultMessage: `the sleep period ends`,
              })
            : t.interval.stage === `wake`
              ? e.formatMessage({
                  id: `learningBlock.sleepCycleHypnogram.caption.wake`,
                  defaultMessage: `a brief awakening separates cycles`,
                })
              : t.interval.stage === `n3`
                ? e.formatMessage({
                    id: `learningBlock.sleepCycleHypnogram.caption.deep`,
                    defaultMessage: `deep N3 is concentrated early`,
                  })
                : t.interval.stage === `rem` && t.interval.cycle >= 4
                  ? e.formatMessage({
                      id: `learningBlock.sleepCycleHypnogram.caption.lateRem`,
                      defaultMessage: `later cycles have longer REM`,
                    })
                  : t.interval.stage === `rem`
                    ? e.formatMessage({
                        id: `learningBlock.sleepCycleHypnogram.caption.earlyRem`,
                        defaultMessage: `this early REM period is brief`,
                      })
                    : t.nremPhase === `toward-deep`
                      ? e.formatMessage({
                          id: `learningBlock.sleepCycleHypnogram.caption.nremTowardDeep`,
                          defaultMessage: `NREM is moving toward deeper N3`,
                        })
                      : e.formatMessage({
                          id: `learningBlock.sleepCycleHypnogram.caption.nremTowardRem`,
                          defaultMessage: `lighter NREM leads into REM`,
                        })),
      (M = (e, t) => {
        let n = v(t);
        return e.formatMessage(
          {
            id: `learningBlock.sleepCycleHypnogram.caption.summary`,
            defaultMessage: `{elapsed} h · Cycle {cycle} · {stage}: {takeaway}`,
          },
          {
            elapsed: e.formatNumber(n.elapsedHours, {
              maximumFractionDigits: 1,
            }),
            cycle: n.interval.cycle,
            stage: n.interval.stage === `n3` ? `N3` : A(e, n.interval.stage),
            takeaway: j(e, n),
          },
        );
      }),
      (N = ({ values: e }) => {
        let t = r();
        return (0, S.jsx)(c, {
          reserveLines: 2,
          children: (0, S.jsx)(o, { content: M(t, e) }),
        });
      }),
      (P = ({ values: e, setValues: t }) => {
        let n = r(),
          i = v(e),
          a = n.formatMessage({
            id: `learningBlock.sleepCycleHypnogram.control.elapsed`,
            defaultMessage: `Elapsed sleep`,
          });
        return (0, S.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.sleepCycleHypnogram.control.help`,
            defaultMessage: `Move through the night to compare repeated NREM and REM cycles, early deep sleep, and later REM periods.`,
          }),
          children: (0, S.jsx)(p, {
            inputs: [
              d(
                `selectedTimeHours`,
                { ..._, max: i.sleep_duration_hours },
                i,
                t,
                {
                  variable: a,
                  variableFormat: `text`,
                  unit: n.formatMessage({
                    id: `learningBlock.sleepCycleHypnogram.control.hours`,
                    defaultMessage: `h`,
                  }),
                  ariaLabel: a,
                  ariaValueText: M(n, i),
                },
              ),
            ],
          }),
        });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = v(e),
          a = t === `thumbnail`,
          o = [
            {
              kind: `polyline`,
              points: i.intervals.flatMap(({ start: e, end: t, stage: n }) => [
                { x: e, y: O[n] },
                { x: t, y: O[n] },
              ]),
              stroke: C,
              strokeWidth: a ? 3.2 : 2.7,
            },
            ...i.intervals
              .filter(({ stage: e }) => e === `rem` || e === `n3`)
              .map(({ start: e, end: t, stage: n }) => ({
                kind: `line-segment`,
                from: { x: e, y: O[n] },
                to: { x: t, y: O[n] },
                stroke: n === `rem` ? w : T,
                strokeWidth: a ? 4.4 : 4.5,
              })),
            ...(a
              ? []
              : [
                  {
                    kind: `line-segment`,
                    from: { x: i.elapsedHours, y: -0.08 },
                    to: { x: i.elapsedHours, y: 4.18 },
                    stroke: w,
                    strokeWidth: 1.5,
                    strokeDasharray: `4 4`,
                    opacity: 0.9,
                  },
                  {
                    kind: `point-collection`,
                    points: [{ x: i.elapsedHours, y: O[i.interval.stage] }],
                    radius: 4.5,
                    fill: w,
                    stroke: E,
                    strokeWidth: 1.5,
                  },
                ]),
          ],
          s = a
            ? []
            : [
                ...[`wake`, `rem`, `n1`, `n2`, `n3`].map((e) => ({
                  kind: `horizontalLineWithLabel`,
                  y: O[e],
                  label: A(n, e),
                  labelStyle:
                    i.interval.stage === e
                      ? `foreground_text`
                      : `background_text`,
                  anchor: `left`,
                  line: `none`,
                  offsetPx: 0,
                })),
                {
                  kind: `frameLabel`,
                  label: n.formatMessage({
                    id: `learningBlock.sleepCycleHypnogram.axis.hours`,
                    defaultMessage: `Hours of sleep`,
                  }),
                  labelStyle: `background_text`,
                  anchor: `bottom-center`,
                  offsetPx: 9,
                },
              ],
          c = Array.from(
            { length: Math.floor(i.sleep_duration_hours) + 1 },
            (e, t) => t,
          ),
          l = a
            ? []
            : c.map((e) => ({
                from: { x: e, y: -0.02 },
                to: { x: e, y: -0.15 },
                stroke: D,
                strokeWidth: 1,
                opacity: 0.65,
                label: n.formatNumber(e),
                labelStyle:
                  Math.abs(i.elapsedHours - e) < _.step / 2
                    ? `foreground_text`
                    : `background_text`,
                labelPlacement: `below`,
                labelOffsetPx: 3,
              })),
          d = n.formatMessage(
            {
              id: `learningBlock.sleepCycleHypnogram.visualization.aria`,
              defaultMessage: `Hypnogram of a typical adult sleep period lasting {durationCount, plural, one {{duration} hour} other {{duration} hours}}. At {elapsedCount, plural, one {{elapsed} hour} other {{elapsed} hours}}, cycle {cycle} is in {stage}. Deep N3 appears mainly early, REM periods are longer later, and brief awakenings interrupt the trace.`,
            },
            {
              durationCount: u(i.sleep_duration_hours, {
                maximumFractionDigits: 1,
              }),
              duration: n.formatNumber(i.sleep_duration_hours, {
                maximumFractionDigits: 1,
              }),
              elapsed: n.formatNumber(i.elapsedHours, {
                maximumFractionDigits: 1,
              }),
              elapsedCount: u(i.elapsedHours, { maximumFractionDigits: 1 }),
              cycle: i.interval.cycle,
              stage: A(n, i.interval.stage),
            },
          ),
          f = () =>
            (0, S.jsx)(h, {
              viewport: {
                mode: `bounds`,
                bounds: {
                  xMin: a ? 0 : -Math.max(2.4, i.sleep_duration_hours * 0.3),
                  xMax: i.sleep_duration_hours,
                  yMin: a ? -0.35 : -1.2,
                  yMax: a ? 4.35 : 4.65,
                },
                equalScale: !1,
                paddingUnits: 0,
              },
              showAxisLabels: !1,
              showCoordinateTooltip: !1,
              series: o,
              segments: l,
              annotations: s,
              presentationMode: t,
              ariaLabel: d,
            });
        return a
          ? f()
          : (0, S.jsx)(`div`, {
              className: `${b.visualization} text-token-text-primary w-full`,
              children: f(),
            });
      }));
  }))();
}
I();
export { N as Caption, P as Controls, F as Visualization };
//# sourceMappingURL=visualization-bdf1736483b0.js.map
