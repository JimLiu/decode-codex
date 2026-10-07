import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `CONSUMER_BUDGET_LINE_COMPARATIVE_STATICS`),
      (n = `consumer-budget-line-comparative-statics-v1`),
      (r = `M = P_x X + P_y Y`),
      (i = {
        changeScenario: {
          kind: `enum`,
          defaultValue: `income_increase`,
          allowedValues: [
            `income_increase`,
            `income_decrease`,
            `price_x_increase`,
            `price_x_decrease`,
          ],
        },
        changeMagnitudePercent: {
          kind: `number`,
          defaultValue: 30,
          min: 5,
          max: 55,
        },
      }),
      (a = {
        type: t,
        version: 4,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (o(),
      (s = a.parameters.changeScenario.allowedValues),
      (c = { xMin: 0, xMax: 25, yMin: 0, yMax: 11 }),
      (l = {
        changeScenario: a.parameters.changeScenario.defaultValue,
        changeMagnitudePercent:
          a.parameters.changeMagnitudePercent.defaultValue,
      }),
      (u = (e, t, n) => Math.min(n, Math.max(t, e))),
      (d = (e) => {
        let t = a.parameters.changeMagnitudePercent;
        return u(Number.isFinite(e) ? e : t.defaultValue, t.min, t.max);
      }),
      (f = (e) => ({
        changeScenario: s.includes(e.changeScenario)
          ? e.changeScenario
          : a.parameters.changeScenario.defaultValue,
        changeMagnitudePercent: d(e.changeMagnitudePercent),
      })),
      (p = (e) => ({
        experiment: e.startsWith(`income`) ? `income` : `price_x`,
        direction: e.endsWith(`increase`) ? `increase` : `decrease`,
      })),
      (m = ({
        changeScenario: e,
        experiment: t,
        direction: n,
        income: r,
        priceX: i,
      }) => ({
        changeScenario: e,
        experiment: t,
        direction: n,
        income: r,
        priceX: i,
        priceY: 10,
        xIntercept: r / i,
        yIntercept: r / 10,
        slope: -i / 10,
        opportunityCostOfX: i / 10,
      })),
      (h = (e) => {
        let t = f(e),
          { experiment: n, direction: r } = p(t.changeScenario),
          i =
            1 + ((r === `increase` ? 1 : -1) * t.changeMagnitudePercent) / 100;
        return m({
          changeScenario: t.changeScenario,
          experiment: n,
          direction: r,
          income: n === `income` ? 60 * i : 60,
          priceX: n === `price_x` ? 6 * i : 6,
        });
      }),
      (g = m({
        changeScenario: `income_increase`,
        experiment: `income`,
        direction: `increase`,
        income: 60,
        priceX: 6,
      })),
      (_ = (e) => [
        { x: 0, y: 0 },
        { x: e.xIntercept, y: 0 },
        { x: 0, y: e.yIntercept },
      ]));
  }))();
}
export {
  h as a,
  f as c,
  l as i,
  o as l,
  c as n,
  _ as o,
  s as r,
  v as s,
  g as t,
  a as u,
};
//# sourceMappingURL=model-bbcfc45a37c2.js.map
