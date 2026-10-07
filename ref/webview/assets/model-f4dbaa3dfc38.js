import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SAMPLE_SPACE_GRID`),
      (n = `sample-space-grid-v1`),
      (r = {
        event: {
          kind: `enum`,
          defaultValue: `sum equals 7`,
          allowedValues: [
            `sum equals 5`,
            `sum equals 7`,
            `sum at least 10`,
            `matching values`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = (e) =>
        typeof e == `string` &&
        i.parameters.event.allowedValues.some((t) => t === e)),
      (s = () => {
        let e = i.parameters.event.defaultValue;
        if (!o(e))
          throw Error(`Invalid default event in sample-space grid manifest`);
        return e;
      }),
      (c = i.parameters.event.allowedValues.filter(o)),
      (l = { event: s() }),
      (u = (e, t, n) => {
        switch (e) {
          case `sum equals 5`:
            return t + n === 5;
          case `sum equals 7`:
            return t + n === 7;
          case `sum at least 10`:
            return t + n >= 10;
          case `matching values`:
            return t === n;
        }
      }),
      (d = (e, t) => {
        let n = e,
          r = t;
        for (; r !== 0; ) [n, r] = [r, n % r];
        return n;
      }),
      (f = (e) => {
        let t = o(e.event) ? e.event : l.event,
          n = Array.from({ length: 36 }, (e, n) => {
            let r = Math.floor(n / 6) + 1,
              i = (n % 6) + 1;
            return {
              firstDie: r,
              secondDie: i,
              sum: r + i,
              favorable: u(t, r, i),
            };
          }),
          r = n.filter(({ favorable: e }) => e).length,
          i = n.length,
          a = d(r, i);
        return {
          event: t,
          outcomes: n,
          favorableCount: r,
          totalCount: i,
          simplifiedNumerator: r / a,
          simplifiedDenominator: i / a,
        };
      }));
  }))();
}
export { a, f as i, l as n, i as o, p as r, c as t };
//# sourceMappingURL=model-f4dbaa3dfc38.js.map
