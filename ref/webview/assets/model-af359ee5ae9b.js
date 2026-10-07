import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SLEEP_CYCLE_HYPNOGRAM`),
      (n = `sleep-cycle-hypnogram-v1`),
      (r = {
        sleep_duration_hours: {
          kind: `number`,
          defaultValue: 8,
          min: 5,
          max: 10,
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (a(),
      (o = { min: 0, max: 10, step: 0.1, defaultValue: 1 }),
      (s = i.parameters.sleep_duration_hours),
      (c = [
        [0, 10, `wake`, 1],
        [10, 15, `n1`, 1],
        [15, 35, `n2`, 1],
        [35, 70, `n3`, 1],
        [70, 90, `n2`, 1],
        [90, 100, `rem`, 1],
        [100, 103, `n1`, 2],
        [103, 126, `n2`, 2],
        [126, 158, `n3`, 2],
        [158, 185, `n2`, 2],
        [185, 200, `rem`, 2],
        [200, 203, `n1`, 3],
        [203, 229, `n2`, 3],
        [229, 249, `n3`, 3],
        [249, 279, `n2`, 3],
        [279, 300, `rem`, 3],
        [300, 304, `wake`, 4],
        [304, 307, `n1`, 4],
        [307, 330, `n2`, 4],
        [330, 338, `n3`, 4],
        [338, 373, `n2`, 4],
        [373, 400, `rem`, 4],
        [400, 404, `wake`, 5],
        [404, 407, `n1`, 5],
        [407, 440, `n2`, 5],
        [440, 474, `rem`, 5],
        [474, 480, `wake`, 6],
        [480, 483, `n1`, 6],
        [483, 548, `n2`, 6],
        [548, 585, `rem`, 6],
        [585, 590, `wake`, 7],
        [590, 593, `n1`, 7],
        [593, 650, `n2`, 7],
      ]),
      (l = c.map(([e, t, n, r]) => ({
        start: e / 60,
        end: t / 60,
        stage: n,
        cycle: r,
      }))),
      (u = (e, t, n) => Math.min(n, Math.max(t, e))),
      (d = (e) => {
        let t = e - 0.1,
          n = l
            .filter(({ start: e }) => e < t)
            .map((e) => ({ ...e, end: Math.min(e.end, t) })),
          r = n[n.length - 1];
        return [
          ...n,
          { start: t, end: e, stage: `wake`, cycle: r?.cycle ?? 1 },
        ];
      }),
      (f = (e) => {
        let t = Number.isFinite(e.sleep_duration_hours)
          ? u(e.sleep_duration_hours ?? s.defaultValue, s.min, s.max)
          : s.defaultValue;
        return {
          sleep_duration_hours: t,
          selectedTimeHours: Number.isFinite(e.selectedTimeHours)
            ? u(e.selectedTimeHours ?? o.defaultValue, o.min, t)
            : u(o.defaultValue, o.min, t),
        };
      }),
      (p = (e) => {
        let t = f(e),
          n = d(t.sleep_duration_hours),
          r =
            n.find(
              ({ start: e, end: n }) =>
                t.selectedTimeHours >= e && t.selectedTimeHours < n,
            ) ?? n[n.length - 1],
          i = n.find(({ cycle: e, stage: t }) => e === r.cycle && t === `n3`),
          a =
            r.stage === `n1` || r.stage === `n2`
              ? i && r.end <= i.start
                ? `toward-deep`
                : `toward-rem`
              : null;
        return {
          ...t,
          intervals: n,
          elapsedHours: t.selectedTimeHours,
          interval: r,
          nremPhase: a,
        };
      }));
  }))();
}
export { a, m as i, o as n, i as o, p as r, s as t };
//# sourceMappingURL=model-af359ee5ae9b.js.map
