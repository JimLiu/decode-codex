import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Ldn as t, Sdn as n, udn as r } from "./app-shared-122c56612a72.js";
import { o as i, w as a } from "./document-50c351056424.js";
function o(e) {
  return JSON.stringify(e, (e, t) =>
    t instanceof Uint8Array ? Array.from(t) : t,
  );
}
function s(e) {
  return i.fromPartial(
    JSON.parse(e, (e, t) => (e === `data` ? new Uint8Array(c.parse(t)) : t)),
  );
}
var c;
function l() {
  return (l = e(() => {
    (a(), r(), (c = n(t().int().min(0).max(255))));
  }))();
}
export { s as n, o as r, l as t };
//# sourceMappingURL=snapshot-300cc4129e5d.js.map
