const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./plugin-share-dialog-e2b619c8c068.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./plugin-share-dialog-f88426d408a8.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./team-9c213a298e41.js",
      "./open-appgen-share-dialog-176bb438259c.js",
      "./workspace-team-recipient-suggestions-84253aeb11f2.js",
      "./use-workspace-users-ee9dc4da333e.js",
      "./access-list-6a543ca3a14f.js",
      "./dialog-shell-a08fd04a0163.js",
      "./dialog-utils-21c4d759328d.js",
      "./team-avatar-fef5b0ac6318.js",
      "./group-avatar-670c39d0fc63.js",
      "./permission-dropdown-7ee77a60d140.js",
      "./access-section-8b19511c5199.js",
      "./team-plugins-3a7675395626.js",
      "./team-settings-link-dfee1de90861.js",
      "./card-tile-51d14c645725.js",
      "./plugin-listings-pagination-3fdd2869b535.js",
      "./skills-page-grid-df9fa3ff862f.js",
      "./plugin-origin-badge-d20a5758e732.js",
      "./plugin-disabled-reason-5d537fdb666d.js",
      "./messages-f72e9fa3ca82.js",
      "./profile-lock-e43af253379a.js",
      "./plugins-query-c10361e9b562.js",
      "./model-71cc142cf9c6.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  $un as n,
  BD as r,
  BH as i,
  BPt as a,
  BS as o,
  Bvt as s,
  ED as c,
  Ejt as l,
  FG as u,
  GJt as d,
  Gjt as f,
  Gvt as p,
  HH as m,
  HMt as h,
  IG as g,
  IKt as _,
  KJt as v,
  KNt as y,
  LKt as b,
  MKt as x,
  Nin as S,
  Oin as C,
  PG as w,
  PKt as T,
  QJt as E,
  Qun as D,
  RKt as O,
  SG as k,
  UJt as A,
  UPt as j,
  UTt as M,
  VD as N,
  VS as P,
  WJt as ee,
  WMt as te,
  Wjt as ne,
  Y5t as re,
  YPt as F,
  ZJt as ie,
  ZTt as ae,
  _7t as oe,
  ajt as se,
  cC as ce,
  cjt as I,
  dYt as le,
  eUt as ue,
  eW as de,
  eln as L,
  ept as R,
  f7t as z,
  hEt as fe,
  i7t as pe,
  jOt as me,
  k7t as he,
  kOt as ge,
  kjt as _e,
  m7t as B,
  mEt as ve,
  oUt as ye,
  pC as be,
  q4 as xe,
  sfn as V,
  uYt as Se,
  vYt as Ce,
  vtt as we,
  xG as Te,
  zPt as Ee,
  zU as De,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as Oe,
  Arn as ke,
  Au as Ae,
  Ayn as je,
  B0t as Me,
  Bjn as Ne,
  Cjn as Pe,
  Dht as Fe,
  Eht as Ie,
  Fnn as Le,
  J3 as Re,
  Jyn as ze,
  KLn as Be,
  Kyn as Ve,
  Lnn as He,
  Pyn as Ue,
  Qyn as We,
  R3 as Ge,
  Tht as Ke,
  Vjn as qe,
  YLn as Je,
  cbn as Ye,
  jrn as Xe,
  ju as Ze,
  lbn as Qe,
  q0t as $e,
  rIt as et,
  ubn as tt,
  wjn as nt,
} from "./app-initial-69cd8dbddec5.js";
import { r as rt, t as it } from "./queries-37393a35efa7.js";
import { n as at, t as ot } from "./plugin-card-status-action-cdfdab3f4a8a.js";
function st(e, t) {
  if (!e.get(fe)) return;
  let n = e.get(Be);
  if (n != null)
    return {
      productExperience:
        n === `chat`
          ? Pe.CHATGPT_PRODUCT_EXPERIENCE_CHAT
          : Pe.CHATGPT_PRODUCT_EXPERIENCE_WORK,
      surface: t,
    };
}
function H() {
  return (H = e(() => {
    (nt(), Je(), ve());
  }))();
}
async function ct({ scope: e, hostId: t, params: n }) {
  let r = t ?? `local`,
    i = await e.query.getOrFetch(m, {
      hostId: r,
      marketplacePath: n.marketplacePath ?? null,
      pluginName: n.pluginName,
      remoteMarketplaceName: n.remoteMarketplaceName ?? null,
    });
  return {
    pluginShareUrl: i.shareUrl ?? null,
    shareContext: i.summary.shareContext,
  };
}
function lt(e) {
  let t = (0, G.c)(17),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = e === void 0 ? {} : e), (t[0] = e), (t[1] = n));
  let { enabled: r, hostId: i } = n,
    a = r === void 0 || r,
    o = B(d),
    s = i ?? `local`,
    c;
  t[2] === s ? (c = t[3]) : ((c = { hostId: s }), (t[2] = s), (t[3] = c));
  let l = k(c),
    u = g(s),
    f;
  t[4] === s ? (f = t[5]) : ((f = [...K, s]), (t[4] = s), (t[5] = f));
  let p;
  t[6] !== s || t[7] !== o
    ? ((p = async () =>
        (await A(o, s).sendRequest(`plugin/share/list`, {})).data),
      (t[6] = s),
      (t[7] = o),
      (t[8] = p))
    : (p = t[8]);
  let m;
  t[9] !== u?.authMethod || t[10] !== a || t[11] !== l
    ? ((m = a && l && De(u?.authMethod ?? null)),
      (t[9] = u?.authMethod),
      (t[10] = a),
      (t[11] = l),
      (t[12] = m))
    : (m = t[12]);
  let h;
  return (
    t[13] !== f || t[14] !== p || t[15] !== m
      ? ((h = {
          queryKey: f,
          queryFn: p,
          enabled: m,
          staleTime: ne.FIVE_MINUTES,
        }),
        (t[13] = f),
        (t[14] = p),
        (t[15] = m),
        (t[16] = h))
      : (h = t[16]),
    le(h)
  );
}
function ut(e) {
  let t = (0, G.c)(10),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = e === void 0 ? {} : e), (t[0] = e), (t[1] = n));
  let { hostId: r } = n,
    i = B(d),
    a = r ?? `local`,
    o = me(),
    s;
  t[2] !== a || t[3] !== i
    ? ((s = async (e) => {
        let { discoverability: t, remotePluginId: n, targets: r } = e;
        return (
          await A(i, a).sendRequest(`plugin/share/updateTargets`, {
            remotePluginId: n,
            discoverability: t ?? (r.some(dt) ? `UNLISTED` : `PRIVATE`),
            shareTargets: mt(r),
          })
        ).principals.map(U);
      }),
      (t[2] = a),
      (t[3] = i),
      (t[4] = s))
    : (s = t[4]);
  let c;
  t[5] === o
    ? (c = t[6])
    : ((c = () => {
        W(o);
      }),
      (t[5] = o),
      (t[6] = c));
  let l;
  return (
    t[7] !== s || t[8] !== c
      ? ((l = { mutationFn: s, onSuccess: c }),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l))
      : (l = t[9]),
    E(l)
  );
}
function dt(e) {
  return e.principal_type === `workspace`;
}
function ft(e) {
  return e?.sharePrincipals?.map(U) ?? null;
}
function U(e) {
  return {
    principal_id: e.principalId,
    principal_type: e.principalType,
    role: e.role,
    name: e.name,
  };
}
function pt(e) {
  let t = (0, G.c)(10),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = e === void 0 ? {} : e), (t[0] = e), (t[1] = n));
  let { hostId: r } = n,
    i = B(d),
    a = r ?? `local`,
    o = me(),
    s;
  t[2] !== a || t[3] !== i
    ? ((s = (e) => A(i, a).sendRequest(`plugin/share/save`, e)),
      (t[2] = a),
      (t[3] = i),
      (t[4] = s))
    : (s = t[4]);
  let c;
  t[5] === o
    ? (c = t[6])
    : ((c = () => {
        W(o);
      }),
      (t[5] = o),
      (t[6] = c));
  let l;
  return (
    t[7] !== s || t[8] !== c
      ? ((l = { mutationFn: s, onSuccess: c }),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l))
      : (l = t[9]),
    E(l)
  );
}
function mt(e) {
  return e.flatMap((e) =>
    e.principal_type === `workspace`
      ? []
      : [
          {
            principalId: e.principal_id,
            principalType: e.principal_type,
            role: e.role,
          },
        ],
  );
}
function W(e) {
  for (let t of ht) e(t);
}
var G, ht, K, q;
function J() {
  return (J = e(() => {
    ((G = V()),
      ie(),
      Se(),
      z(),
      ee(),
      w(),
      Te(),
      i(),
      ge(),
      v(),
      y(),
      f(),
      I(),
      l(),
      (ht = [[`plugins`], [`plugins`, `detail`]]),
      (K = [`plugins`, `shares`]),
      (q = he(d, ({ accountId: e, pluginId: t }) => ({
        queryKey: [...K, e, t],
        queryFn: ({ signal: n }) =>
          se
            .safeGet(`/ps/plugins/{plugin_id}/shares`, {
              surface: `plugin_management`,
              additionalHeaders:
                e == null ? void 0 : { "ChatGPT-Account-Id": e },
              parameters: { path: { plugin_id: t } },
              signal: n,
              expectedErrorStatuses: [403, 404],
            })
            .catch((e) => {
              if (e instanceof _e && [403, 404].includes(e.status)) return null;
              throw e;
            }),
        enabled: e != null,
        staleTime: ne.ONE_MINUTE,
        retry: !1,
      }))));
  }))();
}
function gt({ initialShare: e, saveShare: t }) {
  let n = e,
    r = null,
    i = async () =>
      n?.shareUrl == null
        ? ((r ??= t(n?.remotePluginId ?? null)
            .then((e) => {
              let t = {
                canPublishToWorkspace: e.canPublishToWorkspace === !0,
                remotePluginId: e.remotePluginId,
                sharePrincipals: n?.sharePrincipals ?? null,
                shareUrl: e.shareUrl,
              };
              return ((n = t), t);
            })
            .finally(() => {
              r = null;
            })),
          r)
        : { ...n, shareUrl: n.shareUrl };
  return {
    getCurrentShare: () => n,
    getOrCreateShare: i,
    saveShareTargets: async (e, t) => {
      let r = await i(),
        a = await t(r.remotePluginId, e);
      return ((n = { ...r, sharePrincipals: a }), a);
    },
  };
}
function _t({
  pluginShareUrl: e,
  shareContext: t,
  savedShareUrl: n,
  configuredShareUrl: r,
}) {
  let i = e ?? t?.shareUrl ?? n ?? r;
  return i == null ? null : Y(i);
}
function Y(e) {
  return e;
}
async function vt({ pluginPath: e, remotePluginId: t, savePluginShare: n }) {
  let r = await n(
    t == null
      ? { pluginPath: e, discoverability: `PRIVATE` }
      : { pluginPath: e, remotePluginId: t },
  );
  return { ...r, shareUrl: Y(r.shareUrl) };
}
function yt() {
  return (yt = e(() => {}))();
}
async function bt(e, t, n, i) {
  if (e.get(R) !== n) return;
  let c = e.get(a);
  try {
    let a, l;
    t.pluginId.startsWith(`plugin_asdk_app_`) &&
      (l = s
        .safeGet(`/sites/mcp/plugins/{plugin_id}/sharing-info`, {
          additionalHeaders: {
            "ChatGPT-Account-Id": n,
            "x-openai-use-sheep": `1`,
          },
          parameters: { path: { plugin_id: t.pluginId } },
          expectedErrorStatuses: [403, 404],
        })
        .then(
          (e) => {
            a = e.project_id;
          },
          () => {},
        ));
    let u =
      i ??
      (await e.query.getOrFetch(q, { accountId: n, pluginId: t.pluginId }));
    if (u == null) return;
    e.get(r, n) && (await e.query.fetch(N, n));
    let { PluginShareDialog: d } = await D(
      async () => {
        let { PluginShareDialog: e } = await import(
          `./plugin-share-dialog-e2b619c8c068.js`
        );
        return { PluginShareDialog: e };
      },
      __vite__mapDeps([
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
        20, 21, 22, 23, 24, 25, 26, 27, 28,
      ]),
      import.meta.url,
    );
    if (e.get(R) !== n) return;
    O(e, d, {
      enforceAccessPermissions: !0,
      siteSharingReady: l,
      getSiteProjectId: () => (e.get(R) === n ? a : void 0),
      pluginDisplayName: t.pluginDisplayName,
      canShareToWorkspace: u.can_share_to_workspace ?? null,
      initialCanPublishToWorkspace: u.can_publish_to_workspace,
      initialDiscoverability: u.discoverability,
      sourceGizmoId: t.sourceGizmoId,
      initialSharePrincipals: u.principals.map((e) => ({
        ...e,
        role: e.role ?? `reader`,
      })),
      onCopyLink: async () => {
        let r =
          e.get(R) === n &&
          (await o(
            Y(
              t.shareUrl ??
                new URL(
                  `/plugins/${encodeURIComponent(t.pluginId)}?open_in_app`,
                  `https://chatgpt.com/codex`,
                ).href,
            ),
          ));
        return (
          r ||
            e.get(F).danger(
              c.formatMessage({
                id: `plugins.detail.copyShareLinkError`,
                defaultMessage: `Couldn't copy share link`,
                description: `Error shown when copying a plugin share link fails`,
              }),
              {
                errorAnalytics: {
                  toastId: `plugins.detail.copyShareLinkError`,
                },
              },
            ),
          { didCopy: r }
        );
      },
      onSaveShareTargets: async (r, i) => {
        try {
          if (e.get(R) !== n) throw Error(`The plugin sharing account changed`);
          let a = await se.safePut(`/ps/plugins/{plugin_id}/shares`, {
            surface: `plugin_management`,
            additionalHeaders: { "ChatGPT-Account-Id": n },
            parameters: { path: { plugin_id: t.pluginId } },
            requestBody: {
              targets: r,
              discoverability:
                i ??
                (r.some((e) => e.principal_type === `workspace`)
                  ? `UNLISTED`
                  : `PRIVATE`),
            },
            expectedErrorStatuses: [400, 403, 404, 409, 422],
          });
          return (
            await rt(e.queryClient),
            e.query.setData(
              q,
              { accountId: n, pluginId: t.pluginId },
              { ...u, ...a },
            ),
            {
              principals: a.principals.map((e) => ({
                ...e,
                role: e.role ?? `reader`,
              })),
            }
          );
        } catch (t) {
          throw (
            e.get(F).danger(
              c.formatMessage({
                id: `plugins.management.shareFailed`,
                defaultMessage: `Couldn't save plugin sharing. Try again`,
                description: `Error after changing plugin sharing permissions fails`,
              }),
              {
                errorAnalytics: { toastId: `plugins.management.shareFailed` },
              },
            ),
            t
          );
        }
      },
    });
    let f;
    f = e.watch((e) => {
      b(e, d) ? e.get(R) !== n && (T(e, d), f?.()) : f?.();
    });
  } catch {
    e.get(R) === n &&
      e.get(F).danger(
        c.formatMessage({
          id: `plugins.detail.loadSharingError`,
          defaultMessage: `Couldn't load plugin sharing`,
          description: `Error shown when plugin sharing settings cannot load`,
        }),
        { errorAnalytics: { toastId: `plugins.detail.loadSharingError` } },
      );
  }
}
function xt() {
  return (xt = e(() => {
    (Ce(), t(), p(), _(), j(), Ee(), J(), it(), c(), P(), I(), n());
  }))();
}
function St(e) {
  let t = (0, X.c)(25),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ isWorkspacePlugin: n, ...r } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r));
  let i = B(d),
    { accountId: a } = u(),
    o;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { preview: !1 }), (t[3] = o))
    : (o = t[3]);
  let { data: s } = $e(void 0, o),
    c = te(`782250190`),
    l = s?.id === a && s?.structure === `workspace`,
    f;
  t[4] !== a || t[5] !== r.pluginId
    ? ((f = { accountId: a, pluginId: r.pluginId }),
      (t[4] = a),
      (t[5] = r.pluginId),
      (t[6] = f))
    : (f = t[6]);
  let p;
  t[7] === l ? (p = t[8]) : ((p = { enabled: l }), (t[7] = l), (t[8] = p));
  let { data: m, isLoading: h, isError: g, refetch: _ } = oe(q, f, p),
    v =
      l &&
      m != null &&
      (c || (n && m.discoverability === `LISTED`)) &&
      (m.can_share_to_workspace === !0 || (n && m.can_publish_to_workspace)),
    y;
  t[9] !== a || t[10] !== v || t[11] !== r || t[12] !== i || t[13] !== m
    ? ((y = {
        mutationFn: async () => {
          v && m != null && a != null && (await bt(i, r, a, m));
        },
      }),
      (t[9] = a),
      (t[10] = v),
      (t[11] = r),
      (t[12] = i),
      (t[13] = m),
      (t[14] = y))
    : (y = t[14]);
  let { mutate: b, isPending: x } = E(y);
  if (!l) return null;
  if (h) {
    let e;
    return (
      t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(`span`, {
            hidden: !0,
            "data-plugin-share-loading": !0,
          })),
          (t[15] = e))
        : (e = t[15]),
      e
    );
  }
  if (g) {
    let e;
    t[16] === _
      ? (e = t[17])
      : ((e = (e) => {
          (e.preventDefault(), _());
        }),
        (t[16] = _),
        (t[17] = e));
    let n;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Z.jsx)(S, {
          id: `plugins.management.retry`,
          defaultMessage: `Couldn't load controls. Retry`,
          description: `Retry loading the plugin management permissions`,
        })),
        (t[18] = n))
      : (n = t[18]);
    let r;
    return (
      t[19] === e
        ? (r = t[20])
        : ((r = (0, Z.jsx)(ce.Item, { onSelect: e, children: n })),
          (t[19] = e),
          (t[20] = r)),
      r
    );
  }
  let C;
  return (
    t[21] !== v || t[22] !== x || t[23] !== b
      ? ((C = v
          ? (0, Z.jsx)(ce.Item, {
              leftIcon: (0, Z.jsx)(xe, {}),
              disabled: x,
              onSelect: () => b(),
              children: (0, Z.jsx)(S, {
                id: `plugins.management.shareMenuItem`,
                defaultMessage: `Share`,
                description: `Open sharing permissions for a hosted plugin`,
              }),
            })
          : null),
        (t[21] = v),
        (t[22] = x),
        (t[23] = b),
        (t[24] = C))
      : (C = t[24]),
    C
  );
}
var X, Z;
function Q() {
  return (Q = e(() => {
    ((X = V()),
      ie(),
      z(),
      C(),
      w(),
      Me(),
      be(),
      we(),
      J(),
      v(),
      h(),
      xt(),
      (Z = L()));
  }))();
}
function Ct(e) {
  let t = (0, Tt.c)(49),
    {
      manageTo: n,
      menuVariant: r,
      hostId: i,
      isDisabledByAdmin: a,
      plugin: o,
      onManage: s,
    } = e,
    c = B(d),
    l = pe(),
    u = et(),
    { source: f, searchQueryNormalized: p } = We(),
    m;
  t[0] === i ? (m = t[1]) : ((m = { hostId: i }), (t[0] = i), (t[1] = m));
  let { pendingUninstallPluginId: h, uninstallPlugin: g } = Ue(m),
    _;
  t[2] === o.plugin
    ? (_ = t[3])
    : ((_ = tt(o.plugin)), (t[2] = o.plugin), (t[3] = _));
  let v = _,
    y;
  t[4] === o ? (y = t[5]) : ((y = ke(o)), (t[4] = o), (t[5] = y));
  let b = y,
    x = h === o.plugin.id,
    C = o.plugin.remotePluginId ?? o.plugin.shareContext?.remotePluginId,
    w;
  t[6] !== i || t[7] !== o.requiresLocalExecutor
    ? ((w = Ze(i, o.requiresLocalExecutor)),
      (t[6] = i),
      (t[7] = o.requiresLocalExecutor),
      (t[8] = w))
    : (w = t[8]);
  let T = w,
    E;
  t[9] !== T || t[10] !== C
    ? ((E = T && C != null ? Ge(C) : null),
      (t[9] = T),
      (t[10] = C),
      (t[11] = E))
    : (E = t[11]);
  let D = E,
    O = D ?? n,
    k;
  t[12] !== D || t[13] !== l || t[14] !== s
    ? ((k =
        D == null
          ? s
          : () => {
              l(D);
            }),
      (t[12] = D),
      (t[13] = l),
      (t[14] = s),
      (t[15] = k))
    : (k = t[15]);
  let A;
  t[16] !== a ||
  t[17] !== T ||
  t[18] !== o.plugin ||
  t[19] !== b ||
  t[20] !== c ||
  t[21] !== f ||
  t[22] !== u
    ? ((A =
        o.plugin.enabled && !a && !T
          ? () => {
              (ze(c, {
                plugin: o.plugin,
                source: f,
                surface: ye.CODEX_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY,
                target: ue.CODEX_PLUGIN_CLICK_TARGET_TRY_IN_TASK,
              }),
                u({
                  activeProject: Le(c.get(ae)),
                  prefillPrompt: Ke({
                    defaultPrompt: Ie(o.plugin.interface?.defaultPrompt),
                    pluginDisplayName: b,
                    pluginId: o.plugin.id,
                  }),
                  startInSidebar: !0,
                }));
            }
          : void 0),
      (t[16] = a),
      (t[17] = T),
      (t[18] = o.plugin),
      (t[19] = b),
      (t[20] = c),
      (t[21] = f),
      (t[22] = u),
      (t[23] = A))
    : (A = t[23]);
  let j;
  t[24] !== o ||
  t[25] !== b ||
  t[26] !== c ||
  t[27] !== p ||
  t[28] !== f ||
  t[29] !== g
    ? ((j = Qe(o.plugin.id)
        ? void 0
        : () => {
            g({
              marketplaceAnalytics: {
                chatgpt: st(
                  c,
                  p
                    ? Ne.CHATGPT_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY_SEARCH
                    : Ne.CHATGPT_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY,
                ),
                plugin: o.plugin,
                source: f,
                surface: ye.CODEX_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY,
              },
              marketplaceName: o.marketplaceName,
              pluginDisplayName: b,
              pluginId: o.plugin.id,
              pluginName: o.plugin.name,
              requestPluginId: de(o),
            }).catch(wt);
          }),
      (t[24] = o),
      (t[25] = b),
      (t[26] = c),
      (t[27] = p),
      (t[28] = f),
      (t[29] = g),
      (t[30] = j))
    : (j = t[30]);
  let M;
  t[31] === v
    ? (M = t[32])
    : ((M = v
        ? (0, $.jsx)(S, {
            id: `plugins.installedByDefault.actionLabel`,
            defaultMessage: `Installed by admin`,
            description: `Disabled action label shown for a plugin installed by an admin`,
          })
        : (0, $.jsx)(S, {
            id: `plugins.card.uninstallMenuItem`,
            defaultMessage: `Uninstall`,
            description: `Menu item label for uninstalling a plugin from a plugin card`,
          })),
      (t[31] = v),
      (t[32] = M));
  let N;
  t[33] !== o.plugin.shareContext ||
  t[34] !== o.plugin.source.type ||
  t[35] !== o.servicePlugin ||
  t[36] !== b ||
  t[37] !== C
    ? ((N =
        o.plugin.source.type === `remote` && C != null
          ? (0, $.jsx)(St, {
              pluginId: C,
              pluginDisplayName: b,
              isWorkspacePlugin:
                o.servicePlugin == null
                  ? o.plugin.shareContext != null
                  : o.servicePlugin.scope === `WORKSPACE`,
              shareUrl:
                o.servicePlugin?.share_url ??
                o.plugin.shareContext?.shareUrl ??
                null,
              sourceGizmoId:
                o.servicePlugin?.scope === `WORKSPACE`
                  ? (o.servicePlugin.source_gizmo_id ?? void 0)
                  : void 0,
            })
          : null),
      (t[33] = o.plugin.shareContext),
      (t[34] = o.plugin.source.type),
      (t[35] = o.servicePlugin),
      (t[36] = b),
      (t[37] = C),
      (t[38] = N))
    : (N = t[38]);
  let P;
  return (
    t[39] !== v ||
    t[40] !== x ||
    t[41] !== r ||
    t[42] !== M ||
    t[43] !== N ||
    t[44] !== O ||
    t[45] !== k ||
    t[46] !== A ||
    t[47] !== j
      ? ((P = (0, $.jsx)(ot, {
          menuVariant: r,
          isUninstallDisabled: v,
          isUninstalling: x,
          manageTo: O,
          onManage: k,
          onTryInChat: A,
          onUninstall: j,
          uninstallMenuLabel: M,
          children: N,
        })),
        (t[39] = v),
        (t[40] = x),
        (t[41] = r),
        (t[42] = M),
        (t[43] = N),
        (t[44] = O),
        (t[45] = k),
        (t[46] = A),
        (t[47] = j),
        (t[48] = P))
      : (P = t[48]),
    P
  );
}
function wt() {}
var Tt, $;
function Et() {
  return (Et = e(() => {
    ((Tt = V()),
      qe(),
      x(),
      z(),
      Xe(),
      C(),
      re(),
      Oe(),
      H(),
      He(),
      v(),
      M(),
      Q(),
      at(),
      Re(),
      Ae(),
      Ye(),
      Ve(),
      Fe(),
      je(),
      ($ = L()));
  }))();
}
export {
  gt as a,
  vt as c,
  J as d,
  lt as f,
  H as g,
  st as h,
  Q as i,
  ct as l,
  ut as m,
  Et as n,
  _t as o,
  pt as p,
  St as r,
  yt as s,
  Ct as t,
  ft as u,
};
//# sourceMappingURL=installed-plugin-actions-a51b8629fce9.js.map
