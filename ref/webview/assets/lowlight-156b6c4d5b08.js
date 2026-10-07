import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { P9t as t, j9t as n } from "./app-shared-122c56612a72.js";
function r(e, t, n) {
  for (let r of t.children) n = i(e, r, n);
}
function i(e, t, r) {
  if (t.type === `element`) {
    let i = r + a(t),
      { className: o, ...s } = t.properties || {};
    return (
      e.push(
        n.inline(r, i, {
          class: o ? (Array.isArray(o) ? o.join(` `) : String(o)) : void 0,
          ...s,
          nodeName: t.tagName,
        }),
      ),
      i
    );
  }
  return t.type === `text` ? r + t.value.length : r;
}
function a(e) {
  let t = 0;
  for (let n of e.children) t += o(n);
  return t;
}
function o(e) {
  switch (e.type) {
    case `element`:
      return a(e);
    case `text`:
      return e.value.length;
    default:
      return 0;
  }
}
function s() {
  return (s = e(() => {
    t();
  }))();
}
function c(e) {
  return function ({ content: t, language: n, pos: i }) {
    let a = n ? e.highlight(n, t) : e.highlightAuto(t),
      o = [];
    return (r(o, a, i + 1), o);
  };
}
function l() {
  return (l = e(() => {
    s();
  }))();
}
l();
export { c as createParser };
//# sourceMappingURL=lowlight-156b6c4d5b08.js.map
