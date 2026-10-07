import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e, t) {
  return o.has(a(e, t));
}
function n(e, t, n) {
  let r = a(e, t),
    i = s.get(r) ?? new Set();
  return (
    i.add(n),
    s.set(r, i),
    () => {
      (i.delete(n), i.size === 0 && s.delete(r));
    }
  );
}
function r(e, t) {
  return o.get(a(e, t))?.() ?? !1;
}
function i(e, t, n) {
  let r = a(e, t);
  o.set(r, n);
  for (let e of s.get(r) ?? []) e();
  return () => {
    if (o.get(r) === n) {
      o.delete(r);
      for (let e of s.get(r) ?? []) e();
    }
  };
}
function a(e, t) {
  return `${t}\0${e}`;
}
var o, s;
function c() {
  return (c = e(() => {
    ((o = new Map()), (s = new Map()));
  }))();
}
export { n as a, i, c as n, t as r, r as t };
//# sourceMappingURL=source-annotation-host-registry-60c474ef605e.js.map
