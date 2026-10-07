import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `PREDATOR_PREY_DYNAMICS`),
      (n = `predator-prey-dynamics-v1`),
      (r = {
        initial_prey_abundance: {
          kind: `number`,
          defaultValue: 1.4,
          min: 0.65,
          max: 1.4,
        },
        initial_predator_abundance: {
          kind: `number`,
          defaultValue: 0.65,
          min: 0.65,
          max: 1.4,
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (a(),
      (o = i.parameters.initial_prey_abundance),
      (s = i.parameters.initial_predator_abundance),
      (c = 20),
      (l = 500),
      (u = 2),
      (d = 1e-6),
      (f = 24),
      (p = new Map()),
      (m = { min: 0, max: c, step: 0.25, defaultValue: 4 }),
      (h = {
        initial_prey_abundance: o.defaultValue,
        initial_predator_abundance: s.defaultValue,
        startingBalance: `balanced`,
        selectedTime: m.defaultValue,
      }),
      (g = (e, t) => (typeof e == `number` && Number.isFinite(e) ? e : t)),
      (_ = (e, t, n) => Math.min(n, Math.max(t, e))),
      (v = (e) =>
        e === `balanced` || e === `prey-surge` || e === `predator-surge`),
      (y = (e) => ({
        initial_prey_abundance: _(
          g(e.initial_prey_abundance, h.initial_prey_abundance),
          o.min,
          o.max,
        ),
        initial_predator_abundance: _(
          g(e.initial_predator_abundance, h.initial_predator_abundance),
          s.min,
          s.max,
        ),
        startingBalance: v(e.startingBalance)
          ? e.startingBalance
          : h.startingBalance,
        selectedTime: _(g(e.selectedTime, h.selectedTime), m.min, m.max),
      })),
      (b = (e, t) => ({ prey: e * (1 - t), predator: t * (e - 1) })),
      (x = (e, t, n) => {
        let r = b(e, t),
          i = b(e + (r.prey * n) / 2, t + (r.predator * n) / 2),
          a = b(e + (i.prey * n) / 2, t + (i.predator * n) / 2),
          o = b(e + a.prey * n, t + a.predator * n);
        return {
          prey: e + (n * (r.prey + 2 * i.prey + 2 * a.prey + o.prey)) / 6,
          predator:
            t +
            (n * (r.predator + 2 * i.predator + 2 * a.predator + o.predator)) /
              6,
        };
      }),
      (S = (e) => (Math.abs(e) <= d ? `steady` : e > 0 ? `rising` : `falling`)),
      (C = (e) => {
        let t = [
            e.initial_prey_abundance,
            e.initial_predator_abundance,
            e.startingBalance,
          ].join(`:`),
          n = p.get(t);
        if (n) return n;
        let r =
            e.initial_prey_abundance *
            (e.startingBalance === `prey-surge` ? u : 1),
          i =
            e.initial_predator_abundance *
            (e.startingBalance === `predator-surge` ? u : 1),
          a = c / l,
          o = [],
          s = [];
        for (let e = 0; e <= l; e += 1) {
          let t = e * a;
          (o.push({ x: t, y: r }),
            s.push({ x: t, y: i }),
            e < l && ({ prey: r, predator: i } = x(r, i, a)));
        }
        let d = { preyPoints: o, predatorPoints: s };
        if ((p.set(t, d), p.size > f)) {
          let e = p.keys().next().value;
          e !== void 0 && p.delete(e);
        }
        return d;
      }),
      (w = (e) => {
        let t = y(e),
          n = C(t),
          r = (t.selectedTime / c) * l,
          i = Math.floor(r),
          a = Math.min(l, i + 1),
          o = r - i,
          s = n.preyPoints[i].y * (1 - o) + n.preyPoints[a].y * o,
          u = n.predatorPoints[i].y * (1 - o) + n.predatorPoints[a].y * o,
          d = b(s, u),
          f = S(d.prey),
          p = S(d.predator);
        return {
          values: t,
          ...n,
          prey: s,
          predator: u,
          preyDirection: f,
          predatorDirection: p,
          isEquilibrium: f === `steady` && p === `steady`,
        };
      }));
  }))();
}
export { a, T as i, m as n, i as o, w as r, h as t };
//# sourceMappingURL=model-cec47be50a46.js.map
