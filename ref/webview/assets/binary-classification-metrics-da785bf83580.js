import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r;
function i() {
  return (i = e(() => {
    ((t = (e, t) => (t === 0 ? null : e / t)),
      (n = (e, t) =>
        Object.fromEntries(
          [`tp`, `fp`, `tn`, `fn`].map((n) => [
            n,
            e.includes(n)
              ? `numerator-and-denominator`
              : t.includes(n)
                ? `denominator`
                : `unused`,
          ]),
        )),
      (r = (e, r) => {
        switch (e) {
          case `accuracy`: {
            let e = r.tp + r.tn,
              i = e + r.fp + r.fn;
            return {
              numerator: e,
              denominator: i,
              value: t(e, i),
              symbolicNumerator: `TP + TN`,
              symbolicDenominator: `TP + FP + FN + TN`,
              cellRoles: n([`tp`, `tn`], [`tp`, `fp`, `tn`, `fn`]),
            };
          }
          case `precision`: {
            let e = r.tp,
              i = r.tp + r.fp;
            return {
              numerator: e,
              denominator: i,
              value: t(e, i),
              symbolicNumerator: `TP`,
              symbolicDenominator: `TP + FP`,
              cellRoles: n([`tp`], [`tp`, `fp`]),
            };
          }
          case `recall`: {
            let e = r.tp,
              i = r.tp + r.fn;
            return {
              numerator: e,
              denominator: i,
              value: t(e, i),
              symbolicNumerator: `TP`,
              symbolicDenominator: `TP + FN`,
              cellRoles: n([`tp`], [`tp`, `fn`]),
            };
          }
          case `specificity`: {
            let e = r.tn,
              i = r.tn + r.fp;
            return {
              numerator: e,
              denominator: i,
              value: t(e, i),
              symbolicNumerator: `TN`,
              symbolicDenominator: `TN + FP`,
              cellRoles: n([`tn`], [`tn`, `fp`]),
            };
          }
          case `f1`: {
            let e = 2 * r.tp,
              i = e + r.fp + r.fn;
            return {
              numerator: e,
              denominator: i,
              value: t(e, i),
              symbolicNumerator: `2TP`,
              symbolicDenominator: `2TP + FP + FN`,
              cellRoles: n([`tp`], [`tp`, `fp`, `fn`]),
            };
          }
        }
      }));
  }))();
}
export { i as n, r as t };
//# sourceMappingURL=binary-classification-metrics-da785bf83580.js.map
