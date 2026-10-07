import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { fCn as t, oCn as n } from "./app-initial-69cd8dbddec5.js";
function r(e) {
  let t = new Map();
  for (let r of e) {
    if (r.location.domain !== `conversation`) continue;
    let e = n(r.location.turnKey, r.location.unitId),
      i = t.get(e) ?? [];
    (i.push(r), t.set(e, i));
  }
  return t;
}
function i(e) {
  let t = new Map();
  for (let n of e) {
    if (n.location.domain !== `diff`) continue;
    let e = t.get(n.location.path) ?? [];
    (e.push(n), t.set(n.location.path, e));
  }
  return t;
}
function a() {
  return (a = e(() => {
    t();
  }))();
}
export { i as n, a as r, r as t };
//# sourceMappingURL=highlight-selectors-8282d4c61f8a.js.map
