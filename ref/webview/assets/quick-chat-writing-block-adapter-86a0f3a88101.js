import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $St as n,
  Bvt as r,
  GJt as i,
  Gvt as a,
  Hcn as o,
  KJt as s,
  KSt as c,
  L7t as l,
  ME as u,
  Nin as d,
  Oin as f,
  PE as p,
  RSt as m,
  Rin as ee,
  UPt as h,
  Ucn as te,
  WSt as g,
  YPt as ne,
  ZRt as _,
  _7t as v,
  cE as y,
  cfn as b,
  eln as x,
  f7t as S,
  i6 as re,
  ikt as C,
  jjt as w,
  k7t as ie,
  kjt as ae,
  lE as T,
  lkt as E,
  m7t as oe,
  mkt as D,
  sfn as O,
  skt as se,
  vtt as k,
  y7t as ce,
} from "./app-shared-122c56612a72.js";
import {
  $6t as A,
  A as le,
  Akn as ue,
  D as de,
  DSn as fe,
  GEn as pe,
  HAt as me,
  JEn as he,
  KEn as ge,
  Kf as _e,
  Kkn as ve,
  O as ye,
  T1 as be,
  UAt as xe,
  Ucn as Se,
  VAt as Ce,
  WAt as j,
  WEn as we,
  Wxn as M,
  XEn as Te,
  _1 as N,
  aDn as Ee,
  c2 as De,
  cDn as Oe,
  jcn as ke,
  k as Ae,
  l2 as je,
  mln as Me,
  mo as Ne,
  p8t as Pe,
  po as Fe,
  qf as Ie,
  s2 as Le,
  u2 as P,
  v1 as F,
  vln as Re,
  zkn as ze,
} from "./app-initial-69cd8dbddec5.js";
import {
  bc as Be,
  ca as Ve,
  da as He,
  ec as Ue,
  fc as I,
  la as We,
  pc as Ge,
  tc as Ke,
  ua as qe,
  vc as Je,
  yc as Ye,
} from "./app-primary-1a9a7a89414a.js";
import {
  i as L,
  r as Xe,
} from "./writing-block-markdown-editor-1e3393b3a69b.js";
import {
  a as Ze,
  i as Qe,
  n as R,
  r as $e,
  t as et,
} from "./editable-writing-block-ddbe880393a5.js";
import {
  n as tt,
  t as z,
} from "./writing-block-app-capabilities-9cc11163cc68.js";
import {
  n as nt,
  t as rt,
} from "./writing-block-editor-styles-90146127a9c9.js";
import { i as it, n as B } from "./writing-block-surface-e355e6d61607.js";
import {
  a as at,
  i as V,
  n as ot,
  t as st,
} from "./writing-block-directive-renderer-5b6bccdff7b3.js";
import {
  i as ct,
  n as lt,
  r as ut,
  t as dt,
} from "./writing-block-8689b7e0605f.js";
import {
  a as ft,
  i as pt,
  n as mt,
  o as ht,
  r as gt,
  t as _t,
} from "./writing-block-content-update-9701ddd686f3.js";
async function vt(
  e,
  {
    blockId: t,
    conversationId: n,
    messageId: i,
    serverConversationId: a,
    writingBlock: o,
  },
) {
  await Je(e, n);
  let s = await r.safePost(`/writing-blocks/library`, {
    requestBody: {
      conversation_id: a,
      message_id: i,
      id: t,
      index: String(o.index),
      writing_block: {
        content: o.content,
        id: t,
        index: String(o.index),
        metadata: o.metadata,
        title: o.title ?? N(o.content),
        variant: o.variant,
      },
    },
  });
  return s.library_file_id?.trim()
    ? (fe({
        scope: e,
        blockId: t,
        conversationId: n,
        messageId: i,
        fallbackWritingBlock: o,
        update: { content: o.content, library_file_id: s.library_file_id },
      }),
      await U(e),
      H(e, s.library_file_id, s.library_file_name).catch(() => void 0),
      !0)
    : !1;
}
async function H(e, t, n, i) {
  let a = () =>
      i == null || (e.get(C) === i.accountId && e.get(E) === i.userId),
    o;
  for (let s = 0; s < 60; s += 1) {
    if (!a()) return;
    let s = await r.safeGet(`/files/library/nodes`, {
      parameters: { query: { q: n, cursor: o } },
      additionalHeaders:
        i == null ? void 0 : { "ChatGPT-Account-ID": i.accountId },
    });
    if (!a()) return;
    let c = s.items.find((e) => e.id === t);
    if (c?.state === `ready`) {
      await U(e, i);
      return;
    }
    if (c?.state === `failed`) return;
    ((o = c == null ? (s.cursor ?? void 0) : void 0),
      o ?? (await new Promise((e) => setTimeout(e, 2e3))));
  }
}
async function U(e, t) {
  let n =
    t == null
      ? [[`library-api`], [`appgen-library-cloud-files`]]
      : [
          [`library-api`, t.accountId, t.userId],
          [`appgen-library-cloud-files`, t.accountId],
          [`chatgpt-composer-library-files`, t.accountId],
        ];
  await Promise.all(
    n.map((t) => e.queryClient.invalidateQueries({ queryKey: t })),
  );
}
function W() {
  return (W = e(() => {
    (F(), D(), a(), M(), Ye());
  }))();
}
var yt, G;
function bt() {
  return (bt = e(() => {
    (we(),
      S(),
      D(),
      a(),
      M(),
      s(),
      Ye(),
      W(),
      (yt = class extends Error {}),
      (G = ie(
        i,
        (
          { conversationId: e, blockId: t, messageId: n },
          { get: i, scope: a },
        ) => {
          let o = i(C),
            s = i(E),
            l = i(se),
            u = i(ue, e),
            d = i(ve, e),
            f = pe(d?.[n]?.message?.metadata)[t],
            p =
              d == null
                ? void 0
                : m({ mapping: d, current_node: n }).find(
                    (e) => e.author.role === `user`,
                  ),
            ee = c(p?.metadata?.system_hints);
          return {
            enabled:
              l &&
              o != null &&
              u != null &&
              f?.variant === `document` &&
              f.metadata?.library_auto_save !== !1 &&
              f.library_file_id == null &&
              (ee.includes(`note`) || ee.includes(`plugin:note`)),
            queryKey: [`writing-block-note-promotion`, o, s, u, n, t],
            queryFn: async ({ signal: i }) => {
              if (u == null || o == null) return null;
              let c = await r.safeGet(`/conversations/{conversation_id}`, {
                parameters: {
                  path: { conversation_id: u },
                  query: { include_message_id: n, num_turns: 1 },
                },
                additionalHeaders: { "ChatGPT-Account-ID": o },
                signal: i,
              });
              i.throwIfAborted();
              let l = g(
                pe(c.messages.find((e) => e.id === n)?.metadata)[t]
                  ?.library_file_id,
              );
              if (l == null)
                throw new yt(`The note's Library file is not available yet`);
              (await Je(a, e, `message`), i.throwIfAborted());
              let d = pe(a.get(ve, e)?.[n]?.message?.metadata)[t];
              return (
                d != null &&
                  d.metadata?.library_auto_save !== !1 &&
                  d.library_file_id == null &&
                  a.get(C) === o &&
                  a.get(E) === s &&
                  (fe({
                    scope: a,
                    conversationId: e,
                    messageId: n,
                    blockId: t,
                    fallbackWritingBlock: d,
                    update: { library_file_id: l },
                  }),
                  a.queryClient.invalidateQueries({
                    queryKey: [`library-api`, o, s],
                  }),
                  a.queryClient.invalidateQueries({
                    queryKey: [`appgen-library-cloud-files`, o],
                  }),
                  a.queryClient.invalidateQueries({
                    queryKey: [`chatgpt-composer-library-files`, o],
                  }),
                  H(a, l, void 0, { accountId: o, userId: s }).catch(
                    () => void 0,
                  )),
                l
              );
            },
            retry: (e, t) => t instanceof yt && e < 5,
            retryDelay: (e) => Math.min(1e3 * 2 ** e, 5e3),
            refetchOnMount: !0,
            refetchOnWindowFocus: !1,
            staleTime: 0,
          };
        },
      )));
  }))();
}
function xt(e) {
  let t = (0, St.c)(7),
    { conversationId: n, blockId: r, messageId: i } = e,
    a = Re(),
    o;
  t[0] !== r || t[1] !== n || t[2] !== i
    ? ((o = { conversationId: n, blockId: r, messageId: i }),
      (t[0] = r),
      (t[1] = n),
      (t[2] = i),
      (t[3] = o))
    : (o = t[3]);
  let { isError: s, isFetching: c, refetch: l } = v(G, o);
  if (!s || c) return null;
  let f;
  return (
    t[4] !== a || t[5] !== l
      ? ((f = (0, K.jsx)(_e, {
          className: `text-secondary`,
          padding: `offset`,
          children: (0, K.jsx)(`span`, {
            className: `select-none`,
            role: `alert`,
            children: a
              ? (0, K.jsx)(d, {
                  id: `codex.writingBlock.library.notePromotionError.space`,
                  defaultMessage: `Couldn’t sync this note with Space · <retry>Try again</retry>`,
                  description: `A generated note has not yet been linked to its saved Space document. Local changes remain in the editor. The retry link checks again for the saved document. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                  values: {
                    retry: (e) =>
                      (0, K.jsx)(
                        u,
                        {
                          className: `inline-flex`,
                          color: `ghostTertiary`,
                          size: `inline`,
                          onClick: () => void l(),
                          children: e,
                        },
                        `retry`,
                      ),
                  },
                })
              : (0, K.jsx)(d, {
                  id: `codex.writingBlock.library.notePromotionError`,
                  defaultMessage: `Couldn’t sync this note with Library · <retry>Try again</retry>`,
                  description: `A generated note has not yet been linked to its saved Library document. Local changes remain in the editor. The retry link checks again for the saved document`,
                  values: {
                    retry: (e) =>
                      (0, K.jsx)(
                        u,
                        {
                          className: `inline-flex`,
                          color: `ghostTertiary`,
                          size: `inline`,
                          onClick: () => void l(),
                          children: e,
                        },
                        `retry`,
                      ),
                  },
                }),
          }),
        })),
        (t[4] = a),
        (t[5] = l),
        (t[6] = f))
      : (f = t[6]),
    f
  );
}
var St, K;
function Ct() {
  return (Ct = e(() => {
    ((St = O()), S(), f(), p(), Me(), Ie(), bt(), (K = x()));
  }))();
}
var wt, q, J;
function Tt() {
  return (Tt = e(() => {
    ((wt = `_collapsedFrame_c1h4j_1`),
      (q = `_collapsed_c1h4j_1`),
      (J = { collapsedFrame: wt, collapsed: q }));
  }))();
}
function Et(e) {
  let n = (0, At.c)(23),
    {
      context: a,
      messageId: s,
      serverConversationId: c,
      variant: l,
      writingBlockId: u,
      writingBlockIndex: f,
    } = e,
    p = oe(i),
    [m, ee] = (0, Y.useState)(!1),
    [h, te] = (0, Y.useState)(!1),
    g = (0, Y.useId)(),
    ne = (0, Y.useRef)(null),
    _ = (0, Y.useRef)(null),
    v;
  n[0] === m
    ? (v = n[1])
    : ((v = () => {
        let e = ne.current,
          t = _.current;
        if (e == null || t == null || m) return;
        let n = () => {
          e.scrollTop = 0;
          let n = t.querySelector(`.${nt.root}`),
            r =
              n == null
                ? 0
                : Number.parseFloat(getComputedStyle(n).paddingBottom);
          te(e.scrollHeight - r > e.clientHeight + 1);
        };
        n();
        let r = new ResizeObserver(n);
        return (r.observe(e), r.observe(t), () => r.disconnect());
      }),
      (n[0] = m),
      (n[1] = v));
  let y;
  (n[2] !== a.state.displayedContent || n[3] !== m
    ? ((y = [a.state.displayedContent, m]),
      (n[2] = a.state.displayedContent),
      (n[3] = m),
      (n[4] = y))
    : (y = n[4]),
    (0, Y.useLayoutEffect)(v, y));
  let b;
  if (
    n[5] !== a ||
    n[6] !== h ||
    n[7] !== m ||
    n[8] !== s ||
    n[9] !== g ||
    n[10] !== p ||
    n[11] !== c ||
    n[12] !== l ||
    n[13] !== u ||
    n[14] !== f
  ) {
    let e;
    (n[16] !== s ||
    n[17] !== p ||
    n[18] !== c ||
    n[19] !== l ||
    n[20] !== u ||
    n[21] !== f
      ? ((e = (e) => {
          (t(p, A, {
            conversationId: c,
            messageId: s,
            variant: l,
            writingBlockId: u,
            writingBlockIndex: String(f),
          }),
            r
              .safePost(`/conversation/implicit_message_feedback`, {
                requestBody: {
                  conversation_id: c,
                  message_id: s,
                  source: `mouse`,
                  location: `writing-block`,
                  feedback: {
                    feedback_type: `copy`,
                    selected_text_length: e.length,
                  },
                },
              })
              .catch(kt));
        }),
        (n[16] = s),
        (n[17] = p),
        (n[18] = c),
        (n[19] = l),
        (n[20] = u),
        (n[21] = f),
        (n[22] = e))
      : (e = n[22]),
      (b = a.renderView({
        hideFormatToolbar: !0,
        hideSlashMenu: !0,
        historyInteractionDisabled: !0,
        isEditable: !1,
        metadataInteractionDisabled: !0,
        onCopy: e,
        renderFrame: (e) =>
          (0, X.jsxs)(B, {
            ...e,
            actions: m ? e.actions : null,
            className: o(
              !m && J.collapsedFrame,
              !m && h && `cursor-interaction`,
            ),
            headerClassName: o(e.headerClassName, `min-h-13 !py-2`),
            inlineContent: void 0,
            onClick:
              !m && h
                ? (e) => {
                    (e.target instanceof Element &&
                      e.target.closest(`button, a`) != null) ||
                      ee(Ot);
                  }
                : void 0,
            title: (0, X.jsx)(`span`, {
              className: `font-normal text-tertiary`,
              children: e.title,
            }),
            children: [
              (0, X.jsx)(`div`, {
                id: g,
                ref: ne,
                className: o(
                  !m && [J.collapsed, `max-h-24 overflow-hidden`],
                  !m && h && `mask-b-from-50% mask-b-to-100%`,
                ),
                inert: (!m && h) || void 0,
                "aria-hidden": (!m && h) || void 0,
                children: (0, X.jsx)(`div`, { ref: _, children: e.children }),
              }),
              m || h
                ? (0, X.jsxs)(`button`, {
                    type: `button`,
                    "aria-controls": g,
                    "aria-expanded": m,
                    className: `flex min-h-9 w-full cursor-interaction items-center justify-center gap-1 text-sm text-secondary opacity-0 select-none group-hover/writing-block-surface:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
                    onClick: (e) => {
                      (e.stopPropagation(), ee(Dt));
                    },
                    children: [
                      m
                        ? (0, X.jsx)(d, {
                            id: `codex.writingBlock.showLessEarlierVersion`,
                            defaultMessage: `Show less`,
                            description: `Button label that collapses an expanded earlier writing-block draft back to its read-only preview`,
                          })
                        : (0, X.jsx)(d, {
                            id: `codex.writingBlock.showMoreEarlierVersion`,
                            defaultMessage: `Show more`,
                            description: `Button label that expands a truncated earlier writing-block draft inline`,
                          }),
                      (0, X.jsx)(re, { className: m ? `rotate-180` : void 0 }),
                    ],
                  })
                : null,
            ],
          }),
      })),
      (n[5] = a),
      (n[6] = h),
      (n[7] = m),
      (n[8] = s),
      (n[9] = g),
      (n[10] = p),
      (n[11] = c),
      (n[12] = l),
      (n[13] = u),
      (n[14] = f),
      (n[15] = b));
  } else b = n[15];
  return b;
}
function Dt(e) {
  return !e;
}
function Ot(e) {
  return !e;
}
function kt() {}
var At, Y, X;
function jt() {
  return (jt = e(() => {
    ((At = O()),
      Pe(),
      rt(),
      te(),
      S(),
      (Y = b()),
      f(),
      a(),
      k(),
      _(),
      s(),
      it(),
      Tt(),
      (X = x()));
  }))();
}
function Z(e) {
  let t = (0, It.c)(11),
    n = Ne(),
    r = n?.contentReferences,
    i = n?.isStreaming ?? !1,
    a;
  t[0] === n?.isStreaming
    ? (a = t[1])
    : ((a = (e) => (t) =>
        (0, $.jsx)(z, {
          context: t,
          emailMetadata: Ft(e),
          editorKey: void 0,
          isStreaming: n?.isStreaming ?? !1,
          title: e.title,
          variant: e.variant,
        })),
      (t[0] = n?.isStreaming),
      (t[1] = a));
  let o;
  t[2] !== e.isLastBlock || t[3] !== n
    ? ((o = (t) => {
        let r = t.id,
          i = r == null ? void 0 : n?.writingBlockIndexes?.[r];
        return (
          r != null &&
            n?.writingBlockMessageIds?.[r] == null &&
            (i = n?.writingBlockSources?.[r]?.index ?? i),
          n == null || r == null || i == null
            ? null
            : (0, $.jsx)(Mt, {
                directive: t,
                id: r,
                index: i,
                isLastNodeInMessage: e.isLastBlock ?? !0,
                turnContext: n,
              })
        );
      }),
      (t[2] = e.isLastBlock),
      (t[3] = n),
      (t[4] = o))
    : (o = t[4]);
  let s;
  return (
    t[5] !== e || t[6] !== r || t[7] !== i || t[8] !== a || t[9] !== o
      ? ((s = (0, $.jsx)(st, {
          ...e,
          contentReferences: r,
          isStreaming: i,
          renderExtension: a,
          renderPersisted: o,
          testId: `chatgpt-writing-block`,
        })),
        (t[5] = e),
        (t[6] = r),
        (t[7] = i),
        (t[8] = a),
        (t[9] = o),
        (t[10] = s))
      : (s = t[10]),
    s
  );
}
function Mt(e) {
  let t = (0, It.c)(104),
    {
      directive: r,
      id: a,
      index: o,
      isLastNodeInMessage: s,
      readOnly: c,
      sourceMessageId: l,
      turnContext: u,
    } = e,
    f = c !== void 0 && c,
    p = oe(i),
    m = Re(),
    h = ee(),
    [te] = (0, Q.useState)(Xe),
    g = ce(Ce),
    _ = ce(me),
    [y, b] = (0, Q.useState)(!1),
    [x, S] = (0, Q.useState)(null),
    re,
    C;
  (t[0] === x
    ? ((re = t[1]), (C = t[2]))
    : ((re = () => {
        if (x == null) return;
        let e = setTimeout(() => S(null), 2500);
        return () => clearTimeout(e);
      }),
      (C = [x]),
      (t[0] = x),
      (t[1] = re),
      (t[2] = C)),
    (0, Q.useEffect)(re, C));
  let w = `${u.conversationId}\n${u.turnId ?? ``}\n${a}`,
    ie = v(Lt, w),
    E = v(ue, u.conversationId),
    D = v(ve, u.conversationId),
    O = v(ze, u.conversationId),
    se = u.writingBlockMessageIds,
    k = se != null && Object.hasOwn(se, a) ? se[a] : void 0,
    A = l ?? k ?? u.writingBlockSources?.[a]?.messageId ?? u.messageId,
    le = A ?? ``,
    he = r.id ?? ``,
    Se;
  t[3] !== le || t[4] !== he || t[5] !== u.conversationId
    ? ((Se = {
        conversationId: u.conversationId,
        messageId: le,
        writingBlockId: he,
      }),
      (t[3] = le),
      (t[4] = he),
      (t[5] = u.conversationId),
      (t[6] = Se))
    : (Se = t[6]);
  let j = v(Ve, Se),
    we = A ?? null,
    M;
  t[7] !== a || t[8] !== o || t[9] !== we || t[10] !== u.conversationId
    ? ((M = {
        conversationId: u.conversationId,
        messageId: we,
        instanceId: a,
        refIndex: o,
      }),
      (t[7] = a),
      (t[8] = o),
      (t[9] = we),
      (t[10] = u.conversationId),
      (t[11] = M))
    : (M = t[11]);
  let N = v(He, M),
    Ee;
  t[12] !== _ ||
  t[13] !== N ||
  t[14] !== j?.isLiveRevision ||
  t[15] !== p ||
  t[16] !== E
    ? ((Ee = () => {
        _ && E != null && N == null && j?.isLiveRevision && xe(p);
      }),
      (t[12] = _),
      (t[13] = N),
      (t[14] = j?.isLiveRevision),
      (t[15] = p),
      (t[16] = E),
      (t[17] = Ee))
    : (Ee = t[17]);
  let Me = j?.isLiveRevision,
    Ne;
  (t[18] !== _ || t[19] !== N || t[20] !== p || t[21] !== E || t[22] !== Me
    ? ((Ne = [_, N, Me, p, E]),
      (t[18] = _),
      (t[19] = N),
      (t[20] = p),
      (t[21] = E),
      (t[22] = Me),
      (t[23] = Ne))
    : (Ne = t[23]),
    (0, Q.useEffect)(Ee, Ne));
  let Pe = u.copyWritingBlockMessageIds,
    Fe = Pe != null && Object.hasOwn(Pe, a) ? (Pe[a] ?? null) : null,
    Ie = pe(A == null ? void 0 : D?.[A]?.message?.metadata),
    P = Object.hasOwn(Ie, a) ? Ie[a] : void 0;
  if (
    P != null &&
    k != null &&
    !ie &&
    P.content.trimEnd() !== r.bodyContent.trimEnd()
  ) {
    P = { ...P, content: r.bodyContent };
    let e = V({ content: P.content, metadata: P.metadata }),
      t = Math.max(
        0,
        e?.findIndex((e) => e.id === P?.metadata?.active_option_id) ?? -1,
      ),
      n = e?.[t];
    n != null &&
      (P = {
        ...P,
        metadata: {
          ...P.metadata,
          ...Oe(P.metadata, { id: n.id, index: t }, r.bodyContent),
        },
      });
  }
  P = Ae(P, u);
  let F = P?.metadata ?? ye(r.metadata, u),
    Ue = P?.content ?? de(r.content, u),
    I =
      P == null
        ? (r.toneSections?.map((e) => ({ ...e, content: de(e.content, u) })) ??
          null)
        : V({ content: Ue, metadata: F }),
    We = Ft(r),
    qe = {
      bcc: We.bcc,
      cc: We.cc,
      recipient: We.recipient,
      ...r.metadata,
      ...P?.metadata,
    },
    Ye = A != null && D?.[A]?.message != null,
    L = T((e) => {
      if (f || E == null || A == null) return;
      let t = {
          content: Ue,
          id: a,
          index: o,
          metadata: {
            ...F,
            ...(r.variant === `email`
              ? {
                  bcc: r.emailMetadata.bcc ?? null,
                  cc: r.emailMetadata.cc ?? null,
                  recipient: r.emailMetadata.recipient ?? null,
                  subject: r.emailMetadata.subject ?? null,
                }
              : {}),
            ...ge(I),
          },
          title: r.title,
          variant: r.variant ?? `unknown`,
        },
        n = pe(p.get(ve, u.conversationId)?.[A]?.message?.metadata),
        i = Ae(Object.hasOwn(n, a) ? n[a] : void 0, u),
        s = k != null && !p.get(Lt, w) ? (P ?? t) : (i ?? t),
        c = typeof e == `function` ? e(s) : e,
        l = fe({
          scope: p,
          blockId: a,
          conversationId: u.conversationId,
          fallbackWritingBlock: t,
          messageId: A,
          update: {
            ...c,
            content: c.content ?? s.content,
            locallyEdited:
              !!s.locallyEdited || c.content != null || c.locallyEdited,
            metadata: { ...s.metadata, ...c.metadata },
          },
        });
      l != null &&
        (k != null && p.set(Lt, w, !0),
        Be(p, {
          blockId: a,
          conversationId: u.conversationId,
          messageId: A,
          serverConversationId: E,
          writingBlock: l,
        }));
    }),
    Qe = !f && E != null && A != null && Ye,
    R;
  t[24] === L
    ? (R = t[25])
    : ((R = (e) => {
        L({ metadata: { [Te]: e } });
      }),
      (t[24] = L),
      (t[25] = R));
  let tt;
  t[26] !== I ||
  t[27] !== F ||
  t[28] !== Qe ||
  t[29] !== R ||
  t[30] !== u.isStreaming
    ? ((tt = {
        isPersistenceReady: Qe,
        isStreaming: u.isStreaming,
        metadata: F,
        onPersistSelection: R,
        toneSections: I,
      }),
      (t[26] = I),
      (t[27] = F),
      (t[28] = Qe),
      (t[29] = R),
      (t[30] = u.isStreaming),
      (t[31] = tt))
    : (tt = t[31]);
  let z = ht(tt),
    nt = gt(z.displayedToneSections, z.activeToneSectionId),
    rt;
  t[32] !== z.activeToneSectionId || t[33] !== z.displayedToneSections
    ? ((rt = z.displayedToneSections?.find(
        (e) => e.id === z.activeToneSectionId,
      )?.tone),
      (t[32] = z.activeToneSectionId),
      (t[33] = z.displayedToneSections),
      (t[34] = rt))
    : (rt = t[34]);
  let it = rt,
    B = `${u.conversationId}\n${A}\n${a}\n${z.activeToneSectionId ?? ``}`,
    at = {
      metadata: mt({ ...qe, subject: F?.subject ?? We.subject }, I),
      title: P?.title ?? r.title,
    },
    ot = De(at, nt),
    st = `${w}\n${z.activeToneSectionId ?? ``}`,
    [ct, lt] = (0, Q.useState)({ key: st, value: ot }),
    ft =
      z.activeToneSectionId == null ||
      I?.some((e) => e.id === z.activeToneSectionId) === !0;
  ft && (ct.key !== st || ct.value !== ot) && lt({ key: st, value: ot });
  let pt = {
      bcc: Le(qe, `bcc`),
      cc: Le(qe, `cc`),
      recipient: Le(qe, `recipient`),
      subject: u.isStreaming && !ft && ct.key === st ? ct.value : ot,
      writingBlockMetadata: qe,
    },
    H;
  t[35] === L
    ? (H = t[36])
    : ((H = (e, t) => {
        L((n) => {
          let r = _t({
            nextContent: e,
            toneSectionId: t,
            toneSections: V({ content: n.content, metadata: n.metadata }),
          });
          if (r.activeToneSectionId == null || r.toneSections == null)
            return { content: r.content };
          let i = r.toneSections.findIndex(
              (e) => e.id === r.activeToneSectionId,
            ),
            a = Oe(n.metadata, { id: r.activeToneSectionId, index: i }, e);
          return {
            content: r.content,
            metadata: {
              ...ge(r.toneSections),
              ...a,
              [Te]: r.activeToneSectionId,
            },
          };
        });
      }),
      (t[35] = L),
      (t[36] = H));
  let U = T(H),
    W;
  t[37] !== nt || t[38] !== L
    ? ((W = (e) => {
        L((t) => ({
          metadata: je(
            {
              ...t,
              metadata: mt(
                t.metadata,
                V({ content: t.content, metadata: t.metadata }),
              ),
            },
            nt,
            e,
          ),
        }));
      }),
      (t[37] = nt),
      (t[38] = L),
      (t[39] = W))
    : (W = t[39]);
  let yt = T(W),
    G;
  t[40] === L
    ? (G = t[41])
    : ((G = (e, t) => {
        L({ metadata: { [e]: t } });
      }),
      (t[40] = L),
      (t[41] = G));
  let bt = T(G),
    St;
  t[42] !== L || t[43] !== p || t[44] !== u.conversationId
    ? ((St = (e) => {
        (L({ metadata: e }), Je(p, u.conversationId).catch(Pt));
      }),
      (t[42] = L),
      (t[43] = p),
      (t[44] = u.conversationId),
      (t[45] = St))
    : (St = t[45]);
  let K = T(St),
    Ct;
  t[46] !== p || t[47] !== u.conversationId
    ? ((Ct = () => {
        Je(p, u.conversationId).catch(Nt);
      }),
      (t[46] = p),
      (t[47] = u.conversationId),
      (t[48] = Ct))
    : (Ct = t[48]);
  let wt = T(Ct),
    q = f || E == null || A == null ? void 0 : w,
    J = P?.library_file_id,
    Tt = P == null ? a : (P.id ?? String(P.index)),
    Dt;
  t[49] !== h ||
  t[50] !== p ||
  t[51] !== u.conversationId ||
  t[52] !== u.conversationOrigin
    ? ((Dt = (e) =>
        Ke(p, {
          conversationId: u.conversationId,
          conversationOrigin: u.conversationOrigin,
          messageMetadata: {
            followups_v2_followup_clicked: !0,
            followups_v2_followup_source: `writing_block_suggested_followup`,
            suggestion_type: `suggested_followup`,
          },
          draft: { kind: `preserve` },
          prompt: e,
          selectedModel: p.get(ke, u.conversationId),
          submitErrorFallback: h.formatMessage({
            id: `chatgptConversations.writingBlock.followup.error`,
            defaultMessage: `Couldn't send follow-up`,
            description: `Error message shown when submitting a suggested follow-up from a ChatGPT writing block in Codex Apps fails.`,
          }),
        })),
      (t[49] = h),
      (t[50] = p),
      (t[51] = u.conversationId),
      (t[52] = u.conversationOrigin),
      (t[53] = Dt))
    : (Dt = t[53]);
  let Ot = Dt,
    kt;
  t[54] !== O || t[55] !== o || t[56] !== s || t[57] !== A || t[58] !== D
    ? ((kt = be({
        currentMessageId: O,
        isLastNodeInMessage: s,
        mapping: D,
        messageId: A,
        writingBlockIndex: o,
      })),
      (t[54] = O),
      (t[55] = o),
      (t[56] = s),
      (t[57] = A),
      (t[58] = D),
      (t[59] = kt))
    : (kt = t[59]);
  let At = kt,
    Y;
  t[60] !== P || t[61] !== r.title || t[62] !== k
    ? ((Y =
        k == null && n(P?.presentation_display)?.mode === `collapsed`
          ? (0, $.jsx)(_e, {
              padding: `offset`,
              children:
                r.title == null
                  ? (0, $.jsx)(d, {
                      id: `chatgptConversations.libraryWritingBlock.created`,
                      defaultMessage: `Created document`,
                      description: `Compact transcript status shown where a writing block was originally created after its editable document has moved to a later update`,
                    })
                  : (0, $.jsx)(d, {
                      id: `chatgptConversations.libraryWritingBlock.createdFile`,
                      defaultMessage: `Created {fileName}`,
                      description: `Compact transcript status shown where a writing block was originally created after its editable document has moved to a later update. fileName is the document name`,
                      values: { fileName: r.title },
                    }),
            })
          : void 0),
      (t[60] = P),
      (t[61] = r.title),
      (t[62] = k),
      (t[63] = Y))
    : (Y = t[63]);
  let X = Y,
    jt = typeof J == `string` ? J : void 0,
    Z;
  t[64] !== P ||
  t[65] !== r.metadata ||
  t[66] !== r.title ||
  t[67] !== r.variant ||
  t[68] !== q ||
  t[69] !== a ||
  t[70] !== o ||
  t[71] !== h ||
  t[72] !== y ||
  t[73] !== m ||
  t[74] !== J ||
  t[75] !== A ||
  t[76] !== p ||
  t[77] !== E ||
  t[78] !== u.conversationId ||
  t[79] !== u.isStreaming ||
  t[80] !== u.isTemporaryChat
    ? ((Z =
        q == null || E == null || A == null || u.isTemporaryChat
          ? void 0
          : (e, t) => {
              let n = t !== void 0 && t;
              if (y || J || u.isStreaming || e.trim() === ``)
                return Promise.resolve(!1);
              b(!0);
              let i = (e) => {
                b(!1);
                let t =
                    e instanceof ae &&
                    e.errorCode === `library_storage_limit_exceeded`,
                  n;
                return (
                  (n = t
                    ? m
                      ? h.formatMessage({
                          id: `codex.writingBlock.inlineLibrary.storageFull.storage.space`,
                          defaultMessage: `Your storage is full. Free up space and try again.`,
                          description: `Error toast shown on a Space-enabled surface after saving an inline document fails because the user's cloud file storage limit has been reached.`,
                        })
                      : h.formatMessage({
                          id: `codex.writingBlock.inlineLibrary.storageFull.storage.library`,
                          defaultMessage: `Your storage is full. Free up space and try again`,
                          description: `Error toast shown on a Library-enabled surface after saving an inline document fails because the user's cloud file storage limit has been reached.`,
                        })
                    : m
                      ? h.formatMessage({
                          id: `codex.writingBlock.inlineLibrary.saveFailed.space`,
                          defaultMessage: `Couldn't save to Space. Try again`,
                          description: `Error toast after saving an inline document to Space fails. The document remains in the conversation and the save button can be retried. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                        })
                      : h.formatMessage({
                          id: `codex.writingBlock.inlineLibrary.saveFailed`,
                          defaultMessage: `Couldn't save to Library. Try again`,
                          description: `Error toast after saving an inline document to Library fails. The document remains in the conversation and the save button can be retried.`,
                        })),
                  p.get(ne).danger(n, {
                    errorAnalytics: {
                      toastId: t
                        ? `codex.writingBlock.inlineLibrary.storageFull`
                        : `codex.writingBlock.inlineLibrary.saveFailed`,
                    },
                  }),
                  !1
                );
              };
              return vt(p, {
                blockId: a,
                conversationId: u.conversationId,
                messageId: A,
                serverConversationId: E,
                writingBlock: {
                  ...P,
                  content: e,
                  id: a,
                  index: o,
                  title: P?.title ?? r.title,
                  metadata: P?.metadata ?? r.metadata,
                  variant: r.variant ?? `document`,
                },
              })
                .then((e) =>
                  e
                    ? (b(!1),
                      S(n ? `keyboard` : `pointer`),
                      p.get(ne).success(
                        m
                          ? h.formatMessage({
                              id: `codex.writingBlock.inlineLibrary.saved.space`,
                              defaultMessage: `Saved to your Space`,
                              description: `Success toast confirming that an inline writing block has been saved to the user's Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                            })
                          : h.formatMessage({
                              id: `codex.writingBlock.inlineLibrary.saved`,
                              defaultMessage: `Saved to your Library`,
                              description: `Success toast confirming that an inline writing block has been saved to the user's Library.`,
                            }),
                      ),
                      !0)
                    : i(),
                )
                .catch(i);
            }),
      (t[64] = P),
      (t[65] = r.metadata),
      (t[66] = r.title),
      (t[67] = r.variant),
      (t[68] = q),
      (t[69] = a),
      (t[70] = o),
      (t[71] = h),
      (t[72] = y),
      (t[73] = m),
      (t[74] = J),
      (t[75] = A),
      (t[76] = p),
      (t[77] = E),
      (t[78] = u.conversationId),
      (t[79] = u.isStreaming),
      (t[80] = u.isTemporaryChat),
      (t[81] = Z))
    : (Z = t[81]);
  let Mt;
  t[82] !== y || t[83] !== x || t[84] !== jt || t[85] !== Z
    ? ((Mt = {
        libraryFileId: jt,
        isSaving: y,
        saveConfirmation: x,
        onSave: Z,
      }),
      (t[82] = y),
      (t[83] = x),
      (t[84] = jt),
      (t[85] = Z),
      (t[86] = Mt))
    : (Mt = t[86]);
  let Rt = Mt,
    zt;
  t[87] !== g ||
  t[88] !== F ||
  t[89] !== N ||
  t[90] !== j ||
  t[91] !== B ||
  t[92] !== it
    ? ((zt =
        g &&
        N == null &&
        j?.hasSessionRevision &&
        !j.isSuperseded &&
        j.previousMarkdown != null
          ? {
              id: B,
              previousMarkdown:
                V({
                  content: j.previousMarkdown,
                  metadata: j.previousMetadata,
                  preserveEmptySections: !0,
                })?.find((e) => e.tone === it)?.content ?? j.previousMarkdown,
              receivedMarkdown:
                V({
                  content: j.receivedMarkdown,
                  metadata: F,
                  preserveEmptySections: !0,
                })?.find((e) => e.tone === it)?.content ?? j.receivedMarkdown,
              isStreaming: j.isStreaming,
              isComplete: j.isComplete,
            }
          : void 0),
      (t[87] = g),
      (t[88] = F),
      (t[89] = N),
      (t[90] = j),
      (t[91] = B),
      (t[92] = it),
      (t[93] = zt))
    : (zt = t[93]);
  let Bt;
  t[94] !== g ||
  t[95] !== q ||
  t[96] !== U ||
  t[97] !== j?.hasSessionRevision ||
  t[98] !== B ||
  t[99] !== p
    ? ((Bt =
        q == null
          ? void 0
          : (e, t) => {
              (g && j?.hasSessionRevision && p.get(Ze, B).dismiss(`edit`),
                U(e, t));
            }),
      (t[94] = g),
      (t[95] = q),
      (t[96] = U),
      (t[97] = j?.hasSessionRevision),
      (t[98] = B),
      (t[99] = p),
      (t[100] = Bt))
    : (Bt = t[100]);
  let Vt;
  t[101] !== B || t[102] !== p
    ? ((Vt = () => $e(p, B)), (t[101] = B), (t[102] = p), (t[103] = Vt))
    : (Vt = t[103]);
  let Ht = (0, $.jsx)(et, {
    activeToneSectionId: z.activeToneSectionId,
    assistantRevision: zt,
    content: Ue,
    editorKey: q,
    emailMetadata: pt,
    isEditable: q != null && !u.isStreaming && !(g && j?.isSuperseded),
    libraryFileId: typeof J == `string` ? J : void 0,
    onBlur: q == null ? void 0 : wt,
    onContentChange: Bt,
    onCopySuccess: Vt,
    onRecipientChange: q == null ? void 0 : bt,
    onSubjectChange: q == null ? void 0 : yt,
    onToneSectionSelect: z.selectToneSection,
    proseMirrorStore: te,
    render: (e) =>
      (0, $.jsx)(ut, {
        closeTabOnUnmount: f || A == null,
        collapsedContent: X,
        librarySaveControls: Rt,
        context: e,
        document:
          f || E == null || A == null
            ? null
            : {
                conversationId: u.conversationId,
                editorKey: w,
                libraryFileId: typeof J == `string` ? J : void 0,
                messageId: A,
                serverConversationId: E,
                title: P?.title ?? r.title,
                turnId: u.turnId,
                variant: r.variant,
                writingBlockId: Tt,
                writingBlockIndex: o,
              },
        editorKey: q,
        earlierVersion:
          g && N == null && j?.isSuperseded && A != null && E != null
            ? (0, $.jsx)(Et, {
                context: e,
                messageId: A,
                serverConversationId: E,
                variant: r.variant,
                writingBlockId: a,
                writingBlockIndex: o,
              })
            : void 0,
        emailMetadata: pt,
        isReadOnly: g && j?.isSuperseded,
        isStreaming: u.isStreaming,
        messageId: A ?? void 0,
        copyTurnToClipboardMessageId:
          P != null && (A == null || D?.[A]?.message?.id !== Fe) ? null : Fe,
        onBeforeDocumentExport: () => Je(p, u.conversationId),
        onAskForChanges:
          g &&
          N == null &&
          j != null &&
          !j.isSuperseded &&
          A != null &&
          !u.isStreaming
            ? (e, t) => {
                let n = j.receivedMarkdown;
                return Ge(p, {
                  conversationId: u.conversationId,
                  messageId: A,
                  writingBlockId: a,
                  editorView: e,
                  onCleared: t,
                  prepareSubmission: async (e) => (
                    U(e, z.activeToneSectionId),
                    (n =
                      p.get(Ve, {
                        conversationId: u.conversationId,
                        messageId: A,
                        writingBlockId: a,
                      })?.receivedMarkdown ?? n),
                    await Je(p, u.conversationId),
                    !0
                  ),
                  isCurrent: (e) => {
                    let t = e.get(Ve, {
                        conversationId: u.conversationId,
                        messageId: A,
                        writingBlockId: a,
                      }),
                      r = pe(
                        e.get(ve, u.conversationId)?.[A]?.message?.metadata,
                      )[a];
                    if (
                      t == null ||
                      t.isSuperseded ||
                      !t.isComplete ||
                      t.receivedMarkdown !== n ||
                      r?.library_file_id != null
                    )
                      return !1;
                    let i = V({
                      content: r?.content ?? t.receivedMarkdown,
                      metadata: r?.metadata,
                    });
                    return (
                      (i?.find((e) => e.id === r?.metadata?.active_option_id)
                        ?.id ?? i?.[0]?.id) === z.activeToneSectionId
                    );
                  },
                });
              }
            : void 0,
        onEmailMetadataChange: q == null ? void 0 : K,
        onSuggestedFollowup: Ot,
        serverConversationId: q == null ? void 0 : (E ?? void 0),
        suggestedFollowupIneligibilityReason: At,
        suppressCopyTurnToClipboardAnalytics:
          u.suppressCopyTurnToClipboardAnalytics,
        showMagicEditAction: !f && A != null && !u.isStreaming,
        title: r.title,
        userEditedWritingBlock: P != null && P.edited !== !1,
        variant: r.variant,
        writingBlockId: q == null ? void 0 : a,
        writingBlockIndex: o,
      }),
    testId: `chatgpt-writing-block`,
    title: r.title,
    toneSections: z.displayedToneSections,
    variant: r.variant,
  });
  return !f && A != null
    ? (0, $.jsxs)($.Fragment, {
        children: [
          r.variant === `document` && !u.isStreaming && J == null
            ? (0, $.jsx)(xt, {
                blockId: a,
                conversationId: u.conversationId,
                messageId: A,
              })
            : null,
          (0, $.jsx)(dt, {
            conversationId: u.conversationId,
            editorKey: w,
            fallback: Ht,
            initialContent: Ue,
            inlineLibraryControls: Rt,
            initialEditorStore: te,
            instanceId: Tt,
            isStreaming: u.isStreaming,
            messageId: A,
            onSuggestedFollowup: Ot,
            refIndex: o,
            suggestedFollowupIneligibilityReason: At,
            title: P?.title ?? r.title,
            turnId: u.turnId,
          }),
        ],
      })
    : Ht;
}
function Nt() {}
function Pt() {}
function Ft(e) {
  return { ...e.emailMetadata, writingBlockMetadata: e.metadata };
}
var It, Q, $, Lt;
function Rt() {
  return (Rt = e(() => {
    ((It = O()),
      he(),
      P(),
      Ee(),
      we(),
      L(),
      S(),
      (Q = b()),
      f(),
      Se(),
      Ue(),
      M(),
      Fe(),
      h(),
      Me(),
      Ie(),
      s(),
      y(),
      w(),
      R(),
      ct(),
      ft(),
      pt(),
      at(),
      ot(),
      Ye(),
      le(),
      Ct(),
      qe(),
      W(),
      lt(),
      We(),
      jt(),
      j(),
      I(),
      Qe(),
      tt(),
      ($ = x()),
      (Lt = l(i, (e) => !1)));
  }))();
}
export { Z as n, Rt as r, Mt as t };
//# sourceMappingURL=quick-chat-writing-block-adapter-86a0f3a88101.js.map
