import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { i as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as _,
  i as v,
  t as y,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import { d as b, i as x, t as S, u as C } from "./notation-db130bf677b5.js";
var w, T, E;
function D() {
  return (D = e(() => {
    ((w = { defaultValue: 0.7, min: 0, max: 1.5, step: 0.1 }),
      (T = (e) => (e === `contractionary` ? `contractionary` : `expansionary`)),
      (E = (e, t = w.defaultValue) => {
        let n = T(e),
          r = n === `expansionary` ? 1 : -1,
          i =
            typeof t == `number` && Number.isFinite(t)
              ? Math.min(w.max, Math.max(w.min, t))
              : w.defaultValue,
          a = i === 0 ? 0 : r * 2 * i,
          o = 5 + a / 2;
        return {
          policyType: n,
          direction: r,
          moneySupplyX: 5 + r * 1.6 * i,
          interestRate: 5 - r * 1.6 * i,
          investmentX: 5 + r * 1.6 * i,
          aggregateDemandShift: a,
          outputX: o,
          priceLevel: o,
        };
      }));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (o(),
      n(),
      s(),
      h(),
      p(),
      b(),
      d(),
      _(),
      D(),
      (O = i()),
      (k = t({
        moneyMarket: {
          id: `learningBlock.monetaryPolicy.moneyMarket`,
          defaultMessage: `Money market`,
        },
        adAs: {
          id: `learningBlock.monetaryPolicy.adAs`,
          defaultMessage: `{demand}–{supply}`,
        },
        interestRate: {
          id: `learningBlock.monetaryPolicy.interestRate`,
          defaultMessage: `Interest rate`,
        },
        moneyAxis: {
          id: `learningBlock.monetaryPolicy.moneyAxis`,
          defaultMessage: `Money`,
        },
        priceLevel: {
          id: `learningBlock.monetaryPolicy.priceLevel`,
          defaultMessage: `Price level`,
        },
        moneyStep: {
          id: `learningBlock.monetaryPolicy.chain.money`,
          defaultMessage: `Money`,
        },
        rateStep: {
          id: `learningBlock.monetaryPolicy.chain.rate`,
          defaultMessage: `Rate`,
        },
        investmentStep: {
          id: `learningBlock.monetaryPolicy.chain.investment`,
          defaultMessage: `Investment`,
        },
        expansionary: {
          id: `learningBlock.monetaryPolicy.expansionary`,
          defaultMessage: `Expansionary`,
        },
        contractionary: {
          id: `learningBlock.monetaryPolicy.contractionary`,
          defaultMessage: `Contractionary`,
        },
        policyType: {
          id: `learningBlock.monetaryPolicy.policyType`,
          defaultMessage: `Policy type`,
        },
        expansionaryCaption: {
          id: `learningBlock.monetaryPolicy.expansionaryCaption`,
          defaultMessage: `More money lowers the interest rate to {rate}, raises investment, and shifts {notation} right`,
        },
        contractionaryCaption: {
          id: `learningBlock.monetaryPolicy.contractionaryCaption`,
          defaultMessage: `Less money raises the interest rate to {rate}, lowers investment, and shifts {notation} left`,
        },
        noPolicyCaption: {
          id: `learningBlock.monetaryPolicy.noPolicyCaption`,
          defaultMessage: `No policy change: the interest rate stays at {rate}, and investment and {notation} remain unchanged`,
        },
        chainAria: {
          id: `learningBlock.monetaryPolicy.chainAria`,
          defaultMessage: `Monetary-policy transmission chain: {policy} policy changes money supply, interest rate, investment, aggregate demand, real GDP, and the price level.`,
        },
        noPolicyChainAria: {
          id: `learningBlock.monetaryPolicy.noPolicyChainAria`,
          defaultMessage: `Monetary-policy transmission chain with no policy change: money supply, interest rate, investment, aggregate demand, real GDP, and the price level remain unchanged.`,
        },
        screenReaderControl: {
          id: `learningBlock.monetaryPolicy.screenReaderControl`,
          defaultMessage: `Choose a policy stance to reverse the direction of every link in the transmission chain.`,
        },
      })),
      (A = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10 },
        equalScale: !1,
        paddingUnits: 0,
      }),
      (j = `var(--text-tertiary)`),
      (M = `var(--learning-block-color-primary)`),
      (N = `var(--learning-block-color-companion)`),
      (P = `var(--icon-accent)`),
      (F = (e, t, n) => ({
        x: e,
        y: t,
        variant: n ? void 0 : `reference`,
        appearance: { fill: n ? P : j },
      })),
      (I = ({ label: e, direction: t }) =>
        (0, O.jsxs)(`span`, {
          className: `whitespace-nowrap`,
          children: [
            e,
            ` `,
            (0, O.jsx)(`span`, {
              style: { color: P },
              children: t > 0 ? `↑` : t < 0 ? `↓` : `—`,
            }),
          ],
        })),
      (L = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = E(e.policy_type, e.policy_strength),
          a = t === `thumbnail`,
          o = i.direction > 0,
          s = i.aggregateDemandShift === 0 ? 0 : i.direction,
          c = s === 0 ? 0 : s === 1 ? -1 : 1,
          l = n.formatMessage(o ? k.expansionary : k.contractionary),
          u =
            s === 0
              ? n.formatMessage(k.noPolicyChainAria)
              : n.formatMessage(k.chainAria, { policy: l }),
          d = i.interestRate,
          f = [
            {
              kind: `line-segment`,
              from: { x: 1.2, y: 8.8 },
              to: { x: 8.8, y: 1.2 },
              label: x(n, `moneyDemand`),
              stroke: M,
            },
            {
              kind: `line-segment`,
              variant: `reference`,
              from: { x: 5, y: 1 },
              to: { x: 5, y: 9 },
              stroke: N,
            },
            {
              kind: `line-segment`,
              from: { x: i.moneySupplyX, y: 1 },
              to: { x: i.moneySupplyX, y: 9 },
              label: x(n, `moneySupply`),
              stroke: N,
            },
            {
              kind: `line-segment`,
              variant: `reference-guide`,
              from: { x: 0, y: 5 },
              to: { x: 5, y: 5 },
            },
            {
              kind: `line-segment`,
              variant: `guide`,
              from: { x: 0, y: d },
              to: { x: i.moneySupplyX, y: d },
              stroke: P,
            },
          ],
          p = 8.8 + i.aggregateDemandShift,
          m = 1.2 + i.aggregateDemandShift,
          h = [
            {
              kind: `line-segment`,
              variant: `reference`,
              from: { x: 1.2, y: 8.8 },
              to: { x: 8.8, y: 1.2 },
              stroke: M,
            },
            {
              kind: `line-segment`,
              from: { x: 1.2, y: p },
              to: { x: 8.8, y: m },
              label: x(n, `aggregateDemand`),
              stroke: M,
            },
            {
              kind: `line-segment`,
              from: { x: 1.2, y: 1.2 },
              to: { x: 8.8, y: 8.8 },
              label: x(n, `shortRunAggregateSupply`),
              stroke: N,
            },
            {
              kind: `line-segment`,
              variant: `secondary`,
              from: { x: 5, y: 1 },
              to: { x: 5, y: 9 },
              label: x(n, `longRunAggregateSupply`),
              stroke: j,
            },
            {
              kind: `line-segment`,
              variant: `guide`,
              from: { x: 0, y: i.priceLevel },
              to: { x: i.outputX, y: i.priceLevel },
              stroke: P,
            },
            {
              kind: `line-segment`,
              variant: `guide`,
              from: { x: i.outputX, y: 0 },
              to: { x: i.outputX, y: i.priceLevel },
              stroke: P,
            },
          ];
        return a
          ? (0, O.jsx)(y, {
              presentationMode: t,
              viewport: A,
              series: f.filter((e) => e.label),
              points: [F(i.moneySupplyX, d, !0)],
              ariaLabel: u,
            })
          : (0, O.jsx)(v, {
              ariaLabel: u,
              legend: [
                {
                  label: n.formatMessage(
                    {
                      id: `learningBlock.monetaryPolicy.legend.demand`,
                      defaultMessage: `Demand ({moneyDemand} / {aggregateDemand})`,
                    },
                    {
                      moneyDemand: S.moneyDemand,
                      aggregateDemand: S.aggregateDemand,
                    },
                  ),
                  stroke: M,
                },
                {
                  label: n.formatMessage(
                    {
                      id: `learningBlock.monetaryPolicy.legend.supply`,
                      defaultMessage: `Supply ({moneySupply} / {shortRunSupply})`,
                    },
                    {
                      moneySupply: S.moneySupply,
                      shortRunSupply: S.shortRunAggregateSupply,
                    },
                  ),
                  stroke: N,
                },
                { label: x(n, `longRunAggregateSupply`), stroke: j },
              ],
              panels: [
                {
                  title: n.formatMessage(k.moneyMarket),
                  visualization: (0, O.jsx)(y, {
                    presentationMode: t,
                    ariaLabel: n.formatMessage(k.moneyMarket),
                    viewport: A,
                    series: f,
                    points: [F(5, 5, !1), F(i.moneySupplyX, d, !0)],
                    xAxisLabel: n.formatMessage(k.moneyAxis),
                    yAxisLabel: n.formatMessage(k.interestRate),
                    showCoordinateTooltip: !1,
                  }),
                },
                {
                  title: n.formatMessage(k.adAs, {
                    demand: S.aggregateDemand,
                    supply: S.aggregateSupply,
                  }),
                  visualization: (0, O.jsx)(y, {
                    presentationMode: t,
                    ariaLabel: n.formatMessage(k.adAs, {
                      demand: S.aggregateDemand,
                      supply: S.aggregateSupply,
                    }),
                    viewport: A,
                    series: h,
                    points: [F(5, 5, !1), F(i.outputX, i.priceLevel, !0)],
                    xAxisLabel: C(n),
                    yAxisLabel: n.formatMessage(k.priceLevel),
                    showCoordinateTooltip: !1,
                  }),
                },
              ],
              footer: (0, O.jsxs)(`div`, {
                className: `text-token-text-secondary flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-semibold`,
                "aria-hidden": `true`,
                children: [
                  (0, O.jsx)(I, {
                    label: n.formatMessage(k.moneyStep),
                    direction: s,
                  }),
                  (0, O.jsx)(`span`, { children: `→` }),
                  (0, O.jsx)(I, {
                    label: n.formatMessage(k.rateStep),
                    direction: c,
                  }),
                  (0, O.jsx)(`span`, { children: `→` }),
                  (0, O.jsx)(I, {
                    label: n.formatMessage(k.investmentStep),
                    direction: s,
                  }),
                  (0, O.jsx)(`span`, { children: `→` }),
                  (0, O.jsx)(I, { label: S.aggregateDemand, direction: s }),
                ],
              }),
              presentationMode: t,
            });
      }),
      (R = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = E(e.policy_type, e.policy_strength);
        return (0, O.jsx)(u, {
          children: (0, O.jsx)(c, {
            content: t.formatMessage(
              n.aggregateDemandShift === 0
                ? k.noPolicyCaption
                : n.direction > 0
                  ? k.expansionaryCaption
                  : k.contractionaryCaption,
              {
                rate: t.formatNumber(n.interestRate, {
                  maximumFractionDigits: 1,
                }),
                notation: S.aggregateDemand,
              },
            ),
          }),
        });
      }),
      (z = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = E(e.policy_type, e.policy_strength).policyType,
          o = f(n),
          s = m([
            {
              value: 0,
              label: n.formatMessage(k.expansionary),
              ariaLabel: n.formatMessage(k.expansionary),
            },
            {
              value: 1,
              label: n.formatMessage(k.contractionary),
              ariaLabel: n.formatMessage(k.contractionary),
            },
          ]);
        return (0, O.jsx)(l, {
          screenReaderContent: n.formatMessage(k.screenReaderControl),
          children: (0, O.jsx)(g, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: i === `expansionary` ? 0 : 1,
                options: s,
                showValueInput: !1,
                variable: n.formatMessage(k.policyType),
                ariaLabel: n.formatMessage(k.policyType),
                ariaValueText: n.formatMessage(
                  i === `expansionary` ? k.expansionary : k.contractionary,
                ),
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...t,
                      policy_type: e === 1 ? `contractionary` : `expansionary`,
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: n.formatMessage({
                  id: `learningBlock.monetaryPolicy.policyStrength`,
                  defaultMessage: `Policy strength`,
                }),
                min: w.min,
                max: w.max,
                step: w.step,
                value: e.policy_strength ?? w.defaultValue,
                ...o,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, policy_strength: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
B();
export { R as Caption, z as Controls, L as Visualization };
//# sourceMappingURL=visualization-21649afbfa93.js.map
