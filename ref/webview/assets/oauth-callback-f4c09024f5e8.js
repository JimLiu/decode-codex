import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  FE as n,
  GJt as r,
  Gvt as i,
  IE as a,
  KJt as o,
  Nin as s,
  Oin as c,
  Y5t as l,
  _7t as u,
  cfn as d,
  eln as f,
  f7t as p,
  i7t as m,
  ikt as h,
  k7t as g,
  mkt as _,
  n7t as v,
  o9t as y,
  sfn as b,
  u9t as x,
  y7t as S,
} from "./app-shared-122c56612a72.js";
function C(e) {
  let t = (0, T.c)(2),
    r = S(h),
    i;
  return (
    t[0] === r
      ? (i = t[1])
      : ((i =
          r == null
            ? (0, D.jsx)(n, {})
            : (0, D.jsx)(w, { currentAccountId: r })),
        (t[0] = r),
        (t[1] = i)),
    i
  );
}
function w(e) {
  let t = (0, T.c)(13),
    { currentAccountId: r } = e,
    [i] = (0, E.useState)(r),
    a = v(),
    o = m(),
    c = `${a.pathname}${a.search}${a.hash}`,
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = new URL(c, window.location.origin)), (t[0] = c), (t[1] = l));
  let d = l.href,
    f = r !== i,
    p = f ? null : i,
    h;
  t[2] !== p || t[3] !== d
    ? ((h = { accountId: p, url: d }), (t[2] = p), (t[3] = d), (t[4] = h))
    : (h = t[4]);
  let { data: g, isError: _ } = u(O, h),
    y,
    b;
  (t[5] !== f || t[6] !== g || t[7] !== _ || t[8] !== o
    ? ((y = () => {
        if (f) return;
        if (_) {
          o(`/`, { replace: !0 });
          return;
        }
        if (g == null) return;
        window.close();
        let e = window.setTimeout(() => {
          o(g.postAuthRedirectPath, { replace: !0 });
        }, 150);
        return () => window.clearTimeout(e);
      }),
      (b = [g, _, f, o]),
      (t[5] = f),
      (t[6] = g),
      (t[7] = _),
      (t[8] = o),
      (t[9] = y),
      (t[10] = b))
    : ((y = t[9]), (b = t[10])),
    (0, E.useEffect)(y, b));
  let x;
  return (
    t[11] === f
      ? (x = t[12])
      : ((x = (0, D.jsx)(`div`, {
          className: `flex min-h-32 flex-col items-center justify-center gap-3`,
          role: `status`,
          children: f
            ? (0, D.jsx)(s, {
                id: `health.oauth.error`,
                defaultMessage: `Couldn’t finish connecting your provider`,
                description: `Error shown when the user switches accounts before the Health provider connection finishes`,
              })
            : (0, D.jsx)(n, {}),
        })),
        (t[11] = f),
        (t[12] = x)),
    x
  );
}
var T, E, D, O;
function k() {
  return (k = e(() => {
    ((T = b()),
      y(),
      p(),
      (E = d()),
      c(),
      l(),
      _(),
      i(),
      a(),
      o(),
      (D = f()),
      (O = g(r, ({ accountId: e, url: n }, { get: r }) => ({
        queryKey: [`health`, e, `oauth-callback`, n],
        enabled: r(h) === e,
        queryFn:
          e == null
            ? x
            : ({ signal: r }) =>
                t.safePost(`/aip/olympic/oauth/callback`, {
                  additionalHeaders: { "ChatGPT-Account-ID": e },
                  requestBody: { full_redirect_url: n },
                  signal: r,
                }),
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnReconnect: !1,
      }))));
  }))();
}
k();
export { C as HealthOAuthCallbackPage };
//# sourceMappingURL=oauth-callback-f4c09024f5e8.js.map
