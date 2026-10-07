import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FG as t,
  HMt as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  PG as s,
  ZS as c,
  _7t as l,
  eOt as u,
  eln as d,
  f7t as f,
  qMt as p,
  rOt as m,
  sfn as h,
  tC as g,
} from "./app-shared-122c56612a72.js";
import {
  FWt as _,
  PWt as v,
  jWt as y,
  jX as b,
  kX as x,
} from "./app-initial-69cd8dbddec5.js";
import { t as S } from "./pricing-page-defaults-6209cf1c5c44.js";
import { n as C, t as w } from "./introduction-content-bf0b367c1c7a.js";
function T(e) {
  let n = (0, E.c)(35),
    { onClose: a, onUpgrade: o } = e,
    { accountId: s, userId: d } = t(),
    f;
  n[0] !== s || n[1] !== d
    ? ((f = { accountId: s, userId: d }), (n[0] = s), (n[1] = d), (n[2] = f))
    : (f = n[2]);
  let { data: m, isLoading: h } = l(x, f),
    g = p(),
    v;
  n[3] === g
    ? (v = n[4])
    : ((v = _(g, `tpp work toggle upsell`)), (n[3] = g), (n[4] = v));
  let b = v,
    S = b && s != null,
    C;
  n[5] === S ? (C = n[6]) : ((C = { enabled: S }), (n[5] = S), (n[6] = C));
  let { data: T, isLoading: O } = l(u, s, C),
    k = h || O,
    A;
  n[7] !== s ||
  n[8] !== T?.accounts ||
  n[9] !== k ||
  n[10] !== b ||
  n[11] !== g ||
  n[12] !== m?.email_domain_type
    ? ((A =
        m?.email_domain_type === `professional` ||
        m?.email_domain_type === `government` ||
        m?.email_domain_type === `unknown`
          ? `business`
          : `personal`),
      (n[7] = s),
      (n[8] = T?.accounts),
      (n[9] = k),
      (n[10] = b),
      (n[11] = g),
      (n[12] = m?.email_domain_type),
      (n[13] = A))
    : (A = n[13]);
  let j = s == null ? void 0 : T?.accounts[s]?.eligible_promo_campaigns?.plus,
    M;
  n[14] !== A || n[15] !== j || n[16] !== b || n[17] !== g
    ? ((M =
        b && A === `personal` && j != null
          ? y(`free`, { plus: j }, g, `tpp work toggle upsell`, {
              disableExposureLog: !0,
            })
          : null),
      (n[14] = A),
      (n[15] = j),
      (n[16] = b),
      (n[17] = g),
      (n[18] = M))
    : (M = n[18]);
  let N = M,
    P =
      N?.targetPlan === `plus` && N.promoCampaignId != null && !N.isSpecialOffer
        ? N.promoCampaignId
        : void 0,
    F;
  n[19] === a
    ? (F = n[20])
    : ((F = (e) => {
        e || a();
      }),
      (n[19] = a),
      (n[20] = F));
  let I;
  n[21] !== s ||
  n[22] !== A ||
  n[23] !== k ||
  n[24] !== a ||
  n[25] !== o ||
  n[26] !== P ||
  n[27] !== b ||
  n[28] !== d
    ? ((I =
        b && !k
          ? (0, D.jsx)(r, {
              type: `button`,
              color: `upgrade`,
              className: `min-h-10.5 min-w-[142px] justify-center`,
              size: `medium`,
              onClick: (e) => {
                (a(),
                  o(e, {
                    accountId: s,
                    defaultTab: A,
                    promoCampaignId: P,
                    userId: d,
                  }));
              },
              children:
                P == null
                  ? (0, D.jsx)(i, {
                      id: `chatgpt.tpp.upsell_nux.unlock_with_plan.button.label`,
                      defaultMessage: `Unlock with {planName}`,
                      description: `Primary button in the ChatGPT Work preview upgrade modal for eligible Free users. Selecting it opens the highlighted paid-plan pricing flow. Placeholder {planName} is the ChatGPT plan name, either 'Plus' or 'Business'; keep the plan name unchanged. Short button label.`,
                      values: {
                        planName: A === `business` ? `Business` : `Plus`,
                      },
                    })
                  : (0, D.jsx)(i, {
                      id: `chatgpt.tpp.upsell_nux.work_free_trial.button.label`,
                      defaultMessage: `Try Work free`,
                      description: `Primary button in the ChatGPT Work introduction modal for a selected account eligible for a free trial. Selecting it opens the matching trial-aware pricing flow. Keep Work, the product mode name, in English and unchanged.`,
                    }),
            })
          : null),
      (n[21] = s),
      (n[22] = A),
      (n[23] = k),
      (n[24] = a),
      (n[25] = o),
      (n[26] = P),
      (n[27] = b),
      (n[28] = d),
      (n[29] = I))
    : (I = n[29]);
  let L;
  n[30] === I
    ? (L = n[31])
    : ((L = (0, D.jsx)(w, {
        learnMoreHref: `https://chatgpt.com/work/about/`,
        action: I,
      })),
      (n[30] = I),
      (n[31] = L));
  let R;
  return (
    n[32] !== F || n[33] !== L
      ? ((R = (0, D.jsx)(c, {
          open: !0,
          variant: `promotional`,
          unstyledContent: !0,
          contentClassName: `flex h-110 max-h-[calc(100dvh-3rem)] w-[min(520px,92vw)] flex-col overflow-y-auto rounded-[20px] bg-surface text-default shadow-lg`,
          dialogCloseClassName: `top-5 right-5 text-tertiary`,
          onOpenChange: F,
          children: L,
        })),
        (n[32] = F),
        (n[33] = L),
        (n[34] = R))
      : (R = n[34]),
    R
  );
}
var E, D;
function O() {
  return (O = e(() => {
    ((E = h()),
      f(),
      a(),
      m(),
      s(),
      b(),
      o(),
      g(),
      v(),
      S(),
      n(),
      C(),
      (D = d()));
  }))();
}
O();
export { T as WorkModeUpsellModal };
//# sourceMappingURL=upsell-modal-a98d93035d20.js.map
