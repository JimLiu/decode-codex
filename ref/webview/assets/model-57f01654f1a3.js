import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BOOLEAN_TRUTH_TABLE`),
      (n = `boolean-truth-table-v1`),
      (r = {
        inputA: { kind: `boolean`, defaultValue: !0 },
        inputB: { kind: `boolean`, defaultValue: !0 },
        operator: {
          kind: `enum`,
          defaultValue: `OR`,
          allowedValues: [`AND`, `OR`, `XOR`, `XNOR`],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (a(),
      (o = (e) =>
        typeof e == `string` &&
        i.parameters.operator.allowedValues.some((t) => t === e)),
      (s = () => {
        let e = i.parameters.operator.defaultValue;
        if (!o(e))
          throw Error(
            `Invalid default operator in boolean truth table manifest`,
          );
        return e;
      }),
      (c = i.parameters.operator.allowedValues.filter(o)),
      (l = {
        inputA: i.parameters.inputA.defaultValue,
        inputB: i.parameters.inputB.defaultValue,
        operator: s(),
      }),
      (u = [
        [0, 0],
        [0, 1],
        [1, 0],
        [1, 1],
      ]),
      (d = (e) => +!!e),
      (f = (e, t, n) => {
        switch (e) {
          case `AND`:
            return +(t === 1 && n === 1);
          case `OR`:
            return +(t === 1 || n === 1);
          case `XOR`:
            return t === n ? 0 : 1;
          case `XNOR`:
            return +(t === n);
        }
      }),
      (p = (e) =>
        u.map(([t, n]) => ({ inputA: t, inputB: n, output: f(e, t, n) }))),
      (m = (e) => e.map(({ output: e }) => e).join(``)),
      (h = (e, t) => (typeof e == `boolean` ? e : t)),
      (g = (e) => (o(e) ? e : l.operator)),
      (_ = (e) => {
        let t = h(e.inputA, l.inputA),
          n = h(e.inputB, l.inputB),
          r = g(e.operator),
          i = d(t),
          a = d(n),
          o = p(r),
          s = i * 2 + a;
        return {
          inputA: t,
          inputB: n,
          operator: r,
          inputABit: i,
          inputBBit: a,
          output: o[s].output,
          activeRowIndex: s,
          rows: o,
          outputPattern: m(o),
        };
      }));
  }))();
}
export { a, _ as i, l as n, i as o, v as r, c as t };
//# sourceMappingURL=model-57f01654f1a3.js.map
