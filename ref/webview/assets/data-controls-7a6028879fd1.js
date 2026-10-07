import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  Alt as n,
  Am as r,
  COt as i,
  Din as a,
  Dqt as o,
  EDt as s,
  EJt as c,
  EOt as l,
  Ey as u,
  FE as d,
  Fy as f,
  GJt as p,
  Gjt as m,
  Htn as h,
  I1t as g,
  IDt as _,
  IE as v,
  JJt as y,
  KJt as b,
  KNt as x,
  Kst as S,
  LE as ee,
  ME as C,
  Mst as w,
  Nin as T,
  Nst as E,
  Ny as te,
  O5t as D,
  Oin as O,
  PE as k,
  QJt as A,
  QT as j,
  R5t as M,
  RE as N,
  Rin as ne,
  Rtn as P,
  SOt as F,
  Ty as I,
  UJt as L,
  UPt as R,
  UTt as z,
  Utn as B,
  WJt as re,
  Wjt as V,
  XT as ie,
  Y5t as H,
  YPt as ae,
  ZA as oe,
  ZJt as U,
  _7t as se,
  _Jt as ce,
  _Yt as le,
  aEt as ue,
  ajt as de,
  aw as W,
  bot as G,
  cC as K,
  cfn as q,
  cjt as fe,
  dDt as pe,
  dYt as me,
  eln as J,
  f1t as he,
  f7t as Y,
  fN as ge,
  fYt as _e,
  gP as ve,
  gYt as ye,
  hLt as be,
  hP as xe,
  i7t as Se,
  ikt as Ce,
  iw as we,
  jlt as Te,
  jm as Ee,
  lFt as De,
  m7t as Oe,
  mkt as ke,
  oC as Ae,
  pC as je,
  pDt as Me,
  pFt as Ne,
  pN as Pe,
  pYt as Fe,
  pkt as Ie,
  qJt as Le,
  qYt as Re,
  qst as ze,
  sfn as Be,
  u1t as Ve,
  uYt as He,
  vYt as Ue,
  vtt as We,
  x6 as Ge,
  xot as Ke,
  y7t as qe,
  ztn as Je,
} from "./app-shared-122c56612a72.js";
import {
  $M as Ye,
  $d as Xe,
  CF as Ze,
  CJ as Qe,
  Csn as $e,
  D3 as et,
  DF as X,
  EF as tt,
  Esn as nt,
  GD as rt,
  HD as it,
  Hpt as at,
  O3 as ot,
  O4t as st,
  OF as ct,
  SF as lt,
  Ssn as ut,
  T3 as dt,
  TF as ft,
  Tsn as pt,
  Vpt as mt,
  WD as ht,
  XS as gt,
  ZS as _t,
  aO as vt,
  b4t as yt,
  bF as bt,
  d9 as xt,
  eN as St,
  ef as Ct,
  f9 as wt,
  g4t as Tt,
  k3 as Et,
  mJ as Dt,
  n4t as Ot,
  nW as kt,
  pJ as At,
  sO as jt,
  v4t as Mt,
  vF as Nt,
  vsn as Pt,
  wF as Ft,
  wJ as It,
  xF as Lt,
  xsn as Rt,
  yF as zt,
} from "./app-initial-69cd8dbddec5.js";
import { Du as Bt, Ou as Vt } from "./app-primary-1a9a7a89414a.js";
import { n as Ht, t as Ut } from "./settings-loading-row-6008cab4f8c4.js";
import {
  n as Wt,
  t as Gt,
} from "./delete-archived-chats-dialog-323605479e32.js";
import { n as Kt, t as qt } from "./thread-emoji-e4b1f31276e2.js";
import { n as Jt, t as Yt } from "./control-group-7b842f64b254.js";
function Xt(e) {
  let t = (0, Qt.c)(108),
    { archivedTask: r, showProjectName: i, onUnarchiveStart: a } = e,
    o = Oe(p),
    s = le(),
    c = qe(Ce),
    l = ne(),
    u = Se(),
    d;
  t[0] === r.title
    ? (d = t[1])
    : ((d = Pe(r.title ?? ``).trim()), (t[0] = r.title), (t[1] = d));
  let f = d,
    m;
  t[2] === f
    ? (m = t[3])
    : ((m =
        f.length > 0
          ? f
          : (0, Z.jsx)(T, {
              id: `settings.dataControls.archivedChats.untitled`,
              defaultMessage: `Untitled chat`,
              description: `Fallback title for an archived chat`,
            })),
      (t[2] = f),
      (t[3] = m));
  let h = m,
    g = `archived` in r,
    [_, v] = (0, $t.useState)(!1),
    y;
  t[4] !== r.id || t[5] !== o
    ? ((y = () => Tt({ scope: o, conversationId: r.id })),
      (t[4] = r.id),
      (t[5] = o),
      (t[6] = y))
    : (y = t[6]);
  let b;
  t[7] === s
    ? (b = t[8])
    : ((b = async () => {
        (v(!1), await s.invalidateQueries({ queryKey: [Ot] }));
      }),
      (t[7] = s),
      (t[8] = b));
  let x;
  t[9] !== l || t[10] !== o
    ? ((x = () => {
        o.get(ae).danger(l.formatMessage(X.deleteError), {
          errorAnalytics: {
            toastId: `archived_conversations_modal_delete_failed`,
          },
        });
      }),
      (t[9] = l),
      (t[10] = o),
      (t[11] = x))
    : (x = t[11]);
  let S;
  t[12] !== y || t[13] !== b || t[14] !== x
    ? ((S = { mutationFn: y, onSuccess: b, onError: x }),
      (t[12] = y),
      (t[13] = b),
      (t[14] = x),
      (t[15] = S))
    : (S = t[15]);
  let w = A(S),
    E = g ? `recover-cloud-task` : `unarchive-chatgpt-conversation`,
    D;
  t[16] !== r.id || t[17] !== E
    ? ((D = [E, r.id]), (t[16] = r.id), (t[17] = E), (t[18] = D))
    : (D = t[18]);
  let O;
  t[19] !== r.id || t[20] !== g || t[21] !== o
    ? ((O = async () => {
        g
          ? await de.safePost(`/wham/tasks/{task_id}/recover`, {
              parameters: { path: { task_id: r.id } },
            })
          : await st({ scope: o, conversationId: r.id });
      }),
      (t[19] = r.id),
      (t[20] = g),
      (t[21] = o),
      (t[22] = O))
    : (O = t[22]);
  let k;
  t[23] !== r.id || t[24] !== l || t[25] !== o
    ? ((k = () => {
        o.get(ae).danger(l.formatMessage(X.unarchiveError), {
          errorAnalytics: {
            toastId: `archivedCloudChats.onError.unarchiveError`,
          },
          id: `recover-cloud-task-${r.id}`,
        });
      }),
      (t[23] = r.id),
      (t[24] = l),
      (t[25] = o),
      (t[26] = k))
    : (k = t[26]);
  let j;
  t[27] !== c ||
  t[28] !== r.id ||
  t[29] !== g ||
  t[30] !== u ||
  t[31] !== s ||
  t[32] !== o
    ? ((j = () => {
        g &&
          (s.setQueryData([`tasks`, `archived`, c], (e) =>
            e == null
              ? e
              : {
                  ...e,
                  pages: e.pages.map((e) => ({
                    ...e,
                    items: e.items.filter((e) => e.id !== r.id),
                  })),
                },
          ),
          Dt(o, r.id, !1));
        let e = o.get(ae).info((0, Z.jsx)(T, { ...X.unarchiveSuccessPlain }), {
          leading: (0, Z.jsx)(ee, { "aria-hidden": !1, asset: n }),
          primaryAction: {
            label: (0, Z.jsx)(T, { ...X.viewNow }),
            onClick: () => {
              (e.close(), u(g ? `/remote/${r.id}` : pe(r.id)));
            },
          },
          id: `${g ? `recover-cloud-task` : `unarchive-chatgpt-conversation`}-${r.id}`,
        });
      }),
      (t[27] = c),
      (t[28] = r.id),
      (t[29] = g),
      (t[30] = u),
      (t[31] = s),
      (t[32] = o),
      (t[33] = j))
    : (j = t[33]);
  let N;
  t[34] !== g || t[35] !== s
    ? ((N = () => {
        g && s.invalidateQueries({ queryKey: [`tasks`] });
      }),
      (t[34] = g),
      (t[35] = s),
      (t[36] = N))
    : (N = t[36]);
  let P;
  t[37] !== k || t[38] !== j || t[39] !== N || t[40] !== D || t[41] !== O
    ? ((P = {
        mutationKey: D,
        mutationFn: O,
        onError: k,
        onSuccess: j,
        onSettled: N,
      }),
      (t[37] = k),
      (t[38] = j),
      (t[39] = N),
      (t[40] = D),
      (t[41] = O),
      (t[42] = P))
    : (P = t[42]);
  let F = A(P),
    I,
    L,
    R,
    z;
  if (t[43] !== r || t[44] !== l || t[45] !== g || t[46] !== i) {
    let e = Zt(r),
      n;
    (t[51] !== r.task_status_display?.environment_label ||
    t[52] !== g ||
    t[53] !== i
      ? ((n = i && g ? r.task_status_display?.environment_label?.trim() : null),
        (t[51] = r.task_status_display?.environment_label),
        (t[52] = g),
        (t[53] = i),
        (t[54] = n))
      : (n = t[54]),
      (L = n),
      (R = e != null),
      (I = R
        ? l.formatDate(e, { year: `numeric`, month: `short`, day: `numeric` })
        : ``),
      (z = R ? l.formatTime(e, { hour: `numeric`, minute: `2-digit` }) : ``),
      (t[43] = r),
      (t[44] = l),
      (t[45] = g),
      (t[46] = i),
      (t[47] = I),
      (t[48] = L),
      (t[49] = R),
      (t[50] = z));
  } else ((I = t[47]), (L = t[48]), (R = t[49]), (z = t[50]));
  let B = z,
    re;
  t[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = (0, Z.jsx)(Bt, { className: `icon-sm` })), (t[55] = re))
    : (re = t[55]);
  let V;
  t[56] === r.id
    ? (V = t[57])
    : ((V = (0, Z.jsx)(qt, { threadId: r.id })), (t[56] = r.id), (t[57] = V));
  let H;
  t[58] !== r.id || t[59] !== g || t[60] !== h
    ? ((H = g
        ? (0, Z.jsx)(`span`, { className: `truncate`, children: h })
        : (0, Z.jsx)(ie, {
            cloneCustomTrigger: !0,
            tooltipContent: h,
            openWhen: `trigger-overflows`,
            scaleAvailableSizeWithZoom: !0,
            children: (0, Z.jsx)(M, {
              className: `cursor-interaction truncate text-info hover:underline`,
              to: pe(r.id),
              children: h,
            }),
          })),
      (t[58] = r.id),
      (t[59] = g),
      (t[60] = h),
      (t[61] = H))
    : (H = t[61]);
  let oe;
  t[62] !== V || t[63] !== H
    ? ((oe = (0, Z.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-1 truncate`,
        children: [V, H],
      })),
      (t[62] = V),
      (t[63] = H),
      (t[64] = oe))
    : (oe = t[64]);
  let U;
  t[65] !== I || t[66] !== L || t[67] !== R || t[68] !== B
    ? ((U = R
        ? L
          ? (0, Z.jsx)(T, {
              id: `settings.dataControls.archivedChats.dateTimeWithEnvironment`,
              defaultMessage: `{date}, {time} • {environment}`,
              description: `Date, time, and environment name for an archived cloud task`,
              values: { date: I, time: B, environment: L },
            })
          : (0, Z.jsx)(T, {
              id: `settings.dataControls.archivedChats.dateTime`,
              defaultMessage: `{date}, {time}`,
              description: `Date and time for an archived chat`,
              values: { date: I, time: B },
            })
        : null),
      (t[65] = I),
      (t[66] = L),
      (t[67] = R),
      (t[68] = B),
      (t[69] = U))
    : (U = t[69]);
  let se;
  t[70] === U
    ? (se = t[71])
    : ((se = (0, Z.jsx)(`div`, { className: `truncate`, children: U })),
      (t[70] = U),
      (t[71] = se));
  let ce = !g || void 0,
    ue = F.isPending || w.isPending,
    W;
  t[72] !== g || t[73] !== a || t[74] !== F
    ? ((W = (e) => {
        if (F.isPending) return;
        if (g) {
          F.mutate();
          return;
        }
        let t = a?.(e.currentTarget);
        F.mutateAsync().then(
          () => t?.(!0),
          () => t?.(!1),
        );
      }),
      (t[72] = g),
      (t[73] = a),
      (t[74] = F),
      (t[75] = W))
    : (W = t[75]);
  let G;
  t[76] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, Z.jsx)(T, { ...X.unarchive })), (t[76] = G))
    : (G = t[76]);
  let K;
  t[77] !== ce || t[78] !== ue || t[79] !== W || t[80] !== F.isPending
    ? ((K = (0, Z.jsx)(C, {
        "data-archived-chat-unarchive": ce,
        color: `secondary`,
        size: `toolbar`,
        disabled: ue,
        loading: F.isPending,
        onClick: W,
        children: G,
      })),
      (t[77] = ce),
      (t[78] = ue),
      (t[79] = W),
      (t[80] = F.isPending),
      (t[81] = K))
    : (K = t[81]);
  let q;
  t[82] !== w.isPending ||
  t[83] !== l ||
  t[84] !== g ||
  t[85] !== f ||
  t[86] !== F.isPending
    ? ((q = g
        ? null
        : (0, Z.jsx)(C, {
            "aria-label": l.formatMessage(
              {
                id: `settings.dataControls.archivedChats.deleteWithTitle`,
                defaultMessage: `Delete archived chat {title}`,
                description: `Accessible label for the Delete button in a ChatGPT archived chats row. {title} is the displayed conversation title.`,
              },
              { title: f },
            ),
            color: `danger`,
            size: `toolbar`,
            disabled: F.isPending || w.isPending,
            onClick: () => v(!0),
            children: (0, Z.jsx)(T, { ...X.delete }),
          })),
      (t[82] = w.isPending),
      (t[83] = l),
      (t[84] = g),
      (t[85] = f),
      (t[86] = F.isPending),
      (t[87] = q))
    : (q = t[87]);
  let fe;
  t[88] !== K || t[89] !== q
    ? ((fe = (0, Z.jsxs)(Z.Fragment, { children: [K, q] })),
      (t[88] = K),
      (t[89] = q),
      (t[90] = fe))
    : (fe = t[90]);
  let me;
  t[91] !== oe || t[92] !== se || t[93] !== fe
    ? ((me = (0, Z.jsx)(te, {
        icon: re,
        label: oe,
        description: se,
        control: fe,
      })),
      (t[91] = oe),
      (t[92] = se),
      (t[93] = fe),
      (t[94] = me))
    : (me = t[94]);
  let J;
  t[95] === w
    ? (J = t[96])
    : ((J = () => w.mutate()), (t[95] = w), (t[96] = J));
  let he;
  t[97] !== l || t[98] !== f
    ? ((he =
        f ||
        l.formatMessage({
          id: `settings.dataControls.archivedChats.untitled`,
          defaultMessage: `Untitled chat`,
          description: `Fallback title for an archived chat`,
        })),
      (t[97] = l),
      (t[98] = f),
      (t[99] = he))
    : (he = t[99]);
  let Y;
  t[100] !== w.isPending || t[101] !== _ || t[102] !== J || t[103] !== he
    ? ((Y = (0, Z.jsx)(Ye, {
        open: _,
        onOpenChange: v,
        isDeleting: w.isPending,
        onConfirm: J,
        title: he,
      })),
      (t[100] = w.isPending),
      (t[101] = _),
      (t[102] = J),
      (t[103] = he),
      (t[104] = Y))
    : (Y = t[104]);
  let ge;
  return (
    t[105] !== me || t[106] !== Y
      ? ((ge = (0, Z.jsxs)(Z.Fragment, { children: [me, Y] })),
        (t[105] = me),
        (t[106] = Y),
        (t[107] = ge))
      : (ge = t[107]),
    ge
  );
}
function Zt(e) {
  let t =
    `archived` in e
      ? (e.updated_at ?? e.created_at)
      : (e.update_time ?? e.create_time);
  if (t == null) return null;
  let n = new Date(typeof t == `number` ? t * 1e3 : t);
  return Number.isFinite(n.getTime()) ? n : null;
}
var Qt, $t, Z;
function en() {
  return (en = e(() => {
    ((Qt = Be()),
      Te(),
      U(),
      ye(),
      Y(),
      ($t = q()),
      O(),
      H(),
      ke(),
      St(),
      Mt(),
      Me(),
      k(),
      N(),
      R(),
      j(),
      Vt(),
      ge(),
      At(),
      b(),
      f(),
      Kt(),
      fe(),
      ct(),
      (Z = J()));
  }))();
}
function tn(e) {
  let t = (0, Tn.c)(19),
    { backSlot: n } = e,
    r = Oe(p),
    { selectedHostId: a } = et(),
    c = qe(Ce),
    l = qe(Ie),
    u = qe(_),
    d = qe(s),
    f = qe(Rt),
    m = qe(ut),
    h = qe(ue),
    v = qe($e),
    b = se(De, g),
    x = [a, ...(a === `local` && c != null ? [g] : [])],
    S = Fe({
      queries: x.map((e) => ({
        queryKey: dn(e, c),
        queryFn: async (t) => {
          let { signal: n } = t,
            i = L(r, e),
            a = [],
            o = new Set(),
            s = null;
          do {
            n.throwIfAborted();
            let e = await i.sendRequest(
              `thread/list`,
              {
                archived: !0,
                cursor: s,
                limit: 100,
                modelProviders: null,
                sortKey: `updated_at`,
                sourceKinds: Re,
                useStateDbOnly: !0,
              },
              { priority: `background`, source: `thread_list` },
            );
            if (
              (n.throwIfAborted(),
              a.push(...e.data),
              (s = e.nextCursor),
              s != null && o.has(s))
            )
              throw Error(`App Server repeated an archived thread list cursor`);
            s != null && o.add(s);
          } while (s != null);
          return a;
        },
        enabled: d && (e !== `durable` || b === `connected`),
        staleTime: V.FIVE_SECONDS,
      })),
    }),
    {
      data: ee,
      fetchNextPage: C,
      hasNextPage: w,
      isLoading: T,
      isFetchNextPageError: E,
      isFetchingNextPage: te,
      isError: D,
    } = zt(),
    O = a === `local` && l && c != null,
    k;
  t[0] !== c || t[1] !== u
    ? ((k = [Ot, 20, u, c]), (t[0] = c), (t[1] = u), (t[2] = k))
    : (k = t[2]);
  let A;
  t[3] === u
    ? (A = t[4])
    : ((A = (e) => {
        let { pageParam: t } = e;
        return yt({ includeWorkCloud: u, limit: 20, offset: t });
      }),
      (t[3] = u),
      (t[4] = A));
  let j;
  t[5] !== O || t[6] !== k || t[7] !== A
    ? ((j = {
        queryKey: k,
        initialPageParam: 0,
        queryFn: A,
        getNextPageParam: un,
        select: cn,
        enabled: O,
        staleTime: V.ONE_MINUTE,
      }),
      (t[5] = O),
      (t[6] = k),
      (t[7] = A),
      (t[8] = j))
    : (j = t[8]);
  let {
      data: M,
      fetchNextPage: N,
      hasNextPage: ne,
      isLoading: P,
      isFetchNextPageError: F,
      isFetchingNextPage: I,
      isError: R,
    } = y(j),
    z;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = i(`inbox-items`, { limit: On })), (t[9] = z))
    : (z = t[9]);
  let B = a === o,
    re;
  t[10] === B
    ? (re = t[11])
    : ((re = {
        queryKey: z,
        queryFn: sn,
        enabled: B,
        staleTime: V.FIVE_SECONDS,
      }),
      (t[10] = B),
      (t[11] = re));
  let { data: ie, isLoading: H } = me(re),
    ae = d ? S[0]?.data : void 0,
    oe = new Map();
  for (let e of x.flatMap((e) => ot(f, e))) {
    if (!d && (!nt(e) || !O || !M?.some((t) => t.gizmo_id === e.projectId)))
      continue;
    let t = {
      groupId: Ze(e),
      hostId: e.hostId,
      label: e.label,
      path: e.path,
      projectId: e.projectId,
      projectKind: e.projectKind,
    };
    oe.set(t.groupId, t);
  }
  let U = [...oe.values()],
    ce;
  t[12] === ie?.items
    ? (ce = t[13])
    : ((ce = new Set(ie?.items.flatMap(on) ?? [])),
      (t[12] = ie?.items),
      (t[13] = ce));
  let le = [
      ...lt({
        automationThreadIds: ce,
        chatGptConversations: O ? M : void 0,
        cloudTasks: ee,
        localThreads: ae,
        localHostId: a,
        projects: U.filter((e) => (e.hostId ?? `local`) === a),
        projectlessThreadIds: new Set(m ?? []),
        threadProjectAssignments: h,
        threadWorkspaceRootHints: v,
      }),
      ...lt({
        cloudTasks: void 0,
        localThreads: d ? S[1]?.data : void 0,
        localHostId: g,
        projects: U.filter(an),
        projectlessThreadIds: new Set(m ?? []),
        threadProjectAssignments: h,
        threadWorkspaceRootHints: v,
      }),
    ],
    de = w && !E,
    W = O && ne && !F,
    G;
  return (
    t[14] !== W || t[15] !== de || t[16] !== N || t[17] !== C
      ? ((G = () => Promise.all([de ? C() : void 0, W ? N() : void 0])),
        (t[14] = W),
        (t[15] = de),
        (t[16] = N),
        (t[17] = C),
        (t[18] = G))
      : (G = t[18]),
    (0, Q.jsx)(
      fn,
      {
        archivedChats: le,
        backSlot: n,
        projects: U,
        hostId: a,
        localChatsAvailable: d,
        hasNextPage: de || W,
        isLoading:
          le.length === 0 &&
          ((d &&
            (S.some(rn) ||
              (x.includes(`durable`) &&
                (b === `connecting` || b === `restarting`)))) ||
            T ||
            (O && P) ||
            (a === `local` && H)),
        isFetchingNextPage: te || (O && I),
        isError:
          le.length === 0 &&
          ((d &&
            (S.some(nn) ||
              (x.includes(`durable`) &&
                (b === `disconnected` || b === `error`)))) ||
            (ee == null && D) ||
            (O && M == null && R)),
        onLoadNextPage: G,
      },
      `${a}:${d}:${c ?? ``}`,
    )
  );
}
function nn(e) {
  return e.isError;
}
function rn(e) {
  return e.isLoading;
}
function an(e) {
  return e.hostId === g;
}
function on(e) {
  return e.automationId != null && e.threadId != null ? [e.threadId] : [];
}
function sn() {
  return F(`inbox-items`, { params: { limit: On } });
}
function cn(e) {
  let { pages: t } = e;
  return t.flatMap(ln);
}
function ln(e) {
  let { page: t } = e;
  return t.items;
}
function un(e) {
  let { nextOffset: t } = e;
  return t;
}
function dn(e, t) {
  return e === `durable` ? [`archived-threads`, e, t] : [`archived-threads`, e];
}
function fn(e) {
  let t = (0, Tn.c)(125),
    {
      archivedChats: r,
      backSlot: i,
      projects: a,
      hostId: o,
      localChatsAvailable: s,
      hasNextPage: c,
      isLoading: l,
      isFetchingNextPage: u,
      isError: f,
      onLoadNextPage: m,
    } = e,
    h = Oe(p),
    g = le(),
    _ = qe(Ce),
    v = ne(),
    y = Se(),
    b = at(),
    x = (0, En.useRef)(null),
    [S, w] = (0, En.useState)(null),
    [E, te] = (0, En.useState)(``),
    O = (0, En.useDeferredValue)(E),
    [k, j] = (0, En.useState)(`all`),
    [M, N] = (0, En.useState)(Dn),
    [P, F] = (0, En.useState)(`updated`),
    R = new Set([...a.map(_n), Lt, bt]),
    z = M.kind === `all` || R.has(M.groupId) ? M : Dn,
    B = s || k !== `local` ? k : `all`,
    re = z.kind === `all` ? `project` : `none`,
    V;
  t[0] !== B ||
  t[1] !== z ||
  t[2] !== r ||
  t[3] !== O ||
  t[4] !== P ||
  t[5] !== re
    ? ((V = ft({
        entries: r,
        groupKey: re,
        kindFilter: B,
        projectFilter: z,
        searchQuery: O,
        sortKey: P,
      })),
      (t[0] = B),
      (t[1] = z),
      (t[2] = r),
      (t[3] = O),
      (t[4] = P),
      (t[5] = re),
      (t[6] = V))
    : (V = t[6]);
  let ie = V,
    H = B !== `local` && c,
    oe;
  t[7] !== r || t[8] !== o
    ? ((oe = o === `local` && r.some(gn)), (t[7] = r), (t[8] = o), (t[9] = oe))
    : (oe = t[9]);
  let U = oe,
    se;
  t[10] !== y || t[11] !== b || t[12] !== h
    ? ((se = (e) => {
        let { thread: t, hostId: n } = e;
        if ((D(t.id), n === `durable`)) {
          b(t.id, n);
          return;
        }
        n === `local` && b(t.id);
      }),
      (t[10] = y),
      (t[11] = b),
      (t[12] = h),
      (t[13] = se))
    : (se = t[13]);
  let ce = se,
    ue;
  t[14] === o
    ? (ue = t[15])
    : ((ue = [`unarchive-thread`, o]), (t[14] = o), (t[15] = ue));
  let de;
  t[16] === h
    ? (de = t[17])
    : ((de = async (e) => {
        let { thread: t, hostId: n } = e;
        return (
          await L(h, n).unarchiveConversation(D(t.id), {
            useAppServerPins: h.get(xe),
          }),
          e
        );
      }),
      (t[16] = h),
      (t[17] = de));
  let W;
  t[18] !== _ || t[19] !== g || t[20] !== h
    ? ((W = async (e) => {
        let { thread: t, hostId: n } = e,
          r = dn(n, _);
        (h.get(ae).info(
          (0, Q.jsx)(T, {
            id: `settings.dataControls.archivedChats.unarchiving`,
            defaultMessage: `Unarchiving chat`,
            description: `Toast shown while unarchiving a chat`,
          }),
          {
            id: `unarchive-thread-${t.id}`,
            duration: 0,
            leading: (0, Q.jsx)(d, { className: `icon-xs` }),
            hasCloseButton: !1,
          },
        ),
          await g.cancelQueries({ queryKey: r }));
        let i = g.getQueryData(r) ?? [];
        return (
          g.setQueryData(
            r,
            i.filter((e) => e.id !== t.id),
          ),
          { previousThreads: i, queryKey: r }
        );
      }),
      (t[18] = _),
      (t[19] = g),
      (t[20] = h),
      (t[21] = W))
    : (W = t[21]);
  let G;
  t[22] !== v || t[23] !== g || t[24] !== h
    ? ((G = (e, t, n) => {
        let { thread: r } = t,
          i = e instanceof be;
        (!i &&
          n?.previousThreads &&
          g.setQueryData(n.queryKey, n.previousThreads),
          h
            .get(ae)
            .danger(v.formatMessage(i ? X.openError : X.unarchiveError), {
              errorAnalytics: { toastId: `dataControls.onError.openError` },
              id: `unarchive-thread-${r.id}`,
            }));
      }),
      (t[22] = v),
      (t[23] = g),
      (t[24] = h),
      (t[25] = G))
    : (G = t[25]);
  let K;
  t[26] !== ce || t[27] !== h
    ? ((K = (e) => {
        let { thread: t } = e,
          r = h.get(ae).info((0, Q.jsx)(T, { ...X.unarchiveSuccessPlain }), {
            leading: (0, Q.jsx)(ee, { "aria-hidden": !1, asset: n }),
            primaryAction: {
              label: (0, Q.jsx)(T, { ...X.viewNow }),
              onClick: () => {
                (r.close(), ce(e));
              },
            },
            id: `unarchive-thread-${t.id}`,
          });
      }),
      (t[26] = ce),
      (t[27] = h),
      (t[28] = K))
    : (K = t[28]);
  let q;
  t[29] === g
    ? (q = t[30])
    : ((q = (e, t, n) => {
        let { hostId: r } = n;
        g.invalidateQueries({ queryKey: [`archived-threads`, r] });
      }),
      (t[29] = g),
      (t[30] = q));
  let fe;
  t[31] !== q ||
  t[32] !== ue ||
  t[33] !== de ||
  t[34] !== W ||
  t[35] !== G ||
  t[36] !== K
    ? ((fe = {
        mutationKey: ue,
        mutationFn: de,
        onMutate: W,
        onError: G,
        onSuccess: K,
        onSettled: q,
      }),
      (t[31] = q),
      (t[32] = ue),
      (t[33] = de),
      (t[34] = W),
      (t[35] = G),
      (t[36] = K),
      (t[37] = fe))
    : (fe = t[37]);
  let pe = A(fe),
    me;
  t[38] === o
    ? (me = t[39])
    : ((me = [`delete-archived-conversations`, o]), (t[38] = o), (t[39] = me));
  let J;
  t[40] !== o || t[41] !== h
    ? ((J = async (e) =>
        e.kind === `all`
          ? L(h, o).deleteAllArchivedConversations()
          : e.kind === `project`
            ? (
                await Promise.all(
                  e.threadIds.map((e) =>
                    L(h, o).deleteArchivedConversation(D(e)),
                  ),
                )
              ).flat()
            : L(h, o).deleteArchivedConversation(D(e.thread.id))),
      (t[40] = o),
      (t[41] = h),
      (t[42] = J))
    : (J = t[42]);
  let Y;
  t[43] !== o || t[44] !== g || t[45] !== h
    ? ((Y = async (e) => {
        let t = e.kind === `single` ? [e.thread.id] : e.threadIds;
        (h
          .get(ae)
          .info(
            e.kind === `single`
              ? (0, Q.jsx)(T, { ...X.deleting })
              : (0, Q.jsx)(T, { ...X.deletingAll }),
            {
              id: wn(e),
              duration: 0,
              hasCloseButton: !1,
              leading: (0, Q.jsx)(d, { className: `icon-xs` }),
            },
          ),
          await g.cancelQueries({ queryKey: [`archived-threads`, o] }));
        let n = g.getQueryData([`archived-threads`, o]) ?? [];
        return (
          g.setQueryData(
            [`archived-threads`, o],
            n.filter((e) => !t.includes(e.id)),
          ),
          { deletingThreadIds: t, previousThreads: n }
        );
      }),
      (t[43] = o),
      (t[44] = g),
      (t[45] = h),
      (t[46] = Y))
    : (Y = t[46]);
  let ge;
  t[47] !== o || t[48] !== v || t[49] !== g || t[50] !== h
    ? ((ge = (e, t, n) => {
        (n?.previousThreads &&
          g.setQueryData([`archived-threads`, o], n.previousThreads),
          h
            .get(ae)
            .danger(
              v.formatMessage(
                he(e, `thread/delete`)
                  ? X.deleteUnsupported
                  : t.kind === `single`
                    ? X.deleteError
                    : X.deleteAllError,
              ),
              {
                errorAnalytics: {
                  toastId: `dataControls.onError.deleteUnsupported`,
                },
                id: wn(t),
              },
            ));
      }),
      (t[47] = o),
      (t[48] = v),
      (t[49] = g),
      (t[50] = h),
      (t[51] = ge))
    : (ge = t[51]);
  let _e;
  t[52] !== v || t[53] !== h
    ? ((_e = (e, t) => {
        if (t.kind !== `single`) {
          h.get(ae).success(
            v.formatMessage(
              {
                id: `settings.dataControls.archivedChats.deleteAllSuccess`,
                defaultMessage: `Deleted {count, plural, one {# archived chat} other {# archived chats}}`,
                description: `Success toast after deleting archived chats`,
              },
              { count: e.length || t.threadIds.length },
            ),
            { id: wn(t) },
          );
          return;
        }
        h.get(ae).success(v.formatMessage(X.deleteSuccessPlain), { id: wn(t) });
      }),
      (t[52] = v),
      (t[53] = h),
      (t[54] = _e))
    : (_e = t[54]);
  let ve;
  t[55] !== o || t[56] !== g
    ? ((ve = () => {
        g.invalidateQueries({ queryKey: [`archived-threads`, o] });
      }),
      (t[55] = o),
      (t[56] = g),
      (t[57] = ve))
    : (ve = t[57]);
  let ye;
  t[58] !== me ||
  t[59] !== J ||
  t[60] !== Y ||
  t[61] !== ge ||
  t[62] !== _e ||
  t[63] !== ve
    ? ((ye = {
        mutationKey: me,
        mutationFn: J,
        onMutate: Y,
        onError: ge,
        onSuccess: _e,
        onSettled: ve,
      }),
      (t[58] = me),
      (t[59] = J),
      (t[60] = Y),
      (t[61] = ge),
      (t[62] = _e),
      (t[63] = ve),
      (t[64] = ye))
    : (ye = t[64]);
  let we = A(ye),
    Te = pe.isPending || we.isPending,
    Ee;
  t[65] !== r || t[66] !== i
    ? ((Ee = function (e) {
        let t = x.current,
          n = e.ownerDocument;
        if (t == null || n.activeElement !== e) return;
        let a = Array.from(
            t.querySelectorAll(`button[data-archived-chat-unarchive]`),
          ),
          o = a.indexOf(e),
          s = [...a.slice(o + 1), ...a.slice(0, o).reverse()],
          c = new AbortController();
        return (
          n.addEventListener(
            `focusin`,
            (t) => {
              t.target !== e && c.abort();
            },
            { signal: c.signal },
          ),
          (a) => {
            let o = c.signal.aborted;
            (c.abort(),
              requestAnimationFrame(() => {
                o ||
                  !t.isConnected ||
                  (n.activeElement !== n.body && n.activeElement !== e) ||
                  (
                    (a ? s : [e]).find(hn) ??
                    (r.length > 1 || !a
                      ? t.querySelector(`#archived-tasks-search`)
                      : null) ??
                    (i == null
                      ? null
                      : t.querySelector(`button:not(:disabled)`)) ??
                    t
                  ).focus({ preventScroll: !0 });
              }));
          }
        );
      }),
      (t[65] = r),
      (t[66] = i),
      (t[67] = Ee))
    : (Ee = t[67]);
  let De = Ee,
    ke = null,
    Ae;
  if (l) {
    let e;
    (t[68] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(I, {
          children: (0, Q.jsx)(Ut, {
            children: (0, Q.jsx)(T, {
              id: `settings.dataControls.archivedChats.loading`,
              defaultMessage: `Loading archived chats…`,
              description: `Loading state label for archived chats list`,
            }),
          }),
        })),
        (t[68] = e))
      : (e = t[68]),
      (Ae = e));
  } else if (f || r.length === 0) {
    let e;
    (t[69] === f
      ? (e = t[70])
      : ((e = (0, Q.jsx)(I, {
          children: (0, Q.jsx)(Xe, {
            layout: `settings-row`,
            children: f
              ? (0, Q.jsx)(T, {
                  id: `settings.dataControls.archivedChats.error`,
                  defaultMessage: `Could not load archived chats`,
                  description: `Error state label for archived chats list`,
                })
              : (0, Q.jsx)(T, {
                  id: `settings.dataControls.archivedChats.empty`,
                  defaultMessage: `No archived chats`,
                  description: `Empty state label for archived chats list`,
                }),
          }),
        })),
        (t[69] = f),
        (t[70] = e)),
      (Ae = e));
  } else {
    let e;
    (t[71] !== B ||
    t[72] !== z ||
    t[73] !== s ||
    t[74] !== a ||
    t[75] !== E ||
    t[76] !== P
      ? ((e = (0, Q.jsx)(vn, {
          kindFilter: B,
          localChatsAvailable: s,
          projectFilter: z,
          projects: a,
          searchQuery: E,
          sortKey: P,
          onKindFilterChange: j,
          onProjectFilterChange: N,
          onSearchQueryChange: te,
          onSortKeyChange: F,
        })),
        (t[71] = B),
        (t[72] = z),
        (t[73] = s),
        (t[74] = a),
        (t[75] = E),
        (t[76] = P),
        (t[77] = e))
      : (e = t[77]),
      (ke = e));
    let n;
    t[78] !== H || t[79] !== u || t[80] !== ie.length
      ? ((n =
          ie.length === 0 && !H && !u
            ? (0, Q.jsx)(I, {
                children: (0, Q.jsx)(Xe, {
                  layout: `settings-row`,
                  children: (0, Q.jsx)(T, {
                    id: `settings.dataControls.archivedChats.noMatches`,
                    defaultMessage: `No matching archived chats`,
                    description: `Empty state shown when archived chat search has no matches`,
                  }),
                }),
              })
            : null),
        (t[78] = H),
        (t[79] = u),
        (t[80] = ie.length),
        (t[81] = n))
      : (n = t[81]);
    let r;
    if (
      t[82] !== z.kind ||
      t[83] !== Te ||
      t[84] !== o ||
      t[85] !== De ||
      t[86] !== pe ||
      t[87] !== ie
    ) {
      let e;
      (t[89] !== z.kind ||
      t[90] !== Te ||
      t[91] !== o ||
      t[92] !== De ||
      t[93] !== pe
        ? ((e = (e) =>
            (0, Q.jsx)(
              xn,
              {
                group: e,
                hostId: o,
                isDeleteDisabled: Te,
                showHeader: z.kind === `all`,
                unarchivingThreadId: pe.variables?.thread.id ?? null,
                isUnarchiving: pe.isPending,
                onDelete: (e) => {
                  w({ kind: `single`, thread: e });
                },
                onUnarchive: (e) => {
                  pe.mutate(e);
                },
                onChatGptUnarchiveStart: De,
                onDeleteProject: (e, t) => {
                  w({ kind: `project`, projectLabel: e, threads: t });
                },
              },
              e.id,
            )),
          (t[89] = z.kind),
          (t[90] = Te),
          (t[91] = o),
          (t[92] = De),
          (t[93] = pe),
          (t[94] = e))
        : (e = t[94]),
        (r = ie.map(e)),
        (t[82] = z.kind),
        (t[83] = Te),
        (t[84] = o),
        (t[85] = De),
        (t[86] = pe),
        (t[87] = ie),
        (t[88] = r));
    } else r = t[88];
    let i;
    t[95] === m
      ? (i = t[96])
      : ((i = () => {
          m();
        }),
        (t[95] = m),
        (t[96] = i));
    let c;
    t[97] !== H || t[98] !== u || t[99] !== i
      ? ((c = (0, Q.jsx)(Qe, {
          hasNextPage: H,
          isFetchingNextPage: u,
          onLoadNextPage: i,
        })),
        (t[97] = H),
        (t[98] = u),
        (t[99] = i),
        (t[100] = c))
      : (c = t[100]);
    let l;
    (t[101] !== n || t[102] !== r || t[103] !== c
      ? ((l = (0, Q.jsxs)(Q.Fragment, { children: [n, r, c] })),
        (t[101] = n),
        (t[102] = r),
        (t[103] = c),
        (t[104] = l))
      : (l = t[104]),
      (Ae = l));
  }
  let je;
  t[105] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = (0, Q.jsx)(ht, { slug: `data-controls` })), (t[105] = je))
    : (je = t[105]);
  let Me;
  t[106] !== Te || t[107] !== U || t[108] !== f || t[109] !== l
    ? ((Me =
        U && !l && !f
          ? (0, Q.jsxs)(C, {
              color: `danger`,
              size: `toolbar`,
              disabled: Te,
              onClick: () => {
                w({ kind: `all` });
              },
              children: [
                (0, Q.jsx)(ee, {
                  className: `shrink-0`,
                  "aria-hidden": !1,
                  asset: Je,
                }),
                (0, Q.jsx)(T, { ...X.deleteAll }),
              ],
            })
          : null),
      (t[106] = Te),
      (t[107] = U),
      (t[108] = f),
      (t[109] = l),
      (t[110] = Me))
    : (Me = t[110]);
  let Ne;
  t[111] !== r || t[112] !== we || t[113] !== S
    ? ((Ne = () => {
        if (S != null) {
          if ((w(null), S.kind === `all`)) {
            we.mutate({ kind: `all`, threadIds: r.flatMap(mn) });
            return;
          }
          if (S.kind === `project`) {
            we.mutate({
              kind: `project`,
              projectLabel: S.projectLabel,
              threadIds: S.threads.map(pn),
            });
            return;
          }
          we.mutate({ kind: `single`, thread: S.thread });
        }
      }),
      (t[111] = r),
      (t[112] = we),
      (t[113] = S),
      (t[114] = Ne))
    : (Ne = t[114]);
  let Pe;
  t[115] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = (e) => {
        e || w(null);
      }),
      (t[115] = Pe))
    : (Pe = t[115]);
  let Fe;
  t[116] !== S || t[117] !== Ne
    ? ((Fe = (0, Q.jsx)(Gt, { state: S, onConfirm: Ne, onOpenChange: Pe })),
      (t[116] = S),
      (t[117] = Ne),
      (t[118] = Fe))
    : (Fe = t[118]);
  let Ie;
  return (
    t[119] !== Ae ||
    t[120] !== ke ||
    t[121] !== i ||
    t[122] !== Me ||
    t[123] !== Fe
      ? ((Ie = (0, Q.jsxs)(vt, {
          ref: x,
          tabIndex: -1,
          backSlot: i,
          stickyControls: ke,
          title: je,
          action: Me,
          children: [Ae, Fe],
        })),
        (t[119] = Ae),
        (t[120] = ke),
        (t[121] = i),
        (t[122] = Me),
        (t[123] = Fe),
        (t[124] = Ie))
      : (Ie = t[124]),
    Ie
  );
}
function pn(e) {
  return e.id;
}
function mn(e) {
  return e.kind === `local` && e.hostId === `local` ? [e.thread.id] : [];
}
function hn(e) {
  return e.isConnected && !e.disabled;
}
function gn(e) {
  return e.kind === `local` && e.hostId === `local`;
}
function _n(e) {
  return e.groupId;
}
function vn(e) {
  let t = (0, Tn.c)(25),
    {
      kindFilter: n,
      localChatsAvailable: r,
      projectFilter: i,
      projects: a,
      searchQuery: o,
      sortKey: s,
      onKindFilterChange: c,
      onProjectFilterChange: l,
      onSearchQueryChange: u,
      onSortKeyChange: d,
    } = e,
    f = ne(),
    p;
  t[0] === f
    ? (p = t[1])
    : ((p = f.formatMessage($.searchArchivedChats)), (t[0] = f), (t[1] = p));
  let m;
  t[2] === f
    ? (m = t[3])
    : ((m = f.formatMessage($.searchArchivedChats)), (t[2] = f), (t[3] = m));
  let h;
  t[4] !== u || t[5] !== o || t[6] !== p || t[7] !== m
    ? ((h = (0, Q.jsx)(xt, {
        id: `archived-tasks-search`,
        className: `min-w-0 flex-1`,
        label: p,
        placeholder: m,
        searchQuery: o,
        onSearchQueryChange: u,
      })),
      (t[4] = u),
      (t[5] = o),
      (t[6] = p),
      (t[7] = m),
      (t[8] = h))
    : (h = t[8]);
  let g;
  t[9] !== n || t[10] !== r || t[11] !== c || t[12] !== d || t[13] !== s
    ? ((g = (0, Q.jsx)(yn, {
        kindFilter: n,
        localChatsAvailable: r,
        sortKey: s,
        onKindFilterChange: c,
        onSortKeyChange: d,
      })),
      (t[9] = n),
      (t[10] = r),
      (t[11] = c),
      (t[12] = d),
      (t[13] = s),
      (t[14] = g))
    : (g = t[14]);
  let _;
  t[15] !== l || t[16] !== i || t[17] !== a
    ? ((_ = (0, Q.jsx)(bn, {
        projectFilter: i,
        projects: a,
        onProjectFilterChange: l,
      })),
      (t[15] = l),
      (t[16] = i),
      (t[17] = a),
      (t[18] = _))
    : (_ = t[18]);
  let v;
  t[19] !== g || t[20] !== _
    ? ((v = (0, Q.jsxs)(Yt, { className: `shrink-0`, children: [g, _] })),
      (t[19] = g),
      (t[20] = _),
      (t[21] = v))
    : (v = t[21]);
  let y;
  return (
    t[22] !== h || t[23] !== v
      ? ((y = (0, Q.jsxs)(`div`, {
          className: `flex flex-col gap-2 md:flex-row md:items-center`,
          children: [h, v],
        })),
        (t[22] = h),
        (t[23] = v),
        (t[24] = y))
      : (y = t[24]),
    y
  );
}
function yn(e) {
  let t = (0, Tn.c)(55),
    {
      kindFilter: n,
      localChatsAvailable: r,
      sortKey: i,
      onKindFilterChange: a,
      onSortKeyChange: o,
    } = e,
    s = ne(),
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = s.formatMessage($.filterArchivedChats)), (t[0] = s), (t[1] = c));
  let l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Q.jsx)(ee, {
        className: `shrink-0`,
        "aria-hidden": !1,
        asset: h,
      })),
      (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] === n ? (u = t[4]) : ((u = Cn(n)), (t[3] = n), (t[4] = u));
  let d;
  t[5] === u
    ? (d = t[6])
    : ((d = (0, Q.jsx)(`span`, {
        className: `truncate`,
        children: (0, Q.jsx)(T, { ...u }),
      })),
      (t[5] = u),
      (t[6] = d));
  let f;
  t[7] !== c || t[8] !== d
    ? ((f = (0, Q.jsxs)(it, {
        className: `w-[150px] md:w-36`,
        "aria-label": c,
        children: [l, d],
      })),
      (t[7] = c),
      (t[8] = d),
      (t[9] = f))
    : (f = t[9]);
  let p;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Q.jsx)(K.SectionLabel, {
        children: (0, Q.jsx)(T, { ...$.type }),
      })),
      (t[10] = p))
    : (p = t[10]);
  let m = n === `all` ? w : void 0,
    g;
  t[11] === a
    ? (g = t[12])
    : ((g = () => {
        a(`all`);
      }),
      (t[11] = a),
      (t[12] = g));
  let _;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Q.jsx)(T, { ...$.allChats })), (t[13] = _))
    : (_ = t[13]);
  let v;
  t[14] !== m || t[15] !== g
    ? ((v = (0, Q.jsx)(K.Item, {
        rightIconAsset: m,
        onSelect: g,
        children: _,
      })),
      (t[14] = m),
      (t[15] = g),
      (t[16] = v))
    : (v = t[16]);
  let y;
  t[17] !== n || t[18] !== r || t[19] !== a
    ? ((y = r
        ? (0, Q.jsx)(K.Item, {
            rightIconAsset: n === `local` ? w : void 0,
            onSelect: () => {
              a(`local`);
            },
            children: (0, Q.jsx)(T, { ...$.local }),
          })
        : null),
      (t[17] = n),
      (t[18] = r),
      (t[19] = a),
      (t[20] = y))
    : (y = t[20]);
  let b = n === `cloud` ? w : void 0,
    x;
  t[21] === a
    ? (x = t[22])
    : ((x = () => {
        a(`cloud`);
      }),
      (t[21] = a),
      (t[22] = x));
  let S;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Q.jsx)(T, { ...$.cloud })), (t[23] = S))
    : (S = t[23]);
  let C;
  t[24] !== b || t[25] !== x
    ? ((C = (0, Q.jsx)(K.Item, {
        rightIconAsset: b,
        onSelect: x,
        children: S,
      })),
      (t[24] = b),
      (t[25] = x),
      (t[26] = C))
    : (C = t[26]);
  let E;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, Q.jsx)(K.Separator, {})), (t[27] = E))
    : (E = t[27]);
  let te;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = (0, Q.jsx)(K.SectionLabel, {
        children: (0, Q.jsx)(T, { ...$.sortBy }),
      })),
      (t[28] = te))
    : (te = t[28]);
  let D = i === `updated` ? w : void 0,
    O;
  t[29] === o
    ? (O = t[30])
    : ((O = () => {
        o(`updated`);
      }),
      (t[29] = o),
      (t[30] = O));
  let k;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Q.jsx)(T, { ...$.updated })), (t[31] = k))
    : (k = t[31]);
  let A;
  t[32] !== D || t[33] !== O
    ? ((A = (0, Q.jsx)(K.Item, {
        rightIconAsset: D,
        onSelect: O,
        children: k,
      })),
      (t[32] = D),
      (t[33] = O),
      (t[34] = A))
    : (A = t[34]);
  let j = i === `created` ? w : void 0,
    M;
  t[35] === o
    ? (M = t[36])
    : ((M = () => {
        o(`created`);
      }),
      (t[35] = o),
      (t[36] = M));
  let N;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, Q.jsx)(T, { ...$.created })), (t[37] = N))
    : (N = t[37]);
  let P;
  t[38] !== j || t[39] !== M
    ? ((P = (0, Q.jsx)(K.Item, {
        rightIconAsset: j,
        onSelect: M,
        children: N,
      })),
      (t[38] = j),
      (t[39] = M),
      (t[40] = P))
    : (P = t[40]);
  let F = i === `alphabetical` ? w : void 0,
    I;
  t[41] === o
    ? (I = t[42])
    : ((I = () => {
        o(`alphabetical`);
      }),
      (t[41] = o),
      (t[42] = I));
  let L;
  t[43] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, Q.jsx)(T, { ...$.alphabetical })), (t[43] = L))
    : (L = t[43]);
  let R;
  t[44] !== F || t[45] !== I
    ? ((R = (0, Q.jsx)(K.Item, {
        rightIconAsset: F,
        onSelect: I,
        children: L,
      })),
      (t[44] = F),
      (t[45] = I),
      (t[46] = R))
    : (R = t[46]);
  let z;
  return (
    t[47] !== v ||
    t[48] !== y ||
    t[49] !== C ||
    t[50] !== A ||
    t[51] !== P ||
    t[52] !== R ||
    t[53] !== f
      ? ((z = (0, Q.jsxs)(Ae, {
          side: `bottom`,
          align: `end`,
          contentWidth: `menuNarrow`,
          triggerButton: f,
          children: [p, v, y, C, E, te, A, P, R],
        })),
        (t[47] = v),
        (t[48] = y),
        (t[49] = C),
        (t[50] = A),
        (t[51] = P),
        (t[52] = R),
        (t[53] = f),
        (t[54] = z))
      : (z = t[54]),
    z
  );
}
function bn(e) {
  let t = (0, Tn.c)(63),
    { projectFilter: n, projects: r, onProjectFilterChange: i } = e,
    a = ne(),
    o;
  t[0] !== n.groupId || t[1] !== n.kind || t[2] !== r
    ? ((o = n.kind === `group` ? r.find((e) => e.groupId === n.groupId) : null),
      (t[0] = n.groupId),
      (t[1] = n.kind),
      (t[2] = r),
      (t[3] = o))
    : (o = t[3]);
  let s = o,
    c,
    l,
    u,
    d,
    f,
    p,
    m,
    h,
    g;
  if (
    t[4] !== a ||
    t[5] !== i ||
    t[6] !== n.groupId ||
    t[7] !== n.kind ||
    t[8] !== r ||
    t[9] !== s
  ) {
    let e = new Map();
    for (let t of r) {
      let n = e.get(t.label) ?? [];
      (n.push(t.path ?? t.label), e.set(t.label, n));
    }
    ((c = Ae), (l = `bottom`), (u = `end`), (d = `workspace`), (f = `tall`));
    let o;
    t[19] === a
      ? (o = t[20])
      : ((o = a.formatMessage($.filterArchivedChatsByProject)),
        (t[19] = a),
        (t[20] = o));
    let _;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((_ = (0, Q.jsx)(ee, {
          className: `shrink-0`,
          "aria-hidden": !1,
          asset: G,
        })),
        (t[21] = _))
      : (_ = t[21]);
    let v;
    t[22] !== n.groupId || t[23] !== n.kind || t[24] !== s
      ? ((v =
          n.kind === `all`
            ? (0, Q.jsx)(T, { ...$.allProjects })
            : n.groupId === `special:automations`
              ? (0, Q.jsx)(T, { ...$.automations })
              : n.groupId === `special:none`
                ? (0, Q.jsx)(T, { ...$.chats })
                : s == null
                  ? (0, Q.jsx)(T, { ...$.allProjects })
                  : s.label),
        (t[22] = n.groupId),
        (t[23] = n.kind),
        (t[24] = s),
        (t[25] = v))
      : (v = t[25]);
    let y;
    (t[26] === v
      ? (y = t[27])
      : ((y = (0, Q.jsx)(`span`, { className: `truncate`, children: v })),
        (t[26] = v),
        (t[27] = y)),
      t[28] !== o || t[29] !== y
        ? ((p = (0, Q.jsxs)(it, {
            className: `w-[180px] md:w-44`,
            "aria-label": o,
            children: [_, y],
          })),
          (t[28] = o),
          (t[29] = y),
          (t[30] = p))
        : (p = t[30]));
    let b = n.kind === `all` ? w : void 0,
      x;
    t[31] === i
      ? (x = t[32])
      : ((x = () => {
          i({ kind: `all` });
        }),
        (t[31] = i),
        (t[32] = x));
    let S;
    (t[33] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((S = (0, Q.jsx)(T, { ...$.allProjects })), (t[33] = S))
      : (S = t[33]),
      t[34] !== b || t[35] !== x
        ? ((m = (0, Q.jsx)(K.Item, {
            rightIconAsset: b,
            onSelect: x,
            children: S,
          })),
          (t[34] = b),
          (t[35] = x),
          (t[36] = m))
        : (m = t[36]),
      t[37] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((h = (0, Q.jsx)(K.Separator, {})), (t[37] = h))
        : (h = t[37]),
      (g = r.map((t) => {
        let r = e.get(t.label) ?? [],
          a = r.length > 1 ? ce(t.path ?? t.label, r) : void 0,
          o = n.kind === `group` && n.groupId === t.groupId;
        return (0, Q.jsx)(
          K.Item,
          {
            LeftIcon: we,
            rightIconAsset: o ? w : void 0,
            tooltipText: a,
            tooltipAlign: `center`,
            onSelect: () => {
              i({ kind: `group`, groupId: t.groupId });
            },
            children: t.label,
          },
          t.groupId,
        );
      })),
      (t[4] = a),
      (t[5] = i),
      (t[6] = n.groupId),
      (t[7] = n.kind),
      (t[8] = r),
      (t[9] = s),
      (t[10] = c),
      (t[11] = l),
      (t[12] = u),
      (t[13] = d),
      (t[14] = f),
      (t[15] = p),
      (t[16] = m),
      (t[17] = h),
      (t[18] = g));
  } else
    ((c = t[10]),
      (l = t[11]),
      (u = t[12]),
      (d = t[13]),
      (f = t[14]),
      (p = t[15]),
      (m = t[16]),
      (h = t[17]),
      (g = t[18]));
  let _;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Q.jsx)(K.Separator, {})), (t[38] = _))
    : (_ = t[38]);
  let v = n.kind === `group` && n.groupId === `special:none` ? w : void 0,
    y;
  t[39] === i
    ? (y = t[40])
    : ((y = () => {
        i({ kind: `group`, groupId: Lt });
      }),
      (t[39] = i),
      (t[40] = y));
  let b;
  t[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Q.jsx)(T, { ...$.chats })), (t[41] = b))
    : (b = t[41]);
  let x;
  t[42] !== v || t[43] !== y
    ? ((x = (0, Q.jsx)(K.Item, {
        leftIconAsset: S,
        rightIconAsset: v,
        onSelect: y,
        children: b,
      })),
      (t[42] = v),
      (t[43] = y),
      (t[44] = x))
    : (x = t[44]);
  let C =
      n.kind === `group` && n.groupId === `special:automations` ? w : void 0,
    E;
  t[45] === i
    ? (E = t[46])
    : ((E = () => {
        i({ kind: `group`, groupId: bt });
      }),
      (t[45] = i),
      (t[46] = E));
  let te;
  t[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = (0, Q.jsx)(T, { ...$.automations })), (t[47] = te))
    : (te = t[47]);
  let D;
  t[48] !== C || t[49] !== E
    ? ((D = (0, Q.jsx)(K.Item, {
        LeftIcon: Ge,
        leftIconClassName: ``,
        rightIconAsset: C,
        onSelect: E,
        children: te,
      })),
      (t[48] = C),
      (t[49] = E),
      (t[50] = D))
    : (D = t[50]);
  let O;
  return (
    t[51] !== c ||
    t[52] !== x ||
    t[53] !== D ||
    t[54] !== l ||
    t[55] !== u ||
    t[56] !== d ||
    t[57] !== f ||
    t[58] !== p ||
    t[59] !== m ||
    t[60] !== h ||
    t[61] !== g
      ? ((O = (0, Q.jsxs)(c, {
          side: l,
          align: u,
          contentWidth: d,
          contentMaxHeight: f,
          triggerButton: p,
          children: [m, h, g, _, x, D],
        })),
        (t[51] = c),
        (t[52] = x),
        (t[53] = D),
        (t[54] = l),
        (t[55] = u),
        (t[56] = d),
        (t[57] = f),
        (t[58] = p),
        (t[59] = m),
        (t[60] = h),
        (t[61] = g),
        (t[62] = O))
      : (O = t[62]),
    O
  );
}
function xn(e) {
  let t = (0, Tn.c)(34),
    {
      group: n,
      hostId: i,
      isDeleteDisabled: a,
      showHeader: s,
      unarchivingThreadId: c,
      isUnarchiving: l,
      onDelete: u,
      onDeleteProject: d,
      onUnarchive: f,
      onChatGptUnarchiveStart: p,
    } = e,
    m = ne(),
    h;
  t[0] !== n.entries || t[1] !== n.id
    ? ((h = Ft(n.entries, n.id)), (t[0] = n.entries), (t[1] = n.id), (t[2] = h))
    : (h = t[2]);
  let g = h,
    _ = n.projectLabel != null && i === `local` && g.length > 0,
    v;
  t[3] !== _ ||
  t[4] !== n.entries.length ||
  t[5] !== n.projectLabel ||
  t[6] !== m ||
  t[7] !== a ||
  t[8] !== d ||
  t[9] !== g ||
  t[10] !== s
    ? ((v = s
        ? (0, Q.jsx)(gt.Header, {
            title: (0, Q.jsxs)(`span`, {
              className: `flex min-w-0 items-center gap-2`,
              children: [
                (0, Q.jsx)(ee, {
                  className: `shrink-0`,
                  "aria-hidden": !1,
                  asset: G,
                }),
                (0, Q.jsx)(`span`, {
                  className: `truncate`,
                  children:
                    n.projectLabel ??
                    (0, Q.jsx)(T, {
                      id: `settings.dataControls.archivedChats.noProject`,
                      defaultMessage: `No project`,
                      description: `Fallback project header for archived chats without a project`,
                    }),
                }),
              ],
            }),
            actions: (0, Q.jsxs)(Q.Fragment, {
              children: [
                (0, Q.jsx)(`span`, {
                  className: `text-sm text-secondary`,
                  children: (0, Q.jsx)(T, {
                    id: `settings.dataControls.archivedChats.groupCount`,
                    defaultMessage: `{count, plural, one {# chat} other {# chats}}`,
                    description: `Archived chat count shown in a project group header`,
                    values: { count: n.entries.length },
                  }),
                }),
                _
                  ? (0, Q.jsx)(Ae, {
                      align: `end`,
                      contentWidth: `menu`,
                      triggerButton: (0, Q.jsx)(r, {
                        label: m.formatMessage({
                          id: `settings.dataControls.archivedChats.projectActions`,
                          defaultMessage: `Project actions`,
                          description: `Accessible label for the project archived chats actions menu`,
                        }),
                      }),
                      children: (0, Q.jsx)(K.Item, {
                        leftIconAsset: Je,
                        className: `!text-danger`,
                        leftIconClassName: `text-danger`,
                        disabled: a,
                        onSelect: () => {
                          d(n.projectLabel, g);
                        },
                        children: (0, Q.jsx)(T, { ...$.deleteProjectChats }),
                      }),
                    })
                  : null,
              ],
            }),
          })
        : null),
      (t[3] = _),
      (t[4] = n.entries.length),
      (t[5] = n.projectLabel),
      (t[6] = m),
      (t[7] = a),
      (t[8] = d),
      (t[9] = g),
      (t[10] = s),
      (t[11] = v))
    : (v = t[11]);
  let y;
  if (
    t[12] !== n.entries ||
    t[13] !== a ||
    t[14] !== l ||
    t[15] !== p ||
    t[16] !== u ||
    t[17] !== f ||
    t[18] !== s ||
    t[19] !== c
  ) {
    let e;
    (t[21] !== a ||
    t[22] !== l ||
    t[23] !== p ||
    t[24] !== u ||
    t[25] !== f ||
    t[26] !== s ||
    t[27] !== c
      ? ((e = (e) => {
          switch (e.kind) {
            case `cloud`:
              return (0, Q.jsx)(
                Xt,
                {
                  archivedTask: e.task,
                  showProjectName: !s,
                  onUnarchiveStart: p,
                },
                `${`archived` in e.task ? `cloud` : `chatgpt`}:${e.task.id}`,
              );
            case `local`:
              return (0, Q.jsx)(
                Sn,
                {
                  archivedThread: e.thread,
                  isDeleteDisabled: a,
                  isUnarchiving: l && c === e.thread.id,
                  showDeleteButton: e.hostId === o,
                  showProjectName: !s,
                  onDelete: () => {
                    u(e.thread);
                  },
                  onUnarchive: () => {
                    f(e);
                  },
                },
                `local:${e.hostId}:${e.thread.id}`,
              );
          }
        }),
        (t[21] = a),
        (t[22] = l),
        (t[23] = p),
        (t[24] = u),
        (t[25] = f),
        (t[26] = s),
        (t[27] = c),
        (t[28] = e))
      : (e = t[28]),
      (y = n.entries.map(e)),
      (t[12] = n.entries),
      (t[13] = a),
      (t[14] = l),
      (t[15] = p),
      (t[16] = u),
      (t[17] = f),
      (t[18] = s),
      (t[19] = c),
      (t[20] = y));
  } else y = t[20];
  let b;
  t[29] === y
    ? (b = t[30])
    : ((b = (0, Q.jsx)(gt.Content, {
        children: (0, Q.jsx)(I, { children: y }),
      })),
      (t[29] = y),
      (t[30] = b));
  let x;
  return (
    t[31] !== v || t[32] !== b
      ? ((x = (0, Q.jsxs)(gt, { children: [v, b] })),
        (t[31] = v),
        (t[32] = b),
        (t[33] = x))
      : (x = t[33]),
    x
  );
}
function Sn(e) {
  let t = (0, Tn.c)(55),
    {
      archivedThread: n,
      isDeleteDisabled: r,
      isUnarchiving: i,
      showDeleteButton: a,
      showProjectName: o,
      onDelete: s,
      onUnarchive: c,
    } = e,
    l = ne(),
    u;
  t[0] !== n.name || t[1] !== n.preview
    ? ((u = Pe(n.name?.trim() || n.preview).trim()),
      (t[0] = n.name),
      (t[1] = n.preview),
      (t[2] = u))
    : (u = t[2]);
  let d = u,
    f,
    p,
    m,
    h;
  if (
    t[3] !== n.createdAt ||
    t[4] !== n.cwd ||
    t[5] !== n.path ||
    t[6] !== n.updatedAt ||
    t[7] !== l ||
    t[8] !== o
  ) {
    let e = new Date(n.updatedAt * 1e3),
      r = new Date(n.createdAt * 1e3),
      i = Number.isFinite(e.getTime())
        ? e
        : Number.isFinite(r.getTime())
          ? r
          : null,
      a;
    (t[13] !== n.cwd || t[14] !== n.path || t[15] !== o
      ? ((a = o ? (kt(n.cwd) ?? kt(n.path)) : null),
        (t[13] = n.cwd),
        (t[14] = n.path),
        (t[15] = o),
        (t[16] = a))
      : (a = t[16]),
      (m = a),
      (p = i != null),
      (f = p
        ? l.formatDate(i, { year: `numeric`, month: `short`, day: `numeric` })
        : ``),
      (h = p ? l.formatTime(i, { hour: `numeric`, minute: `2-digit` }) : ``),
      (t[3] = n.createdAt),
      (t[4] = n.cwd),
      (t[5] = n.path),
      (t[6] = n.updatedAt),
      (t[7] = l),
      (t[8] = o),
      (t[9] = f),
      (t[10] = p),
      (t[11] = m),
      (t[12] = h));
  } else ((f = t[9]), (p = t[10]), (m = t[11]), (h = t[12]));
  let g = h,
    _;
  t[17] === l
    ? (_ = t[18])
    : ((_ = l.formatMessage({
        id: `settings.dataControls.archivedChats.deleteAriaLabel`,
        defaultMessage: `Delete archived chat`,
        description: `Aria label for deleting an archived chat`,
      })),
      (t[17] = l),
      (t[18] = _));
  let v = _,
    y;
  t[19] === n.id
    ? (y = t[20])
    : ((y = (0, Q.jsx)(qt, { threadId: n.id })), (t[19] = n.id), (t[20] = y));
  let b;
  t[21] === d
    ? (b = t[22])
    : ((b =
        d.length > 0
          ? d
          : (0, Q.jsx)(T, {
              id: `settings.dataControls.archivedChats.untitled`,
              defaultMessage: `Untitled chat`,
              description: `Fallback title for an archived chat`,
            })),
      (t[21] = d),
      (t[22] = b));
  let x;
  t[23] === b
    ? (x = t[24])
    : ((x = (0, Q.jsx)(`span`, { className: `truncate`, children: b })),
      (t[23] = b),
      (t[24] = x));
  let S;
  t[25] !== y || t[26] !== x
    ? ((S = (0, Q.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-1 truncate`,
        children: [y, x],
      })),
      (t[25] = y),
      (t[26] = x),
      (t[27] = S))
    : (S = t[27]);
  let w;
  t[28] !== f || t[29] !== p || t[30] !== m || t[31] !== g
    ? ((w = p
        ? m
          ? (0, Q.jsx)(T, {
              id: `settings.dataControls.archivedChats.dateTimeWithRepo`,
              defaultMessage: `{date}, {time} • {repo}`,
              description: `Date, time, and repo name for an archived chat`,
              values: { date: f, time: g, repo: m },
            })
          : (0, Q.jsx)(T, {
              id: `settings.dataControls.archivedChats.dateTime`,
              defaultMessage: `{date}, {time}`,
              description: `Date and time for an archived chat`,
              values: { date: f, time: g },
            })
        : null),
      (t[28] = f),
      (t[29] = p),
      (t[30] = m),
      (t[31] = g),
      (t[32] = w))
    : (w = t[32]);
  let E;
  t[33] === w
    ? (E = t[34])
    : ((E = (0, Q.jsx)(`div`, { className: `truncate`, children: w })),
      (t[33] = w),
      (t[34] = E));
  let D;
  t[35] !== v || t[36] !== r || t[37] !== s || t[38] !== a
    ? ((D = a
        ? (0, Q.jsx)(ie, {
            tooltipContent: v,
            children: (0, Q.jsx)(C, {
              "aria-label": v,
              className: `text-chart-red enabled:hover:bg-chart-red/10`,
              color: `ghost`,
              size: `toolbar`,
              uniform: !0,
              disabled: r,
              onClick: s,
              children: (0, Q.jsx)(ee, { "aria-hidden": !1, asset: Je }),
            }),
          })
        : null),
      (t[35] = v),
      (t[36] = r),
      (t[37] = s),
      (t[38] = a),
      (t[39] = D))
    : (D = t[39]);
  let O;
  t[40] !== r || t[41] !== c
    ? ((O = () => {
        r || c();
      }),
      (t[40] = r),
      (t[41] = c),
      (t[42] = O))
    : (O = t[42]);
  let k;
  t[43] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Q.jsx)(T, { ...X.unarchive })), (t[43] = k))
    : (k = t[43]);
  let A;
  t[44] !== r || t[45] !== i || t[46] !== O
    ? ((A = (0, Q.jsx)(C, {
        className: `shrink-0`,
        color: `secondary`,
        size: `toolbar`,
        disabled: r,
        loading: i,
        onClick: O,
        children: k,
      })),
      (t[44] = r),
      (t[45] = i),
      (t[46] = O),
      (t[47] = A))
    : (A = t[47]);
  let j;
  t[48] !== D || t[49] !== A
    ? ((j = (0, Q.jsxs)(Q.Fragment, { children: [D, A] })),
      (t[48] = D),
      (t[49] = A),
      (t[50] = j))
    : (j = t[50]);
  let M;
  return (
    t[51] !== j || t[52] !== S || t[53] !== E
      ? ((M = (0, Q.jsx)(te, { label: S, description: E, control: j })),
        (t[51] = j),
        (t[52] = S),
        (t[53] = E),
        (t[54] = M))
      : (M = t[54]),
    M
  );
}
function Cn(e) {
  switch (e) {
    case `all`:
      return $.allChats;
    case `cloud`:
      return $.cloud;
    case `local`:
      return $.local;
  }
}
function wn(e) {
  return e.kind === `all`
    ? `delete-archived-chats`
    : e.kind === `project`
      ? `delete-archived-project-${e.projectLabel ?? `no-project`}`
      : `delete-archived-thread-${e.thread.id}`;
}
var Tn, En, Q, $, Dn, On;
function kn() {
  return (kn = e(() => {
    ((Tn = Be()),
      Te(),
      ze(),
      E(),
      B(),
      Ke(),
      P(),
      Le(),
      U(),
      _e(),
      He(),
      ye(),
      Ne(),
      Y(),
      Ue(),
      Ve(),
      (En = q()),
      O(),
      H(),
      re(),
      oe(),
      ke(),
      t(),
      Mt(),
      k(),
      je(),
      N(),
      We(),
      It(),
      Ct(),
      Ee(),
      wt(),
      v(),
      R(),
      j(),
      W(),
      ge(),
      ve(),
      b(),
      z(),
      Jt(),
      jt(),
      _t(),
      dt(),
      Et(),
      Ht(),
      f(),
      rt(),
      u(),
      x(),
      Pt(),
      pt(),
      Kt(),
      c(),
      m(),
      mt(),
      l(),
      ct(),
      tt(),
      en(),
      Nt(),
      Wt(),
      (Q = J()),
      ($ = a({
        searchArchivedChats: {
          id: `settings.dataControls.archivedChats.search.placeholder`,
          defaultMessage: `Search archived chats`,
          description: `Placeholder for the archived chats search input`,
        },
        filterArchivedChats: {
          id: `settings.dataControls.archivedChats.filter.ariaLabel`,
          defaultMessage: `Filter archived chats`,
          description: `Accessible label for the archived chats filter dropdown`,
        },
        groupArchivedChats: {
          id: `settings.dataControls.archivedChats.group.ariaLabel`,
          defaultMessage: `Group archived chats`,
          description: `Accessible label for the archived chats grouping dropdown`,
        },
        filterArchivedChatsByProject: {
          id: `settings.dataControls.archivedChats.projectFilter.ariaLabel`,
          defaultMessage: `Filter archived chats by project`,
          description: `Accessible label for the archived chats project dropdown`,
        },
        allProjects: {
          id: `settings.dataControls.archivedChats.projectFilter.allProjects`,
          defaultMessage: `All projects`,
          description: `Project filter option showing archived chats from all projects`,
        },
        chats: {
          id: `settings.dataControls.archivedChats.projectFilter.chats`,
          defaultMessage: `Chats`,
          description: `Project filter option showing projectless archived chats`,
        },
        automations: {
          id: `settings.dataControls.archivedChats.projectFilter.automations`,
          defaultMessage: `Scheduled tasks`,
          description: `Project filter option showing archived scheduled task runs`,
        },
        type: {
          id: `settings.dataControls.archivedChats.filter.section.type`,
          defaultMessage: `Type`,
          description: `Section label for archived chat type filter options`,
        },
        sortBy: {
          id: `settings.dataControls.archivedChats.filter.section.sort`,
          defaultMessage: `Sort by`,
          description: `Section label for archived chat sort options`,
        },
        allChats: {
          id: `settings.dataControls.archivedChats.filter.all`,
          defaultMessage: `All chats`,
          description: `Filter option showing every archived chat`,
        },
        local: {
          id: `settings.dataControls.archivedChats.filter.local`,
          defaultMessage: `Local`,
          description: `Filter option showing local archived chats`,
        },
        cloud: {
          id: `settings.dataControls.archivedChats.filter.cloud`,
          defaultMessage: `Cloud`,
          description: `Filter option showing cloud archived chats`,
        },
        project: {
          id: `settings.dataControls.archivedChats.group.project`,
          defaultMessage: `Project`,
          description: `Grouping option that groups archived chats by project`,
        },
        none: {
          id: `settings.dataControls.archivedChats.group.none`,
          defaultMessage: `None`,
          description: `Grouping option that shows archived chats in one list`,
        },
        updated: {
          id: `settings.dataControls.archivedChats.sort.updated`,
          defaultMessage: `Updated`,
          description: `Sort option for archived chats by last updated time`,
        },
        created: {
          id: `settings.dataControls.archivedChats.sort.created`,
          defaultMessage: `Created`,
          description: `Sort option for archived chats by creation time`,
        },
        alphabetical: {
          id: `settings.dataControls.archivedChats.sort.alphabetical`,
          defaultMessage: `Alphabetical`,
          description: `Sort option for archived chats by title`,
        },
        deleteProjectChats: {
          id: `settings.dataControls.archivedChats.deleteProjectChats`,
          defaultMessage: `Delete all in project`,
          description: `Menu item label for deleting local archived chats in a project`,
        },
      })),
      (Dn = { kind: `all` }),
      (On = 1e5));
  }))();
}
kn();
export { tn as DataControlsSettings };
//# sourceMappingURL=data-controls-7a6028879fd1.js.map
