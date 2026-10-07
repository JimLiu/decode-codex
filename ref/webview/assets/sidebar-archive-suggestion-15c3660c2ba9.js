import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  APt as t,
  BPt as n,
  Cvt as r,
  Dqt as i,
  FKt as a,
  GJt as o,
  IKt as s,
  KJt as c,
  NPt as l,
  OLt as u,
  Ovt as d,
  RKt as f,
  UJt as p,
  UP as m,
  UPt as h,
  W7t as g,
  WJt as _,
  WNt as ee,
  YPt as te,
  ZA as ne,
  aV as re,
  f7t as ie,
  hDt as ae,
  iFt as oe,
  ikt as v,
  kP as y,
  kqt as b,
  mkt as x,
  oL as S,
  oV as C,
  pDt as w,
  pFt as T,
  rFt as E,
  sL as D,
  zPt as O,
} from "./app-shared-122c56612a72.js";
import {
  $hn as k,
  Akn as A,
  C8t as j,
  Cj as M,
  Nmn as N,
  Pmn as P,
  Sj as F,
  T8t as I,
  U2t as L,
  W2t as R,
  Wxn as z,
  _on as B,
  aXt as V,
  bsn as H,
  c4t as U,
  d5t as W,
  egn as G,
  f5t as se,
  fJt as K,
  hAn as ce,
  icn as le,
  lN as ue,
  lgn as de,
  m4t as q,
  nXt as fe,
  ncn as pe,
  o4t as J,
  o5t as me,
  pJt as he,
  r5t as ge,
  rcn as Y,
  s4t as _e,
  u5t as ve,
  uN as ye,
  ugn as be,
  v4t as xe,
  von as Se,
  vsn as Ce,
  w8t as X,
  ysn as we,
} from "./app-initial-69cd8dbddec5.js";
async function Te(e, r, i, o) {
  let s = () =>
    o() &&
    !e.get(a) &&
    !e.get(he, i) &&
    (e.get(Se) === `work` ? `chatgpt` : `codex`) === i;
  if (!e.get(Q) && s()) {
    e.set(Q, !0);
    try {
      if ((await Z(e, r, i, o), !s())) return;
      let n = await Ee(e, r, i);
      if (!s() || n == null) return;
      let a = N(e.get, n.threadKeys);
      if (L(a).length + n.chatGptConversationIds.length === 0) return;
      let c = e.get(t)?.pathname,
        l = c == null ? null : ae(c)?.params.conversationId,
        u = l == null ? null : decodeURIComponent(l);
      f(e, fe, {
        ...n,
        initialEntries: a,
        projectLabel: r.label,
        currentChatGptConversationId: u == null ? null : (e.get(A, u) ?? u),
        onArchivedCurrentThread: () => {
          oe(e, `/`);
        },
        suggestedGroupLabel: r.label,
        canArchive: o,
      });
    } catch {
      o() &&
        e.get(te).danger(
          e.get(n).formatMessage(
            {
              id: `sidebarElectron.archiveSuggestion.loadError`,
              defaultMessage: `Couldn't load all chats in {groupName}`,
              description: `Error shown when the remaining chats in a sidebar group cannot all be loaded for a bulk archive suggestion`,
            },
            { groupName: r.label },
          ),
          {
            errorAnalytics: { toastId: `sidebarArchiveSuggestion.loadError` },
          },
        );
    } finally {
      e.set(Q, !1);
    }
  }
}
async function Z(e, t, n, r) {
  let a = e.get(I, n),
    o = e.get(d),
    s = e.get(X, { sidebarMode: n, chatGptSource: Y(e, a) }),
    c =
      t.kind === `chatgpt-project`
        ? s.linkedLocalProjectIdByChatGptProjectId.get(t.id)
        : void 0,
    l = c != null || (t.kind !== `chatgpt-project` && a.source !== `chatgpt`),
    f =
      l &&
      (t.kind === `chats` ||
        t.kind === `custom` ||
        t.kind === `codex-project` ||
        (t.kind === `connection` && t.id === `cloud`)),
    h = e.get(M);
  t.kind === `codex-project`
    ? (h = e.get(H, t.id))
    : t.kind === `chatgpt-project` && c != null
      ? (h = e.get(ye, { localProjectId: c, projectId: t.id }))
      : t.kind === `connection` &&
        (h = e.get(we, t.id.startsWith(`host:`) ? t.id.slice(5) : i));
  let g = async (e) => {
      if (o != null && e != null)
        for (await o.ensurePage(e, 100); o.getPageState(e).hasMore; ) {
          let t = [e, ...(e.materializationScopes ?? [])],
            n = t.reduce((e, t) => e + (o.getEntries(t)?.length ?? 0), 0);
          if (
            (await o.loadMore(e, 100),
            o.getPageState(e).hasMore &&
              t.reduce((e, t) => e + (o.getEntries(t)?.length ?? 0), 0) <= n)
          )
            throw Error(`Sidebar history did not finish loading`);
        }
    },
    _ = [e.query.getOrFetch(be)];
  if (
    (l &&
      (t.kind !== `connection` || t.id !== `cloud`) &&
      (o == null
        ? _.push(
            Promise.all(
              e.get(ee).map(async (t) => {
                let n = p(e, t),
                  r = await u(
                    {
                      sendRequest: (e, t, r) => n.sendRequest(e, t, r),
                      recentConversationsSortKey: `updated_at`,
                    },
                    { modelProviders: null },
                  );
                await n.observeCatalogThreads(r);
              }),
            ),
          )
        : _.push(g(h))),
    f && e.get(v) != null && _.push(D(e, r)),
    a.enabled && (t.kind === `chats` || t.kind === `custom`))
  ) {
    let n = pe({
      usesCatalog: o != null,
      sourceHostId: e.get(G),
      flatConversationHistory: a.flatConversationHistory,
      conversationFilter: a.conversationFilter,
    });
    if (
      (n == null
        ? (a.conversationFilter !== `tasks` &&
            _.push(
              (async () => {
                for (
                  await e.query.getOrFetch(J, a.flatConversationHistory);
                  e.get(J, a.flatConversationHistory).hasNextPage;

                )
                  await e
                    .get(J, a.flatConversationHistory)
                    .fetchNextPage({ throwOnError: !0 });
              })(),
            ),
          a.conversationFilter !== `chats` &&
            _.push(
              (async () => {
                for (
                  await e.query.getOrFetch(q, a.flatConversationHistory);
                  e.get(q, a.flatConversationHistory).hasNextPage;

                )
                  await e
                    .get(q, a.flatConversationHistory)
                    .fetchNextPage({ throwOnError: !0 });
              })(),
            ))
        : _.push(g(n)),
      t.kind === `custom`)
    ) {
      let n = (
        e.get(m).sections.find(({ id: e }) => e === t.id)?.itemKeys ?? []
      ).flatMap((e) =>
        e.startsWith(`chatgpt:conversation:`) ? [e.slice(21)] : [],
      );
      n.length > 0 && _.push(e.query.getOrFetch(_e, n));
    }
  }
  await Promise.all(_);
}
async function Ee(e, t, n) {
  let r = e.get(I, n),
    i = e.get(X, { sidebarMode: n, chatGptSource: Y(e, r) }),
    a = [],
    o = [];
  if (t.kind === `codex-project`) {
    let e = [...i.orderedPinnedProjectGroups, ...i.allCodexProjectGroups].find(
      ({ projectId: e }) => e === t.id,
    );
    if (e == null) return null;
    a = e.threadKeys;
  } else if (t.kind === `connection`) {
    let r = e.get(me, n).connectionGroups?.find(({ key: e }) => e === t.id);
    if (r == null) return null;
    a = r.threadKeys;
  } else if (t.kind === `chats`)
    for (let e of i.layout.chatKeys) {
      let t = i.conversationByKey.get(e);
      t?.source === `codex`
        ? a.push(t.threadKey)
        : t?.source === `chatgpt` &&
          t.target.kind !== `optimistic` &&
          o.push(t.target.conversationId);
    }
  else if (t.kind === `chatgpt-project`) {
    let n = i.chatGptProjectTargets.find(
      ({ project: e }) => e.gizmo.id === t.id,
    );
    if (n == null) return null;
    let r = await e.query.fetch(U, [t.id]),
      s = new Set(e.get(m).sections.flatMap(({ itemKeys: e }) => e));
    ((o = r
      .filter(
        (e) =>
          !e.is_starred &&
          !s.has(`chatgpt:conversation:${e.id}`) &&
          ce(e.conversation_origin, n.conversationFilter),
      )
      .map(({ id: e }) => e)),
      (a = n.localThreadKeys));
  } else {
    let n = new Map();
    for (let e of [...i.orderedPinnedProjectGroups, ...i.allCodexProjectGroups])
      n.set(C(e.projectId), { source: `codex`, group: e });
    for (let e of i.chatGptProjectTargets) n.set(re(e.project.gizmo.id), e);
    let s = e.get(m),
      c = W({
        conversationByKey: i.conversationByKey,
        pinnedKeys: new Set(i.layout.pinnedKeys),
        projectByKey: n,
        source: r.source,
        state: s,
      }).find(({ section: e }) => e.id === t.id);
    if (c == null) return null;
    let l =
      c.chatGptProjectIds.length === 0
        ? void 0
        : await e.query.fetch(U, c.chatGptProjectIds);
    ((o = ve({
      conversationFilter: r.conversationFilter,
      projectConversations: l,
      section: c,
      allCustomSectionItemKeys: s.sections.flatMap(({ itemKeys: e }) => e),
    })),
      (a = c.threadKeys));
  }
  return {
    threadKeys: [...new Set(a)],
    chatGptConversationIds: [...new Set(o)],
  };
}
var Q;
function $() {
  return ($ = e(() => {
    (T(),
      ie(),
      E(),
      _(),
      ne(),
      x(),
      de(),
      le(),
      z(),
      xe(),
      w(),
      s(),
      h(),
      O(),
      l(),
      ue(),
      c(),
      b(),
      r(),
      k(),
      R(),
      F(),
      S(),
      se(),
      y(),
      ge(),
      K(),
      B(),
      V(),
      Ce(),
      P(),
      j(),
      (Q = g(o, !1)));
  }))();
}
$();
export { Te as suggestSidebarGroupArchive };
//# sourceMappingURL=sidebar-archive-suggestion-15c3660c2ba9.js.map
