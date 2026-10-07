import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = [`C`, `D`, `E`, `F`, `G`, `A`, `B`]),
      (n = (e) =>
        Number.isFinite(e) ? Math.max(0, Math.min(14, Math.round(e))) : 7),
      (r = (e) => {
        let r = n(e),
          i = t[r % t.length],
          a = 3 + Math.floor(r / t.length);
        return {
          index: r,
          letter: i,
          octave: a,
          pitch: `${i}${a}`,
          hasBlackKeyAfter: i !== `E` && i !== `B`,
          staffY: 256 - r * 14,
        };
      }),
      (i = () => Array.from({ length: 15 }, (e, t) => r(t))),
      (a = (e) => {
        let t = r(e);
        return i().filter((e) => e.letter === t.letter);
      }),
      (o = (e) => n(e) === 7));
  }))();
}
export { o as a, s as i, i as n, n as o, a as r, r as t };
//# sourceMappingURL=model-f80a40d80f01.js.map
