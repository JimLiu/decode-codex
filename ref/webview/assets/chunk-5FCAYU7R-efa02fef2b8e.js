import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C as t,
  S as n,
  T as r,
  b as i,
  n as a,
  o,
  u as s,
  w as c,
  x as l,
} from "./chunk-KEIR6QF5-95b0e7b7ebae.js";
function u(e = o) {
  let a = r(t(e), s),
    c = r(n({ shared: a }), i, f);
  return (a.ServiceRegistry.register(c), { shared: a, Wardley: c });
}
var d, f;
function p() {
  return (p = e(() => {
    (c(),
      (d = class extends a {
        static {
          l(this, `WardleyValueConverter`);
        }
        runCustomConverter(e, t, n) {
          switch (e.name.toUpperCase()) {
            case `LINK_LABEL`:
              return t.substring(1).trim();
            default:
              return;
          }
        }
      }),
      (f = { parser: { ValueConverter: l(() => new d(), `ValueConverter`) } }),
      l(u, `createWardleyServices`));
  }))();
}
export { u as n, p as r, f as t };
//# sourceMappingURL=chunk-5FCAYU7R-efa02fef2b8e.js.map
