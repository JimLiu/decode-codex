import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BLOOD_CIRCULATION`),
      (n = `blood-circulation-v2`),
      (r = {
        circulation: {
          kind: `enum`,
          defaultValue: `pulmonary`,
          allowedValues: [`pulmonary`, `systemic`],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (a(),
      (o = i.parameters.circulation),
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
        circulation: s.includes(e.circulation ?? ``)
          ? e.circulation
          : c.defaultValue,
      })),
      (f = (e, t) =>
        t === `pulmonary`
          ? e.formatMessage({
              id: `learningBlock.bloodCirculation.caption.pulmonary`,
              defaultMessage: `Pulmonary circulation carries oxygen-poor blood from the right ventricle to the lungs and returns oxygen-rich blood to the left atrium.`,
            })
          : e.formatMessage({
              id: `learningBlock.bloodCirculation.caption.systemic`,
              defaultMessage: `Systemic circulation carries oxygen-rich blood from the left ventricle to body tissues and returns oxygen-poor blood to the right atrium.`,
            })),
      (p = (e, t) =>
        t === `pulmonary`
          ? e.formatMessage({
              id: `learningBlock.bloodCirculation.visualizationAriaLabel.pulmonary`,
              defaultMessage: `Pulmonary circulation is focused. Blood flows from the right ventricle through the pulmonary arteries to the lungs, then through the pulmonary veins to the left atrium. Blue indicates oxygen-poor blood; red indicates oxygen-rich blood.`,
            })
          : e.formatMessage({
              id: `learningBlock.bloodCirculation.visualizationAriaLabel.systemic`,
              defaultMessage: `Systemic circulation is focused. Blood flows from the left ventricle through the aorta and systemic arteries to body tissues, then through systemic veins and the venae cavae to the right atrium. Blue indicates oxygen-poor blood; red indicates oxygen-rich blood.`,
            })));
  }))();
}
export {
  p as a,
  a as c,
  l as i,
  i as l,
  f as n,
  m as o,
  u as r,
  d as s,
  c as t,
};
//# sourceMappingURL=model-135f4cf52f9c.js.map
