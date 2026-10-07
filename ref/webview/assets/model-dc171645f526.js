import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `STRESS_STRAIN_MATERIAL_LIMITS`),
      (n = `stress-strain-material-limits-v1`),
      (r = {
        material: {
          kind: `enum`,
          defaultValue: `steel`,
          allowedValues: [`steel`, `aluminum`, `copper`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    (a(),
      (o = [
        {
          id: `steel`,
          name: `Structural steel`,
          shortName: `Steel`,
          youngsModulusGPa: 200,
          yieldStressMPa: 250,
          yieldStrain: 0.00125,
          tensileStrengthMPa: 460,
          ultimateStrain: 0.18,
          fractureStressMPa: 360,
          fractureStrain: 0.28,
          stressAxisMaxMPa: 520,
        },
        {
          id: `aluminum`,
          name: `Aluminum alloy`,
          shortName: `Aluminum`,
          youngsModulusGPa: 69,
          yieldStressMPa: 275,
          yieldStrain: 275 / 69e3,
          tensileStrengthMPa: 310,
          ultimateStrain: 0.12,
          fractureStressMPa: 240,
          fractureStrain: 0.2,
          stressAxisMaxMPa: 350,
        },
        {
          id: `copper`,
          name: `Annealed copper`,
          shortName: `Copper`,
          youngsModulusGPa: 117,
          yieldStressMPa: 70,
          yieldStrain: 70 / 117e3,
          tensileStrengthMPa: 220,
          ultimateStrain: 0.3,
          fractureStressMPa: 170,
          fractureStrain: 0.45,
          stressAxisMaxMPa: 250,
        },
      ]),
      (s = i.parameters.material),
      (c = { defaultValue: 0.42, min: 0, max: 1 }),
      (l = { material: s.defaultValue, loadProgress: c.defaultValue }),
      (u = 0.28),
      (d = (e, t, n) => Math.min(Math.max(e, t), n)),
      (f = (e) => e * e * (3 - 2 * e)),
      (p = (e) => ({
        material: s.allowedValues.includes(e.material)
          ? e.material
          : l.material,
        loadProgress: d(
          typeof e.loadProgress == `number` && Number.isFinite(e.loadProgress)
            ? e.loadProgress
            : l.loadProgress,
          c.min,
          c.max,
        ),
      })),
      (m = (e) => o.find((t) => t.id === e) ?? o[0]),
      (h = (e, t) => {
        let n = d(t, 0, e.fractureStrain);
        if (n <= e.yieldStrain) return e.youngsModulusGPa * 1e3 * n;
        if (n <= e.ultimateStrain) {
          let t = (n - e.yieldStrain) / (e.ultimateStrain - e.yieldStrain);
          return (
            e.yieldStressMPa + (e.tensileStrengthMPa - e.yieldStressMPa) * f(t)
          );
        }
        let r = (n - e.ultimateStrain) / (e.fractureStrain - e.ultimateStrain);
        return (
          e.tensileStrengthMPa +
          (e.fractureStressMPa - e.tensileStrengthMPa) * f(r)
        );
      }),
      (g = (e, t) => {
        let n = d(t, 0, 1);
        return n <= 0.28
          ? e.yieldStrain * (n / u)
          : e.yieldStrain +
              (e.fractureStrain - e.yieldStrain) * ((n - u) / 0.72);
      }),
      (_ = (e, t) => {
        let n = d(t, 0, e.fractureStrain);
        return n <= e.yieldStrain
          ? u * (n / Math.max(e.yieldStrain, 1e-9))
          : u +
              0.72 * ((n - e.yieldStrain) / (e.fractureStrain - e.yieldStrain));
      }),
      (v = (e, t) => d(t / e.fractureStrain, 0, 1)),
      (y = (e, t) => {
        let n = d(t, 0, 1);
        return _(e, n * e.fractureStrain);
      }),
      (b = (e, t) =>
        t >= e.fractureStrain * 0.995
          ? `fracture`
          : t <= e.yieldStrain
            ? `elastic`
            : t <= e.ultimateStrain
              ? `plastic`
              : `necking`));
  }))();
}
export {
  m as a,
  x as c,
  p as d,
  v as f,
  s as i,
  y as l,
  i as m,
  c as n,
  h as o,
  a as p,
  o as r,
  b as s,
  l as t,
  g as u,
};
//# sourceMappingURL=model-dc171645f526.js.map
