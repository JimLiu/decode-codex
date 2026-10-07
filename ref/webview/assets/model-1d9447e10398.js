import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `POSITIVE_FEEDBACK_LOOP`),
      (n = `positive-feedback-loop-v3`),
      (r = {
        example: {
          kind: `enum`,
          defaultValue: `childbirth`,
          allowedValues: [`childbirth`, `ice-albedo`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = i.parameters.example),
      (s = o.allowedValues),
      (c = {
        min: 0,
        max: s.length - 1,
        step: 1,
        defaultValue: o.defaultValue,
      }),
      (l = { min: 0, max: 3, step: 1, defaultValue: 0 }),
      (u = (e) =>
        s[Math.min(Math.max(Math.round(e), 0), s.length - 1)] ??
        c.defaultValue),
      (d = (e) => Math.max(0, s.indexOf(e))),
      (f = (e) => ({
        example: s.includes(e.example ?? ``) ? e.example : c.defaultValue,
        step: Math.min(
          Math.max(Math.round(e.step ?? l.defaultValue), l.min),
          l.max,
        ),
      })));
  }))();
}
export { p as a, i as c, d as i, l as n, f as o, u as r, a as s, c as t };
//# sourceMappingURL=model-1d9447e10398.js.map
