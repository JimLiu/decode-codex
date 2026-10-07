import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    ((t = 1.25),
      (n = 0.24),
      (r = 0.34),
      (i = 0.84),
      (a = (e) => {
        let t = 2166136261;
        for (let n = 0; n < e.length; n += 1)
          ((t ^= e.charCodeAt(n)), (t = Math.imul(t, 16777619)));
        return t >>> 0;
      }),
      (o = (e) => {
        let t = e;
        return () => {
          t += 1831565813;
          let e = t;
          return (
            (e = Math.imul(e ^ (e >>> 15), e | 1)),
            (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
            ((e ^ (e >>> 14)) >>> 0) / 4294967296
          );
        };
      }),
      (s = (e, t) => {
        if (!Number.isInteger(t) || t < 1)
          throw Error(`A uniform selection needs at least one possibility`);
        return Math.floor(Math.min(Math.max(e, 0), 1 - 2 ** -52) * t);
      }),
      (c = (e) => e * e * (3 - 2 * e)),
      (l = ({ mode: e, optionCount: n, selectionCount: r }) => {
        if (!Number.isInteger(n) || n < 1)
          throw Error(`optionCount must be a positive integer`);
        if (!Number.isInteger(r) || r < 1)
          throw Error(`selectionCount must be a positive integer`);
        if (e !== `ordered-with-replacement` && r > n)
          throw Error(
            `Selections without replacement cannot exceed the options`,
          );
        let i = Array.from({ length: n }, (e, t) => t + 1),
          c = o(a(`selection-process:${n}:${r}`)),
          l = i,
          u = [];
        for (let t = 0; t < r; t += 1) {
          let n = [...l],
            r = n[s(c(), n.length)];
          (u.push({ availableTokenIds: n, drawIndex: t, selectedTokenId: r }),
            e !== `ordered-with-replacement` && (l = l.filter((e) => e !== r)));
        }
        let d = u.map((e) => e.selectedTokenId),
          f =
            e === `unordered-without-replacement`
              ? [...d].sort((e, t) => e - t)
              : d;
        return {
          draws: u.map((t) => ({
            ...t,
            resultIndex:
              e === `unordered-without-replacement`
                ? f.indexOf(t.selectedTokenId)
                : t.drawIndex,
          })),
          durationSeconds: r * t,
          mode: e,
          optionCount: n,
          resultTokenIds: f,
          selectionCount: r,
          selectionOrderTokenIds: d,
          signature: `${e}:${n}:${r}:${d.join(`-`)}`,
        };
      }),
      (u = (e, a) => {
        let o = Math.min(
            Math.max(Number.isFinite(a) ? a : 0, 0),
            e.durationSeconds,
          ),
          s = o === e.durationSeconds,
          l = s
            ? e.draws.length - 1
            : Math.min(Math.floor(o / t), e.draws.length - 1),
          u = s ? 1 : (o - l * t) / t,
          d = (u - r) / 0.49999999999999994,
          f = c(Math.min(Math.max(d, 0), 1)),
          p =
            u < n
              ? `available`
              : u < r
                ? `selected`
                : u < i
                  ? `moving`
                  : `placed`;
        return {
          activeDraw: e.draws[l],
          activeDrawIndex: l,
          movementProgress: f,
          phase: p,
          settledDrawCount: l + +(p === `placed`),
        };
      }),
      (d = (e, t, n) =>
        n
          ? e ** t
          : Array.from({ length: t }, (t, n) => e - n).reduce(
              (e, t) => e * t,
              1,
            )),
      (f = (e, t) => {
        let n = Math.min(t, e - t),
          r = 1;
        for (let t = 1; t <= n; t += 1) r = (r * (e - n + t)) / t;
        return Math.round(r);
      }));
  }))();
}
export { p as a, u as i, d as n, f as r, l as t };
//# sourceMappingURL=model-e47d7e4cfcac.js.map
