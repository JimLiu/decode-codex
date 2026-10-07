import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bdn as t,
  Bvt as n,
  DCt as r,
  FG as i,
  GJt as a,
  Gvt as o,
  Hdn as s,
  KJt as c,
  OCt as l,
  PG as u,
  Y5t as d,
  cfn as f,
  dYt as p,
  eln as m,
  f7t as h,
  i7t as g,
  jjt as _,
  kjt as v,
  m7t as y,
  sfn as b,
  uYt as x,
  udn as S,
} from "./app-shared-122c56612a72.js";
import {
  Is as C,
  Ls as w,
  W7 as T,
  Yat as E,
  Zat as D,
  mo as O,
  po as k,
} from "./app-initial-69cd8dbddec5.js";
import { n as A, t as j } from "./open-status-c9d5e9a64f37.js";
import { i as M, n as N, r as P, t as F } from "./flow-3280852e9ad1.js";
import { i as I, n as L } from "./routing-13b3c62940f3.js";
function R(e) {
  return (
    e instanceof v &&
    (e.errorKind === `network` ||
      e.status === 408 ||
      (e.status >= 500 && e.status < 600))
  );
}
var z;
function B() {
  return (B = e(() => {
    (o(),
      M(),
      _(),
      (z = (e, t) => {
        let r,
          i = !1,
          a,
          o,
          s = async () => {
            let e =
                o?.business_profile_id ??
                t?.currentRequest?.business_profile_id,
              r = o?.id ?? t?.currentRequest?.verification_workflow_id;
            if (!e || !r) throw Error(`Verification has not started`);
            for (let t = 0; ; t++)
              try {
                return (
                  (o = (
                    await n.safeGet(
                      `/chat/frontend/v1/business-profiles/{business_profile_id}/verification-flows/{flow_id}`,
                      {
                        additionalHeaders: { "x-openai-use-sheep": `1` },
                        parameters: {
                          path: { business_profile_id: e, flow_id: r },
                        },
                      },
                    )
                  ).flow),
                  o
                );
              } catch (e) {
                if (t >= 2 || !R(e)) throw e;
                await new Promise((e) => setTimeout(e, 500));
              }
          },
          c = () => {
            if (!o) throw Error(`Verification has not started`);
            switch (
              ([
                `pending`,
                `in_progress`,
                `needs_information`,
                `under_review`,
              ].includes(o.status) || t?.onTerminal(),
              o.status)
            ) {
              case `approved`:
                return `success`;
              case `cancelled`:
              case `withdrawn`:
                return `cancelled`;
              case `rejected`:
              case `conflicted`:
              case `expired`:
              case `superseded`:
              case `partially_approved`:
                return `failed`;
              case `pending`:
              case `in_progress`:
              case `needs_information`:
                return o.status;
              case `under_review`:
                return `review`;
            }
          },
          l = async () => {
            for (let e = 0; e < 20; e++) {
              let e = await s();
              if (
                e.action_required ||
                ![
                  `pending`,
                  `in_progress`,
                  `needs_information`,
                  `under_review`,
                ].includes(e.status) ||
                e.status === `under_review` ||
                e.phone_verification_outcome != null ||
                e.verifications.some(
                  (t) =>
                    t.originating_flow_id === e.id &&
                    t.target_kind === `phone` &&
                    [`passed`, `failed`, `inconclusive`, `cancelled`].includes(
                      t.status,
                    ),
                )
              )
                return e;
              await new Promise((e) => setTimeout(e, 500));
            }
            throw Error(`Verification is not ready; retry to resume this flow`);
          },
          u = () => {
            let e = o?.verifications.find((e) =>
                a
                  ? e.id === a.verificationId
                  : e.originating_flow_id === o?.id &&
                    e.target_kind === `phone`,
              ),
              t = o?.action_required,
              n = t?.verification_method ?? e?.verification_type,
              r = a?.confirmation?.delivery;
            return (
              r ??
                (n === `sms_otp`
                  ? (r = `sms`)
                  : n === `phone_vc_otp` && (r = `call`)),
              {
                step: `delivery_pending`,
                destination:
                  t?.masked_destination ?? e?.masked_destination ?? void 0,
                delivery: r,
                resendAvailableAt: e?.otp_resend_available_at ?? void 0,
              }
            );
          },
          d = () => {
            let e = c();
            if (!o || [`success`, `cancelled`, `failed`, `review`].includes(e))
              return ((a = void 0), { step: e });
            let t = o.verifications.find(
              (e) =>
                e.originating_flow_id === o?.id && e.target_kind === `phone`,
            );
            if (
              o.phone_verification_outcome != null ||
              (t && [`failed`, `inconclusive`, `cancelled`].includes(t.status))
            )
              return (
                (a = void 0),
                {
                  step: `delivery`,
                  destination: t?.masked_destination ?? void 0,
                  availableDeliveries: [],
                  phoneAttemptUnavailable: !0,
                }
              );
            if (t?.status === `passed`) return ((a = void 0), { step: e });
            let n = o.action_required;
            if (a) {
              let e = o.verifications.find((e) => e.id === a?.verificationId);
              if (
                n?.type === `submit_otp` &&
                n.verification_id === a.verificationId &&
                (a.confirmation != null ||
                  (e?.otp_send_count ?? 0) > a.baselineSendCount)
              )
                a = void 0;
              else return u();
            }
            if (i && n?.type === `submit_otp`) return { step: `pending` };
            if (!n) return { step: e };
            if (n.type === `submit_otp`) {
              if (
                n.verification_method !== `sms_otp` &&
                n.verification_method !== `phone_vc_otp`
              )
                throw Error(`Unsupported verification method`);
              return {
                step: `code`,
                destination: n.masked_destination,
                delivery: n.verification_method === `sms_otp` ? `sms` : `call`,
                resendAvailableAt: t?.otp_resend_available_at ?? void 0,
              };
            }
            if (n.type === `retry_otp_delivery`) {
              if (
                n.verification_method !== `sms_otp` &&
                n.verification_method !== `phone_vc_otp`
              )
                throw Error(`Unsupported verification method`);
              let e = n.verification_method === `sms_otp` ? `sms` : `call`;
              return { ...u(), availableDeliveries: [e] };
            }
            let r = [];
            for (let e of n.destination_channels ?? [])
              e === `sms`
                ? r.push(`sms`)
                : e === `phone_voice_call` && r.push(`call`);
            let s = P()?.channel === `phone_voice_call` ? `call` : `sms`,
              l = r.includes(s) ? s : r[0];
            if (!l) throw Error(`No phone verification channel available`);
            return {
              step: `delivery`,
              destination: n.masked_destination,
              delivery: l,
              availableDeliveries: r,
            };
          },
          f = async () => {
            for (let e = 0; e < 20; e++) {
              try {
                await s();
              } catch (e) {
                if (e instanceof Error && e.name === `AbortError`) throw e;
                return u();
              }
              let e = d();
              if (e.step !== `delivery_pending`) return e;
              await new Promise((e) => setTimeout(e, 500));
            }
            return u();
          },
          p = async (e, t, r) => {
            let i = e.action_required;
            if (i?.type !== `confirm_verification_destination`)
              throw Error(`No verification destination available`);
            let o = a;
            a = {
              verificationId: i.verification_id,
              baselineSendCount:
                e.verifications.find((e) => e.id === i.verification_id)
                  ?.otp_send_count ?? 0,
              confirmation: { delivery: t, testPhoneNumber: r },
            };
            try {
              if (
                !(
                  await n.safePost(
                    `/chat/frontend/v1/business-profiles/{business_profile_id}/verification-flows/{flow_id}/verifications/{verification_id}/destination-confirmation`,
                    {
                      additionalHeaders: { "x-openai-use-sheep": `1` },
                      parameters: {
                        path: {
                          business_profile_id: e.business_profile_id,
                          flow_id: e.id,
                          verification_id: i.verification_id,
                        },
                      },
                      requestBody: {
                        confirmed: !0,
                        destination_channel:
                          t === `sms` ? `sms` : `phone_voice_call`,
                        test_phone_number: r,
                      },
                    },
                  )
                ).accepted
              )
                throw Error(`Destination confirmation not accepted`);
            } catch (e) {
              if (!R(e)) throw ((a = o), e);
            }
            return f();
          },
          m = t?.currentRequest?.status ?? `account`;
        return {
          initialStep: m === `under_review` ? `review` : m,
          getApprovedProfileId: () =>
            o?.status === `approved` ? o.business_profile_id : void 0,
          resume: async () => {
            let r =
                o?.business_profile_id ??
                t?.currentRequest?.business_profile_id,
              i = o?.id ?? t?.currentRequest?.verification_workflow_id;
            if (!r || !i) throw Error(`Verification has not started`);
            return (
              (o = (
                await n.safePost(
                  `/chat/frontend/v1/business-profiles/{business_profile_id}/verification-flows/{flow_id}/resume`,
                  {
                    additionalHeaders: { "x-openai-use-sheep": `1` },
                    parameters: {
                      path: { business_profile_id: r, flow_id: i },
                    },
                    requestBody: { business_entity_id: e },
                  },
                )
              ).flow),
              d()
            );
          },
          start: async () => {
            if ((!o && t?.currentRequest && (await s()), !o)) {
              r ||= t?.getIdempotencyKey() ?? crypto.randomUUID();
              let i = {
                business_entity_id: e,
                entity_key: t?.entityKey,
                entity_category: `local_business`,
                flow_type: `claim`,
                idempotency_key: r,
              };
              o = (
                await n.safePost(
                  `/chat/frontend/v1/business-profiles/verification-flows`,
                  {
                    additionalHeaders: { "x-openai-use-sheep": `1` },
                    requestBody: i,
                  },
                )
              ).flow;
            }
            return (await l(), d());
          },
          send: async (e, t) => {
            let n = await s(),
              r = d();
            return r.step !== `delivery` || r.phoneAttemptUnavailable
              ? r.step === `delivery_pending`
                ? f()
                : r
              : p(n, e, t);
          },
          resend: async () => {
            let e = await s(),
              t = a != null,
              r = d();
            if (
              (t && r.step !== `delivery_pending`) ||
              ![`code`, `delivery_pending`].includes(r.step)
            )
              return r;
            let i = e.action_required;
            if (
              i?.type === `confirm_verification_destination` &&
              a?.verificationId === i.verification_id &&
              a.confirmation
            )
              return p(
                e,
                a.confirmation.delivery,
                a.confirmation.testPhoneNumber,
              );
            if (i?.type !== `submit_otp` && i?.type !== `retry_otp_delivery`)
              return f();
            let o = a;
            a = {
              verificationId: i.verification_id,
              baselineSendCount:
                e.verifications.find((e) => e.id === i.verification_id)
                  ?.otp_send_count ?? 0,
            };
            try {
              if (
                !(
                  await n.safePost(
                    `/chat/frontend/v1/business-profiles/{business_profile_id}/verification-flows/{flow_id}/verifications/{verification_id}/resend`,
                    {
                      additionalHeaders: { "x-openai-use-sheep": `1` },
                      parameters: {
                        path: {
                          business_profile_id: e.business_profile_id,
                          flow_id: e.id,
                          verification_id: i.verification_id,
                        },
                      },
                      requestBody: {},
                    },
                  )
                ).accepted
              )
                throw Error(`OTP resend not accepted`);
            } catch (e) {
              if (!R(e)) throw ((a = o), e);
            }
            return f();
          },
          verify: async (e) => {
            let t = await s();
            if (
              ![`pending`, `in_progress`, `needs_information`].includes(
                t.status,
              )
            )
              return c();
            let r = t.action_required;
            if (r?.type !== `submit_otp`)
              throw Error(`OTP submission is not available`);
            if (
              !(
                await n.safePost(
                  `/chat/frontend/v1/business-profiles/{business_profile_id}/verification-flows/{flow_id}/verifications/{verification_id}/phone-otp`,
                  {
                    additionalHeaders: { "x-openai-use-sheep": `1` },
                    parameters: {
                      path: {
                        business_profile_id: t.business_profile_id,
                        flow_id: t.id,
                        verification_id: r.verification_id,
                      },
                    },
                    requestBody: { code: e },
                  },
                )
              ).accepted
            )
              throw Error(`OTP not accepted`);
            return ((i = !0), await s(), c());
          },
          check: async () => (await s(), d()),
          cancel: async () => {
            let e = await s();
            if (
              ((o = (
                await n.safePost(
                  `/chat/frontend/v1/business-profiles/{business_profile_id}/verification-flows/{flow_id}/cancel`,
                  {
                    additionalHeaders: { "x-openai-use-sheep": `1` },
                    parameters: {
                      path: {
                        business_profile_id: e.business_profile_id,
                        flow_id: e.id,
                      },
                    },
                    requestBody: {},
                  },
                )
              ).flow),
              c() !== `cancelled`)
            )
              throw Error(`Claim was not cancelled`);
          },
        };
      }));
  }))();
}
function V(e) {
  let t = (0, W.c)(6),
    {
      business: n,
      renderClaimButton: r,
      businessPreview: a,
      renderMetadata: o,
    } = e,
    { userId: s, accountId: c } = i(),
    l = `${c}:${s}:${n.entity_lookup_id ?? String(n.id)}`,
    u;
  return (
    t[0] !== n || t[1] !== a || t[2] !== r || t[3] !== o || t[4] !== l
      ? ((u = (0, K.jsx)(
          H,
          {
            business: n,
            renderClaimButton: r,
            businessPreview: a,
            renderMetadata: o,
          },
          l,
        )),
        (t[0] = n),
        (t[1] = a),
        (t[2] = r),
        (t[3] = o),
        (t[4] = l),
        (t[5] = u))
      : (u = t[5]),
    u
  );
}
function H(e) {
  let t = (0, W.c)(42),
    {
      business: r,
      renderClaimButton: o,
      businessPreview: s,
      renderMetadata: c,
    } = e,
    l = y(a),
    u = g(),
    d;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = T({ browser: !0 })), (t[0] = d))
    : (d = t[0]);
  let f = d,
    { email: m, userId: h, accountId: _ } = i(),
    v = O(),
    b = (0, G.useContext)(C),
    x = r.entity_lookup_id ?? (r.provider ? null : r.id),
    S = typeof x == `string` && /^lbe1_[A-Za-z0-9_-]{24}$/.test(x) ? x : null,
    [w, D] = (0, G.useState)(null),
    k;
  t[1] !== _ || t[2] !== S || t[3] !== h
    ? ((k = [`business-profile-eligibility`, _, h, S]),
      (t[1] = _),
      (t[2] = S),
      (t[3] = h),
      (t[4] = k))
    : (k = t[4]);
  let A = !!S && !!h,
    M;
  t[5] === S
    ? (M = t[6])
    : ((M = () => {
        if (!S) throw Error(`Missing business entity ID`);
        return n.safePost(`/chat/frontend/v1/business-profiles/resolve`, {
          additionalHeaders: { "x-openai-use-sheep": `1` },
          requestBody: {
            provider: `chatgpt-local-business-entity-lookup`,
            provider_business_id: S,
          },
        });
      }),
      (t[5] = S),
      (t[6] = M));
  let N;
  t[7] !== k || t[8] !== A || t[9] !== M
    ? ((N = { queryKey: k, enabled: A, staleTime: 0, queryFn: M }),
      (t[7] = k),
      (t[8] = A),
      (t[9] = M),
      (t[10] = N))
    : (N = t[10]);
  let { data: P, refetch: I } = p(N),
    R;
  t[11] === I
    ? (R = t[12])
    : ((R = () => {
        (D(null), I());
      }),
      (t[11] = I),
      (t[12] = R));
  let B = R,
    V;
  t[13] !== B || t[14] !== u || t[15] !== w
    ? ((V = (e) => {
        let t = w?.getApprovedProfileId();
        t != null && (B(), u(L(t, e)));
      }),
      (t[13] = B),
      (t[14] = u),
      (t[15] = w),
      (t[16] = V))
    : (V = t[16]);
  let H = V,
    J =
      P?.ownership_state_enabled &&
      (P.ownership?.available_action === `claim` ||
        (P.ownership?.available_action === `view_request` &&
          P.ownership.current_request?.kind === `claim`)),
    Y;
  if (
    t[17] !== _ ||
    t[18] !== J ||
    t[19] !== r.entity_key ||
    t[20] !== r.phone ||
    t[21] !== P?.ownership?.current_request ||
    t[22] !== P?.profiles ||
    t[23] !== m ||
    t[24] !== S ||
    t[25] !== o ||
    t[26] !== c ||
    t[27] !== l ||
    t[28] !== h
  ) {
    let e = P?.profiles.some(U) ?? !1;
    ((Y = c(
      e,
      S && m && r.phone && J && !e
        ? o(() => {
            let e = `${_}:${h}:${S}`,
              t = l.get(q)[e];
            D(
              z(S, {
                entityKey: r.entity_key,
                currentRequest: P?.ownership?.current_request,
                getIdempotencyKey: () => {
                  let n = l.get(q)[e] ?? crypto.randomUUID();
                  return ((t = n), l.set(q, (t) => ({ ...t, [e]: n })), n);
                },
                onTerminal: () =>
                  l.set(q, (n) => {
                    if (n[e] !== t) return n;
                    let r = { ...n };
                    return (delete r[e], r);
                  }),
              }),
            );
          }, P?.ownership?.current_request)
        : null,
    )),
      (t[17] = _),
      (t[18] = J),
      (t[19] = r.entity_key),
      (t[20] = r.phone),
      (t[21] = P?.ownership?.current_request),
      (t[22] = P?.profiles),
      (t[23] = m),
      (t[24] = S),
      (t[25] = o),
      (t[26] = c),
      (t[27] = l),
      (t[28] = h),
      (t[29] = Y));
  } else Y = t[29];
  let X;
  t[30] !== r ||
  t[31] !== s ||
  t[32] !== B ||
  t[33] !== m ||
  t[34] !== b ||
  t[35] !== H ||
  t[36] !== v ||
  t[37] !== w
    ? ((X =
        w &&
        r.phone &&
        m &&
        (0, K.jsx)(F, {
          initialStep: w.initialStep,
          business: {
            ...r,
            phone: r.phone,
            photoUrl:
              b === `restricted` || v?.shouldBlockExternalEgress
                ? void 0
                : (E(
                    r,
                    v?.conversationType === `sidebar`
                      ? v.contentReferences
                      : void 0,
                  ) ?? void 0),
          },
          businessPreview: s,
          businessHours: (0, K.jsx)(j, { business: r, showHourDetail: !0 }),
          actions: {
            email: m,
            onStartVerification: w.start,
            onResumeClaim: w.resume,
            onSendCode: w.send,
            onResendCode: w.resend,
            onVerifyCode: w.verify,
            onCheckClaim: w.check,
            onCancelClaim: w.cancel,
            onManageProfile: f ? () => H(`dashboard`) : void 0,
            onEditHours: f ? () => H(`edit/hours`) : void 0,
          },
          onClose: B,
        })),
      (t[30] = r),
      (t[31] = s),
      (t[32] = B),
      (t[33] = m),
      (t[34] = b),
      (t[35] = H),
      (t[36] = v),
      (t[37] = w),
      (t[38] = X))
    : (X = t[38]);
  let Z;
  return (
    t[39] !== Y || t[40] !== X
      ? ((Z = (0, K.jsxs)(K.Fragment, { children: [Y, X] })),
        (t[39] = Y),
        (t[40] = X),
        (t[41] = Z))
      : (Z = t[41]),
    Z
  );
}
function U(e) {
  return e.allowed_actions.includes(`manage`);
}
var W, G, K, q;
function J() {
  return (J = e(() => {
    ((W = b()),
      x(),
      h(),
      (G = f()),
      d(),
      S(),
      u(),
      o(),
      k(),
      D(),
      A(),
      w(),
      c(),
      r(),
      N(),
      I(),
      B(),
      (K = m()),
      (q = l(
        `business-claim-retry-keys`,
        {},
        { coerceStoredValue: (e) => t(s(), s()).catch({}).parse(e) },
      )));
  }))();
}
J();
export { V as BusinessClaimSurface };
//# sourceMappingURL=claim-surface-2856dae30446.js.map
