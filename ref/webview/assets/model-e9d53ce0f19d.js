import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BLOOD_PRESSURE_REGULATION`),
      (n = `blood-pressure-regulation-v1`),
      (r = {
        initial_pressure_condition: {
          kind: `enum`,
          defaultValue: `high`,
          allowedValues: [`low`, `normal`, `high`],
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
      (o = [`low`, `normal`, `high`]),
      (s = [
        `disturbance`,
        `sensing`,
        `integration`,
        `effector response`,
        `restoration`,
      ]),
      (c = { min: 0, max: s.length - 1, step: 1, defaultValue: 4 }),
      (l = (e) => o.some((t) => t === e)),
      (u = i.parameters.initial_pressure_condition.defaultValue),
      !l(u))
    )
      throw Error(`Invalid initial pressure condition in type manifest`);
    ((d = u),
      (f = (e) => {
        let t = e.stageIndex,
          n =
            typeof t == `number` && Number.isFinite(t)
              ? Math.round(t)
              : c.defaultValue;
        return {
          initial_pressure_condition: l(e.initial_pressure_condition)
            ? e.initial_pressure_condition
            : d,
          stageIndex: Math.min(c.max, Math.max(c.min, n)),
        };
      }),
      (p = (e, t) => ({ ...f(e), initial_pressure_condition: t })),
      (m = (e, t) => f({ ...e, stageIndex: t })));
  }))();
}
export {
  h as a,
  p as c,
  o as i,
  a as l,
  c as n,
  f as o,
  d as r,
  m as s,
  s as t,
  i as u,
};
//# sourceMappingURL=model-e9d53ce0f19d.js.map
