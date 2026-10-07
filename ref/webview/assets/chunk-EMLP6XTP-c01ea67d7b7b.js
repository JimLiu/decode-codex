import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C as t,
  S as n,
  T as r,
  d as i,
  i as a,
  o,
  t as s,
  u as c,
  w as l,
  x as u,
} from "./chunk-KEIR6QF5-95b0e7b7ebae.js";
function d(e = o) {
  let a = r(t(e), c),
    s = r(n({ shared: a }), i, p);
  return (a.ServiceRegistry.register(s), { shared: a, Packet: s });
}
var f, p;
function m() {
  return (m = e(() => {
    (l(),
      (f = class extends s {
        static {
          u(this, `PacketTokenBuilder`);
        }
        constructor() {
          super([`packet`]);
        }
      }),
      (p = {
        parser: {
          TokenBuilder: u(() => new f(), `TokenBuilder`),
          ValueConverter: u(() => new a(), `ValueConverter`),
        },
      }),
      u(d, `createPacketServices`));
  }))();
}
export { d as n, m as r, p as t };
//# sourceMappingURL=chunk-EMLP6XTP-c01ea67d7b7b.js.map
