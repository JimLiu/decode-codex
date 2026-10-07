import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { EJt as t, wJt as n } from "./app-shared-122c56612a72.js";
import {
  KCn as r,
  P9t as i,
  WCn as a,
  j9t as o,
} from "./app-initial-69cd8dbddec5.js";
function s(e) {
  let t =
    /^artifact-failed:(document|presentation|spreadsheet|canvas)#[0-9a-f-]+$/u.exec(
      e,
    )?.[1];
  return t === `document` ||
    t === `presentation` ||
    t === `spreadsheet` ||
    t === `canvas`
    ? t
    : null;
}
function c(e, t = 0, n = e.content.size) {
  let r = [];
  return (
    e.nodesBetween(t, n, (e, t) => {
      let n = e.marks.find((e) => e.type.name === `link`)?.attrs.href;
      if (!e.isText || e.text == null || typeof n != `string`) return;
      let i = r.at(-1);
      i?.to === t && i.href === n
        ? ((i.to += e.nodeSize), (i.text += e.text))
        : r.push({ from: t, to: t + e.nodeSize, href: n, text: e.text });
    }),
    r.flatMap(({ from: e, to: t, href: n, text: r }) => {
      let i = l(n, r);
      return i == null
        ? []
        : [{ from: e, to: t, href: n, text: r, reference: i }];
    })
  );
}
function l(e, t) {
  let n = i(e);
  if (n != null) {
    let e = t.trim(),
      r = u(e);
    return r == null ? null : { fileId: n, fileName: e, kind: r };
  }
  let r = p.exec(e),
    a = r?.[2]?.toLowerCase();
  if (
    r == null ||
    (a !== `document` && a !== `presentation` && a !== `spreadsheet`)
  )
    return null;
  let o = `Created ${a}: `,
    s = (t.startsWith(o) ? t.slice(o.length) : t).trim();
  if (u(s) !== a) return null;
  try {
    return {
      fileName: s,
      kind: a,
      relativePath: r[3] == null ? void 0 : decodeURIComponent(r[3]),
      threadId: r[1],
    };
  } catch {
    return null;
  }
}
function u(e) {
  switch (a(e)) {
    case `docx`:
      return `document`;
    case `pptx`:
      return `presentation`;
    case `xlsx`:
      return `spreadsheet`;
    case `csv`:
    case `ipynb`:
    case `pdf`:
    case `tex`:
    case `tsv`:
    case null:
      return null;
  }
}
function d(e, t) {
  return (
    t.find(
      (t) =>
        t.type === `file` && n(t.path) === e.fileName && u(t.path) === e.kind,
    ) ?? null
  );
}
var f, p;
function m() {
  return (m = e(() => {
    (r(),
      o(),
      t(),
      (f = {
        canvas: `granola_whiteboard`,
        document: `granola_document`,
        presentation: `granola_presentation`,
        spreadsheet: `granola_workbook`,
      }),
      (p =
        /^codex:\/\/threads\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\?artifact=(document|presentation|spreadsheet)(?:&path=([^&#]+))?$/iu));
  }))();
}
export { m as a, c as i, d as n, f as o, u as r, l as s, s as t };
//# sourceMappingURL=references-17fe29b0c42e.js.map
