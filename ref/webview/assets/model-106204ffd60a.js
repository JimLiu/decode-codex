import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BLOOD_GLUCOSE_REGULATION`),
      (n = `blood-glucose-regulation-v1`),
      (r = {
        initial_condition: {
          kind: `enum`,
          defaultValue: `high`,
          allowedValues: [`high`, `low`],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = [`high`, `low`]),
      (s = [
        `glucose_changes`,
        `pancreas_responds`,
        `targets_act`,
        `glucose_returns`,
      ]),
      (c = { min: 0, max: s.length - 1, step: 1, defaultValue: 0 }),
      (l = (e) => o.some((t) => t === e)),
      (u = () => {
        let e = i.parameters.initial_condition.defaultValue;
        if (!l(e))
          throw Error(
            `Invalid initial blood glucose condition in type manifest`,
          );
        return e;
      }),
      (d = u()),
      (f = (e) => {
        let t =
          typeof e.stageIndex == `number` && Number.isFinite(e.stageIndex)
            ? Math.round(e.stageIndex)
            : c.defaultValue;
        return {
          initial_condition: l(e.initial_condition) ? e.initial_condition : d,
          stageIndex: Math.min(c.max, Math.max(c.min, t)),
        };
      }));
  }))();
}
export { f as a, p as i, o as n, a as o, c as r, i as s, d as t };
//# sourceMappingURL=model-106204ffd60a.js.map
