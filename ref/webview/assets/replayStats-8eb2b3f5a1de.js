import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  return o(e).segments_count;
}
function n(e) {
  o(e).segments_count += 1;
}
function r(e) {
  o(e).records_count += 1;
}
function i(e, t) {
  o(e).segments_total_raw_size += t;
}
function a(e) {
  return c?.get(e);
}
function o(e) {
  c ||= new Map();
  let t;
  return (
    c.has(e)
      ? (t = c.get(e))
      : ((t = {
          records_count: 0,
          segments_count: 0,
          segments_total_raw_size: 0,
        }),
        c.set(e, t),
        c.size > 1e3 && s()),
    t
  );
}
function s() {
  if (!c) return;
  let e = c.keys().next().value;
  e && c.delete(e);
}
var c;
function l() {
  return (l = e(() => {}))();
}
export { t as a, a as i, n, l as o, i as r, r as t };
//# sourceMappingURL=replayStats-8eb2b3f5a1de.js.map
