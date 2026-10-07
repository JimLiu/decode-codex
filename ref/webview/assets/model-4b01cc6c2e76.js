import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = { firstChoice: -1, secondChoice: -1 }),
      (n = (e) => (e === 0 || e === 1 ? e : -1)),
      (r = (e) => {
        let t = n(e.firstChoice);
        return {
          firstChoice: t,
          secondChoice: t === -1 ? -1 : n(e.secondChoice),
        };
      }),
      (i = (e) => {
        let t = r(e);
        return t.firstChoice === -1
          ? [`spruce`, `pine`, `magnolia`, `birch`]
          : t.firstChoice === 0
            ? t.secondChoice === -1
              ? [`spruce`, `pine`]
              : [t.secondChoice === 0 ? `spruce` : `pine`]
            : t.secondChoice === -1
              ? [`magnolia`, `birch`]
              : [t.secondChoice === 0 ? `magnolia` : `birch`];
      }),
      (a = (e, t) => {
        let n = r(e);
        return t !== 0 && t !== 1
          ? n
          : n.firstChoice === -1
            ? { firstChoice: t, secondChoice: -1 }
            : n.secondChoice === -1
              ? { ...n, secondChoice: t }
              : n;
      }));
  }))();
}
export { r as a, o as i, a as n, i as r, t };
//# sourceMappingURL=model-4b01cc6c2e76.js.map
