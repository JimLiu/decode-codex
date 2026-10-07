import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `MENSTRUAL_CYCLE_FERTILIZATION`),
      (n = `menstrual-cycle-fertilization-v2`),
      (r = {
        day: { kind: `integer`, defaultValue: 1, min: 1, max: 28 },
        outcome: {
          kind: `enum`,
          defaultValue: `noImplantation`,
          allowedValues: [`noImplantation`, `successfulImplantation`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    (a(),
      (o = 21.5),
      ({ day: s, outcome: c } = i.parameters),
      (l = { min: s.min, max: s.max, step: 1, defaultValue: s.defaultValue }),
      (u = c.allowedValues),
      (d = { day: l.defaultValue, outcome: c.defaultValue }),
      (f = (e, t, n) => (Number.isFinite(e) ? Math.min(Math.max(e, t), n) : t)),
      (p = (e, t, n) => Math.exp(-0.5 * ((e - t) / n) ** 2)),
      (m = (e, t, n) => {
        let r = f((n - e) / (t - e), 0, 1);
        return r * r * (3 - 2 * r);
      }),
      (h = (e) => ({
        day: Math.round(f(e.day ?? l.defaultValue, l.min, l.max)),
        outcome: u.includes(e.outcome) ? e.outcome : d.outcome,
      })),
      (g = (e) =>
        e <= 5
          ? `menstrual`
          : e <= 13
            ? `proliferative`
            : e === 14
              ? `ovulation`
              : `secretory`),
      (_ = (e, t) =>
        e <= 5
          ? `earlyFollicle`
          : e <= 10
            ? `growingFollicle`
            : e <= 13
              ? `matureFollicle`
              : e === 14
                ? `ovulation`
                : e <= 23
                  ? `corpusLuteum`
                  : t
                    ? `maintainedCorpusLuteum`
                    : `regressingCorpusLuteum`),
      (v = (e, t) =>
        e <= 5
          ? `shedding`
          : e <= 14
            ? `rebuilding`
            : t && e > 21.5
              ? `maintained`
              : !t && e >= 24
                ? `breakingDown`
                : `secretory`),
      (y = (e, t) =>
        e <= 5
          ? 8.2 - ((e - 1) / 4) * 5.4
          : e <= 14
            ? 2.8 + ((e - 5) / 9) * 4.7
            : e <= 23
              ? 7.5 + ((e - 14) / 9) * 3.5
              : t
                ? 11 + 0.25 * m(23, 28, e)
                : 11 - 5.5 * m(23, 28, e)),
      (b = (e, t) => {
        let n = t && e > 21.5 ? m(o, 28, e) : 0,
          r = t ? 1 : 1 - 0.9 * m(23, 28, e),
          i = m(13, 16, e);
        return {
          lh: f(7 + 86 * p(e, 14, 0.82), 0, 100),
          estrogen: f(
            9 + 63 * p(e, 12.2, 3.1) + 31 * p(e, 20.5, 3.5) * r + 23 * n,
            0,
            100,
          ),
          progesterone: f(4 + 72 * p(e, 21.2, 4.5) * i * r + 53 * n, 0, 100),
          hcg: t && e > 21.5 ? f(90 * m(o, 28, e), 0, 100) : 0,
        };
      }),
      (x = (e) => {
        let t = h(e),
          n = t.outcome === `successfulImplantation`;
        return {
          ...t,
          implantationSucceeded: n,
          phase: g(t.day),
          ovarianState: _(t.day, n),
          liningState: v(t.day, n),
          liningThickness: y(t.day, n),
          hormones: b(t.day, n),
        };
      }));
  }))();
}
export {
  y as a,
  h as c,
  x as i,
  a as l,
  d as n,
  b as o,
  o as r,
  S as s,
  l as t,
  i as u,
};
//# sourceMappingURL=model-6d9c94a4186b.js.map
