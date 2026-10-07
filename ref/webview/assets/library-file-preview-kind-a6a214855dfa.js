import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  _Q as t,
  gQ as n,
  vQ as r,
  yQ as i,
} from "./app-shared-122c56612a72.js";
import { KCn as a, WCn as o } from "./app-initial-69cd8dbddec5.js";
function s(e) {
  if (l(e)) return `image`;
  if (u(e)) return `pdf`;
  if (f(e) != null) return `artifact`;
  if (d(e)) return `markdown`;
  let t = n(e.file_name);
  return t === `html` || t === `htm` || m(e) === `text/html`
    ? `html`
    : p(e)
      ? `text`
      : `unsupported`;
}
function c({ fileId: e, mimeType: t, sourceUrl: n }) {
  let r = h.exec(e)?.[1],
    i = t?.split(`;`)[0]?.trim().toLowerCase(),
    a = i == null ? void 0 : g.get(i);
  if (r == null || a == null) return null;
  let o = `https://docs.google.com/${a}/d/${r}/preview`;
  if (n == null) return o;
  if (!URL.canParse(n)) return null;
  let s = new URL(n),
    c = s.searchParams.get(`resourcekey`);
  return c == null
    ? o
    : s.origin !== `https://docs.google.com` &&
        s.origin !== `https://drive.google.com`
      ? null
      : `${o}?${new URLSearchParams({ resourcekey: c })}`;
}
function l(e) {
  let t = m(e);
  return e.library_file_category === `image` || t?.startsWith(`image/`) === !0;
}
function u(e) {
  let t = m(e);
  return (
    e.library_file_category === `pdf` ||
    t === `application/pdf` ||
    i(e.file_name)
  );
}
function d(e) {
  return r(e.file_name) || m(e) === `text/markdown`;
}
function f(e) {
  let t = m(e);
  if (t != null) {
    let e = y.get(t);
    if (e != null) return e;
  }
  let n =
    (e.file_extension == null ? null : o(`file.${e.file_extension}`)) ??
    o(e.file_name);
  switch (n) {
    case `csv`:
    case `docx`:
    case `ipynb`:
    case `pptx`:
    case `tsv`:
    case `xlsx`:
      return n;
    case `pdf`:
    case `tex`:
    case null:
      return null;
  }
}
function p(e) {
  let t = m(e);
  if (
    e.library_file_category === `text` ||
    t?.startsWith(`text/`) === !0 ||
    (t != null && v.has(t))
  )
    return !0;
  let r = n(e.file_name);
  return r != null && _.has(r);
}
function m(e) {
  return e.mime_type?.split(`;`)[0]?.trim().toLowerCase() || null;
}
var h, g, _, v, y;
function b() {
  return (b = e(() => {
    (a(),
      t(),
      (h = /^external-gdrive:file:([A-Za-z0-9_-]+)$/u),
      (g = new Map([
        [`application/vnd.google-apps.document`, `document`],
        [`application/vnd.google-apps.presentation`, `presentation`],
        [`application/vnd.google-apps.spreadsheet`, `spreadsheets`],
        [
          `application/vnd.openxmlformats-officedocument.presentationml.presentation`,
          `presentation`,
        ],
        [
          `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`,
          `spreadsheets`,
        ],
        [
          `application/vnd.openxmlformats-officedocument.wordprocessingml.document`,
          `document`,
        ],
      ])),
      (_ = new Set([
        `c`,
        `conf`,
        `cpp`,
        `css`,
        `go`,
        `h`,
        `hpp`,
        `java`,
        `js`,
        `json`,
        `jsonl`,
        `jsx`,
        `log`,
        `py`,
        `rb`,
        `rs`,
        `sh`,
        `ts`,
        `tsx`,
        `txt`,
        `xml`,
        `yaml`,
        `yml`,
      ])),
      (v = new Set([
        `application/javascript`,
        `application/json`,
        `application/ld+json`,
        `application/x-javascript`,
        `application/x-ndjson`,
        `application/xml`,
        `application/yaml`,
        `application/yml`,
        `text/javascript`,
      ])),
      (y = new Map([
        [`application/x-ipynb+json`, `ipynb`],
        [`application/vnd.ms-excel.sheet.macroenabled.12`, `xlsx`],
        [
          `application/vnd.openxmlformats-officedocument.presentationml.presentation`,
          `pptx`,
        ],
        [
          `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`,
          `xlsx`,
        ],
        [
          `application/vnd.openxmlformats-officedocument.wordprocessingml.document`,
          `docx`,
        ],
        [`text/csv`, `csv`],
        [`text/tab-separated-values`, `tsv`],
      ])));
  }))();
}
export { b as i, f as n, s as r, c as t };
//# sourceMappingURL=library-file-preview-kind-a6a214855dfa.js.map
