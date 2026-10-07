import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { i as u, o as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { n as h, r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { a as v, t as y } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as b,
  i as x,
  n as S,
  r as C,
  t as w,
} from "./model-eeab59a705d6.js";
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    ((T = i()),
      n(),
      o(),
      p(),
      g(),
      u(),
      v(),
      b(),
      (E = a()),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-companion)`),
      (k = `var(--learning-block-accent)`),
      (A = `color-mix(in srgb, var(--learning-block-color-third) 72%, var(--text-primary))`),
      (j = `color-mix(in srgb, var(--text-secondary) 76%, transparent)`),
      (M = [x(0), x(1)]),
      (N = ({ values: e, setValues: n }) => {
        let i = r(),
          a = C(e),
          o = i.formatMessage({
            id: `learningBlock.recrystallization.controls.temperature`,
            defaultMessage: `Cooling temperature`,
          }),
          s = i.formatMessage({
            id: `learningBlock.recrystallization.controls.coldSolubility`,
            defaultMessage: `Cold solubility`,
          }),
          l = (0, T.useMemo)(
            () =>
              m([
                {
                  value: 0,
                  label: i.formatMessage({
                    id: `learningBlock.recrystallization.controls.profile.low`,
                    defaultMessage: `Low`,
                  }),
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.recrystallization.controls.profile.lowAria`,
                    defaultMessage: `Low cold solubility`,
                  }),
                },
                {
                  value: 1,
                  label: i.formatMessage({
                    id: `learningBlock.recrystallization.controls.profile.high`,
                    defaultMessage: `High`,
                  }),
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.recrystallization.controls.profile.highAria`,
                    defaultMessage: `High cold solubility`,
                  }),
                },
              ]),
            [i],
          );
        return (0, E.jsx)(c, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.recrystallization.controls.description`,
            defaultMessage: `Change the cooling temperature and compare cold-solubility profiles. The chart and vessel show how much desired compound remains dissolved and how much can be recovered as crystals.`,
          }),
          children: (0, E.jsx)(_, {
            inputs: [
              h(`coolingTemperature`, w, a, n, {
                variable: o,
                unit: `°C`,
                ariaLabel: o,
                ...f(i),
              }),
              h(`solventProfile`, S, a, n, {
                variable: s,
                options: l,
                ariaLabel: s,
              }),
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        let t = r(),
          n = C(e),
          i = t.formatNumber(n.crystals, { maximumFractionDigits: 0 }),
          a = t.formatNumber(n.dissolved, { maximumFractionDigits: 0 }),
          o = n.crystals === 0;
        return (0, E.jsx)(l, {
          reserveLines: 2,
          children: (0, E.jsx)(s, {
            content: o
              ? t.formatMessage({
                  id: `learningBlock.recrystallization.caption.hot`,
                  defaultMessage: `All desired compound is dissolved; filter out insoluble impurity while hot`,
                })
              : t.formatMessage(
                  {
                    id: `learningBlock.recrystallization.caption.cooled`,
                    defaultMessage: `{crystals}% crystallizes; {dissolved}% stays in solution. Cool slowly for purity`,
                  },
                  { crystals: i, dissolved: a },
                ),
          }),
        });
      }),
      (F = ({ count: e, compact: t = !1 }) =>
        (0, E.jsx)(`div`, {
          className: `absolute inset-x-2 bottom-1 flex flex-wrap items-end justify-center gap-x-1 gap-y-0.5`,
          children: Array.from({ length: e }, (e, n) =>
            (0, E.jsx)(
              `span`,
              {
                className: t
                  ? `bg-token-bg-primary h-1.5 w-1.5 rotate-45 rounded-[1px] border border-[var(--learning-block-accent)]`
                  : `bg-token-bg-primary h-2 w-2 rotate-45 rounded-[1px] border border-[var(--learning-block-accent)]`,
              },
              n,
            ),
          ),
        })),
      (I = ({ compact: e = !1 }) =>
        (0, E.jsx)(`div`, {
          className: `absolute inset-x-2 top-2 flex justify-between`,
          children: Array.from({ length: e ? 4 : 5 }, (t, n) =>
            (0, E.jsx)(
              `span`,
              {
                className: e
                  ? `h-1 w-1 rounded-full bg-[var(--learning-block-color-third)]`
                  : `h-1.5 w-1.5 rounded-full bg-[var(--learning-block-color-third)]`,
                style: { backgroundColor: A },
              },
              n,
            ),
          ),
        })),
      (L = ({ crystalCount: e, hot: n }) =>
        (0, E.jsxs)(`div`, {
          className: `flex w-full flex-col items-center gap-0.5 text-xs sm:gap-1`,
          children: [
            (0, E.jsx)(`span`, {
              className: `text-token-text-primary font-semibold`,
              children: n
                ? (0, E.jsx)(t, {
                    id: `learningBlock.recrystallization.vessel.hot`,
                    defaultMessage: `Hot saturated solution`,
                  })
                : (0, E.jsx)(t, {
                    id: `learningBlock.recrystallization.vessel.cooled`,
                    defaultMessage: `Mother liquor + crystals`,
                  }),
            }),
            (0, E.jsxs)(`div`, {
              className: `flex items-end justify-center gap-4`,
              children: [
                (0, E.jsxs)(`div`, {
                  "aria-hidden": `true`,
                  className: `border-token-border-default relative h-7 w-9 shrink-0 border-b`,
                  children: [
                    (0, E.jsx)(`div`, {
                      className: `absolute inset-x-1 top-0 flex justify-between`,
                      children: Array.from({ length: 3 }, (e, t) =>
                        (0, E.jsx)(
                          `span`,
                          {
                            className: `bg-token-text-tertiary h-1.5 w-1.5 rotate-45 rounded-[1px]`,
                          },
                          t,
                        ),
                      ),
                    }),
                    (0, E.jsx)(`div`, {
                      className: `border-token-border-heavy absolute right-1/2 bottom-0 h-3 w-3 translate-x-1/2 rotate-45 border-r border-b`,
                    }),
                  ],
                }),
                (0, E.jsxs)(`div`, {
                  "aria-hidden": `true`,
                  className: `border-token-border-heavy relative h-10 w-[108px] shrink-0 overflow-hidden rounded-b-[22px] border-x border-b bg-[var(--learning-block-accent-surface)] sm:h-14 sm:w-[144px]`,
                  children: [(0, E.jsx)(I, {}), (0, E.jsx)(F, { count: e })],
                }),
              ],
            }),
            (0, E.jsxs)(`div`, {
              className: `text-token-text-secondary flex flex-wrap items-center justify-center gap-x-4 gap-y-0.5`,
              children: [
                (0, E.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1.5 whitespace-nowrap`,
                  children: [
                    (0, E.jsx)(`span`, {
                      className: `bg-token-text-tertiary h-1.5 w-1.5 rotate-45 rounded-[1px]`,
                    }),
                    (0, E.jsx)(t, {
                      id: `learningBlock.recrystallization.vessel.insoluble`,
                      defaultMessage: `Filtered insoluble`,
                    }),
                  ],
                }),
                (0, E.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1.5 whitespace-nowrap`,
                  children: [
                    (0, E.jsx)(`span`, {
                      className: `h-1.5 w-1.5 rounded-full`,
                      style: { backgroundColor: A },
                    }),
                    (0, E.jsx)(t, {
                      id: `learningBlock.recrystallization.vessel.soluble`,
                      defaultMessage: `Soluble impurity`,
                    }),
                  ],
                }),
                n
                  ? null
                  : (0, E.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1.5 whitespace-nowrap`,
                      children: [
                        (0, E.jsx)(`span`, {
                          className: `bg-token-bg-primary h-2 w-2 rotate-45 rounded-[1px] border border-[var(--learning-block-accent)]`,
                        }),
                        (0, E.jsx)(t, {
                          id: `learningBlock.recrystallization.vessel.crystals`,
                          defaultMessage: `Crystals`,
                        }),
                      ],
                    }),
              ],
            }),
          ],
        })),
      (R = ({ crystalCount: e, ariaLabel: t }) =>
        (0, E.jsx)(`div`, {
          "aria-label": t,
          className: `flex h-full w-full items-center justify-center`,
          role: `img`,
          children: (0, E.jsxs)(`div`, {
            className: `border-token-border-heavy relative h-[72%] min-h-9 w-[78%] min-w-12 overflow-hidden rounded-b-[18px] border-x border-b bg-[var(--learning-block-accent-surface)]`,
            children: [
              (0, E.jsx)(I, { compact: !0 }),
              (0, E.jsx)(F, { compact: !0, count: Math.min(e, 9) }),
            ],
          }),
        })),
      (z = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = C(e),
          a = i.crystals === 0,
          o = i.solventProfile === 0 ? D : O,
          s = n.formatMessage(
            {
              id: `learningBlock.recrystallization.visualization`,
              defaultMessage: `Solubility versus temperature plot at {temperatureCount, plural, one {{temperature} degree Celsius} other {{temperature} degrees Celsius}}. Of the desired compound dissolved when hot, {crystalsCount, plural, one {{crystals} percent} other {{crystals} percent}} can be recovered as crystals and {dissolvedCount, plural, one {{dissolved} percent} other {{dissolved} percent}} remains in the mother liquor with soluble impurities. Insoluble impurity was filtered out while hot.`,
            },
            {
              crystalsCount: Math.round(i.crystals),
              dissolvedCount: Math.round(i.dissolved),
              temperature: n.formatNumber(i.coolingTemperature, {
                maximumFractionDigits: 1,
              }),
              temperatureCount: d(i.coolingTemperature, {
                maximumFractionDigits: 1,
              }),
              crystals: n.formatNumber(i.crystals, {
                maximumFractionDigits: 0,
              }),
              dissolved: n.formatNumber(i.dissolved, {
                maximumFractionDigits: 0,
              }),
            },
          );
        if (t === `thumbnail`)
          return (0, E.jsx)(R, { ariaLabel: s, crystalCount: i.crystalCount });
        let c = {
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 80, yMin: 0, yMax: 110 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `low-cold-solubility`,
              kind: `polyline`,
              points: M[0],
              stroke: D,
              strokeWidth: i.solventProfile === 0 ? 2.7 : 2,
              opacity: i.solventProfile === 0 ? 1 : 0.8,
            },
            {
              id: `high-cold-solubility`,
              kind: `polyline`,
              points: M[1],
              stroke: O,
              strokeWidth: i.solventProfile === 1 ? 2.7 : 2,
              strokeDasharray: `5 3`,
              opacity: i.solventProfile === 1 ? 1 : 0.86,
            },
          ],
          segments: [
            {
              from: { x: i.coolingTemperature, y: 0 },
              to: { x: i.coolingTemperature, y: i.dissolved },
              kind: `guide`,
              stroke: j,
              strokeWidth: 1.2,
              strokeDasharray: `4 4`,
            },
            {
              from: { x: 0, y: i.dissolved },
              to: { x: i.coolingTemperature, y: i.dissolved },
              kind: `guide`,
              stroke: j,
              strokeWidth: 1.2,
              strokeDasharray: `4 4`,
            },
            {
              from: { x: i.coolingTemperature, y: i.dissolved },
              to: { x: i.coolingTemperature, y: 100 },
              stroke: k,
              strokeWidth: 3,
            },
            {
              from: { x: i.coolingTemperature, y: 100 },
              to: { x: 80, y: 100 },
              kind: `guide`,
              stroke: j,
              strokeWidth: 1.2,
              strokeDasharray: `3 4`,
            },
          ],
          points: [
            {
              x: i.coolingTemperature,
              y: i.dissolved,
              appearance: {
                fill: o,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.4,
                radius: 4.5,
              },
            },
            {
              x: 80,
              y: 100,
              label: n.formatMessage({
                id: `learningBlock.recrystallization.plot.hotPoint`,
                defaultMessage: `Hot`,
              }),
              appearance: {
                fill: k,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.4,
                radius: 4.5,
              },
            },
          ],
          legend: [
            {
              label: n.formatMessage({
                id: `learningBlock.recrystallization.plot.low`,
                defaultMessage: `Low cold`,
              }),
              stroke: D,
              active: i.solventProfile === 0,
            },
            {
              label: n.formatMessage({
                id: `learningBlock.recrystallization.plot.high`,
                defaultMessage: `High cold`,
              }),
              stroke: O,
              strokeDasharray: `5 3`,
              active: i.solventProfile === 1,
            },
          ],
          showCoordinateTooltip: !1,
          xAxisLabel: n.formatMessage({
            id: `learningBlock.recrystallization.plot.temperature`,
            defaultMessage: `Temperature (°C)`,
          }),
          yAxisLabel: n.formatMessage({
            id: `learningBlock.recrystallization.plot.dissolved`,
            defaultMessage: `Solubility (% of hot)`,
          }),
        };
        return (0, E.jsxs)(`div`, {
          "aria-label": s,
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary flex w-full flex-col`,
          role: `img`,
          children: [
            (0, E.jsx)(y, { ...c }),
            (0, E.jsx)(L, { crystalCount: i.crystalCount, hot: a }),
          ],
        });
      }));
  }))();
}
B();
export {
  P as RecrystallizationCaption,
  N as RecrystallizationControls,
  z as RecrystallizationVisualization,
};
//# sourceMappingURL=visualization-6217cb574be7.js.map
