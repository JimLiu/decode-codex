import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  Bvt as n,
  GJt as r,
  Gvt as i,
  HE as a,
  KJt as o,
  QMt as s,
  S0t as c,
  VE as l,
  aAt as u,
  cfn as d,
  eAt as f,
  f7t as p,
  iAt as m,
  ikt as h,
  m7t as g,
  mkt as _,
  nAt as v,
  oAt as y,
  rAt as b,
  rNt as x,
  sfn as S,
  tAt as C,
  vYt as w,
} from "./app-shared-122c56612a72.js";
import {
  n as T,
  t as E,
} from "./chatgpt-user-granular-consent-59f8f0d85999.js";
import { s as D, t as O } from "./placement-policy-228a34131515.js";
function k(e, t) {
  if (t.aborted) return Promise.resolve();
  let r = C();
  return r == null
    ? Promise.resolve()
    : ((j = j.then(async () => {
        if (!(t.aborted || (M?.accountId === e && M.identifier === r)))
          try {
            let i = await n.safePost(`/bazaar/obi/sync-token`, {
                signal: t,
                additionalHeaders: { "ChatGPT-Account-ID": e, [c]: e },
                requestBody: { operation: `set`, obi: r },
              }),
              a = () =>
                !t.aborted &&
                u(`__obi`, { consent: { analytics: !0, marketing: !1 } }) === r;
            if ((await m(), !a())) return;
            let o = await b({ token: i.token });
            a()
              ? o && (M = { accountId: e, identifier: r })
              : (u(`__obi`, { consent: { analytics: !0, marketing: !1 } }) ??
                  (await b({ operation: `clear` })),
                (M = void 0));
          } catch {}
      })),
      j);
}
function A() {
  ((M = void 0), f());
}
var j, M;
function N() {
  return (N = e(() => {
    (w(), v(), i(), y(), (j = Promise.resolve()));
  }))();
}
function P() {
  let e = (0, I.c)(3),
    t = g(r),
    n,
    i;
  return (
    e[0] === t
      ? ((n = e[1]), (i = e[2]))
      : ((n = () => t.watch(F)), (i = [t]), (e[0] = t), (e[1] = n), (e[2] = i)),
    (0, L.useEffect)(n, i),
    null
  );
}
function F(e) {
  let n = new AbortController(),
    r = e.get(l, { name: `chatgpt.ads` }),
    i = e.get(h),
    a = e.get(O);
  if (r.isLoading || e.get(x) || a == null) return;
  if (
    !(
      r.isCapable &&
      i != null &&
      a.authenticatedEnabled &&
      !a.adsSuppressed &&
      e.get(t, `644166061`)
    )
  ) {
    A();
    return;
  }
  let o = e.get(E);
  return (
    (e.get(t, `500337272`) &&
      Reflect.get(navigator, `globalPrivacyControl`) === !0) ||
    (o.data != null && !(o.data.analytics ?? !o.data.isConsentRequired))
      ? A()
      : o.data != null && !o.isError && k(i, n.signal),
    () => n.abort()
  );
}
var I, L;
function R() {
  return (R = e(() => {
    ((I = S()), p(), (L = d()), a(), _(), T(), o(), s(), N(), D());
  }))();
}
R();
export { P as BrowserProfileBridge };
//# sourceMappingURL=browser-profile-bridge-8e480e5ca4ef.js.map
