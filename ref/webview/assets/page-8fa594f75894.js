import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  B5 as n,
  Bvt as r,
  FG as i,
  GJt as a,
  Gvt as o,
  HMt as s,
  Hcn as c,
  KJt as l,
  KMt as u,
  ME as d,
  Nin as f,
  Oin as p,
  PE as m,
  PG as h,
  QT as g,
  R5t as _,
  Rin as v,
  Ry as y,
  Ucn as b,
  WMt as ee,
  XT as x,
  Y5t as S,
  ZRt as C,
  bT as te,
  cfn as w,
  dYt as T,
  eln as E,
  f7t as ne,
  i7t as re,
  jjt as D,
  kjt as ie,
  m7t as ae,
  n7t as oe,
  q3 as se,
  q7 as ce,
  sfn as O,
  t7t as le,
  uYt as ue,
  vtt as k,
  xT as A,
  zy as de,
} from "./app-shared-122c56612a72.js";
import {
  $qt as j,
  B0t as fe,
  GPt as pe,
  Qqt as M,
  UNt as me,
  V0t as he,
  Yln as ge,
  jX as _e,
  kX as ve,
  qln as ye,
} from "./app-initial-69cd8dbddec5.js";
import { f as be, l as xe, s as Se } from "./workspace-f4d3d9a660a8.js";
import { n as Ce, t as we } from "./chatgpt-wordmark-e2c4ee5c64de.js";
import {
  i as N,
  n as Te,
  r as Ee,
  t as P,
} from "./native-onboarding-1f3fe5c10605.js";
import { n as F, t as I } from "./messages-e40b97c4f8f8.js";
import { n as De, t as L } from "./persona-15c8dee345c3.js";
var R, Oe, ke, Ae, je, Me, Ne, Pe, Fe, Ie, Le, Re, z, ze, B, Be;
function Ve() {
  return (Ve = e(() => {
    ((R = (function (e) {
      return (
        (e.CHATGPT_QUORUM_WEB_VERIFICATION_STAGE_UNSPECIFIED = `CHATGPT_QUORUM_WEB_VERIFICATION_STAGE_UNSPECIFIED`),
        (e.CHATGPT_QUORUM_WEB_VERIFICATION_STAGE_PAGE_VIEWED = `CHATGPT_QUORUM_WEB_VERIFICATION_STAGE_PAGE_VIEWED`),
        (e.CHATGPT_QUORUM_WEB_VERIFICATION_STAGE_PERSONA_OPENED = `CHATGPT_QUORUM_WEB_VERIFICATION_STAGE_PERSONA_OPENED`),
        (e.CHATGPT_QUORUM_WEB_VERIFICATION_STAGE_PERSONA_COMPLETED = `CHATGPT_QUORUM_WEB_VERIFICATION_STAGE_PERSONA_COMPLETED`),
        (e.UNRECOGNIZED = `UNRECOGNIZED`),
        e
      );
    })({})),
      (Oe = {
        $type: `protobuf_analytics_events.v1.ChatgptQuorumWebVerificationEvent`,
      }),
      (ke = {
        $type: `protobuf_analytics_events.v1.ChatgptQuorumCfcPageViewed`,
      }),
      (Ae = {
        $type: `protobuf_analytics_events.v1.ChatgptQuorumStartVerificationClicked`,
      }),
      (je = {
        $type: `protobuf_analytics_events.v1.ChatgptQuorumCfcPersonaOpened`,
      }),
      (Me = {
        $type: `protobuf_analytics_events.v1.ChatgptQuorumCfcPersonaCompleted`,
      }),
      (Ne = {
        $type: `protobuf_analytics_events.v1.ChatgptQuorumCfcPersonaCanceled`,
      }),
      (Pe = {
        $type: `protobuf_analytics_events.v1.ChatgptQuorumCfcPersonaStartFailed`,
      }),
      (Fe = {
        $type: `protobuf_analytics_events.v1.ChatgptQuorumCfcTermsShown`,
      }),
      (Ie = {
        $type: `protobuf_analytics_events.v1.ChatgptQuorumCfcExistingWorkspaceBlockedShown`,
      }),
      (Le = {
        $type: `protobuf_analytics_events.v1.ChatgptQuorumPostVerificationAttest`,
      }),
      (Re = {
        $type: `protobuf_analytics_events.v1.ChatgptQuorumPostVerificationAgreeTos`,
      }),
      (z = {
        $type: `protobuf_analytics_events.v1.ChatgptQuorumPostVerificationGetStartedClicked`,
      }),
      (ze = {
        $type: `protobuf_analytics_events.v1.ChatgptQuorumPostVerificationWorkspaceCreateStarted`,
      }),
      (B = {
        $type: `protobuf_analytics_events.v1.ChatgptQuorumPostVerificationWorkspaceCreateSucceeded`,
      }),
      (Be = {
        $type: `protobuf_analytics_events.v1.ChatgptQuorumPostVerificationWorkspaceCreateFailed`,
      }));
  }))();
}
function He(e, n, r) {
  let i = new URLSearchParams(n),
    a = {
      source: i.get(`source`) || void 0,
      beaconId: i.get(`beacon_id`) || void 0,
    };
  switch (r.action) {
    case `pageViewed`:
      (t(e, ke, a),
        t(e, Oe, {
          stage: R.CHATGPT_QUORUM_WEB_VERIFICATION_STAGE_PAGE_VIEWED,
        }));
      return;
    case `startVerificationClicked`:
      t(e, Ae, { ...a, isRetry: r.isRetry });
      return;
    case `personaOpened`:
      (t(e, je, { ...a, isRetry: r.isRetry }),
        t(e, Oe, {
          stage: R.CHATGPT_QUORUM_WEB_VERIFICATION_STAGE_PERSONA_OPENED,
          isRetry: r.isRetry,
        }));
      return;
    case `personaCompleted`:
      (t(e, Me, { ...a, isRetry: r.isRetry }),
        t(e, Oe, {
          stage: R.CHATGPT_QUORUM_WEB_VERIFICATION_STAGE_PERSONA_COMPLETED,
          isRetry: r.isRetry,
        }));
      return;
    case `personaCanceled`:
      t(e, Ne, { ...a, isRetry: r.isRetry });
      return;
    case `personaStartFailed`:
      t(e, Pe, { ...a, isRetry: r.isRetry });
      return;
    case `termsShown`:
      (t(e, Fe, {
        ...a,
        hasExistingQuorumWorkspace: r.hasExistingQuorumWorkspace,
      }),
        t(e, me, {
          checkpoint: `quorum_cfc_terms_shown`,
          flow: `quorum_clinician_enrollment`,
          planType: `quorum`,
          step: r.hasExistingQuorumWorkspace
            ? `existing_quorum_workspace`
            : `new_quorum_workspace`,
          entryPoint: a.source,
        }));
      return;
    case `existingWorkspaceBlockedShown`:
      t(e, Ie, a);
      return;
    case `postVerificationAttest`:
      t(e, Le, a);
      return;
    case `postVerificationAgreeTos`:
      t(e, Re, a);
      return;
    case `postVerificationGetStartedClicked`:
      t(e, z, a);
      return;
    case `postVerificationWorkspaceCreateStarted`:
      t(e, ze, { ...a, hasCurrentAccount: r.hasCurrentAccount });
      return;
    case `postVerificationWorkspaceCreateSucceeded`:
      t(e, B, a);
      return;
    case `postVerificationWorkspaceCreateFailed`:
      t(e, Be, { ...a, reason: r.reason });
  }
}
function Ue() {
  return (Ue = e(() => {
    (Ve(), pe(), C());
  }))();
}
function We(e) {
  let t = (0, U.c)(77),
    {
      isDeferred: n,
      description: r,
      primary: i,
      showNpi: a,
      showTerms: o,
      primaryLoading: s,
      primaryDisabled: l,
      npiValue: u,
      npiError: p,
      isPreverifyingNpi: m,
      verificationError: h,
      isCreatingWorkspace: g,
      createWorkspaceError: b,
      onNpiChange: ee,
      onPreverifyNpi: S,
      onStartVerification: C,
      onContinueToWorkspace: te,
      onConsentChange: w,
      onCreateWorkspace: T,
    } = e,
    E = v(),
    ne = (0, W.useRef)(null),
    re = (0, W.useRef)(null),
    [D, ie] = (0, W.useState)(!1),
    [ae, oe] = (0, W.useState)(!1),
    ce = D && ae,
    O;
  t[0] !== r || t[1] !== n
    ? ((O =
        r == null
          ? null
          : {
              existing: F.existingWorkspaceDescription,
              fresh: F.freshVerificationDescription,
              retry: F.retryDescription,
              default: n ? F.deferredVerificationDescription : F.description,
            }[r]),
      (t[0] = r),
      (t[1] = n),
      (t[2] = O))
    : (O = t[2]);
  let le = O,
    ue;
  t[3] !== i || t[4] !== s
    ? ((ue = s
        ? F.primaryCtaLoading
        : {
            loading: F.primaryCtaLoading,
            existing: F.existingWorkspaceCta,
            continue: F.npiContinueCta,
            fresh: F.freshVerificationCta,
            retry: F.retryCta,
            verified: F.verifiedCta,
            "npi-accepted": F.npiConfirmedCta,
            start: F.primaryCta,
          }[i]),
      (t[3] = i),
      (t[4] = s),
      (t[5] = ue))
    : (ue = t[5]);
  let k = ue,
    A = !o && b ? b : h,
    de,
    j;
  (t[6] === o
    ? ((de = t[7]), (j = t[8]))
    : ((de = () => {
        o &&
          re.current?.scrollIntoView({ behavior: `smooth`, block: `center` });
      }),
      (j = [o]),
      (t[6] = o),
      (t[7] = de),
      (t[8] = j)),
    (0, W.useEffect)(de, j));
  let fe;
  t[9] === E
    ? (fe = t[10])
    : ((fe = E.formatMessage(F.homeLinkLabel)), (t[9] = E), (t[10] = fe));
  let pe;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = (0, G.jsx)(we, { className: `h-6 w-24`, "aria-hidden": `true` })),
      (t[11] = pe))
    : (pe = t[11]);
  let M;
  t[12] === fe
    ? (M = t[13])
    : ((M = (0, G.jsx)(`nav`, {
        className: `fixed inset-x-0 top-0 z-10 border-b border-transparent bg-surface py-4`,
        children: (0, G.jsx)(`div`, {
          className: `mx-auto flex max-w-(--breakpoint-2xl) items-center justify-between px-4 md:px-8`,
          children: (0, G.jsx)(_, {
            className: `select-none`,
            to: `/`,
            "aria-label": fe,
            children: pe,
          }),
        }),
      })),
      (t[12] = fe),
      (t[13] = M));
  let me = n ? F.deferredTitle : F.title,
    he;
  t[14] === me
    ? (he = t[15])
    : ((he = (0, G.jsx)(`h1`, {
        className: `text-4xl font-semibold tracking-normal text-balance md:text-5xl`,
        children: (0, G.jsx)(f, { ...me }),
      })),
      (t[14] = me),
      (t[15] = he));
  let ge;
  t[16] === le
    ? (ge = t[17])
    : ((ge =
        le != null &&
        (0, G.jsx)(`p`, {
          className: `max-w-[720px] text-base text-secondary md:text-lg`,
          children: (0, G.jsx)(f, { ...le }),
        })),
      (t[16] = le),
      (t[17] = ge));
  let _e = !a && `sm:flex-row sm:items-center sm:justify-center`,
    ve;
  t[18] === _e
    ? (ve = t[19])
    : ((ve = c(`mt-2 flex w-full max-w-[520px] flex-col gap-3`, _e)),
      (t[18] = _e),
      (t[19] = ve));
  let be;
  t[20] !== E ||
  t[21] !== m ||
  t[22] !== p ||
  t[23] !== u ||
  t[24] !== ee ||
  t[25] !== S ||
  t[26] !== s ||
  t[27] !== a
    ? ((be =
        a &&
        (0, G.jsxs)(`form`, {
          className: `flex w-full flex-col gap-4 rounded-[28px] border border-default bg-surface p-5 text-start shadow-sm sm:p-6`,
          onSubmit: (e) => {
            (e.preventDefault(), !m && !s && S());
          },
          children: [
            (0, G.jsxs)(`div`, {
              className: `flex flex-col gap-1`,
              children: [
                (0, G.jsx)(`label`, {
                  htmlFor: `quorum-preverification-npi`,
                  className: `text-sm font-medium`,
                  children: (0, G.jsx)(f, { ...F.npiLabel }),
                }),
                (0, G.jsx)(`p`, {
                  id: `quorum-preverification-npi-help`,
                  className: `text-sm text-secondary`,
                  children: (0, G.jsx)(f, { ...F.npiHelpText }),
                }),
              ],
            }),
            (0, G.jsx)(ye, {
              id: `quorum-preverification-npi`,
              name: `npi`,
              type: `text`,
              variant: `auth`,
              inputMode: `numeric`,
              autoComplete: `off`,
              value: u,
              "aria-describedby": p
                ? `quorum-preverification-npi-help quorum-preverification-npi-error`
                : `quorum-preverification-npi-help`,
              "aria-invalid": p != null,
              placeholder: E.formatMessage(F.npiPlaceholder),
              onChange: (e) => ee(e.target.value),
            }),
            p &&
              (0, G.jsx)(`p`, {
                id: `quorum-preverification-npi-error`,
                role: `alert`,
                className: `text-sm text-danger`,
                children: (0, G.jsx)(f, { ...p }),
              }),
            (0, G.jsx)(d, {
              type: `submit`,
              size: `auth`,
              radius: `full`,
              loading: m,
              disabled: m || s,
              children: (0, G.jsx)(f, { ...F.npiContinueCta }),
            }),
          ],
        })),
      (t[20] = E),
      (t[21] = m),
      (t[22] = p),
      (t[23] = u),
      (t[24] = ee),
      (t[25] = S),
      (t[26] = s),
      (t[27] = a),
      (t[28] = be))
    : (be = t[28]);
  let xe;
  t[29] !== i || t[30] !== k || t[31] !== a || t[32] !== o
    ? ((xe =
        !a &&
        o &&
        (0, G.jsxs)(`p`, {
          className: c(
            `inline-flex min-h-11 items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium`,
            i === `npi-accepted` && `rounded-full bg-success-soft text-success`,
          ),
          children: [
            i === `npi-accepted` && (0, G.jsx)(se, {}),
            (0, G.jsx)(f, { ...k }),
          ],
        })),
      (t[29] = i),
      (t[30] = k),
      (t[31] = a),
      (t[32] = o),
      (t[33] = xe))
    : (xe = t[33]);
  let Se;
  t[34] !== te ||
  t[35] !== C ||
  t[36] !== i ||
  t[37] !== l ||
  t[38] !== s ||
  t[39] !== k ||
  t[40] !== a ||
  t[41] !== o
    ? ((Se =
        !a &&
        !o &&
        (0, G.jsx)(d, {
          size: `beaconAction`,
          radius: `full`,
          loading: s || i === `loading`,
          disabled: l,
          onClick: i === `existing` ? te : C,
          children: (0, G.jsx)(f, { ...k }),
        })),
      (t[34] = te),
      (t[35] = C),
      (t[36] = i),
      (t[37] = l),
      (t[38] = s),
      (t[39] = k),
      (t[40] = a),
      (t[41] = o),
      (t[42] = Se))
    : (Se = t[42]);
  let Ce;
  t[43] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ce = (0, G.jsx)(d, {
        size: `beaconAction`,
        color: `ghostActive`,
        radius: `full`,
        onClick: () => ne.current?.scrollIntoView({ behavior: `smooth` }),
        children: (0, G.jsx)(f, { ...F.secondaryCta }),
      })),
      (t[43] = Ce))
    : (Ce = t[43]);
  let N;
  t[44] !== ve || t[45] !== be || t[46] !== xe || t[47] !== Se
    ? ((N = (0, G.jsxs)(`div`, { className: ve, children: [be, xe, Se, Ce] })),
      (t[44] = ve),
      (t[45] = be),
      (t[46] = xe),
      (t[47] = Se),
      (t[48] = N))
    : (N = t[48]);
  let Te;
  t[49] === A
    ? (Te = t[50])
    : ((Te =
        A &&
        (0, G.jsx)(`div`, {
          role: `alert`,
          className: `w-full max-w-[520px] rounded-lg border border-danger-outline bg-danger-surface p-3 text-sm text-danger`,
          children: (0, G.jsx)(f, { ...A, values: { helpCenter: Ke } }),
        })),
      (t[49] = A),
      (t[50] = Te));
  let Ee;
  t[51] !== ae ||
  t[52] !== ce ||
  t[53] !== b ||
  t[54] !== g ||
  t[55] !== n ||
  t[56] !== D ||
  t[57] !== w ||
  t[58] !== T ||
  t[59] !== i ||
  t[60] !== s ||
  t[61] !== o
    ? ((Ee =
        i !== `existing` &&
        (0, G.jsx)(`div`, {
          ref: re,
          className: `mt-4 w-full max-w-[640px] rounded-3xl bg-surface-tertiary px-5 py-4 text-sm leading-relaxed text-secondary`,
          children: o
            ? (0, G.jsxs)(`form`, {
                className: `flex flex-col gap-4 text-start text-default`,
                onSubmit: (e) => {
                  (e.preventDefault(), ce && !g && !s && T());
                },
                children: [
                  (0, G.jsx)(`h2`, {
                    className: `text-base font-medium`,
                    children: (0, G.jsx)(f, { ...F.quorumTermsTitle }),
                  }),
                  (0, G.jsxs)(`label`, {
                    className: `relative flex items-start gap-2`,
                    children: [
                      (0, G.jsx)(y, {
                        className: `mt-1`,
                        checked: D,
                        onCheckedChange: (e) => {
                          (ie(e), w(`isLicensed`, e));
                        },
                      }),
                      (0, G.jsx)(`span`, {
                        className: `text-sm leading-5`,
                        children: (0, G.jsx)(f, {
                          ...F.quorumLicensedAttestation,
                        }),
                      }),
                    ],
                  }),
                  (0, G.jsxs)(`label`, {
                    className: `relative flex items-start gap-2`,
                    children: [
                      (0, G.jsx)(y, {
                        className: `mt-1`,
                        checked: ae,
                        onCheckedChange: (e) => {
                          (oe(e), w(`agreedToToS`, e));
                        },
                      }),
                      (0, G.jsx)(`span`, {
                        className: `text-sm`,
                        children: (0, G.jsx)(f, {
                          ...F.quorumTosAgreement,
                          values: { agreement: Ge },
                        }),
                      }),
                    ],
                  }),
                  b &&
                    (0, G.jsx)(`div`, {
                      role: `alert`,
                      className: `w-full rounded-lg border border-danger-outline bg-danger-surface p-3 text-sm text-danger`,
                      children: (0, G.jsx)(f, { ...b }),
                    }),
                  (0, G.jsx)(x, {
                    tooltipContent: ce
                      ? null
                      : (0, G.jsx)(f, {
                          ...F.quorumCompleteRequiredFieldsTooltip,
                        }),
                    children: (0, G.jsx)(`div`, {
                      className: `w-full sm:w-fit`,
                      children: (0, G.jsx)(d, {
                        className: `w-full sm:w-auto`,
                        type: `submit`,
                        size: `beaconAction`,
                        radius: `full`,
                        loading: g || s,
                        disabled: !ce || g || s,
                        children: (0, G.jsx)(f, {
                          ...(g || s
                            ? F.quorumPrimaryCtaLoading
                            : F.quorumPrimaryCta),
                        }),
                      }),
                    }),
                  }),
                ],
              })
            : (0, G.jsx)(f, { ...(n ? F.deferredDisclaimer : F.disclaimer) }),
        })),
      (t[51] = ae),
      (t[52] = ce),
      (t[53] = b),
      (t[54] = g),
      (t[55] = n),
      (t[56] = D),
      (t[57] = w),
      (t[58] = T),
      (t[59] = i),
      (t[60] = s),
      (t[61] = o),
      (t[62] = Ee))
    : (Ee = t[62]);
  let P;
  t[63] !== ge || t[64] !== N || t[65] !== Te || t[66] !== Ee || t[67] !== he
    ? ((P = (0, G.jsxs)(`section`, {
        className: `mx-auto flex max-w-(--breakpoint-2xl) flex-col items-center gap-4 px-4 pt-16 text-center md:px-8 md:pt-20`,
        children: [he, ge, N, Te, Ee],
      })),
      (t[63] = ge),
      (t[64] = N),
      (t[65] = Te),
      (t[66] = Ee),
      (t[67] = he),
      (t[68] = P))
    : (P = t[68]);
  let I;
  t[69] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, G.jsx)(`h2`, {
        className: `text-2xl font-semibold md:text-3xl`,
        children: (0, G.jsx)(f, { ...F.valueTitle }),
      })),
      (t[69] = I))
    : (I = t[69]);
  let De;
  t[70] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((De = (0, G.jsxs)(`section`, {
        ref: ne,
        className: `mx-auto flex max-w-(--breakpoint-2xl) flex-col items-center gap-3 px-4 py-16 text-center md:px-8 md:py-20`,
        children: [
          I,
          (0, G.jsx)(`p`, {
            className: `max-w-[640px] text-base text-secondary`,
            children: (0, G.jsx)(f, { ...F.valueDescription }),
          }),
        ],
      })),
      (t[70] = De))
    : (De = t[70]);
  let L;
  t[71] === n
    ? (L = t[72])
    : ((L = (0, G.jsx)(qe, { isDeferred: n })), (t[71] = n), (t[72] = L));
  let R;
  return (
    t[73] !== P || t[74] !== L || t[75] !== M
      ? ((R = (0, G.jsxs)(`div`, {
          className: `min-h-full overflow-hidden bg-surface pt-18 pb-12 font-openai-sans text-default`,
          children: [M, P, De, L],
        })),
        (t[73] = P),
        (t[74] = L),
        (t[75] = M),
        (t[76] = R))
      : (R = t[76]),
    R
  );
}
function Ge(e) {
  return (0, G.jsx)(
    `a`,
    {
      href: `https://openai.com/policies/services-agreement`,
      className: `underline`,
      target: `_blank`,
      rel: `noreferrer`,
      children: e,
    },
    `services-agreement`,
  );
}
function Ke(e) {
  return (0, G.jsx)(
    `a`,
    {
      href: `https://help.openai.com/en/articles/6614161-how-can-i-contact-support`,
      className: `underline`,
      target: `_blank`,
      rel: `noreferrer`,
      children: e,
    },
    `help-center`,
  );
}
function qe(e) {
  let t = (0, U.c)(37),
    { isDeferred: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = [0]), (t[0] = i))
    : (i = t[0]);
  let [a, o] = (0, W.useState)(i),
    s;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = { settingsLink: H, settingsGroup: V }), (t[1] = s))
    : (s = t[1]);
  let l = s,
    u;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, G.jsx)(f, { ...F.faq1Answer })), (t[2] = u))
    : (u = t[2]);
  let p, m, h, g, _;
  if (t[3] !== r || t[4] !== a) {
    let e;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, G.jsxs)(G.Fragment, {
          children: [
            (0, G.jsx)(`p`, { children: (0, G.jsx)(f, { ...F.faq2Answer }) }),
            (0, G.jsx)(`p`, {
              children: (0, G.jsx)(f, { ...F.faq2AnswerFollowUp }),
            }),
          ],
        })),
        (t[10] = e))
      : (e = t[10]);
    let i;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, G.jsx)(`p`, {
          children: (0, G.jsx)(f, { ...F.faq3Answer }),
        })),
        (t[11] = i))
      : (i = t[11]);
    let s;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, G.jsxs)(G.Fragment, {
          children: [
            i,
            (0, G.jsxs)(`ul`, {
              className: `list-disc ps-5`,
              children: [
                (0, G.jsx)(`li`, {
                  children: (0, G.jsx)(f, { ...F.faq3Bullet1 }),
                }),
                (0, G.jsx)(`li`, {
                  children: (0, G.jsx)(f, { ...F.faq3Bullet2 }),
                }),
              ],
            }),
          ],
        })),
        (t[12] = s))
      : (s = t[12]);
    let v;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((v = (0, G.jsxs)(G.Fragment, {
          children: [
            (0, G.jsxs)(`ul`, {
              className: `list-disc ps-5`,
              children: [
                (0, G.jsx)(`li`, {
                  children: (0, G.jsx)(f, { ...F.faq4Item1 }),
                }),
                (0, G.jsx)(`li`, {
                  children: (0, G.jsx)(f, { ...F.faq4Item2 }),
                }),
              ],
            }),
            (0, G.jsx)(`p`, { children: (0, G.jsx)(f, { ...F.faq4Answer }) }),
          ],
        })),
        (t[13] = v))
      : (v = t[13]);
    let y;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((y = (0, G.jsx)(f, { ...F.faq5Answer })), (t[14] = y))
      : (y = t[14]);
    let b;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((b = (0, G.jsx)(f, { ...F.faq6Answer })), (t[15] = b))
      : (b = t[15]);
    let ee;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ee = (0, G.jsx)(f, { ...F.faq9Answer })), (t[16] = ee))
      : (ee = t[16]);
    let x = r ? F.deferredFaq13Answer : F.faq13Answer,
      S;
    t[17] === x
      ? (S = t[18])
      : ((S = (0, G.jsx)(f, { ...x })), (t[17] = x), (t[18] = S));
    let C;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((C = (0, G.jsx)(f, { ...F.faq7Answer })), (t[19] = C))
      : (C = t[19]);
    let te;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((te = (0, G.jsx)(f, { ...F.faq8Answer })), (t[20] = te))
      : (te = t[20]);
    let w;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((w = (0, G.jsx)(f, { ...F.faq10Answer })), (t[21] = w))
      : (w = t[21]);
    let T;
    t[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((T = (0, G.jsx)(f, { ...F.faq11Answer })), (t[22] = T))
      : (T = t[22]);
    let E;
    t[23] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((E = (0, G.jsx)(f, { ...F.faq12Answer })), (t[23] = E))
      : (E = t[23]);
    let ne;
    t[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ne = (0, G.jsx)(f, { ...F.faq14Answer, values: l })), (t[24] = ne))
      : (ne = t[24]);
    let re;
    t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((re = (0, G.jsxs)(G.Fragment, {
          children: [
            (0, G.jsx)(`p`, {
              children: (0, G.jsx)(f, { ...F.faq15Answer, values: l }),
            }),
            (0, G.jsx)(`p`, {
              children: (0, G.jsx)(f, { ...F.faq15AnswerEnterprise }),
            }),
          ],
        })),
        (t[25] = re))
      : (re = t[25]);
    let D = [
        {
          title: F.verificationFaqSectionTitle,
          items: [
            { question: F.faq1Question, answer: u },
            { question: F.faq2Question, answer: e },
            { question: F.faq3Question, answer: s },
            { question: F.faq4Question, answer: v },
            { question: F.faq5Question, answer: y },
            { question: F.faq6Question, answer: b },
            { question: F.faq9Question, answer: ee },
            { question: F.faq13Question, answer: S },
          ],
        },
        {
          title: F.securityFaqSectionTitle,
          items: [
            { question: F.faq7Question, answer: C },
            { question: F.faq8Question, answer: te },
            { question: F.faq10Question, answer: w },
            { question: F.faq11Question, answer: T },
            { question: F.faq12Question, answer: E },
          ],
        },
        {
          title: F.phiFaqSectionTitle,
          items: [
            { question: F.faq14Question, answer: ne },
            { question: F.faq15Question, answer: re },
          ],
        },
      ],
      ie = D.reduce(Xe, 0);
    ((h = `faq`),
      (g = `mx-auto flex max-w-[700px] flex-col gap-8 px-4 py-10 md:px-8 md:py-16`));
    let ae;
    t[26] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ae = (0, G.jsx)(`h2`, {
          className: `text-2xl font-semibold md:text-3xl`,
          children: (0, G.jsx)(f, { ...F.faqTitle }),
        })),
        (t[26] = ae))
      : (ae = t[26]);
    let oe = a.length === ie ? F.collapseAll : F.expandAll,
      se;
    (t[27] === oe
      ? (se = t[28])
      : ((se = (0, G.jsx)(f, { ...oe })), (t[27] = oe), (t[28] = se)),
      (_ = (0, G.jsxs)(`div`, {
        className: `flex items-center justify-between`,
        children: [
          ae,
          (0, G.jsx)(d, {
            size: `dialog`,
            color: `ghostActive`,
            onClick: () =>
              o(a.length === ie ? [] : Array.from({ length: ie }, Ye)),
            children: se,
          }),
        ],
      })),
      (p = `flex flex-col gap-8`),
      (m = D.map((e, t) => {
        let r = D.slice(0, t).reduce(Je, 0);
        return (0, G.jsxs)(
          `div`,
          {
            children: [
              (0, G.jsx)(`h3`, {
                className: `mb-3 text-lg font-semibold`,
                children: (0, G.jsx)(f, { ...e.title }),
              }),
              e.items.map((e, t) => {
                let i = r + t,
                  s = a.includes(i),
                  l = `clinician-faq-${i}`;
                return (0, G.jsxs)(
                  `div`,
                  {
                    className: `border-b border-default`,
                    children: [
                      (0, G.jsxs)(`button`, {
                        type: `button`,
                        className: `flex w-full cursor-interaction items-center justify-between gap-4 py-5 text-start text-[17px] select-none`,
                        "aria-expanded": s,
                        "aria-controls": l,
                        onClick: () =>
                          o((e) =>
                            e.includes(i)
                              ? e.filter((e) => e !== i)
                              : [...e, i],
                          ),
                        children: [
                          (0, G.jsx)(f, { ...e.question }),
                          s ? (0, G.jsx)(n, {}) : (0, G.jsx)(ce, {}),
                        ],
                      }),
                      (0, G.jsx)(`div`, {
                        id: l,
                        className: c(
                          `grid transition-all duration-200 motion-reduce:transition-none`,
                          s ? `grid-rows-[1fr]` : `grid-rows-[0fr]`,
                        ),
                        "aria-hidden": !s,
                        inert: !s,
                        children: (0, G.jsx)(`div`, {
                          className: `overflow-hidden`,
                          children: (0, G.jsx)(`div`, {
                            className: `mb-5 flex flex-col gap-2 text-sm text-secondary`,
                            children: e.answer,
                          }),
                        }),
                      }),
                    ],
                  },
                  e.question.id,
                );
              }),
            ],
          },
          e.title.id,
        );
      })),
      (t[3] = r),
      (t[4] = a),
      (t[5] = p),
      (t[6] = m),
      (t[7] = h),
      (t[8] = g),
      (t[9] = _));
  } else ((p = t[5]), (m = t[6]), (h = t[7]), (g = t[8]), (_ = t[9]));
  let v;
  t[29] !== p || t[30] !== m
    ? ((v = (0, G.jsx)(`div`, { className: p, children: m })),
      (t[29] = p),
      (t[30] = m),
      (t[31] = v))
    : (v = t[31]);
  let y;
  return (
    t[32] !== h || t[33] !== g || t[34] !== _ || t[35] !== v
      ? ((y = (0, G.jsxs)(`section`, {
          id: h,
          className: g,
          children: [_, v],
        })),
        (t[32] = h),
        (t[33] = g),
        (t[34] = _),
        (t[35] = v),
        (t[36] = y))
      : (y = t[36]),
    y
  );
}
function Je(e, t) {
  return e + t.items.length;
}
function Ye(e, t) {
  return t;
}
function Xe(e, t) {
  return e + t.items.length;
}
function V(e) {
  return (0, G.jsx)(
    `span`,
    { className: `inline whitespace-nowrap`, children: e },
    `settings-group`,
  );
}
function H(e) {
  return (0, G.jsx)(
    _,
    { to: `/settings/agreements`, className: `inline underline`, children: e },
    `settings-link`,
  );
}
var U, W, G;
function Ze() {
  return (Ze = e(() => {
    ((U = O()),
      b(),
      (W = w()),
      p(),
      S(),
      m(),
      de(),
      k(),
      ge(),
      g(),
      Ce(),
      I(),
      (G = E()));
  }))();
}
function Qe(e, t, n) {
  return (
    t?.name?.trim() ||
    $e(e, n) ||
    (t == null || t.structure.toLowerCase() === `personal`
      ? K(e, n) ||
        e.formatMessage({
          id: `useWorkspaces.personalWorkspaceTitle`,
          defaultMessage: `Personal account`,
          description: `title for personal workspace`,
        })
      : e.formatMessage({
          id: `useWorkspaces.defaultWorkspaceTitle`,
          defaultMessage: `Untitled Workspace`,
          description: `title for workspace without a name`,
        }))
  );
}
function $e(e, t) {
  let n = t?.email?.trim();
  return !n || !nt.test(n)
    ? null
    : t?.email_domain_type === `social`
      ? K(e, t)
      : et(n);
}
function K(e, t) {
  let n = t?.name?.trim();
  return n
    ? e.formatMessage(
        {
          id: `useWorkspaces.personaldefaultWorkspaceTitle`,
          defaultMessage: `{name}'s Workspace`,
          description: `title for default personal workspace`,
        },
        { name: n },
      )
    : null;
}
function et(e) {
  let t = e.split(`@`)[1]?.toLowerCase();
  if (!t) return null;
  let n = te(t, { allowPrivateDomains: !0 });
  if (n) return tt(n);
  let r = t.split(`.`).filter(Boolean),
    i = r.at(r.length === 1 ? 0 : -2);
  return i ? tt(i) : null;
}
function tt(e) {
  let t = e.replace(/[^a-zA-Z0-9]+/g, ` `).trim();
  return t
    ? t
        .split(/\s+/)
        .map((e) => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase())
        .join(` `)
    : null;
}
var nt;
function rt() {
  return (rt = e(() => {
    (A(),
      (nt =
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/));
  }))();
}
function it() {
  let e = (0, pt.c)(10),
    { accountId: t, userId: n, isLoading: r, authMethod: a } = i(),
    { search: o } = oe(),
    s;
  e[0] === o ? (s = e[1]) : ((s = N(o)), (e[0] = o), (e[1] = s));
  let c = s,
    l;
  e[2] !== c || e[3] !== o
    ? ((l =
        c &&
        new URLSearchParams(o).get(`complete_persona_verification`) === `true`),
      (e[2] = c),
      (e[3] = o),
      (e[4] = l))
    : (l = e[4]);
  let u = l;
  if (r || a !== `chatgpt`) {
    let t;
    return (
      e[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, mt.jsx)(M, {})), (e[5] = t))
        : (t = e[5]),
      t
    );
  }
  let d = `${n}:${t}:${c}:${u}`,
    f;
  return (
    e[6] !== u || e[7] !== c || e[8] !== d
      ? ((f = (0, mt.jsx)(at, { nativeDeferred: c, nativeCompletion: u }, d)),
        (e[6] = u),
        (e[7] = c),
        (e[8] = d),
        (e[9] = f))
      : (f = e[9]),
    f
  );
}
function at(e) {
  let t = (0, pt.c)(146),
    { nativeDeferred: n, nativeCompletion: o } = e,
    s = ae(a),
    { accountId: c, userId: l } = i(),
    d = v(),
    { search: f } = oe(),
    p = re(),
    m = le(`/`),
    h = le(`/onboarding`),
    { client: g } = u(),
    _;
  t[0] === n ? (_ = t[1]) : ((_ = !Te() || n), (t[0] = n), (t[1] = _));
  let y = _,
    b = o ? c : null,
    x = ee(`2369709783`),
    S = ee(`1588629910`),
    { data: C, isLoading: te, refetch: w } = he(),
    [E, ne] = (0, q.useState)(null),
    [D, se] = (0, q.useState)(!1),
    ce = (0, q.useRef)(!1),
    O;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = new Set()), (t[2] = O))
    : (O = t[2]);
  let ue = (0, q.useRef)(O),
    [k, A] = (0, q.useState)(null),
    [de, j] = (0, q.useState)(!1),
    [fe, pe] = (0, q.useState)(!1),
    [M, me] = (0, q.useState)(null),
    [ge, _e] = (0, q.useState)(!1),
    [ye, Se] = (0, q.useState)(``),
    [Ce, we] = (0, q.useState)(null),
    [N, P] = (0, q.useState)(null),
    [I, L] = (0, q.useState)(!1),
    [R, Oe] = (0, q.useState)(!1),
    [ke, Ae] = (0, q.useState)(!1),
    [je, Me] = (0, q.useState)(null),
    [Ne, Pe] = (0, q.useState)(!1),
    [Fe, Ie] = (0, q.useState)(0),
    [Le, Re] = (0, q.useState)(null),
    [z, ze] = (0, q.useState)(null),
    [B] = (0, q.useState)(ft),
    Be;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Be = new Set()), (t[3] = Be))
    : (Be = t[3]);
  let Ve = (0, q.useRef)(Be),
    Ue;
  t[4] !== c || t[5] !== l
    ? ((Ue = [`cfc-verification-enrollment`, c, l]),
      (t[4] = c),
      (t[5] = l),
      (t[6] = Ue))
    : (Ue = t[6]);
  let Ge;
  t[7] !== D || t[8] !== E
    ? ((Ge = (e) => {
        let t = e.state.data?.metadata,
          n =
            e.state.status !== `error` &&
            (t?.eligibility_source === `allowlist` ||
              t?.verification_status === `verified` ||
              t?.verification_status === `failed`);
        return (D || (E != null && Date.now() < E)) && !n ? 2e3 : !1;
      }),
      (t[7] = D),
      (t[8] = E),
      (t[9] = Ge))
    : (Ge = t[9]);
  let Ke;
  t[10] !== Ue || t[11] !== Ge
    ? ((Ke = {
        queryKey: Ue,
        queryFn: dt,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        refetchInterval: Ge,
      }),
      (t[10] = Ue),
      (t[11] = Ge),
      (t[12] = Ke))
    : (Ke = t[12]);
  let { data: qe, isError: Je, isFetching: Ye, refetch: Xe } = T(Ke),
    V = Je ? null : qe?.metadata,
    H =
      V?.eligibility_source === `allowlist` ||
      V?.verification_status === `verified`,
    U = V?.verification_status === `pending`,
    W = V?.verification_status === `failed`,
    G = qe !== void 0 && !Je && !H && !U && !W,
    Ze = R && G,
    $e =
      S &&
      y &&
      !o &&
      !Ze &&
      (G || (U && V?.deferred_verification === !0) || Ce != null),
    K = $e && (Ce != null || (U && V?.deferred_verification === !0 && !!V.npi)),
    et;
  t[13] === C?.accounts
    ? (et = t[14])
    : ((et = C?.accounts?.find(ut)), (t[13] = C?.accounts), (t[14] = et));
  let tt = et,
    nt = tt != null,
    rt = C?.accounts?.filter(lt),
    it;
  t[15] !== c || t[16] !== l
    ? ((it = [`cfc-verification-accounts`, c, l]),
      (t[15] = c),
      (t[16] = l),
      (t[17] = it))
    : (it = t[17]);
  let at = z == null && !x && !!rt?.length,
    ht;
  t[18] !== it || t[19] !== at
    ? ((ht = {
        queryKey: it,
        queryFn: ct,
        enabled: at,
        staleTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (t[18] = it),
      (t[19] = at),
      (t[20] = ht))
    : (ht = t[20]);
  let { data: gt, isLoading: _t } = T(ht),
    vt = rt?.filter(
      (e) => gt?.accounts[e.id]?.account?.quorum_deferred_persona_verification,
    ),
    yt = vt?.find((e) => e.id === c) ?? vt?.[0],
    J = z == null && !x && y && !o ? yt?.id : void 0,
    bt = (te && C == null) || (_t && gt == null),
    Y = !o && x && tt != null && (H || K) && !fe,
    xt = J != null && Le !== J,
    St = !o && !bt && (H || K) && !Y,
    X = z != null || (St && J == null && C != null && (tt == null || x)),
    Z = !o && z == null && !x && (Ne || (St && tt != null && J == null)),
    Ct = !K && (U || W || Ze),
    wt =
      bt ||
      xt ||
      (k != null && !de) ||
      Ye ||
      (D && !H && !W) ||
      (E != null && !H && !W) ||
      (St && C == null),
    Tt;
  t[21] !== s || t[22] !== f
    ? ((Tt = (e) => {
        He(s, f, e);
      }),
      (t[21] = s),
      (t[22] = f),
      (t[23] = Tt))
    : (Tt = t[23]);
  let Q = (0, q.useEffectEvent)(Tt),
    Et;
  t[24] === Q
    ? (Et = t[25])
    : ((Et = () => {
        Ve.current.has(`page`) ||
          (Ve.current.add(`page`), Q({ action: `pageViewed` }));
      }),
      (t[24] = Q),
      (t[25] = Et));
  let Dt;
  (t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Dt = []), (t[26] = Dt))
    : (Dt = t[26]),
    (0, q.useEffect)(Et, Dt));
  let Ot;
  t[27] !== nt || t[28] !== Q || t[29] !== X
    ? ((Ot = () => {
        X &&
          !Ve.current.has(`terms`) &&
          (Ve.current.add(`terms`),
          Q({ action: `termsShown`, hasExistingQuorumWorkspace: nt }));
      }),
      (t[27] = nt),
      (t[28] = Q),
      (t[29] = X),
      (t[30] = Ot))
    : (Ot = t[30]);
  let kt;
  (t[31] !== nt || t[32] !== X
    ? ((kt = [X, nt]), (t[31] = nt), (t[32] = X), (t[33] = kt))
    : (kt = t[33]),
    (0, q.useEffect)(Ot, kt));
  let At;
  t[34] !== Q || t[35] !== Z
    ? ((At = () => {
        Z &&
          !Ve.current.has(`blocked`) &&
          (Ve.current.add(`blocked`),
          Q({ action: `existingWorkspaceBlockedShown` }));
      }),
      (t[34] = Q),
      (t[35] = Z),
      (t[36] = At))
    : (At = t[36]);
  let jt;
  (t[37] === Z ? (jt = t[38]) : ((jt = [Z]), (t[37] = Z), (t[38] = jt)),
    (0, q.useEffect)(At, jt));
  let Mt, Nt;
  (t[39] === B
    ? ((Mt = t[40]), (Nt = t[41]))
    : ((Mt = () => () => {
        for (let e of B) e.abort();
        B.clear();
      }),
      (Nt = [B]),
      (t[39] = B),
      (t[40] = Mt),
      (t[41] = Nt)),
    (0, q.useEffect)(Mt, Nt));
  let Pt;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pt = function (e, t) {
        if (!Te()) return !1;
        let n = `${t ? `hmp_workspace_created` : `hmp_verification_complete`}:${e}`;
        if (ue.current.has(n)) return !0;
        xe(e);
        let r = Ee(
          t
            ? {
                type: `hmp_workspace_created`,
                workspaceId: e,
                verificationStatus: `pending`,
              }
            : { type: `hmp_verification_complete`, workspaceId: e },
        );
        return (r && ue.current.add(n), r);
      }),
      (t[42] = Pt))
    : (Pt = t[42]);
  let Ft = Pt,
    It;
  t[43] === b
    ? (It = t[44])
    : ((It = () => {
        b != null && Ft(b, !1);
      }),
      (t[43] = b),
      (t[44] = It));
  let Lt = (0, q.useEffectEvent)(It),
    Rt;
  t[45] !== D || t[46] !== H || t[47] !== Lt
    ? ((Rt = () => {
        D && H && Lt();
      }),
      (t[45] = D),
      (t[46] = H),
      (t[47] = Lt),
      (t[48] = Rt))
    : (Rt = t[48]);
  let zt;
  (t[49] !== D || t[50] !== H
    ? ((zt = [D, H]), (t[49] = D), (t[50] = H), (t[51] = zt))
    : (zt = t[51]),
    (0, q.useEffect)(Rt, zt));
  let Bt;
  t[52] !== Q || t[53] !== b || t[54] !== Xe || t[55] !== B
    ? ((Bt = async (e) => {
        if (
          (A(null),
          j(!1),
          pe(!0),
          Q({ action: `personaCompleted`, isRetry: e }),
          b != null)
        ) {
          let e = new AbortController();
          (B.add(e),
            await Xe()
              .then(() => {
                e.signal.aborted || se(!0);
              })
              .finally(() => {
                B.delete(e);
              }));
        } else (ne(Date.now() + 3e4), Xe());
      }),
      (t[52] = Q),
      (t[53] = b),
      (t[54] = Xe),
      (t[55] = B),
      (t[56] = Bt))
    : (Bt = t[56]);
  let Vt = (0, q.useEffectEvent)(Bt),
    Ht;
  t[57] !== c ||
  t[58] !== k?.isRetry ||
  t[59] !== Q ||
  t[60] !== V?.deferred_verification ||
  t[61] !== Vt ||
  t[62] !== U
    ? ((Ht = () => {
        let e = k?.isRetry ?? !(U && V?.deferred_verification === !0);
        return (
          (ce.current = !0),
          De({
            accountId: c ?? void 0,
            onLoad: () => {
              (j(!0), Q({ action: `personaOpened`, isRetry: e }));
            },
            onComplete: () => void Vt(e),
            onCancel: () => {
              (A(null), j(!1), Q({ action: `personaCanceled`, isRetry: e }));
            },
            onError: (t) => {
              (A(null), j(!1), Q({ action: `personaStartFailed`, isRetry: e }));
              let n =
                t instanceof ie &&
                t.status === 400 &&
                t.errorCode === `npi_verification_max_attempts_reached`;
              (_e(n),
                me(
                  n ? F.verificationMaxAttemptsError : F.verificationStartError,
                ));
            },
          })
        );
      }),
      (t[57] = c),
      (t[58] = k?.isRetry),
      (t[59] = Q),
      (t[60] = V?.deferred_verification),
      (t[61] = Vt),
      (t[62] = U),
      (t[63] = Ht))
    : (Ht = t[63]);
  let Ut = (0, q.useEffectEvent)(Ht),
    Wt = b != null && U,
    Gt;
  t[64] !== k || t[65] !== Wt || t[66] !== Ut
    ? ((Gt = () => {
        if (k == null && (!Wt || ce.current)) return;
        if (k != null) return Ut();
        let e,
          t = window.setTimeout(() => {
            e = Ut();
          }, 0);
        return () => {
          (window.clearTimeout(t), e?.());
        };
      }),
      (t[64] = k),
      (t[65] = Wt),
      (t[66] = Ut),
      (t[67] = Gt))
    : (Gt = t[67]);
  let Kt;
  (t[68] !== c || t[69] !== k || t[70] !== Wt
    ? ((Kt = [k, c, Wt]), (t[68] = c), (t[69] = k), (t[70] = Wt), (t[71] = Kt))
    : (Kt = t[71]),
    (0, q.useEffect)(Gt, Kt));
  let qt, Jt;
  (t[72] === E
    ? ((qt = t[73]), (Jt = t[74]))
    : ((qt = () => {
        if (E == null) return;
        let e = window.setTimeout(() => ne(null), Math.max(0, E - Date.now()));
        return () => window.clearTimeout(e);
      }),
      (Jt = [E]),
      (t[72] = E),
      (t[73] = qt),
      (t[74] = Jt)),
    (0, q.useEffect)(qt, Jt));
  let Yt;
  t[75] !== C || t[76] !== g || t[77] !== n || t[78] !== h
    ? ((Yt = async (e) => {
        (n && Ft(e, !0)) || (C != null && (await be(C, e, g, h)));
      }),
      (t[75] = C),
      (t[76] = g),
      (t[77] = n),
      (t[78] = h),
      (t[79] = Yt))
    : (Yt = t[79]);
  let Xt = (0, q.useEffectEvent)(Yt),
    Zt;
  t[80] !== Xt || t[81] !== J
    ? ((Zt = () => {
        if (J == null) return;
        let e = new AbortController();
        return (
          Xt(J).catch(() => {
            e.signal.aborted || (Re(J), Me(F.quorumWorkspaceCreateError));
          }),
          () => e.abort()
        );
      }),
      (t[80] = Xt),
      (t[81] = J),
      (t[82] = Zt))
    : (Zt = t[82]);
  let Qt;
  (t[83] !== J || t[84] !== Fe
    ? ((Qt = [J, Fe]), (t[83] = J), (t[84] = Fe), (t[85] = Qt))
    : (Qt = t[85]),
    (0, q.useEffect)(Zt, Qt));
  let $t;
  t[86] !== ye || t[87] !== I || t[88] !== Xe || t[89] !== B
    ? (($t = async function () {
        if (I) return;
        let e = ye.trim();
        if ((P(null), !/^[0-9]{10}$/.test(e))) {
          P(F.npiValidationError);
          return;
        }
        let t = new AbortController();
        (B.add(t),
          L(!0),
          await r
            .safePost(`/quorum/preverify_npi`, {
              requestBody: { npi: e },
              signal: t.signal,
            })
            .then((n) => {
              t.signal.aborted ||
                (n.metadata?.verification_status === `pending` &&
                n.metadata.deferred_verification &&
                n.metadata.npi === e
                  ? we(e)
                  : P(F.npiPreverificationError));
            })
            .catch((e) => {
              t.signal.aborted ||
                (e instanceof ie && e.status === 409
                  ? (Oe(!0), Xe())
                  : P(
                      e instanceof ie && e.status === 400
                        ? F.npiValidationError
                        : F.npiPreverificationError,
                    ));
            })
            .finally(() => {
              (B.delete(t), t.signal.aborted || L(!1));
            }));
      }),
      (t[86] = ye),
      (t[87] = I),
      (t[88] = Xe),
      (t[89] = B),
      (t[90] = $t))
    : ($t = t[90]);
  let en = $t,
    tn;
  t[91] !== K ||
  t[92] !== c ||
  t[93] !== C?.accounts ||
  t[94] !== g ||
  t[95] !== z ||
  t[96] !== ke ||
  t[97] !== H ||
  t[98] !== Y ||
  t[99] !== m ||
  t[100] !== d ||
  t[101] !== n ||
  t[102] !== h ||
  t[103] !== w ||
  t[104] !== B ||
  t[105] !== Ct ||
  t[106] !== s ||
  t[107] !== f ||
  t[108] !== X ||
  t[109] !== l
    ? ((tn = async function () {
        if (ke || !X) return;
        let e = K && !H,
          t = new AbortController();
        (B.add(t),
          Ae(!0),
          Me(null),
          e || He(s, f, { action: `postVerificationGetStartedClicked` }),
          await (async () => {
            let i = z;
            if (i == null) {
              e ||
                He(s, f, {
                  action: `postVerificationWorkspaceCreateStarted`,
                  hasCurrentAccount: C?.accounts?.some((e) => e.id === c) ?? !1,
                });
              let n = await s.query
                .fetch(ve, { accountId: c, userId: l })
                .catch(st);
              if (t.signal.aborted) return;
              let a = Qe(
                  d,
                  C?.accounts?.find((e) => e.id === c),
                  n,
                ),
                o = await r.safePost(`/accounts/create_quorum_workspace`, {
                  requestBody: { workspace_name: a },
                  signal: t.signal,
                });
              if (t.signal.aborted) return;
              ((i = { id: o.workspace_id, provisional: e }),
                ze(i),
                e ||
                  He(s, f, {
                    action: `postVerificationWorkspaceCreateSucceeded`,
                  }));
            }
            let a = Ft(i.id, i.provisional);
            if (i.provisional && n && a) return;
            let { data: o } = await w();
            if (!t.signal.aborted) {
              if (o == null) throw Error(`Workspace list unavailable`);
              await be(o, i.id, g, i.provisional ? h : m);
            }
          })()
            .catch((n) => {
              if (!t.signal.aborted) {
                if (
                  (e ||
                    He(s, f, {
                      action: `postVerificationWorkspaceCreateFailed`,
                      reason:
                        n instanceof ie ? `request_${n.status}` : `unknown`,
                    }),
                  n instanceof ie && n.status === 403)
                ) {
                  if (
                    n.message
                      .toLowerCase()
                      .includes(`already has a quorum workspace`)
                  ) {
                    Pe(!0);
                    return;
                  }
                  if (!e) {
                    A({ isRetry: Ct || Y });
                    return;
                  }
                }
                Me(F.quorumWorkspaceCreateError);
              }
            })
            .finally(() => {
              (B.delete(t), t.signal.aborted || Ae(!1));
            }));
      }),
      (t[91] = K),
      (t[92] = c),
      (t[93] = C?.accounts),
      (t[94] = g),
      (t[95] = z),
      (t[96] = ke),
      (t[97] = H),
      (t[98] = Y),
      (t[99] = m),
      (t[100] = d),
      (t[101] = n),
      (t[102] = h),
      (t[103] = w),
      (t[104] = B),
      (t[105] = Ct),
      (t[106] = s),
      (t[107] = f),
      (t[108] = X),
      (t[109] = l),
      (t[110] = tn))
    : (tn = t[110]);
  let nn = tn,
    rn = `default`;
  Z ? (rn = `existing`) : Y ? (rn = `fresh`) : Ct && (rn = `retry`);
  let $ = `start`;
  Z
    ? ($ = `existing`)
    : wt
      ? ($ = `loading`)
      : J == null
        ? Y
          ? ($ = `fresh`)
          : H
            ? ($ = `verified`)
            : K
              ? ($ = `npi-accepted`)
              : Ct && ($ = `retry`)
        : ($ = `continue`);
  let an = bt || xt ? null : rn,
    on = !bt && J == null && $e && G && !K,
    sn = X && !Z,
    cn = !Z && wt,
    ln = !Z && (wt || (J == null && (ge || k != null))),
    un = ke || (k != null && !de) || Ye,
    dn;
  t[111] === en
    ? (dn = t[112])
    : ((dn = () => void en()), (t[111] = en), (t[112] = dn));
  let fn;
  t[113] !== Y || t[114] !== J || t[115] !== Ct || t[116] !== s || t[117] !== f
    ? ((fn = () => {
        if (J != null) {
          (Me(null), Re(null), Ie(ot));
          return;
        }
        (me(null),
          se(!1),
          j(!1),
          He(s, f, { action: `startVerificationClicked`, isRetry: Ct || Y }),
          A({ isRetry: Ct || Y }));
      }),
      (t[113] = Y),
      (t[114] = J),
      (t[115] = Ct),
      (t[116] = s),
      (t[117] = f),
      (t[118] = fn))
    : (fn = t[118]);
  let pn;
  t[119] === p
    ? (pn = t[120])
    : ((pn = () => void p(`/`)), (t[119] = p), (t[120] = pn));
  let mn;
  t[121] !== K || t[122] !== s || t[123] !== f
    ? ((mn = (e, t) => {
        t &&
          !K &&
          He(s, f, {
            action:
              e === `isLicensed`
                ? `postVerificationAttest`
                : `postVerificationAgreeTos`,
          });
      }),
      (t[121] = K),
      (t[122] = s),
      (t[123] = f),
      (t[124] = mn))
    : (mn = t[124]);
  let hn;
  t[125] === nn
    ? (hn = t[126])
    : ((hn = () => void nn()), (t[125] = nn), (t[126] = hn));
  let gn;
  return (
    t[127] !== je ||
    t[128] !== $e ||
    t[129] !== N ||
    t[130] !== ye ||
    t[131] !== I ||
    t[132] !== $ ||
    t[133] !== an ||
    t[134] !== on ||
    t[135] !== sn ||
    t[136] !== cn ||
    t[137] !== ln ||
    t[138] !== un ||
    t[139] !== dn ||
    t[140] !== fn ||
    t[141] !== pn ||
    t[142] !== mn ||
    t[143] !== hn ||
    t[144] !== M
      ? ((gn = (0, mt.jsx)(We, {
          isDeferred: $e,
          description: an,
          primary: $,
          showNpi: on,
          showTerms: sn,
          primaryLoading: cn,
          primaryDisabled: ln,
          npiValue: ye,
          npiError: N,
          isPreverifyingNpi: I,
          verificationError: M,
          isCreatingWorkspace: un,
          createWorkspaceError: je,
          onNpiChange: Se,
          onPreverifyNpi: dn,
          onStartVerification: fn,
          onContinueToWorkspace: pn,
          onConsentChange: mn,
          onCreateWorkspace: hn,
        })),
        (t[127] = je),
        (t[128] = $e),
        (t[129] = N),
        (t[130] = ye),
        (t[131] = I),
        (t[132] = $),
        (t[133] = an),
        (t[134] = on),
        (t[135] = sn),
        (t[136] = cn),
        (t[137] = ln),
        (t[138] = un),
        (t[139] = dn),
        (t[140] = fn),
        (t[141] = pn),
        (t[142] = mn),
        (t[143] = hn),
        (t[144] = M),
        (t[145] = gn))
      : (gn = t[145]),
    gn
  );
}
function ot(e) {
  return e + 1;
}
function st() {}
function ct(e) {
  let { signal: t } = e;
  return r.safeGet(`/accounts/check/{version}`, {
    parameters: { path: { version: `v4-2023-04-27` } },
    signal: t,
  });
}
function lt(e) {
  return (
    e.plan_type === `quorum` &&
    e.can_access_with_session !== !1 &&
    !e.is_deactivated
  );
}
function ut(e) {
  return e.plan_type === `quorum`;
}
function dt(e) {
  let { signal: t } = e;
  return r.safePost(`/quorum/refresh_enrollment_status`, { signal: t });
}
function ft() {
  return new Set();
}
var pt, q, mt;
function ht() {
  return (ht = e(() => {
    ((pt = O()),
      ue(),
      ne(),
      (q = w()),
      p(),
      S(),
      h(),
      _e(),
      o(),
      fe(),
      j(),
      P(),
      l(),
      Se(),
      s(),
      D(),
      Ue(),
      I(),
      L(),
      Ze(),
      rt(),
      (mt = E()));
  }))();
}
ht();
export { it as CfcVerificationPage };
//# sourceMappingURL=page-8fa594f75894.js.map
