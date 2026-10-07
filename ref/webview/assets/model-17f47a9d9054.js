import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `CHANGE_OF_BASIS`),
      (n = `change-of-basis-v1`),
      (r = `P_B\\mathbf{v}_B=\\mathbf{v}`),
      (i = [
        `[\\mathbf v]_{\\mathrm{std}}=P[\\mathbf v]_B`,
        `[\\mathbf v]_B=P^{-1}[\\mathbf v]_{\\mathrm{std}}`,
      ]),
      (a = {
        vectorX: { kind: `number`, defaultValue: 3, min: -5, max: 5 },
        vectorY: { kind: `number`, defaultValue: 1, min: -5, max: 5 },
        basis1X: { kind: `number`, defaultValue: 1, min: -4, max: 4 },
        basis1Y: { kind: `number`, defaultValue: 0, min: -4, max: 4 },
        basis2X: { kind: `number`, defaultValue: 0, min: -4, max: 4 },
        basis2Y: { kind: `number`, defaultValue: 1, min: -4, max: 4 },
      }),
      (o = {
        type: t,
        version: 1,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        canonicalFormulaAliases: i,
        parameters: a,
      }));
  }))();
}
var c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (s(),
      (c = 1e-9),
      (l = [-4, -3, -2, -1, 0, 1, 2, 3, 4]),
      (u = {
        min: o.parameters.basis1X.min,
        max: o.parameters.basis1X.max,
        step: 0.25,
      }),
      (d = { x: { min: -3, max: 3 }, y: { min: -2, max: 2 } }),
      (f = { xMin: -6, xMax: 6, yMin: -5.6, yMax: 5.6 }),
      (p = 2.15),
      (m = 0.25),
      (h = (e, t) => {
        let n =
            Number.isFinite(e) && Number.isFinite(t) && e > 0 && t > 0
              ? e / t
              : 1,
          r = p * Math.max(1, n),
          i = p * Math.max(1, 1 / n),
          a = Math.max(
            1,
            (Math.abs(o.parameters.vectorX.defaultValue) + m) / r,
            (Math.abs(o.parameters.vectorY.defaultValue) + m) / i,
          ),
          s = r * a,
          c = i * a;
        return { xDomain: [-s, s], yDomain: [-c, c] };
      }),
      (g = {
        vectorX: o.parameters.vectorX.defaultValue,
        vectorY: o.parameters.vectorY.defaultValue,
        basis1X: o.parameters.basis1X.defaultValue,
        basis1Y: o.parameters.basis1Y.defaultValue,
        basis2X: o.parameters.basis2X.defaultValue,
        basis2Y: o.parameters.basis2Y.defaultValue,
        gridMode: `custom`,
      }),
      (_ = (e, t, n) => Math.min(n, Math.max(t, e))),
      (v = (e, t) =>
        Number.isFinite(e) ? _(e, t.min, t.max) : t.defaultValue),
      (y = (e) => ({
        vectorX: v(e.vectorX, o.parameters.vectorX),
        vectorY: v(e.vectorY, o.parameters.vectorY),
        basis1X: v(e.basis1X, o.parameters.basis1X),
        basis1Y: v(e.basis1Y, o.parameters.basis1Y),
        basis2X: v(e.basis2X, o.parameters.basis2X),
        basis2Y: v(e.basis2Y, o.parameters.basis2Y),
        gridMode: e.gridMode === `standard` ? `standard` : `custom`,
      })),
      (b = (e, t = Math.random) => {
        let n = y(e),
          r = [];
        for (let e = d.x.min; e <= d.x.max; e += 1)
          for (let t = d.y.min; t <= d.y.max; t += 1)
            (e === 0 && t === 0) ||
              (e === n.vectorX && t === n.vectorY) ||
              r.push({ x: e, y: t });
        let i = r[Math.min(r.length - 1, Math.floor(t() * r.length))];
        return { ...n, vectorX: i.x, vectorY: i.y };
      }),
      (x = (e, t) => ({ x: e.x + t.x, y: e.y + t.y })),
      (S = (e, t) => ({ x: e.x * t, y: e.y * t })),
      (C = (e, t) => {
        let [n, r] = t,
          i = n.x * r.y - n.y * r.x,
          a = Math.max(1, Math.hypot(n.x, n.y) * Math.hypot(r.x, r.y));
        return Math.abs(i) <= c * a
          ? null
          : { x: (e.x * r.y - e.y * r.x) / i, y: (n.x * e.y - n.y * e.x) / i };
      }),
      (w = (e) => {
        let t = y(e),
          n = { x: t.vectorX, y: t.vectorY },
          r = [
            { x: t.basis1X, y: t.basis1Y },
            { x: t.basis2X, y: t.basis2Y },
          ],
          i = r[0].x * r[1].y - r[0].y * r[1].x,
          a = C(n, r);
        return {
          target: n,
          basis: r,
          determinant: i,
          coordinates: a,
          isValidBasis: a != null,
        };
      }),
      (T = (e) => {
        if (!e.coordinates) return [];
        let t = S(e.basis[0], e.coordinates.x);
        return [
          { from: { x: 0, y: 0 }, to: t },
          { from: t, to: e.target },
        ];
      }),
      (E = (e, t) => {
        let n = _(t, 0, 1),
          r = (e) => (e === 0 ? 0 : e);
        return [
          { x: r(e[0].x + (1 - e[0].x) * n), y: r(e[0].y * (1 - n)) },
          { x: r(e[1].x * (1 - n)), y: r(e[1].y + (1 - e[1].y) * n) },
        ];
      }),
      (D = (e, t, n = f) => {
        if (Math.hypot(t.x, t.y) <= c) return null;
        let r = -1 / 0,
          i = 1 / 0;
        for (let [a, o, s, l] of [
          [e.x, t.x, n.xMin, n.xMax],
          [e.y, t.y, n.yMin, n.yMax],
        ]) {
          if (Math.abs(o) <= c) {
            if (a < s || a > l) return null;
            continue;
          }
          let e = (s - a) / o,
            t = (l - a) / o;
          ((r = Math.max(r, Math.min(e, t))),
            (i = Math.min(i, Math.max(e, t))));
        }
        return r > i ? null : { from: x(e, S(t, r)), to: x(e, S(t, i)) };
      }),
      (O = (e, t = f) =>
        l.flatMap((n) =>
          [
            { family: `first`, origin: S(e[1], n), direction: e[0] },
            { family: `second`, origin: S(e[0], n), direction: e[1] },
          ].flatMap(({ family: e, origin: n, direction: r }) => {
            let i = D(n, r, t);
            return i ? [{ family: e, ...i }] : [];
          }),
        )),
      (k = (e, t, n) => {
        let r = y(e),
          i = _(n.x, u.min, u.max),
          a = _(n.y, u.min, u.max);
        return t === 0
          ? { ...r, basis1X: i, basis1Y: a, gridMode: `custom` }
          : t === 1
            ? { ...r, basis2X: i, basis2Y: a, gridMode: `custom` }
            : null;
      }));
  }))();
}
export {
  O as a,
  E as c,
  y as d,
  s as f,
  T as i,
  k as l,
  g as n,
  b as o,
  o as p,
  w as r,
  A as s,
  u as t,
  h as u,
};
//# sourceMappingURL=model-17f47a9d9054.js.map
