import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `NEGATIVE_FEEDBACK_LOOP`),
      (n = `negative-feedback-loop-v1`),
      (r = {
        example: {
          kind: `enum`,
          defaultValue: `body_temperature`,
          allowedValues: [`body_temperature`, `blood_glucose`, `thermostat`],
        },
        initial_deviation: {
          kind: `enum`,
          defaultValue: `above`,
          allowedValues: [`above`, `below`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    if (
      (a(),
      (o = [`body_temperature`, `blood_glucose`, `thermostat`]),
      (s = [`above`, `below`]),
      (c = [`sensing`, `response`, `return`]),
      (l = { min: 0, max: c.length - 1, step: 1, defaultValue: 0 }),
      (u = (e) => o.some((t) => t === e)),
      (d = (e) => s.some((t) => t === e)),
      (f = i.parameters.example.defaultValue),
      (p = i.parameters.initial_deviation.defaultValue),
      !u(f) || !d(p))
    )
      throw Error(`Invalid negative feedback defaults in type manifest`);
    ((m = f),
      (h = p),
      (g = (e) => {
        let t =
          typeof e.stageIndex == `number` && Number.isFinite(e.stageIndex)
            ? Math.round(e.stageIndex)
            : l.defaultValue;
        return {
          example: u(e.example) ? e.example : m,
          initial_deviation: d(e.initial_deviation) ? e.initial_deviation : h,
          stageIndex: Math.min(l.max, Math.max(l.min, t)),
        };
      }),
      (_ = (e, t) => ({
        ...g(e),
        initial_deviation: t,
        stageIndex: l.defaultValue,
      })),
      (v = (e, t) => g({ ...e, stageIndex: t })));
  }))();
}
export {
  l as a,
  _ as c,
  i as d,
  c as i,
  v as l,
  m as n,
  y as o,
  s as r,
  g as s,
  h as t,
  a as u,
};
//# sourceMappingURL=model-66d4b6ae060b.js.map
