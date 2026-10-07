import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  Bvt as n,
  C5 as r,
  GJt as i,
  Gvt as a,
  KJt as o,
  KS as ee,
  Nin as s,
  Oin as c,
  QJt as l,
  UPt as u,
  YPt as d,
  YS as f,
  ZJt as p,
  _7t as te,
  cfn as m,
  dYt as h,
  eln as g,
  f7t as _,
  gsn as ne,
  ikt as re,
  kDt as ie,
  lkt as ae,
  m7t as oe,
  mkt as se,
  pz as v,
  qin as ce,
  rz as le,
  sfn as ue,
  uYt as y,
  vYt as de,
  vtt as fe,
  y7t as pe,
  z0t as me,
} from "./app-shared-122c56612a72.js";
import {
  $R as b,
  A5t as he,
  B0t as x,
  D5t as S,
  EH as ge,
  FR as C,
  G5t as _e,
  IR as ve,
  JR as ye,
  Jen as be,
  LH as w,
  PR as xe,
  QR as Se,
  RH as T,
  RR as E,
  TH as Ce,
  V0t as we,
  XR as D,
  XV as Te,
  Yen as Ee,
  ZV as De,
  az as O,
  iz as Oe,
  nZt as k,
  nz as ke,
  rz as Ae,
  tZt as je,
  zH as Me,
} from "./app-initial-69cd8dbddec5.js";
import { n as Ne, t as Pe } from "./group-avatar-670c39d0fc63.js";
import { n as A, t as Fe } from "./link-copied-toast-6adfe4dfed19.js";
import { n as Ie, t as Le } from "./permission-dropdown-7ee77a60d140.js";
import {
  l as Re,
  n as j,
  t as ze,
  u as M,
} from "./recipient-picker-3a3675addd8b.js";
import { n as Be, r as N } from "./permission-dropdown-818e6d64545b.js";
import { n as Ve, t as He } from "./avatar-cb103a85d768.js";
import { o as Ue, r as We, s as Ge } from "./state-23564e76f3cf.js";
function Ke(e) {
  let t = (0, qe.c)(13),
    { disabled: n, pageId: a, spaceId: o, requestAccess: ee } = e,
    c = ee !== void 0 && ee,
    l = oe(i),
    u = te(Me, a),
    [d, f] = (0, Je.useState)(!1),
    p = n || a == null,
    m;
  t[0] !== d ||
  t[1] !== u ||
  t[2] !== a ||
  t[3] !== c ||
  t[4] !== l ||
  t[5] !== o
    ? ((m = () => {
        let e = l.get(re);
        e != null &&
          a != null &&
          !d &&
          l.get(v) &&
          (f(!0),
          w(l, u, void 0, { requestAccess: c, spaceId: o }).then((t) => {
            (f(!1), t && l.get(v) && l.get(re) === e && A(l));
          }));
      }),
      (t[0] = d),
      (t[1] = u),
      (t[2] = a),
      (t[3] = c),
      (t[4] = l),
      (t[5] = o),
      (t[6] = m))
    : (m = t[6]);
  let h, g;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, P.jsx)(r, {})),
      (g = (0, P.jsx)(s, {
        id: `codex.pages.sharing.copyLink`,
        defaultMessage: `Copy link`,
        description: `Button in Page and Space sharing dialogs that copies the Page or Space homepage URL without changing access`,
      })),
      (t[7] = h),
      (t[8] = g))
    : ((h = t[7]), (g = t[8]));
  let _;
  return (
    t[9] !== d || t[10] !== p || t[11] !== m
      ? ((_ = (0, P.jsxs)(ne, {
          color: `primary`,
          variant: `outline`,
          disabled: p,
          loading: d,
          size: `xl`,
          type: `button`,
          onClick: m,
          children: [h, g],
        })),
        (t[9] = d),
        (t[10] = p),
        (t[11] = m),
        (t[12] = _))
      : (_ = t[12]),
    _
  );
}
var qe, Je, P;
function F() {
  return (F = e(() => {
    ((qe = ue()),
      ce(),
      _(),
      (Je = m()),
      c(),
      se(),
      fe(),
      o(),
      Fe(),
      le(),
      T(),
      (P = g()));
  }))();
}
function I(e) {
  let t = (0, lt.c)(86),
    { target: n, pageId: r, requestFor: a, copyLinkSpaceId: o, onClose: c } = e,
    u = a === void 0 ? `others` : a,
    f = oe(i),
    p = pe(be),
    m = pe(ae),
    g = pe(We),
    { data: _, isError: re, refetch: se } = we(),
    v = _?.accounts?.find((e) => e.id === p),
    ce = g && u === `others` && v?.structure === `workspace`,
    le;
  t[0] === ce
    ? (le = t[1])
    : ((le = { enabled: ce }), (t[0] = ce), (t[1] = le));
  let { data: ue, isError: y, refetch: de } = te(ie, p ?? ``, le),
    fe = v == null ? void 0 : Re(v, ue, y),
    b =
      g &&
      !re &&
      p != null &&
      m != null &&
      (u === `self` ? Ge(v) : v?.structure === `workspace`),
    x = b && u === `others` && ue != null && !y && fe?.canSearchMembers === !0,
    S;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = new AbortController()), (t[2] = S))
    : (S = t[2]);
  let C = (0, L.useRef)(S),
    w,
    T;
  (t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = () => {
        let e = new AbortController();
        return ((C.current = e), () => e.abort());
      }),
      (T = []),
      (t[3] = w),
      (t[4] = T))
    : ((w = t[3]), (T = t[4])),
    (0, L.useLayoutEffect)(w, T));
  let [E, Ce] = (0, L.useState)(`viewer`),
    [D, Te] = (0, L.useState)(u === `self` ? `editor` : void 0),
    O;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = []), (t[5] = O))
    : (O = t[5]);
  let [k, Ae] = (0, L.useState)(O),
    [Me, Ne] = (0, L.useState)(``),
    A;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = []), (t[6] = A))
    : (A = t[6]);
  let [Fe, Ie] = (0, L.useState)(A),
    j;
  t[7] !== p || t[8] !== n.id || t[9] !== n.kind || t[10] !== m
    ? ((j = [`space`, `requested-access`, m, p, n.kind, n.id]),
      (t[7] = p),
      (t[8] = n.id),
      (t[9] = n.kind),
      (t[10] = m),
      (t[11] = j))
    : (j = t[11]);
  let M;
  t[12] !== p ||
  t[13] !== b ||
  t[14] !== r ||
  t[15] !== f ||
  t[16] !== n ||
  t[17] !== m
    ? ((M = async (e) => {
        let { signal: t } = e;
        if (!b || p == null || m == null) throw Error(`pages_disabled`);
        let i = Ee(f, p, m),
          a = AbortSignal.any([t, C.current.signal, i.signal]);
        return ot(n, a)
          .then(async (e) => {
            a.throwIfAborted();
            let t = f.get(he, r)?.access,
              i = `viewer`;
            if (
              (t?.can_write
                ? (i = `editor`)
                : t?.can_comment && (i = `commenter`),
              e.current_role != null && t != null && e.current_role !== i)
            ) {
              let [e] = await me(
                Promise.allSettled([
                  f.get(_e, r).refetch({ throwOnError: !0 }),
                  n.kind === `space`
                    ? f.get(De, n.id).refetch({ throwOnError: !0 })
                    : void 0,
                ]),
                a,
              );
              if (
                (a.throwIfAborted(),
                e.status === `fulfilled` && e.value.data != null)
              ) {
                let t = e.value.data.metadata;
                ge(
                  f,
                  p,
                  (e) => (e.page_id === r ? { ...e, access: t.access } : e),
                  void 0,
                );
              }
            }
            return e;
          })
          .finally(i.stop);
      }),
      (t[12] = p),
      (t[13] = b),
      (t[14] = r),
      (t[15] = f),
      (t[16] = n),
      (t[17] = m),
      (t[18] = M))
    : (M = t[18]);
  let N;
  t[19] !== b || t[20] !== M || t[21] !== j
    ? ((N = {
        queryKey: j,
        enabled: b,
        staleTime: 0,
        gcTime: 0,
        retry: !1,
        refetchOnMount: `always`,
        refetchOnWindowFocus: `always`,
        queryFn: M,
      }),
      (t[19] = b),
      (t[20] = M),
      (t[21] = j),
      (t[22] = N))
    : (N = t[22]);
  let {
      data: Ve,
      isFetching: Ue,
      isError: qe,
      isFetchedAfterMount: Je,
      refetch: P,
    } = h(N),
    F = b && Je && !qe ? Ve : void 0,
    I = [...(F?.requests ?? []), ...Fe],
    ut = new Set(
      I.filter((e) =>
        e.recipients?.some((e) => {
          let { principal: t } = e;
          return (
            t.principal_type === F?.requester.principal_type &&
            t.principal_id === F?.requester.principal_id
          );
        }),
      ).map(at),
    ),
    dt = new Set(
      F?.requestable_roles?.filter(
        (e) =>
          new Set(
            I.filter((t) => t.requested_role === e)
              .flatMap(it)
              .map(rt),
          ).size >= 100,
      ),
    ),
    z =
      u === `self` &&
      D != null &&
      F?.requestable_roles?.includes(D) === !0 &&
      !ut.has(D) &&
      !dt.has(D),
    ft = new Set(
      I.filter((e) => (e.requested_role ?? `viewer`) === E)
        .flatMap(nt)
        .map(tt),
    ),
    B = Math.max(0, 100 - ft.size - (D === E && z ? 1 : 0)),
    pt;
  t[23] === F
    ? (pt = t[24])
    : ((pt = (F == null ? [] : [F.owner, F.requester]).map(et)),
      (t[23] = F),
      (t[24] = pt));
  let mt = new Set([...ft, ...pt]),
    V = k.flatMap((e) => {
      let { recipient: t } = e;
      return t.recipient_type === `principal` &&
        (t.principal_type === `user` || t.principal_type === `group`) &&
        !mt.has(`${t.principal_type}:${t.principal_id}`)
        ? [{ principal_type: t.principal_type, principal_id: t.principal_id }]
        : [];
    }),
    H;
  t[25] !== p ||
  t[26] !== b ||
  t[27] !== x ||
  t[28] !== z ||
  t[29] !== F ||
  t[30] !== P ||
  t[31] !== B ||
  t[32] !== E ||
  t[33] !== f ||
  t[34] !== k.length ||
  t[35] !== D ||
  t[36] !== n ||
  t[37] !== m ||
  t[38] !== V
    ? ((H = async () => {
        if (
          !b ||
          p == null ||
          m == null ||
          F == null ||
          (D == null && k.length === 0) ||
          (D != null && !z) ||
          (k.length > 0 && (!x || k.length !== V.length || V.length > B)) ||
          !f.get(We)
        )
          throw Error(`access_request_not_permitted`);
        let e = Ee(f, p, m),
          t = AbortSignal.any([C.current.signal, e.signal]),
          r = await Promise.allSettled([
            D == null ? void 0 : ct(n, { role: D }, t),
            k.length === 0 ? void 0 : st(n, { recipients: V, role: E }, t),
          ]).finally(e.stop);
        if (
          (t.throwIfAborted(),
          C.current.signal.aborted ||
            f.get(be) !== p ||
            f.get(ae) !== m ||
            !f.get(We))
        )
          throw Error(`pages_disabled`);
        let i = r.flatMap($e);
        (Ie((e) => [...e, ...i]),
          r[0]?.status === `fulfilled` && Te(void 0),
          r[1]?.status === `fulfilled` && (Ae([]), Ne(``)),
          i.length > 0 && P());
        for (let e of r) if (e.status === `rejected`) throw e.reason;
      }),
      (t[25] = p),
      (t[26] = b),
      (t[27] = x),
      (t[28] = z),
      (t[29] = F),
      (t[30] = P),
      (t[31] = B),
      (t[32] = E),
      (t[33] = f),
      (t[34] = k.length),
      (t[35] = D),
      (t[36] = n),
      (t[37] = m),
      (t[38] = V),
      (t[39] = H))
    : (H = t[39]);
  let U;
  t[40] !== p || t[41] !== f || t[42] !== m
    ? ((U = () => {
        !C.current.signal.aborted &&
          f.get(be) === p &&
          f.get(ae) === m &&
          f.get(We) &&
          f.get(d).success(
            (0, R.jsx)(s, {
              id: `codex.pages.requestShare.sent`,
              defaultMessage: `Request submitted`,
              description: `Success toast after asking a Page or Space owner to change your access or grant other people access; access has not yet been granted`,
            }),
          );
      }),
      (t[40] = p),
      (t[41] = f),
      (t[42] = m),
      (t[43] = U))
    : (U = t[43]);
  let ht;
  t[44] !== H || t[45] !== U
    ? ((ht = { retry: !1, networkMode: `always`, mutationFn: H, onSuccess: U }),
      (t[44] = H),
      (t[45] = U),
      (t[46] = ht))
    : (ht = t[46]);
  let { mutate: gt, isPending: W, isError: _t } = l(ht),
    vt = !b || F == null || Ue || W,
    yt =
      !vt &&
      (D != null || k.length > 0) &&
      (D == null || z) &&
      (k.length === 0 || (x && k.length <= B && V.length === k.length)),
    bt = new Map();
  for (let e of I)
    for (let t of e.recipients ?? []) {
      let n = `${e.request_id}:${e.created_at}:${t.principal.principal_type}:${t.principal.principal_id}`;
      (bt.get(n)?.recipient.status === `pending` || !bt.has(n)) &&
        bt.set(n, { request: e, recipient: t });
    }
  let xt = [...bt].filter(Qe),
    G;
  t[47] !== u || t[48] !== n.id || t[49] !== n.kind
    ? ((G =
        u === `self`
          ? (0, R.jsx)(s, {
              id: `codex.pages.requestAccess.title`,
              defaultMessage: `Request access`,
              description: `Title of the dialog for requesting a higher Page or Space role for yourself`,
            })
          : (0, R.jsx)(xe, { kind: n.kind, id: n.id, action: `ask` })),
      (t[47] = u),
      (t[48] = n.id),
      (t[49] = n.kind),
      (t[50] = G))
    : (G = t[50]);
  let K;
  t[51] !== r || t[52] !== u || t[53] !== n.kind
    ? ((K =
        u === `self`
          ? (0, R.jsx)(s, {
              id: `codex.pages.requestAccess.descriptionByKind`,
              defaultMessage: `{kind, select, space {Your request will be sent to the space owner} other {Your request will be sent to the page owner}}`,
              description: `Explains that higher access requires approval from the owner of the selected Page or Space; kind identifies the resource receiving the request. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
              values: { kind: n.kind },
            })
          : (0, R.jsx)(ve, { kind: n.kind, pageId: r })),
      (t[51] = r),
      (t[52] = u),
      (t[53] = n.kind),
      (t[54] = K))
    : (K = t[54]);
  let q;
  t[55] !== yt || t[56] !== gt
    ? ((q = () => {
        yt && gt();
      }),
      (t[55] = yt),
      (t[56] = gt),
      (t[57] = q))
    : (q = t[57]);
  let J;
  t[58] !== o || t[59] !== W || t[60] !== r || t[61] !== u
    ? ((J =
        u === `others` &&
        (0, R.jsx)(Ke, {
          pageId: r,
          spaceId: o,
          requestAccess: !0,
          disabled: W,
        })),
      (t[58] = o),
      (t[59] = W),
      (t[60] = r),
      (t[61] = u),
      (t[62] = J))
    : (J = t[62]);
  let Y;
  t[63] === J
    ? (Y = t[64])
    : ((Y = (0, R.jsx)(`div`, { className: `me-auto`, children: J })),
      (t[63] = J),
      (t[64] = Y));
  let St;
  t[65] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((St = (0, R.jsx)(s, {
        id: `shareDialog.primaryAction.cancel`,
        defaultMessage: `Cancel`,
        description: `Button label for cancelling staged changes in a share dialog`,
      })),
      (t[65] = St))
    : (St = t[65]);
  let X;
  t[66] !== W || t[67] !== c
    ? ((X = (0, R.jsx)(ne, {
        color: `secondary`,
        size: `xl`,
        type: `button`,
        disabled: W,
        onClick: c,
        children: St,
      })),
      (t[66] = W),
      (t[67] = c),
      (t[68] = X))
    : (X = t[68]);
  let Ct = !yt,
    Z;
  t[69] === u
    ? (Z = t[70])
    : ((Z =
        u === `self`
          ? (0, R.jsx)(s, {
              id: `codex.pages.requestAccess.send`,
              defaultMessage: `Send`,
              description: `Button sending a request for a higher Page or Space role to its owner`,
            })
          : (0, R.jsx)(s, {
              id: `codex.pages.requestShare.send`,
              defaultMessage: `Send request`,
              description: `Button asking a Page or Space owner to approve your selected access and any selected people or groups`,
            })),
      (t[69] = u),
      (t[70] = Z));
  let Q;
  t[71] !== W || t[72] !== Ct || t[73] !== Z
    ? ((Q = (0, R.jsx)(ne, {
        color: `primary`,
        size: `xl`,
        type: `submit`,
        disabled: Ct,
        loading: W,
        children: Z,
      })),
      (t[71] = W),
      (t[72] = Ct),
      (t[73] = Z),
      (t[74] = Q))
    : (Q = t[74]);
  let $;
  t[75] !== Y || t[76] !== X || t[77] !== Q
    ? (($ = (0, R.jsxs)(R.Fragment, { children: [Y, X, Q] })),
      (t[75] = Y),
      (t[76] = X),
      (t[77] = Q),
      (t[78] = $))
    : ($ = t[78]);
  let wt =
      F == null || p == null
        ? (0, R.jsx)(ee, {
            children: (0, R.jsx)(Se, {
              isLoading: !qe && !re && (Ue || v == null),
              onRetry: () => {
                (se(), de(), b && P());
              },
            }),
          })
        : (0, R.jsxs)(R.Fragment, {
            children: [
              (0, R.jsxs)(ee, {
                className: `gap-4`,
                children: [
                  u === `others` &&
                    (0, R.jsx)(je, {
                      variant: `privacyNotice`,
                      title: (0, R.jsx)(s, {
                        id: `codex.pages.requestShare.approvalRequired`,
                        defaultMessage: `Owner must approve access first`,
                        description: `Banner explaining that a Page or Space viewer's own access changes and invitations require the owner's approval`,
                      }),
                      content:
                        F.current_role === `commenter`
                          ? (0, R.jsx)(s, {
                              id: `codex.pages.requestShare.commenterDescription`,
                              defaultMessage: `You’re a commenter and can’t manage access`,
                              description: `Explains why a Page commenter must ask the owner to grant others access`,
                            })
                          : (0, R.jsx)(s, {
                              id: `codex.pages.requestShare.viewerDescription`,
                              defaultMessage: `You’re a viewer and can’t manage access`,
                              description: `Explains why a Page viewer must ask the owner to grant others access`,
                            }),
                    }),
                  u === `self` &&
                    F.current_role != null &&
                    F.requestable_roles != null &&
                    (0, R.jsx)(`div`, {
                      className: `flex items-center`,
                      children:
                        F.requestable_roles.length === 0
                          ? (0, R.jsx)(Be, { permission: F.current_role })
                          : (0, R.jsx)(Le, {
                              value: D ?? `editor`,
                              options: F.requestable_roles.map((e) => ({
                                value: e,
                                disabled: ut.has(e) || dt.has(e),
                                tooltipText: dt.has(e)
                                  ? (0, R.jsx)(s, {
                                      id: `codex.pages.requestShare.selfCapacity`,
                                      defaultMessage: `Request limit reached for this role`,
                                      description: `Explains why you cannot request a higher Page or Space role when your previous requests for that role already include 100 people or groups`,
                                    })
                                  : void 0,
                              })),
                              disabled: vt,
                              renderLabel: Ze,
                              onChange: (e) => {
                                Te(
                                  e !== F.current_role &&
                                    (e === `commenter` || e === `editor`)
                                    ? e
                                    : void 0,
                                );
                              },
                            }),
                    }),
                  x &&
                    (0, R.jsxs)(R.Fragment, {
                      children: [
                        (0, R.jsx)(ze, {
                          accountId: p,
                          currentPrincipalId: F.requester.principal_id,
                          currentEmail: void 0,
                          isWorkspace: !0,
                          canSearchMembers: fe?.canSearchMembers === !0,
                          allowGroups: fe?.allowGroups === !0,
                          disabled: vt,
                          existingPrincipalKeys: mt,
                          existingEmails: new Set(),
                          query: Me,
                          onQueryChange: Ne,
                          selected: k,
                          onChange: (e) => {
                            (Ae(e),
                              E === `commenter` && e.some(Xe) && Ce(`viewer`));
                          },
                          role: E,
                          allowedRoles: k.some(Ye)
                            ? [`viewer`, `editor`]
                            : [`viewer`, `commenter`, `editor`],
                          onRoleChange: Ce,
                        }),
                        (B === 0 || k.length > B) &&
                          (0, R.jsx)(je, {
                            type: `warning`,
                            role: `status`,
                            content: (0, R.jsx)(s, {
                              id: `codex.pages.requestShare.capacity`,
                              defaultMessage: `You can request each role for up to 100 people or groups; {remaining, plural, =0 {you’ve reached this role’s limit} one {select at most # more recipient} other {select at most # more recipients}}`,
                              description: `Explains the cumulative access-request limit for the currently selected role, counting pending and resolved recipients from earlier requests`,
                              values: { remaining: B },
                            }),
                          }),
                      ],
                    }),
                  u === `others` &&
                    (y || ue == null) &&
                    (0, R.jsx)(Se, { isLoading: !y, onRetry: () => void de() }),
                  _t &&
                    (0, R.jsx)(je, {
                      type: `error`,
                      role: `alert`,
                      content: (0, R.jsx)(s, {
                        id: `codex.pages.requestShare.failed`,
                        defaultMessage: `Couldn’t send the access request. Try again`,
                        description: `Error after asking a Page or Space owner to grant access; unsent requests are retained for retry`,
                      }),
                    }),
                ],
              }),
              u === `others` &&
                (0, R.jsx)(Oe, {
                  kind: `link`,
                  children: (0, R.jsx)(`span`, {
                    className: `text-sm text-secondary`,
                    children: (0, R.jsx)(s, {
                      id: `codex.pages.requestShare.linkAccessManaged`,
                      defaultMessage: `Managed by the owner`,
                      description: `Read-only link access notice when the sharing API does not expose the link policy to a Page or Space viewer`,
                    }),
                  }),
                }),
              xt.length > 0 &&
                (0, R.jsx)(Oe, {
                  title: (0, R.jsx)(s, {
                    id: `codex.pages.requestShare.pendingRequests`,
                    defaultMessage: `Pending requests`,
                    description: `Heading over the current user's requests awaiting a Page or Space owner's decision to change their own access or grant other people access`,
                  }),
                  children: xt.map((e) => {
                    let [t, n] = e,
                      { request: r, recipient: i } = n;
                    return (0, R.jsx)(
                      ke,
                      {
                        avatar:
                          i.principal.principal_type === `group`
                            ? (0, R.jsx)(Pe, {
                                groupId: i.principal.principal_id,
                              })
                            : (0, R.jsx)(He, {
                                accountUserId: i.principal.principal_id,
                                name: i.name ?? i.email ?? ``,
                                size: `md`,
                              }),
                        label:
                          i.principal.principal_id ===
                            F.requester.principal_id &&
                          i.principal.principal_type ===
                            F.requester.principal_type
                            ? (0, R.jsx)(s, {
                                id: `codex.pages.requestShare.you`,
                                defaultMessage: `You`,
                                description: `Label identifying you as the beneficiary of a request for higher Page or Space access`,
                              })
                            : (i.name ??
                              i.email ??
                              (0, R.jsx)(s, {
                                id: `codex.pages.requestShare.person`,
                                defaultMessage: `Requested person`,
                                description: `Fallback label when an access request recipient has no available display name or email`,
                              })),
                        secondaryLabel: i.email,
                        trailingContent: (0, R.jsxs)(`div`, {
                          className: `flex items-center gap-2`,
                          children: [
                            (0, R.jsx)(`span`, {
                              className: `text-sm text-codex-description`,
                              children: (0, R.jsx)(Be, {
                                permission: r.requested_role ?? `viewer`,
                              }),
                            }),
                            (0, R.jsx)(`span`, {
                              className: `text-sm text-codex-description`,
                              children: (0, R.jsx)(s, {
                                id: `codex.pages.requestShare.pending`,
                                defaultMessage: `Pending`,
                                description: `Status of an access request awaiting the Page or Space owner's decision`,
                              }),
                            }),
                          ],
                        }),
                      },
                      t,
                    );
                  }),
                }),
            ],
          }),
    Tt;
  return (
    t[79] !== W ||
    t[80] !== G ||
    t[81] !== K ||
    t[82] !== q ||
    t[83] !== $ ||
    t[84] !== wt
      ? ((Tt = (0, R.jsx)(ye, {
          title: G,
          subtitle: K,
          isDismissalDisabled: W,
          onSubmit: q,
          footer: $,
          children: wt,
        })),
        (t[79] = W),
        (t[80] = G),
        (t[81] = K),
        (t[82] = q),
        (t[83] = $),
        (t[84] = wt),
        (t[85] = Tt))
      : (Tt = t[85]),
    Tt
  );
}
function Ye(e) {
  let { recipient: t } = e;
  return t.recipient_type === `principal` && t.principal_type === `group`;
}
function Xe(e) {
  let { recipient: t } = e;
  return t.recipient_type === `principal` && t.principal_type === `group`;
}
function Ze(e) {
  return (0, R.jsx)(Be, { permission: e });
}
function Qe(e) {
  let [, t] = e,
    { recipient: n } = t;
  return n.status === `pending`;
}
function $e(e) {
  return e.status === `fulfilled` && e.value != null ? [e.value] : [];
}
function et(e) {
  return `${e.principal_type}:${e.principal_id}`;
}
function tt(e) {
  let { principal: t } = e;
  return `${t.principal_type}:${t.principal_id}`;
}
function nt(e) {
  return e.recipients ?? [];
}
function rt(e) {
  let { principal: t } = e;
  return `${t.principal_type}:${t.principal_id}`;
}
function it(e) {
  return e.recipients ?? [];
}
function at(e) {
  return e.requested_role;
}
async function ot(e, t) {
  let r = [],
    i = new Set(),
    a;
  for (let o = 0; o < 20; o += 1) {
    t.throwIfAborted();
    let o = await me(
      e.kind === `page`
        ? n.safeGet(`/pages/{page_id}/access-requests/requested`, {
            parameters: {
              path: { page_id: e.id },
              query: { cursor: a, limit: 100 },
            },
            signal: t,
          })
        : n.safeGet(`/spaces/v2/{space_id}/access-requests/requested`, {
            parameters: {
              path: { space_id: e.id },
              query: { cursor: a, limit: 100 },
            },
            signal: t,
          }),
      t,
    );
    if ((t.throwIfAborted(), r.push(...o.requests), o.next_cursor == null))
      return { ...o, requests: r };
    if (i.has(o.next_cursor)) throw Error(`access_request_cursor_repeated`);
    ((a = o.next_cursor), i.add(a));
  }
  throw Error(`access_request_pagination_limit_exceeded`);
}
async function st(e, t, r) {
  r.throwIfAborted();
  let i = await me(
    e.kind === `page`
      ? n.safePost(`/pages/{page_id}/access-requests/for-others`, {
          parameters: { path: { page_id: e.id } },
          requestBody: t,
          signal: r,
        })
      : n.safePost(`/spaces/v2/{space_id}/access-requests/for-others`, {
          parameters: { path: { space_id: e.id } },
          requestBody: t,
          signal: r,
        }),
    r,
  );
  return (r.throwIfAborted(), i);
}
async function ct(e, t, r) {
  r.throwIfAborted();
  let i = await me(
    e.kind === `page`
      ? n.safePost(`/pages/{page_id}/access-requests/for-self`, {
          parameters: { path: { page_id: e.id } },
          requestBody: t,
          signal: r,
        })
      : n.safePost(`/spaces/v2/{space_id}/access-requests/for-self`, {
          parameters: { path: { space_id: e.id } },
          requestBody: t,
          signal: r,
        }),
    r,
  );
  return (r.throwIfAborted(), i);
}
var lt, L, R;
function ut() {
  return (ut = e(() => {
    ((lt = ue()),
      ce(),
      p(),
      y(),
      _(),
      de(),
      (L = m()),
      c(),
      se(),
      t(),
      a(),
      x(),
      k(),
      f(),
      u(),
      j(),
      Te(),
      Ce(),
      F(),
      Ve(),
      E(),
      C(),
      S(),
      o(),
      Ne(),
      Ie(),
      Ae(),
      O(),
      D(),
      b(),
      M(),
      N(),
      Ue(),
      (R = g()));
  }))();
}
export { F as i, ut as n, Ke as r, I as t };
//# sourceMappingURL=request-share-dialog-215b967deed7.js.map
