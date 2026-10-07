import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    ((t = [`attack`, `decay`, `sustain`, `release`]),
      (n = { min: 0.05, max: 1.5, step: 0.05 }),
      (r = { min: 0, max: 1, step: 0.05 }),
      (i = 4.8),
      (a = { min: 0.05, max: i - n.max }),
      (o = {
        attackSeconds: 0.45,
        decaySeconds: 0.65,
        sustainLevel: 0.6,
        releaseSeconds: 0.8,
        selectedParameter: `attack`,
        noteHeld: !1,
        noteOffSeconds: 2.35,
        noteOnTimestampMs: 0,
      }),
      (s = (e, t, n) => Math.min(n, Math.max(t, e))),
      (c = (e, t) => (Number.isFinite(e) ? Number(e) : t)),
      (l = (e) => ({
        attackSeconds: s(c(e.attackSeconds, o.attackSeconds), n.min, n.max),
        decaySeconds: s(c(e.decaySeconds, o.decaySeconds), n.min, n.max),
        sustainLevel: s(c(e.sustainLevel, o.sustainLevel), r.min, r.max),
        releaseSeconds: s(c(e.releaseSeconds, o.releaseSeconds), n.min, n.max),
        selectedParameter: t.includes(e.selectedParameter)
          ? e.selectedParameter
          : o.selectedParameter,
        noteHeld: typeof e.noteHeld == `boolean` ? e.noteHeld : o.noteHeld,
        noteOffSeconds: s(c(e.noteOffSeconds, o.noteOffSeconds), a.min, a.max),
        noteOnTimestampMs: Math.max(
          0,
          c(e.noteOnTimestampMs, o.noteOnTimestampMs),
        ),
      })),
      (u = (e) => {
        let n = l(e),
          r = n.attackSeconds,
          a = r + n.decaySeconds,
          o = n.noteOffSeconds,
          s = o + n.releaseSeconds,
          c =
            o <= r
              ? o / r
              : o <= a
                ? 1 - ((o - r) / n.decaySeconds) * (1 - n.sustainLevel)
                : n.sustainLevel,
          u = {},
          d = n.noteHeld ? r : Math.min(r, o);
        if (
          ((u.attack = { from: { x: 0, y: 0 }, to: { x: d, y: d / r } }),
          n.noteHeld || o > r)
        ) {
          let e = n.noteHeld ? a : Math.min(a, o);
          u.decay = {
            from: { x: r, y: 1 },
            to: {
              x: e,
              y:
                e >= a
                  ? n.sustainLevel
                  : 1 - ((e - r) / n.decaySeconds) * (1 - n.sustainLevel),
            },
          };
        }
        ((n.noteHeld || o > a) &&
          (u.sustain = {
            from: { x: a, y: n.sustainLevel },
            to: { x: n.noteHeld ? i : o, y: n.sustainLevel },
          }),
          n.noteHeld ||
            (u.release = { from: { x: o, y: c }, to: { x: s, y: 0 } }));
        let f = t.flatMap((e) => {
          let t = u[e];
          return t ? [{ parameter: e, ...t }] : [];
        });
        return {
          safeValues: n,
          attackEnd: r,
          decayEnd: a,
          noteOff: o,
          releaseEnd: s,
          levelAtNoteOff: c,
          stages: u,
          points: [f[0]?.from ?? { x: 0, y: 0 }, ...f.map((e) => e.to)],
        };
      }),
      (d = ({ plotWidth: e, noteHeld: t, releaseEnds: n }) => {
        let r = e < 480,
          a = t || n.every((e) => e <= 4);
        return { xMin: r ? -1.2 : -0.35, xMax: a ? 4 : i };
      }),
      (f = (e, t) => l({ ...e, noteHeld: !0, noteOnTimestampMs: t })),
      (p = (e, t) => {
        let n = l(e),
          r = (c(t, n.noteOnTimestampMs) - n.noteOnTimestampMs) / 1e3;
        return l({ ...n, noteHeld: !1, noteOffSeconds: r });
      }),
      (m = (e) =>
        e.selectedParameter === `attack`
          ? e.attackSeconds
          : e.selectedParameter === `decay`
            ? e.decaySeconds
            : e.selectedParameter === `sustain`
              ? e.sustainLevel
              : e.releaseSeconds),
      (h = (e, t) =>
        l({
          ...e,
          ...(e.selectedParameter === `attack`
            ? { attackSeconds: t }
            : e.selectedParameter === `decay`
              ? { decaySeconds: t }
              : e.selectedParameter === `sustain`
                ? { sustainLevel: t }
                : { releaseSeconds: t }),
        })));
  }))();
}
export {
  n as a,
  f as c,
  l as d,
  m as f,
  i,
  p as l,
  o as n,
  u as o,
  h as p,
  r,
  g as s,
  t,
  d as u,
};
//# sourceMappingURL=model-8c99a3e1e197.js.map
