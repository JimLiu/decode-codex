import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BK as n,
  DCt as r,
  Din as i,
  GJt as a,
  HI as o,
  HK as s,
  Hcn as c,
  IE as l,
  JP as u,
  KI as d,
  KJt as f,
  Lyt as p,
  ME as ee,
  NS as m,
  Nin as h,
  O5t as g,
  OCt as _,
  Oin as v,
  PE as y,
  PG as b,
  QT as x,
  R7t as S,
  RE as C,
  Rin as w,
  Ucn as T,
  Uyt as E,
  VC as D,
  VI as O,
  XYt as k,
  Y5t as A,
  YF as j,
  ZA as te,
  ZF as ne,
  _7t as M,
  aDt as re,
  cE as ie,
  cdn as ae,
  cfn as N,
  dwt as oe,
  eln as P,
  f7t as F,
  fN as se,
  kAt as ce,
  ldn as le,
  m7t as ue,
  n7t as de,
  oDt as I,
  oS as fe,
  pC as L,
  pFt as pe,
  qA as me,
  qP as he,
  r7t as R,
  rC as ge,
  sfn as z,
  vYt as _e,
  y7t as ve,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as ye,
  B0t as B,
  Ehn as be,
  Fq as xe,
  Iq as Se,
  Jmn as Ce,
  Lq as we,
  Nq as Te,
  Ohn as Ee,
  Pq as De,
  Qon as Oe,
  Rq as ke,
  Wmn as V,
  YAn as Ae,
  Ymn as je,
  ZAn as Me,
  cRt as Ne,
  dRt as Pe,
  e2t as Fe,
  eW as Ie,
  ef as Le,
  eyn as Re,
  fX as ze,
  h2t as Be,
  kyt as Ve,
  l7 as He,
  lU as Ue,
  nE as We,
  r2t as Ge,
  s5 as Ke,
  tW as qe,
  uU as Je,
  uX as Ye,
} from "./app-initial-69cd8dbddec5.js";
import { n as Xe } from "./dock-f93d58ae38fb.js";
function Ze() {
  return (Ze = e(() => {
    (z(),
      oe(),
      v(),
      We(),
      y(),
      L(),
      Re(),
      C(),
      x(),
      He(),
      P(),
      i({
        moreActionsTrigger: {
          id: `header.moreActionsTrigger`,
          defaultMessage: `More actions`,
          description: `Button label for opening more actions from the Chrome extension side panel header`,
        },
        appSettings: {
          id: `header.appSettings`,
          defaultMessage: `App settings`,
          description: `Menu item label for opening app settings in the ChatGPT desktop app from the Chrome extension`,
        },
        browserComputerUseSettings: {
          id: `header.browserComputerUseSettings`,
          defaultMessage: `{browser} computer use settings`,
          description: `Menu item label for opening browser computer use settings in the ChatGPT desktop app from the browser extension`,
        },
        chatGptForBrowser: {
          id: `header.chatGptForBrowser`,
          defaultMessage: `ChatGPT for {browser}`,
          description: `Footer label for the browser extension in the more actions menu`,
        },
        extensionVersion: {
          id: `header.extensionVersion`,
          defaultMessage: `v{version}`,
          description: `Footer label for the Chrome extension version in the settings menu`,
        },
      }));
  }))();
}
function H() {
  return (H = e(() => {
    (r(),
      _(`recent-tasks-filter`, `recent`),
      _(`cloudTasksEnvironmentFilterId`, null));
  }))();
}
function Qe() {
  return (Qe = e(() => {
    (z(), y(), L(), ge(), P());
  }))();
}
function $e() {
  return ($e = e(() => {
    (z(), Le(), P());
  }))();
}
function et() {
  return (et = e(() => {
    (z(),
      F(),
      N(),
      B(),
      y(),
      L(),
      fe(),
      l(),
      x(),
      D(),
      Xe(),
      f(),
      Be(),
      H(),
      P());
  }))();
}
function tt() {
  return (tt = e(() => {
    (z(),
      N(),
      v(),
      y(),
      fe(),
      D(),
      m(),
      P(),
      i({
        recent: {
          id: `codex.recentTasksMenu.recent`,
          defaultMessage: `All chats`,
          description: `Menu title for recent Codex tasks`,
        },
        cloud: {
          id: `codex.recentTasksMenu.cloud`,
          defaultMessage: `Cloud chats`,
          description: `Menu title for cloud Codex tasks`,
        },
        local: {
          id: `codex.recentTasksMenu.local`,
          defaultMessage: `Local chats`,
          description: `Menu title for local Codex tasks`,
        },
      }));
  }))();
}
function nt() {
  return (nt = e(() => {
    (z(), Le(), P());
  }))();
}
function rt({ conversation: e, isBackgroundSubagentsEnabled: t }) {
  return e.threadSource !== `chatgpt_hidden` && !s(e, t);
}
function U() {
  return (U = e(() => {
    (k(), n());
  }))();
}
function it(e, t, n) {
  let r = je(),
    i = ve(u),
    a = (0, G.useMemo)(() => t.map((e) => e.id), [t]),
    o = M(p, a),
    s = Ve(),
    c = (0, G.useRef)(new Map());
  return (0, G.useMemo)(() => {
    let a = ot(
      at({
        tasks: e,
        localConversations: t,
        pendingWorktrees: r,
        pendingThreadStarts: i,
        envForFilter: n,
        threadSortKey: j,
        isBackgroundSubagentsEnabled: s,
        clientThreadIdsByConversationId: o,
      }),
      c.current,
    );
    return ((c.current = new Map(a.map((e) => [e.key, e]))), a);
  }, [e, n, o, s, t, r, i]);
}
function at({
  tasks: e,
  localConversations: t,
  pendingWorktrees: n,
  pendingThreadStarts: r,
  envForFilter: i,
  threadSortKey: a,
  isBackgroundSubagentsEnabled: s,
  clientThreadIdsByConversationId: c,
}) {
  let l = e ?? [],
    u = t.filter((e) =>
      rt({ conversation: e, isBackgroundSubagentsEnabled: s }),
    ),
    d = (0, W.default)(
      i
        ? l.filter((e) => e.task_status_display?.environment_label === i.label)
        : l,
      `id`,
    ).map((e) => {
      let t =
        a === `updated_at`
          ? (e.updated_at ?? e.created_at ?? 0)
          : (e.created_at ?? e.updated_at ?? 0);
      return { kind: `remote`, key: o(e.id), at: t * 1e3, task: e };
    }),
    f = u.map((e) => {
      let t = a === `updated_at` ? (e.recencyAt ?? e.updatedAt) : e.createdAt;
      Number.isFinite(t) ||
        le.error(`local conversation has invalid createdAt or updatedAt`);
      let n = Number.isFinite(t)
        ? t
        : Number.isFinite(e.createdAt)
          ? e.createdAt
          : 0;
      return {
        kind: `local`,
        key: O(c.get(e.id) ?? e.id),
        at: n,
        conversation: e,
      };
    }),
    p = n.flatMap((e) =>
      e.clientThreadId == null
        ? []
        : [
            {
              kind: `local`,
              key: O(e.clientThreadId),
              at: e.createdAt,
              conversation: null,
              pendingWorktree: e,
            },
          ],
    ),
    ee = r.map((e) => ({
      kind: `local`,
      key: O(e.clientThreadId),
      at: e.task.createdAt,
      conversation: null,
      pendingThreadStart: e,
    }));
  return (0, W.default)([...d, ...ee, ...f, ...p], `key`).sort(
    (e, t) => t.at - e.at,
  );
}
function ot(e, t) {
  return e.map((e) => {
    let n = t.get(e.key);
    if (n == null || n.at !== e.at) return e;
    switch (e.kind) {
      case `remote`:
        return n.kind === `remote` && n.task === e.task ? n : e;
      case `local`:
        return n.kind === `local` &&
          n.conversation === e.conversation &&
          n.pendingThreadStart === e.pendingThreadStart &&
          n.pendingWorktree === e.pendingWorktree
          ? n
          : e;
    }
  });
}
var W, G;
function K() {
  return (K = e(() => {
    ((W = t(ce(), 1)), F(), (G = N()), E(), he(), d(), ne(), ae(), V(), U());
  }))();
}
var q, J, Y;
function st() {
  return (st = e(() => {
    ((q = z()),
      F(),
      (J = N()),
      b(),
      B(),
      y(),
      L(),
      ze(),
      l(),
      ye(),
      se(),
      f(),
      Je(),
      xe(),
      V(),
      ke(),
      qe(),
      H(),
      Qe(),
      $e(),
      et(),
      tt(),
      nt(),
      U(),
      K(),
      De(),
      (Y = P()),
      (0, J.memo)(function (e) {
        let t = (0, q.c)(9),
          {
            conversationId: n,
            hostId: r,
            updatedAt: i,
            isActive: a,
            onClose: o,
            onActiveArchiveStart: s,
          } = e,
          c;
        t[0] === i
          ? (c = t[1])
          : ((c =
              i == null
                ? void 0
                : (0, Y.jsx)(Ye, { dateString: new Date(i).toISOString() })),
            (t[0] = i),
            (t[1] = c));
        let l;
        return (
          t[2] !== n ||
          t[3] !== r ||
          t[4] !== a ||
          t[5] !== s ||
          t[6] !== o ||
          t[7] !== c
            ? ((l = (0, Y.jsx)(Ie, {
                conversationId: n,
                hostId: r,
                isActive: a,
                metaContent: c,
                onClick: o,
                onActiveArchiveStart: s,
              })),
              (t[2] = n),
              (t[3] = r),
              (t[4] = a),
              (t[5] = s),
              (t[6] = o),
              (t[7] = c),
              (t[8] = l))
            : (l = t[8]),
          l
        );
      }),
      (0, J.memo)(function (e) {
        let t = (0, q.c)(33),
          { item: n, isActive: r, onClose: i, onActiveArchiveStart: o } = e,
          s = ue(a),
          { cancelPendingWorktree: c } = Ce();
        switch (n.kind) {
          case `remote`: {
            let e;
            return (
              t[0] !== n.task || t[1] !== i
                ? ((e = (0, Y.jsx)(we, { task: n.task, onClose: i })),
                  (t[0] = n.task),
                  (t[1] = i),
                  (t[2] = e))
                : (e = t[2]),
              e
            );
          }
          case `local`: {
            if (n.pendingThreadStart != null) {
              let e;
              t[3] !== r || t[4] !== o || t[5] !== i
                ? ((e = () => {
                    (i(), r && o());
                  }),
                  (t[3] = r),
                  (t[4] = o),
                  (t[5] = i),
                  (t[6] = e))
                : (e = t[6]);
              let a;
              return (
                t[7] !== r ||
                t[8] !== n.pendingThreadStart ||
                t[9] !== i ||
                t[10] !== e
                  ? ((a = (0, Y.jsx)(Ue, {
                      pending: n.pendingThreadStart,
                      onArchived: e,
                      secondaryContent: null,
                      isActive: r,
                      onActivate: i,
                    })),
                    (t[7] = r),
                    (t[8] = n.pendingThreadStart),
                    (t[9] = i),
                    (t[10] = e),
                    (t[11] = a))
                  : (a = t[11]),
                a
              );
            }
            if (n.conversation == null) {
              let e;
              t[12] !== n.pendingWorktree || t[13] !== i || t[14] !== s
                ? ((e = () => {
                    (Se(s, n.pendingWorktree), i());
                  }),
                  (t[12] = n.pendingWorktree),
                  (t[13] = i),
                  (t[14] = s),
                  (t[15] = e))
                : (e = t[15]);
              let r;
              t[16] !== c || t[17] !== n.pendingWorktree.id
                ? ((r = () => {
                    c(n.pendingWorktree.id);
                  }),
                  (t[16] = c),
                  (t[17] = n.pendingWorktree.id),
                  (t[18] = r))
                : (r = t[18]);
              let a;
              return (
                t[19] !== n.pendingWorktree || t[20] !== e || t[21] !== r
                  ? ((a = (0, Y.jsx)(Te, {
                      task: n.pendingWorktree,
                      hasAttention: n.pendingWorktree.needsAttention,
                      onClick: e,
                      onArchive: r,
                    })),
                    (t[19] = n.pendingWorktree),
                    (t[20] = e),
                    (t[21] = r),
                    (t[22] = a))
                  : (a = t[22]),
                a
              );
            }
            let e;
            t[23] !== n.conversation.recencyAt ||
            t[24] !== n.conversation.updatedAt
              ? ((e =
                  (n.conversation.recencyAt ?? n.conversation.updatedAt) == null
                    ? void 0
                    : (0, Y.jsx)(Ye, {
                        dateString: new Date(
                          n.conversation.recencyAt ?? n.conversation.updatedAt,
                        ).toISOString(),
                      })),
                (t[23] = n.conversation.recencyAt),
                (t[24] = n.conversation.updatedAt),
                (t[25] = e))
              : (e = t[25]);
            let a;
            return (
              t[26] !== r ||
              t[27] !== n.conversation.hostId ||
              t[28] !== n.conversation.id ||
              t[29] !== o ||
              t[30] !== i ||
              t[31] !== e
                ? ((a = (0, Y.jsx)(Ie, {
                    conversationId: n.conversation.id,
                    hostId: n.conversation.hostId,
                    isActive: r,
                    metaContent: e,
                    onClick: i,
                    onActiveArchiveStart: o,
                  })),
                  (t[26] = r),
                  (t[27] = n.conversation.hostId),
                  (t[28] = n.conversation.id),
                  (t[29] = o),
                  (t[30] = i),
                  (t[31] = e),
                  (t[32] = a))
                : (a = t[32]),
              a
            );
          }
        }
      }));
  }))();
}
function ct() {
  return (ct = e(() => {
    (z(),
      pe(),
      F(),
      N(),
      Ne(),
      te(),
      b(),
      B(),
      y(),
      L(),
      C(),
      l(),
      x(),
      re(),
      m(),
      f(),
      ie(),
      st(),
      U(),
      P(),
      S(a, ({ get: e }) => !1));
  }))();
}
function lt(e) {
  let t = (0, Z.c)(52),
    {
      allowInitialRouteBack: n,
      className: r,
      centerContent: i,
      desktopDeepLinkConversationId: a,
      title: o,
      onBack: s,
      trailing: l,
    } = e,
    u = n !== void 0 && n,
    d = de(),
    f = s ?? dt,
    p;
  t[0] === d.pathname
    ? (p = t[1])
    : ((p = I(d.pathname)), (t[0] = d.pathname), (t[1] = p));
  let m = p,
    h = ut,
    { data: g } = Pe(),
    _ = m,
    v;
  t[2] === _
    ? (v = t[3])
    : ((v = { taskFilter: `current`, limit: 20, enabled: _ }),
      (t[2] = _),
      (t[3] = v));
  let y = Ge(v),
    b;
  t[4] === g ? (b = t[5]) : ((b = g ?? []), (t[4] = g), (t[5] = b));
  let x = it(y.data, b, null),
    S = u || !0,
    C;
  t[27] === r
    ? (C = t[28])
    : ((C = c(`draggable extension:px-panel`, r)), (t[27] = r), (t[28] = C));
  let w = `justify-between`,
    T;
  t[29] === w
    ? (T = t[30])
    : ((T = c(`flex items-center electron:h-toolbar extension:py-row-y`, w)),
      (t[29] = w),
      (t[30] = T));
  let E;
  t[31] !== s || t[32] !== !1
    ? ((E = null), (t[31] = s), (t[32] = !1), (t[33] = E))
    : (E = t[33]);
  let D;
  t[34] !== f || t[35] !== x || t[36] !== S || t[37] !== o
    ? ((D = (0, Q.jsx)(`div`, {
        className: `me-3 line-clamp-1 flex min-w-0 flex-1 items-center gap-1 truncate`,
        style: { viewTransitionName: `header-title` },
        children: o
          ? (0, Q.jsxs)(`div`, {
              className: `flex min-w-0 flex-1 items-center gap-1`,
              children: [
                S ? (0, Q.jsx)(X, { onClick: f }) : null,
                (0, Q.jsx)(ee, {
                  color: `ghostActive`,
                  type: `button`,
                  onClick: h,
                  className: `min-w-0 flex-1 truncate !px-0 !py-0 text-start text-sm text-default hover:!bg-transparent hover:opacity-80 electron:font-medium`,
                  children: (0, Q.jsx)(`span`, {
                    className: `truncate`,
                    children: o,
                  }),
                }),
              ],
            })
          : (0, Q.jsx)(`span`, {
              className: `text-codex-description`,
              children: (0, Q.jsx)(ft, {
                mergedTasks: x,
                onBack: f,
                showBackButton: S,
              }),
            }),
      })),
      (t[34] = f),
      (t[35] = x),
      (t[36] = S),
      (t[37] = o),
      (t[38] = D))
    : (D = t[38]);
  let O;
  t[39] === l
    ? (O = t[40])
    : ((O = (0, Q.jsxs)(`div`, {
        className: `flex flex-shrink-0 items-center gap-1`,
        children: [l, null],
      })),
      (t[39] = l),
      (t[40] = O));
  let k;
  t[41] !== D || t[42] !== O || t[43] !== T || t[44] !== E
    ? ((k = (0, Q.jsxs)(`div`, { className: T, children: [E, D, O] })),
      (t[41] = D),
      (t[42] = O),
      (t[43] = T),
      (t[44] = E),
      (t[45] = k))
    : (k = t[45]);
  let A;
  t[46] === i
    ? (A = t[47])
    : ((A =
        i == null
          ? null
          : (0, Q.jsx)(`div`, {
              className: `flex items-center justify-center no-drag extension:pb-row-y`,
              children: i,
            })),
      (t[46] = i),
      (t[47] = A));
  let j;
  return (
    t[48] !== k || t[49] !== A || t[50] !== C
      ? ((j = (0, Q.jsxs)(`div`, { className: C, children: [k, A, null] })),
        (t[48] = k),
        (t[49] = A),
        (t[50] = C),
        (t[51] = j))
      : (j = t[51]),
    j
  );
}
function ut() {
  window.dispatchEvent(new CustomEvent(`open-recent-tasks-menu`));
}
function dt() {
  Me(`newTask`, `header_new_thread`);
}
function ft(e) {
  let t = (0, Z.c)(21),
    { mergedTasks: n, onBack: r, showBackButton: i } = e,
    a = de(),
    o = I(a.pathname),
    s = R(`/local/:conversationId`)?.params?.conversationId ?? null,
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = s == null ? null : g(s)), (t[0] = s), (t[1] = c));
  let l = c,
    u = R(`/remote/:taskId`)?.params?.taskId ?? null,
    { data: d } = Fe(u),
    f = M(me, l),
    p = M(Ee, l);
  if (u && d?.task?.title) {
    let e;
    t[2] !== r || t[3] !== i
      ? ((e = i ? (0, Q.jsx)(X, { onClick: r }) : null),
        (t[2] = r),
        (t[3] = i),
        (t[4] = e))
      : (e = t[4]);
    let n;
    t[5] === d.task.title
      ? (n = t[6])
      : ((n = (0, Q.jsx)(`span`, {
          className: `min-w-0 flex-1 text-base text-default`,
          children: d.task.title,
        })),
        (t[5] = d.task.title),
        (t[6] = n));
    let a;
    return (
      t[7] !== e || t[8] !== n
        ? ((a = (0, Q.jsxs)(`div`, {
            className: `flex min-w-0 items-center gap-1`,
            children: [e, n],
          })),
          (t[7] = e),
          (t[8] = n),
          (t[9] = a))
        : (a = t[9]),
      a
    );
  }
  if (l && f) {
    let e;
    t[10] !== r || t[11] !== i
      ? ((e = i ? (0, Q.jsx)(X, { onClick: r }) : null),
        (t[10] = r),
        (t[11] = i),
        (t[12] = e))
      : (e = t[12]);
    let n;
    t[13] === p
      ? (n = t[14])
      : ((n =
          p ||
          (0, Q.jsx)(h, {
            id: `codex.taskRow.title`,
            defaultMessage: `New chat`,
            description: `Default title for a Codex task that doesn't have a title`,
          })),
        (t[13] = p),
        (t[14] = n));
    let a;
    t[15] === n
      ? (a = t[16])
      : ((a = (0, Q.jsx)(`span`, {
          className: `min-w-0 flex-1 text-base text-default`,
          children: n,
        })),
        (t[15] = n),
        (t[16] = a));
    let o;
    return (
      t[17] !== e || t[18] !== a
        ? ((o = (0, Q.jsxs)(`div`, {
            className: `flex min-w-0 items-center gap-1`,
            children: [e, a],
          })),
          (t[17] = e),
          (t[18] = a),
          (t[19] = o))
        : (o = t[19]),
      o
    );
  }
  if (o) {
    if (n.length === 0) return null;
    let e;
    return (
      t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(h, {
            id: `header.recentChats`,
            defaultMessage: `Chats`,
            description: `Header label for recent tasks`,
          })),
          (t[20] = e))
        : (e = t[20]),
      e
    );
  }
  return null;
}
function X(e) {
  return (w(), null);
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = z()),
      T(),
      F(),
      _e(),
      v(),
      A(),
      Ne(),
      te(),
      B(),
      Ae(),
      y(),
      re(),
      Oe(),
      be(),
      Ze(),
      Ke(),
      ct(),
      K(),
      (Q = P()),
      i({
        backButton: {
          id: `header.back`,
          defaultMessage: `Back`,
          description: `Back button label for returning to the previous screen`,
        },
        newChatTitle: {
          id: `header.newChatTitle`,
          defaultMessage: `New chat`,
          description: `Fallback title shown in the Chrome extension side panel header before a task exists`,
        },
      }));
  }))();
}
$();
export { lt as Header };
//# sourceMappingURL=header-4d2cd00a2b9a.js.map
