import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      { content: `FV = PV(1+r)^n` },
      { content: `PV = PMT\\frac{1 - (1 + r)^{-n}}{r}` },
      {
        name: `Minimum supported values`,
        content: `FV = PV(1+r)^n`,
        initialValues: { amount: 0.01, ratePercent: 0, periods: 0 },
      },
      {
        name: `Maximum supported values`,
        content: `FV = PV(1+r)^n`,
        initialValues: { amount: 1e9, ratePercent: 100, periods: 1e3 },
      },
      { name: `mode: annuity_fv`, content: `FV = PMT\\frac{(1+r)^n - 1}{r}` },
      {
        name: `mode: annuity_pv`,
        content: `PV = PMT\\frac{1 - (1 + r)^{-n}}{r}`,
      },
      { name: `mode: continuous`, content: `FV = PV e^{rt}` },
      {
        name: `Continuous compounding with exponential notation`,
        content: `A = P\\exp(rt)`,
      },
      {
        name: `Reversed continuous-compounding equation`,
        content: `P e^{rt} = A`,
      },
      {
        name: `Reversed discrete-compounding equation`,
        content: `P(1+r)^t = A`,
      },
      { name: `Financial subscript aliases`, content: `C_t = C_0(1+i)^t` },
      {
        name: `Reordered discrete-compounding factors`,
        content: `(1+r)^n PV = FV`,
      },
      {
        name: `Reversed annuity future-value equation`,
        content: `PMT((1+r)^n-1)/r = FV`,
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-13115b987c07.js.map
