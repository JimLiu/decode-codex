import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { a as t, n, t as r } from "./model-e47d7e4cfcac.js";
var i, a, o, s;
function c() {
  return (c = e(() => {
    ((i = `COUNTING_SEQUENCES`),
      (a = `counting-sequences-v2`),
      (o = {
        optionCount: { kind: `integer`, defaultValue: 6, min: 4, max: 8 },
        sequenceLength: { kind: `integer`, defaultValue: 3, min: 2, max: 4 },
        replacementMode: {
          kind: `enum`,
          defaultValue: `with`,
          allowedValues: [`with`, `without`],
        },
      }),
      (s = { type: i, version: 2, thumbnailAssetKey: a, parameters: o }));
  }))();
}
var l, u, d, f, p, m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    (t(),
      c(),
      (l = { ...s.parameters.optionCount, step: 1 }),
      (u = { ...s.parameters.sequenceLength, step: 1 }),
      (d = s.parameters.replacementMode),
      (f = (e) => typeof e == `string` && d.allowedValues.includes(e)),
      (p = f(d.defaultValue) ? d.defaultValue : `with`),
      (m = {
        optionCount: l.defaultValue,
        replacementMode: p,
        sequenceLength: u.defaultValue,
      }),
      (h = (e, t, n) =>
        Math.min(
          Math.max(
            Math.round(typeof e == `number` && Number.isFinite(e) ? e : t),
            t,
          ),
          n,
        )),
      (g = (e) => ({
        optionCount: h(e.optionCount ?? l.defaultValue, l.min, l.max),
        replacementMode: f(e.replacementMode) ? e.replacementMode : p,
        sequenceLength: h(e.sequenceLength ?? u.defaultValue, u.min, u.max),
      })),
      (_ = (e) =>
        n(e.optionCount, e.sequenceLength, e.replacementMode === `with`)),
      (v = (e) =>
        r({
          mode:
            e.replacementMode === `with`
              ? `ordered-with-replacement`
              : `ordered-without-replacement`,
          optionCount: e.optionCount,
          selectionCount: e.sequenceLength,
        })),
      (y = (e) => {
        let t = _(e);
        return e.replacementMode === `with`
          ? `${e.optionCount}^{${e.sequenceLength}}=${t}`
          : `{}^{${e.optionCount}}P_${e.sequenceLength}=\\frac{${e.optionCount}!}{(${e.optionCount}-${e.sequenceLength})!}=${t}`;
      }));
  }))();
}
export { v as a, c, y as i, s as l, l as n, b as o, u as r, g as s, m as t };
//# sourceMappingURL=model-5170f20e545d.js.map
