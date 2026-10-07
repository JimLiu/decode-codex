import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { a as f, t as p } from "./math-block-coordinate-plane-fb2e16b62849.js";
var m, h, g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    ((m = (e, t, n) => Math.min(n, Math.max(t, e))),
      (h = 1.5),
      (g = 0.78),
      (_ = 9),
      (v = 6.4),
      (y = (e) => ({
        deficitSize: m(
          Number.isFinite(e.deficitSize) ? e.deficitSize : 30,
          0,
          100,
        ),
      })),
      (b = (e) => {
        let t = (_ + g * e - h) / (2 * g);
        return { x: t, y: h + g * t };
      }),
      (x = (e) => {
        let { deficitSize: t } = y(e),
          n = t / 100,
          r = v * n;
        return {
          deficitSize: t,
          demandShift: r,
          initialEquilibrium: b(0),
          newEquilibrium: b(r),
          investmentPercent: 100 - n * 35,
          adBoostPercent: 100 - n * 22,
        };
      }),
      (S = (e) => ({
        supply: {
          from: { x: 1, y: 2.2800000000000002 },
          to: { x: 9, y: 8.52 },
        },
        initialDemand: { from: { x: 1, y: 8.22 }, to: { x: 9, y: _ - g * 9 } },
        shiftedDemand: {
          from: { x: 1, y: 8.22 + g * e.demandShift },
          to: { x: 9, y: _ - g * 9 + g * e.demandShift },
        },
      })));
  }))();
}
var w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (n(),
      a(),
      u(),
      f(),
      C(),
      (w = i()),
      (T = t({
        xAxis: {
          id: `learningBlock.crowdingOut.xAxis`,
          defaultMessage: `Loanable funds (relative units)`,
        },
        yAxis: {
          id: `learningBlock.crowdingOut.yAxis`,
          defaultMessage: `Real interest rate (%)`,
        },
        graphAria: {
          id: `learningBlock.crowdingOut.graphAria`,
          defaultMessage: `Loanable-funds graph. The horizontal axis shows loanable funds in relative units, and the vertical axis shows the real interest rate in percent. A deficit pressure of {deficitCount, plural, one {{deficit} percent} other {{deficit} percent}} of the shown range shifts demand right, raising the real interest rate from {initialRateCount, plural, one {{initialRate} percent} other {{initialRate} percent}} to {newRateCount, plural, one {{newRate} percent} other {{newRate} percent}} and leaving private investment at {investmentCount, plural, one {{investment} percent} other {{investment} percent}} of baseline.`,
        },
        graphAriaZero: {
          id: `learningBlock.crowdingOut.graphAriaZero`,
          defaultMessage: `Loanable-funds graph. The horizontal axis shows loanable funds in relative units, and the vertical axis shows the real interest rate in percent. With no deficit pressure, demand stays at baseline, the real interest rate remains {rateCount, plural, one {{rate} percent} other {{rate} percent}}, and private investment remains at {investmentCount, plural, one {{investment} percent} other {{investment} percent}} of baseline.`,
        },
        deficitLabel: {
          id: `learningBlock.crowdingOut.deficitLabel`,
          defaultMessage: `Deficit pressure`,
        },
        deficitAria: {
          id: `learningBlock.crowdingOut.deficitAria`,
          defaultMessage: `Government deficit pressure`,
        },
        deficitValueAria: {
          id: `learningBlock.crowdingOut.deficitValueAria`,
          defaultMessage: `{valueCount, plural, one {{value} percent} other {{value} percent}} of the shown range`,
        },
        caption: {
          id: `learningBlock.crowdingOut.caption`,
          defaultMessage: `At {deficit}% deficit pressure, government borrowing raises the real rate and leaves private investment at {investment}% of baseline`,
        },
        zeroCaption: {
          id: `learningBlock.crowdingOut.zeroCaption`,
          defaultMessage: `With no deficit pressure, demand stays at its baseline and private investment is not crowded out`,
        },
        investmentLabel: {
          id: `learningBlock.crowdingOut.investmentLabel`,
          defaultMessage: `Private investment`,
        },
        baselineLabel: {
          id: `learningBlock.crowdingOut.baselineLabel`,
          defaultMessage: `Baseline`,
        },
        currentLabel: {
          id: `learningBlock.crowdingOut.currentLabel`,
          defaultMessage: `Current`,
        },
        consequenceAria: {
          id: `learningBlock.crowdingOut.consequenceAria`,
          defaultMessage: `Higher rates leave private investment at {investment} percent of baseline and the aggregate demand boost at {adBoost} percent of baseline.`,
        },
        connectionLabel: {
          id: `learningBlock.crowdingOut.connectionLabel`,
          defaultMessage: `Higher rate`,
        },
        noConnectionLabel: {
          id: `learningBlock.crowdingOut.noConnectionLabel`,
          defaultMessage: `No rate change`,
        },
        baselineDemandLabel: {
          id: `learningBlock.crowdingOut.baselineDemandLabel`,
          defaultMessage: `Baseline demand`,
        },
        currentDemandLabel: {
          id: `learningBlock.crowdingOut.currentDemandLabel`,
          defaultMessage: `Current demand`,
        },
        demandLabel: {
          id: `learningBlock.crowdingOut.demandLabel`,
          defaultMessage: `Demand`,
        },
      })),
      (E = (e, t) => e.formatNumber(t, { maximumFractionDigits: 0 })),
      (D = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = x(e),
          a = S(i),
          o = E(n, i.deficitSize),
          s = E(n, i.investmentPercent),
          c = (e) => n.formatNumber(e, { maximumFractionDigits: 1 }),
          l = [
            {
              id: `supply`,
              kind: `line-segment`,
              from: a.supply.from,
              to: a.supply.to,
              label: n.formatMessage({
                id: `learningBlock.crowdingOut.legend.supply`,
                defaultMessage: `Supply`,
              }),
              stroke: `var(--learning-block-color-companion)`,
            },
            ...(i.deficitSize === 0
              ? []
              : [
                  {
                    id: `initial-demand`,
                    kind: `line-segment`,
                    from: a.initialDemand.from,
                    to: a.initialDemand.to,
                    variant: `reference`,
                    label: n.formatMessage(T.baselineDemandLabel),
                    stroke: `var(--learning-block-color-primary)`,
                  },
                ]),
            {
              id: `shifted-demand`,
              kind: `line-segment`,
              from: a.shiftedDemand.from,
              to: a.shiftedDemand.to,
              label: n.formatMessage(
                i.deficitSize === 0 ? T.demandLabel : T.currentDemandLabel,
              ),
              stroke: `var(--learning-block-color-primary)`,
            },
          ];
        return (0, w.jsx)(p, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 11.5, yMin: 0, yMax: 11 },
            equalScale: !1,
            paddingUnits: 0,
          },
          series: l,
          legend: !0,
          segments: [
            ...(i.deficitSize === 0
              ? []
              : [
                  {
                    from: { x: 0, y: i.initialEquilibrium.y },
                    to: i.initialEquilibrium,
                    kind: `guide`,
                    variant: `reference`,
                  },
                ]),
            {
              from: { x: 0, y: i.newEquilibrium.y },
              to: i.newEquilibrium,
              kind: `guide`,
              stroke: `var(--learning-block-accent)`,
            },
            ...(i.deficitSize === 0
              ? []
              : [
                  {
                    from: { x: i.initialEquilibrium.x, y: 0 },
                    to: i.initialEquilibrium,
                    kind: `guide`,
                    variant: `reference`,
                  },
                ]),
            {
              from: { x: i.newEquilibrium.x, y: 0 },
              to: i.newEquilibrium,
              kind: `guide`,
              stroke: `var(--learning-block-accent)`,
            },
          ],
          points: [
            {
              ...i.initialEquilibrium,
              variant: `reference`,
              appearance: { fill: `var(--text-tertiary)` },
            },
            ...(i.deficitSize === 0
              ? []
              : [
                  {
                    ...i.newEquilibrium,
                    appearance: { fill: `var(--learning-block-accent)` },
                  },
                ]),
          ],
          xAxisLabel: n.formatMessage(T.xAxis),
          yAxisLabel: n.formatMessage(T.yAxis),
          showCoordinateTooltip: !1,
          ariaLabel:
            i.deficitSize === 0
              ? n.formatMessage(T.graphAriaZero, {
                  rateCount: i.newEquilibrium.y,
                  rate: c(i.newEquilibrium.y),
                  investmentCount: Math.round(i.investmentPercent),
                  investment: s,
                })
              : n.formatMessage(T.graphAria, {
                  deficitCount: i.deficitSize,
                  deficit: o,
                  initialRateCount: i.initialEquilibrium.y,
                  initialRate: c(i.initialEquilibrium.y),
                  newRateCount: i.newEquilibrium.y,
                  newRate: c(i.newEquilibrium.y),
                  investmentCount: Math.round(i.investmentPercent),
                  investment: s,
                }),
        });
      }),
      (O = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = y(e);
        return (0, w.jsx)(s, {
          children: (0, w.jsx)(d, {
            inputs: [
              l(`deficitSize`, { min: 0, max: 100, step: 1 }, i, t, {
                variable: n.formatMessage(T.deficitLabel),
                variableFormat: `text`,
                unit: `%`,
                ariaLabel: n.formatMessage(T.deficitAria),
                ariaValueText: n.formatMessage(T.deficitValueAria, {
                  valueCount: Math.round(i.deficitSize),
                  value: E(n, i.deficitSize),
                }),
                formatValueForInput: (e) => E(n, e),
              }),
            ],
          }),
        });
      }),
      (k = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = x(e),
          i =
            n.deficitSize === 0
              ? t.formatMessage(T.zeroCaption)
              : t.formatMessage(T.caption, {
                  deficit: E(t, n.deficitSize),
                  investment: E(t, n.investmentPercent),
                });
        return (0, w.jsx)(c, { children: (0, w.jsx)(o, { content: i }) });
      }));
  }))();
}
A();
export { k as Caption, O as Controls, D as Visualization };
//# sourceMappingURL=visualization-f1c3674f8caf.js.map
