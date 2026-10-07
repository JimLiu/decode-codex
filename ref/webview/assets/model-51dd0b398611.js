import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `ELECTRIC_FIELD`),
      (n = `electric-field-v2`),
      (r = `E\\propto\\frac{1}{r^2}`),
      (i = {
        polarity: {
          kind: `enum`,
          defaultValue: `positive`,
          allowedValues: [`positive`, `negative`],
        },
      }),
      (a = {
        type: t,
        version: 3,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    (o(),
      (s = {
        width: 352,
        height: 248,
        center: { x: 176, y: 128 },
        domainScale: { x: 100, y: 100 },
      }),
      (c = { minX: -1.2, maxX: 1.2, minY: -0.72, maxY: 0.72 }),
      (l = { x: 0.56, y: 0.36 }),
      (u = a.parameters.polarity),
      (d = 0.44),
      (f = (e, t, n) => Math.min(Math.max(e, t), n)),
      (p = (e, t) => (typeof e == `number` && Number.isFinite(e) ? e : t)),
      (m = (e) => typeof e == `string` && u.allowedValues.includes(e)),
      (h = (e) => (m(e) ? e : u.defaultValue)),
      (g = (e) => {
        let t = f(p(e.testX, l.x), c.minX, c.maxX),
          n = f(p(e.testY, l.y), c.minY, c.maxY),
          r = Math.hypot(t, n);
        if (r < 0.44) {
          if (r <= 2 ** -52) ((t = d), (n = 0));
          else {
            let e = d / r;
            ((t *= e), (n *= e));
          }
        }
        return { polarity: h(e.polarity), testX: t, testY: n };
      }),
      (_ = ({ bounds: e, clientX: t, clientY: n }) => {
        let r = ((t - e.left) / e.width) * s.width,
          i = ((n - e.top) / e.height) * s.height;
        return {
          testX: (r - s.center.x) / s.domainScale.x,
          testY: (s.center.y - i) / s.domainScale.y,
        };
      }),
      (v = (e) => {
        let t = g(e),
          n = Math.hypot(t.testX, t.testY),
          r = t.polarity === `positive` ? 1 : -1,
          i = 1 / n ** 2;
        return {
          safeValues: t,
          distance: n,
          relativeStrength: i,
          fieldUnitX: r * (t.testX / n),
          fieldUnitY: r * (t.testY / n),
          arrowLength: i * 9,
        };
      }),
      (y = (e, t, n) => {
        let r = g(e);
        return g({ ...r, testX: r.testX + t, testY: r.testY + n });
      }));
  }))();
}
export {
  b as a,
  o as c,
  _ as i,
  a as l,
  s as n,
  y as o,
  v as r,
  g as s,
  l as t,
};
//# sourceMappingURL=model-51dd0b398611.js.map
