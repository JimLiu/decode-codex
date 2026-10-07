import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  FG as n,
  GJt as r,
  IE as i,
  KJt as a,
  Oin as o,
  PG as s,
  Rin as c,
  UPt as l,
  Y5t as u,
  YPt as d,
  cfn as f,
  dDt as p,
  eln as m,
  f7t as h,
  i7t as g,
  m7t as _,
  n7t as v,
  pDt as y,
  sfn as b,
} from "./app-shared-122c56612a72.js";
import {
  c as x,
  l as S,
  n as C,
  r as w,
  t as T,
} from "./plaid-link-172809e4c5d5.js";
function E() {
  let e = (0, D.c)(16),
    i = _(r),
    { accountId: a } = n(),
    o = c(),
    s = g(),
    { pathname: l, search: u, hash: f } = v(),
    m;
  e[0] !== f ||
  e[1] !== o ||
  e[2] !== s ||
  e[3] !== l ||
  e[4] !== i ||
  e[5] !== u
    ? ((m = async (e, t) => {
        let n = T(e),
          r = null;
        try {
          (await w(i, {
            accountId: e,
            receivedRedirectUri: `${window.location.origin}${l}${u}${f}`,
            signal: t,
            onConversationStarted: (e) => {
              r = e;
            },
          })) &&
            !t.aborted &&
            i.get(d).success(o.formatMessage(x.connectionSuccess));
        } catch {
          t.aborted ||
            i.get(d).danger(o.formatMessage(x.connectionError), {
              errorAnalytics: {
                toastId: `personalFinance.accounts.connectionError`,
              },
            });
        }
        t.aborted || s(r == null ? n : p(r), { replace: !0 });
      }),
      (e[0] = f),
      (e[1] = o),
      (e[2] = s),
      (e[3] = l),
      (e[4] = i),
      (e[5] = u),
      (e[6] = m))
    : (m = e[6]);
  let h = (0, O.useEffectEvent)(m),
    y;
  e[7] !== a || e[8] !== h
    ? ((y = () => {
        if (a == null) return;
        let e = new AbortController();
        return (
          queueMicrotask(() => {
            e.signal.aborted || h(a, e.signal);
          }),
          () => e.abort()
        );
      }),
      (e[7] = a),
      (e[8] = h),
      (e[9] = y))
    : (y = e[9]);
  let b;
  (e[10] !== a || e[11] !== f || e[12] !== l || e[13] !== u
    ? ((b = [a, l, u, f]),
      (e[10] = a),
      (e[11] = f),
      (e[12] = l),
      (e[13] = u),
      (e[14] = b))
    : (b = e[14]),
    (0, O.useEffect)(y, b));
  let S;
  return (
    e[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((S = (0, k.jsx)(`div`, {
          className: `flex min-h-32 items-center justify-center`,
          children: (0, k.jsx)(t, { className: `icon-sm` }),
        })),
        (e[15] = S))
      : (S = e[15]),
    S
  );
}
var D, O, k;
function A() {
  return (A = e(() => {
    ((D = b()),
      h(),
      (O = f()),
      o(),
      u(),
      s(),
      y(),
      i(),
      l(),
      a(),
      S(),
      C(),
      (k = m()));
  }))();
}
A();
export { E as PersonalFinancePlaidCallbackPage };
//# sourceMappingURL=plaid-callback-page-3355a6852682.js.map
