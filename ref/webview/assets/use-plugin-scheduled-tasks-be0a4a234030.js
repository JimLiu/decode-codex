import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $G as t,
  $k as n,
  Ckt as r,
  Dqt as i,
  EU as a,
  GJt as o,
  Gjt as s,
  HE as c,
  HMt as l,
  KJt as u,
  KNt as d,
  QG as f,
  SG as p,
  TU as m,
  UTt as h,
  VE as g,
  WMt as _,
  Wjt as v,
  _7t as y,
  eA as b,
  f7t as x,
  k7t as S,
  qTt as C,
  sfn as w,
  xG as T,
  xU as E,
  y7t as D,
  yU as O,
} from "./app-shared-122c56612a72.js";
import { djn as k, fjn as A } from "./app-initial-69cd8dbddec5.js";
function j({
  buildFlavor: e,
  codexHome: t,
  isOpenAICuratedRemoteMarketplaceEnabled: n,
  workspaceRoots: r,
}) {
  return {
    buildFlavor: e,
    cwds: m({ codexHome: t, hostId: i, workspaceRoots: r }),
    hiddenMarketplaceNames: O({ isOpenAICuratedRemoteMarketplaceEnabled: n }),
    marketplaceKinds: E({
      additionalMarketplaceKinds: [],
      includeRemoteCatalog: !0,
      includeVerticalCatalog: !n,
    }),
  };
}
var M;
function N() {
  return (N = e(() => {
    (x(),
      a(),
      b(),
      u(),
      d(),
      s(),
      A(),
      (M = S(o, (e) => ({
        queryKey: [...k, e],
        queryFn: () => {
          let t = n.pluginScheduledTasks;
          if (t == null) throw Error(`Plugin scheduled tasks are unavailable`);
          return t.list(e);
        },
        staleTime: v.ONE_MINUTE,
      }))));
  }))();
}
function P(e) {
  let a = (0, F.c)(14),
    { hostId: o } = e,
    s;
  a[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = { name: `automations.local` }), (a[0] = s))
    : (s = a[0]);
  let c = y(g, s).isCapable,
    l = _(`3309093858`),
    u = _(`4218407052`),
    d;
  a[1] !== c || a[2] !== o
    ? ((d = { enabled: c, hostId: o }), (a[1] = c), (a[2] = o), (a[3] = d))
    : (d = a[3]);
  let f = p(d),
    m;
  a[4] === c ? (m = a[5]) : ((m = { enabled: c }), (a[4] = c), (a[5] = m));
  let h = t(i, m),
    v;
  a[6] === c ? (v = a[7]) : ((v = { enabled: c }), (a[6] = c), (a[7] = v));
  let b = D(C, v),
    x = c && o === `local` && l && f && n.pluginScheduledTasks != null,
    S;
  a[8] !== h || a[9] !== u || a[10] !== b.data?.roots
    ? ((S = j({
        buildFlavor: r(),
        codexHome: h,
        isOpenAICuratedRemoteMarketplaceEnabled: u,
        workspaceRoots: b.data?.roots,
      })),
      (a[8] = h),
      (a[9] = u),
      (a[10] = b.data?.roots),
      (a[11] = S))
    : (S = a[11]);
  let w = x && b.isFetched,
    T;
  a[12] === w ? (T = a[13]) : ((T = { enabled: w }), (a[12] = w), (a[13] = T));
  let E = y(M, S, T);
  return x ? E.data : void 0;
}
var F;
function I() {
  return (I = e(() => {
    ((F = w()), x(), c(), f(), T(), b(), h(), d(), l(), N());
  }))();
}
export { P as n, I as t };
//# sourceMappingURL=use-plugin-scheduled-tasks-be0a4a234030.js.map
