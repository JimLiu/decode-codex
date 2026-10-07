import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `PYTHON_RANGE_FOR_LOOP`),
      (n = `python-range-for-loop-v1`),
      (r = {
        start: { kind: `integer`, defaultValue: 2, min: -4, max: 10 },
        stop: { kind: `integer`, defaultValue: 10, min: -4, max: 10 },
        step: { kind: `integer`, defaultValue: 2, min: -4, max: 4 },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u;
function d() {
  return (d = e(() => {
    (a(),
      (o = {
        start: i.parameters.start,
        stop: i.parameters.stop,
        step: i.parameters.step,
      }),
      (s = (e, t) =>
        Math.min(
          t.max,
          Math.max(
            t.min,
            Math.round(Number.isFinite(e) ? (e ?? 0) : t.defaultValue),
          ),
        )),
      (c = () => ({
        start: o.start.defaultValue,
        stop: o.stop.defaultValue,
        step: o.step.defaultValue,
        trace: 0,
      })),
      (l = (e) => {
        let t = s(e.start, o.start),
          n = s(e.stop, o.stop),
          r = s(e.step, o.step),
          i = r === 0,
          a = [];
        if (!i) for (let e = t; r > 0 ? e < n : e > n; e += r) a.push(e);
        let c = Number.isFinite(e.trace) ? Math.round(e.trace ?? 0) : 0,
          l = Math.min(a.length, Math.max(0, c)),
          u = i || a.length > 0 ? null : t === n ? `equal` : `direction`;
        return {
          current: l > 0 ? (a[l - 1] ?? null) : null,
          emptyReason: u,
          invalid: i,
          nextCandidate: a.length > 0 ? (a.at(-1) ?? t) + r : null,
          sequence: a,
          values: { start: t, stop: n, step: r, trace: l },
        };
      }),
      (u = (e) => {
        let t = l(e),
          { trace: n } = t.values;
        return {
          ...t.values,
          trace: t.sequence.length === 0 || n === t.sequence.length ? 0 : n + 1,
        };
      }));
  }))();
}
export { d as a, c as i, u as n, a as o, l as r, i as s, o as t };
//# sourceMappingURL=model-5a0d6a0ec95c.js.map
