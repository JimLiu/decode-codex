import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as n,
  DU as r,
  Dqt as i,
  EU as a,
  GJt as o,
  Gjt as s,
  HMt as c,
  HNt as l,
  IG as u,
  JJt as d,
  KJt as f,
  KNt as ee,
  KTt as te,
  LU as ne,
  PG as p,
  RU as m,
  UJt as h,
  UMt as re,
  UTt as ie,
  WJt as g,
  Wjt as _,
  Xft as ae,
  YH as v,
  ZA as y,
  _7t as b,
  _Yt as oe,
  aU as x,
  ajt as S,
  cW as C,
  cjt as w,
  eU as se,
  f3t as ce,
  f7t as le,
  gYt as T,
  iU as E,
  iYt as D,
  kAt as O,
  m7t as ue,
  nK as de,
  o9t as k,
  pU as A,
  qH as j,
  qJt as M,
  rU as N,
  s9t as P,
  sW as F,
  sfn as I,
  tK as L,
  vU as R,
  vW as z,
  vYt as B,
  y7t as fe,
  yW as V,
  zU as pe,
} from "./app-shared-122c56612a72.js";
import {
  CZ as me,
  DZ as H,
  OZ as he,
  a2t as U,
  iZ as ge,
  lZ as _e,
  nZ as ve,
  o2t as ye,
  pZ as W,
  tZ as G,
  uZ as K,
  vZ as be,
} from "./app-initial-69cd8dbddec5.js";
function xe(e) {
  let t = (0, we.c)(28),
    { directoryTab: n, hostId: r, limit: a, searchTerm: s } = e,
    c = r === void 0 ? i : r,
    f = a === void 0 ? Ee : a,
    ee = ue(o),
    p;
  t[0] === s ? (p = t[1]) : ((p = s.trim()), (t[0] = s), (t[1] = p));
  let m = p,
    h = ye(m, De),
    ie = oe(),
    g = u(c);
  fe(ae);
  let _ = b(l, c),
    v =
      (pe(g?.authMethod ?? null) || g?.authMethod === `apikey`) &&
      _ != null &&
      (_ === `0.0.0` || ce(_, Oe) >= 0),
    y = !v,
    x = y && m.length > 0,
    S;
  t[2] === x ? (S = t[3]) : ((S = { enabled: x }), (t[2] = x), (t[3] = S));
  let { data: C, error: w, isLoading: le } = b(ve, c, S),
    T;
  t[4] === c ? (T = t[5]) : ((T = { hostId: c }), (t[4] = c), (t[5] = T));
  let E;
  t[6] === !0 ? (E = t[7]) : ((E = { enabled: !0 }), (t[6] = !0), (t[7] = E));
  let { data: D, error: O, isLoading: k } = b(te, T, E),
    A = D?.roots,
    j;
  t[8] !== c || t[9] !== A
    ? ((j = { hostId: c, roots: A }), (t[8] = c), (t[9] = A), (t[10] = j))
    : (j = t[10]);
  let { data: M, error: N, isLoading: P } = se(j),
    I = de(),
    { value: L } = re(`1349514884`),
    { hiddenPluginIds: R } = he(L),
    z = m !== h,
    B = v && m.length > 0 && !z,
    {
      data: V,
      error: H,
      fetchNextPage: U,
      hasNextPage: W,
      isFetchNextPageError: G,
      isFetchingNextPage: K,
      isLoading: xe,
    } = d(
      Ae({
        appScope: ee,
        accountId: null,
        enabled: B,
        hostId: c,
        hostedBrowserPlugins: !1,
        limit: f,
        queryClient: ie,
        roots: D?.roots,
        scope: n == null ? void 0 : ke[n],
        searchTerm: h,
      }),
    ),
    q = O ?? N ?? (y ? w : H),
    J =
      m.length > 0 && ((y && le) || k || P || (v && ((z && V == null) || xe))),
    Y;
  t[11] !== U || t[12] !== W || t[13] !== B
    ? ((Y = async () => {
        B && W && (await U());
      }),
      (t[11] = U),
      (t[12] = W),
      (t[13] = B),
      (t[14] = Y))
    : (Y = t[14]);
  let X = Y;
  if (m.length === 0 || J || M == null || (B && V == null && H == null)) {
    let e;
    return (
      t[15] !== q || t[16] !== X || t[17] !== G || t[18] !== K || t[19] !== J
        ? ((e = {
            data: void 0,
            error: q,
            fetchNextPage: X,
            hasNextPage: !1,
            isFetchNextPageError: G,
            isFetchingNextPage: K,
            isLoading: J,
          }),
          (t[15] = q),
          (t[16] = X),
          (t[17] = G),
          (t[18] = K),
          (t[19] = J),
          (t[20] = e))
        : (e = t[20]),
      e
    );
  }
  let je = new Map();
  for (let e of M ?? []) je.set(F(e.plugin), e);
  let Me = y
      ? be({
          plugins: (0, Te.default)([...(M ?? []), ...(C?.plugins ?? [])], Ce),
          query: m,
        })
      : (V ?? []).map(Se),
    Ne = new Map();
  for (let { plugin: e, pluginServicePlugin: t } of y ? [] : (V ?? []))
    t != null && Ne.set(F(e.plugin), t);
  let Z = me(Me, R, I).map((e) => {
      let t = F(e.plugin),
        n = je.get(t) ?? null,
        r = Ne.get(t),
        i = ne(
          e.plugin.remotePluginId ??
            e.plugin.shareContext?.remotePluginId ??
            e.plugin.id,
        ),
        [a, o] = [e.logoPath, e.logoDarkPath].map((e) => (e === i ? null : e));
      return {
        ...(r == null ? ge(e) : _e(r, n)),
        enabled: n?.plugin.enabled ?? e.plugin.enabled,
        installed: n?.plugin.installed ?? e.plugin.installed,
        ...(n == null ? {} : { installedPlugin: n }),
        logoDarkPath: o ?? n?.logoDarkPath ?? e.logoDarkPath,
        logoPath: a ?? n?.logoPath ?? e.logoPath,
      };
    }),
    Q = B && W,
    $;
  return (
    t[21] !== Z ||
    t[22] !== q ||
    t[23] !== X ||
    t[24] !== G ||
    t[25] !== K ||
    t[26] !== Q
      ? (($ = {
          data: Z,
          error: q,
          fetchNextPage: X,
          hasNextPage: Q,
          isFetchNextPageError: G,
          isFetchingNextPage: K,
          isLoading: !1,
        }),
        (t[21] = Z),
        (t[22] = q),
        (t[23] = X),
        (t[24] = G),
        (t[25] = K),
        (t[26] = Q),
        (t[27] = $))
      : ($ = t[27]),
    $
  );
}
function Se(e) {
  let { plugin: t } = e;
  return t;
}
function Ce(e) {
  let { plugin: t } = e;
  return F(t);
}
var we, Te, Ee, De, Oe, ke, q, Ae;
function J() {
  return (J = e(() => {
    ((we = I()),
      k(),
      M(),
      T(),
      (Te = t(O(), 1)),
      le(),
      B(),
      C(),
      g(),
      y(),
      n(),
      p(),
      L(),
      m(),
      H(),
      V(),
      W(),
      a(),
      f(),
      ie(),
      ee(),
      c(),
      s(),
      w(),
      U(),
      K(),
      x(),
      v(),
      G(),
      (Ee = 50),
      (De = 200),
      (Oe = `0.147.0-alpha.6`),
      (ke = { openai: `global`, workspace: `workspace`, personal: `personal` }),
      (q = { global: `GLOBAL`, workspace: `WORKSPACE`, personal: `USER` }),
      (Ae = ({
        appScope: e,
        accountId: t,
        enabled: n,
        hostId: i,
        hostedBrowserPlugins: a,
        limit: o,
        queryClient: s,
        roots: c,
        scope: l,
        searchTerm: u,
      }) =>
        D({
          enabled: n,
          getNextPageParam: (e) => e.nextCursor ?? void 0,
          initialPageParam: null,
          placeholderData: a
            ? (e, n) => (t != null && n?.queryKey.at(-1) === t ? e : void 0)
            : P,
          queryFn: async ({ pageParam: t, signal: n }) => {
            if (a) {
              let e = await S.safeGet(`/ps/plugins/search`, {
                surface: `plugin_directory`,
                parameters: {
                  query: {
                    q: u,
                    scope: l == null ? void 0 : q[l],
                    limit: o,
                    pageToken: t ?? void 0,
                  },
                },
                additionalHeaders: z(),
                signal: E(n),
              });
              return {
                nextCursor: e.pagination.next_page_token,
                plugins: e.plugins.map((e) => ({
                  plugin: j(e),
                  pluginServicePlugin: e,
                })),
              };
            }
            let d = await h(e, i).sendRequest(
                `plugin/search`,
                {
                  searchTerm: u,
                  scope: l,
                  ...(c == null || c.length === 0 ? {} : { cwds: c }),
                  cursor: t,
                  limit: o,
                },
                { timeoutMs: N },
              ),
              f = await r({
                hostId: i,
                plugins: R(
                  d.data.map(
                    ({
                      marketplaceName: e,
                      marketplacePath: t,
                      plugin: n,
                    }) => ({ interface: null, name: e, path: t, plugins: [n] }),
                  ),
                ),
                queryClient: s,
                signal: E(n),
              });
            return {
              nextCursor: d.nextCursor,
              plugins: f.map((e) => ({ plugin: e, pluginServicePlugin: null })),
            };
          },
          queryKey: [
            ...A,
            `search`,
            i,
            l,
            u,
            o,
            ...(c ?? []),
            ...(t == null ? [] : [t]),
          ],
          retry: !1,
          select: (e) => e.pages.flatMap((e) => e.plugins),
          staleTime: _.ONE_MINUTE,
        })));
  }))();
}
export { xe as n, J as t };
//# sourceMappingURL=use-search-plugins-5341585c6bb2.js.map
