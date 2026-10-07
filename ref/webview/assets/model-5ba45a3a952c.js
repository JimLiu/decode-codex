import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `PRIMARY_VS_SECONDARY_POLLUTANTS`),
      (n = `primary-vs-secondary-pollutants-v3`),
      (r = {
        initial_pathway: {
          kind: `enum`,
          defaultValue: `photochemical-smog`,
          allowedValues: [`photochemical-smog`, `secondary-particles`],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (a(),
      (o = i.parameters.initial_pathway),
      (s = o.allowedValues),
      (c = {
        min: 0,
        max: s.length - 1,
        step: 1,
        defaultValue: o.defaultValue,
      }),
      (l = (e) => Math.max(0, s.indexOf(e))),
      (u = (e) =>
        s[Math.min(Math.max(Math.round(e), 0), s.length - 1)] ??
        c.defaultValue),
      (d = (e) => ({
        initial_pathway: s.includes(e.initial_pathway ?? ``)
          ? e.initial_pathway
          : c.defaultValue,
      })),
      (f = (e, t) =>
        t === `photochemical-smog`
          ? e.formatMessage({
              id: `learningBlock.primaryVsSecondaryPollutants.caption.smog`,
              defaultMessage: `Nitrogen oxides and VOCs are emitted first; sunlight helps form ground-level ozone later`,
            })
          : e.formatMessage({
              id: `learningBlock.primaryVsSecondaryPollutants.caption.particles`,
              defaultMessage: `Emitted gases form secondary particles; some particles are emitted directly`,
            })),
      (p = (e, t) =>
        t === `photochemical-smog`
          ? e.formatMessage({
              id: `learningBlock.primaryVsSecondaryPollutants.visualizationAria.smog`,
              defaultMessage: `Natural, stationary, and mobile sources emit primary pollutants. The highlighted nitrogen oxides and volatile organic compounds react in sunlight to form ground-level ozone, a secondary pollutant. Carbon monoxide, sulfur dioxide, and directly emitted particles remain examples of primary pollution.`,
            })
          : e.formatMessage({
              id: `learningBlock.primaryVsSecondaryPollutants.visualizationAria.particles`,
              defaultMessage: `Natural, stationary, and mobile sources emit primary pollutants. The highlighted sulfur dioxide, nitrogen oxides, and volatile organic compounds undergo atmospheric reactions that form sulfate, nitrate, and organic particles, which are secondary pollutants. Some particles are also emitted directly.`,
            })));
  }))();
}
export {
  p as a,
  a as c,
  f as i,
  i as l,
  u as n,
  m as o,
  l as r,
  d as s,
  c as t,
};
//# sourceMappingURL=model-5ba45a3a952c.js.map
