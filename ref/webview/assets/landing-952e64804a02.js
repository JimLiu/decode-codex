import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  APt as t,
  B5t as n,
  Ejt as r,
  GJt as i,
  Hpt as a,
  KJt as o,
  ME as s,
  NPt as c,
  Nin as l,
  Oin as u,
  PE as d,
  Rin as f,
  UPt as p,
  Y5t as m,
  YPt as h,
  _7t as g,
  cD as _,
  cfn as v,
  d7t as y,
  dDt as b,
  eln as x,
  f7t as S,
  i7t as C,
  ikt as w,
  k7t as T,
  kjt as E,
  lkt as D,
  m7t as O,
  mkt as k,
  n7t as ee,
  pDt as A,
  sfn as j,
  tD as M,
  y7t as N,
  zpt as P,
} from "./app-shared-122c56612a72.js";
import {
  $qt as F,
  Hpt as I,
  IPn as te,
  KLn as ne,
  LPn as re,
  Mqt as L,
  Qqt as R,
  Sq as ie,
  Vpt as ae,
  YLn as oe,
  bHt as z,
  jqt as B,
  lgn as se,
  ugn as ce,
  xHt as V,
  xq as le,
} from "./app-initial-69cd8dbddec5.js";
import { n as ue, t as de } from "./analytics-c2d2eed3ffa7.js";
import { r as fe, s as pe } from "./conversation-actions-67f03443bff8.js";
import { i as me, t as he } from "./run-results-state-f49e31f911c5.js";
import { n as ge, t as _e } from "./navigation-source-bc9672804618.js";
import { _ as ve, h as ye } from "./state-bd6292c4e270.js";
import { n as be, t as xe } from "./recommendations-23cfa835951c.js";
import { n as Se, r as Ce } from "./confirmation-9743ecd0f8ef.js";
function we(e) {
  let t = (0, H.c)(12),
    { emptyState: n } = e,
    r = O(i),
    a = f(),
    o = C(),
    [s, c] = (0, U.useState)(P),
    [l, u] = (0, U.useState)(!1),
    d = (0, U.useRef)(null),
    p,
    m;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = () => () => d.current?.abort()), (m = []), (t[0] = p), (t[1] = m))
    : ((p = t[0]), (m = t[1])),
    (0, U.useEffect)(p, m));
  let g;
  t[2] !== s || t[3] !== a || t[4] !== o || t[5] !== r
    ? ((g = (e) => {
        if (d.current != null) return;
        let t = new AbortController();
        ((d.current = t),
          u(!0),
          pe(r, {
            conversationId: s,
            conversationOrigin: r.get(ne) === `work` ? `tpp` : null,
            suggestion: e,
            signal: t.signal,
          })
            .then((e) => {
              t.signal.aborted ||
                (c(P()),
                o(b(e), {
                  state: {
                    sidebarArea: `scheduled`,
                    sidebarAutomationRecommendation: !0,
                  },
                }));
            })
            .catch(() => {
              t.signal.aborted ||
                r.get(h).danger(
                  a.formatMessage({
                    id: `automations.scheduled.recommendation.error`,
                    defaultMessage: `Couldn’t start this suggested task`,
                    description: `Error when opening the guided conversation for a recommended task fails`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `automations.scheduled.recommendation.error`,
                    },
                  },
                );
            })
            .finally(() => {
              ((d.current = null), t.signal.aborted || u(!1));
            }));
      }),
      (t[2] = s),
      (t[3] = a),
      (t[4] = o),
      (t[5] = r),
      (t[6] = g))
    : (g = t[6]);
  let _;
  return (
    t[7] !== s || t[8] !== n || t[9] !== l || t[10] !== g
      ? ((_ = (0, W.jsx)(xe, {
          active: !0,
          visible: !0,
          layout: `landing`,
          emptyState: n,
          conversationId: s,
          disabled: l,
          hasTaskRows: !1,
          onSelect: g,
        })),
        (t[7] = s),
        (t[8] = n),
        (t[9] = l),
        (t[10] = g),
        (t[11] = _))
      : (_ = t[11]),
    _
  );
}
var H, U, W;
function G() {
  return (G = e(() => {
    ((H = j()),
      S(),
      (U = v()),
      u(),
      m(),
      fe(),
      be(),
      a(),
      A(),
      oe(),
      p(),
      o(),
      (W = x()));
  }))();
}
function Te(e) {
  let r = (0, K.c)(35),
    { automationId: a, runId: o } = e,
    c = O(i),
    u = ee(),
    d = u.state,
    f = C(),
    p = I(),
    m = N(w),
    h;
  r[0] !== a || r[1] !== u.key || r[2] !== o
    ? ((h = { automationId: a, runId: o, locationKey: u.key }),
      (r[0] = a),
      (r[1] = u.key),
      (r[2] = o),
      (r[3] = h))
    : (h = r[3]);
  let {
      data: _,
      isFetchedAfterMount: v,
      isFetching: y,
      isError: b,
      refetch: x,
    } = g(Y, h),
    S = _?.last_run ?? (o == null ? _?.latest_update?.run : null),
    T = !v || y,
    E;
  r[4] !== m ||
  r[5] !== a ||
  r[6] !== b ||
  r[7] !== T ||
  r[8] !== u.key ||
  r[9] !== f ||
  r[10] !== p ||
  r[11] !== S ||
  r[12] !== c ||
  r[13] !== d?.navigationSource
    ? ((E = () => {
        T ||
          b ||
          S?.chat_ref == null ||
          c.get(t)?.key !== u.key ||
          c.get(w) !== m ||
          ve(c, {
            automationId: a,
            navigationSource: d?.navigationSource,
            run: S,
            navigate: f,
            navigateToLocalConversation: p,
            replace: !0,
          });
      }),
      (r[4] = m),
      (r[5] = a),
      (r[6] = b),
      (r[7] = T),
      (r[8] = u.key),
      (r[9] = f),
      (r[10] = p),
      (r[11] = S),
      (r[12] = c),
      (r[13] = d?.navigationSource),
      (r[14] = E))
    : (E = r[14]);
  let D = (0, q.useEffectEvent)(E),
    k;
  r[15] === D
    ? (k = r[16])
    : ((k = () => {
        D();
      }),
      (r[15] = D),
      (r[16] = k));
  let A;
  if (
    (r[17] !== b || r[18] !== T || r[19] !== S
      ? ((A = [S, T, b]), (r[17] = b), (r[18] = T), (r[19] = S), (r[20] = A))
      : (A = r[20]),
    (0, q.useEffect)(k, A),
    !T && !b && S?.chat_ref == null && o == null)
  ) {
    let e;
    r[21] === a
      ? (e = r[22])
      : ((e = new URLSearchParams({
          automationId: a,
          automationSource: `cloud`,
        }).toString()),
        (r[21] = a),
        (r[22] = e));
    let t;
    r[23] === e
      ? (t = r[24])
      : ((t = { pathname: `/scheduled`, search: e }), (r[23] = e), (r[24] = t));
    let i;
    return (
      r[25] !== d || r[26] !== t
        ? ((i = (0, J.jsx)(n, { to: t, replace: !0, state: d })),
          (r[25] = d),
          (r[26] = t),
          (r[27] = i))
        : (i = r[27]),
      i
    );
  }
  let j, M;
  r[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, J.jsx)(z.MainContentLayout, { layout: `thread-edge-scroll` })),
      (M = (0, J.jsx)(z.Header, { divider: !1, desktopPlacement: `titlebar` })),
      (r[28] = j),
      (r[29] = M))
    : ((j = r[28]), (M = r[29]));
  let P;
  return (
    r[30] !== b || r[31] !== T || r[32] !== x || r[33] !== S?.chat_ref
      ? ((P = (0, J.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col`,
          children: [
            j,
            M,
            T || (!b && S?.chat_ref != null)
              ? (0, J.jsx)(R, {})
              : (0, J.jsx)(B, {
                  title: b
                    ? (0, J.jsx)(l, {
                        id: `scheduled.sidebar.runs.openError`,
                        defaultMessage: `Couldn’t open this chat. Try again.`,
                        description: `Error shown when opening a scheduled task run's chat fails`,
                      })
                    : (0, J.jsx)(l, {
                        id: `scheduled.sidebar.runs.noChat`,
                        defaultMessage: `This run has no chat available`,
                        description: `Shown when a scheduled task run has no chat to open`,
                      }),
                  description: (0, J.jsx)(s, {
                    color: `ghost`,
                    onClick: () => void x(),
                    children: (0, J.jsx)(l, {
                      id: `inbox.automations.cloud.loadError.retry`,
                      defaultMessage: `Try again`,
                      description: `Button to retry loading cloud scheduled tasks`,
                    }),
                  }),
                }),
          ],
        })),
        (r[30] = b),
        (r[31] = T),
        (r[32] = x),
        (r[33] = S?.chat_ref),
        (r[34] = P))
      : (P = r[34]),
    P
  );
}
var K, q, J, Y;
function Ee() {
  return (Ee = e(() => {
    ((K = j()),
      S(),
      (q = v()),
      u(),
      m(),
      V(),
      k(),
      he(),
      d(),
      L(),
      F(),
      c(),
      o(),
      ye(),
      ae(),
      (J = x()),
      (Y = T(i, ({ automationId: e, runId: t }, { scope: n }) => ({
        ...n.query.getOptions(me, { automationId: e, runId: t }),
        refetchOnMount: `always`,
      }))));
  }))();
}
function De() {
  let e = (0, X.c)(37),
    t = O(i),
    { key: r, state: a } = ee(),
    [o] = y(),
    c;
  e[0] === o
    ? (c = e[1])
    : ((c = o.get(`automationId`)), (e[0] = o), (e[1] = c));
  let u = c,
    d;
  e[2] === o ? (d = e[3]) : ((d = o.get(`runId`)), (e[2] = o), (e[3] = d));
  let f = d,
    p;
  e[4] !== u || e[5] !== o || e[6] !== f
    ? ((p = u != null && o.get(`automationSource`) === `cloud` && f != null),
      (e[4] = u),
      (e[5] = o),
      (e[6] = f),
      (e[7] = p))
    : (p = e[7]);
  let m = p,
    h = (0, Z.useRef)(!1),
    g;
  e[8] !== t || e[9] !== a
    ? ((g = () => {
        ue(t, _e(a));
      }),
      (e[8] = t),
      (e[9] = a),
      (e[10] = g))
    : (g = e[10]);
  let _ = (0, Z.useEffectEvent)(g),
    v;
  e[11] !== m || e[12] !== _
    ? ((v = () => {
        !m && !h.current && ((h.current = !0), _());
      }),
      (e[11] = m),
      (e[12] = _),
      (e[13] = v))
    : (v = e[13]);
  let b;
  (e[14] !== m || e[15] !== t
    ? ((b = [t, m]), (e[14] = m), (e[15] = t), (e[16] = b))
    : (b = e[16]),
    (0, Z.useEffect)(v, b));
  let x = C(),
    S = N(w),
    T = N(D),
    E = a;
  if (m) {
    if (
      E?.sidebarAutomationAccountId !== void 0 &&
      E.sidebarAutomationAccountId !== S
    ) {
      let t;
      return (
        e[17] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((t = (0, Q.jsx)(n, {
              to: `/scheduled`,
              replace: !0,
              state: null,
            })),
            (e[17] = t))
          : (t = e[17]),
        t
      );
    }
    let t = `${S}:${T}:${r}`,
      i = f === `latest` ? null : f,
      a;
    return (
      e[18] !== u || e[19] !== t || e[20] !== i
        ? ((a = (0, Q.jsx)(Te, { automationId: u, runId: i }, t)),
          (e[18] = u),
          (e[19] = t),
          (e[20] = i),
          (e[21] = a))
        : (a = e[21]),
      a
    );
  }
  if (u != null) {
    let t;
    e[22] === o
      ? (t = e[23])
      : ((t = o.get(`automationSource`)), (e[22] = o), (e[23] = t));
    let n = `${S}:${T}:${t}:${u}`,
      r = o.get(`automationSource`) === `cloud` ? `cloud` : `local`,
      i;
    return (
      e[24] !== u || e[25] !== n || e[26] !== r
        ? ((i = (0, Q.jsx)(Oe, { automationId: u, source: r }, n)),
          (e[24] = u),
          (e[25] = n),
          (e[26] = r),
          (e[27] = i))
        : (i = e[27]),
      i
    );
  }
  let k;
  e[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Q.jsx)(z.Header, { divider: !1 })), (e[28] = k))
    : (k = e[28]);
  let A;
  e[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, Q.jsx)(le, { emoji: `🕗`, size: `large` })), (e[29] = A))
    : (A = e[29]);
  let j;
  e[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, Q.jsx)(`h1`, {
        className: `text-[18px] leading-[26px] font-normal tracking-[-0.025em] text-default`,
        children: (0, Q.jsx)(l, {
          id: `scheduled.landing.title`,
          defaultMessage: `Schedule a task`,
          description: `Heading in the Scheduled landing view before selecting a task or run`,
        }),
      })),
      (e[30] = j))
    : (j = e[30]);
  let M;
  e[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, Q.jsxs)(`div`, {
        className: `flex flex-col items-center gap-3`,
        children: [
          A,
          (0, Q.jsxs)(`div`, {
            className: `flex flex-col items-center gap-0.5`,
            children: [
              j,
              (0, Q.jsx)(`p`, {
                className: `text-[14px] leading-5 font-normal tracking-[-0.01em] text-tertiary`,
                children: (0, Q.jsx)(l, {
                  id: `scheduled.landing.description`,
                  defaultMessage: `ChatGPT can take care of ongoing tasks so you don’t have to.`,
                  description: `Description of scheduled tasks in the Scheduled landing view`,
                }),
              }),
            ],
          }),
        ],
      })),
      (e[31] = M))
    : (M = e[31]);
  let P;
  e[32] === x
    ? (P = e[33])
    : ((P = () => {
        x(`${te()}?automationMode=create`);
      }),
      (e[32] = x),
      (e[33] = P));
  let F;
  e[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, Q.jsx)(l, {
        id: `scheduled.landing.newTask`,
        defaultMessage: `New task`,
        description: `Button that opens the scheduled task creation dialog from the empty Scheduled page`,
      })),
      (e[34] = F))
    : (F = e[34]);
  let I;
  return (
    e[35] === P
      ? (I = e[36])
      : ((I = (0, Q.jsxs)(Q.Fragment, {
          children: [
            k,
            (0, Q.jsx)(`div`, {
              className: `@container h-full min-h-0 overflow-y-auto`,
              children: (0, Q.jsx)(B, {
                className: `min-h-full pb-11 select-none`,
                contentClassName: `max-w-[46.125rem]! gap-11`,
                title: M,
                actions: (0, Q.jsx)(we, {
                  emptyState: (0, Q.jsx)(s, {
                    color: `primary`,
                    size: `dialogAction`,
                    radius: `full`,
                    onClick: P,
                    children: F,
                  }),
                }),
              }),
            }),
          ],
        })),
        (e[35] = P),
        (e[36] = I)),
    I
  );
}
function Oe(e) {
  let t = (0, X.c)(31),
    { automationId: r, source: i } = e,
    a = i === `local`,
    o;
  t[0] === a ? (o = t[1]) : ((o = { enabled: a }), (t[0] = a), (t[1] = o));
  let c = N(ce, o),
    u = i === `cloud`,
    d;
  t[2] === u ? (d = t[3]) : ((d = { enabled: u }), (t[2] = u), (t[3] = d));
  let f = g(M, r, d),
    p;
  t[4] !== r || t[5] !== c.data?.items
    ? ((p = c.data?.items.find((e) => e.id === r)),
      (t[4] = r),
      (t[5] = c.data?.items),
      (t[6] = p))
    : (p = t[6]);
  let m = p,
    h = null;
  if (i === `local` && m != null) {
    let e;
    (t[7] !== m || t[8] !== i
      ? ((e = { source: i, automation: m }), (t[7] = m), (t[8] = i), (t[9] = e))
      : (e = t[9]),
      (h = e));
  } else if (i === `cloud` && f.data != null) {
    let e;
    (t[10] !== f.data || t[11] !== i
      ? ((e = { source: i, item: f.data }),
        (t[10] = f.data),
        (t[11] = i),
        (t[12] = e))
      : (e = t[12]),
      (h = e));
  }
  let _ = i === `local` ? c.isLoading : f.isLoading;
  if (
    i === `cloud`
      ? f.error instanceof E &&
        (f.error.status === 404 || f.error.status === 410)
      : c.isSuccess && m == null
  ) {
    let e;
    return (
      t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(n, { to: `/scheduled`, replace: !0, state: null })),
          (t[13] = e))
        : (e = t[13]),
      e
    );
  }
  let v, y;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, Q.jsx)(z.MainContentLayout, { layout: `thread-edge-scroll` })),
      (y = (0, Q.jsx)(z.Header, { divider: !1, desktopPlacement: `titlebar` })),
      (t[14] = v),
      (t[15] = y))
    : ((v = t[14]), (y = t[15]));
  let b;
  t[16] === h
    ? (b = t[17])
    : ((b = h == null ? null : (0, Q.jsx)(Se, { task: h })),
      (t[16] = h),
      (t[17] = b));
  let x;
  t[18] !== _ || t[19] !== h
    ? ((x = h == null && _ ? (0, Q.jsx)(R, {}) : null),
      (t[18] = _),
      (t[19] = h),
      (t[20] = x))
    : (x = t[20]);
  let S;
  t[21] !== f || t[22] !== _ || t[23] !== c || t[24] !== i || t[25] !== h
    ? ((S =
        h == null && !_
          ? (0, Q.jsx)(B, {
              title: (0, Q.jsx)(l, {
                id: `scheduled.summary.unavailable`,
                defaultMessage: `Task details could not be loaded`,
                description: `Message when the selected task's setup is unavailable`,
              }),
              description: (0, Q.jsx)(s, {
                color: `ghost`,
                onClick: () => {
                  i === `local` ? c.refetch() : f.refetch();
                },
                children: (0, Q.jsx)(l, {
                  id: `inbox.automations.cloud.loadError.retry`,
                  defaultMessage: `Try again`,
                  description: `Button to retry loading cloud scheduled tasks`,
                }),
              }),
            })
          : null),
      (t[21] = f),
      (t[22] = _),
      (t[23] = c),
      (t[24] = i),
      (t[25] = h),
      (t[26] = S))
    : (S = t[26]);
  let C;
  return (
    t[27] !== S || t[28] !== b || t[29] !== x
      ? ((C = (0, Q.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col`,
          children: [v, y, b, x, S],
        })),
        (t[27] = S),
        (t[28] = b),
        (t[29] = x),
        (t[30] = C))
      : (C = t[30]),
    C
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = j()),
      S(),
      (Z = v()),
      u(),
      m(),
      V(),
      k(),
      re(),
      se(),
      _(),
      de(),
      ge(),
      d(),
      L(),
      F(),
      o(),
      Ce(),
      G(),
      Ee(),
      ie(),
      r(),
      (Q = x()));
  }))();
}
$();
export { De as ScheduledLanding };
//# sourceMappingURL=landing-952e64804a02.js.map
