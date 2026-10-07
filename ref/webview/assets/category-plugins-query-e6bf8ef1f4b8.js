import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as n,
  D7t as r,
  EU as i,
  GJt as a,
  Gjt as o,
  KJt as s,
  KNt as c,
  KTt as l,
  UTt as u,
  Wjt as d,
  XH as f,
  YH as p,
  aU as m,
  ajt as h,
  cjt as g,
  f7t as _,
  iU as v,
  k7t as y,
  kAt as b,
  o9t as x,
  pU as S,
  u9t as C,
  vW as w,
  yW as T,
} from "./app-shared-122c56612a72.js";
import {
  cZ as E,
  dZ as D,
  ght as O,
  hht as k,
  iZ as A,
  nZ as j,
  pZ as M,
  tZ as N,
  uZ as P,
  vZ as F,
  xZ as I,
} from "./app-initial-69cd8dbddec5.js";
var L, R, z, B, V;
function H() {
  return (H = e(() => {
    (x(),
      (L = t(b(), 1)),
      _(),
      n(),
      k(),
      T(),
      M(),
      i(),
      s(),
      u(),
      c(),
      o(),
      g(),
      P(),
      m(),
      p(),
      N(),
      (R = 50),
      (z = 14),
      (B = y(a, ({ accountId: e, categorySlug: t, hostId: n }) => ({
        queryKey: [...S, `category-metadata`, n, t, n === `local` ? e : null],
        queryFn: C,
        gcTime: 1 / 0,
        staleTime: d.ONE_MINUTE,
      }))),
      (V = r(
        a,
        (
          { categorySlug: e, hostId: t, searchQuery: n = ``, visibility: r },
          { get: i, scope: a },
        ) => {
          let o = n.trim(),
            s = i(l, { hostId: t }).data?.roots,
            c = i(j, t).data,
            u =
              s == null
                ? void 0
                : i(f, { accountId: null, hostId: t, roots: s }).data,
            p = c == null ? void 0 : D(c.plugins, r),
            m =
              c == null || p == null
                ? void 0
                : I({
                    connectedPlugins: [],
                    featuredPluginIds: c.featuredPluginIds,
                    plugins: p,
                  }).find(({ section: t }) => t.id === `plugins-${e}`)?.plugins,
            g = new Map();
          for (let e of [...(u ?? []), ...(p ?? [])])
            for (let t of [
              e.plugin.id,
              e.plugin.remotePluginId,
              e.plugin.shareContext?.remotePluginId,
            ])
              t != null && g.set(t, e);
          let _ = new Set(r.hiddenPluginIds);
          return {
            enabled: !0,
            getNextPageParam: (e) => e.pagination.next_page_token ?? void 0,
            initialPageParam: null,
            queryFn: async ({ pageParam: n, signal: r }) => {
              if ((await O(a, t)) !== `chatgpt`)
                return {
                  plugins: [],
                  pagination: { limit: R, next_page_token: null },
                };
              let i = await h.safeGet(
                `/ps/plugin-categories/{category_slug}/plugins`,
                {
                  surface: `plugin_directory`,
                  parameters: {
                    path: { category_slug: e },
                    query: {
                      scope: `GLOBAL`,
                      q: o || void 0,
                      limit: R,
                      pageToken: n ?? void 0,
                    },
                  },
                  additionalHeaders: w(),
                  signal: v(r),
                },
              );
              return (
                i.category !== void 0 &&
                  a.query.setData(
                    B,
                    { accountId: null, categorySlug: e, hostId: t },
                    i.category,
                  ),
                i
              );
            },
            queryKey: [
              ...S,
              `category`,
              t,
              e,
              ...(o.length === 0 ? [] : [`search`, o]),
            ],
            retry: !1,
            select: (e) => {
              if (u == null || c == null) return;
              let t = e.pages.flatMap((e) =>
                e.plugins.flatMap((e) => {
                  let t = g.get(e.id) ?? null;
                  return _.has(e.id) || (t != null && _.has(t.plugin.id))
                    ? []
                    : [E(e, t)];
                }),
              );
              return (0, L.default)(
                [
                  ...t.slice(0, z),
                  ...(m == null
                    ? []
                    : (o.length === 0 ? m : F({ plugins: m, query: o })).map(
                        A,
                      )),
                  ...t.slice(z),
                ],
                ({ id: e, remotePluginId: t }) => t ?? e,
              );
            },
            staleTime: d.ONE_MINUTE,
          };
        },
      )));
  }))();
}
export { H as n, B as r, V as t };
//# sourceMappingURL=category-plugins-query-e6bf8ef1f4b8.js.map
