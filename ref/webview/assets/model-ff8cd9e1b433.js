import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `CALCIUM_PTH_CALCITONIN_FEEDBACK`),
      (n = `calcium-pth-calcitonin-feedback-v1`),
      (r = {
        calciumCondition: {
          kind: `enum`,
          defaultValue: `low`,
          allowedValues: [`low`, `high`],
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      (o = [`low`, `high`]),
      (s = [`sensing`, `hormones`, `targets`, `feedback`]),
      (c = { min: 0, max: s.length - 1, step: 1, defaultValue: 0 }),
      (l = (e) => o.some((t) => t === e)),
      (u = () => {
        let e = i.parameters.calciumCondition.defaultValue;
        if (!l(e))
          throw Error(`Invalid default calcium condition in type manifest`);
        return e;
      }),
      (d = u()),
      (f = (e) => (l(e) ? e : d)),
      (p = (e) => {
        let t =
          typeof e == `number` && Number.isFinite(e)
            ? Math.round(e)
            : c.defaultValue;
        return Math.min(Math.max(t, c.min), c.max);
      }),
      (m = (e) => ({
        calciumCondition: f(e.calciumCondition),
        stageIndex: p(e.stageIndex),
      })));
  }))();
}
export { h as a, i as c, d as i, s as n, m as o, c as r, a as s, o as t };
//# sourceMappingURL=model-ff8cd9e1b433.js.map
