import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Din as n,
  Gvt as r,
  KS as i,
  ME as ee,
  Nin as a,
  Oin as o,
  PE as s,
  QJt as te,
  YS as c,
  ZJt as l,
  cfn as u,
  eln as d,
  gsn as ne,
  qin as f,
  sfn as p,
} from "./app-shared-122c56612a72.js";
import {
  Mqt as m,
  cz as re,
  jqt as h,
  lz as g,
} from "./app-initial-69cd8dbddec5.js";
import { n as ie, t as _ } from "./checkbox-3b7a9aae2028.js";
function v(e) {
  let t = (0, y.c)(1),
    n;
  return (
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, b.jsx)(h, {
          layout: `page`,
          title: (0, b.jsx)(a, {
            id: `library.share.account.required`,
            defaultMessage: `Switch accounts to open this item`,
            description: `Shown on desktop when a Library share link targets a different account`,
          }),
          description: (0, b.jsx)(a, {
            id: `library.share.account.required.description`,
            defaultMessage: `Sign in to the account this link was shared with, then reopen the link`,
            description: `Recovery guidance for opening an account-targeted Library share link in the desktop app`,
          }),
        })),
        (t[0] = n))
      : (n = t[0]),
    n
  );
}
var y, b;
function x() {
  return (x = e(() => {
    ((y = p()), o(), m(), (b = d()));
  }))();
}
function S(e) {
  let n = (0, ae.c)(86),
    {
      invitation: r,
      accountId: o,
      canTrust: s,
      title: c,
      description: l,
      trustLabel: u,
      backLabel: d,
      isSessionCurrent: f,
      onAccepted: p,
      onExit: m,
      onEvent: g,
      messages: _,
    } = e,
    v = _ === void 0 ? oe : _,
    [y, b] = (0, C.useState)(!1),
    x = (0, C.useRef)(!1),
    S = (0, C.useRef)(!1),
    T = (0, C.useRef)(!1),
    [se] = (0, C.useState)(Date.now),
    ce = r.expires_at != null && Date.parse(r.expires_at) <= se,
    E = r.status === `pending` && !ce,
    D;
  n[0] === g ? (D = n[1]) : ((D = (e) => g?.(e)), (n[0] = g), (n[1] = D));
  let O = (0, C.useEffectEvent)(D),
    k;
  n[2] !== O || n[3] !== E
    ? ((k = () => (
        (x.current = !0),
        E && !S.current && ((S.current = !0), O({ action: `opened` })),
        () => {
          ((x.current = !1),
            queueMicrotask(() => {
              !x.current &&
                S.current &&
                O({
                  action: `closed`,
                  outcome: T.current ? `canceled` : void 0,
                });
            }));
        }
      )),
      (n[2] = O),
      (n[3] = E),
      (n[4] = k))
    : (k = n[4]);
  let A;
  (n[5] === E ? (A = n[6]) : ((A = [E]), (n[5] = E), (n[6] = A)),
    (0, C.useEffect)(k, A));
  let j;
  n[7] !== f || n[8] !== p || n[9] !== g
    ? ((j = async (e) => {
        let t = e === void 0 ? crypto.randomUUID() : e;
        x.current &&
          f() &&
          (g?.({ action: `open`, outcome: `started`, operationId: t }),
          await p(),
          g?.({ action: `open`, outcome: `succeeded`, operationId: t }));
      }),
      (n[7] = f),
      (n[8] = p),
      (n[9] = g),
      (n[10] = j))
    : (j = n[10]);
  let M = j,
    N;
  n[11] === g
    ? (N = n[12])
    : ((N = (e) => {
        let t = { operationId: crypto.randomUUID(), action: e };
        return (g?.({ ...t, outcome: `started` }), t);
      }),
      (n[11] = g),
      (n[12] = N));
  let P;
  n[13] !== o ||
  n[14] !== s ||
  n[15] !== r.expires_at ||
  n[16] !== r.invitation_id ||
  n[17] !== r.status ||
  n[18] !== f ||
  n[19] !== y
    ? ((P = async (e) => {
        if (
          !x.current ||
          !f() ||
          r.status !== `pending` ||
          (r.expires_at != null && Date.parse(r.expires_at) <= Date.now())
        )
          throw Error(`Invitation is no longer available`);
        let n = {
          additionalHeaders: { "ChatGPT-Account-ID": o },
          parameters: { path: { invitation_id: r.invitation_id } },
          expectedErrorStatuses: [403, 404, 409],
        };
        e === `accept`
          ? await t.safePost(`/sharing/invitations/{invitation_id}/accept`, {
              ...n,
              requestBody: s && y ? { always_accept_from_inviter: !0 } : void 0,
            })
          : await t.safePost(`/sharing/invitations/{invitation_id}/decline`, n);
      }),
      (n[13] = o),
      (n[14] = s),
      (n[15] = r.expires_at),
      (n[16] = r.invitation_id),
      (n[17] = r.status),
      (n[18] = f),
      (n[19] = y),
      (n[20] = P))
    : (P = n[20]);
  let F;
  n[21] !== f || n[22] !== g || n[23] !== m || n[24] !== M
    ? ((F = async (e, t, n) => {
        (g?.({ ...n, outcome: `succeeded` }),
          x.current && f() && (t === `accept` ? await M(n.operationId) : m()));
      }),
      (n[21] = f),
      (n[22] = g),
      (n[23] = m),
      (n[24] = M),
      (n[25] = F))
    : (F = n[25]);
  let I;
  n[26] === g
    ? (I = n[27])
    : ((I = (e, t, n) => {
        n != null && g?.({ ...n, outcome: `failed`, error: e });
      }),
      (n[26] = g),
      (n[27] = I));
  let L;
  n[28] !== N || n[29] !== P || n[30] !== F || n[31] !== I
    ? ((L = {
        networkMode: `always`,
        onMutate: N,
        mutationFn: P,
        onSuccess: F,
        onError: I,
      }),
      (n[28] = N),
      (n[29] = P),
      (n[30] = F),
      (n[31] = I),
      (n[32] = L))
    : (L = n[32]);
  let { mutate: R, isPending: z, isError: B, variables: le } = te(L);
  if (!E) {
    let e;
    n[33] !== r.status || n[34] !== v.accepted || n[35] !== v.unavailable
      ? ((e =
          r.status === `accepted`
            ? (0, w.jsx)(a, { ...v.accepted })
            : (0, w.jsx)(a, { ...v.unavailable })),
        (n[33] = r.status),
        (n[34] = v.accepted),
        (n[35] = v.unavailable),
        (n[36] = e))
      : (e = n[36]);
    let t;
    n[37] !== d ||
    n[38] !== r.status ||
    n[39] !== v.open ||
    n[40] !== m ||
    n[41] !== M
      ? ((t =
          r.status === `accepted`
            ? (0, w.jsx)(ee, {
                onClick: () => void M(),
                children: (0, w.jsx)(a, { ...v.open }),
              })
            : (0, w.jsx)(ee, { color: `outline`, onClick: m, children: d })),
        (n[37] = d),
        (n[38] = r.status),
        (n[39] = v.open),
        (n[40] = m),
        (n[41] = M),
        (n[42] = t))
      : (t = n[42]);
    let i;
    return (
      n[43] !== e || n[44] !== t
        ? ((i = (0, w.jsx)(h, { layout: `page`, title: e, actions: t })),
          (n[43] = e),
          (n[44] = t),
          (n[45] = i))
        : (i = n[45]),
      i
    );
  }
  let V;
  n[46] === m
    ? (V = n[47])
    : ((V = () => {
        ((T.current = !0), m());
      }),
      (n[46] = m),
      (n[47] = V));
  let H;
  n[48] !== z || n[49] !== R
    ? ((H = () => {
        z || R(`accept`);
      }),
      (n[48] = z),
      (n[49] = R),
      (n[50] = H))
    : (H = n[50]);
  let U = z && le === `decline`,
    W;
  n[51] === R
    ? (W = n[52])
    : ((W = () => R(`decline`)), (n[51] = R), (n[52] = W));
  let G;
  n[53] === v.decline
    ? (G = n[54])
    : ((G = (0, w.jsx)(a, { ...v.decline })), (n[53] = v.decline), (n[54] = G));
  let K;
  n[55] !== z || n[56] !== U || n[57] !== W || n[58] !== G
    ? ((K = (0, w.jsx)(ne, {
        color: `danger`,
        variant: `outline`,
        size: `xl`,
        type: `button`,
        disabled: z,
        loading: U,
        onClick: W,
        children: G,
      })),
      (n[55] = z),
      (n[56] = U),
      (n[57] = W),
      (n[58] = G),
      (n[59] = K))
    : (K = n[59]);
  let q = z && le === `accept`,
    J;
  n[60] === v.accept
    ? (J = n[61])
    : ((J = (0, w.jsx)(a, { ...v.accept })), (n[60] = v.accept), (n[61] = J));
  let Y;
  n[62] !== z || n[63] !== q || n[64] !== J
    ? ((Y = (0, w.jsx)(ne, {
        color: `primary`,
        size: `xl`,
        type: `submit`,
        disabled: z,
        loading: q,
        children: J,
      })),
      (n[62] = z),
      (n[63] = q),
      (n[64] = J),
      (n[65] = Y))
    : (Y = n[65]);
  let X;
  n[66] !== K || n[67] !== Y
    ? ((X = (0, w.jsxs)(w.Fragment, { children: [K, Y] })),
      (n[66] = K),
      (n[67] = Y),
      (n[68] = X))
    : (X = n[68]);
  let Z;
  n[69] !== s || n[70] !== z || n[71] !== y || n[72] !== u
    ? ((Z = s
        ? (0, w.jsx)(i, {
            children: (0, w.jsx)(ie, {
              checked: y,
              onCheckedChange: b,
              disabled: z,
              label: u,
            }),
          })
        : null),
      (n[69] = s),
      (n[70] = z),
      (n[71] = y),
      (n[72] = u),
      (n[73] = Z))
    : (Z = n[73]);
  let Q;
  n[74] !== B || n[75] !== v.failed
    ? ((Q = B
        ? (0, w.jsx)(i, {
            children: (0, w.jsx)(`p`, {
              role: `alert`,
              children: (0, w.jsx)(a, { ...v.failed }),
            }),
          })
        : null),
      (n[74] = B),
      (n[75] = v.failed),
      (n[76] = Q))
    : (Q = n[76]);
  let $;
  return (
    n[77] !== l ||
    n[78] !== z ||
    n[79] !== V ||
    n[80] !== H ||
    n[81] !== X ||
    n[82] !== Z ||
    n[83] !== Q ||
    n[84] !== c
      ? (($ = (0, w.jsxs)(re, {
          isDismissalDisabled: z,
          title: c,
          wrapTitle: !0,
          subtitle: l,
          onClose: V,
          onSubmit: H,
          footer: X,
          children: [Z, Q],
        })),
        (n[77] = l),
        (n[78] = z),
        (n[79] = V),
        (n[80] = H),
        (n[81] = X),
        (n[82] = Z),
        (n[83] = Q),
        (n[84] = c),
        (n[85] = $))
      : ($ = n[85]),
    $
  );
}
var ae, C, w, oe;
function T() {
  return (T = e(() => {
    ((ae = p()),
      f(),
      _(),
      l(),
      (C = u()),
      o(),
      r(),
      s(),
      c(),
      m(),
      g(),
      (w = d()),
      (oe = n({
        accepted: {
          id: `sharing.invitation.accepted`,
          defaultMessage: `This invitation was already accepted`,
          description: `Heading when a recipient reopens an accepted invitation`,
        },
        unavailable: {
          id: `sharing.invitation.unavailable`,
          defaultMessage: `This invitation is no longer available`,
          description: `An expired, declined, canceled, or unavailable sharing invitation`,
        },
        open: {
          id: `sharing.invitation.open`,
          defaultMessage: `Open in ChatGPT`,
          description: `Open the shared item from an accepted invitation`,
        },
        decline: {
          id: `sharing.invitation.decline`,
          defaultMessage: `Decline`,
          description: `Decline a sharing invitation without receiving access`,
        },
        accept: {
          id: `sharing.invitation.accept`,
          defaultMessage: `Accept invite`,
          description: `Accept access to shared content`,
        },
        failed: {
          id: `sharing.invitation.failed`,
          defaultMessage: `We couldn’t update your invitation. Please try again`,
          description: `Accepting or declining a sharing invitation failed`,
        },
      })));
  }))();
}
export { x as i, T as n, v as r, S as t };
//# sourceMappingURL=recipient-invitation-c038882ed35a.js.map
