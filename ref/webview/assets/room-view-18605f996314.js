const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./creation-startup-101afc127865.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $un as n,
  $yt as r,
  Bgt as i,
  Bvt as a,
  D$ as o,
  FE as s,
  FG as c,
  Gvt as l,
  Gyt as ee,
  Hcn as u,
  IE as d,
  Igt as f,
  ME as te,
  Nin as p,
  Oin as m,
  P$ as h,
  PE as ne,
  PG as g,
  Q$ as re,
  QMt as _,
  Qun as ie,
  S0t as ae,
  Stn as oe,
  TE as se,
  UT as v,
  Ucn as y,
  Uyt as ce,
  WT as le,
  Y5t as b,
  _7t as x,
  __t as ue,
  cE as de,
  cfn as S,
  e1 as fe,
  ebt as pe,
  eln as C,
  f7t as w,
  g_t as T,
  i7t as me,
  ikt as he,
  lE as ge,
  lkt as _e,
  m7t as ve,
  mkt as ye,
  n7t as be,
  n_t as E,
  p_t as xe,
  r_t as D,
  sfn as Se,
  t1 as Ce,
  t_t as we,
  vYt as Te,
  wE as Ee,
  x8t as De,
  xtn as Oe,
  y7t as O,
  zgt as ke,
} from "./app-shared-122c56612a72.js";
import {
  $d as Ae,
  Ann as je,
  BU as Me,
  D2 as Ne,
  FHt as Pe,
  Fhn as Fe,
  G2 as Ie,
  J2 as k,
  JJ as A,
  K2 as j,
  Mqt as M,
  Nnn as Le,
  O2 as N,
  PHt as Re,
  Pnn as ze,
  RHt as Be,
  SFn as Ve,
  VU as He,
  XJ as Ue,
  Xqt as We,
  Zqt as Ge,
  _Ln as Ke,
  aIt as qe,
  cIt as Je,
  dIt as Ye,
  ef as P,
  iIt as F,
  iJt as Xe,
  jnn as Ze,
  jqt as I,
  lIt as Qe,
  oIt as $e,
  pIt as et,
  q2 as tt,
  sJt as L,
  uIt as nt,
  vFn as rt,
  vLn as it,
} from "./app-initial-69cd8dbddec5.js";
import {
  $p as at,
  Gp as ot,
  Kp as st,
  Qp as R,
  Wp as ct,
  Zp as z,
  em as lt,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as B,
  n as ut,
  o as dt,
  s as ft,
  t as pt,
} from "./native-room-13c100147056.js";
import { r as mt, t as ht } from "./activity-state-label-88289f2702a1.js";
import { a as V, o as gt } from "./aeon-summary-panel-identity-d5549c61c629.js";
import { n as _t, t as vt } from "./use-thread-summary-panel-2e6d8c37589b.js";
import { r as H, t as yt } from "./aeon-response-status-row-97d45d578583.js";
import { n as bt, t as xt } from "./data-use-notice-dialog-449a44517d85.js";
import { i as St, n as Ct, r as wt, t as Tt } from "./header-e41814be8cd9.js";
function Et(e) {
  let t = (0, U.c)(20),
    { conversationId: n, roomId: r } = e,
    i = x(k, r),
    a = x(tt, n),
    o = i == null || i.threadId === n ? a : null,
    s;
  t[0] !== n || t[1] !== r
    ? ((s = { conversationId: n, roomId: r }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = s))
    : (s = t[2]);
  let c = x(Ie, s);
  if (o == null && i == null) return null;
  let l = o?.status,
    ee = o?.runtimeStatus,
    u;
  if (c?.heading != null) {
    let e;
    t[3] === c.state
      ? (e = t[4])
      : ((e =
          c.state == null
            ? null
            : (0, W.jsx)(`span`, {
                children: (0, W.jsx)(ht, { state: c.state }),
              })),
        (t[3] = c.state),
        (t[4] = e));
    let n;
    t[5] === c.heading
      ? (n = t[6])
      : ((n = (0, W.jsx)(`span`, { children: c.heading })),
        (t[5] = c.heading),
        (t[6] = n));
    let r;
    (t[7] !== e || t[8] !== n
      ? ((r = (0, W.jsxs)(`span`, {
          className: `flex flex-wrap items-center gap-2 leading-5 text-tertiary`,
          children: [e, n],
        })),
        (t[7] = e),
        (t[8] = n),
        (t[9] = r))
      : (r = t[9]),
      (u = r));
  } else if (
    l !== `stopped` &&
    ee?.type === `active` &&
    ee.activeFlags.includes(`waitingOnUserInput`)
  ) {
    let e;
    (t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(`span`, {
          className: `leading-5 text-tertiary`,
          children: (0, W.jsx)(p, {
            id: `localConversation.agentActivity.waitingForYourAnswer`,
            defaultMessage: `Waiting for your answer`,
            description: `Activity status shown while the assistant is waiting for the user to answer a question or an active elicitation`,
          }),
        })),
        (t[10] = e))
      : (e = t[10]),
      (u = e));
  } else {
    let e =
        l !== `stopped` &&
        (i?.isActive ??
          (l === `working` || (l === `off` && ee?.type === `active`))),
      r = l === `stopped`,
      a;
    (t[11] !== n || t[12] !== e || t[13] !== r
      ? ((a = (0, W.jsx)(
          V,
          { conversationId: n, isActive: e, isPaused: r },
          n,
        )),
        (t[11] = n),
        (t[12] = e),
        (t[13] = r),
        (t[14] = a))
      : (a = t[14]),
      (u = a));
  }
  let d;
  t[15] === n
    ? (d = t[16])
    : ((d = (0, W.jsx)(Me, { className: `size-7`, conversationId: n })),
      (t[15] = n),
      (t[16] = d));
  let f;
  return (
    t[17] !== u || t[18] !== d
      ? ((f = (0, W.jsx)(`div`, {
          className: `shrink-0 text-sm font-normal select-none`,
          role: `status`,
          children: (0, W.jsx)(yt, { avatar: d, children: u }),
        })),
        (t[17] = u),
        (t[18] = d),
        (t[19] = f))
      : (f = t[19]),
    f
  );
}
var U, W;
function Dt() {
  return (Dt = e(() => {
    ((U = Se()), w(), m(), He(), H(), gt(), j(), mt(), (W = C()));
  }))();
}
function Ot(e) {
  return (0, K.jsx)(`strong`, { children: e });
}
var G, K, q;
function J() {
  return (J = e(() => {
    ((G = Se()),
      m(),
      ne(),
      M(),
      N(),
      Fe(),
      (K = C()),
      (q = function (e) {
        let t = (0, G.c)(14),
          { preparation: n, onRetry: r } = e;
        if (n.status === `starting` || n.status === `accepted`) return null;
        let i, a;
        if (n.status === `unknown`) {
          let e;
          (t[0] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, K.jsx)(p, {
                id: `restricted.primaryOrbit.startUnconfirmed.title`,
                defaultMessage: `Setup may still be running`,
                description: `Heading when the first dot startup request has an unknown outcome. The user should check the sidebar rather than start another dot.`,
              })),
              (t[0] = e))
            : (e = t[0]),
            (i = e));
          let n;
          (t[1] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((n = (0, K.jsx)(p, {
                id: `restricted.primaryOrbit.startUnconfirmed.brand.dot.brandName`,
                defaultMessage: `Your <b>{productName}</b>’s startup could not be confirmed. Check the sidebar before trying again`,
                description: `Status shown when the first dot startup request may still be running and must not be sent twice. The b tag makes the name bold. {productName} is the untranslated term for the user's agent.`,
                values: { productName: `dot`, b: Ot },
              })),
              (t[1] = n))
            : (n = t[1]),
            (a = n));
        } else {
          let e;
          if (
            (t[2] === Symbol.for(`react.memo_cache_sentinel`)
              ? ((e = (0, K.jsx)(p, {
                  id: `restricted.primaryOrbit.startRejected.title.dot.brandName`,
                  defaultMessage: `Couldn’t start your {productName}`,
                  description: `Heading when the first dot startup request definitely was not sent. {productName} is the untranslated term for the user's agent.`,
                  values: { productName: `dot` },
                })),
                (t[2] = e))
              : (e = t[2]),
            (i = e),
            r != null)
          ) {
            let e;
            (t[3] === Symbol.for(`react.memo_cache_sentinel`)
              ? ((e = (0, K.jsx)(p, {
                  id: `restricted.primaryOrbit.retryDescription`,
                  defaultMessage: `Try again to continue setup`,
                  description: `Explanation below a dot setup failure when the user can safely retry the failed startup or initialization request.`,
                })),
                (t[3] = e))
              : (e = t[3]),
              (a = e));
          }
        }
        let o;
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((o = (0, K.jsx)(Ne, {
              avatar: null,
              className: `size-20 shrink-0`,
            })),
            (t[4] = o))
          : (o = t[4]);
        let s;
        t[5] === i
          ? (s = t[6])
          : ((s = (0, K.jsx)(`h1`, { children: i })), (t[5] = i), (t[6] = s));
        let c;
        t[7] !== r || t[8] !== n.status
          ? ((c =
              n.status !== `unknown` && r != null
                ? (0, K.jsx)(te, {
                    size: `recoveryAction`,
                    onClick: r,
                    children: (0, K.jsx)(p, {
                      id: `restricted.primaryOrbit.retryStart`,
                      defaultMessage: `Try again`,
                      description: `Button to retry a first dot startup request that definitely was not sent`,
                    }),
                  })
                : void 0),
            (t[7] = r),
            (t[8] = n.status),
            (t[9] = c))
          : (c = t[9]);
        let l;
        return (
          t[10] !== a || t[11] !== s || t[12] !== c
            ? ((l = (0, K.jsx)(`div`, {
                className: `select-none`,
                role: `status`,
                "aria-atomic": `true`,
                children: (0, K.jsx)(I, {
                  spacing: `default`,
                  illustration: o,
                  title: s,
                  description: a,
                  actions: c,
                }),
              })),
              (t[10] = a),
              (t[11] = s),
              (t[12] = c),
              (t[13] = l))
            : (l = t[13]),
          l
        );
      }));
  }))();
}
function kt(e) {
  let t = (0, At.c)(15),
    { clientThreadId: n, draft: r, preparation: i } = e,
    a = ve(o),
    s = x(ee, n),
    c = x(Ye, n);
  if (i != null) {
    let e;
    return (
      t[0] === i
        ? (e = t[1])
        : ((e = (0, Y.jsx)(q, { ...i })), (t[0] = i), (t[1] = e)),
      e
    );
  }
  if (s?.status === `failed`) {
    let e, r;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(Ne, { avatar: null, className: `size-20 shrink-0` })),
        (r = (0, Y.jsx)(`h1`, {
          children: (0, Y.jsx)(p, {
            id: `restricted.primaryOrbit.startRejected.title.dot`,
            defaultMessage: `Couldn’t start your dot`,
            description: `Heading when the first dot startup request definitely was not sent. Keep the lowercase term dot untranslated.`,
          }),
        })),
        (t[2] = e),
        (t[3] = r))
      : ((e = t[2]), (r = t[3]));
    let i;
    t[4] !== n || t[5] !== s.hideUserMessage || t[6] !== a
      ? ((i = () => {
          s.hideUserMessage ? R(a, n) : pe(a, n, null);
        }),
        (t[4] = n),
        (t[5] = s.hideUserMessage),
        (t[6] = a),
        (t[7] = i))
      : (i = t[7]);
    let o;
    t[8] === s.hideUserMessage
      ? (o = t[9])
      : ((o = s.hideUserMessage
          ? (0, Y.jsx)(p, {
              id: `localConversation.pendingProjectless.retry`,
              defaultMessage: `Try again`,
              description: `Retry button when conversation initialization definitively failed`,
            })
          : (0, Y.jsx)(p, {
              id: `localConversation.pendingProjectless.back`,
              defaultMessage: `Go back`,
              description: `Button returning from a failed pending projectless conversation`,
            })),
        (t[8] = s.hideUserMessage),
        (t[9] = o));
    let c;
    return (
      t[10] !== i || t[11] !== o
        ? ((c = (0, Y.jsx)(`div`, {
            className: `select-none`,
            role: `alert`,
            "aria-atomic": `true`,
            children: (0, Y.jsx)(I, {
              spacing: `default`,
              illustration: e,
              title: r,
              actions: (0, Y.jsx)(te, {
                size: `recoveryAction`,
                onClick: i,
                children: o,
              }),
            }),
          })),
          (t[10] = i),
          (t[11] = o),
          (t[12] = c))
        : (c = t[12]),
      c
    );
  }
  if (s?.status === `outcome-unknown`) {
    let e;
    return (
      t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(`p`, {
            className: `text-sm text-secondary`,
            role: `status`,
            children: (0, Y.jsx)(p, {
              id: `restricted.primaryOrbit.startUnconfirmed.dot`,
              defaultMessage: `Your dot’s startup could not be confirmed. Check the sidebar before trying again`,
              description: `Status shown when the first dot startup request may still be running and must not be sent twice. Keep the singular term dot untranslated.`,
            }),
          })),
          (t[13] = e))
        : (e = t[13]),
      e
    );
  }
  if (s == null && (r.isFirstAeon === !0 || c == null)) {
    let e;
    return (
      t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(`p`, {
            className: `text-sm text-secondary`,
            role: `status`,
            children: (0, Y.jsx)(p, {
              id: `restricted.aeonOnboarding.startUnconfirmed.dot`,
              defaultMessage: `Setup may already be running. Check your dot in the sidebar before starting again`,
              description: `Recovery message after reopening a first dot draft when its startup result cannot be confirmed; avoids automatically creating a duplicate. Keep the singular term dot untranslated.`,
            }),
          })),
          (t[14] = e))
        : (e = t[14]),
      e
    );
  }
  return null;
}
var At, Y;
function jt() {
  return (jt = e(() => {
    ((At = Se()),
      w(),
      m(),
      ne(),
      M(),
      N(),
      J(),
      h(),
      ce(),
      et(),
      z(),
      (Y = C()));
  }))();
}
function X(e) {
  let t = (0, Nt.c)(6),
    { conversationId: n, active: r, showHeader: i } = e,
    a = i === void 0 || i,
    o = O(we),
    s = O(E);
  if (!o && s) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(We, { delay: !1 })), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let c;
  return (
    t[1] !== r || t[2] !== n || t[3] !== o || t[4] !== a
      ? ((c = o
          ? (0, $.jsx)(Z, { conversationId: n, active: r, showHeader: a })
          : (0, $.jsx)(Ae, {
              className: `h-full`,
              children: (0, $.jsx)(p, {
                id: `restricted.aeonMessaging.unavailable`,
                defaultMessage: `Messages aren’t available for this account`,
                description: `Shown when access to the messaging view is unavailable for this account.`,
              }),
            })),
        (t[1] = r),
        (t[2] = n),
        (t[3] = o),
        (t[4] = a),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
function Z(e) {
  let n = (0, Nt.c)(185),
    { conversationId: l, active: d, showHeader: m } = e,
    h = ve(o),
    ne = c(),
    g = me(),
    _ = be(),
    ie = x(t, `703400933`),
    se = new URLSearchParams(_.search),
    v = O(he),
    y = O(_e),
    ce = O(ze),
    b = h.value.clientThreadId,
    de;
  n[0] === b
    ? (de = n[1])
    : ((de = b != null && De(b) ? b : null), (n[0] = b), (n[1] = de));
  let S = de,
    pe;
  n[2] !== v || n[3] !== S || n[4] !== _.state || n[5] !== ce || n[6] !== y
    ? ((pe = () => ({
        accountId: v,
        userId: y,
        state: _.state?.aeonDraft?.isOrbit
          ? _.state
          : ce.find((e) => e.clientThreadId === S)?.state,
      })),
      (n[2] = v),
      (n[3] = S),
      (n[4] = _.state),
      (n[5] = ce),
      (n[6] = y),
      (n[7] = pe))
    : (pe = n[7]);
  let [C] = (0, Q.useState)(pe),
    w;
  n[8] !== v ||
  n[9] !== C.accountId ||
  n[10] !== C.state ||
  n[11] !== C.userId ||
  n[12] !== _.state ||
  n[13] !== y
    ? ((w = _.state?.aeonDraft?.isOrbit ? _.state : C.state),
      (C.accountId !== v || C.userId !== y) && (w = void 0),
      (n[8] = v),
      (n[9] = C.accountId),
      (n[10] = C.state),
      (n[11] = C.userId),
      (n[12] = _.state),
      (n[13] = y),
      (n[14] = w))
    : (w = n[14]);
  let T = w?.aeonDraft,
    ye = O(r),
    E = l ?? (T == null ? null : ye),
    D = O(Pe) || T?.isOrbit === !0,
    Se = O(D ? Be : null),
    { isProfileOpen: Ce } = wt({
      conversationId: E,
      profileOpen: Se === `open`,
      accountId: v,
      userId: y,
      locationState: _.state,
    }),
    we = O(le),
    Te = O(it),
    Ee = E ?? S,
    Oe = d && m && Ce && !Te ? 300 : void 0,
    ke;
  n[15] !== Ee || n[16] !== Oe
    ? ((ke = {
        contentShiftResetKey: Ee,
        isEnabled: !1,
        floatingPanelWidth: Oe,
      }),
      (n[15] = Ee),
      (n[16] = Oe),
      (n[17] = ke))
    : (ke = n[17]);
  let { contentShift: Me } = _t(ke),
    Ne = D ? Me : void 0,
    Fe;
  n[18] === Ne
    ? (Fe = n[19])
    : ((Fe = { "--orbit-messages-content-x": Ne }), (n[18] = Ne), (n[19] = Fe));
  let Ie = Fe,
    k = x(ee, S),
    A = x(Ye, S),
    j = w?.primaryOrbitStartIntent,
    M = j != null && (j.accountId !== v || j.userId !== y),
    N = x(ot, M ? null : (j ?? null)),
    [Re, Ve] = (0, Q.useState)(null),
    [He, We] = (0, Q.useState)(!1),
    Ge;
  n[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ge = (e) => (Ve(() => e), () => Ve(null))), (n[20] = Ge))
    : (Ge = n[20]);
  let Ke = ge(Ge),
    {
      data: P,
      isPending: F,
      isFetching: Ze,
      isError: I,
      refetch: et,
    } = x(f, E),
    tt =
      ie && se.get(`roomId`) === P?.messaging_room_id
        ? (se.get(`messageId`) ?? void 0)
        : void 0,
    L = x(t, xe),
    nt;
  n[21] !== T || n[22] !== M || n[23] !== j || n[24] !== N || n[25] !== h
    ? ((nt =
        j == null || T == null
          ? void 0
          : {
              preparation: M || N.status === `idle` ? { status: `unknown` } : N,
              onRetry: M
                ? void 0
                : () => {
                    ($e(h, j.clientThreadId), st(h, j, T, Mt));
                  },
            }),
      (n[21] = T),
      (n[22] = M),
      (n[23] = j),
      (n[24] = N),
      (n[25] = h),
      (n[26] = nt))
    : (nt = n[26]);
  let R = nt,
    ct;
  n[27] !== v ||
  n[28] !== d ||
  n[29] !== E ||
  n[30] !== T ||
  n[31] !== A?.pending ||
  n[32] !== D ||
  n[33] !== L ||
  n[34] !== k ||
  n[35] !== R ||
  n[36] !== j ||
  n[37] !== P ||
  n[38] !== y
    ? ((ct =
        d &&
        D &&
        v != null &&
        y != null &&
        E != null &&
        T == null &&
        R == null &&
        j == null &&
        k == null &&
        A?.pending !== !0 &&
        i(P, E) &&
        ue(P, L) &&
        P.messaging_room_id == null),
      (n[27] = v),
      (n[28] = d),
      (n[29] = E),
      (n[30] = T),
      (n[31] = A?.pending),
      (n[32] = D),
      (n[33] = L),
      (n[34] = k),
      (n[35] = R),
      (n[36] = j),
      (n[37] = P),
      (n[38] = y),
      (n[39] = ct))
    : (ct = n[39]);
  let z = ct,
    lt;
  n[40] !== v || n[41] !== E || n[42] !== P || n[43] !== y
    ? ((lt =
        P != null && v != null && y != null && E != null
          ? JSON.stringify([v, y, E, P.id])
          : null),
      (n[40] = v),
      (n[41] = E),
      (n[42] = P),
      (n[43] = y),
      (n[44] = lt))
    : (lt = n[44]);
  let B = lt,
    [ut, mt] = (0, Q.useState)(null),
    ht = (0, Q.useRef)(null),
    [V, gt] = (0, Q.useState)(null),
    vt;
  n[45] !== v ||
  n[46] !== ut ||
  n[47] !== E ||
  n[48] !== z ||
  n[49] !== B ||
  n[50] !== h ||
  n[51] !== y
    ? ((vt = async (e) => {
        let n = e !== void 0 && e;
        if (
          !z ||
          B == null ||
          E == null ||
          v == null ||
          y == null ||
          ht.current === B ||
          (!n && ut === B)
        )
          return;
        let r = B;
        (mt(r), (ht.current = r), gt({ key: r, status: `pending` }));
        let o = h.query.snapshot(f, E);
        (await h
          .get(f, E)
          .refetch()
          .then(async (e) => {
            if (e.isError) throw e.error;
            let n = e.data;
            if (
              h.get(he) !== v ||
              h.get(_e) !== y ||
              n == null ||
              !i(n, E) ||
              !ue(n, h.get(t, xe)) ||
              n.messaging_room_id != null
            ) {
              gt((e) => (e?.key === r ? null : e));
              return;
            }
            let s = await a.safePost(`/tbo/{tbo_id}/messaging-room`, {
              parameters: { path: { tbo_id: n.id } },
              additionalHeaders: { [ae]: v },
              expectedIdentity: { accountId: v, userId: y },
            });
            if (s.id !== n.id || s.messaging_room_id == null)
              throw Error(`Dot messaging room is unavailable`);
            (await o.cancel(),
              o.setData(s),
              gt((e) => (e?.key === r ? null : e)));
          })
          .catch(() => {
            gt((e) => (e?.key === r ? { key: r, status: `failed` } : e));
          }),
          ht.current === r && (ht.current = null));
      }),
      (n[45] = v),
      (n[46] = ut),
      (n[47] = E),
      (n[48] = z),
      (n[49] = B),
      (n[50] = h),
      (n[51] = y),
      (n[52] = vt))
    : (vt = n[52]);
  let H = ge(vt),
    yt,
    bt;
  (n[53] !== I || n[54] !== F || n[55] !== H || n[56] !== z
    ? ((yt = () => {
        z && !F && !I && H();
      }),
      (bt = [z, F, I, H]),
      (n[53] = I),
      (n[54] = F),
      (n[55] = H),
      (n[56] = z),
      (n[57] = yt),
      (n[58] = bt))
    : ((yt = n[57]), (bt = n[58])),
    (0, Q.useEffect)(yt, bt));
  let St =
      B != null &&
      z &&
      (V?.key === B ? V.status === `pending` : !F && !I && ut !== B),
    Ct;
  n[59] !== S ||
  n[60] !== P?.id ||
  n[61] !== P?.messaging_room_id ||
  n[62] !== et ||
  n[63] !== H ||
  n[64] !== z ||
  n[65] !== h
    ? ((Ct = () => {
        (qe(h, {
          clientThreadId: S ?? void 0,
          tboId: P?.id,
          roomId: P?.messaging_room_id ?? void 0,
          stage: Qe.CHATGPT_TBO_ONBOARDING_FAILURE_STAGE_ROOM_LOOKUP,
          category: Je.CHATGPT_TBO_ONBOARDING_ERROR_CATEGORY_FAILED,
        }),
          z ? H(!0) : et());
      }),
      (n[59] = S),
      (n[60] = P?.id),
      (n[61] = P?.messaging_room_id),
      (n[62] = et),
      (n[63] = H),
      (n[64] = z),
      (n[65] = h),
      (n[66] = Ct))
    : (Ct = n[66]);
  let U = Ct,
    W;
  n[67] !== S || n[68] !== T || n[69] !== h
    ? ((W = (e) => {
        (T != null && Ue(e, T),
          h.set(Le, (e) => e.filter((e) => e.clientThreadId !== S)));
      }),
      (n[67] = S),
      (n[68] = T),
      (n[69] = h),
      (n[70] = W))
    : (W = n[70]);
  let Dt = ge(W),
    Ot;
  n[71] !== S ||
  n[72] !== E ||
  n[73] !== w ||
  n[74] !== g ||
  n[75] !== h.value.pathname
    ? ((Ot = () => {
        if (E == null || S == null || w == null) return;
        let e = h.value.pathname;
        if (e === fe(S) || e === `/local/` + S) {
          let t = e.startsWith(`/dots/`) ? fe(E) : `/local/` + E;
          g(t, { replace: !0, state: w });
        }
      }),
      (n[71] = S),
      (n[72] = E),
      (n[73] = w),
      (n[74] = g),
      (n[75] = h.value.pathname),
      (n[76] = Ot))
    : (Ot = n[76]);
  let G;
  (n[77] !== S || n[78] !== E || n[79] !== w || n[80] !== g || n[81] !== h
    ? ((G = [E, S, w, g, h]),
      (n[77] = S),
      (n[78] = E),
      (n[79] = w),
      (n[80] = g),
      (n[81] = h),
      (n[82] = G))
    : (G = n[82]),
    (0, Q.useEffect)(Ot, G));
  let K =
      d &&
      E != null &&
      v != null &&
      y != null &&
      T == null &&
      !F &&
      !Ze &&
      !I &&
      P == null,
    q,
    J;
  if (
    (n[83] !== E || n[84] !== K || n[85] !== g
      ? ((q = () => {
          K && E != null && g(re, { replace: !0 });
        }),
        (J = [K, E, g]),
        (n[83] = E),
        (n[84] = K),
        (n[85] = g),
        (n[86] = q),
        (n[87] = J))
      : ((q = n[86]), (J = n[87])),
    (0, Q.useEffect)(q, J),
    K)
  ) {
    let e;
    return (
      n[88] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Ae, {
            children: (0, $.jsx)(s, { className: `size-4` }),
          })),
          (n[88] = e))
        : (e = n[88]),
      e
    );
  }
  if (E == null && T != null) {
    if (ne.isLoading) return null;
    if (
      ne.email?.endsWith(`@openai.com`) === !0 &&
      !T.dataUseNoticeAcknowledged
    ) {
      let e;
      n[89] !== S || n[90] !== g || n[91] !== h
        ? ((e = () => {
            (je(h, S), g(`/`, { replace: !0 }));
          }),
          (n[89] = S),
          (n[90] = g),
          (n[91] = h),
          (n[92] = e))
        : (e = n[92]);
      let t;
      n[93] !== T || n[94] !== w || n[95] !== g
        ? ((t = () => {
            let e = { ...T, dataUseNoticeAcknowledged: !0 };
            g(`.`, { replace: !0, state: { ...w, aeonDraft: e } });
          }),
          (n[93] = T),
          (n[94] = w),
          (n[95] = g),
          (n[96] = t))
        : (t = n[96]);
      let r;
      return (
        n[97] !== e || n[98] !== t
          ? ((r = (0, $.jsx)(xt, { onDismiss: e, onAcknowledge: t })),
            (n[97] = e),
            (n[98] = t),
            (n[99] = r))
          : (r = n[99]),
        r
      );
    }
  }
  let At = E == null && T?.isFirstAeon !== !0 && A != null && k == null,
    Y;
  n[100] !== S ||
  n[101] !== T?.name ||
  n[102] !== A?.name ||
  n[103] !== h ||
  n[104] !== We ||
  n[105] !== Re ||
  n[106] !== He
    ? ((Y = async () => {
        if (S == null || Re == null || He) return;
        let e = h.get(dt, S)?.draft ?? ``,
          t = T?.name ?? A?.name;
        e.trim() &&
          t != null &&
          (We(!0),
          ft(h, S),
          await Re(at({ name: t, useServerInitialization: !0 })).finally(() =>
            We(!1),
          ));
      }),
      (n[100] = S),
      (n[101] = T?.name),
      (n[102] = A?.name),
      (n[103] = h),
      (n[104] = We),
      (n[105] = Re),
      (n[106] = He),
      (n[107] = Y))
    : (Y = n[107]);
  let jt = Y,
    X,
    Z;
  if (
    T != null &&
    S != null &&
    (E == null || (R != null && R.preparation.status !== `accepted`))
  ) {
    let e =
        R == null
          ? k?.status === `failed`
          : R.preparation.status === `failed-before-send`,
      t =
        R == null
          ? k?.status === `outcome-unknown` ||
            (k == null && (T.isFirstAeon === !0 || A == null))
          : R.preparation.status === `unknown`;
    if (e || t) {
      let t = e
          ? Je.CHATGPT_TBO_ONBOARDING_ERROR_CATEGORY_FAILED
          : Je.CHATGPT_TBO_ONBOARDING_ERROR_CATEGORY_OUTCOME_UNKNOWN,
        r;
      (n[108] === t
        ? (r = n[109])
        : ((r = {
            stage: Qe.CHATGPT_TBO_ONBOARDING_FAILURE_STAGE_PREPARATION,
            category: t,
          }),
          (n[108] = t),
          (n[109] = r)),
        (Z = r));
    }
    let r;
    (n[110] !== S || n[111] !== T || n[112] !== R
      ? ((r = (0, $.jsx)(kt, { clientThreadId: S, draft: T, preparation: R })),
        (n[110] = S),
        (n[111] = T),
        (n[112] = R),
        (n[113] = r))
      : (r = n[113]),
      (X = r));
  } else if (I) {
    let e;
    (n[114] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = {
          stage: Qe.CHATGPT_TBO_ONBOARDING_FAILURE_STAGE_ROOM_LOOKUP,
          category: Je.CHATGPT_TBO_ONBOARDING_ERROR_CATEGORY_FAILED,
        }),
        (n[114] = e))
      : (e = n[114]),
      (Z = e));
    let t;
    n[115] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(p, {
          id: `restricted.aeonMessaging.dotUnavailable`,
          defaultMessage: `Couldn’t load your dot`,
          description: `Shown when loading the dot profile fails. Keep the singular term dot untranslated.`,
        })),
        (n[115] = t))
      : (t = n[115]);
    let r;
    n[116] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, $.jsx)(p, {
          id: `orbit.messaging.profile.retry`,
          defaultMessage: `Try again`,
          description: `Retry loading the dot profile`,
        })),
        (n[116] = r))
      : (r = n[116]);
    let i;
    (n[117] === U
      ? (i = n[118])
      : ((i = (0, $.jsxs)(Ae, {
          children: [
            t,
            (0, $.jsx)(te, { color: `secondary`, onClick: U, children: r }),
          ],
        })),
        (n[117] = U),
        (n[118] = i)),
      (X = i));
  } else if (E != null && !F && P == null) X = null;
  else if (St) {
    let e;
    (n[119] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(Ae, {
          children: (0, $.jsxs)(`span`, {
            className: `flex items-center gap-2`,
            role: `status`,
            children: [
              (0, $.jsx)(s, { className: `size-4` }),
              (0, $.jsx)(p, {
                id: `restricted.aeonMessaging.repairingRoom`,
                defaultMessage: `Getting your dot ready`,
                description: `Status while restoring the dot messaging room. Keep the singular term dot untranslated.`,
              }),
            ],
          }),
        })),
        (n[119] = e))
      : (e = n[119]),
      (X = e));
  } else if (
    E != null &&
    !F &&
    (T == null || R?.preparation.status === `accepted`) &&
    A?.pending !== !0 &&
    P != null &&
    P.messaging_room_id == null
  ) {
    let e;
    (n[120] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = {
          stage: Qe.CHATGPT_TBO_ONBOARDING_FAILURE_STAGE_ROOM_LOOKUP,
          category: Je.CHATGPT_TBO_ONBOARDING_ERROR_CATEGORY_FAILED,
        }),
        (n[120] = e))
      : (e = n[120]),
      (Z = e));
    let t;
    n[121] !== V || n[122] !== B
      ? ((t =
          V?.key === B && V.status === `failed`
            ? (0, $.jsx)(p, {
                id: `restricted.aeonMessaging.roomSetupError`,
                defaultMessage: `Couldn’t get your dot ready`,
                description: `Error shown when restoring a dot messaging room fails. Keep the singular term dot untranslated.`,
              })
            : (0, $.jsx)(p, {
                id: `restricted.aeonMessaging.noRoom.dot`,
                defaultMessage: `No message room is associated with your dot`,
                description: `Shown when this dot has no available direct message room. Keep the lowercase term dot untranslated.`,
              })),
        (n[121] = V),
        (n[122] = B),
        (n[123] = t))
      : (t = n[123]);
    let r;
    n[124] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, $.jsx)(p, {
          id: `orbit.messaging.room.retry`,
          defaultMessage: `Try again`,
          description: `Retry loading the message room associated with the user’s agent.`,
        })),
        (n[124] = r))
      : (r = n[124]);
    let i;
    n[125] === U
      ? (i = n[126])
      : ((i = (0, $.jsx)(te, { color: `secondary`, onClick: U, children: r })),
        (n[125] = U),
        (n[126] = i));
    let a;
    (n[127] !== t || n[128] !== i
      ? ((a = (0, $.jsxs)(Ae, { children: [t, i] })),
        (n[127] = t),
        (n[128] = i),
        (n[129] = a))
      : (a = n[129]),
      (X = a));
  }
  let Ft = +!Ce,
    It;
  n[130] === Ft
    ? (It = n[131])
    : ((It = { "--orbit-messaging-header-progress": Ft }),
      (n[130] = Ft),
      (n[131] = It));
  let Lt;
  n[132] === we
    ? (Lt = n[133])
    : ((Lt = we ? { duration: 0 } : rt), (n[132] = we), (n[133] = Lt));
  let Rt;
  n[134] !== S ||
  n[135] !== E ||
  n[136] !== T ||
  n[137] !== Dt ||
  n[138] !== R ||
  n[139] !== Ke
    ? ((Rt =
        E == null && T != null && S != null && R == null
          ? (0, $.jsx)(Pt, {
              clientThreadId: S,
              onLocalConversationCreated: Dt,
              registerSubmitHandler: Ke,
            })
          : null),
      (n[134] = S),
      (n[135] = E),
      (n[136] = T),
      (n[137] = Dt),
      (n[138] = R),
      (n[139] = Ke),
      (n[140] = Rt))
    : (Rt = n[140]);
  let zt;
  n[141] !== d ||
  n[142] !== E ||
  n[143] !== D ||
  n[144] !== P?.messaging_room_id
    ? ((zt =
        d && !D && E != null
          ? (0, $.jsx)(`div`, {
              className: u(
                Xe,
                `translate-x-[calc(var(--orbit-messages-content-x,0)*1px)]`,
              ),
              children: (0, $.jsx)(Et, {
                conversationId: E,
                roomId: P?.messaging_room_id ?? void 0,
              }),
            })
          : null),
      (n[141] = d),
      (n[142] = E),
      (n[143] = D),
      (n[144] = P?.messaging_room_id),
      (n[145] = zt))
    : (zt = n[145]);
  let Bt =
      m &&
      D &&
      `[--messaging-header-inset:calc(var(--spacing)*28*var(--orbit-messaging-header-progress,1))]`,
    Vt;
  n[146] === Bt
    ? (Vt = n[147])
    : ((Vt = u(`min-h-0 flex-1`, Bt)), (n[146] = Bt), (n[147] = Vt));
  let Ht = tt == null ? void 0 : _.key,
    Ut;
  n[148] !== D || n[149] !== L || n[150] !== P
    ? ((Ut = D || ue(P, L)),
      (n[148] = D),
      (n[149] = L),
      (n[150] = P),
      (n[151] = Ut))
    : (Ut = n[151]);
  let Wt;
  n[152] !== d ||
  n[153] !== E ||
  n[154] !== T ||
  n[155] !== D ||
  n[156] !== P?.messaging_room_id ||
  n[157] !== m
    ? ((Wt =
        m && d && D
          ? (0, $.jsx)(Tt, {
              conversationId: E,
              roomId: P?.messaging_room_id ?? void 0,
              draft: T,
            })
          : null),
      (n[152] = d),
      (n[153] = E),
      (n[154] = T),
      (n[155] = D),
      (n[156] = P?.messaging_room_id),
      (n[157] = m),
      (n[158] = Wt))
    : (Wt = n[158]);
  let Gt = P?.messaging_room_id ?? null,
    Kt = S ?? void 0,
    qt = T?.isFirstAeon === !0,
    Jt =
      R == null
        ? k?.status === `failed`
        : R.preparation.status !== `starting` &&
          R.preparation.status !== `accepted`,
    Yt = At ? jt : void 0,
    Xt = P?.id,
    Zt;
  n[159] !== d ||
  n[160] !== E ||
  n[161] !== T ||
  n[162] !== tt ||
  n[163] !== Z ||
  n[164] !== X ||
  n[165] !== Ht ||
  n[166] !== Ut ||
  n[167] !== Wt ||
  n[168] !== Gt ||
  n[169] !== Kt ||
  n[170] !== qt ||
  n[171] !== Jt ||
  n[172] !== Yt ||
  n[173] !== Xt
    ? ((Zt = (0, $.jsx)(
        pt,
        {
          initialMessageId: tt,
          isOrbit: Ut,
          header: Wt,
          roomId: Gt,
          conversationId: E,
          clientThreadId: Kt,
          draft: T,
          statusContent: X,
          onboardingError: Z,
          waitForInitialMessage: qt,
          creationInterrupted: Jt,
          onSendBeforeReady: Yt,
          orbitId: Xt,
          active: d,
        },
        Ht,
      )),
      (n[159] = d),
      (n[160] = E),
      (n[161] = T),
      (n[162] = tt),
      (n[163] = Z),
      (n[164] = X),
      (n[165] = Ht),
      (n[166] = Ut),
      (n[167] = Wt),
      (n[168] = Gt),
      (n[169] = Kt),
      (n[170] = qt),
      (n[171] = Jt),
      (n[172] = Yt),
      (n[173] = Xt),
      (n[174] = Zt))
    : (Zt = n[174]);
  let Qt;
  n[175] !== Vt || n[176] !== Zt
    ? ((Qt = (0, $.jsx)(`div`, { className: Vt, children: Zt })),
      (n[175] = Vt),
      (n[176] = Zt),
      (n[177] = Qt))
    : (Qt = n[177]);
  let $t;
  return (
    n[178] !== Ie ||
    n[179] !== It ||
    n[180] !== Lt ||
    n[181] !== Rt ||
    n[182] !== zt ||
    n[183] !== Qt
      ? (($t = (0, $.jsxs)(oe.div, {
          className: `relative flex h-full min-h-0 flex-col`,
          style: Ie,
          initial: !1,
          animate: It,
          transition: Lt,
          children: [Rt, zt, Qt],
        })),
        (n[178] = Ie),
        (n[179] = It),
        (n[180] = Lt),
        (n[181] = Rt),
        (n[182] = zt),
        (n[183] = Qt),
        (n[184] = $t))
      : ($t = n[184]),
    $t
  );
}
function Mt() {}
var Nt, Q, $, Pt;
function Ft() {
  return (Ft = e(() => {
    ((Nt = Se()),
      nt(),
      y(),
      Oe(),
      w(),
      Te(),
      (Q = S()),
      m(),
      b(),
      Ve(),
      Ke(),
      ye(),
      g(),
      l(),
      ne(),
      P(),
      Ee(),
      d(),
      Ge(),
      h(),
      ce(),
      v(),
      _(),
      L(),
      vt(),
      de(),
      A(),
      et(),
      lt(),
      ke(),
      bt(),
      ct(),
      F(),
      Ce(),
      Ze(),
      T(),
      Dt(),
      B(),
      jt(),
      D(),
      Ct(),
      ut(),
      St(),
      Re(),
      ($ = C()),
      n(),
      (Pt = se(
        async () =>
          (
            await ie(
              async () => {
                let { OrbitCreationStartup: e } = await import(
                  `./creation-startup-101afc127865.js`
                );
                return { OrbitCreationStartup: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
              import.meta.url,
            )
          ).OrbitCreationStartup,
        { fallback: null },
      )));
  }))();
}
Ft();
export { X as AeonMessagingRoomView };
//# sourceMappingURL=room-view-18605f996314.js.map
