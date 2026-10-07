import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `TCP_VS_UDP`),
      (n = `tcp-vs-udp-v1`),
      (r = {
        protocol: {
          kind: `enum`,
          defaultValue: `tcp`,
          allowedValues: [`tcp`, `udp`],
        },
        lossMode: {
          kind: `enum`,
          defaultValue: `drop_packet_3`,
          allowedValues: [`none`, `drop_packet_3`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (a(),
      (o = [1, 2, 3, 4, 5]),
      (s = i.parameters.protocol.allowedValues),
      (c = i.parameters.lossMode.allowedValues),
      (l = {
        protocol: i.parameters.protocol.defaultValue,
        lossMode: i.parameters.lossMode.defaultValue,
      }),
      (u = (e) => ({
        protocol: s.includes(e.protocol) ? e.protocol : l.protocol,
        lossMode: c.includes(e.lossMode) ? e.lossMode : l.lossMode,
      })),
      (d = (e) => {
        let t = u(e),
          n = t.lossMode === `drop_packet_3`,
          r = n && t.protocol === `tcp`;
        return {
          deliveredPacketIds: !n || r ? o : o.filter((e) => e !== 3),
          missingPacketIds: n && !r ? [3] : [],
          retransmittedPacketIds: r ? [3] : [],
          usesAcknowledgments: t.protocol === `tcp`,
          establishesConnection: t.protocol === `tcp`,
        };
      }),
      (f = (e) => {
        let t = u(e);
        return t.protocol === `tcp`
          ? t.lossMode === `drop_packet_3`
            ? 5700
            : 4300
          : 3400;
      }),
      (p = (e) => Math.min(1, Math.max(0, e))),
      (m = (e, t, n) => p((e - t) / n)),
      (h = (e, t) => (e === `tcp` ? 850 : 300) + (t - 1) * 430),
      (g = () => 3650));
  }))();
}
export {
  h as a,
  f as c,
  u as d,
  a as f,
  s as i,
  d as l,
  c as n,
  m as o,
  i as p,
  o as r,
  g as s,
  l as t,
  _ as u,
};
//# sourceMappingURL=model-a7c5b23f898c.js.map
