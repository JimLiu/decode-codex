const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./credit-checkout-795f868a6cbe.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Bvt as n,
  GJt as r,
  Gvt as i,
  KJt as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  Qun as u,
  Rin as d,
  _7t as f,
  cfn as p,
  dYt as m,
  eln as h,
  f7t as g,
  lB as _,
  lkt as v,
  m7t as ee,
  mkt as y,
  okt as b,
  sB as te,
  sfn as x,
  uYt as S,
  ukt as ne,
  y7t as re,
} from "./app-shared-122c56612a72.js";
import {
  Ekt as ie,
  FEt as ae,
  Hcn as oe,
  MEt as C,
  Ucn as w,
  Wxn as T,
  Xkn as se,
  cAn as ce,
  jcn as le,
  vAn as E,
  yAn as ue,
} from "./app-initial-69cd8dbddec5.js";
import {
  Aa as D,
  Da as de,
  Ea as O,
  Oa as k,
  Ta as A,
  ka as fe,
} from "./app-primary-1a9a7a89414a.js";
function pe(e) {
  let t = (0, j.c)(31),
    { state: n, confirmed: r, checking: i, onContinue: a, onCheckAgain: c } = e,
    l = i !== void 0 && i,
    u;
  t[0] === n
    ? (u = t[1])
    : ((u =
        n === `pending` &&
        (0, M.jsx)(s, {
          id: `chatgpt.workCreditContinuation.pending`,
          defaultMessage: `Checking your available usage…`,
          description: `Status below a credit-paused Work response while verifying available usage before the user can continue the task`,
        })),
      (t[0] = n),
      (t[1] = u));
  let d;
  t[2] !== r || t[3] !== n
    ? ((d =
        n === `ready` &&
        r &&
        (0, M.jsx)(s, {
          id: `MessageError.workCreditContinuation.ready.inline`,
          defaultMessage: `Credits added. Your task can now continue.`,
          description: `Confirmation below a paused Work response after credits and available usage are verified. The user must click Continue task to resume.`,
        })),
      (t[2] = r),
      (t[3] = n),
      (t[4] = d))
    : (d = t[4]);
  let f;
  t[5] !== r || t[6] !== n
    ? ((f =
        n === `ready` &&
        !r &&
        (0, M.jsx)(s, {
          id: `MessageError.workCreditContinuation.ready.available`,
          defaultMessage: `Your task can now continue`,
          description: `Notice below a usage-paused Work response when capacity is available. Continue task resumes only when clicked.`,
        })),
      (t[5] = r),
      (t[6] = n),
      (t[7] = f))
    : (f = t[7]);
  let p;
  t[8] === n
    ? (p = t[9])
    : ((p =
        n === `limited` &&
        (0, M.jsx)(s, {
          id: `MessageError.workCreditContinuation.limited`,
          defaultMessage: `This task still has a usage limit. Check your usage before continuing.`,
          description: `Notice below a paused Work response when payment succeeded but usage or spending limits still prevent continuation.`,
        })),
      (t[8] = n),
      (t[9] = p));
  let m;
  t[10] !== r || t[11] !== n
    ? ((m =
        n === `unavailable` &&
        r &&
        (0, M.jsx)(s, {
          id: `MessageError.workCreditContinuation.unavailable`,
          defaultMessage: `We couldn’t check your available usage. Your payment is confirmed. Try checking again.`,
          description: `Notice below a paused Work response when payment succeeded but checking usage failed. Ask the user to retry, not pay again.`,
        })),
      (t[10] = r),
      (t[11] = n),
      (t[12] = m))
    : (m = t[12]);
  let h;
  t[13] !== r || t[14] !== n
    ? ((h =
        n === `unavailable` &&
        !r &&
        (0, M.jsx)(s, {
          id: `MessageError.workCreditContinuation.unavailable.retry`,
          defaultMessage: `We couldn’t continue your task. Try checking again.`,
          description: `Notice below a paused Work response when an explicit continuation attempt fails. Check again retries the usage check.`,
        })),
      (t[13] = r),
      (t[14] = n),
      (t[15] = h))
    : (h = t[15]);
  let g;
  t[16] !== u ||
  t[17] !== d ||
  t[18] !== f ||
  t[19] !== p ||
  t[20] !== m ||
  t[21] !== h
    ? ((g = (0, M.jsxs)(`div`, { children: [u, d, f, p, m, h] })),
      (t[16] = u),
      (t[17] = d),
      (t[18] = f),
      (t[19] = p),
      (t[20] = m),
      (t[21] = h),
      (t[22] = g))
    : (g = t[22]);
  let _;
  t[23] !== l || t[24] !== c || t[25] !== a || t[26] !== n
    ? ((_ =
        n !== `pending` &&
        (0, M.jsx)(o, {
          color: n === `ready` ? `primary` : `outlineGhost`,
          size: `recoveryAction`,
          radius: `full`,
          onClick: n === `ready` ? a : c,
          disabled: n !== `ready` && l,
          children:
            n === `ready`
              ? (0, M.jsx)(s, {
                  id: `MessageError.workCreditContinuation.continue`,
                  defaultMessage: `Continue task`,
                  description: `Short button below a paused Work response after usage is restored. Sends a follow-up asking ChatGPT to continue.`,
                })
              : (0, M.jsx)(s, {
                  id: `MessageError.workCreditContinuation.checkAgain`,
                  defaultMessage: `Check again`,
                  description: `Button below a paused Work response after payment. Retries the usage check without another purchase.`,
                }),
        })),
      (t[23] = l),
      (t[24] = c),
      (t[25] = a),
      (t[26] = n),
      (t[27] = _))
    : (_ = t[27]);
  let v;
  return (
    t[28] !== g || t[29] !== _
      ? ((v = (0, M.jsxs)(`div`, {
          className: `flex flex-col items-center gap-3 text-center text-sm text-secondary`,
          role: `status`,
          "aria-live": `polite`,
          "aria-atomic": `true`,
          children: [g, _],
        })),
        (t[28] = g),
        (t[29] = _),
        (t[30] = v))
      : (v = t[30]),
    v
  );
}
var j, M;
function N() {
  return (N = e(() => {
    ((j = x()), c(), l(), (M = h()));
  }))();
}
function P(e) {
  let t = (0, ge.c)(76),
    { conversationId: i, task: a, children: o } = e,
    s = ee(r),
    c = d(),
    l = re(v),
    u = re(b),
    p = f(le, i),
    { data: h, isPending: g } = f(D, a),
    _ =
      h?.task?.accountId === a.accountId &&
      h.task.conversationId === a.conversationId &&
      h.task.messageId === a.messageId,
    y = h?.checkoutSessionId ?? null,
    x;
  t[0] !== y ||
  t[1] !== a.accountId ||
  t[2] !== a.conversationId ||
  t[3] !== a.messageId ||
  t[4] !== l
    ? ((x = JSON.stringify([a.accountId, l, a.conversationId, a.messageId, y])),
      (t[0] = y),
      (t[1] = a.accountId),
      (t[2] = a.conversationId),
      (t[3] = a.messageId),
      (t[4] = l),
      (t[5] = x))
    : (x = t[5]);
  let S = x,
    C;
  t[6] === S
    ? (C = t[7])
    : ((C = () => ({ owner: S, id: crypto.randomUUID(), reads: 0 })),
      (t[6] = S),
      (t[7] = C));
  let [w, T] = (0, F.useState)(C);
  w.owner !== S && T({ owner: S, id: crypto.randomUUID(), reads: 0 });
  let E = f(k, i),
    O;
  t[8] !== E || t[9] !== a || t[10] !== l
    ? ((O = me(E, a, l)), (t[8] = E), (t[9] = a), (t[10] = l), (t[11] = O))
    : (O = t[11]);
  let j = O,
    M = j?.submission ?? null,
    N;
  t[12] !== i ||
  t[13] !== s ||
  t[14] !== a.accountId ||
  t[15] !== a.conversationId ||
  t[16] !== a.messageId ||
  t[17] !== l
    ? ((N = () => {
        let e = s.get(de, i);
        return (
          e?.accountId === a.accountId &&
          e.conversationId === a.conversationId &&
          e.messageId === a.messageId &&
          s.get(v) === l
        );
      }),
      (t[12] = i),
      (t[13] = s),
      (t[14] = a.accountId),
      (t[15] = a.conversationId),
      (t[16] = a.messageId),
      (t[17] = l),
      (t[18] = N))
    : (N = t[18]);
  let P = N,
    L;
  t[19] !== u ||
  t[20] !== y ||
  t[21] !== _ ||
  t[22] !== P ||
  t[23] !== p ||
  t[24] !== s.query ||
  t[25] !== M ||
  t[26] !== a ||
  t[27] !== w.reads
    ? ((L = (e, t) =>
        _ &&
        M == null &&
        w.reads < 11 &&
        !t &&
        P() &&
        s.query.getData(D, a)?.checkoutSessionId === y &&
        e != null &&
        !e.spend_control?.reached &&
        !e.credits?.overage_limit_reached &&
        !e.credits?.has_credits &&
        !e.credits?.unlimited &&
        A(e, a.accountId, u, p.slug) === `limited`),
      (t[19] = u),
      (t[20] = y),
      (t[21] = _),
      (t[22] = P),
      (t[23] = p),
      (t[24] = s.query),
      (t[25] = M),
      (t[26] = a),
      (t[27] = w.reads),
      (t[28] = L))
    : (L = t[28]);
  let R = L,
    z;
  t[29] !== y ||
  t[30] !== a.accountId ||
  t[31] !== a.conversationId ||
  t[32] !== a.messageId ||
  t[33] !== w.id ||
  t[34] !== l
    ? ((z = [
        `rate-limit-status`,
        `work-credit-continuation`,
        a.accountId,
        l,
        a.conversationId,
        a.messageId,
        y,
        w.id,
      ]),
      (t[29] = y),
      (t[30] = a.accountId),
      (t[31] = a.conversationId),
      (t[32] = a.messageId),
      (t[33] = w.id),
      (t[34] = l),
      (t[35] = z))
    : (z = t[35]);
  let B;
  t[36] !== y ||
  t[37] !== _ ||
  t[38] !== P ||
  t[39] !== s.query ||
  t[40] !== a ||
  t[41] !== w.id
    ? ((B = async (e) => {
        let { signal: t } = e,
          n = await te({ signal: t });
        return (
          _ &&
            P() &&
            s.query.getData(D, a)?.checkoutSessionId === y &&
            T((e) => (e.id === w.id ? { ...e, reads: e.reads + 1 } : e)),
          n
        );
      }),
      (t[36] = y),
      (t[37] = _),
      (t[38] = P),
      (t[39] = s.query),
      (t[40] = a),
      (t[41] = w.id),
      (t[42] = B))
    : (B = t[42]);
  let V;
  t[43] === R
    ? (V = t[44])
    : ((V = (e) => (R(e.state.data, e.state.status === `error`) ? 2e3 : !1)),
      (t[43] = R),
      (t[44] = V));
  let H;
  t[45] !== z || t[46] !== B || t[47] !== V
    ? ((H = {
        queryKey: z,
        queryFn: B,
        retry: !1,
        select: void 0,
        staleTime: 0,
        refetchInterval: V,
        refetchIntervalInBackground: !1,
        refetchOnMount: `always`,
      }),
      (t[45] = z),
      (t[46] = B),
      (t[47] = V),
      (t[48] = H))
    : (H = t[48]);
  let U = H,
    { data: W, isPending: _e, isFetching: G, isError: K } = m(U),
    q;
  t[49] !== u ||
  t[50] !== K ||
  t[51] !== p ||
  t[52] !== a.accountId ||
  t[53] !== W
    ? ((q = K ? `unavailable` : A(W, a.accountId, u, p.slug)),
      (t[49] = u),
      (t[50] = K),
      (t[51] = p),
      (t[52] = a.accountId),
      (t[53] = W),
      (t[54] = q))
    : (q = t[54]);
  let ve = q;
  if (M === `complete`) return null;
  let J = M ?? (_e || G || g || R(W, K) ? `pending` : ve);
  if (!_ && M == null && J !== `ready`) return o;
  let Y;
  t[55] !== i ||
  t[56] !== c ||
  t[57] !== P ||
  t[58] !== s ||
  t[59] !== a ||
  t[60] !== U ||
  t[61] !== l
    ? ((Y = async () => {
        let e = me(s.get(k, i), a, l);
        if (l == null || !P() || e?.submission === `pending`) return;
        let t = c.formatMessage({
            id: `MessageError.workCreditContinuation.prompt`,
            defaultMessage: `Continue this task`,
            description: `User follow-up sent by Continue task after usage is restored. Asks ChatGPT to resume the paused Work task.`,
          }),
          r = oe(s.get, i),
          o = {
            task: a,
            userId: l,
            followup: e?.followup ?? ie({ prompt: t, systemHints: r }),
            submission: `pending`,
          };
        s.set(k, i, o);
        let u = () => s.get(k, i) === o,
          d = () => {
            let e = s.get(ne);
            return (
              e.status === `allowed` &&
              `accountId` in e &&
              e.accountId === a.accountId &&
              s.get(v) === l
            );
          },
          f = () => u() && d() && s.get(fe, i)?.messageId === a.messageId,
          p = (e) => {
            u() && s.set(k, i, { ...o, submission: e });
          };
        try {
          let e = s.get(se, i),
            [c, l] = await Promise.all([
              s.queryClient.fetchQuery(U),
              n.safeGet(`/conversations/{conversation_id}`, {
                parameters: {
                  path: { conversation_id: a.conversationId },
                  query: { num_turns: 1 },
                },
                additionalHeaders:
                  e == null ? void 0 : { "chatgpt-project-id": e },
              }),
            ]);
          if (!u() || !P()) {
            p(`unavailable`);
            return;
          }
          if (l.current_node !== a.messageId || ue(l.async_status)) {
            (p(`complete`), await he(a));
            return;
          }
          let m = s.get(le, i);
          if (A(c, a.accountId, s.get(b), m.slug) !== `ready`) {
            p(null);
            return;
          }
          (await ae(s, {
            conversationId: i,
            conversationOrigin: `tpp`,
            parentMessageId: a.messageId,
            prompt: t,
            model: m.slug,
            thinkingEffort: m.thinkingEffort,
            projectId: e,
            systemHints: r,
            tppExecutionTarget: s.get(ce, i),
            userCompletionMessages: o.followup,
            isSubmissionCurrent: () => u() && P(),
            isRequestCurrent: f,
            requireDispatchAcceptance: !0,
            canRestoreCurrentNodeOnDispatchFailure: f,
          })) == null || !d()
            ? p(`unavailable`)
            : u() && (p(`complete`), await he(a));
        } catch {
          p(`unavailable`);
        }
      }),
      (t[55] = i),
      (t[56] = c),
      (t[57] = P),
      (t[58] = s),
      (t[59] = a),
      (t[60] = U),
      (t[61] = l),
      (t[62] = Y))
    : (Y = t[62]);
  let X = Y,
    Z;
  t[63] === X
    ? (Z = t[64])
    : ((Z = () => {
        X();
      }),
      (t[63] = X),
      (t[64] = Z));
  let Q;
  t[65] !== i || t[66] !== j || t[67] !== s || t[68] !== S
    ? ((Q = () => {
        (j != null &&
          s.get(k, i) === j &&
          s.set(k, i, { ...j, submission: null }),
          T({ owner: S, id: crypto.randomUUID(), reads: 0 }));
      }),
      (t[65] = i),
      (t[66] = j),
      (t[67] = s),
      (t[68] = S),
      (t[69] = Q))
    : (Q = t[69]);
  let $;
  return (
    t[70] !== _ || t[71] !== G || t[72] !== J || t[73] !== Z || t[74] !== Q
      ? (($ = (0, I.jsx)(pe, {
          confirmed: _,
          state: J,
          checking: G,
          onContinue: Z,
          onCheckAgain: Q,
        })),
        (t[70] = _),
        (t[71] = G),
        (t[72] = J),
        (t[73] = Z),
        (t[74] = Q),
        (t[75] = $))
      : ($ = t[75]),
    $
  );
}
function me(e, t, n) {
  return e?.userId === n &&
    e.task.accountId === t.accountId &&
    e.task.conversationId === t.conversationId &&
    e.task.messageId === t.messageId
    ? e
    : null;
}
async function he(e) {
  await (
    await u(
      async () => {
        let { clearCreditPurchaseTask: e } = await import(
          `./credit-checkout-795f868a6cbe.js`
        );
        return { clearCreditPurchaseTask: e };
      },
      __vite__mapDeps([0, 1, 2, 3]),
      import.meta.url,
    )
  ).clearCreditPurchaseTask(e);
}
var ge, F, I;
function L() {
  return (L = e(() => {
    ((ge = x()),
      S(),
      g(),
      (F = p()),
      c(),
      y(),
      _(),
      a(),
      E(),
      w(),
      i(),
      T(),
      C(),
      N(),
      O(),
      (I = h()),
      t());
  }))();
}
L();
export { P as WorkCreditContinuation };
//# sourceMappingURL=continuation-e06d082d48f7.js.map
