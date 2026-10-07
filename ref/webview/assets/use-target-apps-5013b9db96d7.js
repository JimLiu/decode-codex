import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  Ayt as n,
  D$ as r,
  Gjt as i,
  Oin as a,
  P$ as o,
  Rin as s,
  UPt as c,
  Uyt as l,
  Wjt as u,
  YPt as d,
  ZRt as f,
  cfn as p,
  dYt as m,
  eA as h,
  f7t as g,
  jJt as _,
  k$ as v,
  kqt as y,
  m7t as b,
  nzt as x,
  o4t as S,
  s4t as C,
  sfn as w,
  uYt as T,
  vYt as E,
} from "./app-shared-122c56612a72.js";
import {
  Bzt as D,
  DBt as O,
  EBt as k,
  OBt as A,
  zzt as j,
} from "./app-initial-69cd8dbddec5.js";
import { n as M, t as N } from "./codex-analytics-attribution-38415e08a301.js";
async function P({ params: e, queryClient: n, queryKey: r, signal: i }) {
  let a = t.openIn,
    o = await A(e, i);
  return i?.aborted
    ? o
    : (n.setQueryData(r, o),
      await Promise.all(
        o.targets.map(async (e) => {
          let t;
          try {
            t = (await _(a.detectTarget({ target: e.target }), i)).available;
          } catch {
            F(n, r, e.id, i, { available: !1, resolvedIcon: null });
            return;
          }
          if (
            (F(n, r, e.id, i, {
              available: t,
              ...(t ? {} : { resolvedIcon: null }),
            }),
            t && !i?.aborted)
          )
            try {
              let { icon: t } = await _(
                a.loadTargetIcon({ target: e.target }),
                i,
              );
              F(n, r, e.id, i, { resolvedIcon: t });
            } catch {
              F(n, r, e.id, i, { resolvedIcon: null });
            }
        }),
      ),
      n.getQueryData(r) ?? o);
}
function F(e, t, n, r, i) {
  r?.aborted ||
    e.setQueryData(t, (e) => {
      if (e == null) return e;
      let t = e.targets.map((e) => (e.id === n ? { ...e, ...i } : e));
      return {
        ...e,
        availableTargets: t.flatMap((e) => (e.available ? [e.target] : [])),
        targets: t,
      };
    });
}
function I() {
  return (I = e(() => {
    (k(), h());
  }))();
}
function L(e) {
  let t = (0, G.c)(30),
    {
      turnId: n,
      cwd: r,
      deferEnrichment: i,
      getOpenPath: a,
      hostId: o,
      openPath: s,
    } = e,
    c = i !== void 0 && i,
    l;
  t[0] !== r || t[1] !== c || t[2] !== a || t[3] !== o || t[4] !== s
    ? ((l = {
        cwd: r,
        hostId: o,
        isQueryEnabled: c,
        getOpenPath: a,
        openPath: s,
        deferEnrichment: c,
      }),
      (t[0] = r),
      (t[1] = c),
      (t[2] = a),
      (t[3] = o),
      (t[4] = s),
      (t[5] = l))
    : (l = t[5]);
  let { data: u, isFetching: d } = V(l),
    f = u?.targets,
    p;
  t[6] !== r ||
  t[7] !== c ||
  t[8] !== o ||
  t[9] !== s ||
  t[10] !== f ||
  t[11] !== n
    ? ((p = {
        turnId: n,
        cwd: r,
        deferEnrichment: c,
        hostId: o,
        openPath: s,
        targets: f,
      }),
      (t[6] = r),
      (t[7] = c),
      (t[8] = o),
      (t[9] = s),
      (t[10] = f),
      (t[11] = n),
      (t[12] = p))
    : (p = t[12]);
  let m = B(p),
    h;
  t[13] !== r || t[14] !== o || t[15] !== s
    ? ((h = z({ cwd: r, hostId: o, openPath: s })),
      (t[13] = r),
      (t[14] = o),
      (t[15] = s),
      (t[16] = h))
    : (h = t[16]);
  let g = h,
    _ = u?.preferredTarget ?? null,
    v;
  t[17] === u?.targets
    ? (v = t[18])
    : ((v = u?.targets ?? []), (t[17] = u?.targets), (t[18] = v));
  let y;
  t[19] === u?.availableTargets
    ? (y = t[20])
    : ((y = u?.availableTargets ?? []),
      (t[19] = u?.availableTargets),
      (t[20] = y));
  let b = u?.mode,
    x = u != null,
    S;
  return (
    t[21] !== g ||
    t[22] !== d ||
    t[23] !== m ||
    t[24] !== x ||
    t[25] !== _ ||
    t[26] !== v ||
    t[27] !== y ||
    t[28] !== b
      ? ((S = {
          canLoadTargets: g,
          preferredTarget: _,
          targets: v,
          availableTargets: y,
          mode: b,
          hasLoadedTargets: x,
          isLoadingTargets: d,
          open: m,
        }),
        (t[21] = g),
        (t[22] = d),
        (t[23] = m),
        (t[24] = x),
        (t[25] = _),
        (t[26] = v),
        (t[27] = y),
        (t[28] = b),
        (t[29] = S))
      : (S = t[29]),
    S
  );
}
function R(e) {
  let t = (0, G.c)(26),
    { cwd: n, delayMs: r, getOpenPath: i, hostId: a, openPath: o } = e,
    s = r === void 0 ? 0 : r,
    c;
  t[0] !== n || t[1] !== a || t[2] !== o
    ? ((c = z({ cwd: n, hostId: a, openPath: o })),
      (t[0] = n),
      (t[1] = a),
      (t[2] = o),
      (t[3] = c))
    : (c = t[3]);
  let l = c,
    u = s <= 0,
    d;
  t[4] !== n || t[5] !== i || t[6] !== a || t[7] !== o || t[8] !== u
    ? ((d = {
        cwd: n,
        hostId: a,
        isQueryEnabled: u,
        getOpenPath: i,
        openPath: o,
      }),
      (t[4] = n),
      (t[5] = i),
      (t[6] = a),
      (t[7] = o),
      (t[8] = u),
      (t[9] = d))
    : (d = t[9]);
  let { data: f, refetch: p } = V(d),
    m;
  t[10] === p
    ? (m = t[11])
    : ((m = () => {
        p();
      }),
      (t[10] = p),
      (t[11] = m));
  let h = (0, K.useEffectEvent)(m),
    g;
  t[12] !== l || t[13] !== f || t[14] !== s || t[15] !== h || t[16] !== u
    ? ((g = () => {
        if (u || !l || f != null) return;
        let e = window.setTimeout(h, s);
        return () => {
          window.clearTimeout(e);
        };
      }),
      (t[12] = l),
      (t[13] = f),
      (t[14] = s),
      (t[15] = h),
      (t[16] = u),
      (t[17] = g))
    : (g = t[17]);
  let _;
  return (
    t[18] !== l ||
    t[19] !== n ||
    t[20] !== f ||
    t[21] !== s ||
    t[22] !== a ||
    t[23] !== o ||
    t[24] !== u
      ? ((_ = [l, n, f, s, a, o, u]),
        (t[18] = l),
        (t[19] = n),
        (t[20] = f),
        (t[21] = s),
        (t[22] = a),
        (t[23] = o),
        (t[24] = u),
        (t[25] = _))
      : (_ = t[25]),
    (0, K.useEffect)(g, _),
    null
  );
}
function z({ cwd: e, hostId: t, openPath: n }) {
  return !!(e ?? n);
}
function B(e) {
  let t = (0, G.c)(12),
    {
      turnId: i,
      cwd: a,
      deferEnrichment: o,
      hostId: c,
      openPath: l,
      targets: u,
    } = e,
    f = b(r),
    p = s(),
    m;
  t[0] !== p || t[1] !== f
    ? ((m = () => {
        f.get(d).danger(
          p.formatMessage({
            id: `localConversation.openTarget.error`,
            defaultMessage: `Unable to open item`,
            description: `Toast shown when opening a file or website externally fails`,
          }),
          { errorAnalytics: { toastId: `localConversation.openTarget.error` } },
        );
      }),
      (t[0] = p),
      (t[1] = f),
      (t[2] = m))
    : (m = t[2]);
  let h = m,
    g;
  return (
    t[3] !== a ||
    t[4] !== o ||
    t[5] !== c ||
    t[6] !== l ||
    t[7] !== f ||
    t[8] !== h ||
    t[9] !== u ||
    t[10] !== i
      ? ((g = (e, t) => {
          let {
              appPath: r,
              environmentId: s,
              openMode: d,
              persistPreferred: p,
              line: m,
              column: g,
              path: _,
            } = t,
            y = _ ?? l ?? a;
          if (y) {
            if (
              u?.find(
                (t) => t.target === e && (t.appPath ?? null) === (r ?? null),
              )?.kind === `editor` &&
              i != null
            ) {
              let t = f.get(M);
              t != null &&
                f.get(x).submitCodexAnalyticsEvent?.({
                  action: `open_in_ide`,
                  eventKind: `action`,
                  metadata: { target: e },
                  threadId: t.threadId,
                  turnId: i,
                });
            }
            (p &&
              a &&
              f.query.setData(
                O,
                {
                  cwd: a,
                  hostId: c,
                  path: l,
                  ...(o ? { deferEnrichment: !0 } : {}),
                },
                (t) =>
                  t && {
                    ...t,
                    preferredTarget: e,
                    targets: t.targets.map((t) => ({
                      ...t,
                      default: t.target === e || void 0,
                    })),
                  },
              ),
              f.get(D).mutate(
                {
                  recentFilesThreadId: f.getOwnValue(n).clientThreadId,
                  path: y,
                  conversationId: v(f.value) ?? void 0,
                  environmentId: s,
                  cwd: a ?? null,
                  target: e,
                  appPath: r,
                  line: m,
                  column: g,
                  openMode: d,
                  ...(p && a ? { persistPreferredTargetPath: a } : {}),
                  hostId: c,
                },
                {
                  onSuccess: (e) => {
                    e.success || h();
                  },
                  onError: h,
                },
              ));
          }
        }),
        (t[3] = a),
        (t[4] = o),
        (t[5] = c),
        (t[6] = l),
        (t[7] = f),
        (t[8] = h),
        (t[9] = u),
        (t[10] = i),
        (t[11] = g))
      : (g = t[11]),
    g
  );
}
function V(e) {
  let t = (0, G.c)(21),
    {
      cwd: n,
      deferEnrichment: i,
      getOpenPath: a,
      hostId: o,
      isQueryEnabled: s,
      openPath: c,
    } = e,
    l = i !== void 0 && i,
    d = b(r),
    f,
    p;
  t[0] !== n || t[1] !== l || t[2] !== o || t[3] !== c || t[4] !== d.query
    ? ((f = {
        cwd: n,
        hostId: o,
        path: c,
        ...(l ? { deferEnrichment: !0 } : {}),
      }),
      (p = d.query.getOptions(O, f)),
      (t[0] = n),
      (t[1] = l),
      (t[2] = o),
      (t[3] = c),
      (t[4] = d.query),
      (t[5] = f),
      (t[6] = p))
    : ((f = t[5]), (p = t[6]));
  let h = p,
    g;
  t[7] !== a || t[8] !== f || t[9] !== h || t[10] !== d.queryClient
    ? ((g = async (e) => {
        let { signal: t } = e;
        return H({
          params: a == null ? f : { ...f, path: await a() },
          queryClient: d.queryClient,
          queryKey: h.queryKey,
          signal: t,
        });
      }),
      (t[7] = a),
      (t[8] = f),
      (t[9] = h),
      (t[10] = d.queryClient),
      (t[11] = g))
    : (g = t[11]);
  let _;
  t[12] !== n || t[13] !== o || t[14] !== s || t[15] !== c
    ? ((_ = z({ cwd: n, hostId: o, openPath: c }) && s),
      (t[12] = n),
      (t[13] = o),
      (t[14] = s),
      (t[15] = c),
      (t[16] = _))
    : (_ = t[16]);
  let v;
  return (
    t[17] !== h || t[18] !== g || t[19] !== _
      ? ((v = { ...h, queryFn: g, enabled: _, staleTime: u.ONE_MINUTE }),
        (t[17] = h),
        (t[18] = g),
        (t[19] = _),
        (t[20] = v))
      : (v = t[20]),
    m(v)
  );
}
async function H({ params: e, queryClient: t, queryKey: n, signal: r }) {
  if (e.deferEnrichment)
    return P({ params: e, queryClient: t, queryKey: n, signal: r });
  if (W(e.hostId) && U(e.path)) {
    let i = await A({ ...e, nativeBrowserDiscovery: `known` }, r);
    i.targets.some((e) => e.kind === `native` && e.appPath != null) &&
      t.setQueryData(n, i);
  }
  return A(e, r);
}
function U(e) {
  if (e == null) return !1;
  if (S(e) || C(e)) return !0;
  try {
    let t = new URL(e);
    return t.protocol === `http:` || t.protocol === `https:`;
  } catch {
    return !1;
  }
}
function W(e) {
  return e == null || e === `local`;
}
var G, K;
function q() {
  return (q = e(() => {
    ((G = w()),
      T(),
      g(),
      E(),
      (K = p()),
      a(),
      c(),
      k(),
      j(),
      N(),
      f(),
      o(),
      l(),
      y(),
      i(),
      I());
  }))();
}
export { q as n, L as r, R as t };
//# sourceMappingURL=use-target-apps-5013b9db96d7.js.map
