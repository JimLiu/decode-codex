import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gvt as r,
  KJt as i,
  Nin as a,
  Oin as o,
  P7t as s,
  TE as c,
  _7t as l,
  aqt as u,
  eln as d,
  f7t as f,
  m7t as p,
  nqt as m,
  sfn as h,
  wE as g,
} from "./app-shared-122c56612a72.js";
import {
  $d as _,
  Kkn as v,
  Qpn as y,
  Ubn as b,
  Wxn as x,
  ef as S,
  emn as C,
  fmn as w,
  hwn as T,
  kbn as E,
  mmn as D,
  mwn as O,
} from "./app-initial-69cd8dbddec5.js";
import {
  Kr as k,
  Qr as A,
  Xr as j,
  Yr as M,
  qr as N,
} from "./app-primary-1a9a7a89414a.js";
import { i as P, t as F } from "./entry-53a503138513.js";
import { n as I, r as L, t as R } from "./image-metadata-fdae9fd60381.js";
async function z(e, t, n, r) {
  let i = m(),
    a = () => {
      if ((r.throwIfAborted(), i !== m() || !e.get(B, t.serverConversationId)))
        throw new DOMException(`Image upload access changed`, `AbortError`);
    },
    o = () =>
      O(e.get(v, t.conversationId)?.[t.messageId]?.message?.metadata)?.[
        t.codeBlockIndex
      ]?.metadata;
  a();
  let s = await C(e, n, {
    beforeRequest: a,
    signal: r,
    storeInLibrary: !0,
    libraryPersistenceMode: `required`,
    uploadPurpose: `library`,
  });
  if ((a(), s.libraryFileId == null))
    throw Error(`Image was not saved to My Files`);
  let c = {
      asset_pointer: `${s.id.startsWith(`file_`) ? `sediment` : `file-service`}://${s.id}`,
      name: s.name,
    },
    l = o(),
    u = R(l),
    d = e.get(M, t);
  if (d == null) throw Error(`Document is unavailable`);
  let f = e.get(j, {
    conversationId: t.conversationId,
    messageId: t.messageId,
    codeBlockIndex: t.codeBlockIndex,
  });
  if (
    (f.requestSave(d, `latex`, { ...l, latex_images: [...u, c] }),
    !(await f.flushSave()))
  )
    throw Error(`Could not save the image in this document`);
  return (a(), I(t.conversationId, c));
}
var B;
function V() {
  return (V = e(() => {
    (f(),
      w(),
      i(),
      u(),
      b(),
      y(),
      x(),
      A(),
      T(),
      L(),
      k(),
      (B = s(n, (e, { get: t }) => {
        let n = t(E, e).data;
        return n != null && n.is_temporary_chat !== !0 && t(D);
      })));
  }))();
}
function H(e) {
  let r = (0, U.c)(35),
    { document: i } = e,
    o = p(n),
    s = l(M, i),
    c = l(N, i),
    u = l(B, i.serverConversationId);
  if (s == null) {
    let e;
    return (
      r[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, W.jsx)(_, {
            children: (0, W.jsx)(a, {
              id: `chatgpt.latex.sourceUnavailable`,
              defaultMessage: `This document isn’t available. Reopen it from its conversation`,
              description: `Shown when a LaTeX editor tab no longer has access to its source message.`,
            }),
          })),
          (r[0] = e))
        : (e = r[0]),
      e
    );
  }
  let d;
  r[1] !== i.codeBlockIndex || r[2] !== i.conversationId || r[3] !== i.messageId
    ? ((d = JSON.stringify([i.conversationId, i.messageId, i.codeBlockIndex])),
      (r[1] = i.codeBlockIndex),
      (r[2] = i.conversationId),
      (r[3] = i.messageId),
      (r[4] = d))
    : (d = r[4]);
  let f;
  r[5] === i.conversationId
    ? (f = r[6])
    : ((f = { kind: `chatgpt`, conversationId: i.conversationId }),
      (r[5] = i.conversationId),
      (r[6] = f));
  let m;
  r[7] !== i || r[8] !== u || r[9] !== o
    ? ((m = u ? (e, t) => z(o, i, e, t) : void 0),
      (r[7] = i),
      (r[8] = u),
      (r[9] = o),
      (r[10] = m))
    : (m = r[10]);
  let h;
  r[11] !== i || r[12] !== o
    ? ((h = () => o.set(N, i, null)), (r[11] = i), (r[12] = o), (r[13] = h))
    : (h = r[13]);
  let g;
  r[14] !== i.codeBlockIndex ||
  r[15] !== i.conversationId ||
  r[16] !== i.messageId ||
  r[17] !== o
    ? ((g = (e) => {
        o.get(j, {
          conversationId: i.conversationId,
          messageId: i.messageId,
          codeBlockIndex: i.codeBlockIndex,
        }).requestSave(e, `latex`);
      }),
      (r[14] = i.codeBlockIndex),
      (r[15] = i.conversationId),
      (r[16] = i.messageId),
      (r[17] = o),
      (r[18] = g))
    : (g = r[18]);
  let v;
  r[19] !== i.codeBlockIndex ||
  r[20] !== i.conversationId ||
  r[21] !== i.messageId ||
  r[22] !== i.serverConversationId ||
  r[23] !== o
    ? ((v = async (e, n) => {
        if (
          !(await o
            .get(j, {
              conversationId: i.conversationId,
              messageId: i.messageId,
              codeBlockIndex: i.codeBlockIndex,
            })
            .flushSave())
        )
          throw Error(
            `Could not save the document before requesting a revision`,
          );
        let r = (
          await t.safePost(`/conversation/message/code-blocks/magic-edit`, {
            requestBody: {
              conversation_id: i.serverConversationId,
              end_index: e.length,
              instruction: n,
              language: `latex`,
              marked_block_body_markdown: `<|magic_edit_start|>${e}<|magic_edit_end|>`,
              mode: `edit`,
              num_variations: 1,
              start_index: 0,
            },
          })
        ).choices[0];
        if (r == null || r.trim() === ``)
          throw Error(`No document revision returned`);
        return r;
      }),
      (r[19] = i.codeBlockIndex),
      (r[20] = i.conversationId),
      (r[21] = i.messageId),
      (r[22] = i.serverConversationId),
      (r[23] = o),
      (r[24] = v))
    : (v = r[24]);
  let y;
  return (
    r[25] !== s ||
    r[26] !== i.title ||
    r[27] !== c ||
    r[28] !== d ||
    r[29] !== f ||
    r[30] !== m ||
    r[31] !== h ||
    r[32] !== g ||
    r[33] !== v
      ? ((y = (0, W.jsx)(
          G,
          {
            code: s,
            imageContext: f,
            title: i.title,
            proposal: c,
            onUploadImage: m,
            onDismissProposal: h,
            onChange: g,
            onRequestEdit: v,
          },
          d,
        )),
        (r[25] = s),
        (r[26] = i.title),
        (r[27] = c),
        (r[28] = d),
        (r[29] = f),
        (r[30] = m),
        (r[31] = h),
        (r[32] = g),
        (r[33] = v),
        (r[34] = y))
      : (y = r[34]),
    y
  );
}
var U, W, G;
function K() {
  return (K = e(() => {
    ((U = h()),
      F(),
      f(),
      o(),
      S(),
      g(),
      i(),
      r(),
      A(),
      V(),
      k(),
      (W = d()),
      (G = c(P)));
  }))();
}
K();
export { H as LatexDocumentTab };
//# sourceMappingURL=tab-d99307a6ec33.js.map
