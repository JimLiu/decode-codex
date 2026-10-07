import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `FOUR_TO_ONE_MULTIPLEXER`),
      (n = `four-to-one-multiplexer-v1`),
      (r = {
        input0: { kind: `boolean`, defaultValue: !1 },
        input1: { kind: `boolean`, defaultValue: !0 },
        input2: { kind: `boolean`, defaultValue: !1 },
        input3: { kind: `boolean`, defaultValue: !0 },
        select1: { kind: `boolean`, defaultValue: !1 },
        select0: { kind: `boolean`, defaultValue: !0 },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l;
function u() {
  return (u = e(() => {
    (a(),
      (o = {
        input0: i.parameters.input0.defaultValue,
        input1: i.parameters.input1.defaultValue,
        input2: i.parameters.input2.defaultValue,
        input3: i.parameters.input3.defaultValue,
        select1: i.parameters.select1.defaultValue,
        select0: i.parameters.select0.defaultValue,
      }),
      (s = (e, t) => (typeof e == `boolean` ? e : t)),
      (c = (e) => +!!e),
      (l = (e) => {
        let t = s(e.input0, o.input0),
          n = s(e.input1, o.input1),
          r = s(e.input2, o.input2),
          i = s(e.input3, o.input3),
          a = s(e.select1, o.select1),
          l = s(e.select0, o.select0),
          u = [c(t), c(n), c(r), c(i)],
          d = c(a),
          f = c(l),
          p = d * 2 + f;
        return {
          input0: t,
          input1: n,
          input2: r,
          input3: i,
          select1: a,
          select0: l,
          dataBits: u,
          select1Bit: d,
          select0Bit: f,
          selectedIndex: p,
          output: u[p],
        };
      }));
  }))();
}
export { i as a, a as i, u as n, l as r, o as t };
//# sourceMappingURL=model-85aa75328d7c.js.map
