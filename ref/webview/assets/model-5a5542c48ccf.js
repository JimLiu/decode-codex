import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ENDOCRINE_FEEDBACK_AXIS`),
      (n = `endocrine-feedback-axis-v1`),
      (r = {
        axis: {
          kind: `enum`,
          defaultValue: `thyroid`,
          allowedValues: [`thyroid`, `adrenal`],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      (o = i.parameters.axis),
      (s = o.allowedValues),
      (c = [`low`, `normal`, `high`]),
      (l = { min: 0, max: c.length - 1, step: 1, defaultValue: `normal` }),
      (u = o.defaultValue),
      (d = (e) => c.indexOf(e)),
      (f = (e) =>
        c[Math.min(Math.max(Math.round(e), 0), c.length - 1)] ??
        l.defaultValue),
      (p = (e) => ({
        axis: s.includes(e.axis ?? ``) ? e.axis : u,
        hormoneState: c.includes(e.hormoneState ?? ``)
          ? e.hormoneState
          : l.defaultValue,
      })),
      (m = (e) => {
        let { axis: t, hormoneState: n } = p(e),
          r =
            t === `thyroid`
              ? {
                  releasingHormone: `TRH`,
                  tropicHormone: `TSH`,
                  targetGland: `Thyroid gland`,
                  finalHormone: `T3/T4`,
                }
              : {
                  releasingHormone: `CRH`,
                  tropicHormone: `ACTH`,
                  targetGland: `Adrenal cortex`,
                  finalHormone: `Cortisol`,
                },
          i =
            n === `low`
              ? {
                  upstreamDirection: `up`,
                  feedbackDirection: `weak`,
                  upstreamLevel: 3,
                  feedbackLevel: 1,
                }
              : n === `high`
                ? {
                    upstreamDirection: `down`,
                    feedbackDirection: `strong`,
                    upstreamLevel: 1,
                    feedbackLevel: 3,
                  }
                : {
                    upstreamDirection: `normal`,
                    feedbackDirection: `normal`,
                    upstreamLevel: 2,
                    feedbackLevel: 2,
                  };
        return { axis: t, hormoneState: n, ...r, ...i };
      }));
  }))();
}
export { d as a, i as c, f as i, l as n, h as o, m as r, a as s, u as t };
//# sourceMappingURL=model-5a5542c48ccf.js.map
