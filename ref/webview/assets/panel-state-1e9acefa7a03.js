import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  L7t as r,
  P7t as i,
  f7t as a,
} from "./app-shared-122c56612a72.js";
function o(e, t, n) {
  e.set(p, t, () => ({ accessory: n, phase: `open` }));
}
function s(e, t, n) {
  let r = e.get(p, t);
  r?.accessory === n &&
    r.phase === `open` &&
    e.set(p, t, () => ({ accessory: n, phase: `closing` }));
}
function c(e, t, n) {
  let r = e.get(p, t);
  r?.accessory === n && r.phase === `closing` && e.set(p, t, null);
}
function l(e, t, n) {
  e.get(p, t)?.accessory === n && e.set(p, t, null);
}
function u(e) {
  return `artifact:${e}`;
}
function d(e) {
  return e.identity.type === `library`
    ? f(e.identity.libraryFileId)
    : `file:${e.identity.fileId}`;
}
function f(e) {
  return `library:${e}`;
}
var p, m, h;
function g() {
  return (g = e(() => {
    (a(),
      n(),
      (p = r(t, (e) => null, void 0, { autoDispose: !0 })),
      (m = i(t, (e, { get: t }) => {
        let n = t(p, e);
        return n?.accessory === `version-history` ? n : null;
      })),
      (h = r(t, (e) => null, void 0, { autoDispose: !0 })));
  }))();
}
export {
  s as a,
  d as c,
  o as d,
  l as i,
  f as l,
  m as n,
  c as o,
  h as r,
  u as s,
  p as t,
  g as u,
};
//# sourceMappingURL=panel-state-1e9acefa7a03.js.map
