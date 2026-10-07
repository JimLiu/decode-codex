import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CEt as t,
  DCt as n,
  GJt as r,
  KI as i,
  KJt as a,
  KNt as o,
  MI as s,
  O5t as c,
  OCt as l,
  QP as u,
  R7t as d,
  TM as ee,
  UI as f,
  VI as p,
  Vj as te,
  W7t as ne,
  XA as re,
  ZA as m,
  f7t as h,
  jI as ie,
  lZt as g,
  mM as ae,
  oV as _,
  qj as oe,
  r6t as v,
  rF as se,
  sV as y,
  u6t as ce,
  vYt as b,
  x8t as x,
  xEt as S,
} from "./app-shared-122c56612a72.js";
import {
  $8t as le,
  A5 as C,
  A8t as ue,
  Amn as de,
  Bmn as fe,
  Dhn as pe,
  Ehn as me,
  Ghn as w,
  H5 as T,
  O8t as E,
  Pmn as D,
  Tsn as O,
  V5 as k,
  Whn as A,
  c5t as j,
  csn as M,
  dW as N,
  dsn as P,
  e5t as F,
  fW as I,
  fpn as L,
  isn as R,
  j8t as z,
  k5 as he,
  k8t as ge,
  kmn as _e,
  l5t as ve,
  o5t as B,
  ppn as ye,
  qhn as be,
  r5t as xe,
  s5t as Se,
  ssn as Ce,
  tsn as we,
  usn as Te,
  wsn as Ee,
  zmn as De,
} from "./app-initial-69cd8dbddec5.js";
import { i as Oe, r as V } from "./codex-micro-commands-e7898d69f05d.js";
function H(e, t, n) {
  let r = { ...e };
  if (n != null && `threadKey` in n)
    for (let e of v) {
      let t = r[e];
      t != null &&
        `threadKey` in t &&
        t.threadKey === n.threadKey &&
        t.hostId === n.hostId &&
        (r[e] = null);
    }
  return ((r[t] = n), r);
}
function ke({
  assignments: e,
  clientThreadId: t,
  conversationId: n,
  hostId: r,
  pending: i,
  title: a,
}) {
  return i?.clientThreadId === t
    ? H(e, i.agentKeyId, { hostId: r, threadKey: p(n), title: a })
    : null;
}
function Ae(e, t, n) {
  return x(n) ? (e.set(q, { agentKeyId: t, clientThreadId: n }), !0) : !1;
}
function je(e, t, n) {
  (e.set(K, H(e.get(K) ?? G, t, n)),
    e.get(q)?.agentKeyId === t && e.set(q, null));
}
function Me(e, t, n) {
  if (!x(t) || S(e.get, g.agentSource) !== `custom`) return !1;
  let r = e.get(q),
    i = ke({
      assignments: e.get(K) ?? G,
      clientThreadId: t,
      conversationId: n,
      hostId: e.get(re, n) ?? `local`,
      pending: r,
      title: e.get(pe, n),
    });
  return i != null && (e.set(K, i), e.get(q) === r && e.set(q, null), !0);
}
function Ne(e, t, n) {
  if (S(e.get, g.agentSource) !== `custom`) return;
  let r = U(t),
    i = r == null ? null : (e.get(K) ?? G)[r];
  if (i == null || !(`threadKey` in i) || i.threadKey !== n || i.hostId == null)
    return;
  let a = f(i.threadKey);
  a != null && oe(e, c(a), i.hostId);
}
function U(e) {
  return v[e] ?? null;
}
var W, G, K, q;
function J() {
  return (J = e(() => {
    (h(),
      b(),
      m(),
      me(),
      a(),
      t(),
      o(),
      i(),
      n(),
      (W = `codex-micro-custom-agent-assignments`),
      (G = {
        AG00: null,
        AG01: null,
        AG02: null,
        AG03: null,
        AG04: null,
        AG05: null,
      }),
      (K = l(W, G)),
      (q = ne(r, null)));
  }))();
}
function Y(e) {
  return JSON.stringify({
    brightness: e.brightness,
    inactivityTimeoutMs: e.inactivityTimeoutMs,
    preserveSelectionLighting: !!e.preserveSelectionLighting,
    snakingAmbientStatus: e.snakingAmbientStatus,
    suspendDeviceStatusRefresh: !!e.suspendDeviceStatusRefresh,
    slots: e.slots.map(
      ({ id: e, pulsing: t, selected: n, status: r, threadKey: i }) => ({
        id: e,
        pulsing: !!t,
        selected: n,
        status: r,
        threadKey: i,
      }),
    ),
    voiceState: e.voiceState,
  });
}
function Pe({
  isAppWindowFocused: e,
  threadKeys: t,
  threads: n,
  selectedThreadKey: r,
}) {
  return Array.from({ length: 6 }, (i, a) => {
    let o = t[a];
    if (o == null)
      return {
        id: a,
        threadKey: null,
        title: null,
        status: `off`,
        selected: !1,
      };
    let s = n.find(
        (e) => e.threadKey === o && (e.slotId == null || e.slotId === a),
      ) ?? { threadKey: o, title: null },
      c = o === r,
      l = Le(s);
    return {
      id: a,
      threadKey: o,
      title: s.title,
      status: c && e && l === `unread` ? `idle` : l,
      selected: c,
    };
  });
}
function Fe({
  source: e,
  pinnedThreadKeys: t,
  pinnedProjectThreadKeys: n,
  recentlyUpdatedThreadKeys: r,
  priorityThreadKeys: i,
  customAgentThreadKeys: a,
}) {
  switch (e) {
    case `pinned`:
      return [...t, ...n].slice(0, 6);
    case `recent`:
      return r.slice(0, 6);
    case `priority`:
      return i.slice(0, 6);
    case `custom`:
      return a.slice(0, 6);
  }
}
function Ie({
  threadKeys: e,
  attentionStateByThreadKey: t,
  recencyAtByThreadKey: n,
}) {
  return ue(
    e.map((e) => ({
      threadKey: e,
      attentionState: t.get(e) ?? `idle`,
      recencyAt: n.get(e) ?? 0,
    })),
  ).map(({ threadKey: e }) => e);
}
function Le(e) {
  if (e.localStatus != null) {
    let { pendingChip: t, status: n, unread: r } = e.localStatus;
    return n === `error`
      ? `error`
      : t === `approval`
        ? `awaiting-approval`
        : t === `response`
          ? `awaiting-response`
          : n === `loading`
            ? `working`
            : r
              ? `unread`
              : `idle`;
  }
  let t = e.remoteStatus;
  return t == null
    ? `idle`
    : t.latestTurnStatus === `failed`
      ? `error`
      : t.latestTurnStatus === `pending` || t.latestTurnStatus === `in_progress`
        ? `working`
        : t.unread
          ? `unread`
          : `idle`;
}
function X() {
  return (X = e(() => {
    z();
  }))();
}
var Z, Q;
function $() {
  return ($ = e(() => {
    (h(),
      b(),
      m(),
      ye(),
      X(),
      T(),
      A(),
      a(),
      t(),
      xe(),
      le(),
      N(),
      j(),
      s(),
      Ce(),
      O(),
      he(),
      se(),
      D(),
      Te(),
      E(),
      de(),
      we(),
      Oe(),
      J(),
      (Z = d(r, ({ get: e }) => {
        let { pinnedThreadKeys: t } = e(P),
          n = S(e, g.agentSource),
          r = e(K) ?? G,
          i = e(Se),
          a = e(ve),
          o = e(F, {
            canStartProjectlessChat: i,
            localProjectActionsEnabled: a,
            sidebarMode: `codex`,
          }),
          s = t,
          c = [];
        if (n === `recent`) c = e(C);
        else if (n === `pinned`) {
          let t = e(o),
            n = e(ie(t.pinnedThreadKeys)),
            r = Ee(
              t.pinnedProjectGroups,
              e(B, `codex`).pinnedProjectThreadKeys,
            ),
            i = new Map(t.pinnedThreadKeys.map((e) => [y(e), e])),
            a = new Map(r.map((e) => [_(e.projectId), e.threadKeys]));
          s = _e({
            entries: [
              ...t.pinnedThreadKeys.map((e) => ({ key: y(e) })),
              ...r.map((e) => ({ key: _(e.projectId) })),
            ],
            pinnedOrder: e(R),
            pinnedSortMode: e(M),
            pinnedKeyAliases: n?.visibleKeyByStoredKey,
            serverOrderedPinnedThreadHostIds: n?.hostIdByKey,
            serverOrderedPinnedThreadKeys: n?.keys,
          }).flatMap((e) => {
            let t = i.get(e);
            return t == null ? (a.get(e) ?? []) : [t];
          });
        }
        let l = [];
        if (n === `priority`) {
          let t = e(B, `codex`);
          l = Ie({
            threadKeys: t.threadKeys,
            attentionStateByThreadKey: new Map(
              t.threadKeys.map((t) => [t, e(ge, t)]),
            ),
            recencyAtByThreadKey: new Map(
              t.threadKeys.map((t) => [t, e(De, t)]),
            ),
          });
        }
        let d = Fe({
            source: n,
            pinnedThreadKeys: s,
            pinnedProjectThreadKeys: [],
            recentlyUpdatedThreadKeys: c,
            priorityThreadKeys: l,
            customAgentThreadKeys: v.map((t) => {
              let i = r[t];
              if (i == null) return null;
              if (`threadKey` in i) return i.threadKey;
              let a =
                n === `custom` && i.type === `command` ? V(i.commandId) : null;
              return a == null ? null : (e(C)[a] ?? null);
            }),
          }),
          f = d.flatMap((t, i) => {
            if (t == null) return [];
            let a = e(fe, t);
            if (a == null) return [];
            switch (a.kind) {
              case `local`: {
                if (a.summary == null)
                  return [
                    {
                      slotId: i,
                      threadKey: t,
                      title:
                        a.pendingThreadStart?.title ??
                        a.pendingWorktree?.label ??
                        ``,
                    },
                  ];
                let o = v[i],
                  s = n === `custom` && o != null ? r[o] : null,
                  c =
                    (s != null && `threadKey` in s ? s.hostId : null) ??
                    a.summary.hostId ??
                    e(te, a.summary.conversationId),
                  l = { hostId: c, threadId: a.summary.conversationId },
                  u =
                    e(ae, l)?.summary ??
                    e(ee, {
                      hostId: c,
                      conversationId: a.summary.conversationId,
                    });
                return [
                  {
                    slotId: i,
                    threadKey: t,
                    title: e(I, l),
                    localStatus: {
                      status: e(be, {
                        hostId: c,
                        conversationId: a.summary.conversationId,
                      }),
                      pendingChip: e(w, {
                        conversationId: a.summary.conversationId,
                        hostId: c,
                      }),
                      unread: u?.hasUnreadTurn === !0,
                    },
                  },
                ];
              }
              case `remote`: {
                let e =
                    a.task.task_status_display?.latest_turn_status_display
                      ?.turn_status,
                  n =
                    e === `pending` || e === `in_progress` || e === `failed`
                      ? e
                      : null;
                return [
                  {
                    slotId: i,
                    threadKey: t,
                    title: a.task.title ?? null,
                    remoteStatus: {
                      latestTurnStatus: n,
                      unread: a.task.has_unread_turn === !0,
                    },
                  },
                ];
              }
            }
          });
        if (n === `custom`) {
          let e = new Set(f.map((e) => e.threadKey));
          for (let t of Object.values(r))
            t != null &&
              `threadKey` in t &&
              !e.has(t.threadKey) &&
              f.push({ threadKey: t.threadKey, title: t.title });
        }
        let p = Pe({
          isAppWindowFocused: e(L) === !0,
          threadKeys: d,
          threads: f,
          selectedThreadKey: e(u),
        });
        return n === `custom`
          ? p.map((e) => {
              let t = v[e.id],
                n = t == null ? null : r[t];
              return n == null ||
                `threadKey` in n ||
                (n.type === `command` && V(n.commandId) != null)
                ? e
                : {
                    ...e,
                    title:
                      n.type === `command`
                        ? n.commandId
                        : n.type === `skill`
                          ? `$${n.skillName}`
                          : n.keycapId,
                    status: `idle`,
                  };
            })
          : p;
      })),
      (Q = d(r, ({ get: e }) => ({
        brightness: S(e, g.lightingBrightness) / 100,
        inactivityTimeoutMs: ce(S(e, g.lightingAutoOff)),
        slots: e(Z),
        voiceState: e(k),
      }))));
  }))();
}
export {
  X as a,
  je as c,
  U as d,
  J as f,
  Y as i,
  Me as l,
  Z as n,
  G as o,
  Ne as p,
  $ as r,
  Ae as s,
  Q as t,
  K as u,
};
//# sourceMappingURL=codex-micro-slot-signals-851d4b08807a.js.map
