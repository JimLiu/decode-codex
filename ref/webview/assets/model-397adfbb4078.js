import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `POLYNOMIAL_MULTIPLICITY_INTERCEPTS`),
      (n = `polynomial-multiplicity-intercepts-v1`),
      (r = `f(x) = k(x-r_1)^{m_1}(x-r_2)^{m_2}`),
      (i = {
        rootCenter: { kind: `number`, defaultValue: 0, min: -2, max: 2 },
        rootSeparation: { kind: `number`, defaultValue: 4, min: 1, max: 4 },
        leftRootMultiplicity: {
          kind: `integer`,
          defaultValue: 2,
          min: 1,
          max: 3,
        },
        rightRootMultiplicity: {
          kind: `integer`,
          defaultValue: 3,
          min: 1,
          max: 3,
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
var s, c, l, u, d, f, p, m, h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    (o(),
      (s = a.parameters),
      (c = {
        rootCenter: { min: s.rootCenter.min, max: s.rootCenter.max, step: 0.5 },
        rootSeparation: {
          min: s.rootSeparation.min,
          max: s.rootSeparation.max,
          step: 0.5,
        },
        leftRootMultiplicity: {
          min: s.leftRootMultiplicity.min,
          max: s.leftRootMultiplicity.max,
          step: 1,
        },
        rightRootMultiplicity: {
          min: s.rightRootMultiplicity.min,
          max: s.rightRootMultiplicity.max,
          step: 1,
        },
      }),
      (l = {
        rootCenter: s.rootCenter.defaultValue,
        rootSeparation: s.rootSeparation.defaultValue,
        leftRootMultiplicity: s.leftRootMultiplicity.defaultValue,
        rightRootMultiplicity: s.rightRootMultiplicity.defaultValue,
      }),
      a.canonicalFormula,
      (u = (e, t, n) => Math.min(n, Math.max(t, e))),
      (d = (e, t, n) => (Number.isFinite(e) ? u(e, t.min, t.max) : n)),
      (f = (e, t, n) => {
        let r = c[e];
        return Number.isFinite(t) ? u(Math.round(t), r.min, r.max) : n;
      }),
      (p = (e) => ({
        rootCenter: d(e.rootCenter, c.rootCenter, l.rootCenter),
        rootSeparation: d(e.rootSeparation, c.rootSeparation, l.rootSeparation),
        leftRootMultiplicity: f(
          `leftRootMultiplicity`,
          e.leftRootMultiplicity,
          l.leftRootMultiplicity,
        ),
        rightRootMultiplicity: f(
          `rightRootMultiplicity`,
          e.rightRootMultiplicity,
          l.rightRootMultiplicity,
        ),
      })),
      (m = (e) => {
        let t = p(e),
          n = t.rootSeparation / 2;
        return { leftRoot: t.rootCenter - n, rightRoot: t.rootCenter + n };
      }),
      (h = (e, t, n) => {
        let r = p(e),
          i = m(r),
          a = Number.isFinite(n) ? n : i[t],
          o =
            t === `leftRoot`
              ? Math.min(a, i.rightRoot - c.rootSeparation.min)
              : i.leftRoot,
          s =
            t === `rightRoot`
              ? Math.max(a, i.leftRoot + c.rootSeparation.min)
              : i.rightRoot;
        return p({ ...r, rootCenter: (o + s) / 2, rootSeparation: s - o });
      }),
      (g = (e, t, n) => ({ ...p(e), [t]: f(t, n, e[t]) })),
      (_ = (e) => {
        let t = f(`leftRootMultiplicity`, e, c.leftRootMultiplicity.min);
        return t % 2 == 0 ? `touches` : t > 1 ? `flatCross` : `crosses`;
      }),
      (v = (e, t) => {
        let n = p(t),
          { leftRoot: r, rightRoot: i } = m(n);
        return (
          (e - r) ** +n.leftRootMultiplicity *
          (e - i) ** +n.rightRootMultiplicity
        );
      }),
      (y = (e) => {
        let t = p(e),
          { leftRoot: n, rightRoot: r } = m(t),
          i = 0;
        for (let e = 0; e <= 80; e += 1) {
          let a = n + ((r - n) * e) / 80;
          i = Math.max(i, Math.abs(v(a, t)));
        }
        return !Number.isFinite(i) || i <= 2 ** -52 ? 1 : u(2.7 / i, 25e-5, 24);
      }),
      (b = (e) => {
        let t = p(e);
        return `y = k * (x - a)^${t.leftRootMultiplicity} * (x - b)^${t.rightRootMultiplicity}`;
      }));
  }))();
}
export {
  m as a,
  p as c,
  o as d,
  a as f,
  _ as i,
  g as l,
  c as n,
  y as o,
  b as r,
  x as s,
  l as t,
  h as u,
};
//# sourceMappingURL=model-397adfbb4078.js.map
