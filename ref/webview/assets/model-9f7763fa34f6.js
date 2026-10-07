import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ALCOHOL_OXIDATION_PRODUCTS`),
      (n = `alcohol-oxidation-products-v1`),
      (r = {
        oxidationConditions: {
          kind: `enum`,
          defaultValue: `dess_martin`,
          allowedValues: [`dess_martin`, `jones_reagent`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (a(),
      (o = i.parameters.oxidationConditions),
      (s = o.allowedValues),
      (c = o.defaultValue),
      (l = (e) => (s.includes(e) ? e : c)),
      (u = (e) => ({ oxidationConditions: l(e.oxidationConditions) })),
      (d = (e) => {
        let { oxidationConditions: t } = u(e);
        return {
          primary: t === `dess_martin` ? `aldehyde` : `carboxylicAcid`,
          secondary: `ketone`,
          tertiary: `noOxidation`,
        };
      }));
  }))();
}
export { u as a, f as i, s as n, a as o, d as r, i as s, c as t };
//# sourceMappingURL=model-9f7763fa34f6.js.map
