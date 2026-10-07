import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `HASH_TABLE_COLLISIONS`),
      (n = `hash-table-collisions-v1`),
      (r = `h(k)=k\\bmod 7`),
      (i = {
        resolution_strategy: {
          kind: `enum`,
          defaultValue: `separate chaining`,
          allowedValues: [`separate chaining`, `linear probing`],
        },
      }),
      (a = {
        type: t,
        version: 2,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (o(),
      (s = [7, 8, 13, 20, 27]),
      (c =
        a.parameters.resolution_strategy.defaultValue === `linear probing`
          ? `linear probing`
          : `separate chaining`),
      (l = (e) => e % 7),
      (u = (e) => ({
        resolution_strategy:
          e.resolution_strategy === `linear probing` ||
          e.resolution_strategy === `separate chaining`
            ? e.resolution_strategy
            : c,
        step: Number.isFinite(e.step)
          ? Math.min(Math.max(Math.round(e.step ?? 0), 0), 9)
          : 0,
      })),
      (d = (e) => (e === 0 ? 0 : e <= 3 ? e : e <= 4 ? 3 : e <= 7 ? 4 : 5)),
      (f = (e) =>
        e === 0 ? null : e <= 3 ? (s[e - 1] ?? null) : e <= 5 ? 20 : 27),
      (p = (e) =>
        e === 0
          ? `mapping`
          : e <= 3
            ? `insert`
            : e === 4 || e === 6
              ? `collision`
              : e === 7
                ? `trace`
                : e === 9
                  ? `lookup`
                  : `placed`),
      (m = (e) => {
        let t = Array(7).fill(null),
          n = new Map();
        return (
          s.slice(0, e).forEach((e) => {
            let r = [],
              i = l(e);
            for (; t[i] !== null; ) (r.push(i), (i = (i + 1) % 7));
            (r.push(i), (t[i] = e), n.set(e, r));
          }),
          { paths: n, slots: t }
        );
      }),
      (h = (e) => {
        let t = u(e),
          n = d(t.step),
          r = f(t.step),
          i = p(t.step),
          a = Array.from({ length: 7 }, (e, t) =>
            s.slice(0, n).filter((e) => l(e) === t),
          ),
          { paths: o, slots: c } = m(n),
          h =
            t.resolution_strategy === `separate chaining` &&
            r !== null &&
            (i === `trace` || i === `lookup`)
              ? (a[l(r)] ?? [])
              : [],
          g = [];
        return (
          t.resolution_strategy === `linear probing` &&
            r !== null &&
            (g =
              i === `collision`
                ? [l(r)]
                : i === `trace` && r === 27
                  ? [6, 0, 1, 2]
                  : (o.get(r) ?? [])),
          {
            activeKey: r,
            chainPath: h,
            chains: a,
            comparisons:
              t.resolution_strategy === `separate chaining`
                ? r === null
                  ? 0
                  : (a[l(r)]?.length ?? 0)
                : g.length,
            homeIndex: r === null ? null : l(r),
            insertedCount: n,
            phase: i,
            probePath: g,
            slots: c,
            values: t,
          }
        );
      }),
      (g = () => ({ resolution_strategy: c, step: 8 })));
  }))();
}
export { _ as a, l as i, h as n, o, g as r, a as s, s as t };
//# sourceMappingURL=model-8a1ce53f2bd0.js.map
