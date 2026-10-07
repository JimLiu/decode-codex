import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    ((t = [`C`, `D`, `E`, `F`, `G`, `A`]),
      (n = [`major`, `minor`, `diminished`, `augmented`]),
      (r = {
        C: {
          major: [`C`, `E`, `G`],
          minor: [`C`, `E♭`, `G`],
          diminished: [`C`, `E♭`, `G♭`],
          augmented: [`C`, `E`, `G♯`],
        },
        D: {
          major: [`D`, `F♯`, `A`],
          minor: [`D`, `F`, `A`],
          diminished: [`D`, `F`, `A♭`],
          augmented: [`D`, `F♯`, `A♯`],
        },
        E: {
          major: [`E`, `G♯`, `B`],
          minor: [`E`, `G`, `B`],
          diminished: [`E`, `G`, `B♭`],
          augmented: [`E`, `G♯`, `B♯`],
        },
        F: {
          major: [`F`, `A`, `C`],
          minor: [`F`, `A♭`, `C`],
          diminished: [`F`, `A♭`, `C♭`],
          augmented: [`F`, `A`, `C♯`],
        },
        G: {
          major: [`G`, `B`, `D`],
          minor: [`G`, `B♭`, `D`],
          diminished: [`G`, `B♭`, `D♭`],
          augmented: [`G`, `B`, `D♯`],
        },
        A: {
          major: [`A`, `C♯`, `E`],
          minor: [`A`, `C`, `E`],
          diminished: [`A`, `C`, `E♭`],
          augmented: [`A`, `C♯`, `E♯`],
        },
      }),
      (i = {
        major: {
          third: { short: `M3`, semitones: 4 },
          fifth: { short: `P5`, semitones: 7 },
        },
        minor: {
          third: { short: `m3`, semitones: 3 },
          fifth: { short: `P5`, semitones: 7 },
        },
        diminished: {
          third: { short: `m3`, semitones: 3 },
          fifth: { short: `d5`, semitones: 6 },
        },
        augmented: {
          third: { short: `M3`, semitones: 4 },
          fifth: { short: `A5`, semitones: 8 },
        },
      }),
      (a = (e) => t.find((t) => t === e) ?? `C`),
      (o = (e) => n.find((t) => t === e) ?? `major`),
      (s = (e) => ({ root: a(e.root), quality: o(e.quality) })),
      (c = (e, t) => ({ quality: t, notes: r[e][t], ...i[t] })),
      (l = (e) => n.map((t) => c(e, t))),
      (u = (e) => t.indexOf(e)),
      (d = (e) => e.slice(1)),
      (f = (e, t) => {
        let n = t === `thumbnail` ? 12 : 18,
          r = t === `thumbnail` ? 12 : 30,
          i = r + n * 5 - u(e) * (n / 2);
        return {
          lineGap: n,
          lineYs: Array.from({ length: 5 }, (e, t) => r + t * n),
          memberYs: [i, i - n, i - n * 2],
          rootY: i,
        };
      }),
      (p = (e, t) => {
        if (
          (t === 1 && (e === `minor` || e === `diminished`)) ||
          (t === 2 && e === `diminished`)
        )
          return `lowered`;
        if (t === 2 && e === `augmented`) return `raised`;
      }));
  }))();
}
export {
  c as a,
  o as c,
  f as d,
  l as i,
  a as l,
  t as n,
  m as o,
  d as r,
  p as s,
  n as t,
  s as u,
};
//# sourceMappingURL=model-cc7884047369.js.map
