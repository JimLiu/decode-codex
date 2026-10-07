import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Acn as t,
  Fcn as n,
  Icn as r,
  Ksn as i,
  kcn as a,
  qsn as o,
  vcn as s,
  ycn as c,
} from "./app-shared-122c56612a72.js";
function l(e) {
  return ((e ?? m).trim().replace(g, ``).trim() || m).slice(0, h);
}
function u(e) {
  return e.replace(_, v);
}
function d(e) {
  return e
    .replace(/\u00a0/g, ` `)
    .replaceAll(
      v,
      `
`,
    )
    .replace(b, ``)
    .replace(y, ``)
    .replace(/\r/g, ``)
    .replace(
      /[ \t]+\n/g,
      `
`,
    )
    .replace(
      /\n[ \t]+/g,
      `
`,
    )
    .trim();
}
function f(e) {
  let t = x.parse(u(e)).children.find((e) => e.type === `table`);
  if (!t)
    throw Error(`Unable to build workbook: no markdown table rows found.`);
  let n = [];
  for (let e of t.children) {
    let t = e.children.map((e) => d(r(e)));
    t.every((e) => e.length === 0) || n.push(t);
  }
  return n;
}
function p(e) {
  return f(e);
}
var m, h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    (s(),
      a(),
      i(),
      n(),
      (m = `Markdown table`),
      (h = 31),
      (g = /\\|\/|\?|\*|\[|\]|:/g),
      (_ = /<br\s*\/?>/gi),
      (v = `BPS_TABLE_BR_PLACEHOLDER`),
      (y = /:{1,3}contentReference\[[^\]]+\](?:\{[^}]*\})?/g),
      (b = /\u200b/g),
      (x = c().use(t).use(o)));
  }))();
}
S();
export { p as buildTableValuesFromMarkdown, l as sanitizeSheetName };
//# sourceMappingURL=workbook-from-markdown-5f493c47568c.js.map
