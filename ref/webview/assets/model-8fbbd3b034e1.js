import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((t = [
      `methylcyclohexane`,
      `cis-1,2-dimethylcyclohexane`,
      `trans-1,2-dimethylcyclohexane`,
    ]),
      (n = (e) => ({
        example: t.includes(e.example) ? e.example : `methylcyclohexane`,
        flipped: e.flipped === !0,
      })),
      (r = (e) =>
        e === `methylcyclohexane`
          ? [{ carbon: 1, orientation: `up` }]
          : [
              { carbon: 1, orientation: `up` },
              {
                carbon: 2,
                orientation:
                  e === `cis-1,2-dimethylcyclohexane` ? `up` : `down`,
              },
            ]),
      (i = (e, t) => ((e % 2 == 1) == (t === `A`) ? `up` : `down`)),
      (a = (e, t) =>
        r(e).map((e) => ({
          ...e,
          position: i(e.carbon, t) === e.orientation ? `axial` : `equatorial`,
        }))),
      (o = (e) => e.filter(({ position: e }) => e === `axial`).length),
      (s = (e) =>
        e === `methylcyclohexane`
          ? `mono`
          : e === `cis-1,2-dimethylcyclohexane`
            ? `cis`
            : `trans`));
  }))();
}
export { c as a, i, a as n, s as o, o as r, n as s, t };
//# sourceMappingURL=model-8fbbd3b034e1.js.map
