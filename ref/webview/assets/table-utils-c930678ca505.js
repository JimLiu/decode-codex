import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bdn as t,
  Gdn as n,
  Hdn as r,
  udn as i,
} from "./app-shared-122c56612a72.js";
import { L as a, P as o } from "./chatgpt-markdown-view-fb5dea5e8060.js";
function s(e, t) {
  return typeof e == `string` && e.trim().length > 0 ? e : t;
}
function c() {
  return (c = e(() => {}))();
}
function l(e) {
  let t = s(e.xKey, f(e.data)),
    n = s(e.valueKey, p(e.data, t)),
    r = {
      chartType: e.chartType,
      data: e.data,
      nameKey: s(e.nameKey, t),
      series: d(e, n),
      valueKey: n,
      xKey: t,
    };
  return (
    e.axes != null && (r.axes = e.axes),
    e.layout === `vertical` && (r.layout = `vertical`),
    e.meta != null && (r.meta = e.meta),
    e.chartType === `line` &&
      e.xAxisScale === `linear` &&
      (r.xAxisScale = `linear`),
    r
  );
}
function u(e) {
  if (e == null) return { spec: null, invalidReason: `missing_content` };
  let t = e;
  if (typeof e == `string`)
    try {
      t = JSON.parse(e);
    } catch {
      return { spec: null, invalidReason: `invalid_json` };
    }
  let n = m.safeParse(t);
  if (!n.success) return { spec: null, invalidReason: `invalid_root_type` };
  let r = o.safeParse(n.data);
  if (r.success) return { spec: r.data, invalidReason: null };
  let i = n.data.chartType;
  return {
    spec: null,
    invalidReason:
      typeof i != `string` || i.trim().length === 0
        ? `missing_chart_type`
        : `unsupported_chart_type`,
  };
}
function d(e, t) {
  let n = e.valueFormat ?? `compact`,
    r = s(e.valuePrefix, ``),
    i = s(e.valueSuffix, ``),
    a = e.series?.map((e) => {
      let t = s(e.stack),
        a = {
          dataKey: e.dataKey,
          label: s(e.label, e.dataKey),
          valueFormat: e.valueFormat ?? n,
          valuePrefix: s(e.valuePrefix, r),
          valueSuffix: s(e.valueSuffix, i),
        };
      return (t != null && (a.stack = t), a);
    });
  return a != null && a.length > 0
    ? a
    : [
        {
          dataKey: t,
          label: t,
          valueFormat: n,
          valuePrefix: r,
          valueSuffix: i,
        },
      ];
}
function f(e) {
  let t = e[0];
  if (t == null) return `name`;
  for (let [e, n] of Object.entries(t)) if (typeof n == `string`) return e;
  return Object.keys(t)[0] ?? `name`;
}
function p(e, t) {
  let n = e[0];
  if (n == null) return `value`;
  for (let [e, r] of Object.entries(n))
    if (e !== t && typeof r == `number`) return e;
  return Object.keys(n).find((e) => e !== t) ?? `value`;
}
var m;
function h() {
  return (h = e(() => {
    (i(), a(), (m = t(r(), n())));
  }))();
}
function g(e) {
  let t = [],
    n = new Set();
  for (let r of e)
    for (let e of Object.keys(r)) n.has(e) || (n.add(e), t.push(e));
  return t;
}
function _(e) {
  if (e == null) return null;
  if (typeof e == `string` || typeof e == `number` || typeof e == `boolean`)
    return e;
  let t = JSON.stringify(e);
  return typeof t == `string` ? t : ``;
}
function v(e) {
  if (e.data.length === 0) return null;
  let t = g(e.data);
  return t.length === 0
    ? null
    : { columns: t, rows: e.data.map((e) => t.map((t) => _(e[t]))) };
}
function y(e) {
  return e == null ? `` : String(e);
}
function b(e) {
  return e.length === 0 || e === e.toUpperCase()
    ? e
    : `${e.charAt(0).toUpperCase()}${e.slice(1).toLowerCase()}`;
}
function x(e) {
  return e
    .replace(/([A-Z]+)([A-Z][a-z])/g, `$1 $2`)
    .replace(/([a-z0-9])([A-Z])/g, `$1 $2`)
    .replace(/[_./-]+/g, ` `)
    .trim()
    .split(/\s+/)
    .map(b)
    .join(` `);
}
function S(e) {
  let t = y(e)
    .replaceAll(/[\t\r\n]+/g, ` `)
    .trim();
  return typeof e == `string` && /^[=+\-@]/.test(t) ? `'${t}` : t;
}
function C(e) {
  return [e.columns.map(x), ...e.rows].map((e) => e.map(S).join(`	`)).join(`
`);
}
function w() {
  return (w = e(() => {}))();
}
export {
  w as a,
  l as c,
  c as d,
  C as i,
  h as l,
  x as n,
  y as o,
  v as r,
  u as s,
  S as t,
  s as u,
};
//# sourceMappingURL=table-utils-c930678ca505.js.map
