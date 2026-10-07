import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Jt as t,
  $k as n,
  ADt as r,
  C5 as i,
  GJt as a,
  JJt as o,
  KJt as s,
  KS as c,
  Nin as l,
  Oin as u,
  P3 as d,
  QJt as f,
  Rin as p,
  S7 as m,
  UPt as h,
  YPt as ee,
  YS as g,
  ZJt as _,
  Zjt as v,
  _7t as y,
  _Yt as te,
  cfn as b,
  d6 as x,
  dYt as S,
  eA as C,
  eYt as w,
  eln as T,
  f7t as E,
  gYt as D,
  gsn as ne,
  i6 as O,
  j5 as k,
  jjt as A,
  kDt as re,
  kjt as ie,
  m7t as ae,
  o9t as oe,
  qJt as j,
  qin as M,
  qjt as N,
  sfn as P,
  u9t as F,
  uYt as I,
  vtt as L,
  y7t as se,
} from "./app-shared-122c56612a72.js";
import {
  $R as R,
  B0t as ce,
  QR as z,
  V0t as B,
  XR as V,
  Xun as le,
  YR as H,
  Yun as ue,
  ZR as de,
  Zun as fe,
  az as pe,
  dst as U,
  ez as me,
  fdn as W,
  fz as he,
  gst as ge,
  hst as _e,
  iz as ve,
  nZt as G,
  nz as ye,
  pz as be,
  qun as xe,
  rz as Se,
  tZt as Ce,
} from "./app-initial-69cd8dbddec5.js";
import { n as we, t as Te } from "./profile-avatar-b44e1907dc25.js";
import { n as Ee, t as De } from "./link-copied-toast-6adfe4dfed19.js";
import { t as Oe } from "./modal-footer-c48180e4f58a.js";
import { t as ke } from "./modal-permission-dropdown-954b1f549c6b.js";
import {
  a as Ae,
  d as je,
  f as Me,
  i as Ne,
  l as Pe,
  n as Fe,
  o as Ie,
  r as Le,
  t as Re,
  u as ze,
} from "./recipient-picker-3a3675addd8b.js";
import {
  i as Be,
  n as Ve,
  o as He,
  r as Ue,
  t as We,
} from "./access-dropdown-7fd5248706cb.js";
import {
  n as Ge,
  r as Ke,
  t as qe,
} from "./permission-dropdown-818e6d64545b.js";
import {
  a as Je,
  i as Ye,
  n as Xe,
  r as Ze,
  t as Qe,
} from "./analytics-dcba967bc85d.js";
import {
  a as $e,
  c as et,
  d as tt,
  f as nt,
  g as rt,
  h as K,
  i as it,
  l as q,
  n as at,
  o as ot,
  r as st,
  s as ct,
  t as lt,
} from "./model-a47df9af7c52.js";
import { n as ut, t as dt } from "./api-2e6cca895945.js";
import { n as ft, t as pt } from "./dialog-shell-ad3fd12a25bd.js";
import { n as mt, t as ht } from "./session-6dfe015a2645.js";
import { n as gt, r as _t, t as vt } from "./share-link-419ecfe36eef.js";
async function yt(
  e,
  t,
  {
    includeShares: n = !1,
    preserveLibraryBrowse: r = !1,
    preserveEffectiveAccess: i = !1,
    preserveState: a = !1,
  } = {},
) {
  let o = q(t, `state`).slice(0, t.resourceKind === `folder` ? 3 : 5),
    s = e.invalidateQueries({
      queryKey: o,
      predicate: (e) =>
        (n || e.queryKey[5] !== `shares`) &&
        (!a ||
          e.queryKey[3] !== t.resourceKind ||
          e.queryKey[4] !== t.libraryFileId ||
          e.queryKey[5] !== `state`) &&
        (!i ||
          e.queryKey[3] !== t.resourceKind ||
          e.queryKey[4] !== t.libraryFileId ||
          e.queryKey[5] !== `effective-access`),
    });
  (e.invalidateQueries({
    queryKey: [`appgen-library-cloud-files`, t.accountId],
  }),
    e.invalidateQueries({
      queryKey: [`library-api`, t.accountId],
      predicate: ({ queryKey: e }) => !r || e[3] !== `browse`,
    }),
    await s);
}
async function bt(e, t) {
  if (t.resourceKind !== `file`) return;
  let n = {
      queryKey: [`library-api`, t.accountId],
      predicate: ({ queryKey: e }) =>
        e[2] === t.accountUserId && e[3] === `browse`,
    },
    r = e.cancelQueries(n);
  (e.setQueriesData(n, (e) => {
    if (e == null) return e;
    let n = !1,
      r = e.pages.map((e) => ({
        ...e,
        items: e.items.map((e) =>
          e.node.kind !== `file` ||
          e.node.id !== t.libraryFileId ||
          e.node.is_shared === !0
            ? e
            : ((n = !0), { ...e, node: { ...e.node, is_shared: !0 } }),
        ),
      }));
    return n ? { ...e, pages: r } : e;
  }),
    await r);
}
function xt() {
  return (xt = e(() => {
    nt();
  }))();
}
function St(e) {
  let t = (0, kt.c)(72),
    {
      analytics: n,
      api: r,
      canApprove: i,
      canDecide: s,
      disabled: u,
      isCurrentSession: d,
      sharingScope: m,
    } = e,
    h = ae(a),
    g = p(),
    _ = te(),
    v = (0, At.useId)(),
    [y, b] = (0, At.useState)(!1),
    [S, C] = (0, At.useState)(Ot),
    w;
  t[0] !== n.shareSessionId || t[1] !== m
    ? ((w = [...q(m, `owner-access-requests`), n.shareSessionId]),
      (t[0] = n.shareSessionId),
      (t[1] = m),
      (t[2] = w))
    : (w = t[2]);
  let T;
  t[3] === r
    ? (T = t[4])
    : ((T = (e) => {
        let { pageParam: t, signal: n } = e;
        return r.getOwnerAccessRequests({ cursor: t, signal: n });
      }),
      (t[3] = r),
      (t[4] = T));
  let E;
  t[5] !== s || t[6] !== w || t[7] !== T
    ? ((E = {
        enabled: s,
        queryKey: w,
        queryFn: T,
        initialPageParam: null,
        getNextPageParam: Dt,
        refetchOnMount: `always`,
        retry: !1,
        staleTime: 0,
      }),
      (t[5] = s),
      (t[6] = w),
      (t[7] = T),
      (t[8] = E))
    : (E = t[8]);
  let {
      data: D,
      isError: k,
      isFetching: A,
      isFetchedAfterMount: re,
      hasNextPage: ie,
      fetchNextPage: oe,
      refetch: j,
    } = o(E),
    M;
  t[9] !== n || t[10] !== h || t[11] !== m
    ? ((M = (e, t, r, i) => {
        let { decision: a, row: o } = e;
        Je(h, n, {
          action:
            a === `approve`
              ? xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_APPROVE_ACCESS_REQUEST
              : xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_DECLINE_ACCESS_REQUEST,
          outcome: t,
          operationId: r,
          error: Qe(i),
          recipientKind:
            o.recipient.principal_type === `group`
              ? fe.CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_GROUP
              : fe.CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_USER,
          recipientCount: 1,
          role: Ze(et(o.request.requested_role_id, m.resourceKind)),
        });
      }),
      (t[9] = n),
      (t[10] = h),
      (t[11] = m),
      (t[12] = M))
    : (M = t[12]);
  let N = M,
    P;
  t[13] === m ? (P = t[14]) : ((P = q(m, `state`)), (t[13] = m), (t[14] = P));
  let F;
  t[15] !== r || t[16] !== i || t[17] !== s || t[18] !== d
    ? ((F = (e) => {
        let { decision: t, row: n } = e;
        if (!d() || !s || (t === `approve` && !i))
          throw Error(`Library access-request decisions are not permitted`);
        return r.decideAccessRequestGroup({
          decision: t,
          recipient: n.recipient,
          requests: n.requests,
        });
      }),
      (t[15] = r),
      (t[16] = i),
      (t[17] = s),
      (t[18] = d),
      (t[19] = F))
    : (F = t[19]);
  let I;
  t[20] !== d || t[21] !== N
    ? ((I = (e) => {
        let t = crypto.randomUUID();
        return (
          d() && N(e, le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_STARTED, t),
          t
        );
      }),
      (t[20] = d),
      (t[21] = N),
      (t[22] = I))
    : (I = t[22]);
  let L, se;
  t[23] !== d || t[24] !== N || t[25] !== h
    ? ((L = (e, t, n) => {
        let { confirmedRequests: r, remainingRequests: i } = e;
        if (!d()) return;
        let a = le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_SUCCEEDED;
        (i.length > 0 &&
          (a =
            r.length === 0
              ? le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_FAILED
              : le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_PARTIAL),
          N(t, a, n),
          C(
            (e) =>
              new Set([
                ...e,
                ...r.map((e) => it({ request: e, recipient: t.row.recipient })),
              ]),
          ),
          i.length > 0 &&
            (r.length > 0
              ? h.get(ee).warning(
                  (0, J.jsx)(l, {
                    id: `librarySharing.requests.partial`,
                    defaultMessage: `Some requests were updated. Review the remaining requests and try again`,
                    description: `Toast after only some duplicate Library access requests for one recipient were confirmed; unconfirmed requests stay visible`,
                  }),
                )
              : h.get(ee).danger(
                  (0, J.jsx)(l, {
                    id: `librarySharing.requests.updateError`,
                    defaultMessage: `Couldn't update this request. Try again`,
                    description: `Error toast when approving or declining a Library access request fails`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `librarySharing.requests.updateError`,
                    },
                  },
                )));
      }),
      (se = (e, t, n) => {
        d() &&
          (N(t, le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_FAILED, n, e),
          h.get(ee).danger(
            (0, J.jsx)(l, {
              id: `librarySharing.requests.updateError`,
              defaultMessage: `Couldn't update this request. Try again`,
              description: `Error toast when approving or declining a Library access request fails`,
            }),
            {
              errorAnalytics: {
                toastId: `librarySharing.requests.updateError`,
              },
            },
          ));
      }),
      (t[23] = d),
      (t[24] = N),
      (t[25] = h),
      (t[26] = L),
      (t[27] = se))
    : ((L = t[26]), (se = t[27]));
  let R;
  t[28] !== d || t[29] !== _ || t[30] !== m
    ? ((R = () => (d() ? yt(_, m, { includeShares: !0 }) : void 0)),
      (t[28] = d),
      (t[29] = _),
      (t[30] = m),
      (t[31] = R))
    : (R = t[31]);
  let ce;
  t[32] !== R ||
  t[33] !== P ||
  t[34] !== F ||
  t[35] !== I ||
  t[36] !== L ||
  t[37] !== se
    ? ((ce = {
        mutationKey: P,
        networkMode: `always`,
        retry: !1,
        mutationFn: F,
        onMutate: I,
        onSuccess: L,
        onError: se,
        onSettled: R,
      }),
      (t[32] = R),
      (t[33] = P),
      (t[34] = F),
      (t[35] = I),
      (t[36] = L),
      (t[37] = se),
      (t[38] = ce))
    : (ce = t[38]);
  let { mutate: z, isPending: B } = f(ce);
  if (!s) return null;
  if (k) {
    let e;
    t[39] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, J.jsx)(l, {
          id: `librarySharing.requests.loadError`,
          defaultMessage: `Couldn't load requests to share`,
          description: `Error shown in the Library share dialog when the owner's pending access requests fail to load`,
        })),
        (t[39] = e))
      : (e = t[39]);
    let n;
    t[40] !== d || t[41] !== j
      ? ((n = () => {
          d() && j();
        }),
        (t[40] = d),
        (t[41] = j),
        (t[42] = n))
      : (n = t[42]);
    let r;
    t[43] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, J.jsx)(l, {
          id: `librarySharing.requests.retry`,
          defaultMessage: `Retry`,
          description: `Button to retry loading pending Library access requests`,
        })),
        (t[43] = r))
      : (r = t[43]);
    let i;
    return (
      t[44] !== A || t[45] !== n
        ? ((i = (0, J.jsx)(c, {
            children: (0, J.jsx)(Ce, {
              type: `error`,
              role: `alert`,
              content: e,
              isPrimaryCtaDisabled: A,
              onPrimaryCtaClick: n,
              primaryCtaText: r,
            }),
          })),
          (t[44] = A),
          (t[45] = n),
          (t[46] = i))
        : (i = t[46]),
      i
    );
  }
  if (!re) return null;
  let V, H;
  if (
    t[47] !== i ||
    t[48] !== s ||
    t[49] !== D?.pages ||
    t[50] !== u ||
    t[51] !== y ||
    t[52] !== oe ||
    t[53] !== ie ||
    t[54] !== g ||
    t[55] !== d ||
    t[56] !== A ||
    t[57] !== B ||
    t[58] !== z ||
    t[59] !== j ||
    t[60] !== v ||
    t[61] !== S ||
    t[62] !== m
  ) {
    H = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e;
      t[65] === S
        ? (e = t[66])
        : ((e = (e) => {
            let [t, ...n] = e.requests.filter(
              (t) => !S.has(it({ request: t, recipient: e.recipient })),
            );
            return t == null ? [] : [{ ...e, request: t, requests: [t, ...n] }];
          }),
          (t[65] = S),
          (t[66] = e));
      let n = tt(D?.pages.flatMap(Et) ?? []).flatMap(e),
        r = D?.pages.at(-1)?.next_cursor != null;
      if (n.length === 0 && !r) {
        H = null;
        break bb0;
      }
      let a;
      t[67] === D?.pages
        ? (a = t[68])
        : ((a = new Map(D?.pages.flatMap(wt))),
          (t[67] = D?.pages),
          (t[68] = a));
      let o = a,
        f,
        p;
      (t[69] === y
        ? ((f = t[70]), (p = t[71]))
        : ((f = () => b(!y)),
          (p = y ? (0, J.jsx)(O, {}) : (0, J.jsx)(x, {})),
          (t[69] = y),
          (t[70] = f),
          (t[71] = p)),
        (V = (0, J.jsxs)(c, {
          children: [
            (0, J.jsxs)(ne, {
              "aria-controls": v,
              "aria-expanded": y,
              color: `secondary`,
              variant: `ghost`,
              size: `sm`,
              onClick: f,
              children: [
                p,
                (0, J.jsx)(l, {
                  id: `librarySharing.requests.heading`,
                  defaultMessage: `Requests to share ({count, number})`,
                  description: `Expandable section in the Library share dialog for an owner to approve or decline requested access; count is the number of pending recipient-and-role groups`,
                  values: { count: n.length },
                }),
              ],
            }),
            y
              ? (0, J.jsxs)(`div`, {
                  id: v,
                  className: `flex flex-col gap-3`,
                  children: [
                    n.map((e) => {
                      let t = o.get(K(e.recipient)),
                        n = o.get(K(e.request.requester)),
                        r = t?.display_name ?? t?.email,
                        a = n?.display_name ?? n?.email,
                        c = new Set(e.requests.map(Ct)).size - 1,
                        f = et(e.request.requested_role_id, m.resourceKind),
                        p;
                      return (
                        (p =
                          n?.display_name != null && n.email != null
                            ? (0, J.jsx)(l, {
                                id: `librarySharing.requests.requestedByWithEmail`,
                                defaultMessage: `Requested by {name} ({email}){otherCount, plural, =0 {} one { and # other} other { and # others}}`,
                                description: `Supporting text under a Library access-request recipient; name and email identify the most recent requester and otherCount counts other people requesting the same role for this recipient`,
                                values: {
                                  name: n.display_name,
                                  email: n.email,
                                  otherCount: c,
                                },
                              })
                            : a == null
                              ? (0, J.jsx)(l, {
                                  id: `librarySharing.requests.requestedByUnknown`,
                                  defaultMessage: `Requested by a collaborator{otherCount, plural, =0 {} one { and # other} other { and # others}}`,
                                  description: `Supporting text under a Library access-request recipient when the latest requester's identity is unavailable; otherCount counts other requesters for the same recipient and role`,
                                  values: { otherCount: c },
                                })
                              : (0, J.jsx)(l, {
                                  id: `librarySharing.requests.requestedBy`,
                                  defaultMessage: `Requested by {name}{otherCount, plural, =0 {} one { and # other} other { and # others}}`,
                                  description: `Supporting text under a Library access-request recipient when the requester has only a name or email; name identifies the latest requester and otherCount counts other requesters for the same recipient and role`,
                                  values: { name: a, otherCount: c },
                                })),
                        (0, J.jsx)(
                          ye,
                          {
                            avatar: (0, J.jsx)(Te, {
                              avatarUrl: t?.avatar_url,
                              colorKey: e.recipient.principal_id,
                              name: r ?? null,
                              size: `sm`,
                            }),
                            label:
                              r ??
                              (0, J.jsx)(l, {
                                id: `librarySharing.requests.recipientFallback`,
                                defaultMessage: `Collaborator`,
                                description: `Fallback name for a Library access-request recipient whose name and email are unavailable`,
                              }),
                            secondaryLabel: (0, J.jsxs)(J.Fragment, {
                              children: [
                                t?.email == null
                                  ? null
                                  : (0, J.jsx)(`div`, { children: t.email }),
                                (0, J.jsx)(`div`, { children: p }),
                              ],
                            }),
                            size: `compact`,
                            trailingContent: (0, J.jsxs)(`div`, {
                              className: `flex items-center gap-2`,
                              children: [
                                (0, J.jsx)(`span`, {
                                  className: `text-sm text-codex-description`,
                                  children: (0, J.jsx)(Ge, { permission: f }),
                                }),
                                (0, J.jsx)(ne, {
                                  "aria-label":
                                    r == null
                                      ? g.formatMessage({
                                          id: `librarySharing.requests.approveUnknownLabel`,
                                          defaultMessage: `Approve access request`,
                                          description: `Accessible label for approving requested Library access when the recipient's name and email are unavailable`,
                                        })
                                      : g.formatMessage(
                                          {
                                            id: `librarySharing.requests.approveLabel`,
                                            defaultMessage: `Approve access for {name}`,
                                            description: `Accessible label for approving requested Library access; name identifies the recipient`,
                                          },
                                          { name: r },
                                        ),
                                  color: `secondary`,
                                  disabled:
                                    u ||
                                    B ||
                                    A ||
                                    !i ||
                                    (f !== `viewer` && f !== `editor`),
                                  size: `sm`,
                                  onClick: () => {
                                    d() &&
                                      s &&
                                      i &&
                                      z({ decision: `approve`, row: e });
                                  },
                                  children: (0, J.jsx)(l, {
                                    id: `librarySharing.requests.approve`,
                                    defaultMessage: `Approve`,
                                    description: `Button for approving a recipient's requested Library access`,
                                  }),
                                }),
                                (0, J.jsx)(ne, {
                                  "aria-label":
                                    r == null
                                      ? g.formatMessage({
                                          id: `librarySharing.requests.declineUnknownLabel`,
                                          defaultMessage: `Decline access request`,
                                          description: `Accessible label for declining requested Library access when the recipient's name and email are unavailable`,
                                        })
                                      : g.formatMessage(
                                          {
                                            id: `librarySharing.requests.declineLabel`,
                                            defaultMessage: `Decline access for {name}`,
                                            description: `Accessible label for declining requested Library access; name identifies the recipient`,
                                          },
                                          { name: r },
                                        ),
                                  color: `secondary`,
                                  variant: `ghost`,
                                  disabled: u || B || A,
                                  size: `sm`,
                                  onClick: () => {
                                    d() &&
                                      s &&
                                      z({ decision: `decline`, row: e });
                                  },
                                  children: (0, J.jsx)(l, {
                                    id: `librarySharing.requests.decline`,
                                    defaultMessage: `Decline`,
                                    description: `Button for declining a recipient's requested Library access`,
                                  }),
                                }),
                              ],
                            }),
                          },
                          st(e),
                        )
                      );
                    }),
                    r
                      ? (0, J.jsx)(ne, {
                          size: `xl`,
                          type: `button`,
                          color: `secondary`,
                          disabled: u || B || A,
                          loading: A,
                          onClick: () => {
                            d() && (ie ? oe() : j());
                          },
                          children: (0, J.jsx)(l, {
                            id: `librarySharing.requests.loadMore`,
                            defaultMessage: `Load more requests`,
                            description: `Button loading another page of pending access requests in the Library owner's sharing dialog`,
                          }),
                        })
                      : null,
                  ],
                })
              : null,
          ],
        })));
    }
    ((t[47] = i),
      (t[48] = s),
      (t[49] = D?.pages),
      (t[50] = u),
      (t[51] = y),
      (t[52] = oe),
      (t[53] = ie),
      (t[54] = g),
      (t[55] = d),
      (t[56] = A),
      (t[57] = B),
      (t[58] = z),
      (t[59] = j),
      (t[60] = v),
      (t[61] = S),
      (t[62] = m),
      (t[63] = V),
      (t[64] = H));
  } else ((V = t[63]), (H = t[64]));
  return H === Symbol.for(`react.early_return_sentinel`) ? V : H;
}
function Ct(e) {
  return K(e.requester);
}
function wt(e) {
  return e.principal_identities.map(Tt);
}
function Tt(e) {
  return [K(e.principal), e];
}
function Et(e) {
  return e.requests;
}
function Dt(e, t, n, r) {
  return e.next_cursor != null && !r.includes(e.next_cursor)
    ? e.next_cursor
    : void 0;
}
function Ot() {
  return new Set();
}
var kt, At, J;
function jt() {
  return (jt = e(() => {
    ((kt = P()),
      W(),
      M(),
      j(),
      _(),
      D(),
      E(),
      (At = b()),
      u(),
      we(),
      G(),
      g(),
      L(),
      h(),
      s(),
      Se(),
      Ke(),
      Ye(),
      xt(),
      nt(),
      (J = T()));
  }))();
}
function Mt(e) {
  let t = (0, Pt.c)(17),
    {
      shares: n,
      effectiveAccess: r,
      resourceKind: i,
      renderActions: a,
      draftRoles: o,
    } = e,
    s,
    c,
    u;
  if (
    t[0] !== o ||
    t[1] !== r?.collaborators ||
    t[2] !== a ||
    t[3] !== i ||
    t[4] !== n.owner ||
    t[5] !== n.shares
  ) {
    u = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = r?.collaborators.filter((e) => {
          let { principal: t } = e;
          return (
            (t.principal_type === `user` || t.principal_type === `group`) &&
            K(t) !== K(n.owner)
          );
        }),
        d = new Map(e?.map(Nt)),
        f = new Set(),
        p = n.shares.flatMap((e) => {
          let t = e.recipient;
          if (t.recipient_type === `principal`) {
            let r = t.principal_type ?? `user`,
              i = `${r}:${t.principal_id}`;
            return (r !== `user` && r !== `group`) || i === K(n.owner)
              ? []
              : (f.add(i),
                [{ key: e.share_id, share: e, collaborator: d.get(i) }]);
          }
          return [{ key: e.share_id, share: e }];
        });
      for (let t of e ?? []) {
        let e = K(t.principal);
        f.has(e) || p.push({ key: `effective:${e}`, collaborator: t });
      }
      if (p.length === 0) {
        u = null;
        break bb0;
      }
      s = `flex flex-col gap-3`;
      let h;
      (t[9] !== o || t[10] !== a || t[11] !== i || t[12] !== n
        ? ((h = (e) => {
            let { key: t, share: r, collaborator: s } = e;
            if (o?.has(t) && o.get(t) == null) return null;
            let c =
                s?.email ??
                r?.recipient_email ??
                (r?.recipient.recipient_type === `email`
                  ? r.recipient.email
                  : void 0),
              u =
                r?.status === `pending` && !n.owner.principal_id.includes(`__`)
                  ? c || void 0
                  : s?.display_name || r?.recipient_display_name || c || void 0,
              d = et(s?.role_id ?? r?.role_id ?? ``, i),
              f =
                s?.principal.principal_type === `group` ||
                (r?.recipient.recipient_type === `principal` &&
                  r.recipient.principal_type === `group`),
              p = null;
            return (
              s?.inherited &&
                (p =
                  s.source?.resource_display_name == null
                    ? (0, Y.jsx)(l, {
                        id: `librarySharing.collaborators.inheritedUnnamed`,
                        defaultMessage: `Inherited from a parent folder`,
                        description: `Explanation below a Library collaborator who has inherited access from a parent folder whose display name is unavailable`,
                      })
                    : (0, Y.jsx)(l, {
                        id: `librarySharing.collaborators.inherited`,
                        defaultMessage: `Inherited from {folderName}`,
                        description: `Explanation below a Library collaborator who has inherited access; folderName is the parent folder's display name`,
                        values: { folderName: s.source.resource_display_name },
                      })),
              (0, Y.jsx)(
                ye,
                {
                  avatar: f
                    ? (0, Y.jsx)(Me, { size: 32, Icon: m })
                    : (0, Y.jsx)(Te, {
                        avatarUrl: s?.avatar_url ?? r?.recipient_avatar_url,
                        colorKey:
                          s?.principal.principal_id ??
                          (r?.recipient.recipient_type === `principal`
                            ? r.recipient.principal_id
                            : c?.toLowerCase()),
                        name: u ?? null,
                      }),
                  label:
                    u ??
                    (0, Y.jsx)(l, {
                      id: `librarySharing.collaborators.unnamed`,
                      defaultMessage: `Collaborator`,
                      description: `Fallback display name for a person or group with access in the Library sharing dialog when the server has not supplied a name or email`,
                    }),
                  secondaryLabel: (0, Y.jsxs)(`div`, {
                    className: `flex flex-col`,
                    children: [
                      c != null && c !== u
                        ? (0, Y.jsx)(`span`, { children: c })
                        : null,
                      r?.status === `pending`
                        ? (0, Y.jsx)(l, {
                            id: `librarySharing.collaborators.inviteSent`,
                            defaultMessage: `Invite sent`,
                            description: `Status below a pending Library collaborator's email address; their invitation has been sent but not yet accepted`,
                          })
                        : null,
                      p,
                      s?.group_source == null
                        ? null
                        : (0, Y.jsx)(l, {
                            id: `librarySharing.collaborators.groupAccess`,
                            defaultMessage: `Access through a group`,
                            description: `Explanation below a Library collaborator whose access comes from membership of a shared group`,
                          }),
                    ],
                  }),
                  trailingContent:
                    a == null
                      ? (0, Y.jsx)(`span`, {
                          className: `pe-4 text-sm text-codex-description`,
                          children: (0, Y.jsx)(Ge, { permission: d }),
                        })
                      : a({
                          key: t,
                          share: r,
                          collaborator: s,
                          role: d,
                          personName: u,
                        }),
                },
                t,
              )
            );
          }),
          (t[9] = o),
          (t[10] = a),
          (t[11] = i),
          (t[12] = n),
          (t[13] = h))
        : (h = t[13]),
        (c = p.map(h)));
    }
    ((t[0] = o),
      (t[1] = r?.collaborators),
      (t[2] = a),
      (t[3] = i),
      (t[4] = n.owner),
      (t[5] = n.shares),
      (t[6] = s),
      (t[7] = c),
      (t[8] = u));
  } else ((s = t[6]), (c = t[7]), (u = t[8]));
  if (u !== Symbol.for(`react.early_return_sentinel`)) return u;
  let d;
  return (
    t[14] !== s || t[15] !== c
      ? ((d = (0, Y.jsx)(`div`, { className: s, children: c })),
        (t[14] = s),
        (t[15] = c),
        (t[16] = d))
      : (d = t[16]),
    d
  );
}
function Nt(e) {
  return [K(e.principal), e];
}
var Pt, Y;
function Ft() {
  return (Ft = e(() => {
    ((Pt = P()), je(), u(), we(), L(), Se(), Ke(), nt(), (Y = T()));
  }))();
}
function It(e) {
  let t = (0, Yt.c)(92),
    {
      api: n,
      sharingScope: r,
      analytics: i,
      shares: o,
      effectiveAccess: s,
      allowedRoles: c,
      canChange: u,
      canRemove: d,
      canRemoveEffective: p,
      disabled: m,
      isCurrentSession: h,
      onStageChange: g,
    } = e,
    _ = ae(a),
    v = te(),
    [y, b] = (0, Xt.useState)(null),
    x;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = new Map()), (t[0] = x))
    : (x = t[0]);
  let [S, C] = (0, Xt.useState)(x),
    w;
  t[1] === r ? (w = t[2]) : ((w = q(r, `shares`)), (t[1] = r), (t[2] = w));
  let T = w,
    E;
  t[3] === r
    ? (E = t[4])
    : ((E = q(r, `effective-access`)), (t[3] = r), (t[4] = E));
  let D = E,
    ne;
  t[5] === r ? (ne = t[6]) : ((ne = q(r, `state`)), (t[5] = r), (t[6] = ne));
  let O;
  t[7] !== c ||
  t[8] !== n ||
  t[9] !== u ||
  t[10] !== d ||
  t[11] !== p ||
  t[12] !== h ||
  t[13] !== o ||
  t[14] !== r.resourceKind
    ? ((O = async (e) => {
        let t = e.kind === `direct` ? e.desiredRole : e.preview.desired_role;
        if (
          !h() ||
          (t != null && (!u || !c.includes(t))) ||
          (t == null && e.kind === `effective` && !p) ||
          (t == null && e.kind === `direct` && !d)
        )
          throw Error(`Library access management is no longer permitted`);
        return e.kind === `effective`
          ? {
              kind: `effective`,
              preview: e.preview,
              result: await n.applyAccessChange(e.preview, o.owner),
            }
          : e.desiredRole == null
            ? (await n.removeShare(e.share),
              { kind: `direct`, share: e.share, updatedShare: null })
            : {
                kind: `direct`,
                share: e.share,
                updatedShare: await n.createShare({
                  recipient: e.share.recipient,
                  roleId: lt[r.resourceKind][e.desiredRole],
                  expectedInvitationId: e.share.share_id,
                }),
              };
      }),
      (t[7] = c),
      (t[8] = n),
      (t[9] = u),
      (t[10] = d),
      (t[11] = p),
      (t[12] = h),
      (t[13] = o),
      (t[14] = r.resourceKind),
      (t[15] = O))
    : (O = t[15]);
  let k;
  t[16] !== i ||
  t[17] !== h ||
  t[18] !== v ||
  t[19] !== _ ||
  t[20] !== T ||
  t[21] !== r
    ? ((k = async (e) => {
        await v.cancelQueries({ queryKey: T.slice(0, 5) });
        let t = crypto.randomUUID();
        return (
          h() &&
            Je(_, i, {
              ...Jt(e, r),
              outcome: le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_STARTED,
              operationId: t,
            }),
          t
        );
      }),
      (t[16] = i),
      (t[17] = h),
      (t[18] = v),
      (t[19] = _),
      (t[20] = T),
      (t[21] = r),
      (t[22] = k))
    : (k = t[22]);
  let A;
  t[23] !== i ||
  t[24] !== D ||
  t[25] !== h ||
  t[26] !== v ||
  t[27] !== _ ||
  t[28] !== T ||
  t[29] !== r
    ? ((A = async (e, t, n) => {
        if (!h()) return;
        let a = e.kind === `effective` && e.result.partial_failure === !0,
          o = e.kind === `effective` ? e.preview.mutations.find(Ht) : void 0,
          s = e.kind === `direct` && e.updatedShare == null ? e.share : void 0,
          c =
            s?.status === `active` && s.recipient.recipient_type === `principal`
              ? K({
                  principal_type: s.recipient.principal_type ?? `user`,
                  principal_id: s.recipient.principal_id,
                })
              : void 0,
          u = v.getQueryData(D),
          d =
            c != null &&
            u?.complete === !0 &&
            u.collaborators.every(
              (e) => K(e.principal) !== c || e.source?.invitation_id != null,
            );
        if (
          (await yt(
            v,
            o == null
              ? r
              : {
                  ...r,
                  resourceKind: `folder`,
                  libraryFileId: o.resource.resource_id,
                },
            {
              includeShares:
                a ||
                (e.kind === `effective` &&
                  (e.preview.mutations.length !== 1 ||
                    e.preview.mutations[0]?.invitation_id == null)),
              preserveEffectiveAccess: d,
            },
          ),
          await Promise.all([
            v.cancelQueries({ queryKey: T, exact: !0 }),
            v.cancelQueries({ queryKey: D, exact: !0 }),
          ]),
          h())
        ) {
          if (e.kind === `direct`) {
            if (
              (v.setQueryData(T, (t) =>
                t == null
                  ? t
                  : {
                      ...t,
                      shares: t.shares.flatMap((t) =>
                        t.share_id === e.share.share_id
                          ? e.updatedShare == null
                            ? []
                            : [
                                {
                                  ...t,
                                  ...e.updatedShare,
                                  recipient_display_name:
                                    e.updatedShare.recipient_display_name ??
                                    t.recipient_display_name,
                                  recipient_email:
                                    e.updatedShare.recipient_email ??
                                    t.recipient_email,
                                },
                              ]
                          : [t],
                      ),
                    },
              ),
              e.updatedShare != null)
            ) {
              let t = e.updatedShare;
              v.setQueryData(D, (n) =>
                n == null
                  ? n
                  : {
                      ...n,
                      collaborators: n.collaborators.map((n) =>
                        n.source?.invitation_id === e.share.share_id &&
                        n.inherited !== !0 &&
                        n.group_source == null
                          ? {
                              ...n,
                              role_id: t.role_id,
                              direct_role_id: t.role_id,
                              source: { ...n.source, role_id: t.role_id },
                            }
                          : n,
                      ),
                    },
              );
            }
            d &&
              s != null &&
              v.setQueryData(D, (e) =>
                e == null
                  ? e
                  : {
                      ...e,
                      collaborators: e.collaborators.flatMap((e) =>
                        K(e.principal) === c
                          ? e.source?.invitation_id === s.share_id &&
                            e.inherited !== !0 &&
                            e.group_source == null
                            ? []
                            : (e.inherited === !0 || e.group_source != null) &&
                                e.direct_role_id === s.role_id
                              ? [{ ...e, direct_role_id: null }]
                              : [e]
                          : [e],
                      ),
                    },
              );
          } else {
            v.setQueryData(D, e.result.effective_access);
            let t =
              !a && e.preview.mutations.length === 1
                ? e.preview.mutations[0]
                : void 0;
            t?.invitation_id != null &&
              v.setQueryData(T, (e) =>
                e == null
                  ? e
                  : {
                      ...e,
                      shares: e.shares.flatMap((e) =>
                        e.share_id === t.invitation_id
                          ? t.new_role_id == null
                            ? []
                            : [{ ...e, role_id: t.new_role_id }]
                          : [e],
                      ),
                    },
              );
          }
          (b(null),
            Je(_, i, {
              ...Jt(t, r),
              outcome: a
                ? le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_PARTIAL
                : le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_SUCCEEDED,
              operationId: n,
              succeededRecipientCount: a ? void 0 : 1,
              failedRecipientCount: a ? 1 : void 0,
            }),
            a
              ? _.get(ee).warning(
                  (0, X.jsx)(l, {
                    id: `librarySharing.collaborators.partialChange`,
                    defaultMessage: `Some access changes couldn't be applied. Review the current permissions before trying again`,
                    description: `Warning toast after the Library backend reports a partially applied inherited or group access change; the user must review refreshed permissions before retrying`,
                  }),
                )
              : _.get(ee).success(
                  (0, X.jsx)(l, {
                    id: `librarySharing.collaborators.updated`,
                    defaultMessage: `Access updated`,
                    description: `Success toast after the backend confirms a Library collaborator's role change or removal`,
                  }),
                ));
        }
      }),
      (t[23] = i),
      (t[24] = D),
      (t[25] = h),
      (t[26] = v),
      (t[27] = _),
      (t[28] = T),
      (t[29] = r),
      (t[30] = A))
    : (A = t[30]);
  let re;
  t[31] !== i || t[32] !== h || t[33] !== v || t[34] !== _ || t[35] !== r
    ? ((re = (e, t, n) => {
        if (!h()) return;
        (b(null),
          Je(_, i, {
            ...Jt(t, r),
            outcome: le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_FAILED,
            operationId: n,
            failedRecipientCount: 1,
            error: Qe(e),
          }),
          _.get(ee).danger(
            (0, X.jsx)(l, {
              id: `librarySharing.collaborators.updateFailed`,
              defaultMessage: `Couldn't update access. Review the current permissions and try again`,
              description: `Error toast when changing or removing a Library collaborator's access fails; current permissions are reloaded before a new attempt`,
            }),
            {
              errorAnalytics: {
                toastId: `librarySharing.collaborators.updateFailed`,
              },
            },
          ));
        let a = t.kind === `effective` ? t.preview.mutations.find(Vt) : void 0;
        yt(
          v,
          a == null
            ? r
            : {
                ...r,
                resourceKind: `folder`,
                libraryFileId: a.resource.resource_id,
              },
          { includeShares: !0 },
        );
      }),
      (t[31] = i),
      (t[32] = h),
      (t[33] = v),
      (t[34] = _),
      (t[35] = r),
      (t[36] = re))
    : (re = t[36]);
  let ie;
  t[37] !== ne || t[38] !== O || t[39] !== k || t[40] !== A || t[41] !== re
    ? ((ie = {
        mutationKey: ne,
        networkMode: `always`,
        retry: !1,
        mutationFn: O,
        onMutate: k,
        onSuccess: A,
        onError: re,
      }),
      (t[37] = ne),
      (t[38] = O),
      (t[39] = k),
      (t[40] = A),
      (t[41] = re),
      (t[42] = ie))
    : (ie = t[42]);
  let { mutateAsync: oe, isPending: j } = f(ie),
    M;
  t[43] !== oe || t[44] !== g
    ? ((M = function (e, t) {
        (C((n) => {
          let r = new Map(n);
          return (
            t == null
              ? r.delete(e)
              : r.set(
                  e,
                  t.kind === `direct` ? t.desiredRole : t.preview.desired_role,
                ),
            r
          );
        }),
          g(
            `collaborator:${e}`,
            t == null
              ? null
              : {
                  kind: `collaborator`,
                  save: () =>
                    oe(t)
                      .then(Bt, zt)
                      .finally(() => {
                        (C((t) => {
                          let n = new Map(t);
                          return (n.delete(e), n);
                        }),
                          g(`collaborator:${e}`, null));
                      }),
                },
          ));
      }),
      (t[43] = oe),
      (t[44] = g),
      (t[45] = M))
    : (M = t[45]);
  let N = M,
    P;
  t[46] === r ? (P = t[47]) : ((P = q(r, `state`)), (t[46] = r), (t[47] = P));
  let F;
  t[48] !== n || t[49] !== u || t[50] !== p || t[51] !== h
    ? ((F = (e) => {
        let { collaborator: t, desiredRole: r } = e;
        if (!h() || (r == null ? !p : !u))
          throw Error(
            `Library inherited access management is no longer permitted`,
          );
        return n.previewAccessChange({
          recipient: t.principal,
          desiredRole: r,
        });
      }),
      (t[48] = n),
      (t[49] = u),
      (t[50] = p),
      (t[51] = h),
      (t[52] = F))
    : (F = t[52]);
  let I;
  t[53] !== h ||
  t[54] !== v ||
  t[55] !== T ||
  t[56] !== r.resourceKind ||
  t[57] !== N
    ? ((I = (e, t) => {
        let { key: n, personName: i } = t;
        if (h()) {
          if (
            e.affects_other_descendants === !0 ||
            e.affects_other_group_members === !0 ||
            e.mutations.some(
              (t) =>
                t.resource.resource_type !== e.resource.resource_type ||
                t.resource.resource_id !== e.resource.resource_id ||
                t.affects_other_descendants === !0 ||
                t.affects_other_group_members === !0,
            )
          )
            b({ key: n, personName: i, preview: e });
          else {
            if (
              e.desired_role != null &&
              e.mutations.length === 0 &&
              e.recipient.principal_type === `user`
            ) {
              let t = v
                .getQueryData(T)
                ?.shares.find(
                  (t) =>
                    t.status === `active` &&
                    t.recipient.recipient_type === `principal` &&
                    (t.recipient.principal_type ?? `user`) === `user` &&
                    t.recipient.principal_id === e.recipient.principal_id,
                );
              if (
                t != null &&
                et(t.role_id, r.resourceKind) !== e.desired_role
              ) {
                N(n, { kind: `direct`, share: t, desiredRole: e.desired_role });
                return;
              }
            }
            N(n, { kind: `effective`, preview: e });
          }
        }
      }),
      (t[53] = h),
      (t[54] = v),
      (t[55] = T),
      (t[56] = r.resourceKind),
      (t[57] = N),
      (t[58] = I))
    : (I = t[58]);
  let L;
  t[59] !== h || t[60] !== v || t[61] !== _ || t[62] !== r
    ? ((L = () => {
        h() &&
          (_.get(ee).danger(
            (0, X.jsx)(l, {
              id: `librarySharing.collaborators.previewFailed`,
              defaultMessage: `Couldn't check how this change affects access. Try again`,
              description: `Error toast when the Library sharing dialog cannot preview an inherited permission change; no access change has been applied`,
            }),
            {
              errorAnalytics: {
                toastId: `librarySharing.collaborators.previewFailed`,
              },
            },
          ),
          yt(v, r));
      }),
      (t[59] = h),
      (t[60] = v),
      (t[61] = _),
      (t[62] = r),
      (t[63] = L))
    : (L = t[63]);
  let se;
  t[64] !== P || t[65] !== F || t[66] !== I || t[67] !== L
    ? ((se = {
        mutationKey: P,
        networkMode: `always`,
        retry: !1,
        mutationFn: F,
        onSuccess: I,
        onError: L,
      }),
      (t[64] = P),
      (t[65] = F),
      (t[66] = I),
      (t[67] = L),
      (t[68] = se))
    : (se = t[68]);
  let { mutate: R, isPending: ce } = f(se),
    z = m || j || ce,
    B;
  t[69] !== c ||
  t[70] !== z ||
  t[71] !== u ||
  t[72] !== d ||
  t[73] !== p ||
  t[74] !== S ||
  t[75] !== R ||
  t[76] !== r.accountUserId ||
  t[77] !== N
    ? ((B = (e) => {
        let { key: t, share: n, collaborator: i, role: a, personName: o } = e,
          s = S.get(t) ?? a;
        if (
          (i?.principal.principal_type === `user` &&
            i.principal.principal_id === r.accountUserId) ||
          (n?.recipient.recipient_type === `principal` &&
            (n.recipient.principal_type ?? `user`) === `user` &&
            n.recipient.principal_id === r.accountUserId)
        )
          return (0, X.jsx)(`span`, {
            className: `pe-4 text-codex-description`,
            children: (0, X.jsx)(Ge, { permission: a }),
          });
        let f =
            i != null &&
            n?.status !== `pending` &&
            (n == null ||
              i.inherited === !0 ||
              i.group_source != null ||
              a === `editor`),
          m = f ? c.filter(Rt) : c,
          h = (n != null && d) || (f && p);
        return (u && m.some((e) => e !== a)) || h
          ? (0, X.jsx)(ke, {
              indicatorVariant: `checkmark`,
              disabled: z,
              options: m.map((e) => ({ value: e, disabled: !u })),
              renderLabel: Lt,
              removeLabel: (0, X.jsx)(l, {
                id: `librarySharing.collaborators.remove`,
                defaultMessage: `Remove access`,
                description: `Menu item for removing a collaborator's access to a Library file or folder`,
              }),
              value: s ?? `unknown`,
              variant: `inline`,
              onChange: (e) => {
                if (!z && u && e !== `unknown` && e !== s) {
                  if (e === a) {
                    N(t, null);
                    return;
                  }
                  i != null &&
                  n?.status !== `pending` &&
                  (e === `viewer` || e === `editor`)
                    ? R({
                        key: t,
                        collaborator: i,
                        desiredRole: e,
                        personName: o,
                      })
                    : n != null &&
                      N(t, { kind: `direct`, share: n, desiredRole: e });
                }
              },
              onRemoveAccess: h
                ? () => {
                    z ||
                      (p && f
                        ? R({
                            key: t,
                            collaborator: i,
                            desiredRole: null,
                            personName: o,
                          })
                        : n != null &&
                          d &&
                          N(t, {
                            kind: `direct`,
                            share: n,
                            desiredRole: null,
                          }));
                  }
                : void 0,
            })
          : (0, X.jsx)(`span`, {
              className: `pe-4 text-codex-description`,
              children: (0, X.jsx)(Ge, { permission: s }),
            });
      }),
      (t[69] = c),
      (t[70] = z),
      (t[71] = u),
      (t[72] = d),
      (t[73] = p),
      (t[74] = S),
      (t[75] = R),
      (t[76] = r.accountUserId),
      (t[77] = N),
      (t[78] = B))
    : (B = t[78]);
  let V;
  t[79] !== S ||
  t[80] !== s ||
  t[81] !== o ||
  t[82] !== r.resourceKind ||
  t[83] !== B
    ? ((V = (0, X.jsx)(Mt, {
        shares: o,
        effectiveAccess: s,
        resourceKind: r.resourceKind,
        draftRoles: S,
        renderActions: B,
      })),
      (t[79] = S),
      (t[80] = s),
      (t[81] = o),
      (t[82] = r.resourceKind),
      (t[83] = B),
      (t[84] = V))
    : (V = t[84]);
  let H;
  t[85] !== j || t[86] !== y || t[87] !== N
    ? ((H =
        y == null
          ? null
          : (0, X.jsx)(Ut, {
              isPending: j,
              personName: y.personName,
              preview: y.preview,
              onCancel: () => b(null),
              onConfirm: () => {
                (N(y.key, { kind: `effective`, preview: y.preview }), b(null));
              },
            })),
      (t[85] = j),
      (t[86] = y),
      (t[87] = N),
      (t[88] = H))
    : (H = t[88]);
  let ue;
  return (
    t[89] !== V || t[90] !== H
      ? ((ue = (0, X.jsxs)(X.Fragment, { children: [V, H] })),
        (t[89] = V),
        (t[90] = H),
        (t[91] = ue))
      : (ue = t[91]),
    ue
  );
}
function Lt(e) {
  return (0, X.jsx)(Ge, { permission: e === `unknown` ? void 0 : e });
}
function Rt(e) {
  return e === `viewer` || e === `editor`;
}
function zt() {
  return !1;
}
function Bt(e) {
  return e.kind !== `effective` || e.result.partial_failure !== !0;
}
function Vt(e) {
  return e.resource.resource_type === `library_folder`;
}
function Ht(e) {
  return e.resource.resource_type === `library_folder`;
}
function Ut(e) {
  let t = (0, Yt.c)(40),
    { isPending: n, personName: r, preview: i, onCancel: a, onConfirm: o } = e,
    s;
  t[0] !== i.affects_other_descendants || t[1] !== i.mutations
    ? ((s = i.affects_other_descendants || i.mutations.some(Kt)),
      (t[0] = i.affects_other_descendants),
      (t[1] = i.mutations),
      (t[2] = s))
    : (s = t[2]);
  let u = s,
    d;
  t[3] !== i.affects_other_group_members || t[4] !== i.mutations
    ? ((d = i.affects_other_group_members || i.mutations.some(Gt)),
      (t[3] = i.affects_other_group_members),
      (t[4] = i.mutations),
      (t[5] = d))
    : (d = t[5]);
  let f = d,
    p;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, X.jsx)(l, {
        id: `librarySharing.collaborators.confirmTitle`,
        defaultMessage: `Change shared access?`,
        description: `Title of the confirmation dialog shown before a Library permission change affects parent folders or other members of a group`,
      })),
      (t[6] = p))
    : (p = t[6]);
  let m;
  t[7] === r
    ? (m = t[8])
    : ((m =
        r == null
          ? (0, X.jsx)(l, {
              id: `librarySharing.collaborators.confirmDescriptionUnknown`,
              defaultMessage: `Review all access changes before continuing`,
              description: `Body of the inherited Library access confirmation when the collaborator's name and email are unavailable; affected resources are listed below`,
            })
          : (0, X.jsx)(l, {
              id: `librarySharing.collaborators.confirmDescription`,
              defaultMessage: `Review all access changes for {personName} before continuing`,
              description: `Body of the inherited Library access confirmation; personName is the collaborator whose effective access is being changed, and the affected resources are listed below`,
              values: { personName: r },
            })),
      (t[7] = r),
      (t[8] = m));
  let h;
  t[9] !== n || t[10] !== o
    ? ((h = () => {
        n || o();
      }),
      (t[9] = n),
      (t[10] = o),
      (t[11] = h))
    : (h = t[11]);
  let ee;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = (0, X.jsx)(l, {
        id: `librarySharing.collaborators.cancelChange`,
        defaultMessage: `Cancel`,
        description: `Button for dismissing an inherited Library access confirmation without applying changes`,
      })),
      (t[12] = ee))
    : (ee = t[12]);
  let g;
  t[13] === n
    ? (g = t[14])
    : ((g = (0, X.jsx)(be.Close, {
        children: (0, X.jsx)(ne, {
          size: `xl`,
          color: `secondary`,
          disabled: n,
          type: `button`,
          children: ee,
        }),
      })),
      (t[13] = n),
      (t[14] = g));
  let _;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, X.jsx)(l, {
        id: `librarySharing.collaborators.stageChange`,
        defaultMessage: `Continue`,
        description: `Confirmation button staging the listed Library permission changes, including parent-folder or group effects; the user must still save the sharing dialog to apply them`,
      })),
      (t[15] = _))
    : (_ = t[15]);
  let v;
  t[16] === n
    ? (v = t[17])
    : ((v = (0, X.jsx)(ne, {
        size: `xl`,
        color: `primary`,
        disabled: n,
        loading: n,
        type: `submit`,
        children: _,
      })),
      (t[16] = n),
      (t[17] = v));
  let y;
  t[18] !== g || t[19] !== v
    ? ((y = (0, X.jsxs)(X.Fragment, { children: [g, v] })),
      (t[18] = g),
      (t[19] = v),
      (t[20] = y))
    : (y = t[20]);
  let te;
  t[21] === i.mutations
    ? (te = t[22])
    : ((te = i.mutations.map(Wt)), (t[21] = i.mutations), (t[22] = te));
  let b;
  t[23] === te
    ? (b = t[24])
    : ((b = (0, X.jsx)(`ul`, {
        className: `flex flex-col gap-2`,
        children: te,
      })),
      (t[23] = te),
      (t[24] = b));
  let x;
  t[25] === u
    ? (x = t[26])
    : ((x = u
        ? (0, X.jsx)(`p`, {
            className: `text-sm text-codex-description`,
            children: (0, X.jsx)(l, {
              id: `librarySharing.collaborators.descendantImpact`,
              defaultMessage: `This also changes access to other files and folders inside the affected folders`,
              description: `Warning in the Library inherited access confirmation that changing a parent folder's permissions also changes access to its descendants`,
            }),
          })
        : null),
      (t[25] = u),
      (t[26] = x));
  let S;
  t[27] === f
    ? (S = t[28])
    : ((S = f
        ? (0, X.jsx)(`p`, {
            className: `text-sm text-codex-description`,
            children: (0, X.jsx)(l, {
              id: `librarySharing.collaborators.groupImpact`,
              defaultMessage: `This also changes access for other people in the affected groups`,
              description: `Warning in the Library permission confirmation that changing a group grant affects other members of that group`,
            }),
          })
        : null),
      (t[27] = f),
      (t[28] = S));
  let C;
  t[29] !== b || t[30] !== x || t[31] !== S
    ? ((C = (0, X.jsx)(c, {
        children: (0, X.jsxs)(`div`, {
          className: `flex flex-col gap-3`,
          children: [b, x, S],
        }),
      })),
      (t[29] = b),
      (t[30] = x),
      (t[31] = S),
      (t[32] = C))
    : (C = t[32]);
  let w;
  return (
    t[33] !== n ||
    t[34] !== a ||
    t[35] !== y ||
    t[36] !== C ||
    t[37] !== m ||
    t[38] !== h
      ? ((w = (0, X.jsx)(H, {
          title: p,
          subtitle: m,
          isDismissalDisabled: n,
          onClose: a,
          onSubmit: h,
          footer: y,
          children: C,
        })),
        (t[33] = n),
        (t[34] = a),
        (t[35] = y),
        (t[36] = C),
        (t[37] = m),
        (t[38] = h),
        (t[39] = w))
      : (w = t[39]),
    w
  );
}
function Wt(e) {
  let t = e.resource.resource_type === `library_folder` ? `folder` : `file`;
  return (0, X.jsxs)(
    `li`,
    {
      className: `flex justify-between gap-3`,
      children: [
        (0, X.jsx)(`span`, {
          className: `min-w-0 truncate`,
          children:
            e.resource_display_name ??
            (0, X.jsx)(l, {
              id: `librarySharing.collaborators.unnamedResource`,
              defaultMessage: `Shared item`,
              description: `Fallback resource label in the Library inherited access confirmation when the server does not provide the file or folder name`,
            }),
        }),
        (0, X.jsxs)(`span`, {
          className: `shrink-0 text-codex-description`,
          children: [
            (0, X.jsx)(qt, { roleId: e.old_role_id, resourceKind: t }),
            (0, X.jsx)(`span`, {
              className: `mx-1`,
              children: (0, X.jsx)(l, {
                id: `librarySharing.collaborators.roleChangeSeparator`,
                defaultMessage: `→`,
                description: `Arrow between the separate previous and new permission labels in the Library access-change confirmation. Point from the old permission to the new one in your language's reading direction; the interface adds spacing.`,
              }),
            }),
            (0, X.jsx)(qt, { roleId: e.new_role_id, resourceKind: t }),
          ],
        }),
      ],
    },
    `${e.resource.resource_type}:${e.resource.resource_id}:${K(e.principal)}`,
  );
}
function Gt(e) {
  return e.affects_other_group_members;
}
function Kt(e) {
  return e.affects_other_descendants;
}
function qt(e) {
  let t = (0, Yt.c)(3),
    { resourceKind: n, roleId: r } = e,
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i =
          r == null
            ? (0, X.jsx)(l, {
                id: `librarySharing.collaborators.noAccess`,
                defaultMessage: `No access`,
                description: `Permission value in the Library access-change confirmation when no role existed before the change or access will be removed`,
              })
            : (0, X.jsx)(Ge, { permission: et(r, n) })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function Jt(e, t) {
  let n = e.kind === `direct` ? e.share.recipient : e.preview.recipient,
    r = e.kind === `direct` ? e.desiredRole : e.preview.desired_role,
    i =
      e.kind === `direct`
        ? et(e.share.role_id, t.resourceKind)
        : (e.preview.current_role ?? void 0),
    a = fe.CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_USER;
  return (
    `recipient_type` in n && n.recipient_type === `email`
      ? (a = fe.CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_EMAIL)
      : `principal_type` in n &&
        n.principal_type === `group` &&
        (a = fe.CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_GROUP),
    {
      action:
        r == null
          ? xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_REMOVE_COLLABORATOR
          : xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_CHANGE_ROLE,
      recipientKind: a,
      recipientCount: 1,
      role: Ze(r ?? i),
      previousRole: Ze(e.kind === `direct` && r == null ? void 0 : i),
    }
  );
}
var Yt, Xt, X;
function Zt() {
  return (Zt = e(() => {
    ((Yt = P()),
      W(),
      M(),
      he(),
      _(),
      D(),
      E(),
      (Xt = b()),
      u(),
      g(),
      h(),
      s(),
      V(),
      qe(),
      Ke(),
      Ye(),
      xt(),
      Ft(),
      nt(),
      (X = T()));
  }))();
}
async function Qt(e, t, n) {
  let r = [...e].sort(
    ([, e], [, t]) => Number(e.kind === `link`) - Number(t.kind === `link`),
  );
  for (let [e, i] of r) {
    if (!t() || !(await i.save())) return !1;
    n(e, i);
  }
  return t();
}
function $t(e) {
  let t = (0, cn.c)(58),
    {
      account: n,
      api: r,
      sharingScope: i,
      sharingState: o,
      shares: s,
      effectiveAccess: u,
      analytics: d,
      canInvite: p,
      disabled: m,
      isCurrentSession: h,
      onStageChange: g,
    } = e,
    _ = ae(a),
    v = te(),
    b = n.structure === `workspace`,
    x;
  t[0] === b ? (x = t[1]) : ((x = { enabled: b }), (t[0] = b), (t[1] = x));
  let { data: S, isError: C } = y(re, i.accountId, x),
    w;
  t[2] !== n || t[3] !== S || t[4] !== C
    ? ((w = Pe(n, S, C)), (t[2] = n), (t[3] = S), (t[4] = C), (t[5] = w))
    : (w = t[5]);
  let T = w,
    { canSearchMembers: E } = T,
    D = s == null ? void 0 : at(s.allowed_roles, i.resourceKind),
    [ne, O] = (0, ln.useState)(),
    k;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = []), (t[6] = k))
    : (k = t[6]);
  let [A, ie] = (0, ln.useState)(k),
    oe = Be(A.some(sn), ne),
    j = D?.includes(oe) ? oe : D?.[0],
    M = (0, ln.useRef)(A),
    [N, P] = (0, ln.useState)(``),
    F,
    I,
    L;
  t[7] !== u || t[8] !== A || t[9] !== s || t[10] !== o
    ? (({ existingPrincipalKeys: I, existingEmails: F } = Ne(o, s, u)),
      (L = Ae(A, F, I)),
      (t[7] = u),
      (t[8] = A),
      (t[9] = s),
      (t[10] = o),
      (t[11] = F),
      (t[12] = I),
      (t[13] = L))
    : ((F = t[11]), (I = t[12]), (L = t[13]));
  let se = L,
    R;
  t[14] === D
    ? (R = t[15])
    : ((R = function (e, t) {
        let { recipient: n } = e,
          r = Be(
            n.recipient_type === `principal` && n.principal_type === `group`,
            t,
          );
        return D?.includes(r) ? r : D?.[0];
      }),
      (t[14] = D),
      (t[15] = R));
  let ce = R,
    z;
  t[16] === i ? (z = t[17]) : ((z = q(i, `state`)), (t[16] = i), (t[17] = z));
  let B;
  t[18] !== r ||
  t[19] !== p ||
  t[20] !== E ||
  t[21] !== F ||
  t[22] !== I ||
  t[23] !== ce ||
  t[24] !== h ||
  t[25] !== b ||
  t[26] !== i.resourceKind
    ? ((B = (e) => {
        let { invitees: t, role: n, explicitRole: a } = e,
          o = h() && p && (!b || E) && t.every(on) && !Ae(t, F, I);
        return Promise.allSettled(
          t.map(async (e) => {
            let { recipient: t } = e,
              n = ce(e, a);
            if (!o || n == null)
              throw Error(`Library invitations are no longer permitted`);
            return r.createShare({
              recipient: t,
              roleId: lt[i.resourceKind][n],
            });
          }),
        ).then((e) => ({ results: e, role: n }));
      }),
      (t[18] = r),
      (t[19] = p),
      (t[20] = E),
      (t[21] = F),
      (t[22] = I),
      (t[23] = ce),
      (t[24] = h),
      (t[25] = b),
      (t[26] = i.resourceKind),
      (t[27] = B))
    : (B = t[27]);
  let V;
  t[28] !== d || t[29] !== h || t[30] !== _
    ? ((V = (e) => {
        let { invitees: t, role: n } = e,
          r = crypto.randomUUID();
        return (
          h() &&
            Je(_, d, {
              action: xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_INVITE,
              outcome: le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_STARTED,
              operationId: r,
              recipientCount: t.length,
              recipientKind: Xe(t.map(an)),
              role: Ze(n),
            }),
          r
        );
      }),
      (t[28] = d),
      (t[29] = h),
      (t[30] = _),
      (t[31] = V))
    : (V = t[31]);
  let { mutateAsync: H, isPending: ue } = f({
      mutationKey: z,
      networkMode: `always`,
      retry: !1,
      mutationFn: B,
      onMutate: V,
      onSuccess: async (e, t, n) => {
        let { results: r, role: a } = e,
          { invitees: o, explicitRole: s } = t;
        if (!h()) return;
        let c = new Set(
            r.flatMap((e, t) => (e.status === `rejected` ? [o[t].id] : [])),
          ),
          u = r.flatMap((e, t) =>
            e.status === `fulfilled`
              ? [
                  {
                    ...e.value,
                    recipient_display_name:
                      e.value.recipient_display_name ?? o[t].label,
                    recipient_email:
                      e.value.recipient_email ?? o[t].secondaryLabel,
                  },
                ]
              : [],
          ),
          f = i.resourceKind === `file` && u.length > 0;
        if (
          (f && (await bt(v, i)),
          await yt(v, i, {
            includeShares: c.size > 0,
            preserveLibraryBrowse: f,
          }),
          await v.cancelQueries({ queryKey: q(i, `shares`), exact: !0 }),
          !h())
        )
          return;
        (v.setQueryData(q(i, `shares`), (e) =>
          e == null
            ? e
            : {
                ...e,
                shares: [...new Map([...e.shares, ...u].map(rn)).values()],
              },
        ),
          O(c.size > 0 ? s : void 0),
          P(``),
          fe(
            o.filter((e) => c.has(e.id)),
            s,
            ``,
          ));
        let p = le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_SUCCEEDED;
        c.size > 0 &&
          (p =
            u.length === 0
              ? le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_FAILED
              : le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_PARTIAL);
        let m = r.find(nn);
        (Je(_, d, {
          action: xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_INVITE,
          outcome: p,
          operationId: n,
          recipientCount: o.length,
          recipientKind: Xe(o.map(tn)),
          succeededRecipientCount: u.length,
          failedRecipientCount: c.size,
          role: Ze(a),
          error: Qe(m?.reason instanceof Error ? m.reason : void 0),
        }),
          c.size === 0
            ? _.get(ee).success(
                (0, un.jsx)(l, {
                  id: `librarySharing.invite.sent`,
                  defaultMessage: `{count, plural, one {Invitation sent} other {Invitations sent}}`,
                  description: `Toast after Library sharing invitations are confirmed by the backend; count is the number of invited people or groups`,
                  values: { count: u.length },
                }),
              )
            : _.get(ee).danger(
                (0, un.jsx)(l, {
                  id: `librarySharing.invite.failed`,
                  defaultMessage: `{count, plural, one {One invitation failed} other {# invitations failed}}. Failed recipients are still selected so you can try again`,
                  description: `Toast after some or all Library invitations fail; count is only the failed invitations, which remain selected for retry`,
                  values: { count: c.size },
                }),
                { errorAnalytics: { toastId: `librarySharing.invite.failed` } },
              ));
      },
    }),
    de = m || ue;
  function fe(e, t, n) {
    let r = n === void 0 ? N : n;
    ((M.current = e), ie(e));
    let i = b
      ? e
      : Le({
          query: r,
          selected: e,
          currentEmail: o.viewer.email ?? void 0,
          existingEmails: F,
        }).selected;
    g(
      `invite`,
      i.length === 0
        ? null
        : {
            kind: `invite`,
            invitees: i,
            save: async () => {
              try {
                let e = i.map((e) => ce(e, t ?? ne)),
                  { results: n } = await H({
                    invitees: i,
                    explicitRole: t ?? ne,
                    role: e.every((t) => t === e[0]) ? e[0] : void 0,
                  });
                return n.every(en);
              } catch {
                return !1;
              }
            },
          },
    );
  }
  let pe;
  t[32] !== n.structure ||
  t[33] !== D ||
  t[34] !== E ||
  t[35] !== de ||
  t[36] !== F ||
  t[37] !== I ||
  t[38] !== se ||
  t[39] !== N ||
  t[40] !== T ||
  t[41] !== j ||
  t[42] !== A ||
  t[43] !== O ||
  t[44] !== s ||
  t[45] !== i.accountId ||
  t[46] !== i.accountUserId ||
  t[47] !== o ||
  t[48] !== fe
    ? ((pe =
        (n.structure === `personal` || E) && (D == null || j != null)
          ? (0, un.jsxs)(c, {
              children: [
                (0, un.jsx)(Re, {
                  accountId: i.accountId,
                  currentPrincipalId: i.accountUserId,
                  currentEmail: o.viewer.email ?? void 0,
                  ...T,
                  disabled: de,
                  existingPrincipalKeys: I,
                  existingEmails: F,
                  shares: s,
                  query: N,
                  onQueryChange: (e) => {
                    (P(e), fe(M.current, void 0, e));
                  },
                  selected: A,
                  onChange: fe,
                  role: j,
                  allowedRoles: D,
                  onRoleChange: (e) => {
                    (O(e), fe(A, e));
                  },
                }),
                se
                  ? (0, un.jsx)(`p`, {
                      className: `text-sm text-danger`,
                      role: `alert`,
                      children: (0, un.jsx)(l, {
                        id: `librarySharing.invite.alreadyAdded`,
                        defaultMessage: `This person already has access or is selected`,
                        description: `Validation error when a Library invite includes an existing collaborator or duplicate recipient`,
                      }),
                    })
                  : null,
              ],
            })
          : null),
      (t[32] = n.structure),
      (t[33] = D),
      (t[34] = E),
      (t[35] = de),
      (t[36] = F),
      (t[37] = I),
      (t[38] = se),
      (t[39] = N),
      (t[40] = T),
      (t[41] = j),
      (t[42] = A),
      (t[43] = O),
      (t[44] = s),
      (t[45] = i.accountId),
      (t[46] = i.accountUserId),
      (t[47] = o),
      (t[48] = fe),
      (t[49] = pe))
    : (pe = t[49]);
  let U;
  t[50] !== b || t[51] !== v || t[52] !== C || t[53] !== i.accountId
    ? ((U =
        b && C
          ? (0, un.jsx)(c, {
              children: (0, un.jsx)(Ce, {
                type: `error`,
                role: `alert`,
                content: (0, un.jsx)(l, {
                  id: `librarySharing.access.incomplete`,
                  defaultMessage: `Couldn't load all access details. Some sharing actions are unavailable`,
                  description: `Error when collaborators, inherited permissions, or workspace policy cannot be fully loaded; unsafe permission actions remain disabled`,
                }),
                primaryCtaText: (0, un.jsx)(l, {
                  id: `librarySharing.retry`,
                  defaultMessage: `Retry`,
                  description: `Button retrying a failed Library sharing data request`,
                }),
                onPrimaryCtaClick: () => {
                  v.invalidateQueries({
                    queryKey: [`accounts`, `settings`, i.accountId],
                  });
                },
              }),
            })
          : null),
      (t[50] = b),
      (t[51] = v),
      (t[52] = C),
      (t[53] = i.accountId),
      (t[54] = U))
    : (U = t[54]);
  let me;
  return (
    t[55] !== pe || t[56] !== U
      ? ((me = (0, un.jsxs)(un.Fragment, { children: [pe, U] })),
        (t[55] = pe),
        (t[56] = U),
        (t[57] = me))
      : (me = t[57]),
    me
  );
}
function en(e) {
  return e.status === `fulfilled`;
}
function tn(e) {
  let { recipient: t } = e;
  return t;
}
function nn(e) {
  return e.status === `rejected`;
}
function rn(e) {
  return [e.share_id, e];
}
function an(e) {
  let { recipient: t } = e;
  return t;
}
function on(e) {
  return e.isValid;
}
function sn(e) {
  let { recipient: t } = e;
  return t.recipient_type === `principal` && t.principal_type === `group`;
}
var cn, ln, un;
function dn() {
  return (dn = e(() => {
    ((cn = P()),
      W(),
      _(),
      D(),
      E(),
      (ln = b()),
      u(),
      r(),
      G(),
      g(),
      h(),
      s(),
      ze(),
      Ye(),
      xt(),
      nt(),
      Fe(),
      Ie(),
      (un = T()));
  }))();
}
function fn(e) {
  let t = (0, _n.c)(79),
    {
      allowedRoles: n,
      analytics: r,
      api: i,
      canInitiateSharing: o,
      canManage: s,
      disabled: c,
      permissionsPending: u,
      hasIndependentEditorAccess: p,
      isCurrentSession: m,
      isWorkspace: h,
      sharingScope: g,
      sharingState: _,
      workspaceName: v,
      onStageChange: y,
    } = e,
    b = u !== void 0 && u,
    x = ae(a),
    S = te(),
    C;
  t[0] !== g || t[1] !== _
    ? ((C = ct({ sharingState: _, scope: g })),
      (t[0] = g),
      (t[1] = _),
      (t[2] = C))
    : (C = t[2]);
  let w = C,
    [T, E] = (0, vn.useState)(null),
    D = T ?? w,
    ne;
  t[3] !== p || t[4] !== g.accountUserId || t[5] !== g.resourceKind
    ? ((ne = (e) =>
        e.owner.principal.principal_id !== g.accountUserId &&
        e.link_access === `workspace` &&
        e.role_id === lt[g.resourceKind].editor &&
        !p),
      (t[3] = p),
      (t[4] = g.accountUserId),
      (t[5] = g.resourceKind),
      (t[6] = ne))
    : (ne = t[6]);
  let O = ne,
    A;
  t[7] !== n ||
  t[8] !== o ||
  t[9] !== s ||
  t[10] !== h ||
  t[11] !== O ||
  t[12] !== w ||
  t[13] !== _
    ? ((A =
        s &&
        h &&
        w != null &&
        n?.includes(`viewer`) === !0 &&
        !O(_) &&
        (o || w.mode === `workspace`)),
      (t[7] = n),
      (t[8] = o),
      (t[9] = s),
      (t[10] = h),
      (t[11] = O),
      (t[12] = w),
      (t[13] = _),
      (t[14] = A))
    : (A = t[14]);
  let re = A,
    oe = D?.mode === `workspace`,
    j = n?.filter(gn),
    M;
  t[15] === g ? (M = t[16]) : ((M = q(g, `state`)), (t[15] = g), (t[16] = M));
  let N;
  t[17] !== n ||
  t[18] !== i ||
  t[19] !== re ||
  t[20] !== o ||
  t[21] !== m ||
  t[22] !== S ||
  t[23] !== O ||
  t[24] !== g ||
  t[25] !== _
    ? ((N = (e) => {
        let { next: t, observedState: r } = e;
        if (
          !m() ||
          !re ||
          (t.mode === `workspace` && (!o || !n?.includes(t.role)))
        )
          throw Error(`Library link access management is not permitted`);
        let a = S.getQueryData(q(g, `state`)) ?? _;
        if (O(a)) throw Error(`Library workspace access requires the owner`);
        return i.updateLinkAccess({
          expectedOwner: r.owner.principal,
          linkAccess: t,
          expectedInvitationId:
            r.link_access === `workspace`
              ? (r.workspace_invitation_id ?? void 0)
              : void 0,
          expectedRoleId:
            t.mode === `collaborators_only` && r.link_access === `workspace`
              ? (r.role_id ?? void 0)
              : void 0,
        });
      }),
      (t[17] = n),
      (t[18] = i),
      (t[19] = re),
      (t[20] = o),
      (t[21] = m),
      (t[22] = S),
      (t[23] = O),
      (t[24] = g),
      (t[25] = _),
      (t[26] = N))
    : (N = t[26]);
  let P, F;
  t[27] !== r || t[28] !== m || t[29] !== S || t[30] !== x || t[31] !== g
    ? ((P = async (e) => {
        let { next: t, observedState: n } = e;
        await S.cancelQueries({ queryKey: q(g, `state`) });
        let i = {
          action: xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_CHANGE_LINK_ACCESS,
          operationId: crypto.randomUUID(),
          linkAccess:
            t.mode === `workspace`
              ? ue.CHATGPT_FILE_LIBRARY_SHARING_LINK_ACCESS_WORKSPACE
              : ue.CHATGPT_FILE_LIBRARY_SHARING_LINK_ACCESS_COLLABORATORS_ONLY,
          recipientKind:
            t.mode === `workspace`
              ? fe.CHATGPT_FILE_LIBRARY_SHARING_RECIPIENT_KIND_WORKSPACE
              : void 0,
          role: Ze(t.mode === `workspace` ? t.role : void 0),
          previousRole: Ze(
            n.link_access === `workspace`
              ? et(n.role_id ?? ``, g.resourceKind)
              : void 0,
          ),
        };
        return (
          m() &&
            Je(x, r, {
              ...i,
              outcome: le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_STARTED,
            }),
          i
        );
      }),
      (F = async (e, t, n) => {
        m() &&
          (S.setQueryData(q(g, `state`), e),
          Je(x, r, {
            ...n,
            outcome: le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_SUCCEEDED,
          }),
          x.get(ee).success(
            (0, Z.jsx)(l, {
              id: `librarySharing.link.saved`,
              defaultMessage: `Link access updated`,
              description: `Success toast after the Library backend confirms a change to a file or folder's workspace link access`,
            }),
          ),
          await yt(S, g, { preserveState: !0 }));
      }),
      (t[27] = r),
      (t[28] = m),
      (t[29] = S),
      (t[30] = x),
      (t[31] = g),
      (t[32] = P),
      (t[33] = F))
    : ((P = t[32]), (F = t[33]));
  let I;
  t[34] !== r ||
  t[35] !== m ||
  t[36] !== y ||
  t[37] !== S ||
  t[38] !== x ||
  t[39] !== g
    ? ((I = async (e, t, n) => {
        let { observedState: i } = t;
        if (!m() || (await yt(S, g), !m())) return;
        let a = S.getQueryData(q(g, `state`)),
          o =
            (e instanceof ie && e.responseStatus === 409) ||
            (a != null &&
              (a.owner.principal.principal_id !==
                i.owner.principal.principal_id ||
                a.link_access !== i.link_access ||
                a.workspace_invitation_id !== i.workspace_invitation_id ||
                a.role_id !== i.role_id));
        (o && (E(null), y(`link`, null)),
          Je(x, r, {
            ...n,
            action: xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_CHANGE_LINK_ACCESS,
            outcome: le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_FAILED,
            error: Qe(e),
          }),
          o
            ? x.get(ee).danger(
                (0, Z.jsx)(l, {
                  id: `librarySharing.link.conflict`,
                  defaultMessage: `Link access changed. Choose your setting again before saving`,
                  description: `Error toast after another sharing change invalidates a staged Library link-access choice; the user must choose again against refreshed permissions`,
                }),
                { errorAnalytics: { toastId: `linkAccess.conflict` } },
              )
            : x.get(ee).danger(
                e instanceof ie &&
                  e.errorCode === `library_manage_access_would_lose_permission`
                  ? (0, Z.jsx)(l, {
                      id: `librarySharing.link.wouldLoseAccess`,
                      defaultMessage: `You can’t make a change that reduces your own access. Ask the owner to make it.`,
                      description: `Error toast when a Library workspace link change would reduce the current editor's own access; the owner must make this change`,
                    })
                  : (0, Z.jsx)(l, {
                      id: `librarySharing.link.failed`,
                      defaultMessage: `Couldn't update link access. Try again`,
                      description: `Error toast when saving workspace link access for a Library file or folder fails; the prior access policy remains in place`,
                    }),
                { errorAnalytics: { toastId: `linkAccess.onError` } },
              ));
      }),
      (t[34] = r),
      (t[35] = m),
      (t[36] = y),
      (t[37] = S),
      (t[38] = x),
      (t[39] = g),
      (t[40] = I))
    : (I = t[40]);
  let L;
  t[41] !== M || t[42] !== N || t[43] !== P || t[44] !== F || t[45] !== I
    ? ((L = {
        mutationKey: M,
        networkMode: `always`,
        retry: !1,
        mutationFn: N,
        onMutate: P,
        onSuccess: F,
        onError: I,
      }),
      (t[41] = M),
      (t[42] = N),
      (t[43] = P),
      (t[44] = F),
      (t[45] = I),
      (t[46] = L))
    : (L = t[46]);
  let { mutateAsync: se, isPending: R } = f(L),
    ce;
  t[47] !== re ||
  t[48] !== c ||
  t[49] !== m ||
  t[50] !== se ||
  t[51] !== y ||
  t[52] !== w ||
  t[53] !== _
    ? ((ce = function (e) {
        if (!m() || c || !re) return;
        let t =
          e.mode === w?.mode &&
          (e.mode !== `workspace` ||
            (w?.mode === `workspace` && e.role === w.role));
        (E(t ? null : e),
          y(
            `link`,
            t
              ? null
              : {
                  kind: `link`,
                  save: () =>
                    se({ next: e, observedState: _ }).then(
                      () => (E(null), !0),
                      hn,
                    ),
                },
          ));
      }),
      (t[47] = re),
      (t[48] = c),
      (t[49] = m),
      (t[50] = se),
      (t[51] = y),
      (t[52] = w),
      (t[53] = _),
      (t[54] = ce))
    : (ce = t[54]);
  let z = ce,
    B = ve,
    V;
  t[55] !== re ||
  t[56] !== o ||
  t[57] !== c ||
  t[58] !== R ||
  t[59] !== oe ||
  t[60] !== D ||
  t[61] !== b ||
  t[62] !== w ||
  t[63] !== g.accountId ||
  t[64] !== z ||
  t[65] !== v
    ? ((V =
        D != null && (re || b)
          ? (0, Z.jsx)(We, {
              disabled: !re || c || b || R,
              options: [
                {
                  value: `collaborators_only`,
                  mode: `restricted`,
                  icon: (0, Z.jsx)(k, {}),
                },
                {
                  value: `workspace`,
                  mode: `workspace`,
                  icon: (0, Z.jsx)(d, {}),
                  hidden: !o,
                },
              ],
              workspaceName: v,
              value: D.mode,
              onChange: (e) => {
                c ||
                  R ||
                  e === D.mode ||
                  (e === `collaborators_only`
                    ? z({ mode: e })
                    : o &&
                      z({
                        mode: e,
                        role: w?.mode === `workspace` ? w.role : `viewer`,
                        workspaceId: g.accountId,
                      }));
              },
            })
          : (0, Z.jsxs)(`div`, {
              className: `flex min-w-0 items-center gap-3`,
              children: [
                oe ? (0, Z.jsx)(d, {}) : (0, Z.jsx)(k, {}),
                (0, Z.jsx)(`span`, {
                  className: `truncate`,
                  children:
                    D == null
                      ? (0, Z.jsx)(l, {
                          id: `librarySharing.link.unavailable`,
                          defaultMessage: `Link access unavailable`,
                          description: `Shown when the backend's Library link-access policy cannot safely be interpreted; this does not claim the file is private`,
                        })
                      : (0, Z.jsx)(Ve, {
                          mode:
                            D.mode === `workspace` ? `workspace` : `restricted`,
                          workspaceName: v,
                        }),
                }),
              ],
            })),
      (t[55] = re),
      (t[56] = o),
      (t[57] = c),
      (t[58] = R),
      (t[59] = oe),
      (t[60] = D),
      (t[61] = b),
      (t[62] = w),
      (t[63] = g.accountId),
      (t[64] = z),
      (t[65] = v),
      (t[66] = V))
    : (V = t[66]);
  let H =
      D?.mode === `workspace` && re && o && j != null && j.length > 1
        ? (0, Z.jsx)(ke, {
            indicatorVariant: `checkmark`,
            disabled: c || R,
            options: j.map(mn),
            renderLabel: pn,
            value: D.role,
            variant: `inline`,
            onChange: (e) => {
              !c &&
                !R &&
                o &&
                (e === `viewer` || e === `editor`) &&
                e !== D.role &&
                z({ ...D, role: e });
            },
          })
        : null,
    de;
  t[67] !== re || t[68] !== o || t[69] !== D || t[70] !== j
    ? ((de =
        D?.mode === `workspace` && (!re || !o || j == null || j.length < 2)
          ? (0, Z.jsx)(`span`, {
              className: `text-codex-description`,
              children: (0, Z.jsx)(Ge, { permission: D.role }),
            })
          : null),
      (t[67] = re),
      (t[68] = o),
      (t[69] = D),
      (t[70] = j),
      (t[71] = de))
    : (de = t[71]);
  let pe;
  t[72] !== V || t[73] !== H || t[74] !== de
    ? ((pe = (0, Z.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3`,
        children: [V, H, de],
      })),
      (t[72] = V),
      (t[73] = H),
      (t[74] = de),
      (t[75] = pe))
    : (pe = t[75]);
  let U;
  return (
    t[76] !== B || t[77] !== pe
      ? ((U = (0, Z.jsx)(B, { kind: `link`, children: pe })),
        (t[76] = B),
        (t[77] = pe),
        (t[78] = U))
      : (U = t[78]),
    U
  );
}
function pn(e) {
  return (0, Z.jsx)(Ge, { permission: e });
}
function mn(e) {
  return { value: e };
}
function hn() {
  return !1;
}
function gn(e) {
  return e === `viewer` || e === `editor`;
}
var _n, vn, Z;
function yn() {
  return (yn = e(() => {
    ((_n = P()),
      W(),
      _(),
      D(),
      E(),
      (vn = b()),
      u(),
      L(),
      h(),
      s(),
      Ue(),
      pe(),
      qe(),
      Ke(),
      A(),
      Ye(),
      xt(),
      nt(),
      (Z = T()));
  }))();
}
function bn(e) {
  let t = (0, In.c)(34),
    {
      account: n,
      analytics: r,
      api: i,
      canRequest: s,
      children: u,
      disabled: d,
      isCurrentSession: p,
      roster: m,
      sharingScope: h,
      sharingState: g,
    } = e,
    _ = ae(a),
    v = te(),
    b = n.structure === `workspace`,
    x = b && s,
    C;
  t[0] === x ? (C = t[1]) : ((C = { enabled: x }), (t[0] = x), (t[1] = C));
  let { data: w, isError: T } = y(re, h.accountId, C),
    E = Pe(n, w, T),
    { canSearchMembers: D } = E,
    O = s && (!b || D),
    k;
  t[2] === i
    ? (k = t[3])
    : ((k = (e) => {
        let { pageParam: t, signal: n } = e;
        return i.getRequesterAccessRequests({ cursor: t, signal: n });
      }),
      (t[2] = i),
      (t[3] = k));
  let {
      data: A,
      isError: ie,
      isFetching: oe,
      isFetchedAfterMount: j,
      hasNextPage: M,
      fetchNextPage: N,
      refetch: P,
    } = o({
      enabled: O,
      queryKey: [...q(h, `requester-access-requests`), r.shareSessionId],
      queryFn: k,
      initialPageParam: null,
      getNextPageParam: Fn,
      staleTime: 0,
      refetchOnMount: `always`,
      retry: !1,
    }),
    F =
      O &&
      j &&
      !ie &&
      A?.pages.every((e) =>
        e.requests.every((e) => K(e.resource_owner) === K(g.owner.principal)),
      )
        ? A
        : void 0,
    I = F?.pages.flatMap(Pn),
    L;
  t[4] === F
    ? (L = t[5])
    : ((L = F != null && F.pages.at(-1)?.next_cursor == null),
      (t[4] = F),
      (t[5] = L));
  let se = L,
    R = new Map(F?.pages.flatMap(Mn)),
    ce = m?.owner.principal_id === g.owner.principal.principal_id,
    z =
      ce && m?.collaborators.some(jn)
        ? ot(
            I?.flatMap((e) =>
              e.recipients.some(
                (t) =>
                  t.principal_type === `user` &&
                  $e(e, t) === `satisfied` &&
                  !m.collaborators.some((e) => {
                    let { principal: n } = e;
                    return K(n) === K(t);
                  }),
              )
                ? [e.request_id]
                : [],
            ) ?? [],
          )
        : [],
    {
      data: B,
      isError: V,
      isFetching: H,
      isFetchedAfterMount: ue,
    } = S({
      enabled: O && z.length > 0,
      queryKey: q(h, `collaborators`, z),
      queryFn: (e) => {
        let { signal: t } = e;
        return i.getCollaborators({ signal: t, accessRequestIds: z });
      },
      staleTime: 0,
      refetchOnMount: `always`,
      retry: !1,
    }),
    de = ce ? m : void 0;
  z.length > 0 &&
    (de =
      ue && !V && B?.owner.principal_id === g.owner.principal.principal_id
        ? B
        : void 0);
  let [fe, pe] = (0, Ln.useState)(`viewer`),
    U;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = []), (t[6] = U))
    : (U = t[6]);
  let [me, W] = (0, Ln.useState)(U),
    [he, ge] = (0, Ln.useState)(``),
    [_e, G] = (0, Ln.useState)(!1),
    be;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = []), (t[7] = be))
    : (be = t[7]);
  let [Se, we] = (0, Ln.useState)(be),
    [Ee, De] = (0, Ln.useState)(An),
    Oe = [...(I ?? []), ...Se],
    ke = Oe.flatMap((e) =>
      e.requested_role_id === lt[h.resourceKind][fe] ? e.recipients : [],
    ),
    je = new Set([
      K(g.owner.principal),
      K(g.viewer.principal),
      ...(de?.collaborators.map(kn) ?? []),
      ...ke.map(K),
    ]),
    Me = new Set(
      [
        g.owner.email,
        g.viewer.email,
        ...(de?.collaborators.map(On) ?? []),
        ...ke.map((e) => R.get(K(e))?.email),
        ...Ee[fe],
      ].flatMap(Dn),
    ),
    Ne = b
      ? { selected: me, rejectedExisting: !1 }
      : Le({
          query: he,
          selected: me,
          currentEmail: g.viewer.email ?? void 0,
          existingEmails: Me,
        }),
    Fe = Ae(Ne.selected, Me, je),
    Ie;
  t[8] === h ? (Ie = t[9]) : ((Ie = q(h, `state`)), (t[8] = h), (t[9] = Ie));
  let ze;
  t[10] !== r || t[11] !== p || t[12] !== _
    ? ((ze = (e) => {
        let { invitees: t, role: n } = e,
          i = crypto.randomUUID();
        return (
          p() &&
            Je(_, r, {
              action: xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_REQUEST_ACCESS,
              outcome: le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_STARTED,
              operationId: i,
              recipientCount: t.length,
              recipientKind: Xe(t.map(Tn)),
              role: Ze(n),
            }),
          i
        );
      }),
      (t[10] = r),
      (t[11] = p),
      (t[12] = _),
      (t[13] = ze))
    : (ze = t[13]);
  let Be;
  t[14] !== r || t[15] !== p || t[16] !== v || t[17] !== _ || t[18] !== h
    ? ((Be = async (e, t, n) => {
        let { invitees: i, role: a } = t;
        p() &&
          (we((t) => [
            ...t.filter(
              (t) =>
                t.request_id !== e.request_id || t.created_at !== e.created_at,
            ),
            e,
          ]),
          De((e) => ({ ...e, [a]: new Set([...e[a], ...i.flatMap(wn)]) })),
          W((e) => e.filter((e) => !i.some((t) => t.id === e.id))),
          Je(_, r, {
            action: xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_REQUEST_ACCESS,
            outcome: le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_SUCCEEDED,
            operationId: n,
            recipientCount: i.length,
            recipientKind: Xe(i.map(Cn)),
            succeededRecipientCount: i.length,
            role: Ze(a),
          }),
          _.get(ee).success(
            (0, Q.jsx)(l, {
              id: `librarySharing.request.sent`,
              defaultMessage: `Request sent to the owner`,
              description: `Success toast after a Library reader asks the owner to grant other people access`,
            }),
          ),
          await yt(v, h));
      }),
      (t[14] = r),
      (t[15] = p),
      (t[16] = v),
      (t[17] = _),
      (t[18] = h),
      (t[19] = Be))
    : (Be = t[19]);
  let Ve;
  t[20] !== r || t[21] !== p || t[22] !== _
    ? ((Ve = (e, t, n) => {
        let { invitees: i, role: a } = t;
        p() &&
          (Je(_, r, {
            action: xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_REQUEST_ACCESS,
            outcome: le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_FAILED,
            operationId: n,
            recipientCount: i.length,
            recipientKind: Xe(i.map(Sn)),
            failedRecipientCount: i.length,
            role: Ze(a),
            error: Qe(e),
          }),
          _.get(ee).danger(
            (0, Q.jsx)(l, {
              id: `librarySharing.request.failed`,
              defaultMessage: `Couldn't send the access request. Try again`,
              description: `Error toast after submitting a Library access request fails; selected recipients remain available to retry`,
            }),
            { errorAnalytics: { toastId: `librarySharing.request.failed` } },
          ));
      }),
      (t[20] = r),
      (t[21] = p),
      (t[22] = _),
      (t[23] = Ve))
    : (Ve = t[23]);
  let { mutate: He, isPending: Ue } = f({
      mutationKey: Ie,
      networkMode: `always`,
      retry: !1,
      mutationFn: (e) => {
        let { invitees: t, role: n } = e;
        if (!p() || !O)
          throw Error(`Library access requests are not permitted`);
        return i.createAccessRequest({ recipients: t.map(En), role: n });
      },
      onMutate: ze,
      onSuccess: Be,
      onError: Ve,
    }),
    We = d || Ue || oe || H || !O || !se || de?.complete !== !0,
    Ke =
      !We &&
      Ne.selected.length > 0 &&
      Ne.selected.every(xn) &&
      !Ne.rejectedExisting &&
      !Fe,
    qe = new Map();
  for (let e of Oe)
    for (let t of e.recipients) {
      let n = it({ request: e, recipient: t }),
        r = qe.get(n);
      (r == null || $e(r.request, t) === `pending`) &&
        qe.set(n, { request: e, recipient: t });
    }
  let Ye = [...qe].filter((e) => {
      let [, t] = e,
        { recipient: n } = t;
      return !de?.collaborators.some((e) => {
        let { principal: t } = e;
        return K(t) === K(n);
      });
    }),
    tt = de?.collaborators.filter((e) => {
      let { principal: t } = e;
      return (
        K(t) !== K(g.owner.principal) &&
        K(t) !== K(g.viewer.principal) &&
        !m?.collaborators.some((e) => K(e.principal) === K(t))
      );
    }),
    nt;
  t[24] !== d ||
  t[25] !== N ||
  t[26] !== F ||
  t[27] !== M ||
  t[28] !== se ||
  t[29] !== oe ||
  t[30] !== p ||
  t[31] !== P
    ? ((nt =
        F != null && !se
          ? (0, Q.jsxs)(c, {
              children: [
                (0, Q.jsx)(`p`, {
                  className: `text-sm text-codex-description`,
                  children: (0, Q.jsx)(l, {
                    id: `librarySharing.request.historyIncomplete`,
                    defaultMessage: `Load the remaining request history before sending another request`,
                    description: `Explanation when additional Library access-request history must load to avoid requesting the same access twice`,
                  }),
                }),
                (0, Q.jsx)(ne, {
                  size: `xl`,
                  type: `button`,
                  color: `secondary`,
                  disabled: d || oe,
                  loading: oe,
                  onClick: () => {
                    p() && (M ? N() : P());
                  },
                  children: (0, Q.jsx)(l, {
                    id: `librarySharing.request.loadMoreHistory`,
                    defaultMessage: `Load request history`,
                    description: `Button loading the next page of the viewer's access-request history in a Library sharing dialog`,
                  }),
                }),
              ],
            })
          : null),
      (t[24] = d),
      (t[25] = N),
      (t[26] = F),
      (t[27] = M),
      (t[28] = se),
      (t[29] = oe),
      (t[30] = p),
      (t[31] = P),
      (t[32] = nt))
    : (nt = t[32]);
  let rt;
  return (
    t[33] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((rt = (0, Q.jsx)(l, {
          id: `librarySharing.collaborators.heading`,
          defaultMessage: `Collaborators`,
          description: `Heading above people and groups who have access to the Library file or folder`,
        })),
        (t[33] = rt))
      : (rt = t[33]),
    (0, Q.jsxs)(Q.Fragment, {
      children: [
        O
          ? (0, Q.jsxs)(c, {
              className: `gap-4`,
              children: [
                (0, Q.jsx)(Ce, {
                  variant: `privacyNotice`,
                  title: (0, Q.jsx)(l, {
                    id: `librarySharing.request.approvalRequired`,
                    defaultMessage: `Owner must approve invites first`,
                    description: `Banner explaining that invitations require the Library owner's approval`,
                  }),
                  content:
                    et(g.viewer.role_id, h.resourceKind) === `viewer`
                      ? (0, Q.jsx)(l, {
                          id: `librarySharing.request.viewerRestriction`,
                          defaultMessage: `You’re a viewer and can’t manage access`,
                          description: `Explanation that a Library viewer cannot manage sharing permissions`,
                        })
                      : (0, Q.jsx)(l, {
                          id: `librarySharing.request.recipientRestriction`,
                          defaultMessage: `You don’t have permission to manage access`,
                          description: `Explanation that the current Library collaborator cannot manage sharing permissions`,
                        }),
                }),
                (0, Q.jsxs)(`form`, {
                  onSubmit: (e) => {
                    (e.preventDefault(),
                      p() &&
                        !We &&
                        (b || (W(Ne.selected), ge(``), G(Ne.rejectedExisting)),
                        Ke && He({ invitees: Ne.selected, role: fe })));
                  },
                  children: [
                    (0, Q.jsxs)(`div`, {
                      className: `flex items-start gap-2`,
                      children: [
                        (0, Q.jsx)(`div`, {
                          className: `min-w-0 flex-1`,
                          children: (0, Q.jsx)(Re, {
                            accountId: h.accountId,
                            currentPrincipalId: h.accountUserId,
                            currentEmail: g.viewer.email ?? void 0,
                            ...E,
                            disabled: We,
                            existingPrincipalKeys: je,
                            existingEmails: Me,
                            query: he,
                            onQueryChange: (e) => {
                              (ge(e), G(!1));
                            },
                            selected: me,
                            onChange: W,
                            role: fe,
                            allowedRoles: [`viewer`, `editor`],
                            onRoleChange: (e) => {
                              e !== `commenter` && pe(e);
                            },
                          }),
                        }),
                        (0, Q.jsx)(ne, {
                          type: `submit`,
                          color: `primary`,
                          size: `xl`,
                          disabled: !Ke,
                          loading: Ue,
                          children: (0, Q.jsx)(l, {
                            id: `librarySharing.requestInvite`,
                            defaultMessage: `Invite`,
                            description: `Button asking a Library item's owner to grant selected people access; it does not grant permission immediately`,
                          }),
                        }),
                      ],
                    }),
                    _e || Fe
                      ? (0, Q.jsx)(`p`, {
                          className: `text-sm text-danger`,
                          role: `alert`,
                          children: (0, Q.jsx)(l, {
                            id: `librarySharing.invite.alreadyAdded`,
                            defaultMessage: `This person already has access or is selected`,
                            description: `Validation error when a Library invite includes an existing collaborator or duplicate recipient`,
                          }),
                        })
                      : null,
                  ],
                }),
              ],
            })
          : null,
        (O && (ie || (z.length > 0 && (V || (ue && de?.complete !== !0))))) ||
        (b && s && T)
          ? (0, Q.jsx)(c, {
              children: (0, Q.jsx)(Ce, {
                type: `error`,
                role: `alert`,
                content: (0, Q.jsx)(l, {
                  id: `librarySharing.access.incomplete`,
                  defaultMessage: `Couldn't load all access details. Some sharing actions are unavailable`,
                  description: `Error when collaborators, inherited permissions, or workspace policy cannot be fully loaded; unsafe permission actions remain disabled`,
                }),
                primaryCtaText: (0, Q.jsx)(l, {
                  id: `librarySharing.retry`,
                  defaultMessage: `Retry`,
                  description: `Button retrying a failed Library sharing data request`,
                }),
                onPrimaryCtaClick: () => {
                  p() &&
                    (yt(v, h),
                    b &&
                      v.invalidateQueries({
                        queryKey: [`accounts`, `settings`, h.accountId],
                      }));
                },
              }),
            })
          : null,
        nt,
        (0, Q.jsxs)(ve, {
          title: rt,
          children: [
            u,
            F == null
              ? null
              : tt?.map((e) =>
                  (0, Q.jsx)(
                    ye,
                    {
                      avatar: (0, Q.jsx)(Te, {
                        avatarUrl: e.avatar_url,
                        colorKey: e.principal.principal_id,
                        name: e.display_name ?? e.email ?? null,
                      }),
                      label:
                        e.display_name ??
                        e.email ??
                        (0, Q.jsx)(l, {
                          id: `librarySharing.collaboratorFallback`,
                          defaultMessage: `Collaborator`,
                          description: `Fallback display name when a Library collaborator has no returned name or email`,
                        }),
                      secondaryLabel: e.email,
                      trailingContent: (0, Q.jsx)(Ge, {
                        permission: et(e.role_id, h.resourceKind),
                      }),
                    },
                    K(e.principal),
                  ),
                ),
          ],
        }),
        F != null && Ye.length > 0
          ? (0, Q.jsx)(ve, {
              title: (0, Q.jsx)(l, {
                id: `librarySharing.request.historyHeading`,
                defaultMessage: `Request history`,
                description: `Heading above access requests and their outcomes, separate from people who currently have access to the Library item`,
              }),
              children: Ye.map((e) => {
                let [t, n] = e,
                  { request: r, recipient: i } = n,
                  a = R.get(K(i));
                return (0, Q.jsx)(
                  ye,
                  {
                    avatar: (0, Q.jsx)(Te, {
                      avatarUrl: a?.avatar_url,
                      colorKey: i.principal_id,
                      name: a?.display_name ?? a?.email ?? null,
                    }),
                    label:
                      a?.display_name ??
                      a?.email ??
                      (0, Q.jsx)(l, {
                        id: `librarySharing.requestedPerson`,
                        defaultMessage: `Requested person`,
                        description: `Fallback name for a person included in a Library access request`,
                      }),
                    secondaryLabel: a?.email,
                    trailingContent: (0, Q.jsxs)(`div`, {
                      className: `flex items-center gap-2`,
                      children: [
                        (0, Q.jsx)(`span`, {
                          className: `text-sm text-codex-description`,
                          children: (0, Q.jsx)(Ge, {
                            permission: et(r.requested_role_id, h.resourceKind),
                          }),
                        }),
                        (0, Q.jsx)(l, {
                          id: `librarySharing.request.status`,
                          defaultMessage: `{status, select, approved {Approved} declined {Declined} satisfied {Already had access} other {Pending}}`,
                          description: `Status of a Library access request for a recipient; status is approved, declined, satisfied (access already existed), or pending`,
                          values: { status: $e(r, i) },
                        }),
                      ],
                    }),
                  },
                  t,
                );
              }),
            })
          : null,
      ],
    })
  );
}
function xn(e) {
  return e.isValid;
}
function Sn(e) {
  let { recipient: t } = e;
  return t;
}
function Cn(e) {
  let { recipient: t } = e;
  return t;
}
function wn(e) {
  let { recipient: t } = e;
  return t.recipient_type === `email` ? [t.email.trim().toLowerCase()] : [];
}
function Tn(e) {
  let { recipient: t } = e;
  return t;
}
function En(e) {
  let { recipient: t } = e;
  return t;
}
function Dn(e) {
  return e == null ? [] : [e.trim().toLowerCase()];
}
function On(e) {
  let { email: t } = e;
  return t;
}
function kn(e) {
  let { principal: t } = e;
  return K(t);
}
function An() {
  return { viewer: new Set(), editor: new Set() };
}
function jn(e) {
  let { principal: t } = e;
  return t.principal_type === `group`;
}
function Mn(e) {
  return e.principal_identities.map(Nn);
}
function Nn(e) {
  return [K(e.principal), e];
}
function Pn(e) {
  return e.requests;
}
function Fn(e, t, n, r) {
  return e.next_cursor != null && !r.includes(e.next_cursor)
    ? e.next_cursor
    : void 0;
}
var In, Ln, Q;
function Rn() {
  return (Rn = e(() => {
    ((In = P()),
      W(),
      M(),
      j(),
      _(),
      I(),
      D(),
      E(),
      (Ln = b()),
      u(),
      r(),
      we(),
      G(),
      g(),
      h(),
      s(),
      Se(),
      pe(),
      ze(),
      Ke(),
      Ye(),
      xt(),
      nt(),
      Fe(),
      Ie(),
      (Q = T()));
  }))();
}
function zn() {
  return vt;
}
function Bn() {
  return (Bn = e(() => {
    _t();
  }))();
}
function Vn(e) {
  let t = (0, Yn.c)(40),
    {
      accountId: n,
      authenticatedUserId: r,
      fileName: i,
      libraryFileId: a,
      resourceKind: o,
      sharedDirectoryId: s,
      shareSessionId: u,
      showOrganizationSharing: d,
      onClose: f,
    } = e,
    p = d === void 0 || d,
    { data: m, isLoading: h, isError: ee, refetch: g } = B(),
    _,
    v,
    y,
    te,
    b;
  if (
    t[0] !== n ||
    t[1] !== m?.accounts ||
    t[2] !== i ||
    t[3] !== ee ||
    t[4] !== h ||
    t[5] !== a ||
    t[6] !== f ||
    t[7] !== g ||
    t[8] !== o
  ) {
    b = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      if (((v = m?.accounts?.find((e) => e.id === n)), v == null || ee)) {
        let e;
        t[14] === i
          ? (e = t[15])
          : ((e = (0, $.jsx)(l, {
              id: `librarySharing.fileTitle`,
              defaultMessage: `Share {fileName}`,
              description: `Title of the Library file or folder sharing dialog; fileName is the item's title`,
              values: { fileName: i },
            })),
            (t[14] = i),
            (t[15] = e));
        let n;
        t[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((n = (0, $.jsx)(l, {
              id: `librarySharing.close`,
              defaultMessage: `Close`,
              description: `Button closing the Library sharing dialog`,
            })),
            (t[16] = n))
          : (n = t[16]);
        let r;
        t[17] === f
          ? (r = t[18])
          : ((r = (0, $.jsx)(ne, {
              size: `xl`,
              type: `button`,
              color: `secondary`,
              onClick: f,
              children: n,
            })),
            (t[17] = f),
            (t[18] = r));
        let a, o;
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((a = (0, $.jsx)(l, {
              id: `librarySharing.sessionUnavailable`,
              defaultMessage: `Sharing is unavailable in this session. Reopen the dialog in the original account`,
              description: `Error when an open Library sharing dialog no longer matches the authenticated account, or required account information is unavailable; no file data is shown`,
            })),
            (o = (0, $.jsx)(l, {
              id: `librarySharing.retry`,
              defaultMessage: `Retry`,
              description: `Button retrying a failed Library sharing data request`,
            })),
            (t[19] = a),
            (t[20] = o))
          : ((a = t[19]), (o = t[20]));
        let s;
        t[21] === g
          ? (s = t[22])
          : ((s = (0, $.jsx)(c, {
              children: (0, $.jsx)(Ce, {
                type: `error`,
                role: `alert`,
                content: a,
                primaryCtaText: o,
                onPrimaryCtaClick: () => void g(),
              }),
            })),
            (t[21] = g),
            (t[22] = s));
        let u;
        (t[23] !== h || t[24] !== f || t[25] !== e || t[26] !== r || t[27] !== s
          ? ((u = (0, $.jsx)(pt, {
              onClose: f,
              isLoading: h,
              title: e,
              footer: r,
              children: s,
            })),
            (t[23] = h),
            (t[24] = f),
            (t[25] = e),
            (t[26] = r),
            (t[27] = s),
            (t[28] = u))
          : (u = t[28]),
          (b = u));
        break bb0;
      }
      ((y = {
        accountId: n,
        accountUserId:
          v.structure === `personal`
            ? v.account_user_id.split(`__`)[0]
            : v.account_user_id,
        libraryFileId: a,
        resourceKind: o,
      }),
        (_ = Hn),
        (te = JSON.stringify(q(y, `state`))));
    }
    ((t[0] = n),
      (t[1] = m?.accounts),
      (t[2] = i),
      (t[3] = ee),
      (t[4] = h),
      (t[5] = a),
      (t[6] = f),
      (t[7] = g),
      (t[8] = o),
      (t[9] = _),
      (t[10] = v),
      (t[11] = y),
      (t[12] = te),
      (t[13] = b));
  } else ((_ = t[9]), (v = t[10]), (y = t[11]), (te = t[12]), (b = t[13]));
  if (b !== Symbol.for(`react.early_return_sentinel`)) return b;
  let x;
  return (
    t[29] !== _ ||
    t[30] !== v ||
    t[31] !== r ||
    t[32] !== i ||
    t[33] !== f ||
    t[34] !== u ||
    t[35] !== s ||
    t[36] !== y ||
    t[37] !== p ||
    t[38] !== te
      ? ((x = (0, $.jsx)(
          _,
          {
            account: v,
            authenticatedUserId: r,
            fileName: i,
            sharingScope: y,
            sharedDirectoryId: s,
            shareSessionId: u,
            showOrganizationSharing: p,
            onClose: f,
          },
          te,
        )),
        (t[29] = _),
        (t[30] = v),
        (t[31] = r),
        (t[32] = i),
        (t[33] = f),
        (t[34] = u),
        (t[35] = s),
        (t[36] = y),
        (t[37] = p),
        (t[38] = te),
        (t[39] = x))
      : (x = t[39]),
    x
  );
}
function Hn(e) {
  let t = (0, Yn.c)(259),
    {
      account: r,
      authenticatedUserId: o,
      fileName: s,
      sharingScope: u,
      sharedDirectoryId: d,
      shareSessionId: f,
      showOrganizationSharing: p,
      onClose: h,
    } = e,
    g = ae(a),
    _ = te(),
    v = r.structure === `workspace`,
    b;
  t[0] === v ? (b = t[1]) : ((b = { enabled: v }), (t[0] = v), (t[1] = b));
  let { data: x, isError: C } = y(re, u.accountId, b),
    T;
  t[2] !== r || t[3] !== x || t[4] !== C
    ? ((T = Pe(r, x, C)), (t[2] = r), (t[3] = x), (t[4] = C), (t[5] = T))
    : (T = t[5]);
  let { canSearchMembers: E } = T,
    D = se(ge),
    O;
  t[6] !== o || t[7] !== g || t[8] !== u.accountId
    ? ((O = () => mt(g, u.accountId, o) && g.get(_e)),
      (t[6] = o),
      (t[7] = g),
      (t[8] = u.accountId),
      (t[9] = O))
    : (O = t[9]);
  let k = O,
    A = (0, Xn.useRef)(0),
    [ie, oe] = (0, Xn.useState)(0),
    j;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = new Map()), (t[10] = j))
    : (j = t[10]);
  let [M, N] = (0, Xn.useState)(j),
    P;
  t[11] === k
    ? (P = t[12])
    : ((P = () => {
        if (!k()) throw Error(`Library sharing session changed`);
      }),
      (t[11] = k),
      (t[12] = P));
  let I;
  t[13] !== u || t[14] !== P
    ? ((I = dt({ scope: u, assertCurrentScope: P })),
      (t[13] = u),
      (t[14] = P),
      (t[15] = I))
    : (I = t[15]);
  let L = I,
    R;
  t[16] === u ? (R = t[17]) : ((R = q(u, `state`)), (t[16] = u), (t[17] = R));
  let ce;
  t[18] !== L || t[19] !== k
    ? ((ce = async (e) => {
        let { signal: t } = e;
        try {
          return await L.getSharingState(t);
        } catch (e) {
          let n = e;
          throw (!t.aborted && k() && ((A.current += 1), N(new Map())), n);
        }
      }),
      (t[18] = L),
      (t[19] = k),
      (t[20] = ce))
    : (ce = t[20]);
  let B;
  t[21] !== R || t[22] !== ce
    ? ((B = {
        queryKey: R,
        queryFn: ce,
        staleTime: 0,
        refetchOnMount: `always`,
        retry: !1,
      }),
      (t[21] = R),
      (t[22] = ce),
      (t[23] = B))
    : (B = t[23]);
  let {
      data: V,
      isError: H,
      isFetching: ue,
      isFetchedAfterMount: fe,
      refetch: pe,
    } = S(B),
    U = fe && !H ? V : void 0,
    W = U?.owner.principal.principal_id === u.accountUserId,
    he;
  t[24] !== W || t[25] !== D || t[26] !== u || t[27] !== U
    ? ((he =
        D &&
        (W ||
          rt({
            sharingState: U,
            scope: u,
            legacyOwner: void 0,
            managementAvailable: D,
          }).canManageAccess)),
      (t[24] = W),
      (t[25] = D),
      (t[26] = u),
      (t[27] = U),
      (t[28] = he))
    : (he = t[28]);
  let G = he,
    be = U != null && G,
    Se;
  t[29] === u
    ? (Se = t[30])
    : ((Se = q(u, `shares`)), (t[29] = u), (t[30] = Se));
  let we;
  t[31] !== L || t[32] !== k || t[33] !== U
    ? ((we =
        U == null
          ? F
          : async (e) => {
              let { signal: t } = e;
              try {
                return await L.getShares(U.owner.principal, t);
              } catch (e) {
                let n = e;
                throw (!t.aborted && k() && ((A.current += 1), N(Kn)), n);
              }
            }),
      (t[31] = L),
      (t[32] = k),
      (t[33] = U),
      (t[34] = we))
    : (we = t[34]);
  let De;
  t[35] !== be || t[36] !== Se || t[37] !== we
    ? ((De = {
        enabled: be,
        queryKey: Se,
        queryFn: we,
        staleTime: 0,
        refetchOnMount: `always`,
        retry: !1,
      }),
      (t[35] = be),
      (t[36] = Se),
      (t[37] = we),
      (t[38] = De))
    : (De = t[38]);
  let {
      data: ke,
      isError: je,
      isFetching: Fe,
      isFetchedAfterMount: Ie,
    } = S(De),
    Le =
      Ie && !je && ke?.owner.principal_id === U?.owner.principal.principal_id
        ? ke
        : void 0,
    Re = Le?.owner,
    ze;
  t[39] !== D || t[40] !== u || t[41] !== U || t[42] !== Re
    ? ((ze = rt({
        sharingState: U,
        scope: u,
        legacyOwner: Re,
        managementAvailable: D,
      })),
      (t[39] = D),
      (t[40] = u),
      (t[41] = U),
      (t[42] = Re),
      (t[43] = ze))
    : (ze = t[43]);
  let { canInvite: Be, canManageAccess: Ve } = ze,
    He;
  t[44] === u
    ? (He = t[45])
    : ((He = q(u, `effective-access`)), (t[44] = u), (t[45] = He));
  let Ue;
  t[46] !== L || t[47] !== U
    ? ((Ue =
        U == null
          ? F
          : (e) => {
              let { signal: t } = e;
              return L.getEffectiveAccess(U.owner.principal, t);
            }),
      (t[46] = L),
      (t[47] = U),
      (t[48] = Ue))
    : (Ue = t[48]);
  let We;
  t[49] !== Ve || t[50] !== He || t[51] !== Ue
    ? ((We = {
        enabled: Ve,
        queryKey: He,
        queryFn: Ue,
        staleTime: 0,
        refetchOnMount: `always`,
        retry: !1,
      }),
      (t[49] = Ve),
      (t[50] = He),
      (t[51] = Ue),
      (t[52] = We))
    : (We = t[52]);
  let {
      data: Ke,
      isError: qe,
      error: Ye,
      isFetching: Xe,
      isFetchedAfterMount: $e,
    } = S(We),
    tt = U != null && !G,
    nt;
  t[53] === u
    ? (nt = t[54])
    : ((nt = q(u, `collaborators`)), (t[53] = u), (t[54] = nt));
  let it;
  t[55] === L
    ? (it = t[56])
    : ((it = (e) => {
        let { signal: t } = e;
        return L.getCollaborators({ signal: t });
      }),
      (t[55] = L),
      (t[56] = it));
  let ot;
  t[57] !== tt || t[58] !== nt || t[59] !== it
    ? ((ot = {
        enabled: tt,
        queryKey: nt,
        queryFn: it,
        staleTime: 0,
        refetchOnMount: `always`,
        retry: !1,
      }),
      (t[57] = tt),
      (t[58] = nt),
      (t[59] = it),
      (t[60] = ot))
    : (ot = t[60]);
  let {
      data: st,
      isError: ct,
      error: ut,
      isFetching: ft,
      isFetchedAfterMount: ht,
    } = S(ot),
    _t =
      !ct && ht && st?.owner.principal_id === U?.owner.principal.principal_id,
    vt = _t ? st?.collaborators : void 0,
    yt = U?.viewer.role_id ?? ``,
    bt;
  t[61] !== u.resourceKind || t[62] !== yt
    ? ((bt = et(yt, u.resourceKind)),
      (t[61] = u.resourceKind),
      (t[62] = yt),
      (t[63] = bt))
    : (bt = t[63]);
  let xt = bt,
    Ct;
  t[64] !== u.accountUserId ||
  t[65] !== u.resourceKind ||
  t[66] !== xt ||
  t[67] !== vt
    ? ((Ct =
        xt === `viewer` &&
        vt?.some((e) => {
          let { principal: t, role_id: n } = e;
          return (
            t.principal_type === `user` &&
            t.principal_id === u.accountUserId &&
            et(n, u.resourceKind) === `commenter`
          );
        })
          ? `commenter`
          : xt),
      (t[64] = u.accountUserId),
      (t[65] = u.resourceKind),
      (t[66] = xt),
      (t[67] = vt),
      (t[68] = Ct))
    : (Ct = t[68]);
  let wt = Ct,
    Tt =
      $e && !qe && Ke?.owner.principal_id === U?.owner.principal.principal_id
        ? Ke
        : void 0,
    [Et, Dt] = (0, Xn.useState)(!1),
    [Ot, kt] = (0, Xn.useState)(!1),
    At;
  t[69] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((At = (e, t) => {
        N((n) => {
          let r = new Map(n);
          return (t == null ? r.delete(e) : r.set(e, t), r);
        });
      }),
      (t[69] = At))
    : (At = t[69]);
  let J = At,
    jt;
  t[70] === u
    ? (jt = t[71])
    : ((jt = q(u, `state`)), (t[70] = u), (t[71] = jt));
  let Mt;
  t[72] === jt
    ? (Mt = t[73])
    : ((Mt = { mutationKey: jt }), (t[72] = jt), (t[73] = Mt));
  let Nt = w(Mt),
    Pt = Ve && Le != null && Tt != null && (Ot || (!ue && !Fe && !Xe)),
    Y = Pt && Tt?.complete === !0,
    Ft;
  t[74] !== u.accountUserId || t[75] !== Tt?.collaborators
    ? ((Ft = Tt?.collaborators.find((e) => {
        let { principal: t } = e;
        return (
          t.principal_type === `user` && t.principal_id === u.accountUserId
        );
      })),
      (t[74] = u.accountUserId),
      (t[75] = Tt?.collaborators),
      (t[76] = Ft))
    : (Ft = t[76]);
  let Lt = Ft,
    Rt;
  t[77] !== Lt ||
  t[78] !== Xe ||
  t[79] !== Ot ||
  t[80] !== u.resourceKind ||
  t[81] !== U?.workspace_invitation_id ||
  t[82] !== Tt?.complete
    ? ((Rt =
        (Ot || !Xe) &&
        Tt?.complete === !0 &&
        Lt != null &&
        (Lt.direct_role_id === lt[u.resourceKind].editor ||
          [Lt.source, Lt.group_source].some(
            (e) =>
              e != null &&
              e.invitation_id !== U?.workspace_invitation_id &&
              (e.principal.principal_type === `user` ||
                e.principal.principal_type === `group`) &&
              ((e.resource.resource_type === `library_file` &&
                e.role_id === lt.file.editor) ||
                (e.resource.resource_type === `library_folder` &&
                  e.role_id === lt.folder.editor)),
          ))),
      (t[77] = Lt),
      (t[78] = Xe),
      (t[79] = Ot),
      (t[80] = u.resourceKind),
      (t[81] = U?.workspace_invitation_id),
      (t[82] = Tt?.complete),
      (t[83] = Rt))
    : (Rt = t[83]);
  let zt = Rt,
    Bt = Nt > 0 || Et || Ot,
    Vt = Bt || ue || Fe || Xe || ft,
    Ht;
  if (
    t[84] !== Be ||
    t[85] !== G ||
    t[86] !== Y ||
    t[87] !== M ||
    t[88] !== Ke ||
    t[89] !== Le ||
    t[90] !== U
  ) {
    let e = U == null ? void 0 : Ne(U, Le, Ke);
    ((Ht =
      !G ||
      [...M.values()].some(
        (t) =>
          t.kind === `invite` &&
          (!Be ||
            !Y ||
            e == null ||
            t.invitees.some(Gn) ||
            Ae(t.invitees, e.existingEmails, e.existingPrincipalKeys)),
      )),
      (t[84] = Be),
      (t[85] = G),
      (t[86] = Y),
      (t[87] = M),
      (t[88] = Ke),
      (t[89] = Le),
      (t[90] = U),
      (t[91] = Ht));
  } else Ht = t[91];
  let Ut = Ht,
    Wt;
  t[92] !== Vt || t[93] !== M || t[94] !== Ut || t[95] !== k
    ? ((Wt = function () {
        if (!k() || Vt || Ut || M.size === 0) return;
        kt(!0);
        let e = A.current;
        Qt(
          M,
          () => k() && A.current === e,
          (e, t) => {
            N((n) => {
              if (n.get(e) !== t) return n;
              let r = new Map(n);
              return (r.delete(e), r);
            });
          },
        ).finally(() => kt(!1));
      }),
      (t[92] = Vt),
      (t[93] = M),
      (t[94] = Ut),
      (t[95] = k),
      (t[96] = Wt))
    : (Wt = t[96]);
  let Gt = Wt,
    Kt = U == null ? void 0 : W,
    qt;
  t[97] !== f || t[98] !== u || t[99] !== Kt
    ? ((qt = { sharingScope: u, shareSessionId: f, isOwner: Kt }),
      (t[97] = f),
      (t[98] = u),
      (t[99] = Kt),
      (t[100] = qt))
    : (qt = t[100]);
  let Jt = qt,
    Yt = (0, Xn.useRef)(null),
    Xt = U != null,
    X;
  t[101] !== Jt || t[102] !== k || t[103] !== g
    ? ((X = () => {
        Yt.current == null &&
          k() &&
          ((Yt.current = Jt),
          Je(g, Jt, {
            action: xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_DIALOG_OPENED,
          }));
      }),
      (t[101] = Jt),
      (t[102] = k),
      (t[103] = g),
      (t[104] = X))
    : (X = t[104]);
  let Zt = (0, Xn.useEffectEvent)(X),
    en;
  t[105] !== Zt || t[106] !== Xt
    ? ((en = () => {
        Xt && Zt();
      }),
      (t[105] = Zt),
      (t[106] = Xt),
      (t[107] = en))
    : (en = t[107]);
  let tn;
  (t[108] === Xt ? (tn = t[109]) : ((tn = [Xt]), (t[108] = Xt), (t[109] = tn)),
    (0, Xn.useEffect)(en, tn));
  let nn, rn;
  (t[110] === g
    ? ((nn = t[111]), (rn = t[112]))
    : ((nn = () => () => {
        Yt.current != null &&
          Je(g, Yt.current, {
            action: xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_DIALOG_CLOSED,
          });
      }),
      (rn = [g]),
      (t[110] = g),
      (t[111] = nn),
      (t[112] = rn)),
    (0, Xn.useEffect)(nn, rn));
  let an;
  t[113] !== Jt ||
  t[114] !== Vt ||
  t[115] !== k ||
  t[116] !== v ||
  t[117] !== g ||
  t[118] !== d ||
  t[119] !== u.accountId ||
  t[120] !== u.libraryFileId ||
  t[121] !== u.resourceKind ||
  t[122] !== U ||
  t[123] !== xt
    ? ((an = async function () {
        if (!k() || U == null || Vt) return;
        Dt(!0);
        let e = crypto.randomUUID(),
          t = Ze(xt);
        Je(g, Jt, {
          action: xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_COPY_LINK,
          outcome: le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_STARTED,
          operationId: e,
          role: t,
        });
        let r = gt({
          libraryFileId: u.libraryFileId,
          origin: zn(),
          resourceKind: u.resourceKind,
          sharedDirectoryId: d,
          workspaceId: v ? u.accountId : void 0,
        });
        await Promise.resolve(n.clipboard.writeText(r.href))
          .then(() => {
            k() &&
              (Je(g, Jt, {
                action: xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_COPY_LINK,
                outcome: le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_SUCCEEDED,
                operationId: e,
                role: t,
              }),
              Ee(g));
          })
          .catch((n) => {
            k() &&
              (Je(g, Jt, {
                action: xe.CHATGPT_FILE_LIBRARY_SHARING_ACTION_COPY_LINK,
                outcome: le.CHATGPT_FILE_LIBRARY_SHARING_OUTCOME_FAILED,
                operationId: e,
                role: t,
                error: Qe(n),
              }),
              g.get(ee).danger(
                (0, $.jsx)(l, {
                  id: `librarySharing.copy.failed`,
                  defaultMessage: `Couldn't copy the link. Try again`,
                  description: `Error toast when checking current Library access or writing the share link to the clipboard fails`,
                }),
                { errorAnalytics: { toastId: `librarySharing.copy.failed` } },
              ));
          })
          .finally(() => Dt(!1));
      }),
      (t[113] = Jt),
      (t[114] = Vt),
      (t[115] = k),
      (t[116] = v),
      (t[117] = g),
      (t[118] = d),
      (t[119] = u.accountId),
      (t[120] = u.libraryFileId),
      (t[121] = u.resourceKind),
      (t[122] = U),
      (t[123] = xt),
      (t[124] = an))
    : (an = t[124]);
  let on = an,
    sn;
  t[125] !== G ||
  t[126] !== Ke?.complete ||
  t[127] !== qe ||
  t[128] !== Ye ||
  t[129] !== $e ||
  t[130] !== _t ||
  t[131] !== W ||
  t[132] !== st?.complete ||
  t[133] !== ct ||
  t[134] !== ut ||
  t[135] !== ht ||
  t[136] !== je
    ? ((sn = G
        ? je || (qe && !(W && Jn(Ye))) || ($e && Ke?.complete === !1)
        : !Jn(ut) && (ct || (ht && (!_t || st?.complete === !1)))),
      (t[125] = G),
      (t[126] = Ke?.complete),
      (t[127] = qe),
      (t[128] = Ye),
      (t[129] = $e),
      (t[130] = _t),
      (t[131] = W),
      (t[132] = st?.complete),
      (t[133] = ct),
      (t[134] = ut),
      (t[135] = ht),
      (t[136] = je),
      (t[137] = sn))
    : (sn = t[137]);
  let cn = sn,
    ln = G ? (Le == null && Fe) || (Tt == null && Xe) : !_t && ft,
    un = null;
  if (U != null) {
    let e = U.owner.display_name ?? U.owner.email ?? null,
      n;
    t[138] !== U.owner.avatar_url ||
    t[139] !== U.owner.principal.principal_id ||
    t[140] !== e
      ? ((n = (0, $.jsx)(Te, {
          avatarUrl: U.owner.avatar_url,
          colorKey: U.owner.principal.principal_id,
          name: e,
        })),
        (t[138] = U.owner.avatar_url),
        (t[139] = U.owner.principal.principal_id),
        (t[140] = e),
        (t[141] = n))
      : (n = t[141]);
    let r;
    t[142] !== U.owner.display_name || t[143] !== U.owner.email
      ? ((r =
          U.owner.display_name ??
          U.owner.email ??
          (0, $.jsx)(l, {
            id: `librarySharing.ownerFallback`,
            defaultMessage: `Owner`,
            description: `Fallback display name for the owner of a shared Library file or folder`,
          })),
        (t[142] = U.owner.display_name),
        (t[143] = U.owner.email),
        (t[144] = r))
      : (r = t[144]);
    let i;
    t[145] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, $.jsx)(`span`, {
          className: `pe-4 text-sm text-codex-description`,
          children: (0, $.jsx)(l, {
            id: `librarySharing.owner`,
            defaultMessage: `Owner`,
            description: `Role label for the owner of a file or folder in the Library sharing dialog`,
          }),
        })),
        (t[145] = i))
      : (i = t[145]);
    let a;
    t[146] !== U.owner.email || t[147] !== n || t[148] !== r
      ? ((a = (0, $.jsx)(ye, {
          avatar: n,
          label: r,
          secondaryLabel: U.owner.email,
          trailingContent: i,
        })),
        (t[146] = U.owner.email),
        (t[147] = n),
        (t[148] = r),
        (t[149] = a))
      : (a = t[149]);
    let o;
    t[150] !== ln || t[151] !== p
      ? ((o = ln && !p ? (0, $.jsx)(me, {}) : null),
        (t[150] = ln),
        (t[151] = p),
        (t[152] = o))
      : (o = t[152]);
    let s;
    t[153] !== ln ||
    t[154] !== Jt ||
    t[155] !== L ||
    t[156] !== Be ||
    t[157] !== G ||
    t[158] !== Pt ||
    t[159] !== Y ||
    t[160] !== Vt ||
    t[161] !== k ||
    t[162] !== Le ||
    t[163] !== u ||
    t[164] !== Tt
      ? ((s =
          !ln && G && Le != null
            ? (0, $.jsx)(It, {
                api: L,
                sharingScope: u,
                analytics: Jt,
                shares: Le,
                effectiveAccess: Tt,
                allowedRoles: at(Le.allowed_roles, u.resourceKind),
                canChange: Be && Y,
                canRemove: Pt,
                canRemoveEffective: Y,
                disabled: Vt,
                isCurrentSession: k,
                onStageChange: J,
              })
            : null),
        (t[153] = ln),
        (t[154] = Jt),
        (t[155] = L),
        (t[156] = Be),
        (t[157] = G),
        (t[158] = Pt),
        (t[159] = Y),
        (t[160] = Vt),
        (t[161] = k),
        (t[162] = Le),
        (t[163] = u),
        (t[164] = Tt),
        (t[165] = s))
      : (s = t[165]);
    let c;
    t[166] !== ln ||
    t[167] !== G ||
    t[168] !== W ||
    t[169] !== u.accountUserId ||
    t[170] !== u.resourceKind ||
    t[171] !== U.owner.principal.principal_id ||
    t[172] !== U.viewer ||
    t[173] !== wt ||
    t[174] !== vt
      ? ((c =
          !ln && !G
            ? (0, $.jsxs)($.Fragment, {
                children: [
                  W
                    ? null
                    : (0, $.jsx)(ye, {
                        avatar: (0, $.jsx)(Te, {
                          avatarUrl: U.viewer.avatar_url,
                          colorKey: U.viewer.principal.principal_id,
                          name: U.viewer.display_name ?? U.viewer.email ?? null,
                        }),
                        label: (0, $.jsx)(l, {
                          id: `librarySharing.viewerSelf`,
                          defaultMessage: `You`,
                          description: `Label for the currently signed-in reader in the Library sharing dialog`,
                        }),
                        secondaryLabel: U.viewer.email,
                        trailingContent: (0, $.jsx)(`span`, {
                          className: `pe-4 text-sm text-codex-description`,
                          children: (0, $.jsx)(Ge, { permission: wt }),
                        }),
                      }),
                  vt
                    ?.filter((e) => {
                      let { principal: t } = e;
                      return (
                        t.principal_id !== u.accountUserId &&
                        t.principal_id !== U.owner.principal.principal_id
                      );
                    })
                    .map((e) =>
                      (0, $.jsx)(
                        ye,
                        {
                          avatar:
                            e.principal.principal_type === `group`
                              ? (0, $.jsx)(Me, { size: 32, Icon: m })
                              : (0, $.jsx)(Te, {
                                  avatarUrl: e.avatar_url,
                                  colorKey: e.principal.principal_id,
                                  name: e.display_name ?? e.email ?? null,
                                }),
                          label:
                            e.display_name ??
                            e.email ??
                            (0, $.jsx)(l, {
                              id: `librarySharing.collaboratorFallback`,
                              defaultMessage: `Collaborator`,
                              description: `Fallback display name when a Library collaborator has no returned name or email`,
                            }),
                          secondaryLabel: e.email,
                          trailingContent: (0, $.jsx)(`span`, {
                            className: `pe-4 text-sm text-codex-description`,
                            children: (0, $.jsx)(Ge, {
                              permission: et(e.role_id, u.resourceKind),
                            }),
                          }),
                        },
                        K(e.principal),
                      ),
                    ),
                ],
              })
            : null),
        (t[166] = ln),
        (t[167] = G),
        (t[168] = W),
        (t[169] = u.accountUserId),
        (t[170] = u.resourceKind),
        (t[171] = U.owner.principal.principal_id),
        (t[172] = U.viewer),
        (t[173] = wt),
        (t[174] = vt),
        (t[175] = c))
      : (c = t[175]);
    let d;
    (t[176] !== a || t[177] !== o || t[178] !== s || t[179] !== c
      ? ((d = (0, $.jsxs)($.Fragment, { children: [a, o, s, c] })),
        (t[176] = a),
        (t[177] = o),
        (t[178] = s),
        (t[179] = c),
        (t[180] = d))
      : (d = t[180]),
      (un = d));
  }
  let dn = U == null || Vt,
    pn;
  t[181] === on
    ? (pn = t[182])
    : ((pn = () => {
        on();
      }),
      (t[181] = on),
      (t[182] = pn));
  let mn, hn;
  t[183] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((mn = (0, $.jsx)(i, {})),
      (hn = (0, $.jsx)(l, {
        id: `librarySharing.copy`,
        defaultMessage: `Copy link`,
        description: `Button copying the canonical ChatGPT Library sharing link to this file or folder`,
      })),
      (t[183] = mn),
      (t[184] = hn))
    : ((mn = t[183]), (hn = t[184]));
  let gn;
  t[185] !== Et || t[186] !== dn || t[187] !== pn
    ? ((gn = (0, $.jsxs)(ne, {
        size: `xl`,
        type: `button`,
        color: `primary`,
        variant: `outline`,
        disabled: dn,
        loading: Et,
        onClick: pn,
        children: [mn, hn],
      })),
      (t[185] = Et),
      (t[186] = dn),
      (t[187] = pn),
      (t[188] = gn))
    : (gn = t[188]);
  let _n = gn,
    vn = !H && U == null,
    Z;
  t[189] !== G ||
  t[190] !== E ||
  t[191] !== s ||
  t[192] !== W ||
  t[193] !== v ||
  t[194] !== U?.capabilities?.can_request_access
    ? ((Z =
        !G && !W && (!v || E) && U?.capabilities?.can_request_access === !0
          ? (0, $.jsx)(l, {
              id: `librarySharing.requestTitle`,
              defaultMessage: `Request to share {fileName}`,
              description: `Title for a collaborator requesting the owner's approval to share a Library item`,
              values: { fileName: s },
            })
          : (0, $.jsx)(l, {
              id: `librarySharing.fileTitle`,
              defaultMessage: `Share {fileName}`,
              description: `Title of the Library file or folder sharing dialog; fileName is the item's title`,
              values: { fileName: s },
            })),
      (t[189] = G),
      (t[190] = E),
      (t[191] = s),
      (t[192] = W),
      (t[193] = v),
      (t[194] = U?.capabilities?.can_request_access),
      (t[195] = Z))
    : (Z = t[195]);
  let yn;
  t[196] !== r ||
  t[197] !== Jt ||
  t[198] !== L ||
  t[199] !== Be ||
  t[200] !== Y ||
  t[201] !== Vt ||
  t[202] !== ie ||
  t[203] !== k ||
  t[204] !== Le ||
  t[205] !== u ||
  t[206] !== U ||
  t[207] !== Tt
    ? ((yn =
        U != null && Be
          ? (0, $.jsx)(
              $t,
              {
                account: r,
                api: L,
                sharingScope: u,
                sharingState: U,
                shares: Le,
                effectiveAccess: Tt,
                analytics: Jt,
                canInvite: Y,
                disabled: Vt,
                isCurrentSession: k,
                onStageChange: J,
              },
              ie,
            )
          : null),
      (t[196] = r),
      (t[197] = Jt),
      (t[198] = L),
      (t[199] = Be),
      (t[200] = Y),
      (t[201] = Vt),
      (t[202] = ie),
      (t[203] = k),
      (t[204] = Le),
      (t[205] = u),
      (t[206] = U),
      (t[207] = Tt),
      (t[208] = yn))
    : (yn = t[208]);
  let xn = G ? Gt : void 0,
    Sn;
  t[209] !== G ||
  t[210] !== _n ||
  t[211] !== Vt ||
  t[212] !== M ||
  t[213] !== Ut ||
  t[214] !== Bt ||
  t[215] !== W ||
  t[216] !== h ||
  t[217] !== Ot ||
  t[218] !== U
    ? ((Sn =
        U != null && !G && !W && M.size === 0
          ? _n
          : (0, $.jsx)(Oe, {
              onCancel: () => {
                (N(new Map()), oe(Wn));
              },
              onClose: h,
              isBusy: Bt,
              disabled: Vt || Ut,
              hasPendingAccessChange: M.size > 0,
              hasPendingInvitees: [...M.values()].some(Un),
              isSaving: Ot,
              copyLink: _n,
            })),
      (t[209] = G),
      (t[210] = _n),
      (t[211] = Vt),
      (t[212] = M),
      (t[213] = Ut),
      (t[214] = Bt),
      (t[215] = W),
      (t[216] = h),
      (t[217] = Ot),
      (t[218] = U),
      (t[219] = Sn))
    : (Sn = t[219]);
  let Cn;
  t[220] !== un ||
  t[221] !== ln ||
  t[222] !== r ||
  t[223] !== Jt ||
  t[224] !== L ||
  t[225] !== Be ||
  t[226] !== Ve ||
  t[227] !== G ||
  t[228] !== Y ||
  t[229] !== Vt ||
  t[230] !== ie ||
  t[231] !== Xe ||
  t[232] !== cn ||
  t[233] !== _t ||
  t[234] !== zt ||
  t[235] !== k ||
  t[236] !== W ||
  t[237] !== v ||
  t[238] !== D ||
  t[239] !== _ ||
  t[240] !== pe ||
  t[241] !== st ||
  t[242] !== Le ||
  t[243] !== Fe ||
  t[244] !== u ||
  t[245] !== U ||
  t[246] !== p ||
  t[247] !== H ||
  t[248] !== ue
    ? ((Cn =
        U == null
          ? (0, $.jsx)(c, {
              className: H ? void 0 : `flex-1 justify-center`,
              children: (0, $.jsx)(z, {
                isLoading: !H,
                onRetry: () => {
                  pe();
                },
              }),
            })
          : (0, $.jsxs)(
              `div`,
              {
                className: `flex flex-col`,
                children: [
                  cn
                    ? (0, $.jsx)(c, {
                        children: (0, $.jsx)(Ce, {
                          type: `error`,
                          role: `alert`,
                          content: (0, $.jsx)(l, {
                            id: `librarySharing.access.incomplete`,
                            defaultMessage: `Couldn't load all access details. Some sharing actions are unavailable`,
                            description: `Error when collaborators, inherited permissions, or workspace policy cannot be fully loaded; unsafe permission actions remain disabled`,
                          }),
                          primaryCtaText: (0, $.jsx)(l, {
                            id: `librarySharing.retry`,
                            defaultMessage: `Retry`,
                            description: `Button retrying a failed Library sharing data request`,
                          }),
                          onPrimaryCtaClick: () => {
                            _.invalidateQueries({ queryKey: q(u) });
                          },
                        }),
                      })
                    : null,
                  p
                    ? (0, $.jsx)($.Fragment, {
                        children: ln
                          ? (0, $.jsx)(ve, {
                              kind: `link`,
                              children: (0, $.jsx)(de, {}),
                            })
                          : (0, $.jsx)(fn, {
                              allowedRoles:
                                Le == null
                                  ? void 0
                                  : at(Le.allowed_roles, u.resourceKind),
                              analytics: Jt,
                              api: L,
                              canInitiateSharing: Be,
                              canManage: Ve,
                              disabled: Vt,
                              permissionsPending: G && (Fe || Xe),
                              hasIndependentEditorAccess: zt,
                              isCurrentSession: k,
                              isWorkspace: v,
                              sharingScope: u,
                              sharingState: U,
                              workspaceName: r.name?.trim() || void 0,
                              onStageChange: J,
                            }),
                      })
                    : null,
                  G || W
                    ? (0, $.jsx)(ve, {
                        children: (0, $.jsx)(`div`, {
                          className: `flex flex-col gap-3`,
                          children: un,
                        }),
                      })
                    : (0, $.jsx)(bn, {
                        account: r,
                        analytics: Jt,
                        api: L,
                        canRequest:
                          !ue && U.capabilities?.can_request_access === !0,
                        disabled: Vt,
                        isCurrentSession: k,
                        roster: _t ? st : void 0,
                        sharingScope: u,
                        sharingState: U,
                        children: un,
                      }),
                  W && D
                    ? (0, $.jsx)(St, {
                        analytics: Jt,
                        api: L,
                        canApprove: Be && Y,
                        canDecide:
                          !ue &&
                          U.capabilities?.can_manage_access_requests === !0,
                        disabled: Vt,
                        isCurrentSession: k,
                        sharingScope: u,
                      })
                    : null,
                ],
              },
              ie,
            )),
      (t[220] = un),
      (t[221] = ln),
      (t[222] = r),
      (t[223] = Jt),
      (t[224] = L),
      (t[225] = Be),
      (t[226] = Ve),
      (t[227] = G),
      (t[228] = Y),
      (t[229] = Vt),
      (t[230] = ie),
      (t[231] = Xe),
      (t[232] = cn),
      (t[233] = _t),
      (t[234] = zt),
      (t[235] = k),
      (t[236] = W),
      (t[237] = v),
      (t[238] = D),
      (t[239] = _),
      (t[240] = pe),
      (t[241] = st),
      (t[242] = Le),
      (t[243] = Fe),
      (t[244] = u),
      (t[245] = U),
      (t[246] = p),
      (t[247] = H),
      (t[248] = ue),
      (t[249] = Cn))
    : (Cn = t[249]);
  let wn;
  return (
    t[250] !== Bt ||
    t[251] !== h ||
    t[252] !== vn ||
    t[253] !== Z ||
    t[254] !== yn ||
    t[255] !== xn ||
    t[256] !== Sn ||
    t[257] !== Cn
      ? ((wn = (0, $.jsx)(pt, {
          onClose: h,
          isLoading: vn,
          title: Z,
          headerContent: yn,
          isDismissalDisabled: Bt,
          onSubmit: xn,
          footer: Sn,
          children: Cn,
        })),
        (t[250] = Bt),
        (t[251] = h),
        (t[252] = vn),
        (t[253] = Z),
        (t[254] = yn),
        (t[255] = xn),
        (t[256] = Sn),
        (t[257] = Cn),
        (t[258] = wn))
      : (wn = t[258]),
    wn
  );
}
function Un(e) {
  return e.kind === `invite`;
}
function Wn(e) {
  return e + 1;
}
function Gn(e) {
  return !e.isValid;
}
function Kn(e) {
  return new Map([...e].filter(qn));
}
function qn(e) {
  let [, t] = e;
  return t.kind !== `collaborator`;
}
function Jn(e) {
  return (
    e instanceof ie &&
    e.responseStatus === 404 &&
    e.errorKind !== `network` &&
    e.errorCode == null &&
    e.diagnosticError instanceof N &&
    e.diagnosticError.detail === `Not Found`
  );
}
var Yn, Xn, $;
function Zn() {
  return (Zn = e(() => {
    ((Yn = P()),
      W(),
      je(),
      M(),
      oe(),
      t(),
      I(),
      D(),
      E(),
      (Xn = b()),
      u(),
      r(),
      we(),
      v(),
      ce(),
      G(),
      g(),
      L(),
      h(),
      C(),
      s(),
      De(),
      Se(),
      pe(),
      He(),
      R(),
      ze(),
      Ke(),
      A(),
      jt(),
      Ye(),
      ut(),
      U(),
      Zt(),
      ft(),
      dn(),
      yn(),
      nt(),
      Ie(),
      Rn(),
      ht(),
      _t(),
      Bn(),
      ($ = T()));
  }))();
}
Zn();
export { Vn as LibraryShareDialogBody };
//# sourceMappingURL=dialog-6bfd945eeca6.js.map
