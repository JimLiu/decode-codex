import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `THREE_SET_INCLUSION_EXCLUSION`),
      (n = `three-set-inclusion-exclusion-v1`),
      (r = `|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|`),
      (i = {
        setACount: { kind: `integer`, defaultValue: 21, min: 12, max: 30 },
        setBCount: { kind: `integer`, defaultValue: 21, min: 12, max: 30 },
        setCCount: { kind: `integer`, defaultValue: 18, min: 12, max: 30 },
      }),
      (a = {
        type: t,
        version: 1,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (o(),
      (s = { min: 1, max: 3, defaultValue: 1 }),
      (c = {
        a: a.parameters.setACount,
        b: a.parameters.setBCount,
        c: a.parameters.setCCount,
      }),
      (l = { abOnly: 4, acOnly: 3, bcOnly: 5, abc: 2 }),
      (u = {
        ab: l.abOnly + l.abc,
        ac: l.acOnly + l.abc,
        bc: l.bcOnly + l.abc,
        abc: l.abc,
      }),
      (d = {
        1: {
          aOnly: 1,
          bOnly: 1,
          cOnly: 1,
          abOnly: 2,
          acOnly: 2,
          bcOnly: 2,
          abc: 3,
        },
        2: {
          aOnly: 1,
          bOnly: 1,
          cOnly: 1,
          abOnly: 1,
          acOnly: 1,
          bcOnly: 1,
          abc: 0,
        },
        3: {
          aOnly: 1,
          bOnly: 1,
          cOnly: 1,
          abOnly: 1,
          acOnly: 1,
          bcOnly: 1,
          abc: 1,
        },
      }),
      (f = (e) =>
        Number.isFinite(e)
          ? Math.min(s.max, Math.max(s.min, Math.round(e ?? s.defaultValue)))
          : s.defaultValue),
      (p = (e) => {
        let t = (e, t) =>
          typeof e != `number` || !Number.isFinite(e)
            ? t.defaultValue
            : Math.min(t.max, Math.max(t.min, Math.round(e)));
        return {
          setACount: t(e.setACount, c.a),
          setBCount: t(e.setBCount, c.b),
          setCCount: t(e.setCCount, c.c),
          step: f(e.step),
        };
      }),
      (m = (e) => d[e]),
      (h = (e) => {
        let t = p(e),
          n = { a: t.setACount, b: t.setBCount, c: t.setCCount },
          r = {
            aOnly: n.a - l.abOnly - l.acOnly - l.abc,
            bOnly: n.b - l.abOnly - l.bcOnly - l.abc,
            cOnly: n.c - l.acOnly - l.bcOnly - l.abc,
            ...l,
          },
          i = Object.values(r).reduce((e, t) => e + t, 0),
          a = n.a + n.b + n.c,
          o = u.ab + u.ac + u.bc,
          s;
        switch (t.step) {
          case 1:
            s = a;
            break;
          case 2:
            s = a - o;
            break;
          case 3:
            s = i;
        }
        return {
          values: t,
          step: t.step,
          setCounts: n,
          atomicCounts: r,
          intersectionCounts: u,
          unionCount: i,
          runningTotal: s,
          multiplicities: m(t.step),
        };
      }));
  }))();
}
export { o as a, f as i, h as n, a as o, g as r, s as t };
//# sourceMappingURL=model-92f4db76ba27.js.map
