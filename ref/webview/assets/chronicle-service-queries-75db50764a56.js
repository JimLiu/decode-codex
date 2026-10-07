import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  AOt as n,
  BPt as r,
  Bdn as i,
  E7t as a,
  GJt as o,
  Hdn as s,
  KJt as c,
  N0t as l,
  QJt as u,
  RA as d,
  UJt as f,
  UPt as p,
  WJt as m,
  YPt as h,
  ZA as g,
  ZJt as ee,
  _7t as _,
  _Yt as v,
  cdn as te,
  dTt as y,
  eA as ne,
  f7t as b,
  gYt as x,
  j7t as S,
  jOt as C,
  jTt as w,
  jdn as T,
  k7t as re,
  kOt as E,
  ldn as D,
  m7t as ie,
  sfn as ae,
  udn as O,
  vYt as oe,
  y7t as se,
  yTt as k,
  zPt as ce,
} from "./app-shared-122c56612a72.js";
import { Ltt as le, Rtt as ue, ex as de } from "./app-initial-69cd8dbddec5.js";
import { a as fe, t as A } from "./computer-history-query-75d4796db2a4.js";
import { n as pe, t as j } from "./chronicle-settings-d16251f05467.js";
function me(e, t) {
  let n = Object.fromEntries(t.map(({ keyPath: e, value: t }) => [M[e], t]));
  return Object.assign(structuredClone(e), { memories: he(e.memories, n) });
}
function he(e, t) {
  let n = N.safeParse(e),
    r = n.success ? { ...n.data } : {};
  for (let [e, n] of Object.entries(t)) n == null ? delete r[e] : (r[e] = n);
  return r;
}
var M, N;
function P() {
  return (P = e(() => {
    (O(),
      (M = {
        "memories.generate_memories": `generate_memories`,
        "memories.use_memories": `use_memories`,
        "memories.disable_on_external_context": `disable_on_external_context`,
        "memories.no_memories_if_mcp_or_web_search": `no_memories_if_mcp_or_web_search`,
        "memories.max_raw_memories_for_consolidation": `max_raw_memories_for_consolidation`,
        "memories.max_unused_days": `max_unused_days`,
        "memories.max_rollout_age_days": `max_rollout_age_days`,
        "memories.max_rollouts_per_startup": `max_rollouts_per_startup`,
        "memories.min_rollout_idle_hours": `min_rollout_idle_hours`,
        "memories.extract_model": `extract_model`,
        "memories.consolidation_model": `consolidation_model`,
      }),
      (N = i(s(), T())));
  }))();
}
function ge(e) {
  let t = (0, F.c)(17),
    n = ie(o),
    r = v(),
    { data: i } = _(w, e),
    a = C(),
    s;
  t[0] === e ? (s = t[1]) : ((s = [...y, e]), (t[0] = e), (t[1] = s));
  let c = s,
    l;
  t[2] !== e || t[3] !== n || t[4] !== i?.configWriteTarget?.filePath
    ? ((l = (t) =>
        f(n, e).sendRequest(`config/batchWrite`, {
          edits: t.edits.map(_e),
          filePath: i?.configWriteTarget?.filePath ?? null,
          expectedVersion: null,
          reloadUserConfig: !0,
        })),
      (t[2] = e),
      (t[3] = n),
      (t[4] = i?.configWriteTarget?.filePath),
      (t[5] = l))
    : (l = t[5]);
  let d, p;
  t[6] !== r || t[7] !== c
    ? ((d = async (e) => {
        await r.cancelQueries({ queryKey: c });
        let t = r.getQueryData(c);
        return (
          r.setQueryData(c, (t) =>
            t == null
              ? t
              : {
                  ...t,
                  response: {
                    ...t.response,
                    config: me(t.response.config, e.edits),
                  },
                },
          ),
          { previousUserConfig: t }
        );
      }),
      (p = (e, t, n) => {
        (D.error(`Failed to update memory config`, {
          safe: {},
          sensitive: { error: e },
        }),
          r.setQueryData(c, n?.previousUserConfig));
      }),
      (t[6] = r),
      (t[7] = c),
      (t[8] = d),
      (t[9] = p))
    : ((d = t[8]), (p = t[9]));
  let m;
  t[10] === a
    ? (m = t[11])
    : ((m = async () => {
        await Promise.all([a(y), a([`user-saved-config`])]);
      }),
      (t[10] = a),
      (t[11] = m));
  let h;
  return (
    t[12] !== l || t[13] !== d || t[14] !== p || t[15] !== m
      ? ((h = { mutationFn: l, onMutate: d, onError: p, onSettled: m }),
        (t[12] = l),
        (t[13] = d),
        (t[14] = p),
        (t[15] = m),
        (t[16] = h))
      : (h = t[16]),
    u(h)
  );
}
function _e(e) {
  let { keyPath: t, value: n } = e;
  return { keyPath: t, value: n, mergeStrategy: `upsert` };
}
var F;
function I() {
  return (I = e(() => {
    ((F = ae()), ee(), x(), b(), m(), k(), E(), c(), te(), P());
  }))();
}
function ve({
  chronicleResearchPreviewEnabled: e,
  chronicleResearchPreviewVisible: t,
  isMemoryFeatureEnabled: n,
  memoryConfig: r,
}) {
  return {
    chronicleResearchPreviewEnabled: e,
    chronicleResearchPreviewVisible: t,
    ...de({ isMemoryFeatureEnabled: n, memoryConfig: r }),
    skipToolAssistedChatsEnabled: r.disableOnExternalContext,
  };
}
function ye(
  e,
  {
    chronicleResearchPreviewEnabled: t,
    isMemoryFeatureEnabled: n,
    memoryConfigPatch: r,
  } = {},
) {
  return ve({
    chronicleResearchPreviewEnabled: t ?? e.chronicleResearchPreviewEnabled,
    chronicleResearchPreviewVisible: e.chronicleResearchPreviewVisible,
    isMemoryFeatureEnabled: n ?? e.isMemoryFeatureEnabled,
    memoryConfig: { ...e.memoryConfig, ...r },
  });
}
function L({
  productLogger: e,
  previousEnabled: t,
  selectedEnabled: n,
  settingName: r,
  state: i,
}) {
  e.logProductEvent(le, {
    settingName: r,
    previousEnabled: t,
    selectedEnabled: n,
    ...i,
  });
}
async function be({ productLogger: e, write: t, ...n }) {
  try {
    await t();
  } catch {
    return;
  }
  L({ productLogger: e, ...n });
}
async function xe({
  productLogger: e,
  previousState: t,
  selectedEnabled: n,
  featureWrite: r,
  configWrite: i,
  chronicleDisable: a,
}) {
  let [o, s, c] = await Promise.allSettled([
      r(),
      i(),
      a?.() ?? Promise.resolve(),
    ]),
    l = o.status === `fulfilled` ? n : t.memoryFeatureEnabled,
    u = s.status === `fulfilled` ? n : t.generateMemoriesEnabled,
    d = s.status === `fulfilled` ? n : t.useMemoriesEnabled,
    f = {
      ...t,
      chronicleResearchPreviewEnabled:
        a != null && c.status === `fulfilled`
          ? !1
          : t.chronicleResearchPreviewEnabled,
      memoryFeatureEnabled: l,
      generateMemoriesEnabled: u,
      useMemoriesEnabled: d,
      memoriesEnabled: l && u && d,
    };
  f.memoriesEnabled !== t.memoriesEnabled &&
    L({
      productLogger: e,
      previousEnabled: t.memoriesEnabled,
      selectedEnabled: n,
      settingName: `memories`,
      state: f,
    });
}
function R() {
  return (R = e(() => {
    ue();
  }))();
}
function Se() {
  let e = (0, z.c)(17),
    t = ie(o),
    n = v(),
    r = se(d),
    { data: i } = _(w, r),
    a = C(),
    s;
  e[0] === r ? (s = e[1]) : ((s = [...y, r]), (e[0] = r), (e[1] = s));
  let c = s,
    l;
  e[2] !== r || e[3] !== t || e[4] !== i?.configWriteTarget?.filePath
    ? ((l = (e) => {
        let { enabled: n } = e;
        return f(t, r).sendRequest(`config/batchWrite`, {
          edits: [{ keyPath: B, value: n, mergeStrategy: `upsert` }],
          filePath: i?.configWriteTarget?.filePath ?? null,
          expectedVersion: null,
          reloadUserConfig: !0,
        });
      }),
      (e[2] = r),
      (e[3] = t),
      (e[4] = i?.configWriteTarget?.filePath),
      (e[5] = l))
    : (l = e[5]);
  let p, m;
  e[6] !== n || e[7] !== c
    ? ((p = async (e) => {
        let { enabled: t } = e;
        await n.cancelQueries({ queryKey: c });
        let r = n.getQueryData(c);
        return (
          n.setQueryData(c, (e) =>
            e == null
              ? e
              : {
                  ...e,
                  response: { ...e.response, config: Ce(e.response.config, t) },
                },
          ),
          { previousUserConfig: r }
        );
      }),
      (m = (e, t, r) => {
        (D.error(`Failed to update Chronicle config`, {
          safe: { error: String(e) },
          sensitive: {},
        }),
          n.setQueryData(c, r?.previousUserConfig));
      }),
      (e[6] = n),
      (e[7] = c),
      (e[8] = p),
      (e[9] = m))
    : ((p = e[8]), (m = e[9]));
  let h;
  e[10] === a
    ? (h = e[11])
    : ((h = async () => {
        await Promise.all([a(y), a([`user-saved-config`])]);
      }),
      (e[10] = a),
      (e[11] = h));
  let g;
  return (
    e[12] !== l || e[13] !== p || e[14] !== m || e[15] !== h
      ? ((g = { mutationFn: l, onMutate: p, onError: m, onSettled: h }),
        (e[12] = l),
        (e[13] = p),
        (e[14] = m),
        (e[15] = h),
        (e[16] = g))
      : (g = e[16]),
    u(g)
  );
}
function Ce(e, t) {
  return Object.assign(structuredClone(e), {
    features: { ...we(e.features, j, t) },
  });
}
function we(e, t, n) {
  let r = V.safeParse(e);
  return { ...(r.success ? r.data : {}), [t]: n };
}
var z, B, V;
function H() {
  return (H = e(() => {
    ((z = ae()),
      ee(),
      x(),
      b(),
      oe(),
      O(),
      m(),
      g(),
      k(),
      E(),
      c(),
      te(),
      pe(),
      (B = l(j)),
      (V = i(s(), T())));
  }))();
}
var U, W, G;
function K() {
  return (K = e(() => {
    (fe(),
      (U = [`chronicle-state`]),
      (W = [`chronicle-settings`]),
      (G = [`chronicle-applications`]));
  }))();
}
function Te(e) {
  return {
    defaultApplicationBehavior: e.observation.defaultApplicationBehavior,
    applicationBundleIdentifiers: q(
      e,
      `app`,
      e.observation.defaultApplicationBehavior,
    ),
    defaultURLBehavior: e.observation.defaultURLBehavior,
    urlDomains: q(e, `url`, e.observation.defaultURLBehavior),
  };
}
function Ee(e, t) {
  let n = e.observation.allowlist.filter(
      (e) => e.scope !== `app` && e.scope !== `url`,
    ),
    r = e.observation.blocklist.filter(
      (e) => e.scope !== `app` && e.scope !== `url`,
    ),
    i = t.applicationBundleIdentifiers.map((e) => ({
      scope: `app`,
      bundleID: e,
      urlDomain: null,
    })),
    a = t.urlDomains.map((e) => ({
      scope: `url`,
      bundleID: null,
      urlDomain: e,
    }));
  return (
    J(t.defaultApplicationBehavior, n, r).push(...i),
    J(t.defaultURLBehavior, n, r).push(...a),
    {
      ...e,
      observation: {
        ...e.observation,
        defaultApplicationBehavior: t.defaultApplicationBehavior,
        defaultURLBehavior: t.defaultURLBehavior,
        allowlist: n,
        blocklist: r,
      },
    }
  );
}
function De(e, t) {
  let n = e.observation,
    r = n.allowlist.some((e) => e.scope === `app` && e.bundleID === t),
    i = n.blocklist.some((e) => e.scope === `app` && e.bundleID === t);
  return n.defaultApplicationBehavior === `observe` ? !i : r;
}
function Oe(e, t, n) {
  let r = { scope: `app`, bundleID: t, urlDomain: null },
    i = ke(e.observation.allowlist, t),
    a = ke(e.observation.blocklist, t);
  return (
    e.observation.defaultApplicationBehavior === `observe`
      ? n || a.push(r)
      : n && i.push(r),
    { ...e, observation: { ...e.observation, allowlist: i, blocklist: a } }
  );
}
function q(e, t, n) {
  return J(n, e.observation.allowlist, e.observation.blocklist).flatMap((e) => {
    if (e.scope !== t) return [];
    let n = t === `app` ? e.bundleID : e.urlDomain;
    return n == null ? [] : [n];
  });
}
function J(e, t, n) {
  return e === `observe` ? n : t;
}
function ke(e, t) {
  return e.filter((e) => e.scope !== `app` || e.bundleID !== t);
}
function Ae() {
  return (Ae = e(() => {}))();
}
function Y() {
  let e = t.chronicle;
  if (e == null) throw Error(`Computer history is unavailable`);
  return e;
}
var X, Z, Q, je, Me, Ne, Pe, Fe, Ie, Le, Re;
function $() {
  return ($ = e(() => {
    (b(),
      p(),
      ce(),
      k(),
      E(),
      ne(),
      c(),
      H(),
      K(),
      (X = { id: `chronicle-settings` }),
      (Z = S(o, () => ({
        enabled: t.chronicle != null,
        queryKey: U,
        queryFn: () => Y().getState(),
        refetchOnMount: `always`,
        refetchOnWindowFocus: !0,
        retry: !1,
        staleTime: 1e3,
      }))),
      (Q = S(o, () => ({
        enabled: t.chronicle != null,
        queryKey: W,
        queryFn: () => Y().getSettings(),
        refetchOnMount: `always`,
        retry: !1,
        staleTime: 0,
      }))),
      (je = S(o, () => ({
        enabled: t.chronicle != null,
        queryKey: G,
        queryFn: () => Y().listApplications(),
        retry: !1,
        staleTime: 1 / 0,
      }))),
      (Me = re(o, (e) => ({
        enabled: t.chronicle != null && e.length > 0,
        queryKey: [...G, `selected`, e],
        queryFn: () => Y().resolveApplications(e),
        retry: !1,
        staleTime: 1 / 0,
      }))),
      (Ne = a(o, ({ scope: e }) => ({
        mutationKey: [`chronicle`, `set-enabled`],
        mutationFn: ({ enabled: e }) => Y().setEnabled(e),
        onSuccess: (t, { hostId: r }) => {
          (e.query.setData(Z, t),
            e.query.setData(w, r, (e) =>
              e == null
                ? e
                : {
                    ...e,
                    response: {
                      ...e.response,
                      config: Ce(e.response.config, t.enabled),
                    },
                  },
            ),
            Promise.all([
              n(e.queryClient, y),
              n(e.queryClient, [`user-saved-config`]),
              n(e.queryClient, U),
              e.queryClient.invalidateQueries({ queryKey: [`plugins`] }),
              e.queryClient.invalidateQueries({ queryKey: [`skills`] }),
              n(e.queryClient, W),
              n(e.queryClient, A),
            ]));
        },
      }))),
      (Pe = a(o, ({ scope: e }) => ({
        mutationKey: [`chronicle`, `retry-activation`],
        mutationFn: () => Y().retryActivation(),
        onSuccess: async (t) => {
          (e.query.setData(Z, t),
            await n(e.queryClient, U),
            t.enabled ||
              (await Promise.all([
                n(e.queryClient, y),
                n(e.queryClient, [`user-saved-config`]),
              ])));
        },
      }))),
      (Fe = a(o, ({ scope: e }) => ({
        mutationKey: [`chronicle`, `pause-resume`],
        mutationFn: (e) => (e === `paused` ? Y().resume() : Y().pause()),
        onSuccess: async (t) => {
          (e.query.setData(Z, t), await n(e.queryClient, U));
        },
      }))),
      (Ie = a(o, ({ scope: e }) => ({
        mutationKey: [`chronicle`, `update-application`],
        scope: X,
        mutationFn: async ({ application: e, observed: t }) => {
          let n = Y(),
            r = await n.getSettings();
          return n.updateSettings(Oe(r, e.bundleIdentifier, t));
        },
        onSuccess: async (t) => {
          (e.query.setData(Q, t), await n(e.queryClient, W));
        },
      }))),
      (Le = a(o, ({ scope: e }) => ({
        mutationKey: [`chronicle`, `clear-history`],
        mutationFn: ({ interval: e, scope: t }) => Y().clearHistory(t, e),
        onSuccess: async () => {
          (await n(e.queryClient, A),
            e.get(h).success(
              e.get(r).formatMessage({
                id: `settings.chronicle.history.clearSuccessToast`,
                defaultMessage: `History cleared — ChatGPT memory may take up to 6 hours to update`,
                description: `Toast shown after clearing Computer history, explaining that previously consolidated ChatGPT memories can take up to six hours to update`,
              }),
            ));
        },
      }))),
      (Re = a(o, ({ scope: e }) => ({
        mutationKey: [`chronicle`, `save-settings`],
        scope: X,
        mutationFn: async (e) => {
          let t = Y(),
            n = await t.getSettings();
          return t.updateSettings(Ee(n, e));
        },
        onSuccess: async (t) => {
          (e.query.setData(Q, t), await n(e.queryClient, W));
        },
      }))));
  }))();
}
export {
  ge as C,
  I as S,
  ye as _,
  $ as a,
  xe as b,
  Pe as c,
  Ie as d,
  Ae as f,
  Se as g,
  H as h,
  Le as i,
  Re as l,
  Te as m,
  Q as n,
  Fe as o,
  De as p,
  Z as r,
  Me as s,
  je as t,
  Ne as u,
  R as v,
  be as x,
  L as y,
};
//# sourceMappingURL=chronicle-service-queries-75db50764a56.js.map
