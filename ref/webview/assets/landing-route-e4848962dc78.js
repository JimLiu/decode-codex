import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  B5t as n,
  GDt as r,
  GJt as i,
  GS as a,
  JDt as o,
  KJt as s,
  KS as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  Q$ as p,
  US as m,
  WS as h,
  Y5t as g,
  YS as _,
  ZS as v,
  _7t as y,
  cfn as b,
  ckt as x,
  eC as S,
  eOt as C,
  eln as w,
  f7t as T,
  i7t as E,
  ikt as D,
  m7t as O,
  mkt as k,
  q$ as A,
  rOt as j,
  sfn as M,
  t1 as N,
  tC as P,
  y7t as F,
} from "./app-shared-122c56612a72.js";
import {
  $qt as I,
  $xt as L,
  BWt as R,
  D8t as z,
  Qqt as B,
  Qxt as V,
  aGt as H,
  eSt as U,
  eyn as W,
  nyn as G,
  tSt as ee,
} from "./app-initial-69cd8dbddec5.js";
import { n as te, t as ne } from "./access-artwork-4a1bd7b60e48.js";
import { n as K, t as re } from "./workspace-access-7392ca3251cb.js";
function ie(e) {
  let n = (0, q.c)(58),
    { open: r, state: i, onDismiss: a, onAction: o } = e,
    s;
  bb0: switch (i.type) {
    case `pro-region-unavailable`:
    case `plan-region-unavailable`: {
      let e;
      (n[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(u, {
            id: `orbit.eligibility.regionTitle`,
            defaultMessage: `Dots aren’t available in your region yet`,
            description: `Title explaining that dots are not yet available in this user's region. Dots is a common noun, capitalized here only because it starts the sentence.`,
          })),
          (n[0] = e))
        : (e = n[0]),
        (s = e));
      break bb0;
    }
    case `pro-plan-rollout`: {
      let e;
      (n[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(u, {
            id: `orbit.eligibility.rolloutTitle`,
            defaultMessage: `Dots aren't available on your plan yet`,
            description: `Title explaining that the user's Pro plan has not received dots access yet. Dots is a common noun, capitalized here only because it starts the sentence.`,
          })),
          (n[1] = e))
        : (e = n[1]),
        (s = e));
      break bb0;
    }
    case `upgrade`: {
      let e;
      (n[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(u, {
            id: `orbit.eligibility.upgradeTitle`,
            defaultMessage: `Dots require a Pro plan`,
            description: `Title explaining the Pro subscription requirement for dots. Dots is a common noun, capitalized here only because it starts the sentence.`,
          })),
          (n[2] = e))
        : (e = n[2]),
        (s = e));
      break bb0;
    }
    case `business-owner`:
    case `business-member`: {
      let e;
      (n[3] !== i.request || n[4] !== i.type
        ? ((e =
            i.type === `business-member` && i.request === `sent`
              ? (0, J.jsx)(u, {
                  id: `orbit.eligibility.premiumRequestSentTitle`,
                  defaultMessage: `Request sent`,
                  description: `Title confirming that a request for a Business Premium seat was submitted; approval may be immediate or pending`,
                })
              : (0, J.jsx)(u, {
                  id: `orbit.eligibility.businessTitle`,
                  defaultMessage: `Dots require a{br}Business Premium seat`,
                  description: `Title explaining the Business Premium seat requirement for dots. Dots is a common noun, capitalized here only because it starts the sentence; br starts a new line before Business Premium seat.`,
                  values: { br: (0, J.jsx)(`br`, {}, `br`) },
                })),
          (n[3] = i.request),
          (n[4] = i.type),
          (n[5] = e))
        : (e = n[5]),
        (s = e));
      break bb0;
    }
    case `workspace-unavailable`: {
      let e;
      (n[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(u, {
            id: `orbit.eligibility.workspaceTitle`,
            defaultMessage: `Dots aren’t available in your workspace yet`,
            description: `Title explaining that the current workspace cannot access dots. Dots is a common noun, capitalized here only because it starts the sentence.`,
          })),
          (n[6] = e))
        : (e = n[6]),
        (s = e));
    }
  }
  let c;
  bb1: switch (i.type) {
    case `pro-region-unavailable`: {
      let e;
      (n[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(u, {
            id: `orbit.eligibility.proRegionDescription`,
            defaultMessage: `Your Pro plan doesn't have access to dots yet. We’ll let you know when they become available.`,
            description: `Explains that a Pro subscriber in an unsupported region will be notified when dots become available. Use lowercase dots except at the start of a sentence.`,
          })),
          (n[7] = e))
        : (e = n[7]),
        (c = e));
      break bb1;
    }
    case `pro-plan-rollout`: {
      let e;
      (n[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(u, {
            id: `orbit.eligibility.rolloutDescription`,
            defaultMessage: `We are rolling out dots gradually. We’ll let you know when you have access.`,
            description: `Explains that dots access is rolling out gradually to the user's Pro plan and they will be notified when access is available. Use lowercase dots except at the start of a sentence.`,
          })),
          (n[8] = e))
        : (e = n[8]),
        (c = e));
      break bb1;
    }
    case `upgrade`: {
      let e;
      (n[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(u, {
            id: `orbit.eligibility.upgradeDescription.pro100Rollout`,
            defaultMessage: `Upgrade to Pro 100 to be eligible as access rolls out`,
            description: `Explains that upgrading to Pro 100 makes the user eligible for the gradual dots rollout, without promising immediate access. Pro 100 is a fixed plan name, not a price; preserve the number without a currency symbol.`,
          })),
          (n[9] = e))
        : (e = n[9]),
        (c = e));
      break bb1;
    }
    case `plan-region-unavailable`: {
      let e;
      (n[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(u, {
            id: `orbit.eligibility.planRegionDescription`,
            defaultMessage: `They’re also not available on your current plan`,
            description: `Explains the additional plan restriction when dots are unavailable in the user’s region; do not offer an upgrade in this state`,
          })),
          (n[10] = e))
        : (e = n[10]),
        (c = e));
      break bb1;
    }
    case `business-owner`: {
      let e;
      (n[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(u, {
            id: `orbit.eligibility.businessOwnerDescription`,
            defaultMessage: `You’re on a Standard seat. Upgrade to Business Premium to access dots.`,
            description: `Guidance for a Business workspace owner who can manage seats to upgrade their Standard seat to Business Premium for dots`,
          })),
          (n[11] = e))
        : (e = n[11]),
        (c = e));
      break bb1;
    }
    case `business-member`:
      if (i.request === `sent`) {
        let e;
        (n[12] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, J.jsx)(u, {
              id: `orbit.eligibility.premiumRequestSentDescription`,
              defaultMessage: `Your request for a Premium seat was sent`,
              description: `Confirms submission of a Business Premium seat request without claiming that it is still pending or has already been approved`,
            })),
            (n[12] = e))
          : (e = n[12]),
          (c = e));
      } else if (i.request != null) {
        let e;
        (n[13] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, J.jsx)(u, {
              id: `orbit.eligibility.businessMemberRequestDescription`,
              defaultMessage: `You’re on a Standard seat. Send a request to your workspace owner to upgrade to Premium.`,
              description: `Guidance for a Business workspace member to use the request button to ask their workspace owner to upgrade their Standard seat to Business Premium`,
            })),
            (n[13] = e))
          : (e = n[13]),
          (c = e));
      } else {
        let e;
        (n[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, J.jsx)(u, {
              id: `orbit.eligibility.businessMemberDescription`,
              defaultMessage: `You’re on a Standard seat. Ask your workspace owner about a Business Premium seat.`,
              description: `Guidance for a Business workspace member who cannot manage seats to ask their owner about Business Premium`,
            })),
            (n[14] = e))
          : (e = n[14]),
          (c = e));
      }
      break bb1;
    case `workspace-unavailable`: {
      let e;
      (n[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(u, {
            id: `orbit.eligibility.workspaceUnavailableContactAdminDescription`,
            defaultMessage: `Talk to your admin for more information`,
            description: `Guidance to contact the workspace administrator for more information when dots are unavailable in the current workspace`,
          })),
          (n[15] = e))
        : (e = n[15]),
        (c = e));
    }
  }
  let d;
  n[16] === a
    ? (d = n[17])
    : ((d = (e) => {
        e || a();
      }),
      (n[16] = a),
      (n[17] = d));
  let f;
  n[18] === o
    ? (f = n[19])
    : ((f = (e) => {
        (e.preventDefault(), o());
      }),
      (n[18] = o),
      (n[19] = f));
  let p;
  n[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, J.jsx)(`div`, {
        className: `w-full max-w-xs`,
        children: (0, J.jsx)(ne, {}),
      })),
      (n[20] = p))
    : (p = n[20]);
  let h;
  n[21] === s
    ? (h = n[22])
    : ((h = (0, J.jsx)(S, { variant: `expressiveBeacon`, children: s })),
      (n[21] = s),
      (n[22] = h));
  let g;
  n[23] === c
    ? (g = n[24])
    : ((g = (0, J.jsx)(t, {
        className: `text-sm leading-5 text-default`,
        children: c,
      })),
      (n[23] = c),
      (n[24] = g));
  let _;
  n[25] !== h || n[26] !== g
    ? ((_ = (0, J.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [h, g],
      })),
      (n[25] = h),
      (n[26] = g),
      (n[27] = _))
    : (_ = n[27]);
  let y = i.type === `business-member` && i.request === `pending`,
    b = i.type === `business-member` && i.request === `pending`,
    x;
  n[28] === i.type
    ? (x = n[29])
    : ((x =
        i.type === `upgrade` &&
        (0, J.jsx)(u, {
          id: `orbit.eligibility.upgradeAction`,
          defaultMessage: `Upgrade to Pro`,
          description: `Button to begin upgrading to Pro for dots access`,
        })),
      (n[28] = i.type),
      (n[29] = x));
  let C;
  n[30] === i.type
    ? (C = n[31])
    : ((C =
        i.type === `business-owner` &&
        (0, J.jsx)(u, {
          id: `orbit.eligibility.manageSeatsAction`,
          defaultMessage: `Manage seats`,
          description: `Button for a Business workspace owner to manage seats`,
        })),
      (n[30] = i.type),
      (n[31] = C));
  let w;
  n[32] !== i.request || n[33] !== i.type
    ? ((w =
        i.type === `business-member` &&
        (i.request === `ready` || i.request === `pending`) &&
        (0, J.jsx)(u, {
          id: `orbit.eligibility.requestPremiumAction`,
          defaultMessage: `Request a Premium seat`,
          description: `Button for a Standard Business member to send a Premium seat request to their workspace owner or admin`,
        })),
      (n[32] = i.request),
      (n[33] = i.type),
      (n[34] = w))
    : (w = n[34]);
  let T;
  n[35] !== i.request || n[36] !== i.type
    ? ((T =
        ((i.type === `business-member` &&
          (i.request == null || i.request === `sent`)) ||
          i.type === `workspace-unavailable`) &&
        (0, J.jsx)(u, {
          id: `orbit.eligibility.doneAction`,
          defaultMessage: `Done`,
          description: `Button to dismiss the explanation of why dots are unavailable in a workspace`,
        })),
      (n[35] = i.request),
      (n[36] = i.type),
      (n[37] = T))
    : (T = n[37]);
  let E;
  n[38] === i.type
    ? (E = n[39])
    : ((E =
        (i.type === `pro-region-unavailable` ||
          i.type === `pro-plan-rollout` ||
          i.type === `plan-region-unavailable`) &&
        (0, J.jsx)(u, {
          id: `orbit.eligibility.gotItAction`,
          defaultMessage: `Got it`,
          description: `Button to dismiss the explanation of why dots are unavailable for a personal account`,
        })),
      (n[38] = i.type),
      (n[39] = E));
  let D;
  n[40] !== C ||
  n[41] !== w ||
  n[42] !== T ||
  n[43] !== E ||
  n[44] !== y ||
  n[45] !== b ||
  n[46] !== x
    ? ((D = (0, J.jsxs)(l, {
        color: `primary`,
        size: `dialogAction`,
        type: `submit`,
        disabled: y,
        loading: b,
        children: [x, C, w, T, E],
      })),
      (n[40] = C),
      (n[41] = w),
      (n[42] = T),
      (n[43] = E),
      (n[44] = y),
      (n[45] = b),
      (n[46] = x),
      (n[47] = D))
    : (D = n[47]);
  let O;
  n[48] !== D || n[49] !== _
    ? ((O = (0, J.jsxs)(`div`, {
        className: `flex flex-col items-center gap-6 bg-surface-card p-6 text-center select-none`,
        children: [p, _, D],
      })),
      (n[48] = D),
      (n[49] = _),
      (n[50] = O))
    : (O = n[50]);
  let k;
  n[51] !== O || n[52] !== f
    ? ((k = (0, J.jsx)(m, {
        as: `form`,
        size: `viewport`,
        variant: `chatgpt`,
        onSubmit: f,
        children: O,
      })),
      (n[51] = O),
      (n[52] = f),
      (n[53] = k))
    : (k = n[53]);
  let A;
  return (
    n[54] !== r || n[55] !== d || n[56] !== k
      ? ((A = (0, J.jsx)(v, {
          open: r,
          size: `beacon`,
          variant: `promotional`,
          onOpenChange: d,
          children: k,
        })),
        (n[54] = r),
        (n[55] = d),
        (n[56] = k),
        (n[57] = A))
      : (A = n[57]),
    A
  );
}
var q, J;
function Y() {
  return (Y = e(() => {
    ((q = M()), d(), f(), P(), _(), te(), (J = w()));
  }))();
}
function ae() {
  let e = (0, X.c)(42),
    t = O(i),
    r = E(),
    s = F(D),
    d = F(x),
    [f, g] = (0, Z.useState)(null),
    _;
  e[0] !== s || e[1] !== d
    ? ((_ = s != null && d != null ? { accountId: s, userId: d } : null),
      (e[0] = s),
      (e[1] = d),
      (e[2] = _))
    : (_ = e[2]);
  let b = _,
    w = y(U, b),
    T = f?.accountId === s && f?.userId === d,
    { data: k, status: j, refetch: M } = y(C, s),
    N = F(K),
    P = s == null ? void 0 : k?.accounts[s]?.account;
  if (s == null || j === `pending`) {
    let t;
    return (
      e[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Q.jsx)(B, {})), (e[3] = t))
        : (t = e[3]),
      t
    );
  }
  if (
    j === `error` ||
    P?.tbo_config?.tbo_available == null ||
    P.structure == null ||
    P.plan_type == null
  ) {
    let t;
    e[4] === r
      ? (t = e[5])
      : ((t = (e) => {
          e || r(`/`, { replace: !0 });
        }),
        (e[4] = r),
        (e[5] = t));
    let n;
    e[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Q.jsx)(c, {
          children: (0, Q.jsx)(a, {
            title: (0, Q.jsx)(S, {
              children: (0, Q.jsx)(u, {
                id: `orbit.landing.loadError`,
                defaultMessage: `We couldn’t check your access to dots`,
                description: `Recoverable error loading account eligibility for dots. Use lowercase dots except at the start of a sentence.`,
              }),
            }),
          }),
        })),
        (e[6] = n))
      : (n = e[6]);
    let i;
    e[7] === M
      ? (i = e[8])
      : ((i = () => {
          M();
        }),
        (e[7] = M),
        (e[8] = i));
    let o;
    e[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((o = (0, Q.jsx)(u, {
          id: `orbit.landing.retry`,
          defaultMessage: `Try again`,
          description: `Retry loading account eligibility for dots`,
        })),
        (e[9] = o))
      : (o = e[9]);
    let s;
    e[10] === i
      ? (s = e[11])
      : ((s = (0, Q.jsxs)(m, {
          children: [
            n,
            (0, Q.jsx)(c, {
              children: (0, Q.jsx)(h, {
                children: (0, Q.jsx)(l, { onClick: i, children: o }),
              }),
            }),
          ],
        })),
        (e[10] = i),
        (e[11] = s));
    let d;
    return (
      e[12] !== t || e[13] !== s
        ? ((d = (0, Q.jsx)(v, { open: !0, onOpenChange: t, children: s })),
          (e[12] = t),
          (e[13] = s),
          (e[14] = d))
        : (d = e[14]),
      d
    );
  }
  if (z() || P.tbo_config.tbo_available) {
    let t;
    return (
      e[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Q.jsx)(n, { to: p, replace: !0 })), (e[15] = t))
        : (t = e[15]),
      t
    );
  }
  let I;
  e[16] !== P.is_trial ||
  e[17] !== P.is_view_only ||
  e[18] !== P.plan_type ||
  e[19] !== P.structure ||
  e[20] !== P.subscription_seat_pools_enabled ||
  e[21] !== s ||
  e[22] !== k?.accounts ||
  e[23] !== b ||
  e[24] !== w ||
  e[25] !== T ||
  e[26] !== N
    ? ((I =
        P.structure === `personal`
          ? P.plan_type === `prolite`
            ? { type: `pro-plan-rollout` }
            : [`pro`, `promax`].includes(P.plan_type)
              ? { type: `pro-region-unavailable` }
              : { type: `upgrade` }
          : {
              type:
                N === `business-owner` || N === `business-member`
                  ? N
                  : `workspace-unavailable`,
            }),
      I.type === `business-member` &&
        P.is_trial !== !0 &&
        P.is_view_only !== !0 &&
        P.subscription_seat_pools_enabled === !0 &&
        k?.accounts[s]?.features?.includes(`self_serve_business_prolite`) ===
          !0 &&
        b != null &&
        V() &&
        (I = T
          ? { ...I, request: `sent` }
          : { ...I, request: w ? `pending` : `ready` }),
      (e[16] = P.is_trial),
      (e[17] = P.is_view_only),
      (e[18] = P.plan_type),
      (e[19] = P.structure),
      (e[20] = P.subscription_seat_pools_enabled),
      (e[21] = s),
      (e[22] = k?.accounts),
      (e[23] = b),
      (e[24] = w),
      (e[25] = T),
      (e[26] = N),
      (e[27] = I))
    : (I = e[27]);
  let L;
  e[28] === r
    ? (L = e[29])
    : ((L = () => {
        r(`/`, { replace: !0 });
      }),
      (e[28] = r),
      (e[29] = L));
  let H;
  e[30] !== s ||
  e[31] !== k ||
  e[32] !== r ||
  e[33] !== b ||
  e[34] !== t ||
  e[35] !== I ||
  e[36] !== d
    ? ((H = () => {
        if (t.get(D) === s) {
          if (I.type === `upgrade`)
            r(`${A}?cta_tab=personal&highlight_plan=pro#pricing`);
          else if (I.type === `business-owner`) {
            if (t.get(K) !== `business-owner`) return;
            let e = new URL(`/admin/members`, R);
            (e.searchParams.set(`account_id`, s),
              e.searchParams.set(`manage_seats`, s),
              G({
                href: e.toString(),
                initiator: `open_in_browser_bridge`,
                openTarget: `external-browser`,
              }));
          } else if (
            I.type === `business-member` &&
            I.request != null &&
            I.request !== `sent`
          ) {
            if (
              b == null ||
              t.get(x) !== d ||
              t.get(K) !== `business-member` ||
              t.get(C, s).data !== k
            )
              return;
            ee(t, b).then(async (e) => {
              let n = () => t.get(D) === s && t.get(x) === d;
              e &&
                n() &&
                (g(b),
                await o(`accounts-check`),
                n() &&
                  (await Promise.all([
                    t.query.invalidate(C, s),
                    t.queryClient.invalidateQueries({
                      queryKey: [`accounts`, `check`],
                    }),
                  ])));
            });
          } else r(`/`, { replace: !0 });
        }
      }),
      (e[30] = s),
      (e[31] = k),
      (e[32] = r),
      (e[33] = b),
      (e[34] = t),
      (e[35] = I),
      (e[36] = d),
      (e[37] = H))
    : (H = e[37]);
  let W;
  return (
    e[38] !== I || e[39] !== L || e[40] !== H
      ? ((W = (0, Q.jsx)(ie, {
          open: !0,
          state: I,
          onDismiss: L,
          onAction: H,
        })),
        (e[38] = I),
        (e[39] = L),
        (e[40] = H),
        (e[41] = W))
      : (W = e[41]),
    W
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = M()),
      T(),
      (Z = b()),
      d(),
      g(),
      r(),
      j(),
      k(),
      H(),
      f(),
      P(),
      _(),
      W(),
      L(),
      I(),
      s(),
      Y(),
      N(),
      re(),
      (Q = w()));
  }))();
}
$();
export { ae as DotsLandingRoute };
//# sourceMappingURL=landing-route-e4848962dc78.js.map
