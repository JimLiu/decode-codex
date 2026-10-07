import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  GJt as n,
  HMt as r,
  H_ as i,
  Hcn as a,
  IE as o,
  Ix as s,
  KJt as c,
  Lx as l,
  Nin as u,
  Oin as d,
  Ucn as f,
  V_ as p,
  WMt as m,
  cC as h,
  eln as g,
  f7t as _,
  iOt as v,
  m7t as y,
  pC as b,
  qMt as x,
  sC as S,
  sMt as C,
  sfn as w,
} from "./app-shared-122c56612a72.js";
import {
  CVt as ee,
  DVt as T,
  EVt as E,
  HWt as D,
  ICt as O,
  JVt as k,
  KVt as A,
  PCt as j,
  RSt as M,
  S5 as N,
  TCt as te,
  VSt as ne,
  WVt as P,
  XVt as F,
  Xln as I,
  YVt as L,
  ZVt as R,
  Zln as z,
  _St as B,
  aGt as V,
  c5 as H,
  cWt as U,
  cX as W,
  eyn as G,
  iGt as re,
  l5 as ie,
  lWt as ae,
  lX as oe,
  tyn as K,
  vSt as se,
  x5 as ce,
  zSt as le,
} from "./app-initial-69cd8dbddec5.js";
function ue(e) {
  let n = (0, Y.c)(34),
    {
      rateLimits: r,
      activeLimitName: i,
      planType: o,
      suppressUpsell: c,
      selectedModel: l,
      availableRateLimitResetCount: d,
      onRateLimitResetClick: f,
      onUsageSettingsClick: m,
      onPlanUpgradeClick: g,
      isLoading: _,
      showLearnMore: v,
      layout: y,
    } = e,
    b = d === void 0 ? 0 : d,
    x = _ !== void 0 && _,
    C = v === void 0 || v,
    w = y === void 0 ? `default` : y;
  if (!x && r.length === 0 && b === 0) return null;
  let E, D, O, k;
  if (
    n[0] !== i ||
    n[1] !== b ||
    n[2] !== x ||
    n[3] !== w ||
    n[4] !== g ||
    n[5] !== f ||
    n[6] !== m ||
    n[7] !== o ||
    n[8] !== r ||
    n[9] !== l ||
    n[10] !== C ||
    n[11] !== c
  ) {
    let e = ee(r, { activeLimitName: i, selectedModel: l }),
      d;
    n[16] !== i || n[17] !== c
      ? ((d = c ?? !T(i)), (n[16] = i), (n[17] = c), (n[18] = d))
      : (d = n[18]);
    let _ = d,
      v = w === `compact`,
      y;
    if (n[19] !== v || n[20] !== r) {
      let e;
      (n[22] === v
        ? (e = n[23])
        : ((e = (e, t) => {
            let n = T(e.limitName) ? null : e.limitName;
            return (0, X.jsx)(
              fe,
              { rateLimit: e.snapshot, limitName: n, compact: v },
              `${e.limitName ?? `default`}-${t}`,
            );
          }),
          (n[22] = v),
          (n[23] = e)),
        (y = r.map(e)),
        (n[19] = v),
        (n[20] = r),
        (n[21] = y));
    } else y = n[21];
    let A = y,
      j = a(
        `grid w-full items-center gap-y-1.5`,
        v
          ? `grid-cols-[minmax(0,1fr)_auto] gap-x-3`
          : `grid-cols-[auto_1fr] gap-x-16`,
      );
    E = S;
    let M;
    n[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((M = (0, X.jsx)(u, {
          id: `composer.mode.rateLimit.heading`,
          defaultMessage: `Usage remaining`,
          description: `Rate limit summary heading`,
        })),
        (n[24] = M))
      : (M = n[24]);
    let N =
      e &&
      (0, X.jsx)(`span`, {
        className: `whitespace-nowrap text-tertiary opacity-60`,
        children: P(e.remainingPercent),
      });
    (n[25] === N
      ? (k = n[26])
      : ((k = (0, X.jsx)(h.Item, {
          leftIconAsset: p,
          rightIconAsset: s,
          tooltipSide: `left`,
          children: (0, X.jsxs)(`span`, {
            className: `flex items-center gap-1`,
            children: [M, N],
          }),
        })),
        (n[25] = N),
        (n[26] = k)),
      (D = `flex flex-col text-sm`),
      (O = x
        ? (0, X.jsx)(h.Item, {
            LeftIcon: t,
            className: a(
              v &&
                `ps-[calc(var(--padding-row-x)+1.25rem)] pe-[var(--padding-row-x)]`,
            ),
            disabled: !0,
            children: (0, X.jsx)(u, {
              id: `composer.mode.rateLimit.loading`,
              defaultMessage: `Loading usage…`,
              description: `Loading state for the rate limit summary submenu`,
            }),
          })
        : (0, X.jsxs)(X.Fragment, {
            children: [
              m == null
                ? (0, X.jsx)(`div`, {
                    className: a(
                      j,
                      `py-1`,
                      v
                        ? `ps-[calc(var(--padding-row-x)+1.25rem)] pe-[var(--padding-row-x)]`
                        : `px-[var(--padding-row-x)]`,
                    ),
                    children: A,
                  })
                : (0, X.jsxs)(h.Item, {
                    allowWrap: !0,
                    className: a(
                      `py-1`,
                      v
                        ? `ps-[calc(var(--padding-row-x)+1.25rem)] pe-[var(--padding-row-x)]`
                        : `px-[var(--padding-row-x)]`,
                    ),
                    onClick: m,
                    children: [
                      (0, X.jsx)(`span`, { className: j, children: A }),
                      (0, X.jsx)(`span`, {
                        className: `sr-only`,
                        children: (0, X.jsx)(u, {
                          id: `composer.mode.rateLimit.openUsageSettings`,
                          defaultMessage: `Open usage settings`,
                          description: `Screen-reader text for a usage limit menu item that opens the Usage page in Settings`,
                        }),
                      }),
                    ],
                  }),
              !_ &&
                (0, X.jsx)(me, {
                  planType: o,
                  className: a(
                    v &&
                      `ps-[calc(var(--padding-row-x)+1.25rem)] pe-[var(--padding-row-x)]`,
                  ),
                  onPlanUpgradeClick: g,
                }),
              b > 0
                ? (0, X.jsx)(h.Item, {
                    rightIconAsset: s,
                    className: a(
                      v &&
                        `ps-[calc(var(--padding-row-x)+1.25rem)] pe-[var(--padding-row-x)]`,
                    ),
                    onClick: f,
                    children: (0, X.jsx)(u, {
                      id: `composer.mode.rateLimit.resetsAvailable`,
                      defaultMessage: `{availableRateLimitResetCount, plural, one {# available reset} other {# available resets}}`,
                      description: `Menu item for opening available rate limit resets`,
                      values: { availableRateLimitResetCount: b },
                    }),
                  })
                : null,
              C &&
                (0, X.jsx)(h.Item, {
                  rightIcon: (0, X.jsx)(I, {
                    href: Q,
                    className: a(Z, v && `text-codex-description`),
                  }),
                  className: a(
                    v &&
                      `ps-[calc(var(--padding-row-x)+1.25rem)] pe-[var(--padding-row-x)]`,
                  ),
                  href: Q,
                  onClick: de,
                  children: (0, X.jsx)(`span`, {
                    className: a(v ? `text-default` : `text-codex-description`),
                    children: (0, X.jsx)(u, {
                      id: `composer.mode.local.learnMore`,
                      defaultMessage: `Learn more`,
                      description: `Learn more about rate limits`,
                    }),
                  }),
                }),
            ],
          })),
      (n[0] = i),
      (n[1] = b),
      (n[2] = x),
      (n[3] = w),
      (n[4] = g),
      (n[5] = f),
      (n[6] = m),
      (n[7] = o),
      (n[8] = r),
      (n[9] = l),
      (n[10] = C),
      (n[11] = c),
      (n[12] = E),
      (n[13] = D),
      (n[14] = O),
      (n[15] = k));
  } else ((E = n[12]), (D = n[13]), (O = n[14]), (k = n[15]));
  let A;
  n[27] !== D || n[28] !== O
    ? ((A = (0, X.jsx)(`div`, { className: D, children: O })),
      (n[27] = D),
      (n[28] = O),
      (n[29] = A))
    : (A = n[29]);
  let j;
  return (
    n[30] !== E || n[31] !== k || n[32] !== A
      ? ((j = (0, X.jsx)(E, { trigger: k, children: A })),
        (n[30] = E),
        (n[31] = k),
        (n[32] = A),
        (n[33] = j))
      : (j = n[33]),
    j
  );
}
function de(e) {
  K({ event: e, href: Q, initiator: `open_in_browser_bridge` });
}
function fe(e) {
  let t = (0, Y.c)(19),
    { rateLimit: n, limitName: r, compact: i } = e,
    o = n?.primary,
    s;
  t[0] === o ? (s = t[1]) : ((s = L(o)), (t[0] = o), (t[1] = s));
  let c = s,
    l = n?.secondary,
    d;
  t[2] === l ? (d = t[3]) : ((d = L(l)), (t[2] = l), (t[3] = d));
  let f = d;
  if (!c && !f) return null;
  let p;
  t[4] !== i || t[5] !== r
    ? ((p =
        r != null &&
        (0, X.jsx)(`span`, {
          title: J(r),
          className: a(
            `text-default col-span-2 min-w-0 truncate font-medium`,
            i ? `mt-1` : `mt-2`,
          ),
          children: (0, X.jsx)(u, {
            id: `composer.mode.rateLimit.modelSectionLabel`,
            defaultMessage: `{modelName} limit:`,
            description: `Section label shown before model-specific rate limit windows in summaries`,
            values: { modelName: J(r) },
          }),
        })),
      (t[4] = i),
      (t[5] = r),
      (t[6] = p))
    : (p = t[6]);
  let m;
  t[7] !== i || t[8] !== n || t[9] !== c
    ? ((m = c && (0, X.jsx)(q, { bucket: n.primary ?? null, compact: i })),
      (t[7] = i),
      (t[8] = n),
      (t[9] = c),
      (t[10] = m))
    : (m = t[10]);
  let h;
  t[11] !== i || t[12] !== n || t[13] !== f
    ? ((h = f && (0, X.jsx)(q, { bucket: n.secondary ?? null, compact: i })),
      (t[11] = i),
      (t[12] = n),
      (t[13] = f),
      (t[14] = h))
    : (h = t[14]);
  let g;
  return (
    t[15] !== p || t[16] !== m || t[17] !== h
      ? ((g = (0, X.jsxs)(X.Fragment, { children: [p, m, h] })),
        (t[15] = p),
        (t[16] = m),
        (t[17] = h),
        (t[18] = g))
      : (g = t[18]),
    g
  );
}
function q(e) {
  let t = (0, Y.c)(35),
    { bucket: n, compact: r } = e;
  if (!L(n)) return null;
  let i;
  if (t[0] !== n.resetsAt) {
    let e = R(n.resetsAt ?? null);
    ((i = e == null ? null : A(e)), (t[0] = n.resetsAt), (t[1] = i));
  } else i = t[1];
  let o = i,
    s,
    c,
    l,
    u;
  if (t[2] !== n.usedPercent || t[3] !== n.windowDurationMins || t[4] !== r) {
    let e = k(n.usedPercent ?? 0),
      i = r && `flex min-w-0 items-center gap-1`,
      o;
    t[9] === i
      ? (o = t[10])
      : ((o = a(`text-default font-medium`, i)), (t[9] = i), (t[10] = o));
    let d = r && `shrink-0`,
      f;
    t[11] === d ? (f = t[12]) : ((f = a(d)), (t[11] = d), (t[12] = f));
    let p = n.windowDurationMins ?? null,
      m;
    t[13] === p
      ? (m = t[14])
      : ((m = (0, X.jsx)(H, { minutes: p })), (t[13] = p), (t[14] = m));
    let h;
    (t[15] !== m || t[16] !== f
      ? ((h = (0, X.jsx)(`span`, { className: f, children: m })),
        (t[15] = m),
        (t[16] = f),
        (t[17] = h))
      : (h = t[17]),
      t[18] !== h || t[19] !== o
        ? ((u = (0, X.jsx)(`span`, { className: o, children: h })),
          (t[18] = h),
          (t[19] = o),
          (t[20] = u))
        : (u = t[20]));
    let g = r
      ? `min-w-0 items-center justify-end`
      : `w-full min-w-0 items-center justify-end overflow-hidden`;
    (t[21] === g
      ? (l = t[22])
      : ((l = a(`text-codex-description flex gap-1 text-end`, g)),
        (t[21] = g),
        (t[22] = l)),
      (s = `shrink-0`),
      (c = P(e)),
      (t[2] = n.usedPercent),
      (t[3] = n.windowDurationMins),
      (t[4] = r),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u));
  } else ((s = t[5]), (c = t[6]), (l = t[7]), (u = t[8]));
  let d;
  t[23] !== s || t[24] !== c
    ? ((d = (0, X.jsx)(`span`, { className: s, children: c })),
      (t[23] = s),
      (t[24] = c),
      (t[25] = d))
    : (d = t[25]);
  let f;
  t[26] === o
    ? (f = t[27])
    : ((f =
        o &&
        (0, X.jsxs)(X.Fragment, {
          children: [
            (0, X.jsx)(`span`, {
              className: `shrink-0`,
              children: (0, X.jsx)(W, {}),
            }),
            (0, X.jsx)(`span`, {
              title: o,
              className: a(
                `text-codex-description flex items-center gap-1`,
                `min-w-0 truncate text-end`,
              ),
              children: o,
            }),
          ],
        })),
      (t[26] = o),
      (t[27] = f));
  let p;
  t[28] !== l || t[29] !== d || t[30] !== f
    ? ((p = (0, X.jsxs)(`span`, { className: l, children: [d, f] })),
      (t[28] = l),
      (t[29] = d),
      (t[30] = f),
      (t[31] = p))
    : (p = t[31]);
  let m;
  return (
    t[32] !== u || t[33] !== p
      ? ((m = (0, X.jsxs)(X.Fragment, { children: [u, p] })),
        (t[32] = u),
        (t[33] = p),
        (t[34] = m))
      : (m = t[34]),
    m
  );
}
function J(e) {
  return e.replace(/_/g, `-`);
}
function pe(e) {
  let t = (0, Y.c)(12),
    { className: r } = e,
    i = y(n),
    a = x(),
    o = se(),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = { enabled: !0, includePaymentMethod: !0 }), (t[0] = s))
    : (s = t[0]);
  let { data: c } = j(s),
    l;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = { enabled: !0 }), (t[1] = l))
    : (l = t[1]);
  let { data: d } = O(l),
    f;
  t[2] !== c?.isEnabled || t[3] !== o || t[4] !== d || t[5] !== i || t[6] !== a
    ? ((f = (e) => {
        (ne(i, {
          audience: `personal`,
          checkoutKind: `standalone_credit`,
          entryPoint: `pro_purchase_pause`,
        }),
          o({
            event: e,
            intent: `purchase`,
            hasSavedPaymentMethod:
              d == null ? void 0 : d.payment_methods.length > 0,
            isAutoReloadEnabled: c?.isEnabled ?? !1,
            isCustomCheckoutEnabled: le(a, `personal`),
            legacyUrl: D,
            source: `pro_purchase_pause`,
          }));
      }),
      (t[2] = c?.isEnabled),
      (t[3] = o),
      (t[4] = d),
      (t[5] = i),
      (t[6] = a),
      (t[7] = f))
    : (f = t[7]);
  let p;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, X.jsx)(u, { ...N.addCredits })), (t[8] = p))
    : (p = t[8]);
  let m;
  return (
    t[9] !== r || t[10] !== f
      ? ((m = (0, X.jsx)(h.Item, { className: r, onClick: f, children: p })),
        (t[9] = r),
        (t[10] = f),
        (t[11] = m))
      : (m = t[11]),
    m
  );
}
function me(e) {
  let t = (0, Y.c)(23),
    { planType: n, className: r, onPlanUpgradeClick: i } = e;
  if (m(n === `prolite` && `3546534689`)) {
    let e;
    return (
      t[0] === r
        ? (e = t[1])
        : ((e = (0, X.jsx)(pe, { className: r })), (t[0] = r), (t[1] = e)),
      e
    );
  }
  bb0: switch (n) {
    case `free`:
    case `go`:
    case `plus`:
    case `prolite`:
      break bb0;
    case `team`:
    case `self_serve_business_prolite`:
    case `self_serve_business_usage_based`:
    case `business`:
    case `enterprise_cbp_automation`:
    case `enterprise_cbp_trial`:
    case `enterprise_cbp_view_only`:
    case `enterprise_cbp_usage_based`:
    case `ent26`:
    case `education`:
    case `edu_plus`:
    case `edu_pro`:
    case `quorum`:
    case `sci`:
    case `enterprise`:
    case `edu`:
    case `hc`:
    case `finserv`:
    case `law`: {
      let e;
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(`span`, {
            className: `text-codex-description`,
            children: (0, X.jsx)(u, {
              id: `composer.mode.contactAdmin`,
              defaultMessage: `To get more access, contact your admin`,
              description: `Suggest contacting admin for increased access`,
            }),
          })),
          (t[2] = e))
        : (e = t[2]);
      let n;
      return (
        t[3] === r
          ? (n = t[4])
          : ((n = (0, X.jsx)(h.Item, {
              className: r,
              allowWrap: !0,
              children: e,
            })),
            (t[3] = r),
            (t[4] = n)),
        n
      );
    }
    case `pro`:
    case `promax`:
    case `free_workspace`:
    case `guest`:
    case `k12`:
    case void 0:
      return null;
  }
  let a, o, s;
  if (t[5] !== n) {
    o = Symbol.for(`react.early_return_sentinel`);
    bb1: {
      let e = U(n);
      if (e == null) {
        o = null;
        break bb1;
      }
      bb2: switch (e) {
        case C.PLUS: {
          let e;
          (t[9] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, X.jsx)(u, {
                id: `composer.mode.upgradeToPlus`,
                defaultMessage: `Upgrade to Plus`,
                description: `Upgrade to Plus message for free plan`,
              })),
              (t[9] = e))
            : (e = t[9]),
            (s = e));
          break bb2;
        }
        case C.PROLITE: {
          let e;
          (t[10] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, X.jsx)(u, {
                id: `composer.mode.upgradeToPro`,
                defaultMessage: `Upgrade to Pro`,
                description: `Upgrade to Pro`,
              })),
              (t[10] = e))
            : (e = t[10]),
            (s = e));
          break bb2;
        }
        case C.PRO: {
          let e;
          (t[11] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, X.jsx)(u, {
                id: `composer.mode.upgradeForMoreUsage`,
                defaultMessage: `Upgrade for more usage`,
                description: `Upgrade for more usage`,
              })),
              (t[11] = e))
            : (e = t[11]),
            (s = e));
        }
      }
      a = re(e);
    }
    ((t[5] = n), (t[6] = a), (t[7] = o), (t[8] = s));
  } else ((a = t[6]), (o = t[7]), (s = t[8]));
  if (o !== Symbol.for(`react.early_return_sentinel`)) return o;
  let c = a,
    l;
  t[12] === c
    ? (l = t[13])
    : ((l = (0, X.jsx)(I, { className: Z, href: c })),
      (t[12] = c),
      (t[13] = l));
  let d;
  t[14] !== i || t[15] !== c
    ? ((d = (e) => {
        if (i != null) {
          i(e, c);
          return;
        }
        K({ event: e, href: c, initiator: `open_in_browser_bridge` });
      }),
      (t[14] = i),
      (t[15] = c),
      (t[16] = d))
    : (d = t[16]);
  let f;
  return (
    t[17] !== r || t[18] !== c || t[19] !== l || t[20] !== d || t[21] !== s
      ? ((f = (0, X.jsx)(h.Item, {
          rightIcon: l,
          className: r,
          href: c,
          onClick: d,
          children: s,
        })),
        (t[17] = r),
        (t[18] = c),
        (t[19] = l),
        (t[20] = d),
        (t[21] = s),
        (t[22] = f))
      : (f = t[22]),
    f
  );
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = w()),
      l(),
      i(),
      f(),
      _(),
      d(),
      V(),
      oe(),
      b(),
      G(),
      z(),
      o(),
      ae(),
      ce(),
      te(),
      B(),
      M(),
      c(),
      r(),
      F(),
      E(),
      v(),
      ie(),
      (X = g()),
      (Z = `icon-xs shrink-0 opacity-75 group-focus:opacity-100 group-hover:opacity-100`),
      (Q = `https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan#h_8dd84c836b`));
  }))();
}
export { $ as n, ue as t };
//# sourceMappingURL=summary-6af802960146.js.map
