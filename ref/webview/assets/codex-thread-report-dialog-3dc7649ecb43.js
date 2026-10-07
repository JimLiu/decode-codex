import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  Nin as r,
  Oin as i,
  cjt as a,
  eln as o,
  sfn as s,
  sjt as c,
} from "./app-shared-122c56612a72.js";
import { n as l, t as u } from "./report-dialog-4e05cdbf5f1f.js";
function d(e) {
  let t = (0, g.c)(37),
    {
      onBackToFeedback: n,
      onClose: r,
      onCloseAutoFocus: i,
      reportRequest: a,
      adReport: o,
      chatGptMessageId: s,
      reportEntityType: c,
      reportReasonsEntityType: l,
      productArea: d,
      successBody: y,
      threadId: b,
      title: x,
      connectorId: S,
      contentClassName: C,
    } = e,
    w = c === `connector` ? S : b,
    T = l ?? c,
    E;
  t[0] !== o || t[1] !== n || t[2] !== r
    ? ((E =
        n == null
          ? void 0
          : () => {
              (o ?? r(), n());
            }),
      (t[0] = o),
      (t[1] = n),
      (t[2] = r),
      (t[3] = E))
    : (E = t[3]);
  let D;
  t[4] !== o?.queryKey || t[5] !== T
    ? ((D = o?.queryKey ?? [v, T]),
      (t[4] = o?.queryKey),
      (t[5] = T),
      (t[6] = D))
    : (D = t[6]);
  let O;
  t[7] !== o || t[8] !== T || t[9] !== a
    ? ((O =
        o == null
          ? () => m(T, a)
          : (e) => {
              let { signal: t } = e;
              return o.loadReasons(t);
            }),
      (t[7] = o),
      (t[8] = T),
      (t[9] = a),
      (t[10] = O))
    : (O = t[10]);
  let k = o == null ? void 0 : 0,
    A = o != null,
    j = o != null,
    M = o == null ? void 0 : `chatgpt`,
    N;
  t[11] !== o ||
  t[12] !== s ||
  t[13] !== d ||
  t[14] !== c ||
  t[15] !== w ||
  t[16] !== a
    ? ((N = (e) => {
        let { reason: t, details: n, additionalFields: r } = e;
        return o == null
          ? h(
              { details: n, entityType: c, reasonId: t.id, threadId: w },
              a,
              s,
              d,
            )
          : o.submit({ id: t.id, details: n || void 0 }, r);
      }),
      (t[11] = o),
      (t[12] = s),
      (t[13] = d),
      (t[14] = c),
      (t[15] = w),
      (t[16] = a),
      (t[17] = N))
    : (N = t[17]);
  let P = a == null ? void 0 : p,
    F;
  t[18] !== o?.title || t[19] !== c || t[20] !== x
    ? ((F = o?.title ?? (0, _.jsx)(f, { reportEntityType: c, title: x })),
      (t[18] = o?.title),
      (t[19] = c),
      (t[20] = x),
      (t[21] = F))
    : (F = t[21]);
  let I;
  return (
    t[22] !== C ||
    t[23] !== r ||
    t[24] !== i ||
    t[25] !== y ||
    t[26] !== E ||
    t[27] !== F ||
    t[28] !== D ||
    t[29] !== O ||
    t[30] !== k ||
    t[31] !== A ||
    t[32] !== j ||
    t[33] !== M ||
    t[34] !== N ||
    t[35] !== P
      ? ((I = (0, _.jsx)(u, {
          onBack: E,
          onClose: r,
          onCloseAutoFocus: i,
          queryKey: D,
          loadReasons: O,
          gcTime: k,
          includeServerFields: A,
          preventCloseWhileSubmitting: j,
          dialogVariant: M,
          contentClassName: C,
          submitReport: N,
          openExternalForm: P,
          successBody: y,
          title: F,
        })),
        (t[22] = C),
        (t[23] = r),
        (t[24] = i),
        (t[25] = y),
        (t[26] = E),
        (t[27] = F),
        (t[28] = D),
        (t[29] = O),
        (t[30] = k),
        (t[31] = A),
        (t[32] = j),
        (t[33] = M),
        (t[34] = N),
        (t[35] = P),
        (t[36] = I))
      : (I = t[36]),
    I
  );
}
function f(e) {
  let t = (0, g.c)(5),
    { reportEntityType: n, title: i } = e;
  if (i != null) {
    let e;
    return (
      t[0] === i
        ? (e = t[1])
        : ((e = (0, _.jsx)(_.Fragment, { children: i })),
          (t[0] = i),
          (t[1] = e)),
      e
    );
  }
  if (n === `share_link`) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, _.jsx)(r, {
            id: `codexThreadReportDialog.sharedConversationTitle`,
            defaultMessage: `Report a conversation`,
            description: `Title for the modal where users report a shared ChatGPT conversation for safety or legal reasons`,
          })),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  if (n === `connector`) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, _.jsx)(r, {
            id: `codexThreadReportDialog.connectorTitle`,
            defaultMessage: `Report app`,
            description: `Title for the dialog used to report a connected app for safety or legal reasons`,
          })),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  let a;
  return (
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, _.jsx)(r, {
          id: `codexThreadReportDialog.title`,
          defaultMessage: `Report response`,
          description: `Title for the modal where users report a Codex response for safety or legal reasons`,
        })),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
function p(e) {
  if (!/^https:\/\//i.test(e)) return;
  let t = document.createElement(`a`);
  ((t.href = e),
    (t.target = `_blank`),
    (t.rel = `noopener noreferrer`),
    t.click());
}
async function m(e, n) {
  if (n != null) {
    let t = await n(`/report_flow/reasons/${e}`);
    if (!t.ok) throw Error(`Could not load reporting options`);
    return await t.json();
  }
  return t.safeGet(`/report_flow/reasons/{entity_type}`, {
    parameters: { path: { entity_type: e } },
    additionalHeaders: c(),
  });
}
async function h(
  { details: e, entityType: n, reasonId: r, threadId: i },
  a,
  o,
  s,
) {
  let l = {
    entity_id: i,
    entity_type: n,
    additional_fields_values:
      n === `project` || n === `share_link` ? {} : void 0,
    product_area:
      s ??
      (n === `conversation` ||
      n === `connector` ||
      n === `project` ||
      n === `share_link`
        ? `1p`
        : `codex`),
    reason: e.length === 0 ? { id: r } : { id: r, details: e },
  };
  if (a != null) {
    if (
      !(
        await a(`/report_flow/report`, {
          method: `POST`,
          headers: { "Content-Type": `application/json` },
          body: JSON.stringify(l),
        })
      ).ok
    )
      throw Error(`Could not submit report`);
    return;
  }
  await t.safePost(`/report_flow/report`, {
    requestBody: l,
    additionalHeaders: {
      ...c(),
      ...(o == null ? {} : { "chatgpt-conv-message-id": o }),
    },
  });
}
var g, _, v;
function y() {
  return (y = e(() => {
    ((g = s()),
      i(),
      n(),
      l(),
      a(),
      (_ = o()),
      (v = `codex-thread-report-reasons`));
  }))();
}
export { y as n, d as t };
//# sourceMappingURL=codex-thread-report-dialog-3dc7649ecb43.js.map
