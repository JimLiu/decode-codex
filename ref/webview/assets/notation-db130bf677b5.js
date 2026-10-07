import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Din as t, Oin as n } from "./app-shared-122c56612a72.js";
var r, i, a, o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      (r = {
        aggregateDemand: `AD`,
        aggregateSupply: `AS`,
        averageFixedCost: `AFC`,
        averageRevenue: `AR`,
        averageTotalCost: `ATC`,
        averageVariableCost: `AVC`,
        demand: `D`,
        deadweightLoss: `DWL`,
        efficientBenchmarkQuantity: `Qe`,
        efficientQuantity: `Q*`,
        equilibriumPrice: `P*`,
        foreignExchange: `FX`,
        grossDomesticProduct: `GDP`,
        longRunAggregateSupply: `LRAS`,
        longRunAverageTotalCost: `LRATC`,
        longRunPhillipsCurve: `LRPC`,
        marginalBenefit: `MB`,
        marginalCost: `MC`,
        marginalExternalBenefit: `MEB`,
        marginalFactorCost: `MFC`,
        marginalPrivateBenefit: `MPB`,
        marginalPrivateCost: `MPC`,
        marginalPropensityToConsume: `MPC`,
        marginalRevenue: `MR`,
        marginalRevenueProduct: `MRP`,
        marginalSocialBenefit: `MSB`,
        marginalSocialCost: `MSC`,
        marketQuantity: `Qm`,
        monopolyPrice: `Pm`,
        moneyDemand: `MD`,
        moneySupply: `MS`,
        optimalQuantity: `Q*`,
        price: `P`,
        priceLevel: `PL`,
        productionPossibilitiesCurve: `PPC`,
        quantity: `Q`,
        quantityDemanded: `Qd`,
        quantitySupplied: `Qs`,
        shortRunAggregateSupply: `SRAS`,
        shortRunPhillipsCurve: `SRPC`,
        totalRevenue: `TR`,
        wage: `W`,
      }),
      (i = t({
        aggregateDemand: {
          id: `learningBlock.economics.notation.legend.aggregateDemand`,
          defaultMessage: `Demand ({notation})`,
        },
        shortRunAggregateSupply: {
          id: `learningBlock.economics.notation.legend.shortRunAggregateSupply`,
          defaultMessage: `Short-run supply ({notation})`,
        },
        longRunAggregateSupply: {
          id: `learningBlock.economics.notation.legend.longRunAggregateSupply`,
          defaultMessage: `Long-run supply ({notation})`,
        },
        shortRunPhillipsCurve: {
          id: `learningBlock.economics.notation.legend.shortRunPhillipsCurve`,
          defaultMessage: `Short-run curve ({notation})`,
        },
        longRunPhillipsCurve: {
          id: `learningBlock.economics.notation.legend.longRunPhillipsCurve`,
          defaultMessage: `Long-run curve ({notation})`,
        },
        moneyDemand: {
          id: `learningBlock.economics.notation.legend.moneyDemand`,
          defaultMessage: `Money demand ({notation})`,
        },
        moneySupply: {
          id: `learningBlock.economics.notation.legend.moneySupply`,
          defaultMessage: `Money supply ({notation})`,
        },
        marginalBenefit: {
          id: `learningBlock.economics.notation.legend.marginalBenefit`,
          defaultMessage: `Benefit ({notation})`,
        },
        marginalCost: {
          id: `learningBlock.economics.notation.legend.marginalCost`,
          defaultMessage: `Cost ({notation})`,
        },
        marginalPrivateBenefit: {
          id: `learningBlock.economics.notation.legend.marginalPrivateBenefit`,
          defaultMessage: `Private benefit ({notation})`,
        },
        marginalSocialBenefit: {
          id: `learningBlock.economics.notation.legend.marginalSocialBenefit`,
          defaultMessage: `Social benefit ({notation})`,
        },
        marginalPrivateCost: {
          id: `learningBlock.economics.notation.legend.marginalPrivateCost`,
          defaultMessage: `Private cost ({notation})`,
        },
        marginalSocialCost: {
          id: `learningBlock.economics.notation.legend.marginalSocialCost`,
          defaultMessage: `Social cost ({notation})`,
        },
        marginalRevenue: {
          id: `learningBlock.economics.notation.legend.marginalRevenue`,
          defaultMessage: `Marginal revenue ({notation})`,
        },
        averageRevenue: {
          id: `learningBlock.economics.notation.legend.averageRevenue`,
          defaultMessage: `Average revenue ({notation})`,
        },
        averageTotalCost: {
          id: `learningBlock.economics.notation.legend.averageTotalCost`,
          defaultMessage: `Average total ({notation})`,
        },
        averageVariableCost: {
          id: `learningBlock.economics.notation.legend.averageVariableCost`,
          defaultMessage: `Average variable ({notation})`,
        },
        averageFixedCost: {
          id: `learningBlock.economics.notation.legend.averageFixedCost`,
          defaultMessage: `Average fixed ({notation})`,
        },
        longRunAverageTotalCost: {
          id: `learningBlock.economics.notation.legend.longRunAverageTotalCost`,
          defaultMessage: `Long-run average ({notation})`,
        },
        marginalRevenueProduct: {
          id: `learningBlock.economics.notation.legend.marginalRevenueProduct`,
          defaultMessage: `Revenue product ({notation})`,
        },
        marginalFactorCost: {
          id: `learningBlock.economics.notation.legend.marginalFactorCost`,
          defaultMessage: `Factor cost ({notation})`,
        },
      })),
      (a = (e, t) => e.formatMessage(i[t], { notation: r[t] })),
      (o = (e) =>
        e.formatMessage(
          {
            id: `learningBlock.economics.notation.axis.realGrossDomesticProduct`,
            defaultMessage: `Real {notation}`,
          },
          { notation: r.grossDomesticProduct },
        )),
      (s = (e) =>
        e.formatMessage(
          {
            id: `learningBlock.economics.notation.axis.price`,
            defaultMessage: `Price ({notation})`,
          },
          { notation: r.price },
        )),
      (c = (e) =>
        e.formatMessage(
          {
            id: `learningBlock.economics.notation.axis.quantity`,
            defaultMessage: `Quantity ({notation})`,
          },
          { notation: r.quantity },
        )),
      (l = (e) =>
        e.formatMessage(
          {
            id: `learningBlock.economics.notation.axis.priceAndCost`,
            defaultMessage: `Price ({notation}), cost`,
          },
          { notation: r.price },
        )),
      (u = (e) =>
        e.formatMessage(
          {
            id: `learningBlock.economics.notation.legend.priceAndRevenue`,
            defaultMessage: `Price / revenue ({price} = {marginalRevenue} = {averageRevenue})`,
          },
          {
            price: r.price,
            marginalRevenue: r.marginalRevenue,
            averageRevenue: r.averageRevenue,
          },
        )),
      (d = (e) =>
        e.formatMessage(
          {
            id: `learningBlock.economics.notation.legend.priceAndMarginalRevenue`,
            defaultMessage: `Price / revenue ({price} = {marginalRevenue})`,
          },
          { price: r.price, marginalRevenue: r.marginalRevenue },
        )),
      (f = (e) =>
        e.formatMessage(
          {
            id: `learningBlock.economics.notation.legend.firmDemandAndRevenue`,
            defaultMessage: `Firm demand ({demand} = {averageRevenue} = {marginalRevenue})`,
          },
          {
            demand: r.demand,
            averageRevenue: r.averageRevenue,
            marginalRevenue: r.marginalRevenue,
          },
        )),
      (p = (e) =>
        e.formatMessage(
          {
            id: `learningBlock.economics.notation.legend.demandAndMarginalRevenue`,
            defaultMessage: `Demand / revenue ({demand} = {marginalRevenue})`,
          },
          { demand: r.demand, marginalRevenue: r.marginalRevenue },
        )));
  }))();
}
export {
  s as a,
  u as c,
  m as d,
  a as i,
  c as l,
  p as n,
  l as o,
  f as r,
  d as s,
  r as t,
  o as u,
};
//# sourceMappingURL=notation-db130bf677b5.js.map
