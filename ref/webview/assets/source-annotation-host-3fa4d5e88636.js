import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  GJt as n,
  H8t as r,
  HMt as i,
  KJt as a,
  U8t as o,
  WMt as s,
  _7t as ee,
  cfn as c,
  eA as l,
  eln as u,
  f7t as d,
  k2t as te,
  m7t as ne,
  ndn as re,
  q8t as f,
  rdn as p,
  sfn as m,
  tdn as h,
  vYt as g,
  y7t as _,
} from "./app-shared-122c56612a72.js";
import {
  C2t as ie,
  S2t as v,
  T2t as y,
  Uan as b,
  Wan as x,
} from "./app-initial-69cd8dbddec5.js";
import {
  Al as ae,
  Dl as S,
  Fl as oe,
  Ml as se,
  Nl as C,
  Ol as w,
  bh as T,
  kl as E,
  xh as D,
} from "./app-primary-1a9a7a89414a.js";
import { n as O, t as ce } from "./comment-popup-portal-a9dcf5caa645.js";
import {
  i as le,
  n as k,
} from "./source-annotation-host-registry-60c474ef605e.js";
function A() {
  let e = (0, N.c)(4),
    t = _(b),
    n;
  e[0] === t ? (n = e[1]) : ((n = t.map(j)), (e[0] = t), (e[1] = n));
  let r;
  return (
    e[2] === n
      ? (r = e[3])
      : ((r = (0, F.jsx)(F.Fragment, { children: n })), (e[2] = n), (e[3] = r)),
    r
  );
}
function j(e) {
  return !e.annotationModeEnabled ||
    e.browserTabId == null ||
    e.conversationId == null
    ? null
    : (0, F.jsx)(
        M,
        {
          tab: e,
          browserTabId: e.browserTabId,
          conversationId: e.conversationId,
        },
        `${e.conversationId}\0${e.browserTabId}`,
      );
}
function M(e) {
  let i = (0, N.c)(66),
    { tab: a, browserTabId: c, conversationId: l } = e,
    u = ne(n),
    d = s(`2849306825`),
    [f, m] = (0, P.useState)(a.browserSnapshot ?? null),
    h = (0, P.useRef)(null),
    g = (0, P.useRef)(!1),
    _ = (0, P.useRef)(null),
    v;
  i[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = new Set()), (i[0] = v))
    : (v = i[0]);
  let x = (0, P.useRef)(v),
    C = (0, P.useRef)(null),
    w = a.commentAttachmentConversationId ?? l,
    T;
  i[1] === w
    ? (T = i[2])
    : ((T = { conversationId: w, path: null, pullRequestReviewKey: null }),
      (i[1] = w),
      (i[2] = T));
  let O = ee(ie, T),
    k;
  if (i[3] !== c || i[4] !== O) {
    let e;
    (i[6] === c ? (e = i[7]) : ((e = (e) => D(e, c)), (i[6] = c), (i[7] = e)),
      (k = O.filter(e)),
      (i[3] = c),
      (i[4] = O),
      (i[5] = k));
  } else k = i[5];
  let A = k.length,
    j,
    M;
  (i[8] !== c || i[9] !== l
    ? ((j = (e) => {
        e.browserTabId === c && e.conversationId === l && m(e.snapshot);
      }),
      (M = [c, l]),
      (i[8] = c),
      (i[9] = l),
      (i[10] = j),
      (i[11] = M))
    : ((j = i[10]), (M = i[11])),
    p(`browser-sidebar-state`, j, M));
  let I;
  i[12] !== c || i[13] !== w || i[14] !== u
    ? ((I = (e) => {
        let t = e.comment.localBrowserCommentMetadata?.commentId,
          n = e.comment;
        if (n.localBrowserCommentMetadata != null) {
          let { browserTabId: e, ...t } = n.localBrowserCommentMetadata;
          n = { ...n, localBrowserCommentMetadata: t };
        }
        y(
          u,
          { conversationId: w, path: null, pullRequestReviewKey: null },
          (e) =>
            t != null &&
            e.some(
              (e) =>
                (e.localBrowserCommentMetadata?.browserTabId == null ||
                  D(e, c)) &&
                e.localBrowserCommentMetadata?.commentId === t,
            )
              ? e
              : [...e, n],
        );
      }),
      (i[12] = c),
      (i[13] = w),
      (i[14] = u),
      (i[15] = I))
    : (I = i[15]);
  let L = I,
    R;
  i[16] === L
    ? (R = i[17])
    : ((R = () => () => {
        let e = C.current;
        e != null && ((C.current = null), e.abort.abort(), L(e.message));
      }),
      (i[16] = L),
      (i[17] = R));
  let z;
  (i[18] !== L || i[19] !== a.phase
    ? ((z = [L, a.phase]), (i[18] = L), (i[19] = a.phase), (i[20] = z))
    : (z = i[20]),
    (0, P.useEffect)(R, z));
  let B;
  i[21] !== c ||
  i[22] !== l ||
  i[23] !== L ||
  i[24] !== u ||
  i[25] !== a.phase ||
  i[26] !== a.sourceThreadId ||
  i[27] !== a.tabId
    ? ((B = (e) => {
        if (
          e.browserTabId !== c ||
          e.conversationId !== l ||
          a.phase !== `detached` ||
          se(l, c) ||
          x.current.has(e.sessionId)
        )
          return;
        x.current.add(e.sessionId);
        let n = t?.browserHost;
        if (n == null || C.current != null) {
          L(e);
          return;
        }
        let r = { abort: new AbortController(), message: e };
        ((C.current = r),
          (async () => {
            try {
              let t = await n.detachedTabs;
              if (C.current !== r) return;
              let i =
                (await t?.focusSourceForBrowserComment(l, c)) &&
                (await oe(l, c, r.abort.signal, 5e3));
              if (C.current !== r) return;
              let o =
                i &&
                (await t?.isBrowserTabDetachedFromSource(l, c)) &&
                u
                  .get(b)
                  .some(
                    (e) =>
                      e.phase === `detached` &&
                      e.tabId === a.tabId &&
                      e.sourceThreadId === a.sourceThreadId &&
                      e.browserTabId === c &&
                      e.conversationId === l,
                  );
              if (C.current !== r) return;
              C.current = null;
              let s = o ? ae(e) : void 0;
              s == null ? L(e) : await s.catch(() => L(e));
            } catch {
              C.current === r && ((C.current = null), L(e));
            }
          })());
      }),
      (i[21] = c),
      (i[22] = l),
      (i[23] = L),
      (i[24] = u),
      (i[25] = a.phase),
      (i[26] = a.sourceThreadId),
      (i[27] = a.tabId),
      (i[28] = B))
    : (B = i[28]);
  let V;
  (i[29] !== c || i[30] !== l || i[31] !== L || i[32] !== u || i[33] !== a
    ? ((V = [c, l, L, u, a]),
      (i[29] = c),
      (i[30] = l),
      (i[31] = L),
      (i[32] = u),
      (i[33] = a),
      (i[34] = V))
    : (V = i[34]),
    p(`browser-sidebar-direct-comment`, B, V));
  let H, U;
  (i[35] !== c || i[36] !== l
    ? ((H = () => le(c, l, () => h.current?.() ?? !0)),
      (U = [c, l]),
      (i[35] = c),
      (i[36] = l),
      (i[37] = H),
      (i[38] = U))
    : ((H = i[37]), (U = i[38])),
    (0, P.useEffect)(H, U));
  let W, G;
  (i[39] !== c || i[40] !== l || i[41] !== u
    ? ((W = () => () => {
        let e = _.current;
        e != null &&
          S(u, l, c) === e &&
          E(u, l, c, { isOpen: !1, url: e.currentUrls[0] ?? `` });
      }),
      (G = [c, l, u]),
      (i[39] = c),
      (i[40] = l),
      (i[41] = u),
      (i[42] = W),
      (i[43] = G))
    : ((W = i[42]), (G = i[43])),
    (0, P.useEffect)(W, G));
  let K, q;
  (i[44] !== c ||
  i[45] !== w ||
  i[46] !== l ||
  i[47] !== d ||
  i[48] !== u ||
  i[49] !== f
    ? ((K = () => {
        if (f == null) return;
        (E(u, l, c, { isOpen: !0, url: f.url }), (_.current = S(u, l, c)));
        let e = o(f.comments, d),
          t = new Set(e.map(ue));
        ((g.current = !0),
          y(
            u,
            { conversationId: w, path: null, pullRequestReviewKey: null },
            (n) => [
              ...n.filter(
                (e) =>
                  !D(e, c) &&
                  !(
                    e.localBrowserCommentMetadata?.browserTabId == null &&
                    e.localBrowserCommentMetadata?.commentId != null &&
                    t.has(e.localBrowserCommentMetadata.commentId)
                  ),
              ),
              ...e.map((e, t) => te(e, t + 1, c)),
            ],
          ));
      }),
      (q = [c, w, l, d, u, f]),
      (i[44] = c),
      (i[45] = w),
      (i[46] = l),
      (i[47] = d),
      (i[48] = u),
      (i[49] = f),
      (i[50] = K),
      (i[51] = q))
    : ((K = i[50]), (q = i[51])),
    (0, P.useEffect)(K, q));
  let J, Y;
  (i[52] !== A || i[53] !== c || i[54] !== l || i[55] !== d || i[56] !== f
    ? ((J = () => {
        if (g.current) {
          g.current = !1;
          return;
        }
        f != null &&
          A === 0 &&
          o(f.comments, d).length > 0 &&
          re.dispatchMessage(`browser-sidebar-command`, {
            browserTabId: c,
            conversationId: l,
            command: { type: `clear-comments` },
          });
      }),
      (Y = [A, c, l, d, f]),
      (i[52] = A),
      (i[53] = c),
      (i[54] = l),
      (i[55] = d),
      (i[56] = f),
      (i[57] = J),
      (i[58] = Y))
    : ((J = i[57]), (Y = i[58])),
    (0, P.useEffect)(J, Y));
  let X = f?.annotationFlow ?? a.annotationFlow,
    Z;
  i[59] === X ? (Z = i[60]) : ((Z = r(X)), (i[59] = X), (i[60] = Z));
  let Q;
  i[61] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Q = (e) => {
        h.current = e;
      }),
      (i[61] = Q))
    : (Q = i[61]);
  let $;
  return (
    i[62] !== c || i[63] !== l || i[64] !== Z.defaultSubmitMode
      ? (($ = (0, F.jsx)(ce, {
          browserTabId: c,
          conversationId: l,
          defaultCreateSubmitMode: Z.defaultSubmitMode,
          onActiveEditorDismissRequestChange: Q,
        })),
        (i[62] = c),
        (i[63] = l),
        (i[64] = Z.defaultSubmitMode),
        (i[65] = $))
      : ($ = i[65]),
    $
  );
}
function ue(e) {
  return e.id;
}
var N, P, F;
function I() {
  return (I = e(() => {
    ((N = m()),
      d(),
      g(),
      f(),
      (P = c()),
      x(),
      T(),
      O(),
      C(),
      w(),
      v(),
      h(),
      l(),
      a(),
      i(),
      k(),
      (F = u()));
  }))();
}
I();
export { A as DetachedBrowserAnnotationHost };
//# sourceMappingURL=source-annotation-host-3fa4d5e88636.js.map
