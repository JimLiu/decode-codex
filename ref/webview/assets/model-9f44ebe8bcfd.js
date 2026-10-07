import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `PROCESS_CAPABILITY_CP_CPK`),
      (n = `process-capability-cp-cpk-v1`),
      (r = {
        lower_specification_limit: {
          kind: `number`,
          defaultValue: 90,
          min: 80,
          max: 95,
        },
        upper_specification_limit: {
          kind: `number`,
          defaultValue: 110,
          min: 105,
          max: 120,
        },
        process_mean: { kind: `number`, defaultValue: 100, min: 80, max: 120 },
        process_standard_deviation: {
          kind: `number`,
          defaultValue: 2.5,
          min: 1,
          max: 4,
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l;
function u() {
  return (u = e(() => {
    (a(),
      (o = i.parameters),
      (s = (e, t) =>
        Number.isFinite(e)
          ? Math.min(t.max, Math.max(t.min, e))
          : t.defaultValue),
      (c = (e, t, n) =>
        Math.exp(-0.5 * ((e - t) / n) ** 2) / (n * Math.sqrt(2 * Math.PI))),
      (l = (e) => {
        let t = s(e.lower_specification_limit, o.lower_specification_limit),
          n = s(e.upper_specification_limit, o.upper_specification_limit),
          r = s(e.process_mean, o.process_mean),
          i = s(e.process_standard_deviation, o.process_standard_deviation),
          a = n - t,
          c = (t + n) / 2,
          l = (r - t) / (3 * i),
          u = (n - r) / (3 * i);
        return {
          lower_specification_limit: t,
          upper_specification_limit: n,
          process_mean: r,
          process_standard_deviation: i,
          cp: a / (6 * i),
          cpk: Math.min(l, u),
          cpl: l,
          cpu: u,
          naturalLower: r - 3 * i,
          naturalUpper: r + 3 * i,
          toleranceWidth: a,
          midpoint: c,
          nearerSide:
            Math.abs(l - u) < 1e-9 ? `equal` : l < u ? `lower` : `upper`,
        };
      }));
  }))();
}
export { a, c as i, l as n, i as o, u as r, o as t };
//# sourceMappingURL=model-9f44ebe8bcfd.js.map
