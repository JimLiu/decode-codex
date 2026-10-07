import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ht as t,
  Ez as n,
  Hdn as r,
  Ndn as i,
  Qht as a,
  Rdn as o,
  Zht as s,
  _dn as c,
  ajt as l,
  cjt as u,
  udn as d,
  wz as f,
} from "./app-shared-122c56612a72.js";
import {
  A5t as p,
  D5t as m,
  G5t as h,
  H5t as g,
  d$ as _,
  pKn as v,
  u$ as y,
  yKn as b,
} from "./app-initial-69cd8dbddec5.js";
import { n as x, t as S } from "./state-6d618be1b45d.js";
async function C({ scope: e, pageId: r, documentType: i, signal: o }) {
  let s = e.query.getData(h, r)?.metadata ?? e.get(p, r);
  if (s != null && (!s.access.can_read || s.deleted_at != null))
    throw Error(`artifact_capture_unavailable`);
  let c = i ?? (s === void 0 ? void 0 : n(s)),
    u;
  if (
    (c === `page`
      ? (u = w(e, r))
      : (c === `granola_workbook` ||
          c === `granola_presentation` ||
          c === `granola_whiteboard`) &&
        (u = await e
          .get(e.get(x, { pageId: e.get(g, r), documentType: c }))
          ?.getCurrentUpdate?.()),
    u == null)
  ) {
    let e = await l.safeGet(`/pages/{page_id}`, {
      parameters: {
        path: { page_id: r },
        query: {
          include_content: !1,
          include_document_bootstrap: !0,
          include_block_attributions: !1,
        },
      },
      signal: o,
    });
    if (
      e.metadata.page_id !== r ||
      !e.metadata.access.can_read ||
      e.metadata.deleted_at != null
    )
      throw Error(`artifact_capture_unavailable`);
    ((c = n(e.metadata)),
      e.document_bootstrap != null &&
        (u = a(e.document_bootstrap.full_state_update)));
  }
  if (
    u == null ||
    (c !== `page` &&
      c !== `granola_workbook` &&
      c !== `granola_presentation` &&
      c !== `granola_whiteboard`)
  )
    throw Error(`artifact_capture_unavailable`);
  return new TextEncoder().encode(
    JSON.stringify({ pageId: r, documentType: c, version: 1, update: t(u) }),
  );
}
function w(e, t) {
  let n = y(e, t);
  return n == null || n.isAccessRevoked || !n.getSnapshot().hasDocument
    ? null
    : v(n.document);
}
function T() {
  return (T = e(() => {
    (b(),
      d(),
      f(),
      S(),
      _(),
      m(),
      s(),
      u(),
      o({
        version: i(1),
        documentType: c([
          `page`,
          `granola_workbook`,
          `granola_presentation`,
          `granola_whiteboard`,
        ]),
        pageId: r(),
        update: r(),
      }));
  }))();
}
T();
export { C as encodeArtifactCapture };
//# sourceMappingURL=encode-decode-cf102920a5d1.js.map
