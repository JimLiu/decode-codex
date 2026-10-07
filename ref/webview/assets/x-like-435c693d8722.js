import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = /^x_\d+$/),
      (n = (e) => e === `x` || t.test(e)),
      (r = (e) => {
        let t = new Set();
        for (let r of e)
          r.type === `identifier` && n(r.value) && t.add(r.value);
        return t;
      }),
      (i = (e) => {
        let t = r(e);
        if (t.size !== 1) return e;
        let [n] = Array.from(t);
        return n === `x`
          ? e
          : e.map((e) =>
              e.type === `identifier` && e.value === n
                ? { ...e, value: `x` }
                : e,
            );
      }),
      (a = (e) => e.some((e) => e.type === `identifier` && e.value === `i`)));
  }))();
}
export { i, a as n, o as r, r as t };
//# sourceMappingURL=x-like-435c693d8722.js.map
