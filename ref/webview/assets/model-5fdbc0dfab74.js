import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ROUND_ROBIN_CPU_SCHEDULING`),
      (n = `round-robin-cpu-scheduling-v1`),
      (r = {
        time_quantum: { kind: `integer`, defaultValue: 3, min: 1, max: 8 },
        workload: {
          kind: `enum`,
          defaultValue: `mixed-bursts`,
          allowedValues: [`mixed-bursts`, `one-long-two-short`, `equal-bursts`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (a(),
      (o = {
        "mixed-bursts": [
          { id: `P1`, burst: 8 },
          { id: `P2`, burst: 5 },
          { id: `P3`, burst: 2 },
          { id: `P4`, burst: 6 },
        ],
        "one-long-two-short": [
          { id: `P1`, burst: 10 },
          { id: `P2`, burst: 2 },
          { id: `P3`, burst: 3 },
        ],
        "equal-bursts": [
          { id: `P1`, burst: 4 },
          { id: `P2`, burst: 4 },
          { id: `P3`, burst: 4 },
          { id: `P4`, burst: 4 },
        ],
      }),
      (s = i.parameters.time_quantum),
      (c = i.parameters.workload),
      (l = (e, t, n) =>
        Math.min(Math.max(Number.isFinite(e) ? Math.round(e ?? t) : t, t), n)),
      (u = (e) => l(Number.isFinite(e) ? e : s.defaultValue, s.min, s.max)),
      (d = (e) =>
        e === `mixed-bursts` ||
        e === `one-long-two-short` ||
        e === `equal-bursts`),
      (f = (e) =>
        d(e) ? e : d(c.defaultValue) ? c.defaultValue : `mixed-bursts`),
      (p = (e) => {
        let t = { P1: 0, P2: 0, P3: 0, P4: 0 };
        for (let n of e) t[n.id] = n.burst;
        return t;
      }),
      (m = (e, t = f(c.defaultValue)) => {
        let n = u(e),
          r = o[t],
          i = p(r),
          a = r.map((e) => e.id),
          s = [],
          l = 0;
        for (; a.length > 0; ) {
          let e = a.shift();
          if (!e) break;
          let t = Math.min(n, i[e]);
          i[e] -= t;
          let r = i[e] === 0 ? `completed` : `preempted`;
          (s.push({
            processId: e,
            start: l,
            end: l + t,
            duration: t,
            remainingAfter: i[e],
            outcome: r,
          }),
            (l += t),
            r === `preempted` && a.push(e));
        }
        return s;
      }),
      (h = (e) => {
        let t = u(e.time_quantum),
          n = f(e.workload),
          r = o[n],
          i = r.reduce((e, t) => e + t.burst, 0),
          a = m(t, n),
          s = l(e.step, 0, a.length),
          c = a.slice(0, s),
          d = p(r),
          h = r.map((e) => e.id),
          g = [];
        for (let e of c) {
          let t = h.shift();
          if (!t || t !== e.processId) break;
          ((d[t] = e.remainingAfter),
            e.outcome === `preempted` ? h.push(t) : g.push(t));
        }
        let _ = c.filter((e) => e.outcome === `preempted`).length,
          v = a.filter((e) => e.outcome === `preempted`).length,
          y = (e) =>
            e.slice(1).filter((t, n) => t.processId !== e[n]?.processId).length,
          b = Math.max(
            ...r.map((e) => a.find((t) => t.processId === e.id)?.start ?? 0),
          );
        return {
          values: { time_quantum: t, workload: n, step: s },
          allSlices: a,
          visibleSlices: c,
          queue: h,
          remaining: d,
          completed: g,
          latest: c.at(-1) ?? null,
          preemptions: _,
          totalPreemptions: v,
          contextSwitches: y(c),
          totalContextSwitches: y(a),
          lastFirstRun: b,
          totalBurst: i,
          workload: r,
          elapsed: c.at(-1)?.end ?? 0,
          maxStep: a.length,
        };
      }),
      (g = () => ({
        time_quantum: s.defaultValue,
        workload: f(c.defaultValue),
        step: 0,
      })));
  }))();
}
export { a, _ as i, h as n, i as o, g as r, s as t };
//# sourceMappingURL=model-5fdbc0dfab74.js.map
