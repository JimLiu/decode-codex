import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Atn as n,
  BKt as r,
  BT as i,
  Bvt as a,
  D$ as o,
  Dtn as s,
  GJt as c,
  Gvt as l,
  HE as u,
  HMt as d,
  Hcn as f,
  Hdn as p,
  IKt as m,
  KJt as h,
  ME as g,
  Nin as _,
  Oin as v,
  Otn as y,
  P$ as b,
  P7t as x,
  PE as S,
  Qpt as C,
  RSt as w,
  Rdn as T,
  Rin as E,
  Stn as D,
  Ucn as O,
  VE as k,
  VMt as A,
  Y5t as j,
  YMt as M,
  ZRt as N,
  _7t as P,
  _dn as F,
  cE as I,
  cfn as L,
  eln as R,
  f7t as z,
  iJt as B,
  ikt as V,
  jjt as ee,
  k7t as te,
  kjt as ne,
  ktn as re,
  lE as ie,
  lkt as H,
  m7t as U,
  mkt as W,
  n7t as ae,
  nMt as oe,
  pkt as se,
  qMt as ce,
  sfn as le,
  udn as ue,
  xtn as de,
  y7t as fe,
  zT as pe,
} from "./app-shared-122c56612a72.js";
import {
  Akn as me,
  GFn as he,
  Kkn as ge,
  SAn as _e,
  Wxn as ve,
  aut as ye,
  eAn as be,
  eut as xe,
  iAn as Se,
  iOt as Ce,
  lOt as we,
  oOt as Te,
  qFn as Ee,
  qkn as De,
  rOt as Oe,
  zkn as ke,
} from "./app-initial-69cd8dbddec5.js";
import { $r as G, ei as Ae } from "./app-primary-1a9a7a89414a.js";
import {
  n as je,
  r as Me,
} from "./thread-scroll-controller-context-value-de2c61d97741.js";
import {
  n as Ne,
  t as Pe,
} from "./conversation-navigation-state-acb8ac21749f.js";
function Fe(e) {
  let t = (0, K.c)(5),
    n = e.loading || e.suggestions.length > 0,
    r;
  t[0] !== n || t[1] !== e
    ? ((r = n || e.reserveSpace ? (0, J.jsx)(Ie, { ...e }) : null),
      (t[0] = n),
      (t[1] = e),
      (t[2] = r))
    : (r = t[2]);
  let i;
  return (
    t[3] === r
      ? (i = t[4])
      : ((i = (0, J.jsx)(s, { initial: !1, children: r })),
        (t[3] = r),
        (t[4] = i)),
    i
  );
}
function Ie(e) {
  let t = (0, K.c)(44),
    {
      loading: r,
      suggestions: a,
      visible: o,
      onLoadingVisible: c,
      onSelect: l,
      onVisible: u,
    } = e,
    d = E(),
    p = n(),
    m = r || a.length > 0,
    h = o && p && m,
    v = i(),
    y = (0, q.useRef)(null),
    b;
  t[0] !== h || t[1] !== u
    ? ((b = (e) => {
        h && u(e);
      }),
      (t[0] = h),
      (t[1] = u),
      (t[2] = b))
    : (b = t[2]);
  let x = (0, q.useEffectEvent)(b),
    S = v ? 0 : 0.35,
    C;
  t[3] === S
    ? (C = t[4])
    : ((C = { duration: S, ease: `easeOut` }), (t[3] = S), (t[4] = C));
  let w = C,
    T;
  t[5] !== h || t[6] !== r || t[7] !== x
    ? ((T = () => {
        let e = y.current;
        if (e == null || r || !h) return;
        let t = new IntersectionObserver(
          (e) => {
            for (let t of e) {
              let e = t.target.getAttribute(`data-suggestion-index`);
              t.isIntersecting &&
                t.intersectionRect.width > 0 &&
                t.intersectionRect.height > 0 &&
                e != null &&
                x(Number(e));
            }
          },
          { root: e },
        );
        for (let n of e.querySelectorAll(`[data-suggestion-index]`))
          t.observe(n);
        return () => t.disconnect();
      }),
      (t[5] = h),
      (t[6] = r),
      (t[7] = x),
      (t[8] = T))
    : (T = t[8]);
  let O;
  (t[9] !== h || t[10] !== r || t[11] !== a
    ? ((O = [h, r, a]), (t[9] = h), (t[10] = r), (t[11] = a), (t[12] = O))
    : (O = t[12]),
    (0, q.useEffect)(T, O));
  let k = !h && `pointer-events-none`,
    A;
  t[13] === k
    ? (A = t[14])
    : ((A = f(`flow-root h-14 min-w-0 pb-4 select-none`, k)),
      (t[13] = k),
      (t[14] = A));
  let j = !h,
    M = !h,
    N;
  t[15] === d
    ? (N = t[16])
    : ((N = d.formatMessage({
        id: `chatgptConversations.followups.label`,
        defaultMessage: `Follow-up suggestions`,
        description: `Accessible label for suggested questions above the ChatGPT conversation composer`,
      })),
      (t[15] = d),
      (t[16] = N));
  let P = h ? void 0 : `true`,
    F;
  t[17] === v
    ? (F = t[18])
    : ((F = !v && { opacity: 0 }), (t[17] = v), (t[18] = F));
  let I = +!!o,
    L;
  t[19] === I ? (L = t[20]) : ((L = { opacity: I }), (t[19] = I), (t[20] = L));
  let R;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = { opacity: 0 }), (t[21] = R))
    : (R = t[21]);
  let z;
  t[22] !== m ||
  t[23] !== h ||
  t[24] !== r ||
  t[25] !== c ||
  t[26] !== l ||
  t[27] !== v ||
  t[28] !== a ||
  t[29] !== w
    ? ((z = m
        ? (0, J.jsxs)(D.div, {
            ref: (e) => {
              ((y.current = e), e != null && r && h && c?.());
            },
            className: `horizontal-scroll-fade-mask -my-2 hide-scrollbar flex min-w-0 overflow-x-auto overflow-y-hidden overscroll-x-none py-2 [--edge-fade-distance:2rem]`,
            layoutScroll: !0,
            initial: !1,
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: w,
            children: [
              r
                ? (0, J.jsx)(`span`, {
                    role: `status`,
                    className: `sr-only`,
                    children: (0, J.jsx)(_, {
                      id: `chatgptConversations.followups.loading`,
                      defaultMessage: `Loading suggestions`,
                      description: `Screen reader status while follow-up suggestions for the completed ChatGPT answer are loading`,
                    }),
                  })
                : null,
              (0, J.jsx)(`div`, {
                className: `flex w-max shrink-0 items-center gap-2 px-toolbar md:mx-auto md:px-0`,
                children: (r ? [null, null, null] : a).map((e, t) =>
                  (0, J.jsx)(
                    D.div,
                    {
                      className: `shrink-0`,
                      layout: !v,
                      initial: r || v ? !1 : { opacity: 0 },
                      animate: { opacity: 1 },
                      transition: w,
                      children:
                        e == null
                          ? (0, J.jsx)(he, { variant: `conversation-followup` })
                          : (0, J.jsx)(g, {
                              color: `conversationFollowup`,
                              size: `conversationFollowup`,
                              "data-suggestion-index": t,
                              onClick: () => {
                                h && l(t);
                              },
                              children: (0, J.jsx)(
                                D.span,
                                {
                                  className: `block`,
                                  layout: !v,
                                  initial: !v && { opacity: 0 },
                                  animate: { opacity: 1 },
                                  transition: w,
                                  children: e.title,
                                },
                                e.id,
                              ),
                            }),
                    },
                    t,
                  ),
                ),
              }),
            ],
          })
        : null),
      (t[22] = m),
      (t[23] = h),
      (t[24] = r),
      (t[25] = c),
      (t[26] = l),
      (t[27] = v),
      (t[28] = a),
      (t[29] = w),
      (t[30] = z))
    : (z = t[30]);
  let B;
  t[31] === z
    ? (B = t[32])
    : ((B = (0, J.jsx)(s, { initial: !1, children: z })),
      (t[31] = z),
      (t[32] = B));
  let V;
  return (
    t[33] !== r ||
    t[34] !== N ||
    t[35] !== P ||
    t[36] !== F ||
    t[37] !== L ||
    t[38] !== B ||
    t[39] !== A ||
    t[40] !== j ||
    t[41] !== M ||
    t[42] !== w
      ? ((V = (0, J.jsx)(D.div, {
          className: A,
          role: `group`,
          "aria-hidden": j,
          inert: M,
          "aria-label": N,
          "aria-busy": r,
          "data-conversation-followup-shelf": !0,
          "data-conversation-followup-reserved-hidden": P,
          initial: F,
          animate: L,
          exit: R,
          transition: w,
          children: B,
        })),
        (t[33] = r),
        (t[34] = N),
        (t[35] = P),
        (t[36] = F),
        (t[37] = L),
        (t[38] = B),
        (t[39] = A),
        (t[40] = j),
        (t[41] = M),
        (t[42] = w),
        (t[43] = V))
      : (V = t[43]),
    V
  );
}
var K, q, J;
function Le() {
  return (Le = e(() => {
    ((K = le()),
      O(),
      y(),
      de(),
      re(),
      (q = L()),
      v(),
      S(),
      Ee(),
      pe(),
      (J = R()));
  }))();
}
var Re, Y, X;
function ze() {
  return (ze = e(() => {
    (z(),
      ue(),
      W(),
      h(),
      ee(),
      l(),
      ve(),
      Ae(),
      (Re = T({
        id: p().trim().min(1),
        title: p().trim().min(1),
        body: p().trim().min(1),
        icon: p().nullable().optional(),
        tier: F([`t1`, `t2`, `t3`]),
        source_id: p().nullable().optional(),
      })),
      (Y = x(
        c,
        (e, { get: t }) => {
          let n = t(H),
            r = t(V),
            i = t(me, e),
            a = t(ke, e),
            o = t(be, e);
          if (
            n == null ||
            r == null ||
            i == null ||
            a == null ||
            !t(se) ||
            t(G) == null ||
            t(Se, e) !== `idle` ||
            t(_e, e) ||
            o?.active ||
            o?.retryPending
          )
            return null;
          let s = t(ge, e);
          if (s == null) return null;
          let c = s[a]?.message;
          if (
            o?.protectionType != null &&
            w({ current_node: a, mapping: s })[0]?.id === o.promptMessageId
          )
            return null;
          let l = t(De, e)[a];
          return c?.author.role !== `assistant` ||
            c.status !== `finished_successfully` ||
            c.metadata?.conversation_followup_suggestions_eligible !== !0 ||
            c.metadata.is_visually_hidden_from_conversation === !0 ||
            c.metadata.is_error === !0 ||
            l != null
            ? null
            : {
                userId: n,
                accountId: r,
                conversationId: i,
                assistantMessageId: a,
              };
        },
        {
          isEqual: (e, t) =>
            e?.userId === t?.userId &&
            e?.accountId === t?.accountId &&
            e?.conversationId === t?.conversationId &&
            e?.assistantMessageId === t?.assistantMessageId,
        },
      )),
      (X = te(c, (e, { get: t }) => ({
        queryKey: [`conversation-followup-suggestions`, e],
        staleTime: 1 / 0,
        gcTime: 18e5,
        retry: (e, t) =>
          e < 1 &&
          t instanceof ne &&
          t.errorCode !== `conversation_followup_deadline_exceeded` &&
          (t.errorKind === `network` || t.status === 408 || t.status >= 500),
        retryDelay: 500,
        retryOnMount: !1,
        refetchOnMount: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        queryFn: async ({ signal: n }) => {
          let r = t(G),
            i = () => {
              if (
                (n.throwIfAborted(),
                r == null ||
                  t(G) !== r ||
                  t(H) !== e.userId ||
                  t(V) !== e.accountId ||
                  r.get(`enable_web`, !1) !== !0)
              )
                throw new DOMException(
                  `Conversation followups are no longer eligible`,
                  `AbortError`,
                );
            };
          i();
          let o = new AbortController(),
            s;
          try {
            let t = await Promise.race([
              a.safePost(
                `/conversation/{conversation_id}/followup_suggestions`,
                {
                  parameters: { path: { conversation_id: e.conversationId } },
                  requestBody: { assistant_message_id: e.assistantMessageId },
                  signal: AbortSignal.any([n, o.signal]),
                },
              ),
              new Promise((e, t) => {
                s = setTimeout(() => {
                  (t(
                    new DOMException(
                      `Conversation followups timed out`,
                      `TimeoutError`,
                    ),
                  ),
                    o.abort());
                }, 13e3);
              }),
            ]);
            if (
              (i(),
              t.conversation_id !== e.conversationId ||
                t.assistant_message_id !== e.assistantMessageId)
            )
              return [];
            let r = new Set();
            return (t.suggestions ?? []).flatMap((e) => {
              let t = Re.safeParse(e);
              return !t.success || r.has(t.data.id)
                ? []
                : (r.add(t.data.id), [t.data]);
            });
          } finally {
            clearTimeout(s);
          }
        },
      }))));
  }))();
}
function Be(e) {
  let t = (0, Z.c)(14),
    n = P(Y, e.conversationId),
    r = ae(),
    i = new URLSearchParams(r.search),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = { name: `automations.cloud.scheduled-tasks` }), (t[0] = a))
    : (a = t[0]);
  let { isCapable: o } = P(k, a),
    s =
      i.get(`messageId`) === `finalAgentTurnStart` &&
      !!i.get(`automationId`) &&
      o,
    c = n?.accountId ?? null,
    l;
  t[1] !== r.key || t[2] !== c
    ? ((l = { locationKey: r.key, accountId: c }),
      (t[1] = r.key),
      (t[2] = c),
      (t[3] = l))
    : (l = t[3]);
  let u = P(Ne, l);
  if (n == null || (s && !u)) return null;
  let d = Ve,
    f;
  t[4] !== n || t[5] !== r.key || t[6] !== u
    ? ((f = JSON.stringify([n, r.key, u])),
      (t[4] = n),
      (t[5] = r.key),
      (t[6] = u),
      (t[7] = f))
    : (f = t[7]);
  let p =
      i.has(`message`) ||
      (i.has(`messageId`) && i.get(`messageId`) !== `finalAgentTurn` && !s),
    m;
  return (
    t[8] !== d || t[9] !== n || t[10] !== e || t[11] !== f || t[12] !== p
      ? ((m = (0, $.jsx)(d, { ...e, identity: n, hasMessageTarget: p }, f)),
        (t[8] = d),
        (t[9] = n),
        (t[10] = e),
        (t[11] = f),
        (t[12] = p),
        (t[13] = m))
      : (m = t[13]),
    m
  );
}
function Ve(e) {
  let t = (0, Z.c)(38),
    {
      identity: n,
      hasMessageTarget: i,
      conversationId: a,
      isSubmissionCurrent: s,
      onSubmit: c,
      ready: l,
    } = e,
    u = U(o),
    d = fe(G),
    f = ce(),
    p = Me(),
    m = r(),
    h = fe(xe),
    g;
  t[0] === p ? (g = t[1]) : ((g = () => qe(p)), (t[0] = p), (t[1] = g));
  let [_] = (0, Q.useState)(g),
    v = (0, Q.useSyncExternalStore)(
      _.subscribe,
      _.getSnapshot,
      _.getServerSnapshot,
    ),
    [y, b] = (0, Q.useState)(!1),
    x = l && !m && !h && !y && !v.overlayOpen && (!i || v.userReachedBottom),
    S = x && v.atBottom,
    C;
  t[2] !== a ||
  t[3] !== n ||
  t[4] !== s ||
  t[5] !== d ||
  t[6] !== S ||
  t[7] !== l ||
  t[8] !== u ||
  t[9] !== _
    ? ((C = (e) => _.attach(e, S, d, () => l && u.get(Y, a) === n && s())),
      (t[2] = a),
      (t[3] = n),
      (t[4] = s),
      (t[5] = d),
      (t[6] = S),
      (t[7] = l),
      (t[8] = u),
      (t[9] = _),
      (t[10] = C))
    : (C = t[10]);
  let w = C,
    T = S && d != null && v.admittedLayer === d,
    E = !T,
    D;
  t[11] === E
    ? (D = t[12])
    : ((D = { disableExposureLog: E }), (t[11] = E), (t[12] = D));
  let O = M(`1811711706`, D),
    k;
  t[13] === O
    ? (k = t[14])
    : ((k = O.get(`enable_web`, !1)), (t[13] = O), (t[14] = k));
  let j = k === !0,
    N;
  t[15] !== a ||
  t[16] !== i ||
  t[17] !== n ||
  t[18] !== s ||
  t[19] !== d ||
  t[20] !== m ||
  t[21] !== u ||
  t[22] !== f ||
  t[23] !== y ||
  t[24] !== _
    ? ((N = () =>
        u.get(Y, a) === n &&
        u.get(G) === d &&
        A(f, `1811711706`, { disableExposureLog: !0 }).get(`enable_web`, !1) ===
          !0 &&
        s() &&
        !m &&
        !u.get(xe) &&
        (y || _.isAtBottom()) &&
        !_.hasOverlay() &&
        (!i || _.getSnapshot().userReachedBottom)),
      (t[15] = a),
      (t[16] = i),
      (t[17] = n),
      (t[18] = s),
      (t[19] = d),
      (t[20] = m),
      (t[21] = u),
      (t[22] = f),
      (t[23] = y),
      (t[24] = _),
      (t[25] = N))
    : (N = t[25]);
  let P = ie(N),
    F = !x,
    I;
  t[26] !== n ||
  t[27] !== P ||
  t[28] !== d ||
  t[29] !== c ||
  t[30] !== x ||
  t[31] !== j ||
  t[32] !== T
    ? ((I = j
        ? (0, $.jsx)(He, {
            identity: n,
            retainSuggestions: x && d != null,
            visible: T,
            isSubmissionCurrent: P,
            onSubmit: c,
            onSubmittingChange: b,
          })
        : null),
      (t[26] = n),
      (t[27] = P),
      (t[28] = d),
      (t[29] = c),
      (t[30] = x),
      (t[31] = j),
      (t[32] = T),
      (t[33] = I))
    : (I = t[33]);
  let L;
  return (
    t[34] !== w || t[35] !== F || t[36] !== I
      ? ((L = (0, $.jsx)(`div`, { ref: w, hidden: F, children: I })),
        (t[34] = w),
        (t[35] = F),
        (t[36] = I),
        (t[37] = L))
      : (L = t[37]),
    L
  );
}
function He(e) {
  let t = (0, Z.c)(40),
    {
      identity: n,
      retainSuggestions: r,
      visible: i,
      isSubmissionCurrent: a,
      onSubmit: s,
      onSubmittingChange: c,
    } = e,
    l = U(o),
    u = (0, Q.useRef)(!1),
    [d] = (0, Q.useState)(Ge),
    f;
  t[0] === i ? (f = t[1]) : ((f = { enabled: i }), (t[0] = i), (t[1] = f));
  let { data: p, isFetching: m, isError: h } = P(X, n, f),
    g = !i || !m,
    _;
  t[2] === g
    ? (_ = t[3])
    : ((_ = { disableExposureLog: g }), (t[2] = g), (t[3] = _));
  let v = M(`1811711706`, _),
    y;
  t[4] === v
    ? (y = t[5])
    : ((y = v.get(`show_loading_state`, !0)), (t[4] = v), (t[5] = y));
  let b = y,
    [x, S] = (0, Q.useState)(!1);
  !r && x && S(!1);
  let C, w;
  (t[6] !== n || t[7] !== r || t[8] !== l
    ? ((C = () => {
        if (r)
          return () => {
            l.query.cancel(X, n, { exact: !0 });
          };
      }),
      (w = [l, n, r]),
      (t[6] = n),
      (t[7] = r),
      (t[8] = l),
      (t[9] = C),
      (t[10] = w))
    : ((C = t[9]), (w = t[10])),
    (0, Q.useLayoutEffect)(C, w));
  let T;
  t[11] !== n ||
  t[12] !== a ||
  t[13] !== s ||
  t[14] !== c ||
  t[15] !== l ||
  t[16] !== p ||
  t[17] !== i
    ? ((T = (e) => {
        let t = p?.[e];
        i &&
          !u.current &&
          p != null &&
          t != null &&
          a() &&
          ((u.current = !0),
          c(!0),
          s(t.body, {
            preserveDraft: !0,
            chosenSuggestion: {
              type: `reply`,
              source: `conversation_followup_suggestions`,
              index: e,
              suggestion_id: t.id,
              suggestion_tier: t.tier,
              suggestion_source_id: t.source_id,
              originating_assistant_message_id: n.assistantMessageId,
            },
            suggestions: p.map(We),
            isSubmissionCurrent: a,
          })
            .then((r) => {
              r === !0 &&
                l.get(H) === n.userId &&
                l.get(V) === n.accountId &&
                (Ke(l, n, t, e, `clicked`), l.query.setData(X, n, []));
            })
            .catch(Ue)
            .finally(() => {
              ((u.current = !1), c(!1));
            }));
      }),
      (t[11] = n),
      (t[12] = a),
      (t[13] = s),
      (t[14] = c),
      (t[15] = l),
      (t[16] = p),
      (t[17] = i),
      (t[18] = T))
    : (T = t[18]);
  let E = T,
    D = r ? `ready` : `unavailable`,
    O = r && (x || (!h && (p == null || p.length > 0))),
    k = r && m && b,
    A;
  t[19] !== r || t[20] !== p
    ? ((A = r ? (p ?? []) : []), (t[19] = r), (t[20] = p), (t[21] = A))
    : (A = t[21]);
  let j;
  t[22] === x
    ? (j = t[23])
    : ((j = () => {
        x || S(!0);
      }),
      (t[22] = x),
      (t[23] = j));
  let N;
  t[24] !== n ||
  t[25] !== a ||
  t[26] !== l ||
  t[27] !== d ||
  t[28] !== p ||
  t[29] !== i
    ? ((N = (e) => {
        let t = p?.[e];
        i &&
          t != null &&
          !d.has(t.id) &&
          a() &&
          (d.add(t.id), Ke(l, n, t, e, `shown`));
      }),
      (t[24] = n),
      (t[25] = a),
      (t[26] = l),
      (t[27] = d),
      (t[28] = p),
      (t[29] = i),
      (t[30] = N))
    : (N = t[30]);
  let F;
  return (
    t[31] !== E ||
    t[32] !== O ||
    t[33] !== k ||
    t[34] !== A ||
    t[35] !== j ||
    t[36] !== N ||
    t[37] !== D ||
    t[38] !== i
      ? ((F = (0, $.jsx)(
          Fe,
          {
            reserveSpace: O,
            loading: k,
            suggestions: A,
            visible: i,
            onLoadingVisible: j,
            onSelect: E,
            onVisible: N,
          },
          D,
        )),
        (t[31] = E),
        (t[32] = O),
        (t[33] = k),
        (t[34] = A),
        (t[35] = j),
        (t[36] = N),
        (t[37] = D),
        (t[38] = i),
        (t[39] = F))
      : (F = t[39]),
    F
  );
}
function Ue() {}
function We(e) {
  return e.title;
}
function Ge() {
  return new Set();
}
function Ke(e, n, r, i, a) {
  t(e, Oe, {
    interactionType:
      a === `shown`
        ? Ce.CHATGPT_CONVERSATION_FOLLOWUP_SUGGESTION_INTERACTION_TYPE_SHOWN
        : Ce.CHATGPT_CONVERSATION_FOLLOWUP_SUGGESTION_INTERACTION_TYPE_CLICKED,
    surface: Te.CHATGPT_CONVERSATION_FOLLOWUP_SUGGESTION_SURFACE_ABOVE_COMPOSER,
    source: `conversation_followup_shelf`,
    presentationMode: `horizontal_carousel`,
    conversationId: n.conversationId,
    messageId: n.assistantMessageId,
    position: oe(i + 1),
    suggestionId: r.id,
    suggestionTier: r.tier,
    suggestionSourceId: r.source_id ?? void 0,
  });
}
function qe(e) {
  let t = {
      atBottom: !1,
      admittedLayer: null,
      userReachedBottom: !1,
      overlayOpen: !1,
    },
    n = t,
    r = !1,
    i = !1,
    a = null,
    o = () => !1,
    s = new Set(),
    c = () =>
      document.querySelector(`:is(:popover-open, dialog[open])`) != null,
    l = () => {
      let t = e.getScrollElement();
      return !!(
        t &&
        t.clientHeight > 0 &&
        document.visibilityState === `visible` &&
        B(t) <= 2
      );
    },
    u = (e = n.userReachedBottom) => {
      let t = l(),
        u = c(),
        d = r && t && !u && i && o() ? a : null;
      if (
        n.atBottom !== t ||
        n.admittedLayer !== d ||
        n.userReachedBottom !== e ||
        n.overlayOpen !== u
      ) {
        n = {
          atBottom: t,
          admittedLayer: d,
          userReachedBottom: e,
          overlayOpen: u,
        };
        for (let e of s) e();
      }
    };
  return {
    getSnapshot: () => n,
    getServerSnapshot: () => t,
    isAtBottom: l,
    hasOverlay: c,
    subscribe: (e) => (
      s.add(e),
      () => {
        s.delete(e);
      }
    ),
    attach: (t, c, d, f) => {
      if (t == null) return;
      ((i = c), (a = d), (o = f));
      let p = () => {
          r && u();
        },
        m = new ResizeObserver(p);
      m.observe(t);
      let h = requestAnimationFrame(() => {
          h = requestAnimationFrame(() => {
            let t = e.getScrollElement();
            (t != null &&
              (m.observe(t),
              t.firstElementChild != null && m.observe(t.firstElementChild)),
              (r = !0),
              u());
          });
        }),
        g = e.addScrollListener(p),
        _ = e.addUserScrollListener((e) => {
          e <= 2 && l() && u(!0);
        });
      return (
        window.addEventListener(`resize`, p),
        document.addEventListener(`visibilitychange`, p),
        document.addEventListener(`toggle`, p, !0),
        () => {
          if (((r = !1), n.admittedLayer != null)) {
            n = { ...n, admittedLayer: null };
            for (let e of s) e();
          }
          (cancelAnimationFrame(h),
            g(),
            _(),
            m.disconnect(),
            window.removeEventListener(`resize`, p),
            document.removeEventListener(`visibilitychange`, p),
            document.removeEventListener(`toggle`, p, !0));
        }
      );
    },
  };
}
var Z, Q, $;
function Je() {
  return (Je = e(() => {
    ((Z = le()),
      C(),
      we(),
      z(),
      (Q = L()),
      j(),
      u(),
      W(),
      Pe(),
      ye(),
      m(),
      N(),
      b(),
      d(),
      je(),
      I(),
      Ae(),
      Le(),
      ze(),
      ($ = R()));
  }))();
}
Je();
export { Be as ConversationFollowupShelf };
//# sourceMappingURL=shelf-64896a06f896.js.map
