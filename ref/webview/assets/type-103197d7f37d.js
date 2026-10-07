import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `IPV4_SUBNETTING_CIDR`),
      (n = `ipv4-subnetting-cidr-v1`),
      (r = {
        address_octet_1: {
          kind: `integer`,
          defaultValue: 192,
          min: 128,
          max: 223,
        },
        address_octet_2: {
          kind: `integer`,
          defaultValue: 168,
          min: 128,
          max: 239,
        },
        address_octet_3: { kind: `integer`, defaultValue: 1, min: 0, max: 255 },
        address_octet_4: {
          kind: `integer`,
          defaultValue: 75,
          min: 0,
          max: 255,
        },
        prefix_length: { kind: `integer`, defaultValue: 26, min: 24, max: 30 },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
export { i as n, a as t };
//# sourceMappingURL=type-103197d7f37d.js.map
