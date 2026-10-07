import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as n,
  $ft as r,
  ADt as i,
  BH as a,
  BTt as o,
  Dqt as s,
  EU as c,
  GJt as l,
  Gjt as u,
  HH as d,
  IH as f,
  KJt as p,
  KNt as m,
  KTt as h,
  OU as g,
  P7t as _,
  QMt as v,
  Rk as ee,
  SDt as y,
  TU as b,
  UTt as x,
  Wjt as S,
  XH as C,
  YH as w,
  ZG as T,
  ZH as E,
  ept as D,
  f7t as O,
  k7t as k,
  kAt as te,
  mU as ne,
  nU as re,
  qG as A,
  tU as ie,
  zk as ae,
} from "./app-shared-122c56612a72.js";
import {
  Gjn as oe,
  J6 as se,
  Jpt as j,
  Kjn as M,
  X3 as N,
  Ypt as P,
  Z3 as F,
  eMn as I,
  jmt as L,
  nZ as R,
  q6 as z,
  qpt as B,
  tZ as V,
  ymt as H,
} from "./app-initial-69cd8dbddec5.js";
function U({
  candidates: e,
  directoryApps: t,
  plugins: n,
  runtimeApps: r,
  useCanonicalAppIds: i = !1,
}) {
  let a = [],
    o = [],
    s = new Map(r.map((e) => [e.id, e])),
    c = new Set();
  for (let r of P({ apps: t, candidates: e })) {
    let e = n.filter((e) =>
      i ? W(r, e) : g(e.marketplaceName) && F(r, e.plugin),
    );
    if (e.length === 0) {
      s.get(r.id)?.isAccessible || a.push(r);
      continue;
    }
    if (e.some((e) => e.plugin.installed)) {
      s.get(r.id)?.isAccessible || a.push(r);
      continue;
    }
    let t = e[0];
    t != null &&
      !c.has(t.plugin.id) &&
      (c.add(t.plugin.id), o.push({ app: r, plugin: t }));
  }
  return { appsRequiringConnection: a, importedPlugins: o };
}
function W(e, t) {
  return (
    g(t.marketplaceName) &&
    (t.canonicalAppId == null
      ? F(e, t.plugin)
      : A(t.canonicalAppId) === A(e.id))
  );
}
function G() {
  return (G = e(() => {
    (N(), c(), j());
  }))();
}
var K, q, J, Y;
function X() {
  return (X = e(() => {
    ((K = t(T(), 1)),
      (q = t(te(), 1)),
      O(),
      r(),
      i(),
      se(),
      a(),
      w(),
      V(),
      ie(),
      c(),
      p(),
      x(),
      m(),
      u(),
      G(),
      (J = _(l, ({ hostId: e, apps: t }, { get: n }) => {
        let r = E(e),
          i = n(D),
          a = r ? !0 : n(re, e);
        if (
          a == null ||
          (r && i == null) ||
          (!r && e === `local` && n(y).authLoading)
        )
          return { status: `loading`, data: void 0 };
        let s = r ? null : n(h, { hostId: e }),
          c = r ? null : n(o, { hostId: e });
        if (s?.error != null || c?.error != null)
          return {
            status: `error`,
            data: void 0,
            retry: () => {
              (s?.refetch(), c?.refetch());
            },
          };
        if (!r && (s?.data == null || c?.data == null))
          return { status: `loading`, data: void 0 };
        let l = r
            ? void 0
            : b({
                hostId: e,
                workspaceRoots: s?.data?.roots,
                codexHome: c?.data?.codexHome,
              }),
          u = n(C, { accountId: r ? i : null, hostId: e, roots: l }),
          d = r ? null : n(R, e),
          f = [s, c, u, d];
        if (f.some((e) => e?.error != null))
          return {
            status: `error`,
            data: void 0,
            retry: () => {
              for (let e of f) e?.refetch();
            },
          };
        if (f.some((e) => e != null && e.data == null))
          return { status: `loading`, data: void 0 };
        let p = (0, q.default)(
            [...(u.data ?? []), ...(d?.data?.plugins ?? [])],
            ({ plugin: e }) => e.id,
          ),
          m = t.filter((e) => !p.some((t) => W(e, t))),
          g =
            a && i != null && m.length > 0
              ? n(Y, { hostId: e, appIds: m.map((e) => A(e.id)), roots: l })
              : null;
        if (g?.error != null)
          return {
            status: `error`,
            data: void 0,
            retry: () => {
              g.refetch();
            },
          };
        if (g != null && g.data == null)
          return { status: `loading`, data: void 0 };
        let _ = new Map(p.map((e) => [e.plugin.id, e]));
        for (let e of g?.data ?? []) {
          let t = _.get(e.plugin.id);
          _.set(
            e.plugin.id,
            t?.plugin.installed
              ? {
                  ...e,
                  plugin: {
                    ...e.plugin,
                    installed: !0,
                    installedAt: t.plugin.installedAt,
                    enabled: t.plugin.enabled,
                    installPolicy: t.plugin.installPolicy,
                    installPolicySource: t.plugin.installPolicySource,
                    localVersion: t.plugin.localVersion,
                    remotePluginId:
                      e.plugin.remotePluginId ?? t.plugin.remotePluginId,
                  },
                }
              : e,
          );
        }
        return {
          status: `ready`,
          data: {
            plugins: Array.from(_.values()),
            isFetching: f.some((e) => e?.isFetching) || g?.isFetching === !0,
          },
        };
      })),
      (Y = k(l, ({ hostId: e, appIds: t, roots: n }, { get: r, scope: i }) => {
        let a = r(D);
        return {
          queryKey: [`plugins`, `imported-details`, e, a, t, n],
          queryFn: async ({ signal: r }) => {
            let o = [];
            for (let s of (0, K.default)(t, 4)) {
              r.throwIfAborted();
              let t = await Promise.all(
                s.map(async (t) => {
                  let { plugin_id: o } = await i.queryClient.fetchQuery(
                    z(t, a),
                  );
                  if (o == null) return null;
                  r.throwIfAborted();
                  let s = await i.queryClient.fetchQuery({
                    ...i.query.getOptions(
                      d,
                      f({
                        hostId: e,
                        pluginId: o,
                        remotePluginId: o,
                        roots: n,
                      }),
                    ),
                    retry: !1,
                  });
                  return { ...ne(s), canonicalAppId: t };
                }),
              );
              o.push(...t.filter((e) => e != null));
            }
            return (r.throwIfAborted(), o);
          },
          retry: !1,
          staleTime: S.ONE_MINUTE,
        };
      })));
  }))();
}
function ce({ inputsResult: e, pluginDirectory: t }) {
  return e.status === `ready`
    ? e.data.kind === `plugin-directory`
      ? t.errorMessage == null
        ? t.isLoading
          ? { data: void 0, status: `loading` }
          : {
              data: U({
                candidates: e.data.candidates,
                directoryApps: e.data.directoryApps,
                plugins: t.plugins,
                runtimeApps: e.data.runtimeApps,
              }),
              status: `ready`,
            }
        : {
            data: void 0,
            status: `error`,
            retry: () => {
              t.refetch();
            },
          }
      : { data: e.data.setup, status: `ready` }
    : e;
}
var Z, Q;
function $() {
  return ($ = e(() => {
    (O(),
      I(),
      r(),
      w(),
      ae(),
      p(),
      m(),
      v(),
      L(),
      j(),
      X(),
      G(),
      (Z = k(l, (e, { get: t, scope: n }) => M(n, e, void 0))),
      (Q = _(l, (e, { get: t }) => {
        let r = e === s,
          i = r ? t(B, e) : null,
          a = t(H, e),
          o = r ? i?.data?.connectors : [],
          c = a.data;
        if (c == null || (o == null && (i?.error != null || c.length === 0)))
          return i?.error != null || a.error != null
            ? {
                data: void 0,
                status: `error`,
                retry: () => {
                  (i?.refetch(), a.refetch());
                },
              }
            : { data: void 0, status: `loading` };
        let l = [...(o ?? []), ...c];
        if (l.length === 0)
          return {
            data: {
              kind: `complete`,
              setup: { appsRequiringConnection: [], importedPlugins: [] },
            },
            status: `ready`,
          };
        let u = t(ee, e),
          d = u.data;
        if (d == null)
          return u.error == null
            ? { data: void 0, status: `loading` }
            : {
                data: void 0,
                status: `error`,
                retry: () => {
                  u.refetch();
                },
              };
        if (!d.some((e) => e.name === `apps` && e.enabled))
          return {
            data: {
              kind: `complete`,
              setup: { appsRequiringConnection: [], importedPlugins: [] },
            },
            status: `ready`,
          };
        let f = t(Z, e),
          p = f.data;
        if (p == null)
          return f.error == null
            ? { data: void 0, status: `loading` }
            : {
                data: void 0,
                status: `error`,
                retry: () => {
                  f.refetch();
                },
              };
        let m = P({ apps: p, candidates: l });
        if (m.length === 0)
          return {
            data: {
              kind: `complete`,
              setup: { appsRequiringConnection: [], importedPlugins: [] },
            },
            status: `ready`,
          };
        let h = t(oe, e),
          g = h.data;
        if (g == null)
          return h.error == null
            ? { data: void 0, status: `loading` }
            : {
                data: void 0,
                status: `error`,
                retry: () => {
                  h.refetch();
                },
              };
        if (d.find((e) => e.name === `plugins`)?.enabled === !1) {
          let e = new Map(g.map((e) => [e.id, e]));
          return {
            data: {
              kind: `complete`,
              setup: {
                appsRequiringConnection: m.filter(
                  (t) => !e.get(t.id)?.isAccessible,
                ),
                importedPlugins: [],
              },
            },
            status: `ready`,
          };
        }
        if (t(n, `3350594702`) && (e === `local` || E(e))) {
          let n = t(J, { hostId: e, apps: m });
          return n.status === `ready`
            ? {
                status: `ready`,
                data: {
                  kind: `targeted-plugins`,
                  ...n.data,
                  setup: U({
                    candidates: l,
                    directoryApps: p,
                    plugins: n.data.plugins,
                    runtimeApps: g,
                    useCanonicalAppIds: !0,
                  }),
                },
              }
            : n;
        }
        return {
          data: {
            candidates: l,
            directoryApps: p,
            kind: `plugin-directory`,
            runtimeApps: g,
          },
          status: `ready`,
        };
      })));
  }))();
}
export { W as a, G as i, Q as n, $ as r, ce as t };
//# sourceMappingURL=setup-d2300c7946ee.js.map
