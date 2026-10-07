import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ev as t,
  GJt as n,
  KJt as r,
  KS as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  QT as l,
  Rin as u,
  UPt as d,
  XT as f,
  Y5t as p,
  YPt as m,
  YS as h,
  _7t as g,
  cfn as _,
  d7t as v,
  eln as y,
  ex as b,
  f7t as x,
  gsn as S,
  lkt as C,
  m7t as w,
  mkt as T,
  okt as E,
  qin as D,
  sfn as O,
  y7t as k,
} from "./app-shared-122c56612a72.js";
import {
  $H as A,
  A5t as j,
  B0t as M,
  D5t as N,
  GV as P,
  HV as F,
  IR as I,
  JR as ee,
  Jen as te,
  MR as L,
  NR as R,
  Q5t as ne,
  QH as re,
  RR as z,
  V0t as ie,
  WV as B,
  XH as V,
  XR as H,
  ZH as U,
  _st as ae,
  dst as W,
  eU as G,
  f7t as K,
  iR as oe,
  jR as q,
  kR as J,
  mst as se,
  nz as ce,
  oH as le,
  rR as Y,
  rz as X,
  s7t as ue,
  sH as de,
  sz as fe,
  z5t as pe,
} from "./app-initial-69cd8dbddec5.js";
import { t as me } from "./modal-permission-dropdown-954b1f549c6b.js";
import {
  n as he,
  r as ge,
  t as _e,
} from "./permission-dropdown-818e6d64545b.js";
import { n as ve, t as ye } from "./avatar-cb103a85d768.js";
import {
  a as be,
  c as xe,
  i as Se,
  n as Ce,
  o as we,
  r as Te,
  s as Ee,
  t as De,
} from "./state-23564e76f3cf.js";
import { n as Oe, r as ke } from "./share-button-6ee7eb92b65a.js";
import { n as Ae, t as je } from "./detail-section-state-29c2010a2f69.js";
import { n as Me, t as Ne } from "./collaborator-avatar-19505c4df544.js";
import { n as Pe, t as Fe } from "./facepile-1f8894c52ff1.js";
import { n as Ie, t as Le } from "./page-collaborator-colors-2637f2acbf72.js";
function Re(e) {
  let t = (0, Ke.c)(12),
    { children: n, dialog: r, renderDialog: i, target: a } = e,
    o = k(be),
    s = k(ae),
    c = k(te),
    l = k(C);
  if (!o || s === `unavailable` || c == null || l == null) {
    let e;
    t[0] === n ? (e = t[1]) : ((e = n?.(null)), (t[0] = n), (t[1] = e));
    let r;
    return (
      t[2] === e
        ? (r = t[3])
        : ((r = (0, Z.jsx)(Z.Fragment, { children: e })),
          (t[2] = e),
          (t[3] = r)),
      r
    );
  }
  let u = `${a.kind}:${a.id}`,
    d;
  return (
    t[4] !== c ||
    t[5] !== n ||
    t[6] !== r ||
    t[7] !== i ||
    t[8] !== u ||
    t[9] !== a ||
    t[10] !== l
      ? ((d = (0, Z.jsx)(
          ze,
          {
            accountId: c,
            dialog: r,
            renderDialog: i,
            target: a,
            userId: l,
            children: n,
          },
          u,
        )),
        (t[4] = c),
        (t[5] = n),
        (t[6] = r),
        (t[7] = i),
        (t[8] = u),
        (t[9] = a),
        (t[10] = l),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
function ze(e) {
  let t = (0, Ke.c)(10),
    n;
  t[0] !== e.accountId || t[1] !== e.userId
    ? ((n = { accountId: e.accountId, userId: e.userId }),
      (t[0] = e.accountId),
      (t[1] = e.userId),
      (t[2] = n))
    : (n = t[2]);
  let [r, i] = (0, qe.useState)(n),
    a = k(ae);
  if (r.accountId !== e.accountId || r.userId !== e.userId) {
    if (a !== `available`) {
      let n;
      t[3] === e.children
        ? (n = t[4])
        : ((n = e.children?.(null)), (t[3] = e.children), (t[4] = n));
      let r;
      return (
        t[5] === n
          ? (r = t[6])
          : ((r = (0, Z.jsx)(Z.Fragment, { children: n })),
            (t[5] = n),
            (t[6] = r)),
        r
      );
    }
    i({ accountId: e.accountId, userId: e.userId });
  }
  let o = `${e.accountId}:${e.userId}:${e.target.kind}:${e.target.id}`,
    s;
  return (
    t[7] !== e || t[8] !== o
      ? ((s = (0, Z.jsx)(Be, { ...e }, o)), (t[7] = e), (t[8] = o), (t[9] = s))
      : (s = t[9]),
    s
  );
}
function Be(e) {
  let t = (0, Ke.c)(91),
    {
      accountId: r,
      children: s,
      dialog: c,
      renderDialog: l,
      target: d,
      userId: f,
    } = e,
    p = l === void 0 || l,
    h = w(n),
    _ = u(),
    y = k(ae),
    b = y === `available`,
    [x, T] = v(),
    [E, D] = (0, qe.useState)(!1),
    O = c?.onOpenChange ?? D,
    A = (0, qe.useRef)(null),
    j = c?.triggerRef ?? A,
    M = g(Ce, d),
    [N, P] = (0, qe.useState)(Ge),
    F;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = {}), (t[0] = F))
    : (F = t[0]);
  let [L, R] = (0, qe.useState)(F),
    {
      data: ne,
      isError: re,
      isPending: z,
      refetch: ie,
      hasNextPage: B,
      fetchNextPage: V,
      isFetchingNextPage: H,
    } = g(Se, d),
    U,
    W,
    G,
    K,
    oe,
    q,
    J,
    le,
    Y,
    X,
    ue,
    de,
    pe,
    he;
  if (
    t[1] !== r ||
    t[2] !== b ||
    t[3] !== ne?.pages ||
    t[4] !== N ||
    t[5] !== c?.open ||
    t[6] !== B ||
    t[7] !== _ ||
    t[8] !== re ||
    t[9] !== z ||
    t[10] !== y ||
    t[11] !== E ||
    t[12] !== M ||
    t[13] !== ie ||
    t[14] !== L ||
    t[15] !== h ||
    t[16] !== x ||
    t[17] !== O ||
    t[18] !== T ||
    t[19] !== d ||
    t[20] !== j ||
    t[21] !== f
  ) {
    let e = (b && !re ? ne?.pages.flatMap(We) : void 0)
        ?.flatMap(He)
        .filter((e) => {
          let { request: t, recipient: n } = e,
            r = De(t.request_id, n?.principal);
          return !N.has(r) && !M?.has(r);
        }),
      n = y === `loading` || (b && z),
      s = y === `error` || (b && re);
    K = (c?.open ?? E) || x.get(`review_access_requests`) === `1`;
    let l;
    t[36] !== r || t[37] !== L || t[38] !== h || t[39] !== d || t[40] !== f
      ? ((l = async (e, t) => {
          let { request: n, recipient: i } = e,
            a = De(n.request_id, i?.principal);
          P((e) => new Set(e).add(a));
          try {
            await xe(
              h,
              d,
              t === `approve`
                ? {
                    accountId: r,
                    userId: f,
                    requestId: n.request_id,
                    recipient: i?.principal,
                    decision: t,
                    role: L[a] ?? n.requested_role ?? `viewer`,
                  }
                : {
                    accountId: r,
                    userId: f,
                    requestId: n.request_id,
                    recipient: i?.principal,
                    decision: t,
                  },
            );
          } catch (e) {
            let t = e;
            if (
              t instanceof Error &&
              t.message === `access_request_decision_pending`
            )
              return;
            (P((e) => {
              let t = new Set(e);
              return (t.delete(a), t);
            }),
              h.get(te) === r &&
                h.get(C) === f &&
                h.get(m).danger(
                  (0, Z.jsx)(o, {
                    id: `codex.pages.accessRequests.decisionError`,
                    defaultMessage: `Could not update this access request. Try again`,
                    description: `Error toast when granting or rejecting a Page or Space access request fails`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `codex.pages.accessRequests.decisionError`,
                    },
                  },
                ));
          }
        }),
        (t[36] = r),
        (t[37] = L),
        (t[38] = h),
        (t[39] = d),
        (t[40] = f),
        (t[41] = l))
      : (l = t[41]);
    let u = l;
    ((he =
      e != null && e.length > 0
        ? (0, Z.jsx)(a, {
            ref: (e) => (
              (j.current = e),
              () => {
                j.current === e && (j.current = null);
              }
            ),
            "aria-label": _.formatMessage(
              {
                id: `codex.pages.accessRequests.activity`,
                defaultMessage: `Access requests{count, plural, =0 {} one { ({count})} other { ({count})}}`,
                description: `Owner toolbar notification button with the number of loaded recipients awaiting access approval for the current Page or Space`,
              },
              { count: e.length },
            ),
            color: `accent`,
            radius: `full`,
            size: `compact`,
            uniform: !0,
            onClick: () => O(!0),
            children: _.formatNumber(e.length),
          })
        : null),
      (G = fe),
      t[42] === j.current
        ? (oe = t[43])
        : ((oe = (e) => {
            j.current?.isConnected && (e.preventDefault(), j.current.focus());
          }),
          (t[42] = j.current),
          (t[43] = oe)),
      t[44] !== x || t[45] !== O || t[46] !== T
        ? ((q = () => {
            if ((O(!1), x.has(`review_access_requests`))) {
              let e = new URLSearchParams(x);
              (e.delete(`review_access_requests`),
                e.delete(`review_access_requests_scope`),
                T(e, { replace: !0 }));
            }
          }),
          (t[44] = x),
          (t[45] = O),
          (t[46] = T),
          (t[47] = q))
        : (q = t[47]),
      (W = ee),
      t[48] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((de = (0, Z.jsx)(o, {
            id: `codex.pages.accessRequests.title`,
            defaultMessage: `Manage access requests`,
            description: `Title of the owner review dialog for pending access requests`,
          })),
          (t[48] = de))
        : (de = t[48]));
    let p = d.kind === `page` ? d.id : void 0;
    (t[49] !== p || t[50] !== d.kind
      ? ((pe = (0, Z.jsx)(I, { kind: d.kind, pageId: p })),
        (t[49] = p),
        (t[50] = d.kind),
        (t[51] = pe))
      : (pe = t[51]),
      (U = i),
      t[52] === n
        ? (Y = t[53])
        : ((Y = n
            ? (0, Z.jsx)(je, {
                role: `status`,
                children: (0, Z.jsx)(o, {
                  id: `codex.pages.accessRequests.loading`,
                  defaultMessage: `Loading requests…`,
                  description: `Loading pending access requests`,
                }),
              })
            : null),
          (t[52] = n),
          (t[53] = Y)),
      t[54] !== s || t[55] !== y || t[56] !== ie || t[57] !== h
        ? ((X = s
            ? (0, Z.jsxs)(je, {
                role: `alert`,
                tone: `danger`,
                children: [
                  (0, Z.jsx)(o, {
                    id: `codex.pages.accessRequests.error`,
                    defaultMessage: `Could not update access requests. Try again.`,
                    description: `Recoverable failure loading access requests`,
                  }),
                  (0, Z.jsx)(a, {
                    color: `secondary`,
                    size: `compact`,
                    onClick: () => {
                      y === `error` ? h.get(se).refetch() : ie();
                    },
                    children: (0, Z.jsx)(o, {
                      id: `codex.pages.accessRequests.retry`,
                      defaultMessage: `Try again`,
                      description: `Reload access requests after failure`,
                    }),
                  }),
                ],
              })
            : null),
          (t[54] = s),
          (t[55] = y),
          (t[56] = ie),
          (t[57] = h),
          (t[58] = X))
        : (X = t[58]),
      (ue =
        e?.length === 0 && !B && !s
          ? (0, Z.jsx)(je, {
              children: (0, Z.jsx)(o, {
                id: `codex.pages.accessRequests.empty`,
                defaultMessage: `No pending requests`,
                description: `The current Page or Space has no outstanding access requests`,
              }),
            })
          : null),
      (J = `flex flex-col gap-3`),
      (le = e?.map((e) => {
        let { request: t, recipient: n } = e,
          r = De(t.request_id, n?.principal),
          i = n?.name ?? n?.email,
          a = n == null ? t.requester_email : n.email;
        return (0, Z.jsx)(
          ce,
          {
            avatarLabel:
              n == null ? (t.requester_name ?? void 0) : (i ?? void 0),
            label:
              n == null
                ? (t.requester_name ??
                  t.requester_email ??
                  (0, Z.jsx)(o, {
                    id: `codex.pages.accessRequests.unknownRequester`,
                    defaultMessage: `Someone`,
                    description: `Fallback name for an access requester whose name and email are unavailable`,
                  }))
                : (i ??
                  (0, Z.jsx)(o, {
                    id: `codex.pages.accessRequests.recipientFallback`,
                    defaultMessage: `{type, select, group {Group} other {Collaborator}}`,
                    description: `Fallback identity for an access-request beneficiary whose name and email are unavailable; type distinguishes a group from an individual collaborator`,
                    values: { type: n.principal.principal_type },
                  })),
            secondaryLabel:
              a == null
                ? void 0
                : (0, Z.jsx)(`span`, { className: `select-text`, children: a }),
            size: `compact`,
            stackActionsOnNarrow: !0,
            trailingContent: (0, Z.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [
                (0, Z.jsx)(me, {
                  size: `xl`,
                  variant: `inline`,
                  options:
                    n?.principal.principal_type === `group`
                      ? [{ value: `viewer` }, { value: `editor` }]
                      : [
                          { value: `viewer` },
                          { value: `commenter` },
                          { value: `editor` },
                        ],
                  value: L[r] ?? t.requested_role ?? `viewer`,
                  renderLabel: Ve,
                  onChange: (e) => R({ ...L, [r]: e }),
                }),
                (0, Z.jsx)(S, {
                  "aria-label":
                    n == null
                      ? void 0
                      : _.formatMessage(
                          {
                            id: `codex.pages.accessRequests.rejectRecipient`,
                            defaultMessage: `{known, select, true {Deny access for {name}} other {Deny access request}}`,
                            description: `Accessible label for rejecting an access request for a beneficiary, identified by name or email when available`,
                          },
                          { known: i != null, name: i },
                        ),
                  color: `primary`,
                  size: `xl`,
                  variant: `outline`,
                  onClick: () => void u(e, `reject`),
                  children: (0, Z.jsx)(o, {
                    id: `codex.pages.accessRequests.reject`,
                    defaultMessage: `Deny`,
                    description: `Reject this person's request without granting access`,
                  }),
                }),
                (0, Z.jsx)(S, {
                  "aria-label":
                    n == null
                      ? void 0
                      : _.formatMessage(
                          {
                            id: `codex.pages.accessRequests.grantRecipient`,
                            defaultMessage: `{known, select, true {Approve access for {name}} other {Approve access request}}`,
                            description: `Accessible label for granting the selected role to an access-request beneficiary, identified by name or email when available`,
                          },
                          { known: i != null, name: i },
                        ),
                  color: `primary`,
                  size: `xl`,
                  onClick: () => void u(e, `approve`),
                  children: (0, Z.jsx)(o, {
                    id: `codex.pages.accessRequests.grant`,
                    defaultMessage: `Approve`,
                    description: `Approve this request and grant the selected access role`,
                  }),
                }),
              ],
            }),
          },
          r,
        );
      })),
      (t[1] = r),
      (t[2] = b),
      (t[3] = ne?.pages),
      (t[4] = N),
      (t[5] = c?.open),
      (t[6] = B),
      (t[7] = _),
      (t[8] = re),
      (t[9] = z),
      (t[10] = y),
      (t[11] = E),
      (t[12] = M),
      (t[13] = ie),
      (t[14] = L),
      (t[15] = h),
      (t[16] = x),
      (t[17] = O),
      (t[18] = T),
      (t[19] = d),
      (t[20] = j),
      (t[21] = f),
      (t[22] = U),
      (t[23] = W),
      (t[24] = G),
      (t[25] = K),
      (t[26] = oe),
      (t[27] = q),
      (t[28] = J),
      (t[29] = le),
      (t[30] = Y),
      (t[31] = X),
      (t[32] = ue),
      (t[33] = de),
      (t[34] = pe),
      (t[35] = he));
  } else
    ((U = t[22]),
      (W = t[23]),
      (G = t[24]),
      (K = t[25]),
      (oe = t[26]),
      (q = t[27]),
      (J = t[28]),
      (le = t[29]),
      (Y = t[30]),
      (X = t[31]),
      (ue = t[32]),
      (de = t[33]),
      (pe = t[34]),
      (he = t[35]));
  let ge;
  t[59] !== J || t[60] !== le
    ? ((ge = (0, Z.jsx)(`div`, { className: J, children: le })),
      (t[59] = J),
      (t[60] = le),
      (t[61] = ge))
    : (ge = t[61]);
  let _e;
  t[62] !== b || t[63] !== V || t[64] !== B || t[65] !== H
    ? ((_e =
        b && B
          ? (0, Z.jsx)(a, {
              color: `secondary`,
              loading: H,
              onClick: () => void V(),
              children: (0, Z.jsx)(o, {
                id: `codex.pages.accessRequests.more`,
                defaultMessage: `Load more`,
                description: `Load another page of pending access requests`,
              }),
            })
          : null),
      (t[62] = b),
      (t[63] = V),
      (t[64] = B),
      (t[65] = H),
      (t[66] = _e))
    : (_e = t[66]);
  let ve;
  t[67] !== U ||
  t[68] !== ge ||
  t[69] !== _e ||
  t[70] !== Y ||
  t[71] !== X ||
  t[72] !== ue
    ? ((ve = (0, Z.jsxs)(U, { children: [Y, X, ue, ge, _e] })),
      (t[67] = U),
      (t[68] = ge),
      (t[69] = _e),
      (t[70] = Y),
      (t[71] = X),
      (t[72] = ue),
      (t[73] = ve))
    : (ve = t[73]);
  let ye;
  t[74] !== W || t[75] !== ve || t[76] !== de || t[77] !== pe
    ? ((ye = (0, Z.jsx)(W, { title: de, subtitle: pe, children: ve })),
      (t[74] = W),
      (t[75] = ve),
      (t[76] = de),
      (t[77] = pe),
      (t[78] = ye))
    : (ye = t[78]);
  let be;
  t[79] !== G || t[80] !== oe || t[81] !== q || t[82] !== ye
    ? ((be = (0, Z.jsx)(G, { onCloseAutoFocus: oe, onClose: q, children: ye })),
      (t[79] = G),
      (t[80] = oe),
      (t[81] = q),
      (t[82] = ye),
      (t[83] = be))
    : (be = t[83]);
  let we = be,
    Te;
  t[84] !== s || t[85] !== he
    ? ((Te = s?.(he)), (t[84] = s), (t[85] = he), (t[86] = Te))
    : (Te = t[86]);
  let Ee = p && s == null ? he : null,
    Oe = p && K ? we : null,
    ke;
  return (
    t[87] !== Te || t[88] !== Ee || t[89] !== Oe
      ? ((ke = (0, Z.jsxs)(Z.Fragment, { children: [Te, Ee, Oe] })),
        (t[87] = Te),
        (t[88] = Ee),
        (t[89] = Oe),
        (t[90] = ke))
      : (ke = t[90]),
    ke
  );
}
function Ve(e) {
  return (0, Z.jsx)(he, { permission: e });
}
function He(e) {
  return e.recipients == null
    ? [{ request: e, recipient: void 0 }]
    : e.recipients.filter(Ue).map((t) => ({ request: e, recipient: t }));
}
function Ue(e) {
  return e.status === `pending`;
}
function We(e) {
  return e.requests;
}
function Ge() {
  return new Set();
}
var Ke, qe, Z;
function Je() {
  return (Je = e(() => {
    ((Ke = O()),
      D(),
      x(),
      (qe = _()),
      s(),
      p(),
      T(),
      c(),
      Ae(),
      h(),
      d(),
      W(),
      z(),
      N(),
      r(),
      X(),
      H(),
      _e(),
      ge(),
      we(),
      (Z = y()));
  }))();
}
function Ye(e) {
  let t = (0, Ze.c)(37),
    { canShare: n, onLocate: r, onOpen: i, pageId: a, session: o } = e,
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = () => o.getSnapshot().collaborators), (t[0] = o), (t[1] = s));
  let c = s,
    l;
  t[2] === o
    ? (l = t[3])
    : ((l = () => o.getSnapshot().commentActor), (t[2] = o), (t[3] = l));
  let d = l,
    f;
  t[4] === o
    ? (f = t[5])
    : ((f = () => o.getServerSnapshot().collaborators), (t[4] = o), (t[5] = f));
  let p = (0, Qe.useSyncExternalStore)(o.subscribe, c, f),
    m;
  t[6] === o
    ? (m = t[7])
    : ((m = () => o.getServerSnapshot().commentActor), (t[6] = o), (t[7] = m));
  let h = (0, Qe.useSyncExternalStore)(o.subscribe, d, m),
    _ = k(E) ?? h?.accountUserId,
    v = u(),
    y;
  t[8] === a
    ? (y = t[9])
    : ((y = { type: `page`, id: a }), (t[8] = a), (t[9] = y));
  let b;
  t[10] === n ? (b = t[11]) : ((b = { enabled: n }), (t[10] = n), (t[11] = b));
  let { data: x } = g(P, y, b),
    S = n ? x : void 0,
    C,
    w,
    T,
    D,
    O,
    A,
    j;
  if (
    t[12] !== p ||
    t[13] !== _ ||
    t[14] !== h?.displayName ||
    t[15] !== v ||
    t[16] !== r ||
    t[17] !== i ||
    t[18] !== S
  ) {
    D = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = new Map(p.map(Xe));
      if (S != null) {
        let t = S.owner.principal_id,
          n = t.split(`__`)[0],
          r = _?.split(`__`)[0] === t.split(`__`)[0],
          i = (r ? h?.displayName : void 0) ?? S.owner_display_name;
        i != null &&
          !e.has(n) &&
          e.set(n, {
            accountUserId: t,
            active: !1,
            displayName: i,
            editing: !1,
            isLocal: r,
          });
        for (let t of S.shares) {
          let n = t.recipient;
          t.status !== `active` ||
            n.recipient_type !== `principal` ||
            n.principal_type !== `user` ||
            e.has(n.principal_id.split(`__`)[0]) ||
            e.set(n.principal_id.split(`__`)[0], {
              accountUserId: n.principal_id,
              active: !1,
              displayName: t.recipient_display_name ?? n.principal_id,
              editing: !1,
              isLocal: _?.split(`__`)[0] === n.principal_id.split(`__`)[0],
            });
        }
      }
      let n = [...e.values()];
      if (n.length === 0) {
        D = null;
        break bb0;
      }
      let a;
      (t[26] === v
        ? (a = t[27])
        : ((a = v.formatMessage({
            id: `codex.space.page.collaborator.groupLabel`,
            defaultMessage: `Page collaborators`,
            description: `Accessible label for the collaborator avatars in a Page header; the group can include active people and known direct collaborators, but does not represent everyone with access`,
          })),
          (t[26] = v),
          (t[27] = a)),
        (A = a),
        (j = `flex min-w-0 items-center select-none`),
        (w = !0),
        (T = `group`),
        (C = Fe),
        (O = n.map((e) => {
          let t;
          t = e.active
            ? v.formatMessage(
                {
                  id: `codex.space.page.collaborator.tooltip`,
                  defaultMessage: `{name} is {editing, select, true {editing} other {viewing}}`,
                  description: `Tooltip over a collaborator avatar in a shared Page header; name is the collaborator's display name and editing indicates whether their cursor is active`,
                },
                { editing: String(e.editing), name: e.displayName },
              )
            : e.isLocal
              ? v.formatMessage(
                  {
                    id: `codex.space.page.collaborator.localAccessTooltip`,
                    defaultMessage: `{name} (you)`,
                    description: `Tooltip over the signed-in person's avatar in a shared Page header when they are not active in another session; name is their display name`,
                  },
                  { name: e.displayName },
                )
              : v.formatMessage(
                  {
                    id: `codex.space.page.collaborator.accessTooltip`,
                    defaultMessage: `{name} has access`,
                    description: `Tooltip over the neutral avatar of a person who can access a shared Page but is not currently active in its document`,
                  },
                  { name: e.displayName },
                );
          let n = e.editing && r != null;
          return {
            id: e.accountUserId,
            name: e.displayName,
            avatar: (0, $e.jsx)(Ne, {
              ariaLabel: n
                ? v.formatMessage(
                    {
                      id: `codex.space.page.collaborator.locateLabel`,
                      defaultMessage: `Go to {name}’s cursor`,
                      description: `Accessible label for a collaborator avatar button that scrolls to that person's cursor in a shared Page; name is the collaborator's display name`,
                    },
                    { name: e.displayName },
                  )
                : t,
              borderClassName: e.editing ? Le(e.accountUserId).caret : void 0,
              muted: !e.active && !e.isLocal,
              onClick:
                n || i != null
                  ? () => {
                      (!n || !r(e.accountUserId)) && i?.();
                    }
                  : void 0,
              tooltip: t,
              children: (0, $e.jsx)(ye, {
                accountUserId: e.accountUserId,
                name: e.displayName,
              }),
            }),
          };
        })));
    }
    ((t[12] = p),
      (t[13] = _),
      (t[14] = h?.displayName),
      (t[15] = v),
      (t[16] = r),
      (t[17] = i),
      (t[18] = S),
      (t[19] = C),
      (t[20] = w),
      (t[21] = T),
      (t[22] = D),
      (t[23] = O),
      (t[24] = A),
      (t[25] = j));
  } else
    ((C = t[19]),
      (w = t[20]),
      (T = t[21]),
      (D = t[22]),
      (O = t[23]),
      (A = t[24]),
      (j = t[25]));
  if (D !== Symbol.for(`react.early_return_sentinel`)) return D;
  let M;
  t[28] !== C || t[29] !== O
    ? ((M = (0, $e.jsx)(C, { people: O })),
      (t[28] = C),
      (t[29] = O),
      (t[30] = M))
    : (M = t[30]);
  let N;
  return (
    t[31] !== w || t[32] !== T || t[33] !== M || t[34] !== A || t[35] !== j
      ? ((N = (0, $e.jsx)(`div`, {
          "aria-label": A,
          className: j,
          "data-viewer-header-collapsible": w,
          role: T,
          children: M,
        })),
        (t[31] = w),
        (t[32] = T),
        (t[33] = M),
        (t[34] = A),
        (t[35] = j),
        (t[36] = N))
      : (N = t[36]),
    N
  );
}
function Xe(e) {
  return [e.accountUserId.split(`__`)[0], { ...e, active: !0, isLocal: !1 }];
}
var Ze, Qe, $e;
function et() {
  return (et = e(() => {
    ((Ze = O()),
      x(),
      (Qe = _()),
      s(),
      T(),
      Me(),
      Pe(),
      B(),
      Ie(),
      ve(),
      ($e = y()));
  }))();
}
function tt(e) {
  let t = (0, rt.c)(45),
    {
      canShare: n,
      children: r,
      dialog: i,
      renderDialog: a,
      onLocateCollaborator: o,
      pageId: s,
      session: c,
      presence: l,
      showShareAction: d,
    } = e,
    p = a === void 0 || a,
    m = l === void 0 ? c : l,
    h = u(),
    _ = g(j, s),
    v = k(Te),
    y = k(te),
    { data: b, isError: x } = ie(),
    S;
  t[0] !== y || t[1] !== b?.accounts
    ? ((S = b?.accounts?.find((e) => e.id === y)),
      (t[0] = y),
      (t[1] = b?.accounts),
      (t[2] = S))
    : (S = t[2]);
  let C = S,
    w = g(A, s),
    T = g(re, s),
    E;
  t[3] !== T ||
  t[4] !== C?.structure ||
  t[5] !== x ||
  t[6] !== w ||
  t[7] !== _ ||
  t[8] !== v
    ? ((E =
        v &&
        !x &&
        C?.structure === `workspace` &&
        K(_) &&
        T?.can_read === !0 &&
        T.can_share === !1 &&
        w !== `request_changes`),
      (t[3] = T),
      (t[4] = C?.structure),
      (t[5] = x),
      (t[6] = w),
      (t[7] = _),
      (t[8] = v),
      (t[9] = E))
    : (E = t[9]);
  let D = E,
    [O, M] = (0, it.useState)(!1),
    N = i?.open ?? O,
    P = i?.onOpenChange ?? M,
    F;
  t[10] !== D || t[11] !== n || t[12] !== P || t[13] !== d
    ? ((F =
        (n || D) && d
          ? () => {
              P(!0);
            }
          : void 0),
      (t[10] = D),
      (t[11] = n),
      (t[12] = P),
      (t[13] = d),
      (t[14] = F))
    : (F = t[14]);
  let I = F,
    ee;
  t[15] === h
    ? (ee = t[16])
    : ((ee = h.formatMessage({
        id: `codex.space.page.share`,
        defaultMessage: `Share`,
        description: `Button in the shared Page header that opens its people and groups access dialog for an owner or editor`,
      })),
      (t[15] = h),
      (t[16] = ee));
  let L = ee,
    R;
  t[17] !== i?.triggerRef || t[18] !== I || t[19] !== L
    ? ((R =
        I == null
          ? null
          : (0, Q.jsx)(f, {
              tooltipContent: L,
              children: (0, Q.jsx)(Oe, {
                ref: i?.triggerRef,
                "aria-label": L,
                onClick: I,
              }),
            })),
      (t[17] = i?.triggerRef),
      (t[18] = I),
      (t[19] = L),
      (t[20] = R))
    : (R = t[20]);
  let ne;
  t[21] === R
    ? (ne = t[22])
    : ((ne = (0, Q.jsx)(Q.Fragment, { children: R })),
      (t[21] = R),
      (t[22] = ne));
  let z = ne,
    B;
  t[23] !== n || t[24] !== o || t[25] !== I || t[26] !== s || t[27] !== m
    ? ((B =
        m != null &&
        (0, Q.jsx)(Ye, {
          canShare: n,
          onLocate: o,
          onOpen: I,
          pageId: s,
          session: m,
        })),
      (t[23] = n),
      (t[24] = o),
      (t[25] = I),
      (t[26] = s),
      (t[27] = m),
      (t[28] = B))
    : (B = t[28]);
  let V;
  t[29] !== r || t[30] !== z || t[31] !== I || t[32] !== B
    ? ((V = r({ controls: z, onShare: I, people: B })),
      (t[29] = r),
      (t[30] = z),
      (t[31] = I),
      (t[32] = B),
      (t[33] = V))
    : (V = t[33]);
  let H;
  t[34] !== n ||
  t[35] !== i?.onCloseAutoFocus ||
  t[36] !== I ||
  t[37] !== N ||
  t[38] !== s ||
  t[39] !== p ||
  t[40] !== P
    ? ((H =
        p && I != null && N
          ? (0, Q.jsx)(J, {
              pageId: s,
              requestAccess: !n,
              onClose: () => P(!1),
              onCloseAutoFocus: i?.onCloseAutoFocus,
            })
          : null),
      (t[34] = n),
      (t[35] = i?.onCloseAutoFocus),
      (t[36] = I),
      (t[37] = N),
      (t[38] = s),
      (t[39] = p),
      (t[40] = P),
      (t[41] = H))
    : (H = t[41]);
  let U;
  return (
    t[42] !== V || t[43] !== H
      ? ((U = (0, Q.jsxs)(Q.Fragment, { children: [V, H] })),
        (t[42] = V),
        (t[43] = H),
        (t[44] = U))
      : (U = t[44]),
    U
  );
}
function nt(e) {
  let t = (0, rt.c)(42),
    {
      canShare: r,
      children: i,
      dialog: a,
      renderDialog: o,
      pageId: s,
      space: c,
    } = e,
    l = o === void 0 || o,
    d = w(n),
    p = u(),
    m = k(Te),
    h = k(te),
    { data: _, isError: v } = ie(),
    y;
  t[0] !== h || t[1] !== _?.accounts
    ? ((y = _?.accounts?.find((e) => e.id === h)),
      (t[0] = h),
      (t[1] = _?.accounts),
      (t[2] = y))
    : (y = t[2]);
  let b = y,
    x = g(j, c.root_page_id),
    [S, C] = (0, it.useState)(!1),
    T = a?.open ?? S,
    E = a?.onOpenChange ?? C,
    D = c.interaction_mode == null,
    O;
  t[3] === D ? (O = t[4]) : ((O = { enabled: D }), (t[3] = D), (t[4] = O));
  let { data: A } = g(ne, c.id, O),
    M;
  t[5] === c.id
    ? (M = t[6])
    : ((M = { type: `space`, id: c.id }), (t[5] = c.id), (t[6] = M));
  let N;
  t[7] === r ? (N = t[8]) : ((N = { enabled: r }), (t[7] = r), (t[8] = N));
  let { data: I } = g(P, M, N),
    ee = I != null && F(I),
    R =
      m &&
      !v &&
      b?.structure === `workspace` &&
      x?.drive_space_id === c.id &&
      x.access.can_read === !0 &&
      x.access.can_share === !1,
    re;
  t[9] !== R ||
  t[10] !== r ||
  t[11] !== A?.interaction_mode ||
  t[12] !== d ||
  t[13] !== E ||
  t[14] !== c
    ? ((re =
        V(c.interaction_mode, A?.interaction_mode) === `request_changes` ||
        (!r && !R)
          ? void 0
          : () => {
              oe(d, c, () => E(!0));
            }),
      (t[9] = R),
      (t[10] = r),
      (t[11] = A?.interaction_mode),
      (t[12] = d),
      (t[13] = E),
      (t[14] = c),
      (t[15] = re))
    : (re = t[15]);
  let z = re,
    B;
  t[16] !== p || t[17] !== c.name
    ? ((B = p.formatMessage(
        {
          id: `codex.space.share`,
          defaultMessage: `Share {spaceName}`,
          description: `Button in a Space root Page header that opens the Space sharing dialog`,
        },
        { spaceName: c.name },
      )),
      (t[16] = p),
      (t[17] = c.name),
      (t[18] = B))
    : (B = t[18]);
  let H = B,
    U;
  t[19] !== a?.triggerRef || t[20] !== z || t[21] !== H
    ? ((U =
        z != null &&
        (0, Q.jsx)(f, {
          tooltipContent: H,
          children: (0, Q.jsx)(Oe, {
            ref: a?.triggerRef,
            "aria-label": H,
            onClick: z,
          }),
        })),
      (t[19] = a?.triggerRef),
      (t[20] = z),
      (t[21] = H),
      (t[22] = U))
    : (U = t[22]);
  let ae;
  t[23] === U
    ? (ae = t[24])
    : ((ae = (0, Q.jsx)(Q.Fragment, { children: U })),
      (t[23] = U),
      (t[24] = ae));
  let W = ae,
    G = ee ? z : void 0,
    K;
  t[25] !== i || t[26] !== W || t[27] !== z || t[28] !== G
    ? ((K = i({ controls: W, facepileOnOpen: G, onShare: z, people: null })),
      (t[25] = i),
      (t[26] = W),
      (t[27] = z),
      (t[28] = G),
      (t[29] = K))
    : (K = t[29]);
  let q;
  t[30] !== r ||
  t[31] !== a?.onCloseAutoFocus ||
  t[32] !== z ||
  t[33] !== T ||
  t[34] !== s ||
  t[35] !== l ||
  t[36] !== E ||
  t[37] !== c
    ? ((q =
        l && z != null && T
          ? (0, Q.jsx)(L, {
              pageId: s,
              requestAccess: !r,
              space: c,
              onClose: () => E(!1),
              onCloseAutoFocus: a?.onCloseAutoFocus,
            })
          : null),
      (t[30] = r),
      (t[31] = a?.onCloseAutoFocus),
      (t[32] = z),
      (t[33] = T),
      (t[34] = s),
      (t[35] = l),
      (t[36] = E),
      (t[37] = c),
      (t[38] = q))
    : (q = t[38]);
  let J;
  return (
    t[39] !== K || t[40] !== q
      ? ((J = (0, Q.jsxs)(Q.Fragment, { children: [K, q] })),
        (t[39] = K),
        (t[40] = q),
        (t[41] = J))
      : (J = t[41]),
    J
  );
}
var rt, it, Q;
function at() {
  return (at = e(() => {
    ((rt = O()),
      x(),
      (it = _()),
      s(),
      M(),
      l(),
      we(),
      B(),
      U(),
      et(),
      R(),
      Y(),
      N(),
      r(),
      ke(),
      (Q = y()));
  }))();
}
function ot(e) {
  let t = (0, ut.c)(6);
  if (e.disabled) {
    let n;
    t[0] === e.children
      ? (n = t[1])
      : ((n = e.children({
          accessRequestReview: null,
          controls: null,
          onShare: void 0,
          people: null,
          requestEditAccess: null,
        })),
        (t[0] = e.children),
        (t[1] = n));
    let r;
    return (
      t[2] === n
        ? (r = t[3])
        : ((r = (0, $.jsx)($.Fragment, { children: n })),
          (t[2] = n),
          (t[3] = r)),
      r
    );
  }
  let n;
  return (
    t[4] === e
      ? (n = t[5])
      : ((n = (0, $.jsx)(st, { ...e })), (t[4] = e), (t[5] = n)),
    n
  );
}
function st(e) {
  let t = (0, ut.c)(33),
    {
      canShare: n,
      children: r,
      dialog: i,
      accessRequestDialog: a,
      editAccessDialog: o,
      renderDialog: s,
      isOwner: c,
      onLocateCollaborator: l,
      pageId: u,
      session: d,
      presence: f,
    } = e,
    p = f === void 0 ? d : f,
    { data: m, isError: h } = k(ue),
    { space: _, isDriveBacked: v } = g(pe, u),
    y = g(j, u),
    b;
  t[0] !== a ||
  t[1] !== v ||
  t[2] !== c ||
  t[3] !== y?.drive_scope ||
  t[4] !== y?.parent ||
  t[5] !== u ||
  t[6] !== s ||
  t[7] !== _
    ? ((b = (e) => {
        let t = null,
          n = { dialog: a, renderDialog: s, children: a == null ? void 0 : e };
        return (
          _?.root_page_id === u
            ? (t = (0, $.jsx)(lt, { ...n, spaceId: _.id }))
            : c &&
              v === !0 &&
              (y?.drive_scope === `personal` ||
                y?.parent != null ||
                _ != null) &&
              (t = (0, $.jsx)(Re, { ...n, target: { kind: `page`, id: u } })),
          a == null || t == null ? e(t) : t
        );
      }),
      (t[0] = a),
      (t[1] = v),
      (t[2] = c),
      (t[3] = y?.drive_scope),
      (t[4] = y?.parent),
      (t[5] = u),
      (t[6] = s),
      (t[7] = _),
      (t[8] = b))
    : (b = t[8]);
  let x = b,
    S;
  t[9] !== n ||
  t[10] !== r ||
  t[11] !== i ||
  t[12] !== v ||
  t[13] !== h ||
  t[14] !== l ||
  t[15] !== u ||
  t[16] !== p ||
  t[17] !== x ||
  t[18] !== s ||
  t[19] !== d ||
  t[20] !== _ ||
  t[21] !== m
    ? ((S = (e) =>
        _?.root_page_id === u
          ? (0, $.jsx)(nt, {
              canShare: n,
              dialog: i,
              renderDialog: s,
              pageId: u,
              space: _,
              children: (t) => {
                let { controls: n, facepileOnOpen: i, onShare: a } = t;
                return x((t) =>
                  r({
                    accessRequestReview: t,
                    controls: (0, $.jsxs)($.Fragment, { children: [n, t] }),
                    onShare: a,
                    requestEditAccess: e,
                    people:
                      p != null &&
                      (0, $.jsx)(Ye, {
                        canShare: !1,
                        onLocate: l,
                        onOpen: i,
                        pageId: u,
                        session: p,
                      }),
                  }),
                );
              },
            })
          : (0, $.jsx)(tt, {
              canShare: n && v != null,
              dialog: i,
              renderDialog: s,
              onLocateCollaborator: l,
              pageId: u,
              presence: p,
              session: d,
              showShareAction: v === !0 || (v === !1 && (m != null || h)),
              children: (t) =>
                x((n) =>
                  r({
                    ...t,
                    requestEditAccess: e,
                    accessRequestReview: n,
                    controls: (0, $.jsxs)($.Fragment, {
                      children: [t.controls, n],
                    }),
                  }),
                ),
            })),
      (t[9] = n),
      (t[10] = r),
      (t[11] = i),
      (t[12] = v),
      (t[13] = h),
      (t[14] = l),
      (t[15] = u),
      (t[16] = p),
      (t[17] = x),
      (t[18] = s),
      (t[19] = d),
      (t[20] = _),
      (t[21] = m),
      (t[22] = S))
    : (S = t[22]);
  let C = S,
    w = v === !0,
    T;
  t[23] !== u || t[24] !== _
    ? ((T =
        _?.root_page_id === u
          ? { kind: `space`, id: _.id }
          : { kind: `page`, id: u }),
      (t[23] = u),
      (t[24] = _),
      (t[25] = T))
    : (T = t[25]);
  let E;
  return (
    t[26] !== o ||
    t[27] !== u ||
    t[28] !== s ||
    t[29] !== C ||
    t[30] !== w ||
    t[31] !== T
      ? ((E = (0, $.jsx)(
          ct,
          {
            dialog: o,
            isDriveBacked: w,
            pageId: u,
            renderDialog: s,
            target: T,
            children: C,
          },
          u,
        )),
        (t[26] = o),
        (t[27] = u),
        (t[28] = s),
        (t[29] = C),
        (t[30] = w),
        (t[31] = T),
        (t[32] = E))
      : (E = t[32]),
    E
  );
}
function ct(e) {
  let t = (0, ut.c)(23),
    {
      children: n,
      dialog: r,
      isDriveBacked: i,
      pageId: a,
      renderDialog: s,
      target: c,
    } = e,
    l = s === void 0 || s,
    u = g(j, a),
    d = g(G, a),
    f = k(Te),
    p = k(te),
    { data: m, isError: h } = ie(),
    _ = m?.accounts?.find((e) => e.id === p),
    [v, y] = (0, dt.useState)(!1),
    x = r?.open ?? v,
    S = r?.onOpenChange ?? y;
  if (
    !i ||
    !f ||
    h ||
    !Ee(_) ||
    u?.access.can_read !== !0 ||
    u.access.can_write !== !1 ||
    u.access.can_share !== !1 ||
    d.loading ||
    d.mode === `request_changes`
  ) {
    let e;
    t[0] === n ? (e = t[1]) : ((e = n(null)), (t[0] = n), (t[1] = e));
    let r;
    return (
      t[2] === e
        ? (r = t[3])
        : ((r = (0, $.jsx)($.Fragment, { children: e })),
          (t[2] = e),
          (t[3] = r)),
      r
    );
  }
  let C = r?.triggerRef,
    w;
  t[4] === S ? (w = t[5]) : ((w = () => S(!0)), (t[4] = S), (t[5] = w));
  let T;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, $.jsx)(o, {
        id: `codex.pages.requestEditAccess.button`,
        defaultMessage: `Request edit access`,
        description: `Button for a Page viewer or commenter to ask the owner for a higher role`,
      })),
      (t[6] = T))
    : (T = t[6]);
  let E;
  t[7] !== C || t[8] !== w
    ? ((E = (0, $.jsx)(b, { ref: C, onClick: w, children: T })),
      (t[7] = C),
      (t[8] = w),
      (t[9] = E))
    : (E = t[9]);
  let D;
  t[10] !== n || t[11] !== E
    ? ((D = n(E)), (t[10] = n), (t[11] = E), (t[12] = D))
    : (D = t[12]);
  let O;
  t[13] !== r?.onCloseAutoFocus ||
  t[14] !== x ||
  t[15] !== a ||
  t[16] !== l ||
  t[17] !== S ||
  t[18] !== c
    ? ((O =
        l && x
          ? (0, $.jsx)(q, {
              target: c,
              pageId: a,
              onClose: () => S(!1),
              onCloseAutoFocus: r?.onCloseAutoFocus,
            })
          : null),
      (t[13] = r?.onCloseAutoFocus),
      (t[14] = x),
      (t[15] = a),
      (t[16] = l),
      (t[17] = S),
      (t[18] = c),
      (t[19] = O))
    : (O = t[19]);
  let A;
  return (
    t[20] !== D || t[21] !== O
      ? ((A = (0, $.jsxs)($.Fragment, { children: [D, O] })),
        (t[20] = D),
        (t[21] = O),
        (t[22] = A))
      : (A = t[22]),
    A
  );
}
function lt(e) {
  let t = (0, ut.c)(6),
    { children: n, dialog: r, renderDialog: i, spaceId: a } = e,
    o = g(le, a),
    s;
  return (
    t[0] !== n || t[1] !== r || t[2] !== o?.isOwner || t[3] !== i || t[4] !== a
      ? ((s =
          o?.isOwner === !0
            ? (0, $.jsx)(Re, {
                target: { kind: `space`, id: a },
                dialog: r,
                renderDialog: i,
                children: n,
              })
            : (0, $.jsx)($.Fragment, { children: n?.(null) })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = o?.isOwner),
        (t[3] = i),
        (t[4] = a),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
var ut, dt, $;
function ft() {
  return (ft = e(() => {
    ((ut = O()),
      x(),
      (dt = _()),
      s(),
      M(),
      Je(),
      we(),
      de(),
      U(),
      et(),
      at(),
      R(),
      N(),
      t(),
      ($ = y()));
  }))();
}
export { at as a, nt as i, ot as n, ft as r, lt as t };
//# sourceMappingURL=sharing-1fa7ab97aba6.js.map
