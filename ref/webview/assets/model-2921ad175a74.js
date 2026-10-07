import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    ((t = [`C5`, `B4`, `A4`, `G4`, `F4`, `E4`]),
      (n = 0.5),
      (r = 3.5),
      (i = 0.25),
      (a = { pitchIndex: 3, onsetBeats: 1, offsetBeats: 3, durationBeats: 2 }),
      (o = {
        pitchIndex: 1,
        onsetBeats: 4,
        offsetBeats: 5.25,
        durationBeats: 1.25,
      }),
      (s = {
        beforePitchIndex: a.pitchIndex,
        beforeOnsetBeats: a.onsetBeats,
        beforeDurationBeats: a.durationBeats,
        pitchIndex: a.pitchIndex,
        onsetBeats: 2.5,
        durationBeats: a.durationBeats,
        lastEdit: `shift`,
      }),
      (c = (e, t, n) => Math.min(n, Math.max(t, e))),
      (l = (e, t) => (Number.isFinite(e) ? e : t)),
      (u = (e) => e === `retune` || e === `shift` || e === `duration`),
      (d = (e) => {
        let i = c(l(e.beforeDurationBeats ?? NaN, s.beforeDurationBeats), n, r),
          a = c(l(e.beforeOnsetBeats ?? NaN, s.beforeOnsetBeats), 0, 6 - i),
          o = c(l(e.durationBeats ?? NaN, s.durationBeats), n, r),
          d = c(l(e.onsetBeats ?? NaN, s.onsetBeats), 0, 6 - o);
        return {
          beforePitchIndex: c(
            Math.round(l(e.beforePitchIndex ?? NaN, s.beforePitchIndex)),
            0,
            t.length - 1,
          ),
          beforeOnsetBeats: a,
          beforeDurationBeats: i,
          pitchIndex: c(
            Math.round(l(e.pitchIndex ?? NaN, s.pitchIndex)),
            0,
            t.length - 1,
          ),
          onsetBeats: d,
          durationBeats: o,
          lastEdit: u(e.lastEdit) ? e.lastEdit : s.lastEdit,
        };
      }),
      (f = (e, t, n) => ({
        pitchIndex: e,
        onsetBeats: t,
        offsetBeats: t + n,
        durationBeats: n,
      })),
      (p = (e) => {
        let t = d(e);
        return f(t.beforePitchIndex, t.beforeOnsetBeats, t.beforeDurationBeats);
      }),
      (m = (e) => {
        let t = d(e);
        return f(t.pitchIndex, t.onsetBeats, t.durationBeats);
      }),
      (h = (e, t) => {
        let n = Math.max(e.onsetBeats, t.onsetBeats),
          r = Math.min(e.offsetBeats, t.offsetBeats) - n;
        return r > 0 ? `overlap` : r === 0 ? `touching` : `separated`;
      }),
      (g = (e, t) => {
        let n =
          Math.min(e.offsetBeats, t.offsetBeats) -
          Math.max(e.onsetBeats, t.onsetBeats);
        return Math.max(0, n);
      }),
      (_ = (e) => Math.round(e / i) * i),
      (v = (e, t) =>
        e.offsetBeats < t.onsetBeats
          ? { startBeats: e.offsetBeats, endBeats: t.onsetBeats }
          : t.offsetBeats < e.onsetBeats
            ? { startBeats: t.offsetBeats, endBeats: e.onsetBeats }
            : null),
      (y = (e, t) => {
        let n = d(e);
        return {
          ...n,
          beforePitchIndex: n.pitchIndex,
          beforeOnsetBeats: n.onsetBeats,
          beforeDurationBeats: n.durationBeats,
          lastEdit: t,
        };
      }),
      (b = (e, t, i) => {
        let a = d(e);
        switch (t) {
          case `retune`:
            return d({ ...a, pitchIndex: i, lastEdit: t });
          case `duration`:
            return d({
              ...a,
              durationBeats: c(i, n, Math.min(r, 6 - a.onsetBeats)),
              lastEdit: t,
            });
          default:
            return d({ ...a, onsetBeats: i, lastEdit: t });
        }
      }),
      (x = (e) => {
        let t = d(e),
          n = p(t),
          r = m(t),
          i = h(r, o),
          a = v(r, o);
        return {
          safeValues: t,
          before: n,
          after: r,
          partner: o,
          relationship: i,
          overlapBeats: g(r, o),
          separatedGap: a,
        };
      }));
  }))();
}
export { x as a, y as i, t as n, S as o, b as r, _ as s, s as t };
//# sourceMappingURL=model-2921ad175a74.js.map
