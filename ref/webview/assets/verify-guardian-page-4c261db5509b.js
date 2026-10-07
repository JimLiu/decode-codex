import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  Bvt as n,
  D$ as r,
  FG as i,
  Gvt as a,
  L7t as o,
  ME as s,
  Nin as c,
  Oin as l,
  P$ as u,
  PE as d,
  PG as f,
  S0t as p,
  Y5t as m,
  Zft as h,
  _7t as g,
  cdn as _,
  cft as v,
  eln as y,
  f7t as b,
  i7t as x,
  ldn as S,
  oft as C,
  sfn as w,
  vYt as T,
  y7t as E,
} from "./app-shared-122c56612a72.js";
import { IAn as D, RAn as O } from "./app-initial-69cd8dbddec5.js";
import { n as k, t as A } from "./page-layout-6151cc34cfc5.js";
import { n as j, t as M } from "./persona-7c9307bbd718.js";
function N(e) {
  return { "ChatGPT-Account-ID": e, [p]: e };
}
function P(e, t) {
  return n.safeGet(`/settings/is_adult`, {
    additionalHeaders: N(e),
    signal: t,
  });
}
var F;
function I() {
  return (I = e(() => {
    (b(),
      T(),
      O(),
      a(),
      v(),
      u(),
      M(),
      _(),
      (F = o(r, (e) => ({ phase: `loading` }), {
        onMount: (e, t) => {
          let r = t.key,
            i = new AbortController(),
            a = t.query.snapshot(D),
            o = t.query.snapshot(C),
            s = !1,
            c = !1,
            l = null,
            u = () => !s && t.get(h) === r.accountId,
            d = () => {
              m();
            },
            f = () => {
              p();
            };
          async function p() {
            if (u() && !c) {
              ((c = !0), e({ phase: `refreshing` }));
              try {
                if (
                  (await n.safePost(`/settings/clear_is_adult_caches`, {
                    additionalHeaders: N(r.accountId),
                    signal: i.signal,
                  }),
                  !u() ||
                    (await Promise.all([a.cancel(), o.cancel()]),
                    await Promise.all([
                      a.invalidate({ refetchType: `none` }),
                      o.invalidate({ refetchType: `none` }),
                    ]),
                    !u()))
                )
                  return;
                let t = await P(r.accountId, i.signal);
                u() &&
                  e(
                    t.has_verified_age_or_dob === !0
                      ? { phase: `redirect` }
                      : { phase: `pending`, retry: f },
                  );
              } catch {
                u() && e({ phase: `refresh-error`, retry: f });
              } finally {
                c = !1;
              }
            }
          }
          async function m() {
            if (!u() || c) return;
            ((c = !0), e({ phase: `loading` }));
            let t = !1;
            try {
              if (
                (await a.cancel(),
                await a.invalidate({ refetchType: `none` }),
                !u())
              ) {
                c = !1;
                return;
              }
              t =
                (await P(r.accountId, i.signal)).has_verified_age_or_dob === !0;
            } catch (t) {
              (u() &&
                (S.error(`Failed to fetch guardian verification age status`, {
                  safe: {},
                  sensitive: { error: t },
                }),
                e({ phase: `redirect` })),
                (c = !1));
              return;
            }
            if (!u()) {
              c = !1;
              return;
            }
            if (t) {
              (e({ phase: `redirect` }), (c = !1));
              return;
            }
            (e({ phase: `active` }),
              (l = j({
                accountId: r.accountId,
                kind: `guardian`,
                onComplete: () => {
                  ((l = null), (c = !1), p());
                },
                onCancel: () => {
                  ((l = null),
                    (c = !1),
                    u() && e({ phase: `canceled`, retry: d }));
                },
                onError: () => {
                  ((l = null),
                    (c = !1),
                    u() && e({ phase: `error`, retry: d }));
                },
              })));
          }
          return (
            m(),
            () => {
              ((s = !0),
                i.abort(),
                a.cancel(),
                o.cancel(),
                l?.(),
                e({ phase: `loading` }));
            }
          );
        },
      })));
  }))();
}
function L() {
  let e = (0, V.c)(3),
    { userId: t } = i(),
    n = E(h),
    r;
  return (
    e[0] !== n || e[1] !== t
      ? ((r =
          t == null || n == null
            ? (0, H.jsx)(z, { state: { phase: `loading` } })
            : (0, H.jsx)(R, { accountId: n, userId: t }, `${t}:${n}`)),
        (e[0] = n),
        (e[1] = t),
        (e[2] = r))
      : (r = e[2]),
    r
  );
}
function R(e) {
  let n = (0, V.c)(5),
    { accountId: r, userId: i } = e,
    a;
  n[0] !== r || n[1] !== i
    ? ((a = { accountId: r, userId: i }), (n[0] = r), (n[1] = i), (n[2] = a))
    : (a = n[2]);
  let o = g(F, a),
    s;
  return (
    n[3] === o
      ? (s = n[4])
      : ((s =
          o.phase === `redirect`
            ? (0, H.jsx)(t, { to: `/settings/account`, replace: !0 })
            : (0, H.jsx)(z, { state: o })),
        (n[3] = o),
        (n[4] = s)),
    s
  );
}
function z(e) {
  let t = (0, V.c)(18),
    { state: n } = e,
    r = x(),
    i = n.phase === `error` || n.phase === `refresh-error`,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, H.jsx)(c, {
        id: `guardianVerification.title`,
        defaultMessage: `Verify with a parent or guardian`,
        description: `Heading of the authenticated ChatGPT guardian verification page where a parent or guardian completes the separate Persona verification flow for a minor's account`,
      })),
      (t[0] = a))
    : (a = t[0]);
  let o = i ? `alert` : `status`,
    l;
  t[1] === n.phase
    ? (l = t[2])
    : ((l = (0, H.jsx)(B, { phase: n.phase })), (t[1] = n.phase), (t[2] = l));
  let u;
  t[3] !== o || t[4] !== l
    ? ((u = (0, H.jsx)(`p`, { role: o, children: l })),
      (t[3] = o),
      (t[4] = l),
      (t[5] = u))
    : (u = t[5]);
  let d;
  t[6] !== n.phase || t[7] !== n.retry
    ? ((d = n.retry
        ? (0, H.jsx)(s, {
            color: `primary`,
            onClick: n.retry,
            size: `auth`,
            type: `button`,
            children:
              n.phase === `pending`
                ? (0, H.jsx)(c, {
                    id: `guardianVerification.checkAgain`,
                    defaultMessage: `Check again`,
                    description: `Button on the guardian verification page that checks the server for a submitted Persona verification result without opening another verification`,
                  })
                : (0, H.jsx)(c, {
                    id: `guardianVerification.retry`,
                    defaultMessage: `Try again`,
                    description: `Button on the guardian verification page that retries a failed or canceled verification step, or retries refreshing the account after submission`,
                  }),
          })
        : null),
      (t[6] = n.phase),
      (t[7] = n.retry),
      (t[8] = d))
    : (d = t[8]);
  let f;
  t[9] === r
    ? (f = t[10])
    : ((f = () => {
        r(`/settings/account`, { replace: !0 });
      }),
      (t[9] = r),
      (t[10] = f));
  let p;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, H.jsx)(c, {
        id: `guardianVerification.returnToAccount`,
        defaultMessage: `Return to Account settings`,
        description: `Button on the authenticated guardian verification page that closes any active Persona session and returns to the user's Account settings`,
      })),
      (t[11] = p))
    : (p = t[11]);
  let m;
  t[12] === f
    ? (m = t[13])
    : ((m = (0, H.jsx)(s, {
        onClick: f,
        type: `button`,
        color: `secondary`,
        size: `auth`,
        children: p,
      })),
      (t[12] = f),
      (t[13] = m));
  let h;
  return (
    t[14] !== u || t[15] !== d || t[16] !== m
      ? ((h = (0, H.jsxs)(A, {
          showFooter: !1,
          title: a,
          children: [u, d, m],
        })),
        (t[14] = u),
        (t[15] = d),
        (t[16] = m),
        (t[17] = h))
      : (h = t[17]),
    h
  );
}
function B(e) {
  let t = (0, V.c)(6),
    { phase: n } = e;
  switch (n) {
    case `error`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, H.jsx)(c, {
              id: `guardianVerification.failed`,
              defaultMessage: `We couldn’t start guardian verification`,
              description: `Retryable error on the authenticated ChatGPT guardian verification page when opening Persona fails; no guardian verification is claimed to have completed`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `refresh-error`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, H.jsx)(c, {
              id: `guardianVerification.refreshFailed`,
              defaultMessage: `Your verification was submitted, but we couldn’t refresh your account`,
              description: `Retryable error after Persona submission when ChatGPT could not refresh age status; retry checks the account without starting another verification`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `canceled`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, H.jsx)(c, {
              id: `guardianVerification.canceled`,
              defaultMessage: `Guardian verification was canceled`,
              description: `Status after the user closes the Persona guardian verification dialog without submitting; they can retry the guardian flow or return to Account settings`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `pending`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, H.jsx)(c, {
              id: `guardianVerification.pending`,
              defaultMessage: `Your verification was submitted. Check again for an updated account status`,
              description: `Status after Persona guardian verification submission when the server has not yet confirmed verified age; this does not promise approval or an account status change`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `active`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, H.jsx)(c, {
              id: `guardianVerification.active`,
              defaultMessage: `Complete guardian verification with Persona`,
              description: `Instruction while the separate Persona guardian verification dialog is open or loading for the authenticated ChatGPT account; Persona is the provider name`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `loading`:
    case `refreshing`:
    case `redirect`: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, H.jsx)(c, {
              id: `guardianVerification.checking`,
              defaultMessage: `Checking your account…`,
              description: `Loading status while the guardian verification page checks server eligibility or refreshes the account after Persona submission`,
            })),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
  }
}
var V, H;
function U() {
  return (U = e(() => {
    ((V = w()), b(), l(), m(), f(), v(), d(), k(), I(), (H = y()));
  }))();
}
U();
export { L as VerifyGuardianPage };
//# sourceMappingURL=verify-guardian-page-4c261db5509b.js.map
