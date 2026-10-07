import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e, t) {
  return e == null || t == null || !a(e, t) ? e : `"${c(n(t))}", ${e}`;
}
function n(e) {
  return `${l}${e.postscriptName}`;
}
function r(e, t) {
  return t != null && n(t) === e
    ? [t.postscriptName, t.fullName]
    : e.startsWith(l)
      ? [e.slice(15)]
      : void 0;
}
function i(e) {
  if (e == null) return;
  let t = document.createElement(`canvas`).getContext(`2d`),
    n = `Sphinx of black quartz, judge my vow 1234567890`,
    r = [`monospace`, `serif`].map((e) =>
      t == null ? 0 : ((t.font = `16px ${e}`), t.measureText(n).width),
    );
  for (let i = e; i.length > 0; ) {
    let e = s(i),
      a = o(e);
    if (((i = i.trimStart().slice(e.length + 1)), a != null)) {
      if (
        e === a &&
        (a === `-apple-system-body` ||
          a === `-apple-system` ||
          a === `BlinkMacSystemFont`)
      )
        return `system-ui`;
      if (
        (e === a &&
          /^(?:system-ui|(?:ui-)?(?:serif|sans-serif|monospace)|cursive|fantasy|math|emoji|fangsong)$/i.test(
            a,
          )) ||
        (t != null &&
          [`monospace`, `serif`].some(
            (e, i) => (
              (t.font = `16px "${c(a)}", ${e}`),
              t.measureText(n).width !== r[i]
            ),
          ))
      )
        return a;
    }
  }
  return `system-ui`;
}
function a(e, t) {
  return o(e)?.toLowerCase() === t.family.toLowerCase();
}
function o(e) {
  return e == null
    ? void 0
    : s(e)
        .replace(/^["']|["']$/g, ``)
        .replace(/\\(.)/gsu, `$1`) || void 0;
}
function s(e) {
  let t = null;
  for (let n = 0; n < e.length; n += 1) {
    let r = e[n];
    if (r === `\\`) n += 1;
    else if (t != null) r === t && (t = null);
    else if (r === `"` || r === `'`) t = r;
    else if (r === `,`) return e.slice(0, n).trim();
  }
  return e.trim();
}
function c(e) {
  return e.replaceAll(`\\`, `\\\\`).replaceAll(`"`, `\\"`);
}
var l;
function u() {
  return (u = e(() => {
    l = `Codex selected `;
  }))();
}
export {
  s as a,
  t as c,
  o as i,
  u as l,
  c as n,
  n as o,
  i as r,
  r as s,
  a as t,
};
//# sourceMappingURL=theme-font-family-483011cfdef9.js.map
