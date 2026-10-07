import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  EG as t,
  GJt as n,
  GMt as r,
  HMt as i,
  KJt as a,
  TG as o,
  UPt as s,
  WMt as c,
  YPt as l,
  eln as u,
  f7t as d,
  gYt as f,
  hYt as p,
  m7t as m,
  sfn as h,
} from "./app-shared-122c56612a72.js";
import {
  n as g,
  t as _,
} from "./browser-clear-browsing-data-dialog-view-68a74574ab05.js";
function v(e) {
  let t = (0, y.c)(13),
    { browsingDataSettings: r, browsingHistory: i, onClose: a } = e,
    o = m(n),
    s;
  t[0] === o.queryClient
    ? (s = t[1])
    : ((s = async (e) => {
        await Promise.all([
          o.queryClient.invalidateQueries({
            queryKey: [`browser-browsing-history`],
          }),
          ...(e.includes(`downloads`)
            ? [
                o.queryClient.invalidateQueries({
                  queryKey: [`browser-download-history`],
                }),
              ]
            : []),
        ]);
      }),
      (t[0] = o.queryClient),
      (t[1] = s));
  let c = s,
    u;
  t[2] === o
    ? (u = t[3])
    : ((u = (e) =>
        o.get(l).danger(e, {
          errorAnalytics: {
            toastId: `browserClearBrowsingDataDialog.clearBrowsingData`,
          },
        })),
      (t[2] = o),
      (t[3] = u));
  let d;
  t[4] !== r || t[5] !== i || t[6] !== c || t[7] !== a || t[8] !== u
    ? ((d = (0, b.jsx)(_, {
        browsingDataSettings: r,
        browsingHistory: i,
        onCleared: c,
        onClose: a,
        onError: u,
      })),
      (t[4] = r),
      (t[5] = i),
      (t[6] = c),
      (t[7] = a),
      (t[8] = u),
      (t[9] = d))
    : (d = t[9]);
  let f;
  return (
    t[10] !== o.queryClient || t[11] !== d
      ? ((f = (0, b.jsx)(p, { client: o.queryClient, children: d })),
        (t[10] = o.queryClient),
        (t[11] = d),
        (t[12] = f))
      : (f = t[12]),
    f
  );
}
var y, b;
function x() {
  return (x = e(() => {
    ((y = h()), f(), d(), s(), a(), g(), (b = u()));
  }))();
}
function S(e) {
  let n = (0, C.c)(11),
    { hostId: i } = e,
    a;
  n[0] === i
    ? (a = n[1])
    : ((a = { featureName: `in_app_browser`, hostId: i }),
      (n[0] = i),
      (n[1] = a));
  let o = t(a),
    s = c(`2982604767`),
    l = r(`2982604767`),
    u = o.enabled && !o.isLoading,
    d;
  n[2] !== o.isLoading || n[3] !== u
    ? ((d = { enabled: u, isLoading: o.isLoading }),
      (n[2] = o.isLoading),
      (n[3] = u),
      (n[4] = d))
    : (d = n[4]);
  let f = d,
    p = f.enabled && s,
    m = o.isLoading || l,
    h;
  n[5] !== p || n[6] !== m
    ? ((h = { enabled: p, isLoading: m }), (n[5] = p), (n[6] = m), (n[7] = h))
    : (h = n[7]);
  let g;
  return (
    n[8] !== f || n[9] !== h
      ? ((g = {
          contactInfo: f,
          downloads: f,
          extensions: h,
          history: f,
          passwordManager: f,
          siteSettings: f,
        }),
        (n[8] = f),
        (n[9] = h),
        (n[10] = g))
      : (g = n[10]),
    g
  );
}
var C;
function w() {
  return (w = e(() => {
    ((C = h()), o(), i());
  }))();
}
export { x as i, S as n, v as r, w as t };
//# sourceMappingURL=browser-use-settings-visibility-7aa78a91cad7.js.map
