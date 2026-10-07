import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BUFFER_PH_STRONG_ACID_BASE`),
      (n = `buffer-ph-strong-acid-base-v2`),
      (r = {
        netStrongAcidMinusBaseMoles: {
          kind: `number`,
          defaultValue: 0,
          min: -0.02,
          max: 0.02,
          multipleOf: 0.005,
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      (o = 0.05),
      (s = 0.05),
      (c = 4.76),
      (l = 0.005),
      (u = {
        variable: `Strong acid − base dose`,
        unit: `mol`,
        min: i.parameters.netStrongAcidMinusBaseMoles.min,
        max: i.parameters.netStrongAcidMinusBaseMoles.max,
        step: i.parameters.netStrongAcidMinusBaseMoles.multipleOf,
        defaultValue: i.parameters.netStrongAcidMinusBaseMoles.defaultValue,
      }),
      (d = (e, t, n) => Math.min(Math.max(e, t), n)),
      (f = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue,
          r = d(n, t.min, t.max),
          i = Math.round(r / t.multipleOf) * t.multipleOf,
          a = Number(i.toFixed(6));
        return Object.is(a, -0) ? 0 : a;
      }),
      (p = (e) => ({
        netStrongAcidMinusBaseMoles: f(
          e.netStrongAcidMinusBaseMoles,
          i.parameters.netStrongAcidMinusBaseMoles,
        ),
      })),
      (m = (e) => {
        let t = p(e),
          n = t.netStrongAcidMinusBaseMoles,
          r = n > 0 ? `acid` : n < 0 ? `base` : `none`,
          i = Math.abs(n),
          a = o + n,
          u = s - n,
          d = c + Math.log10(u / a),
          f =
            r === `acid`
              ? -Math.log10(i)
              : r === `base`
                ? 14 + Math.log10(i)
                : 7;
        return {
          safeValues: t,
          direction: r,
          doseMagnitudeMoles: i,
          bufferHaMoles: a,
          bufferAMinusMoles: u,
          bufferPh: d,
          bufferDeltaPh: d - c,
          waterPh: f,
          waterDeltaPh: f - 7,
          bufferHaParticleCount: Math.round(a / l),
          bufferAMinusParticleCount: Math.round(u / l),
          waterDoseParticleCount: Math.round(i / l),
        };
      }));
  }))();
}
export { p as a, h as i, u as n, a as o, m as r, i as s, c as t };
//# sourceMappingURL=model-cf55e77d3f7b.js.map
