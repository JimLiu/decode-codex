import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ACTIVE_VS_PASSIVE_IMMUNITY`),
      (n = `active-vs-passive-immunity-v1`),
      (r = {
        initial_example: {
          kind: `enum`,
          defaultValue: `vaccination`,
          allowedValues: [
            `infection-and-recovery`,
            `vaccination`,
            `maternal-antibodies`,
            `immune-globulin`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    if (
      (a(),
      (o = (e) =>
        typeof e == `string` &&
        i.parameters.initial_example.allowedValues.some((t) => t === e)),
      (s = i.parameters.initial_example.defaultValue),
      !o(s))
    )
      throw Error(`Invalid active-versus-passive-immunity default example`);
    ((c = i.parameters.initial_example.allowedValues.filter(o)),
      (l = [
        {
          example: `infection-and-recovery`,
          acquisition: `natural`,
          response: `active`,
        },
        {
          example: `vaccination`,
          acquisition: `artificial`,
          response: `active`,
        },
        {
          example: `maternal-antibodies`,
          acquisition: `natural`,
          response: `passive`,
        },
        {
          example: `immune-globulin`,
          acquisition: `artificial`,
          response: `passive`,
        },
      ]),
      (u = { initial_example: s, stage: 0 }),
      (d = (e) => {
        let t = o(e.initial_example) ? e.initial_example : s,
          n =
            typeof e.stage == `number` && Number.isFinite(e.stage)
              ? e.stage
              : 0,
          r = Math.max(0, Math.min(3, Math.round(n))),
          i = l.find(({ example: e }) => e === t);
        if (!i) throw Error(`Missing active-versus-passive-immunity case`);
        return {
          initial_example: t,
          stage: r,
          selected: i,
          activeProtection: [0.12, 0.92, 0.82, 1][r],
          passiveProtection: [1, 0.68, 0, 0][r],
        };
      }));
  }))();
}
export { d as a, f as i, l as n, a as o, c as r, i as s, u as t };
//# sourceMappingURL=model-c57d1e222f54.js.map
