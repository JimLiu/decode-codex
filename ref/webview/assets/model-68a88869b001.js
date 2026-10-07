import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `OPERANT_CONDITIONING`),
      (n = `operant-conditioning-v1`),
      (r = {
        behaviorEffect: {
          kind: `enum`,
          defaultValue: `more_likely`,
          allowedValues: [`more_likely`, `less_likely`],
        },
        stimulusChange: {
          kind: `enum`,
          defaultValue: `added`,
          allowedValues: [`added`, `removed`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = i.parameters.behaviorEffect.allowedValues),
      (s = i.parameters.stimulusChange.allowedValues),
      (c = {
        behaviorEffect: i.parameters.behaviorEffect.defaultValue,
        stimulusChange: i.parameters.stimulusChange.defaultValue,
      }),
      (l = (e, t, n) => (t.includes(e) ? e : n)),
      (u = (e) => ({
        behaviorEffect: l(e.behaviorEffect, o, c.behaviorEffect),
        stimulusChange: l(e.stimulusChange, s, c.stimulusChange),
      })),
      (d = (e) => {
        let { behaviorEffect: t, stimulusChange: n } = u(e);
        return t === `more_likely`
          ? n === `added`
            ? `positive-reinforcement`
            : `negative-reinforcement`
          : n === `added`
            ? `positive-punishment`
            : `negative-punishment`;
      }),
      (f = (e) => {
        let t = u(e);
        return [
          ...o
            .filter((e) => e !== t.behaviorEffect)
            .map((e) => d({ ...t, behaviorEffect: e })),
          ...s
            .filter((e) => e !== t.stimulusChange)
            .map((e) => d({ ...t, stimulusChange: e })),
        ];
      }));
  }))();
}
export {
  d as a,
  a as c,
  f as i,
  i as l,
  c as n,
  p as o,
  s as r,
  u as s,
  o as t,
};
//# sourceMappingURL=model-68a88869b001.js.map
