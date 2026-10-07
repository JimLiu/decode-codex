import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  Bg as r,
  Ey as i,
  Fy as a,
  GJt as o,
  GS as ee,
  KJt as s,
  KS as c,
  ME as te,
  Nin as l,
  Ny as ne,
  Oin as u,
  PE as re,
  QJt as ie,
  Qjt as ae,
  Rin as oe,
  Ty as se,
  UPt as d,
  US as ce,
  WS as le,
  YPt as ue,
  YS as f,
  ZJt as p,
  ZRt as m,
  ZS as de,
  Zjt as h,
  ajt as fe,
  cfn as g,
  cjt as _,
  dYt as pe,
  eC as me,
  eln as v,
  f7t as y,
  jjt as b,
  kjt as he,
  m7t as ge,
  sfn as x,
  tC as _e,
  uYt as S,
  zg as C,
} from "./app-shared-122c56612a72.js";
import {
  DCn as ve,
  ECn as ye,
  KLn as be,
  OCn as w,
  OCt as xe,
  TCn as Se,
  YLn as T,
  _on as E,
  von as Ce,
  wCn as we,
} from "./app-initial-69cd8dbddec5.js";
import { n as D, t as Te } from "./format-amount-47b203c896a5.js";
import { n as O, r as Ee } from "./queries-89fe9d2a29ee.js";
import { n as k, t as De } from "./query-error-5f98ec41192d.js";
import { n as Oe, r as ke, t as A } from "./events-de7970a1deef.js";
import { i as j } from "./queries-8d4ea6590a83.js";
import { r as M, t as Ae } from "./status-b81aa4e07c7c.js";
function je(e) {
  let i = (0, Me.c)(87),
    { account: a, accountId: s, onClose: u, onRenewed: re } = e,
    d = ge(o),
    f = oe(),
    p = r(),
    m = (0, N.useRef)(!1),
    h;
  i[0] !== u || i[1] !== d
    ? ((h = () => {
        (m.current &&
          ((m.current = !1),
          ke(d, {
            name: `chatgpt_toggle_plan_management_modal`,
            metadata: { isOpen: !1 },
          })),
          u());
      }),
      (i[0] = u),
      (i[1] = d),
      (i[2] = h))
    : (h = i[2]);
  let g = h,
    _;
  i[3] === s ? (_ = i[4]) : ((_ = xe(s)), (i[3] = s), (i[4] = _));
  let {
      data: v,
      error: y,
      errorUpdatedAt: b,
      isError: x,
      isPending: _e,
      isFetching: S,
      refetch: C,
    } = pe(_),
    w = (0, N.useRef)(null),
    T;
  i[5] !== s || i[6] !== x || i[7] !== d || i[8] !== y || i[9] !== b
    ? ((T = () => {
        if (
          !x ||
          ae(y) ||
          (y instanceof he && y.errorKind === `network`) ||
          (w.current?.accountId === s && w.current.updatedAt === b)
        )
          return;
        w.current = { accountId: s, updatedAt: b };
        let e = d.get(Ce) === `codex` ? `codex` : d.get(be);
        t(d, ye, {
          format: we.CHATGPT_USER_FACING_ERROR_FORMAT_INLINE,
          severity: Se.CHATGPT_USER_FACING_ERROR_SEVERITY_ERROR,
          surface:
            e == null
              ? void 0
              : {
                  chat: ve.CHATGPT_USER_FACING_ERROR_SURFACE_CHATGPT,
                  work: ve.CHATGPT_USER_FACING_ERROR_SURFACE_WORK,
                  codex: ve.CHATGPT_USER_FACING_ERROR_SURFACE_CODEX,
                }[e],
          presentationId: `subscription_data`,
          canRetry: !0,
        });
      }),
      (i[5] = s),
      (i[6] = x),
      (i[7] = d),
      (i[8] = y),
      (i[9] = b),
      (i[10] = T))
    : (T = i[10]);
  let E = (0, N.useEffectEvent)(T),
    D;
  i[11] === E
    ? (D = i[12])
    : ((D = () => {
        E();
      }),
      (i[11] = E),
      (i[12] = D));
  let O;
  (i[13] !== s || i[14] !== x || i[15] !== b
    ? ((O = [s, x, b]), (i[13] = s), (i[14] = x), (i[15] = b), (i[16] = O))
    : (O = i[16]),
    (0, N.useEffect)(D, O));
  let k = v?.plan_type,
    A = v?.entitlement ?? (k === a.account.plan_type ? a.entitlement : void 0),
    j;
  i[17] === s
    ? (j = i[18])
    : ((j = {
        queryKey: [`consumer-billing`, s, `renewal-preview`],
        queryFn: (e) => {
          let { signal: t } = e;
          return fe.safeGet(`/subscriptions/renew/preview`, {
            parameters: { query: { account_id: s } },
            signal: t,
          });
        },
        staleTime: 0,
        retry: !1,
      }),
      (i[17] = s),
      (i[18] = j));
  let { data: M, isError: je, isFetching: Ne, refetch: Pe } = pe(j),
    F;
  i[19] === s
    ? (F = i[20])
    : ((F = () =>
        fe.safePost(`/subscriptions/renew`, {
          requestBody: { account_id: s },
        })),
      (i[19] = s),
      (i[20] = F));
  let I;
  i[21] !== p || i[22] !== d
    ? ((I = (e) => {
        p() && Oe(d, e);
      }),
      (i[21] = p),
      (i[22] = d),
      (i[23] = I))
    : (I = i[23]);
  let {
      mutate: Fe,
      isPending: L,
      isError: Ie,
    } = ie({
      mutationFn: F,
      onSuccess: async () => {
        (await Ee(d, s),
          p() &&
            (d.get(ue).success(
              R == null
                ? f.formatMessage({
                    id: `settings.consumerBilling.renewalSucceeded`,
                    defaultMessage: `Your subscription has been renewed`,
                    description: `Success notification after the server confirms that automatic renewal has been restored for a personal subscription.`,
                  })
                : f.formatMessage(
                    {
                      id: `settings.consumerBilling.renewalSucceededWithDate`,
                      defaultMessage: `Your subscription has been renewed. Your subscription will auto-renew on {renewalDate}.`,
                      description: `Success notification after restoring subscription renewal; renewalDate is the actual next automatic billing date shown in the confirmation.`,
                    },
                    { renewalDate: R },
                  ),
            ),
            k != null &&
              ke(d, {
                name: `chatgpt_renew_plan_success`,
                metadata: { planType: k },
              }),
            re?.(),
            g()));
      },
      onError: I,
    }),
    Le =
      A?.cancels_at != null &&
      A.renews_at != null &&
      Date.parse(A.cancels_at) > Date.parse(A.renews_at)
        ? A.cancels_at
        : (M?.renewal_date ?? A?.renews_at),
    R =
      Le == null
        ? null
        : f.formatDate(Le, { year: `numeric`, month: `short`, day: `numeric` }),
    Re = v?.scheduled_billing_period ?? v?.billing_period ?? A?.billing_period,
    z = v != null && M != null && !Ne && !je && !_e && !S && !x && !L,
    B;
  if (je || x || (!_e && v == null)) {
    let e;
    (i[24] !== Pe || i[25] !== C
      ? ((e = (0, P.jsx)(De, {
          onRetry: () => {
            (Pe(), C());
          },
        })),
        (i[24] = Pe),
        (i[25] = C),
        (i[26] = e))
      : (e = i[26]),
      (B = e));
  } else if (M == null || v == null || S) {
    let e;
    (i[27] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, P.jsx)(`p`, {
          role: `status`,
          children: (0, P.jsx)(l, {
            id: `settings.consumerBilling.renewalLoading`,
            defaultMessage: `Checking your billing details…`,
            description: `Loading state while the renewal confirmation retrieves the actual subscription price from the server.`,
          }),
        })),
        (i[27] = e))
      : (e = i[27]),
      (B = e));
  } else {
    let e;
    i[28] === v.plan_type
      ? (e = i[29])
      : ((e = (0, P.jsx)(Ae, { plan: v.plan_type })),
        (i[28] = v.plan_type),
        (i[29] = e));
    let t;
    i[30] === R
      ? (t = i[31])
      : ((t =
          R == null
            ? null
            : (0, P.jsx)(l, {
                id: `settings.consumerBilling.renewalBillingStart`,
                defaultMessage: `Billing will auto-renew on {date}`,
                description: `Date beneath the plan name in the renewal confirmation. date is the localized next automatic billing date.`,
                values: { date: R },
              })),
        (i[30] = R),
        (i[31] = t));
    let n;
    i[32] === M.currency
      ? (n = i[33])
      : ((n = M.currency.toUpperCase()), (i[32] = M.currency), (i[33] = n));
    let r;
    i[34] !== f || i[35] !== M.amount_due.amount || i[36] !== M.currency
      ? ((r = Te(f, M.amount_due.amount, M.currency)),
        (i[34] = f),
        (i[35] = M.amount_due.amount),
        (i[36] = M.currency),
        (i[37] = r))
      : (r = i[37]);
    let a;
    i[38] !== Re || i[39] !== n || i[40] !== r
      ? ((a = (0, P.jsx)(l, {
          id: `settings.consumerBilling.renewalPrice`,
          defaultMessage: `{currency} {price}/{period, select, yearly {year} other {month}}`,
          description: `Server-verified recurring price in the renewal confirmation. currency is its ISO code, price is the localized amount including the currency symbol, and period chooses year or month.`,
          values: { currency: n, price: r, period: Re },
        })),
        (i[38] = Re),
        (i[39] = n),
        (i[40] = r),
        (i[41] = a))
      : (a = i[41]);
    let o;
    (i[42] !== t || i[43] !== a || i[44] !== e
      ? ((o = (0, P.jsx)(se, {
          children: (0, P.jsx)(ne, { label: e, description: t, control: a }),
        })),
        (i[42] = t),
        (i[43] = a),
        (i[44] = e),
        (i[45] = o))
      : (o = i[45]),
      (B = o));
  }
  let V;
  i[46] === d
    ? (V = i[47])
    : ((V = {
        onOpenAutoFocus: () => {
          m.current ||
            ((m.current = !0),
            ke(d, {
              name: `chatgpt_toggle_plan_management_modal`,
              metadata: { isOpen: !0 },
            }));
        },
      }),
      (i[46] = d),
      (i[47] = V));
  let ze = !L,
    H;
  i[48] !== g || i[49] !== L
    ? ((H = (e) => {
        !e && !L && g();
      }),
      (i[48] = g),
      (i[49] = L),
      (i[50] = H))
    : (H = i[50]);
  let U;
  i[51] !== z || i[52] !== Fe
    ? ((U = (e) => {
        (e.preventDefault(), z && Fe());
      }),
      (i[51] = z),
      (i[52] = Fe),
      (i[53] = U))
    : (U = i[53]);
  let W;
  i[54] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, P.jsx)(me, {
        children: (0, P.jsx)(l, {
          id: `settings.consumerBilling.renewalTitle`,
          defaultMessage: `Confirm plan changes`,
          description: `Title of the dialog confirming restoration of a canceled personal subscription's automatic renewal.`,
        }),
      })),
      (i[54] = W))
    : (W = i[54]);
  let G;
  i[55] !== R || i[56] !== S || i[57] !== k
    ? ((G =
        R == null || k == null || S
          ? null
          : (0, P.jsx)(n, {
              children: (0, P.jsx)(l, {
                id: `settings.consumerBilling.renewalDescription.numberedTiers`,
                defaultMessage: `Your current {plan, select, go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}} subscription will auto-renew on {date}`,
                description: `Renewal confirmation dialog explanation. plan is the current paid personal plan type; the Pro tier names are Pro 100, Pro 200, and Pro 500. date is the localized date when automatic renewal resumes. The numbers in Pro plan names are fixed SKU names, not localized prices.`,
                values: { plan: k, date: R },
              }),
            })),
      (i[55] = R),
      (i[56] = S),
      (i[57] = k),
      (i[58] = G))
    : (G = i[58]);
  let K;
  i[59] === G
    ? (K = i[60])
    : ((K = (0, P.jsx)(c, {
        children: (0, P.jsx)(ee, { title: W, subtitle: G }),
      })),
      (i[59] = G),
      (i[60] = K));
  let q;
  i[61] === B
    ? (q = i[62])
    : ((q = (0, P.jsx)(c, { children: B })), (i[61] = B), (i[62] = q));
  let J;
  i[63] === Ie
    ? (J = i[64])
    : ((J = Ie
        ? (0, P.jsx)(c, {
            children: (0, P.jsx)(`p`, {
              role: `alert`,
              children: (0, P.jsx)(l, {
                id: `settings.consumerBilling.renewalError`,
                defaultMessage: `There was a problem updating your subscription`,
                description: `Error shown after a personal subscription renewal request fails. The dialog stays open so the subscriber can review or retry.`,
              }),
            }),
          })
        : null),
      (i[63] = Ie),
      (i[64] = J));
  let Be;
  i[65] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Be = (0, P.jsx)(l, {
        id: `settings.consumerBilling.renewalCancel`,
        defaultMessage: `Cancel`,
        description: `Closes the subscription renewal confirmation without restoring renewal.`,
      })),
      (i[65] = Be))
    : (Be = i[65]);
  let Y;
  i[66] !== g || i[67] !== L
    ? ((Y = (0, P.jsx)(te, {
        color: `secondary`,
        type: `button`,
        disabled: L,
        onClick: g,
        children: Be,
      })),
      (i[66] = g),
      (i[67] = L),
      (i[68] = Y))
    : (Y = i[68]);
  let Ve = !z,
    He;
  i[69] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((He = (0, P.jsx)(l, {
        id: `settings.consumerBilling.renewalConfirm`,
        defaultMessage: `Confirm`,
        description: `Confirms the reviewed recurring price and restores automatic renewal for the existing personal subscription.`,
      })),
      (i[69] = He))
    : (He = i[69]);
  let X;
  i[70] !== L || i[71] !== Ve
    ? ((X = (0, P.jsx)(te, {
        color: `primary`,
        type: `submit`,
        disabled: Ve,
        loading: L,
        children: He,
      })),
      (i[70] = L),
      (i[71] = Ve),
      (i[72] = X))
    : (X = i[72]);
  let Z;
  i[73] !== Y || i[74] !== X
    ? ((Z = (0, P.jsx)(c, { children: (0, P.jsxs)(le, { children: [Y, X] }) })),
      (i[73] = Y),
      (i[74] = X),
      (i[75] = Z))
    : (Z = i[75]);
  let Q;
  i[76] !== U || i[77] !== K || i[78] !== q || i[79] !== J || i[80] !== Z
    ? ((Q = (0, P.jsxs)(ce, {
        as: `form`,
        onSubmit: U,
        children: [K, q, J, Z],
      })),
      (i[76] = U),
      (i[77] = K),
      (i[78] = q),
      (i[79] = J),
      (i[80] = Z),
      (i[81] = Q))
    : (Q = i[81]);
  let $;
  return (
    i[82] !== ze || i[83] !== H || i[84] !== Q || i[85] !== V
      ? (($ = (0, P.jsx)(de, {
          open: !0,
          contentProps: V,
          showDialogClose: ze,
          onOpenChange: H,
          children: Q,
        })),
        (i[82] = ze),
        (i[83] = H),
        (i[84] = Q),
        (i[85] = V),
        (i[86] = $))
      : ($ = i[86]),
    $
  );
}
var Me, N, P;
function Ne() {
  return (Ne = e(() => {
    ((Me = x()),
      w(),
      p(),
      S(),
      y(),
      (N = g()),
      u(),
      h(),
      T(),
      re(),
      _e(),
      f(),
      d(),
      m(),
      s(),
      a(),
      i(),
      E(),
      _(),
      C(),
      b(),
      D(),
      O(),
      k(),
      A(),
      j(),
      M(),
      (P = v()));
  }))();
}
export { Ne as n, je as t };
//# sourceMappingURL=renewal-dialog-b948b71db56a.js.map
