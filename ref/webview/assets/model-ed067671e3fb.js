import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c;
function l() {
  return (l = e(() => {
    ((t = [
      { marking: `grave`, min: 20, max: 44 },
      { marking: `largo`, min: 40, max: 60 },
      { marking: `adagio`, min: 60, max: 80 },
      { marking: `andante`, min: 76, max: 108 },
      { marking: `moderato`, min: 104, max: 120 },
      { marking: `allegro`, min: 116, max: 168 },
      { marking: `vivace`, min: 156, max: 184 },
      { marking: `presto`, min: 168, max: 208 },
    ]),
      (n = `andante`),
      (r = (e) => t.some((t) => t.marking === e)),
      (i = (e) =>
        t.find((t) => t.marking === e) ??
        t.find((e) => e.marking === `andante`)),
      (a = (e) => {
        let t = i(e);
        return Math.round((t.min + t.max) / 2);
      }),
      (o = (e) => {
        let t = i(e).marking;
        return { tempo_marking: t, bpm: a(t) };
      }),
      (s = (e) => {
        let t = r(e.tempo_marking) ? e.tempo_marking : n,
          i = Number(e.bpm);
        return {
          tempo_marking: t,
          bpm: Number.isFinite(i)
            ? Math.min(208, Math.max(20, Math.round(i)))
            : a(t),
        };
      }),
      (c = (e) => {
        let n = s(e),
          r = i(n.tempo_marking),
          a = t.filter((e) => n.bpm >= e.min && n.bpm <= e.max);
        return {
          ...n,
          selected: r,
          matches: a,
          selectedMatches: a.some((e) => e.marking === n.tempo_marking),
        };
      }));
  }))();
}
export { a, o as i, c as n, l as r, t };
//# sourceMappingURL=model-ed067671e3fb.js.map
