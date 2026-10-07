import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SPREADSHEET_IF_FUNCTION`),
      (n = `spreadsheet-if-function-v1`),
      (r = {
        comparison_operator: {
          kind: `enum`,
          defaultValue: `>=`,
          allowedValues: [`>`, `>=`, `<`, `<=`],
        },
        initial_input_value: {
          kind: `number`,
          defaultValue: 8,
          min: 0,
          max: 20,
        },
        initial_comparison_value: {
          kind: `number`,
          defaultValue: 10,
          min: 0,
          max: 20,
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    if (
      (a(),
      (o = (e) =>
        typeof e == `string` &&
        i.parameters.comparison_operator.allowedValues.some((t) => t === e)),
      (s = i.parameters.comparison_operator.defaultValue),
      !o(s))
    )
      throw Error(`Invalid spreadsheet IF comparison operator default`);
    ((c = i.parameters.initial_input_value),
      (l = i.parameters.initial_comparison_value),
      (u = {
        comparison_operator: s,
        initial_input_value: c.defaultValue,
        initial_comparison_value: l.defaultValue,
      }),
      (d = (e, t) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.min(t.max, Math.max(t.min, e))
          : t.defaultValue),
      (f = (e, t) => (e - t.min) / (t.max - t.min)),
      (p = (e, t, n) => {
        switch (n) {
          case `>`:
            return e > t;
          case `>=`:
            return e >= t;
          case `<`:
            return e < t;
          case `<=`:
            return e <= t;
        }
      }),
      (m = (e) => {
        let t = {
          comparison_operator: o(e.comparison_operator)
            ? e.comparison_operator
            : u.comparison_operator,
          initial_input_value: d(e.initial_input_value, c),
          initial_comparison_value: d(e.initial_comparison_value, l),
        };
        return {
          safeValues: t,
          inputRatio: f(t.initial_input_value, c),
          comparisonRatio: f(t.initial_comparison_value, l),
          isTrue: p(
            t.initial_input_value,
            t.initial_comparison_value,
            t.comparison_operator,
          ),
          isEqual: t.initial_input_value === t.initial_comparison_value,
        };
      }));
  }))();
}
export { h as a, m as i, c as n, a as o, u as r, i as s, l as t };
//# sourceMappingURL=model-379965cd8d4f.js.map
