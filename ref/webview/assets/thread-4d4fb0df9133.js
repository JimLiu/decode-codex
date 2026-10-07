import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $bt as t,
  CA as n,
  FTt as r,
  GJt as i,
  ITt as a,
  KJt as o,
  Kbt as s,
  UJt as c,
  WJt as l,
  ZA as u,
  _7t as d,
  cfn as f,
  eln as p,
  f7t as m,
  g3t as h,
  h3t as g,
  k7t as _,
  oj as v,
  sfn as y,
  txt as b,
} from "./app-shared-122c56612a72.js";
import { ls as x, us as S } from "./app-primary-1a9a7a89414a.js";
import { i as C, o as w, r as T, t as E } from "./feedback-9f0def27c7ba.js";
var D;
function O() {
  return (O = e(() => {
    (m(),
      g(),
      l(),
      u(),
      s(),
      o(),
      r(),
      (D = _(i, (e, { scope: r, get: i }) => ({
        queryKey: [`orbit-activity-thread-history`, e.hostId, e.threadId],
        enabled: i(t, e) !== !0 && i(n, e) !== !0,
        queryFn: () =>
          c(r, e.hostId).loadBackgroundThreadHistoryPage(e.threadId, {
            prioritize: !0,
          }),
        staleTime: 0,
        retry: (e, t) => t.name !== `AbortError` && !h(t) && a(e, t),
      }))));
  }))();
}
function k(e) {
  let r = (0, A.c)(6),
    { renderSlots: i, renderThread: a, ...o } = e,
    s = { hostId: o.hostId, threadId: o.conversationId },
    c = d(v, o.conversationId),
    l = d(t, s),
    u = d(n, s),
    f = d(b, s),
    {
      data: p,
      isError: m,
      error: g,
      isFetched: _,
      isFetching: y,
      refetch: S,
    } = d(D, s),
    w = p != null || l === !0 || u === !0,
    O = f != null,
    k = g instanceof Error && h(g),
    N = `error`;
  k ? (N = `missing`) : w ? (N = `empty`) : c && (N = `archived`);
  let P;
  r[0] !== w || r[1] !== m || r[2] !== y || r[3] !== S || r[4] !== O
    ? ((P =
        m && !w && O
          ? (0, M.jsx)(T, { isRetrying: y, onRetry: () => void S() })
          : null),
      (r[0] = w),
      (r[1] = m),
      (r[2] = y),
      (r[3] = S),
      (r[4] = O),
      (r[5] = P))
    : (P = r[5]);
  let F = (0, M.jsxs)(M.Fragment, { children: [o.transcriptHeader, P] }),
    I = (0, M.jsxs)(M.Fragment, {
      children: [
        (0, M.jsx)(x, { threadKey: s }),
        O
          ? (0, M.jsx)(j.Suspense, {
              fallback: (0, M.jsxs)(M.Fragment, {
                children: [
                  (0, M.jsx)(`div`, { className: `px-4`, children: F }),
                  (0, M.jsx)(`div`, {
                    className: `p-4`,
                    children: (0, M.jsx)(C, {}),
                  }),
                ],
              }),
              children: a({
                ...o,
                canInteract: !c && o.canInteract !== !1,
                shouldResume: !c && o.shouldResume !== !1,
                transcriptHeader: F,
              }),
            })
          : (0, M.jsxs)(M.Fragment, {
              children: [
                (0, M.jsx)(`div`, { className: `px-4`, children: F }),
                m || w || (_ && y)
                  ? (0, M.jsx)(E, {
                      state: N,
                      isRetrying: y,
                      onRetry: () => void S(),
                    })
                  : (0, M.jsx)(`div`, {
                      className: `p-4`,
                      children: (0, M.jsx)(C, {}),
                    }),
              ],
            }),
      ],
    });
  return i?.({ headerRows: [], content: I }) ?? I;
}
var A, j, M;
function N() {
  return (N = e(() => {
    ((A = y()), m(), g(), (j = f()), u(), s(), S(), w(), O(), (M = p()));
  }))();
}
export { N as n, k as t };
//# sourceMappingURL=thread-4d4fb0df9133.js.map
