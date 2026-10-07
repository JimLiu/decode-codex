const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-6615eae1a200.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./payment-method-display-ffff0d3ecb4f.js",
      "./payment-methods-cafa99dd62be.js",
      "./format-amount-47b203c896a5.js",
      "./queries-89fe9d2a29ee.js",
      "./query-error-5f98ec41192d.js",
      "./stripe-client-5b76b0755c70.js",
      "./pure-98fbcd3a7769.js",
      "./billing-state-8665b37187da.js",
      "./add-method-d8d938fc44f8.js",
      "./stripe-elements-appearance-56ae51c38e4d.js",
      "./prop-types-1ebacf647ac7.js",
      "./secure-form-status-d69769843fcd.js",
      "./policy-1fcace2828ea.js",
      "./form-options-80f89915d4cc.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./add-method-ade5da91188d.css",
      "./edit-method-d73386fef052.js",
      "./edit-method-16c68c1350e0.css",
      "./stripe-payment-confirmation-ff492adf70b6.js",
      "./confirm-subscription-upgrade-79e97dc7fa67.js",
      "./subscription-update-plan-c4639aa28585.js",
      "./delinquent-upgrade-preparation-d2f1bf668d6e.js",
      "./queries-b1b92c41449e.js",
      "./selector-77af68b7ebad.js",
      "./display-114d83666abf.js",
      "./events-4ded23680827.js",
      "./chatgpt_subscription-3c17a9c54ef1.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Bvt as n,
  FG as r,
  GJt as i,
  GS as a,
  Gvt as o,
  HMt as s,
  IKt as c,
  KJt as l,
  KS as u,
  ME as d,
  Nin as f,
  Oin as p,
  PE as m,
  PG as h,
  PKt as g,
  Qun as _,
  RKt as ee,
  S0t as v,
  TE as y,
  US as b,
  VMt as x,
  Y5t as S,
  YS as C,
  ZS as w,
  _7t as T,
  cfn as E,
  dC as te,
  eC as D,
  eln as O,
  f7t as k,
  i7t as ne,
  ikt as A,
  l8 as re,
  lkt as j,
  m7t as M,
  mkt as N,
  pC as P,
  qMt as ie,
  sfn as F,
  tC as ae,
  vYt as oe,
  vtt as I,
  wE as L,
  y7t as R,
} from "./app-shared-122c56612a72.js";
import {
  B0t as z,
  G2t as B,
  J2t as V,
  JPn as H,
  cX as U,
  iFn as W,
  lWt as G,
  lX as K,
  q0t as se,
  uWt as ce,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as le,
  i as ue,
  n as de,
  r as fe,
  s as q,
} from "./state-ca5348b6164e.js";
function pe(e) {
  let t = (0, Y.c)(8),
    { accountId: n, userId: i, authMethod: a } = r(),
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { preview: !1 }), (t[0] = o))
    : (o = t[0]);
  let { data: s } = se(void 0, o),
    c = R(H);
  if (
    a !== `chatgpt` ||
    n == null ||
    i == null ||
    s?.id !== n ||
    s.structure !== `personal` ||
    !ce(s.plan_type) ||
    (e.surface === `sidebar` && !c)
  ) {
    let n;
    return (
      t[1] === e.children
        ? (n = t[2])
        : ((n = (0, Z.jsx)(Z.Fragment, { children: e.children })),
          (t[1] = e.children),
          (t[2] = n)),
      n
    );
  }
  let l = `${i}:${n}`,
    u;
  return (
    t[3] !== n || t[4] !== e || t[5] !== l || t[6] !== i
      ? ((u = (0, Z.jsx)(me, { ...e, accountId: n, userId: i }, l)),
        (t[3] = n),
        (t[4] = e),
        (t[5] = l),
        (t[6] = i),
        (t[7] = u))
      : (u = t[7]),
    u
  );
}
function me(e) {
  let t = (0, Y.c)(39),
    { accountId: r, userId: a, surface: o, children: s, onSelect: c } = e,
    l = M(i),
    u = ne(),
    p = ie(),
    { data: m, isPending: h } = T(q, r),
    g;
  t[0] === m
    ? (g = t[1])
    : ((g =
        m?.grace_period_end_timestamp == null
          ? null
          : Date.parse(m.grace_period_end_timestamp)),
      (t[0] = m),
      (t[1] = g));
  let _ = V(g),
    y;
  t[2] !== _ || t[3] !== m
    ? ((y = ue(m, _)), (t[2] = _), (t[3] = m), (t[4] = y))
    : (y = t[4]);
  let b = y,
    S;
  t[5] === b ? (S = t[6]) : ((S = { enabled: b }), (t[5] = b), (t[6] = S));
  let { data: C, isPending: w } = T(le, r, S),
    E = b && C?.recovery_surface != null ? C.profile_menu_entrypoint : null,
    D;
  t[7] !== r || t[8] !== l || t[9] !== m?.plan_type || t[10] !== a
    ? ((D = () => {
        ee(l, J, { accountId: r, userId: a, planName: de(m?.plan_type) });
      }),
      (t[7] = r),
      (t[8] = l),
      (t[9] = m?.plan_type),
      (t[10] = a),
      (t[11] = D))
    : (D = t[11]);
  let O = D;
  if (o === `sidebar`) {
    if (
      !b ||
      (C?.recovery_surface !== `payment_recovery_modal` &&
        C?.recovery_surface !== `payment_recovery_banner`) ||
      !x(p, `2679405192`).get(`show_sidebar_payment_warning`, !1)
    ) {
      let e;
      return (
        t[12] === s
          ? (e = t[13])
          : ((e = (0, Z.jsx)(Z.Fragment, { children: s })),
            (t[12] = s),
            (t[13] = e)),
        e
      );
    }
    let e;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(U, { className: `shrink-0` })), (t[14] = e))
      : (e = t[14]);
    let n;
    t[15] !== p || t[16] !== E || t[17] !== u || t[18] !== O
      ? ((n = () => {
          E === `payment_recovery_modal` &&
          x(p, `2925981202`).get(`web_open_payment_recovery_modal_directly`, !1)
            ? O()
            : u(`/settings/billing`);
        }),
        (t[15] = p),
        (t[16] = E),
        (t[17] = u),
        (t[18] = O),
        (t[19] = n))
      : (n = t[19]);
    let r;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Z.jsx)(`span`, {
          className: `truncate`,
          children: (0, Z.jsx)(f, {
            id: `codex.subscriptionPaymentRecovery.sidebar.update`,
            defaultMessage: `Update payment`,
            description: `Sidebar action for a personal subscriber whose renewal failed, opening billing settings or payment recovery.`,
          }),
        })),
        (t[20] = r))
      : (r = t[20]);
    let i;
    return (
      t[21] === n
        ? (i = t[22])
        : ((i = (0, Z.jsxs)(Z.Fragment, {
            children: [
              e,
              (0, Z.jsx)(d, {
                className: `pointer-events-auto hover:underline`,
                color: `ghostAccent`,
                size: `inline`,
                allowShrink: !0,
                onClick: n,
                children: r,
              }),
            ],
          })),
          (t[21] = n),
          (t[22] = i)),
      i
    );
  }
  if (h || (b && w)) return null;
  if (E == null) {
    let e;
    return (
      t[23] === s
        ? (e = t[24])
        : ((e = (0, Z.jsx)(Z.Fragment, { children: s })),
          (t[23] = s),
          (t[24] = e)),
      e
    );
  }
  let k;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Z.jsx)(re, {})), (t[25] = k))
    : (k = t[25]);
  let N;
  t[26] !== r ||
  t[27] !== E ||
  t[28] !== u ||
  t[29] !== c ||
  t[30] !== O ||
  t[31] !== l ||
  t[32] !== a
    ? ((N = () => {
        if ((c?.(), E === `portal_redirect`)) {
          let e = () => l.get(A) === r && l.get(j) === a;
          n.safeGet(`/payments/customer_portal`, {
            additionalHeaders: { [v]: r },
          }).then(
            (t) => {
              e() && location.assign(t.url);
            },
            () => {
              e() &&
                u({
                  pathname: `/account/subscription`,
                  search: `?${new URLSearchParams({ account_id: r })}`,
                });
            },
          );
        } else O();
      }),
      (t[26] = r),
      (t[27] = E),
      (t[28] = u),
      (t[29] = c),
      (t[30] = O),
      (t[31] = l),
      (t[32] = a),
      (t[33] = N))
    : (N = t[33]);
  let P;
  t[34] === E
    ? (P = t[35])
    : ((P =
        E === `portal_redirect`
          ? (0, Z.jsx)(f, {
              id: `codex.subscriptionPaymentRecovery.profile.update`,
              defaultMessage: `Update payment`,
              description: `Profile menu action opening the payment portal after a subscription renewal failed.`,
            })
          : (0, Z.jsx)(f, {
              id: `codex.subscriptionPaymentRecovery.profile.review`,
              defaultMessage: `Review payment method`,
              description: `Profile menu action opening the failed subscription payment recovery dialog.`,
            })),
      (t[34] = E),
      (t[35] = P));
  let F;
  return (
    t[36] !== N || t[37] !== P
      ? ((F = (0, Z.jsx)(te, {
          leftIcon: k,
          tone: `warning`,
          onSelect: N,
          children: P,
        })),
        (t[36] = N),
        (t[37] = P),
        (t[38] = F))
      : (F = t[38]),
    F
  );
}
function J(e) {
  let t = (0, Y.c)(9),
    { accountId: n, userId: r, planName: a, onClose: o } = e,
    s = M(i),
    c = R(A),
    l = R(j),
    u = c === n && l === r,
    d,
    f;
  (t[0] !== u || t[1] !== s
    ? ((d = () => {
        u || g(s, J);
      }),
      (f = [u, s]),
      (t[0] = u),
      (t[1] = s),
      (t[2] = d),
      (t[3] = f))
    : ((d = t[2]), (f = t[3])),
    (0, X.useEffect)(d, f));
  let p;
  return (
    t[4] !== n || t[5] !== u || t[6] !== o || t[7] !== a
      ? ((p = u
          ? (0, Z.jsx)(Q, {
              accountId: n,
              planName: a,
              entryPoint: `profile_menu`,
              onClose: o,
              onComplete: o,
            })
          : null),
        (t[4] = n),
        (t[5] = u),
        (t[6] = o),
        (t[7] = a),
        (t[8] = p))
      : (p = t[8]),
    p
  );
}
function he(e) {
  let t = (0, Y.c)(6),
    { onClose: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = { "aria-describedby": void 0 }), (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === n
    ? (i = t[2])
    : ((i = (e) => {
        e || n();
      }),
      (t[1] = n),
      (t[2] = i));
  let o;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Z.jsx)(b, {
        children: (0, Z.jsx)(u, {
          children: (0, Z.jsx)(a, {
            title: (0, Z.jsx)(D, {
              children: (0, Z.jsx)(f, {
                id: `codex.subscriptionPaymentRecovery.loadError.title`,
                defaultMessage: `Couldn’t open payment recovery`,
                description: `Title of the dismissible error dialog shown when both attempts to load the personal subscription payment-recovery form fail.`,
              }),
            }),
            subtitle: (0, Z.jsx)(f, {
              id: `codex.subscriptionPaymentRecovery.loadError.reload`,
              defaultMessage: `Reload the app and try again`,
              description: `Recovery instructions after both attempts to load the payment-recovery form fail. Reloading the app allows another attempt to load the form.`,
            }),
          }),
        }),
      })),
      (t[3] = o))
    : (o = t[3]);
  let s;
  return (
    t[4] === i
      ? (s = t[5])
      : ((s = (0, Z.jsx)(w, {
          open: !0,
          contentProps: r,
          onOpenChange: i,
          children: o,
        })),
        (t[4] = i),
        (t[5] = s)),
    s
  );
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = F()),
      k(),
      oe(),
      (X = E()),
      p(),
      S(),
      W(),
      N(),
      h(),
      o(),
      z(),
      K(),
      m(),
      ae(),
      C(),
      P(),
      I(),
      L(),
      c(),
      B(),
      G(),
      l(),
      s(),
      fe(),
      (Z = O()),
      t(),
      (Q = y(
        async () =>
          (
            await _(
              async () => {
                let { RecoveryDialog: e } = await import(
                  `./dialog-6615eae1a200.js`
                );
                return { RecoveryDialog: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33,
              ]),
              import.meta.url,
            )
          ).RecoveryDialog,
        { errorFallback: he },
      )));
  }))();
}
$();
export { pe as SubscriptionPaymentRecoveryEntrypoint };
//# sourceMappingURL=profile-entrypoint-a88e0f49952c.js.map
