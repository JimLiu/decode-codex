const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chatgpt-entity-panel-b2d32b7c4f58.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./chatgpt-entity-panel-22ba63ae5371.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./library-uploads-d61402a48ba4.js",
      "./library-uploads-2b53747794ef.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  APt as n,
  D$ as r,
  JT as i,
  KF as a,
  NPt as o,
  Nin as s,
  Oin as c,
  P$ as l,
  Qcn as u,
  Qun as d,
  R7t as f,
  TE as p,
  Vj as m,
  WF as h,
  YT as g,
  ZA as _,
  b7t as v,
  cfn as y,
  eln as b,
  f7t as x,
  kqt as S,
  lkt as C,
  m7t as w,
  mkt as T,
  sfn as E,
  wE as D,
  y7t as O,
} from "./app-shared-122c56612a72.js";
import {
  $In as k,
  $N as A,
  $rn as j,
  Ain as ee,
  CA as M,
  Cin as N,
  D5t as P,
  GF as te,
  GIn as F,
  HF as ne,
  HIn as I,
  Jen as re,
  KF as ie,
  OFn as ae,
  QN as oe,
  Qrn as se,
  U5t as ce,
  UF as L,
  VF as R,
  VL as le,
  WF as ue,
  YZ as de,
  ZN as fe,
  Zin as pe,
  ban as me,
  cg as he,
  eP as ge,
  ein as _e,
  gan as ve,
  jFn as ye,
  kFn as be,
  lg as xe,
  lot as Se,
  m_ as Ce,
  nQ as z,
  p_ as we,
  ran as Te,
  tot as Ee,
  wA as De,
  wFn as B,
} from "./app-initial-69cd8dbddec5.js";
import { Oh as Oe, kh as ke } from "./app-primary-1a9a7a89414a.js";
import { n as Ae, r as je } from "./local-conversation-page-3fc0943471b8.js";
import { n as Me, t as Ne } from "./user-message-ece445ea6a30.js";
import { n as Pe, t as Fe } from "./composer-replacement-state-7e1e5df00e18.js";
import {
  a as V,
  i as Ie,
  n as Le,
  o as Re,
  t as ze,
} from "./actions-61ae8b004001.js";
import { o as Be, r as Ve, t as He } from "./prompt-chat-dc6ffbe90b0d.js";
import { n as Ue, t as We } from "./creation-recovery-d930d60083cf.js";
import {
  n as Ge,
  t as Ke,
} from "./page-codex-quick-chat-composer-e20ac464e72b.js";
function qe(e) {
  let t = (0, Ye.c)(36),
    {
      artifactBindingRef: n,
      composerProps: i,
      aboveComposerContent: a,
      presentation: o,
      selectedProject: c,
      onProjectChange: l,
      isThreadHistoryLoading: u,
      isThreadUnavailable: d,
      isResponseInProgress: f,
      onConversationCreated: p,
    } = e,
    m = w(r),
    h = O(U),
    g = O(z),
    _ = g?.kind === `codex` && g.accountId === h?.accountId ? g : null,
    v = O(Ze),
    y = O(Qe),
    b,
    x;
  if (
    (t[0] !== v || t[1] !== m
      ? ((b = () => Be(m, v)),
        (x = [m, v]),
        (t[0] = v),
        (t[1] = m),
        (t[2] = b),
        (t[3] = x))
      : ((b = t[2]), (x = t[3])),
    (0, Xe.useLayoutEffect)(b, x),
    h == null)
  )
    return null;
  let S;
  t[4] !== y || t[5] !== h.hostId
    ? ((S =
        y != null &&
        (0, H.jsx)(Ne, {
          message: y,
          sentAtMs: null,
          hostId: h.hostId,
          hideActions: !0,
          collapsedLineCount: 3,
          messageStatus: (0, H.jsx)(s, {
            id: `space.gettingStartedPages.example.preparing`,
            defaultMessage: `Preparing page…`,
            description: `Status below the queued onboarding example prompt while its new Page is saving or connecting. The prompt has not been submitted to ChatGPT yet.`,
          }),
        })),
      (t[4] = y),
      (t[5] = h.hostId),
      (t[6] = S))
    : (S = t[6]);
  let C;
  t[7] !== a || t[8] !== S
    ? ((C = (0, H.jsxs)(H.Fragment, { children: [S, a] })),
      (t[7] = a),
      (t[8] = S),
      (t[9] = C))
    : (C = t[9]);
  let T = i?.isThreadResuming ?? !1,
    E;
  t[10] !== _?.accountId ||
  t[11] !== _?.pageId ||
  t[12] !== _?.sourceId ||
  t[13] !== m ||
  t[14] !== h.accountKey ||
  t[15] !== h.clientThreadId
    ? ((E = () => {
        let e = m.get(U),
          t = m.get(z);
        return (
          e != null &&
          e.accountKey === h.accountKey &&
          e.clientThreadId === h.clientThreadId &&
          t?.kind === `codex` &&
          !t.disableSubmit &&
          t.accountId === _?.accountId &&
          t.pageId === _?.pageId &&
          (e.hostId !== `local` || t.sourceId === _?.sourceId)
        );
      }),
      (t[10] = _?.accountId),
      (t[11] = _?.pageId),
      (t[12] = _?.sourceId),
      (t[13] = m),
      (t[14] = h.accountKey),
      (t[15] = h.clientThreadId),
      (t[16] = E))
    : (E = t[16]);
  let D;
  t[17] !== p || t[18] !== h
    ? ((D = (e) => p(e, h)), (t[17] = p), (t[18] = h), (t[19] = D))
    : (D = t[19]);
  let k;
  return (
    t[20] !== n ||
    t[21] !== i ||
    t[22] !== f ||
    t[23] !== u ||
    t[24] !== d ||
    t[25] !== l ||
    t[26] !== _ ||
    t[27] !== v ||
    t[28] !== o ||
    t[29] !== c ||
    t[30] !== h.hostId ||
    t[31] !== C ||
    t[32] !== T ||
    t[33] !== E ||
    t[34] !== D
      ? ((k = (0, H.jsx)(Ke, {
          artifactBindingRef: n,
          composerProps: i,
          hostId: h.hostId,
          aboveComposerContent: C,
          context: _,
          presentation: o,
          selectedProject: c,
          onProjectChange: l,
          isThreadHistoryLoading: u,
          isThreadResuming: T,
          isThreadUnavailable: d,
          isResponseInProgress: f,
          session: v,
          isSessionCurrent: E,
          reserveContent: !1,
          onConversationCreated: D,
          onPromptSubmitStart: Je,
        })),
        (t[20] = n),
        (t[21] = i),
        (t[22] = f),
        (t[23] = u),
        (t[24] = d),
        (t[25] = l),
        (t[26] = _),
        (t[27] = v),
        (t[28] = o),
        (t[29] = c),
        (t[30] = h.hostId),
        (t[31] = C),
        (t[32] = T),
        (t[33] = E),
        (t[34] = D),
        (t[35] = k))
      : (k = t[35]),
    k
  );
}
function Je() {}
var Ye, Xe, H, U, Ze, Qe;
function $e() {
  return ($e = e(() => {
    ((Ye = E()),
      x(),
      (Xe = y()),
      c(),
      de(),
      Me(),
      l(),
      S(),
      A(),
      Ge(),
      He(),
      P(),
      (H = b()),
      (U = f(r, ({ scope: e }) => {
        let t = e.get(ge)?.getSession(e);
        return t?.clientThreadId === e.value.clientThreadId ? t : null;
      })),
      (Ze = f(r, ({ get: e }) => {
        let t = e(z),
          n = e(U);
        return n != null && t?.kind === `codex` && t.accountId === n.accountId
          ? {
              accountId: t.accountId,
              clientThreadId: n.clientThreadId,
              conversationId: n.conversationId,
              hasConversation: n.conversationId != null,
              pageId: t.pageId,
              sourceId: t.sourceId,
              title: t.pageId,
            }
          : null;
      })),
      (Qe = f(r, ({ get: e }) => {
        let t = e(Ve),
          n = e(z);
        return t != null &&
          n?.kind === `codex` &&
          t.accountId === n.accountId &&
          e(ce, t.pageId) === n.pageId
          ? t.prompt
          : void 0;
      })));
  }))();
}
function et(e) {
  let t = (0, tt.c)(17),
    {
      artifactBindingRef: n,
      composerProps: r,
      presentation: i,
      isThreadHistoryLoading: a,
      isThreadUnavailable: o,
      isResponseInProgress: s,
    } = e,
    c = w(I),
    l = O(ae),
    u = O(_e),
    d;
  t[0] === c
    ? (d = t[1])
    : ((d = (e) => {
        c.set(j, c.value.clientThreadId, e);
      }),
      (t[0] = c),
      (t[1] = d));
  let f = d,
    p = l ? r : void 0,
    m;
  t[2] === l
    ? (m = t[3])
    : ((m = l ? null : (0, W.jsx)(Oe, {})), (t[2] = l), (t[3] = m));
  let h = r?.selectedProject ?? u,
    g;
  t[4] === c
    ? (g = t[5])
    : ((g = (e, t) => ne(c, t, e)), (t[4] = c), (t[5] = g));
  let _;
  return (
    t[6] !== n ||
    t[7] !== s ||
    t[8] !== a ||
    t[9] !== o ||
    t[10] !== f ||
    t[11] !== i ||
    t[12] !== p ||
    t[13] !== m ||
    t[14] !== h ||
    t[15] !== g
      ? ((_ = (0, W.jsx)(qe, {
          artifactBindingRef: n,
          composerProps: p,
          aboveComposerContent: m,
          presentation: i,
          selectedProject: h,
          onProjectChange: f,
          isThreadHistoryLoading: a,
          isThreadUnavailable: o,
          isResponseInProgress: s,
          onConversationCreated: g,
        })),
        (t[6] = n),
        (t[7] = s),
        (t[8] = a),
        (t[9] = o),
        (t[10] = f),
        (t[11] = i),
        (t[12] = p),
        (t[13] = m),
        (t[14] = h),
        (t[15] = g),
        (t[16] = _))
      : (_ = t[16]),
    _
  );
}
var tt, W;
function nt() {
  return (nt = e(() => {
    ((tt = E()), x(), $e(), k(), se(), ke(), B(), R(), (W = b()));
  }))();
}
function rt(e) {
  let t = (0, it.c)(27),
    n = w(r),
    i = g(),
    a = O(L),
    o = O(ot),
    s = O(z),
    c = O(ae),
    l = O(me.activeTab$),
    u = O(ee),
    d = s?.kind === `codex` ? s : null,
    f = (0, G.useRef)(null),
    p;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = () => () => {
        (f.current?.dispose(), (f.current = null));
      }),
      (t[0] = p))
    : (p = t[0]);
  let m = d?.pageId,
    h = d?.sourceId,
    _ = d?.documentType,
    y;
  (t[1] !== a.accountId ||
  t[2] !== a.clientThreadId ||
  t[3] !== m ||
  t[4] !== h ||
  t[5] !== _
    ? ((y = [a.accountId, a.clientThreadId, m, h, _]),
      (t[1] = a.accountId),
      (t[2] = a.clientThreadId),
      (t[3] = m),
      (t[4] = h),
      (t[5] = _),
      (t[6] = y))
    : (y = t[6]),
    (0, G.useLayoutEffect)(p, y));
  let b = O(at),
    x = O(te),
    S = O(Ie),
    C = O(J),
    T = O(Pe),
    E;
  t[7] !== x || t[8] !== b || t[9] !== S || t[10] !== C
    ? ((E = (e, t) =>
        (0, q.jsx)(et, {
          artifactBindingRef: f,
          composerProps: e,
          presentation: t,
          isThreadHistoryLoading: S || x || b || C != null,
          isThreadUnavailable: !1,
          isResponseInProgress: e.isResponseInProgress === !0,
        })),
      (t[7] = x),
      (t[8] = b),
      (t[9] = S),
      (t[10] = C),
      (t[11] = E))
    : (E = t[11]);
  let D = E,
    k = s?.kind === `chatgpt` && s.page != null,
    A =
      !T &&
      !(
        s == null &&
        !c &&
        u === `content` &&
        l?.tabType.kind === `space-page`
      ) &&
      !k,
    j;
  t[12] === n ? (j = t[13]) : ((j = () => Re(n)), (t[12] = n), (t[13] = j));
  let M;
  t[14] !== D || t[15] !== A || t[16] !== j
    ? ((M = (0, q.jsx)(Ae, {
        renderComposer: D,
        showComposer: A,
        onNewChat: j,
      })),
      (t[14] = D),
      (t[15] = A),
      (t[16] = j),
      (t[17] = M))
    : (M = t[17]);
  let N;
  t[18] !== o || t[19] !== M
    ? ((N = (0, q.jsx)(v, { scope: I, value: o, children: M })),
      (t[18] = o),
      (t[19] = M),
      (t[20] = N))
    : (N = t[20]);
  let P;
  t[21] !== i || t[22] !== k
    ? ((P =
        k && i ? (0, K.createPortal)((0, q.jsx)(he, {}), document.body) : null),
      (t[21] = i),
      (t[22] = k),
      (t[23] = P))
    : (P = t[23]);
  let F;
  return (
    t[24] !== P || t[25] !== N
      ? ((F = (0, q.jsxs)(q.Fragment, { children: [N, P] })),
        (t[24] = P),
        (t[25] = N),
        (t[26] = F))
      : (F = t[26]),
    F
  );
}
var it, G, K, q, at, J, ot;
function st() {
  return (st = e(() => {
    ((it = E()),
      x(),
      (G = y()),
      (K = u()),
      _(),
      ve(),
      xe(),
      de(),
      je(),
      be(),
      le(),
      k(),
      l(),
      Fe(),
      B(),
      N(),
      i(),
      Le(),
      nt(),
      R(),
      (q = b()),
      (at = f(
        r,
        ({ get: e, scope: t }) =>
          e(V)?.clientThreadId === t.value.clientThreadId,
      )),
      (J = f(r, ({ get: e }) => {
        let t = e(L);
        return e(ye, {
          clientThreadId: t.clientThreadId,
          conversationId: t.conversationId,
          hostId: e(m, t.conversationId),
        });
      })),
      (ot = f(r, ({ get: e }) => {
        let t = e(L);
        return {
          ...F(
            e(J) == null ? t.conversationId : null,
            `main`,
            null,
            t.clientThreadId,
          ),
          allowExecutionSelection: t.conversationId == null,
        };
      })));
  }))();
}
function ct(e) {
  let t = (0, Y.c)(17),
    n = w(r),
    i = O(V),
    a = O(L),
    o,
    s;
  if (
    (t[0] === n
      ? ((o = t[1]), (s = t[2]))
      : ((o = () => n.watch(lt)),
        (s = [n]),
        (t[0] = n),
        (t[1] = o),
        (t[2] = s)),
    (0, X.useLayoutEffect)(o, s),
    i == null ||
      n.value.clientThreadId !== i.sourceSession.clientThreadId ||
      a.accountKey !== i.sourceSession.accountKey ||
      a.clientThreadId !== i.sourceSession.clientThreadId)
  )
    return null;
  let c;
  t[3] !== i.clientThreadId || t[4] !== i.sourceSession
    ? ((c = {
        key: `/space`,
        disableSideChats: !0,
        session: {
          ...i.sourceSession,
          clientThreadId: i.clientThreadId,
          conversationId: null,
        },
        singleChat: !0,
      }),
      (t[3] = i.clientThreadId),
      (t[4] = i.sourceSession),
      (t[5] = c))
    : (c = t[5]);
  let l;
  t[6] !== n.value.pathname ||
  t[7] !== n.value.routeTemplate ||
  t[8] !== n.value.search ||
  t[9] !== c
    ? ((l = {
        pathname: n.value.pathname,
        search: n.value.search,
        routeTemplate: n.value.routeTemplate,
        routeKind: `other`,
        persistentWorkspace: c,
      }),
      (t[6] = n.value.pathname),
      (t[7] = n.value.routeTemplate),
      (t[8] = n.value.search),
      (t[9] = c),
      (t[10] = l))
    : (l = t[10]);
  let u;
  t[11] === i
    ? (u = t[12])
    : ((u = (0, Z.jsx)(ut, { pending: i })), (t[11] = i), (t[12] = u));
  let d;
  return (
    t[13] !== i.clientThreadId || t[14] !== l || t[15] !== u
      ? ((d = (0, Z.jsx)(
          fe,
          { contentChat: Ce, route: l, children: u },
          i.clientThreadId,
        )),
        (t[13] = i.clientThreadId),
        (t[14] = l),
        (t[15] = u),
        (t[16] = d))
      : (d = t[16]),
    d
  );
}
function lt(e) {
  let { get: t, set: r } = e,
    i = t(ue);
  i != null && i !== t(n)?.key && r(ue, null);
}
function ut(e) {
  let t = (0, Y.c)(4),
    { pending: i } = e,
    a = w(r),
    o,
    s;
  return (
    t[0] !== i || t[1] !== a
      ? ((o = () => {
          if (!ze(a, i)) {
            a.get(V) === i && a.set(V, null);
            return;
          }
          requestAnimationFrame(() => {
            a.get(L).clientThreadId === i.clientThreadId &&
              (a.get(n)?.key ?? null) === i.navigationKey &&
              pe(i.clientThreadId);
          });
        }),
        (s = [i, a]),
        (t[0] = i),
        (t[1] = a),
        (t[2] = o),
        (t[3] = s))
      : ((o = t[2]), (s = t[3])),
    (0, X.useLayoutEffect)(o, s),
    null
  );
}
var Y, X, Z;
function dt() {
  return (dt = e(() => {
    ((Y = E()),
      x(),
      (X = y()),
      Te(),
      o(),
      l(),
      oe(),
      Le(),
      we(),
      R(),
      (Z = b()));
  }))();
}
function ft(e) {
  let t = (0, pt.c)(9),
    n = O(a),
    r = O(re),
    i = O(C),
    o;
  t[0] !== r || t[1] !== n || t[2] !== i
    ? ((o = n
        ? (0, Q.jsxs)(Q.Fragment, {
            children: [
              (0, Q.jsx)(We, {}),
              (0, Q.jsx)(mt, {}, JSON.stringify([r, i])),
              r == null
                ? null
                : (0, Q.jsx)(v, {
                    scope: Ee,
                    value: { accountId: r, userId: i },
                    children: (0, Q.jsx)(ht, {}),
                  }),
            ],
          })
        : null),
      (t[0] = r),
      (t[1] = n),
      (t[2] = i),
      (t[3] = o))
    : (o = t[3]);
  let s, c, l;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Q.jsx)(M, { workspace: ie })),
      (c = (0, Q.jsx)(ct, {})),
      (l = (0, Q.jsx)(rt, {})),
      (t[4] = s),
      (t[5] = c),
      (t[6] = l))
    : ((s = t[4]), (c = t[5]), (l = t[6]));
  let u;
  return (
    t[7] === o
      ? (u = t[8])
      : ((u = (0, Q.jsxs)(Q.Fragment, { children: [o, s, c, l] })),
        (t[7] = o),
        (t[8] = u)),
    u
  );
}
var pt, Q, mt, ht;
function $() {
  return ($ = e(() => {
    ((pt = E()),
      x(),
      T(),
      D(),
      Se(),
      h(),
      De(),
      Ue(),
      P(),
      st(),
      dt(),
      R(),
      (Q = b()),
      t(),
      (mt = p(
        async () =>
          (
            await d(
              async () => {
                let { ChatGptEntityPanel: e } = await import(
                  `./chatgpt-entity-panel-b2d32b7c4f58.js`
                );
                return { ChatGptEntityPanel: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
              import.meta.url,
            )
          ).ChatGptEntityPanel,
      )),
      (ht = p(
        async () =>
          (
            await d(
              async () => {
                let { LibraryUploadStatus: e } = await import(
                  `./library-uploads-d61402a48ba4.js`
                );
                return { LibraryUploadStatus: e };
              },
              __vite__mapDeps([7, 1, 2, 3, 8, 5, 6, 9, 10]),
              import.meta.url,
            )
          ).LibraryUploadStatus,
      )));
  }))();
}
$();
export { ft as SpacesWorkspaceShell };
//# sourceMappingURL=shell-831091c8f097.js.map
