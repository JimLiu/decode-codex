import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((t = { min: 0, max: 8, step: 1, defaultValue: 0 }),
      (n = { stepIndex: t.defaultValue }),
      (r = [
        {
          key: `main-calls-checkout`,
          kind: `call`,
          currentFunction: `main`,
          frames: [`main`],
          returnedValue: null,
          callTarget: `checkout`,
        },
        {
          key: `checkout-calls-subtotal`,
          kind: `call`,
          currentFunction: `checkout`,
          frames: [`main`, `checkout`],
          returnedValue: null,
          callTarget: `subtotal`,
        },
        {
          key: `subtotal-returns`,
          kind: `return`,
          currentFunction: `subtotal`,
          frames: [`main`, `checkout`, `subtotal`],
          returnedValue: `24`,
          callTarget: null,
        },
        {
          key: `checkout-calls-add-tax`,
          kind: `call`,
          currentFunction: `checkout`,
          frames: [`main`, `checkout`],
          returnedValue: `24`,
          callTarget: `addTax`,
        },
        {
          key: `add-tax-returns`,
          kind: `return`,
          currentFunction: `addTax`,
          frames: [`main`, `checkout`, `addTax`],
          returnedValue: `25.92`,
          callTarget: null,
        },
        {
          key: `checkout-calls-format`,
          kind: `call`,
          currentFunction: `checkout`,
          frames: [`main`, `checkout`],
          returnedValue: `25.92`,
          callTarget: `format`,
        },
        {
          key: `format-returns`,
          kind: `return`,
          currentFunction: `format`,
          frames: [`main`, `checkout`, `format`],
          returnedValue: `$25.92`,
          callTarget: null,
        },
        {
          key: `checkout-returns`,
          kind: `return`,
          currentFunction: `checkout`,
          frames: [`main`, `checkout`],
          returnedValue: `$25.92`,
          callTarget: null,
        },
        {
          key: `main-uses-result`,
          kind: `resume`,
          currentFunction: `main`,
          frames: [`main`],
          returnedValue: `$25.92`,
          callTarget: null,
        },
      ]),
      (i = (e, t, n) =>
        Number.isFinite(e) ? Math.min(Math.max(Math.round(e), t), n) : t),
      (a = (e) => ({
        stepIndex: i(e.stepIndex ?? t.defaultValue, t.min, t.max),
      })),
      (o = (e) => {
        let { stepIndex: t } = a(e);
        return r[t] ?? r[0];
      }),
      (s = (e) => e.frames[e.frames.length - 1] ?? e.currentFunction));
  }))();
}
export { s as a, o as i, r as n, c as o, t as r, a as s, n as t };
//# sourceMappingURL=model-b09af98071e8.js.map
