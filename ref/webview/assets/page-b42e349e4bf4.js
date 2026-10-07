import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  D$ as n,
  Ez as r,
  GJt as i,
  JT as a,
  JZ as o,
  KJt as s,
  ME as c,
  Nin as l,
  Oin as u,
  P$ as d,
  PE as f,
  Rin as p,
  XZ as m,
  Y5t as h,
  YT as g,
  ZZ as _,
  _7t as v,
  b7t as y,
  cfn as b,
  dYt as x,
  dkt as S,
  eln as C,
  f7t as w,
  i7t as T,
  jjt as E,
  kjt as D,
  lkt as O,
  m7t as k,
  mkt as A,
  n7t as j,
  okt as M,
  qZ as N,
  s7t as P,
  sfn as F,
  uYt as I,
  wz as L,
  y7t as R,
} from "./app-shared-122c56612a72.js";
import {
  $5t as z,
  $L as B,
  $qt as ee,
  B5t as te,
  BV as ne,
  Ck as re,
  D5t as V,
  Ek as ie,
  Fen as ae,
  G5t as H,
  Gen as oe,
  Hl as se,
  Ho as ce,
  Jen as U,
  Mqt as le,
  Nen as W,
  Pen as ue,
  Q5t as de,
  QL as fe,
  QV as pe,
  Qqt as me,
  RV as he,
  Ren as ge,
  UV as _e,
  Ul as ve,
  Ven as ye,
  Vo as be,
  WV as xe,
  Wen as Se,
  X$ as Ce,
  X9t as we,
  XV as Te,
  YV as Ee,
  Yen as De,
  Z$ as Oe,
  Z9t as ke,
  _l as Ae,
  a$ as je,
  b5t as Me,
  d$ as Ne,
  dH as G,
  dzt as Pe,
  fH as Fe,
  fzt as Ie,
  jqt as Le,
  lH as Re,
  s7t as ze,
  uH as Be,
  vl as Ve,
} from "./app-initial-69cd8dbddec5.js";
import { D as He, E as Ue, T as We, w as Ge } from "./preview-e82ba5bea81b.js";
import { n as Ke, t as qe } from "./editor-startup-4c7fdeeb8293.js";
import { n as Je, t as Ye } from "./new-space-dialog-8310b8e4eb98.js";
import { n as Xe, t as Ze } from "./denied-851d5fb5e0e9.js";
import { n as Qe, t as K } from "./loading-7b932bf0fc21.js";
import {
  a as $e,
  i as et,
  r as tt,
  t as nt,
} from "./checkpoint-preview-252aed08c834.js";
import { n as rt, t as it } from "./load-metrics-state-38aecad8acfa.js";
import { n as at, t as ot } from "./content-paint-marker-4b4a97eeb368.js";
import { i as st, n as ct, r as lt, t as ut } from "./editor-40da2737fe7f.js";
import { a as dt, i as ft, r as q } from "./pending-c156b39cd1d3.js";
import { r as pt, t as mt } from "./presentation-9e74850b0c36.js";
import { n as ht, t as gt } from "./layout-45c9d53bb692.js";
function _t(e) {
  let n = (0, St.c)(66),
    { pageId: r } = e,
    a = k(i),
    o = p(),
    s = j(),
    u = T(),
    d = v(te, r),
    f = g(),
    m = R(Pe),
    h = R(Fe),
    _,
    y,
    b,
    x,
    S,
    C,
    w,
    E,
    D,
    O;
  if (
    n[0] !== d ||
    n[1] !== m ||
    n[2] !== o ||
    n[3] !== f ||
    n[4] !== s ||
    n[5] !== r ||
    n[6] !== a ||
    n[7] !== h
  ) {
    O = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e;
      (n[18] === r
        ? (e = n[19])
        : ((e = (e) => e.localPageId === r), (n[18] = r), (n[19] = e)),
        (x = h.find(e)));
      let i = x?.space?.spaceId ?? d?.space?.serverSpaceId;
      if (d != null && d.status !== `error` && d.space?.response != null) {
        let e = `/spaces/${d.space.response.id}`,
          r;
        n[20] !== d.space.response.id || n[21] !== s.state
          ? ((r = { ...s.state, createdSpaceId: d.space.response.id }),
            (n[20] = d.space.response.id),
            (n[21] = s.state),
            (n[22] = r))
          : (r = n[22]);
        let i;
        (n[23] !== r || n[24] !== e
          ? ((i = (0, J.jsx)(t, { to: e, replace: !0, state: r })),
            (n[23] = r),
            (n[24] = e),
            (n[25] = i))
          : (i = n[25]),
          (O = i));
        break bb0;
      }
      if (d?.space == null && x == null) {
        if (!f || !m) {
          let e;
          (n[26] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, J.jsx)(K, {})), (n[26] = e))
            : (e = n[26]),
            (O = e));
          break bb0;
        }
        let e;
        (n[27] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, J.jsx)(t, { to: `/space`, replace: !0 })), (n[27] = e))
          : (e = n[27]),
          (O = e));
        break bb0;
      }
      if (d?.status === `creating` || d?.status === `created`) {
        O = (0, J.jsx)(K, {
          name: d.space?.name ?? x?.name,
          appearance: x?.appearance ?? d.space?.appearance,
        });
        break bb0;
      }
      let u;
      (n[28] !== d || n[29] !== r || n[30] !== a
        ? ((u = () => {
            if (d?.status === `error`) {
              d.retry().catch(xt);
              return;
            }
            let e = a.get(Fe).find((e) => e.localPageId === r);
            e?.space != null &&
              ne(a, { name: e.name, resume: e, createSpace: bt });
          }),
          (n[28] = d),
          (n[29] = r),
          (n[30] = a),
          (n[31] = u))
        : (u = n[31]),
        (b = u),
        (y = d == null && x?.space == null),
        (_ = Le),
        (D =
          i == null
            ? (0, J.jsx)(l, {
                id: `space.teamHome.creationError`,
                defaultMessage: `Could not finish creating space`,
                description: `Space creation or root Page initialization failed; the same Space can be retried. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
              })
            : (0, J.jsx)(l, {
                id: `space.teamHome.setupError`,
                defaultMessage: `Space setup needs attention`,
                description: `The Space exists but its initial setup has not finished. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
              })),
        n[32] === y
          ? (S = n[33])
          : ((S = y
              ? (0, J.jsx)(l, {
                  id: `space.teamHome.creationOutcomeUnknown`,
                  defaultMessage: `We could not confirm whether this space was created. Check your spaces before creating another one`,
                  description: `A reloaded Space creation has no server ID, so creating again could make a duplicate. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                })
              : null),
            (n[32] = y),
            (n[33] = S)),
        (C =
          !y &&
          i != null &&
          (0, J.jsx)(l, {
            id: `space.teamHome.setupIncomplete`,
            defaultMessage: `Your space was created, but setup hasn't finished. Check your connection and try again to continue with the same space`,
            description: `Retry resumes setup on the existing Space without creating a duplicate; its initial page may still be saving. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          })),
        (w =
          !y &&
          i == null &&
          (0, J.jsx)(l, {
            id: `space.teamHome.creationRetry`,
            defaultMessage: `Check your connection and try again`,
            description: `Recovery guidance when the initial Space creation request fails`,
          })),
        (E =
          x != null &&
          x.invitations.length > 0 &&
          (0, J.jsx)(`ul`, {
            children: x.invitations.map((e) =>
              (0, J.jsx)(
                `li`,
                {
                  children:
                    e.status === `shared`
                      ? (0, J.jsx)(l, {
                          id: `space.teamHome.invitationShared`,
                          defaultMessage: `Shared with {name}`,
                          description: `A Space invitation verified by the server's sharing roster`,
                          values: { name: e.label },
                        })
                      : (0, J.jsxs)(J.Fragment, {
                          children: [
                            (0, J.jsx)(l, {
                              id: `space.teamHome.invitationUnconfirmed`,
                              defaultMessage: `Not confirmed: {name}`,
                              description: `The selected person's or team's Space invitation has not been verified`,
                              values: { name: e.label },
                            }),
                            (0, J.jsx)(c, {
                              color: `ghost`,
                              "aria-label": o.formatMessage(
                                {
                                  id: `space.teamHome.removeUnconfirmedInvitation`,
                                  defaultMessage: `Remove invitation for {name}`,
                                  description: `Remove an unconfirmed recipient from unfinished Space setup without revoking any existing access`,
                                },
                                { name: e.label },
                              ),
                              onClick: () =>
                                G(a, {
                                  ...x,
                                  invitations: x.invitations.filter(
                                    (t) => t !== e,
                                  ),
                                }),
                              children: (0, J.jsx)(l, {
                                id: `space.teamHome.removeInvitation`,
                                defaultMessage: `Remove`,
                                description: `Remove an unconfirmed invitation from unfinished Space setup`,
                              }),
                            }),
                          ],
                        }),
                },
                _e(e.recipient),
              ),
            ),
          })));
    }
    ((n[0] = d),
      (n[1] = m),
      (n[2] = o),
      (n[3] = f),
      (n[4] = s),
      (n[5] = r),
      (n[6] = a),
      (n[7] = h),
      (n[8] = _),
      (n[9] = y),
      (n[10] = b),
      (n[11] = x),
      (n[12] = S),
      (n[13] = C),
      (n[14] = w),
      (n[15] = E),
      (n[16] = D),
      (n[17] = O));
  } else
    ((_ = n[8]),
      (y = n[9]),
      (b = n[10]),
      (x = n[11]),
      (S = n[12]),
      (C = n[13]),
      (w = n[14]),
      (E = n[15]),
      (D = n[16]),
      (O = n[17]));
  if (O !== Symbol.for(`react.early_return_sentinel`)) return O;
  let A;
  n[34] !== S || n[35] !== C || n[36] !== w || n[37] !== E
    ? ((A = (0, J.jsxs)(J.Fragment, { children: [S, C, w, E] })),
      (n[34] = S),
      (n[35] = C),
      (n[36] = w),
      (n[37] = E),
      (n[38] = A))
    : (A = n[38]);
  let M;
  n[39] !== y || n[40] !== b
    ? ((M =
        !y &&
        (0, J.jsx)(c, {
          color: `secondary`,
          onClick: b,
          children: (0, J.jsx)(l, {
            id: `codex.space.page.retry`,
            defaultMessage: `Try again`,
            description: `Button that retries loading shared Pages after a failure`,
          }),
        })),
      (n[39] = y),
      (n[40] = b),
      (n[41] = M))
    : (M = n[41]);
  let N;
  n[42] !== r || n[43] !== b || n[44] !== a || n[45] !== x
    ? ((N =
        x?.space != null &&
        x.appearance != null &&
        (0, J.jsx)(c, {
          color: `secondary`,
          onClick: () => {
            (G(a, { ...x, appearance: void 0 }),
              a.set(ye, x.accountId, (e) =>
                e.map((e) =>
                  e.localPageId === r && e.space != null
                    ? { ...e, space: { ...e.space, appearance: void 0 } }
                    : e,
                ),
              ),
              b());
          },
          children: (0, J.jsx)(l, {
            id: `space.teamHome.continueWithoutAppearance`,
            defaultMessage: `Continue without custom icon`,
            description: `Continue setting up an existing Space without saving the optional icon and color chosen during creation`,
          }),
        })),
      (n[42] = r),
      (n[43] = b),
      (n[44] = a),
      (n[45] = x),
      (n[46] = N))
    : (N = n[46]);
  let P;
  n[47] !== b || n[48] !== a || n[49] !== x
    ? ((P =
        x?.space != null &&
        x.invitations.some(yt) &&
        (0, J.jsx)(c, {
          color: `secondary`,
          onClick: () => {
            (G(a, { ...x, invitations: x.invitations.filter(vt) }), b());
          },
          children: (0, J.jsx)(l, {
            id: `space.teamHome.continueWithoutInvitations`,
            defaultMessage: `Continue without remaining invitations`,
            description: `Continue initializing the existing Space while removing unconfirmed invitations from its setup`,
          }),
        })),
      (n[47] = b),
      (n[48] = a),
      (n[49] = x),
      (n[50] = P))
    : (P = n[50]);
  let F;
  n[51] !== u || n[52] !== y || n[53] !== r || n[54] !== a
    ? ((F =
        y &&
        (0, J.jsx)(c, {
          color: `secondary`,
          onClick: () => {
            (Re(a, r), u(`/space`, { replace: !0 }));
          },
          children: (0, J.jsx)(l, {
            id: `space.teamHome.dismissUnknownSetup`,
            defaultMessage: `Dismiss and view spaces`,
            description: `Forget an incomplete local setup record without deleting any server Space, then return to Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          }),
        })),
      (n[51] = u),
      (n[52] = y),
      (n[53] = r),
      (n[54] = a),
      (n[55] = F))
    : (F = n[55]);
  let I;
  n[56] !== N || n[57] !== P || n[58] !== F || n[59] !== M
    ? ((I = (0, J.jsxs)(J.Fragment, { children: [M, N, P, F] })),
      (n[56] = N),
      (n[57] = P),
      (n[58] = F),
      (n[59] = M),
      (n[60] = I))
    : (I = n[60]);
  let L;
  return (
    n[61] !== _ || n[62] !== I || n[63] !== D || n[64] !== A
      ? ((L = (0, J.jsx)(_, { title: D, description: A, actions: I })),
        (n[61] = _),
        (n[62] = I),
        (n[63] = D),
        (n[64] = A),
        (n[65] = L))
      : (L = n[65]),
    L
  );
}
function vt(e) {
  return e.status === `shared`;
}
function yt(e) {
  return e.status !== `shared`;
}
function bt() {
  throw Error(`space_setup_requires_existing_space`);
}
function xt() {}
var St, J;
function Y() {
  return (Y = e(() => {
    ((St = F()),
      w(),
      u(),
      h(),
      f(),
      le(),
      xe(),
      V(),
      Qe(),
      s(),
      Ie(),
      a(),
      he(),
      Be(),
      ge(),
      (J = C()));
  }))();
}
function Ct(e) {
  let t = (0, Tt.c)(5),
    {
      children: n,
      fallback: r,
      pageReadStartedAt: a,
      space: o,
      takeInitialBootstrap: s,
    } = e,
    c = k(i),
    l;
  t[0] !== a || t[1] !== c || t[2] !== o || t[3] !== s
    ? ((l = () => {
        let e = W(o),
          t = c.get(U),
          n = c.get(O),
          r = c.get(S).accountUserId,
          i = o.root_page_id,
          l = c.queryClient.getQueryState(c.query.getOptions(H, i).queryKey),
          u =
            a != null &&
            (l?.fetchStatus === `fetching` ||
              ((l?.dataUpdatedAt ?? 0) >= Math.floor(a) &&
                W({ ...o, root_page_metadata: l?.data?.metadata }) != null));
        if (
          o.backing_type !== `drive` ||
          o.deleted_at != null ||
          (e == null && !u) ||
          t == null ||
          n == null ||
          r == null ||
          !c.get(oe)
        )
          return Et;
        let d = { accountId: t, userId: n, accountUserId: r },
          f = !1,
          p = !1,
          m = !1;
        return {
          getSnapshot: () => f,
          subscribe: (a) => {
            if (
              c.get(U) !== t ||
              c.get(O) !== n ||
              c.get(S).accountUserId !== r
            )
              return wt;
            (c.set(z, i, d),
              (p ||=
                (e != null &&
                  (c.query.cancel(H, i, { exact: !0 }),
                  c.query.setData(H, i, (t) =>
                    t != null &&
                    t.metadata.document_type === e.document_type &&
                    W({ ...o, root_page_metadata: t.metadata }) != null
                      ? { ...t, metadata: e }
                      : { metadata: e },
                  )),
                !0)));
            let l = s?.(i),
              u =
                e == null || (l == null && !m)
                  ? void 0
                  : je({
                      scope: c,
                      pageId: i,
                      initialBootstrap: l,
                      pageViewReportingEnabled: !1,
                    });
            u != null &&
              e != null &&
              ((m = !0),
              u.session.applyMetadata(e),
              u.session.start(qe(e.access, `content`)));
            let h = De(c, t, n, r),
              g = () => {
                ((f = !1), c.set(z, i, (e) => (e === d ? null : e)));
              },
              _ = () => {
                (g(), Me(c, i, t), a());
              };
            return (
              h.signal.addEventListener(`abort`, _, { once: !0 }),
              (f = !0),
              a(),
              () => {
                (h.signal.removeEventListener(`abort`, _),
                  h.stop(),
                  g(),
                  queueMicrotask(() => u?.release()));
              }
            );
          },
        };
      }),
      (t[0] = a),
      (t[1] = c),
      (t[2] = o),
      (t[3] = s),
      (t[4] = l))
    : (l = t[4]);
  let [u] = (0, X.useState)(l);
  return (0, X.useSyncExternalStore)(u.subscribe, u.getSnapshot, u.getSnapshot)
    ? n
    : r;
}
function wt() {}
var Tt, X, Et;
function Dt() {
  return (Dt = e(() => {
    ((Tt = F()),
      w(),
      (X = b()),
      A(),
      Se(),
      Ke(),
      Ne(),
      ue(),
      V(),
      s(),
      (Et = { subscribe: () => () => {}, getSnapshot: () => !0 }));
  }))();
}
function Ot(e) {
  let t = (0, Z.c)(11),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ spaceId: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = R(U),
    a = R(O),
    o = R(M),
    { spaceId: s } = P(),
    c = n ?? s;
  if (i == null) {
    let e;
    return (
      t[3] === c
        ? (e = t[4])
        : ((e = c == null ? (0, $.jsx)(K, {}) : (0, $.jsx)(q, {})),
          (t[3] = c),
          (t[4] = e)),
      e
    );
  }
  let l;
  return (
    t[5] !== i || t[6] !== o || t[7] !== c || t[8] !== r || t[9] !== a
      ? ((l =
          c == null
            ? (0, $.jsx)(Ft, {}, `${a}:${i}:${o}`)
            : (0, $.jsx)(kt, { ...r, spaceId: c }, `${a}:${i}:${o}:${c}`)),
        (t[5] = i),
        (t[6] = o),
        (t[7] = c),
        (t[8] = r),
        (t[9] = a),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
function kt(e) {
  let t = (0, Z.c)(50),
    r,
    i;
  t[0] === e
    ? ((r = t[1]), (i = t[2]))
    : (({ spaceId: r, ...i } = e), (t[0] = e), (t[1] = r), (t[2] = i));
  let a = k(n),
    o = i.panelTabId,
    s = T(),
    u = R(U),
    d = R(O),
    [f] = (0, Q.useState)(At),
    p;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = { enabled: !1 }), (t[3] = p))
    : (p = t[3]);
  let { data: m } = v(de, r, p),
    h;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = { enabled: !1 }), (t[4] = h))
    : (h = t[4]);
  let { data: g } = R(ze, h),
    _ = v(pe, r),
    y;
  t[5] !== u ||
  t[6] !== f ||
  t[7] !== m ||
  t[8] !== g?.items ||
  t[9] !== a ||
  t[10] !== r ||
  t[11] !== d
    ? ((y = async (e) => {
        let { signal: t, queryKey: n } = e,
          i =
            m != null ||
            g?.items.some((e) => e.id === r) ||
            a.queryClient.getQueryData(n) != null,
          o = await Ee(a, r, {
            accountId: u,
            userId: d,
            signal: t,
            originQueryKey: n,
            onRootPageRealtimeBootstrap:
              f.hasRequested() || i ? void 0 : f.receive,
          });
        return (f.complete(), o);
      }),
      (t[5] = u),
      (t[6] = f),
      (t[7] = m),
      (t[8] = g?.items),
      (t[9] = a),
      (t[10] = r),
      (t[11] = d),
      (t[12] = y))
    : (y = t[12]);
  let b;
  t[13] !== _ || t[14] !== y
    ? ((b = { ..._, staleTime: _.staleTime, queryFn: y }),
      (t[13] = _),
      (t[14] = y),
      (t[15] = b))
    : (b = t[15]);
  let {
      data: S,
      isError: C,
      error: w,
      errorUpdatedAt: E,
      isFetchedAfterMount: A,
      refetch: j,
    } = x(b),
    [M, N] = (0, Q.useState)(S?.backing_type);
  S != null && M !== S.backing_type && N(S.backing_type);
  let P, F;
  if (
    (t[16] !== w || t[17] !== C || t[18] !== o || t[19] !== a
      ? ((P = () =>
          rt(a, o, (e) => {
            C &&
              e.finishPending(
                `failure`,
                w instanceof D && [403, 404, 410].includes(w.status)
                  ? `access_denied`
                  : `page_unavailable`,
              );
          })),
        (F = [a, o, C, w]),
        (t[16] = w),
        (t[17] = C),
        (t[18] = o),
        (t[19] = a),
        (t[20] = P),
        (t[21] = F))
      : ((P = t[20]), (F = t[21])),
    (0, Q.useLayoutEffect)(P, F),
    w instanceof D && [403, 404, 410].includes(w.status))
  ) {
    let e = i.onOpenPage == null,
      n;
    t[22] === r
      ? (n = t[23])
      : ((n = { kind: `space`, id: r }), (t[22] = r), (t[23] = n));
    let a = M == null ? void 0 : M === `drive`,
      o;
    t[24] === j
      ? (o = t[25])
      : ((o = () => void j()), (t[24] = j), (t[25] = o));
    let s;
    return (
      t[26] !== E || t[27] !== o || t[28] !== e || t[29] !== n || t[30] !== a
        ? ((s = (0, $.jsx)(
            Ze,
            { recoverWorkspace: e, target: n, canRequestAccess: a, onRetry: o },
            E,
          )),
          (t[26] = E),
          (t[27] = o),
          (t[28] = e),
          (t[29] = n),
          (t[30] = a),
          (t[31] = s))
        : (s = t[31]),
      s
    );
  }
  if (C) {
    let e;
    t[32] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(l, {
          id: `codex.space.openError`,
          defaultMessage: `Could not open space`,
          description: `Error shown when the current account cannot load a Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
        })),
        (t[32] = e))
      : (e = t[32]);
    let n;
    t[33] === j
      ? (n = t[34])
      : ((n = () => void j()), (t[33] = j), (t[34] = n));
    let r;
    t[35] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, $.jsx)(l, {
          id: `codex.space.page.retry`,
          defaultMessage: `Try again`,
          description: `Button that retries loading shared Pages after a failure`,
        })),
        (t[35] = r))
      : (r = t[35]);
    let i;
    return (
      t[36] === n
        ? (i = t[37])
        : ((i = (0, $.jsx)(Le, {
            title: e,
            actions: (0, $.jsx)(c, {
              color: `secondary`,
              onClick: n,
              children: r,
            }),
          })),
          (t[36] = n),
          (t[37] = i)),
      i
    );
  }
  let I;
  if (t[38] !== m || t[39] !== g?.items || t[40] !== r || t[41] !== S) {
    let e = g?.items.find((e) => e.id === r),
      n = S ?? m;
    ((I = n == null ? e : ae(n, e)),
      (t[38] = m),
      (t[39] = g?.items),
      (t[40] = r),
      (t[41] = S),
      (t[42] = I));
  } else I = t[42];
  let L = I;
  if (L == null) {
    let e;
    return (
      t[43] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(q, {})), (t[43] = e))
        : (e = t[43]),
      e
    );
  }
  let z = A ? S : void 0,
    B;
  return (
    t[44] !== f.take || t[45] !== s || t[46] !== L || t[47] !== z || t[48] !== i
      ? ((B = (0, $.jsx)(jt, {
          ...i,
          navigate: s,
          space: L,
          authorizedSpace: z,
          takeInitialBootstrap: f.take,
        })),
        (t[44] = f.take),
        (t[45] = s),
        (t[46] = L),
        (t[47] = z),
        (t[48] = i),
        (t[49] = B))
      : (B = t[49]),
    B
  );
}
function At() {
  let e,
    t = !1;
  return {
    hasRequested: () => t,
    complete: () => {
      t = !0;
    },
    receive: (t, n) => {
      e = { pageId: t, bootstrap: n };
    },
    take: (t) => {
      let n = e;
      return ((e = void 0), n?.pageId === t ? n.bootstrap : void 0);
    },
  };
}
function jt(e) {
  let t = (0, Z.c)(30),
    {
      navigate: n,
      space: r,
      authorizedSpace: i,
      takeInitialBootstrap: a,
      blockNavigationKey: s,
      isActive: c,
      pageOptions: l,
      onOpenPage: u,
      onTitleFocused: d,
      panelTarget: f,
      panelTabId: p,
    } = e,
    m = j();
  ke.bindSpaceRoot(r.id, r.root_page_id);
  let h;
  t[0] !== m || t[1] !== u || t[2] !== r.root_page_id
    ? ((h = u == null ? o(`page://${r.root_page_id}${m.hash}`) : null),
      (t[0] = m),
      (t[1] = u),
      (t[2] = r.root_page_id),
      (t[3] = h))
    : (h = t[3]);
  let g = h,
    v;
  t[4] !== c || t[5] !== u || t[6] !== f || t[7] !== r.root_page_id
    ? ((v =
        u == null
          ? { pageId: r.root_page_id, surface: `route` }
          : {
              pageId: r.root_page_id,
              surface: `side-panel`,
              onOpenPage: u,
              panelTarget: f ?? null,
              isActive: c ?? !0,
            }),
      (t[4] = c),
      (t[5] = u),
      (t[6] = f),
      (t[7] = r.root_page_id),
      (t[8] = v))
    : (v = t[8]);
  let y = v,
    b = u != null,
    x;
  t[9] !== s ||
  t[10] !== y ||
  t[11] !== m ||
  t[12] !== n ||
  t[13] !== u ||
  t[14] !== d ||
  t[15] !== l?.blockId ||
  t[16] !== l?.focusTitle ||
  t[17] !== l?.navigationTarget ||
  t[18] !== l?.pagePreview ||
  t[19] !== p ||
  t[20] !== g ||
  t[21] !== r
    ? ((x = (e) => {
        let t = (t) =>
          (0, $.jsx)(Q.Suspense, {
            fallback: e,
            children: (0, $.jsx)(
              ut,
              {
                explorer: t ?? void 0,
                panelTabId: p,
                ...y,
                blockId:
                  g?.kind === `page`
                    ? (g.blockId ?? (m.state?.scrollPageToTop ? null : void 0))
                    : l?.blockId,
                blockNavigationKey: u == null ? m.key : s,
                focusTitle: u == null ? m.state?.focusPageTitle : l?.focusTitle,
                pagePreview: l?.pagePreview,
                loadingFallback: e,
                navigationTarget:
                  u == null ? _(m.search, m.key) : l?.navigationTarget,
                onTitleFocused:
                  u == null
                    ? () => {
                        n(m, {
                          replace: !0,
                          state: {
                            ...m.state,
                            focusPageTitle: !1,
                            scrollPageToTop: !1,
                          },
                        });
                      }
                    : d,
                space: r.backing_type === `drive` ? r : void 0,
              },
              r.root_page_id,
            ),
          });
        return u == null || p != null
          ? (0, $.jsx)(gt, {
              pageId: r.root_page_id,
              tabId: u == null ? void 0 : p,
              children: t,
            })
          : t(null);
      }),
      (t[9] = s),
      (t[10] = y),
      (t[11] = m),
      (t[12] = n),
      (t[13] = u),
      (t[14] = d),
      (t[15] = l?.blockId),
      (t[16] = l?.focusTitle),
      (t[17] = l?.navigationTarget),
      (t[18] = l?.pagePreview),
      (t[19] = p),
      (t[20] = g),
      (t[21] = r),
      (t[22] = x))
    : (x = t[22]);
  let S;
  return (
    t[23] !== i ||
    t[24] !== p ||
    t[25] !== r ||
    t[26] !== b ||
    t[27] !== x ||
    t[28] !== a
      ? ((S = (0, $.jsx)(
          Mt,
          {
            authorizedSpace: i,
            space: r,
            takeInitialBootstrap: a,
            panelTabId: p,
            embedded: b,
            children: x,
          },
          r.root_page_id,
        )),
        (t[23] = i),
        (t[24] = p),
        (t[25] = r),
        (t[26] = b),
        (t[27] = x),
        (t[28] = a),
        (t[29] = S))
      : (S = t[29]),
    S
  );
}
function Mt(e) {
  let t = (0, Z.c)(19),
    {
      authorizedSpace: n,
      children: i,
      space: a,
      takeInitialBootstrap: o,
      embedded: s,
      panelTabId: c,
    } = e,
    l = s !== void 0 && s,
    [u] = (0, Q.useState)(Date.now),
    d;
  if (t[0] !== a) {
    let e = W(a);
    ((d = e == null ? void 0 : r(e)), (t[0] = a), (t[1] = d));
  } else d = t[1];
  let f = d,
    p = n != null,
    m;
  t[2] !== a || t[3] !== p
    ? ((m = { space: a, authorized: p }), (t[2] = a), (t[3] = p), (t[4] = m))
    : (m = t[4]);
  let h;
  t[5] !== n ||
  t[6] !== i ||
  t[7] !== f ||
  t[8] !== l ||
  t[9] !== u ||
  t[10] !== c ||
  t[11] !== a ||
  t[12] !== o
    ? ((h = (e) => {
        let { session: t, canPreview: r } = e,
          s;
        return (
          (s =
            f != null && f !== `page` && f !== `unsupported`
              ? (0, $.jsx)(me, {})
              : t != null && r
                ? (0, $.jsx)(Nt, {
                    pageId: a.root_page_id,
                    session: t,
                    embedded: l,
                    panelTabId: c,
                    space: a,
                  })
                : (0, $.jsx)(q, {})),
          n == null
            ? s
            : i == null
              ? null
              : (0, $.jsx)(Ct, {
                  fallback: s,
                  pageReadStartedAt: u,
                  space: n,
                  takeInitialBootstrap: o,
                  children: i(s),
                })
        );
      }),
      (t[5] = n),
      (t[6] = i),
      (t[7] = f),
      (t[8] = l),
      (t[9] = u),
      (t[10] = c),
      (t[11] = a),
      (t[12] = o),
      (t[13] = h))
    : (h = t[13]);
  let g;
  return (
    t[14] !== u || t[15] !== a.root_page_id || t[16] !== m || t[17] !== h
      ? ((g = (0, $.jsx)(lt, {
          pageId: a.root_page_id,
          openedAtMs: u,
          spaceEntry: m,
          children: h,
        })),
        (t[14] = u),
        (t[15] = a.root_page_id),
        (t[16] = m),
        (t[17] = h),
        (t[18] = g))
      : (g = t[18]),
    g
  );
}
function Nt(e) {
  let t = (0, Z.c)(46),
    { pageId: n, session: r, embedded: i, panelTabId: a, space: o } = e,
    s = p(),
    c = (0, Q.useId)(),
    l;
  t[0] === c ? (l = t[1]) : ((l = () => new Ge(c)), (t[0] = c), (t[1] = l));
  let [u] = (0, Q.useState)(l),
    [d] = (0, Q.useState)(Pt),
    f = (0, Q.useSyncExternalStore)(r.subscribe, r.getSnapshot, r.getSnapshot),
    m = f.hasCanonicalDocument ? f.remoteDocumentRevision : 0,
    h;
  t[2] !== r.document || t[3] !== m
    ? ((h = ce(r.document, void 0, m, !0)),
      (t[2] = r.document),
      (t[3] = m),
      (t[4] = h))
    : (h = t[4]);
  let g = h;
  if (g == null) {
    let e;
    return (
      t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(q, {})), (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  let _ = g.kind === `complete` ? g.document : g,
    v;
  t[6] !== i ||
  t[7] !== n ||
  t[8] !== a ||
  t[9] !== f.previewSource ||
  t[10] !== f.remoteDocumentRevision
    ? ((v =
        (!i || a != null) &&
        (0, $.jsx)(y, {
          scope: re,
          value: { tabId: null, pageId: n, accountId: null },
          children: (0, $.jsx)(ot, {
            pageId: n,
            panelTabId: a,
            synchronized: !1,
            previewSource: f.previewSource,
            contentRevision: f.remoteDocumentRevision,
          }),
        })),
      (t[6] = i),
      (t[7] = n),
      (t[8] = a),
      (t[9] = f.previewSource),
      (t[10] = f.remoteDocumentRevision),
      (t[11] = v))
    : (v = t[11]);
  let b;
  t[12] !== i || t[13] !== n || t[14] !== _.units || t[15] !== r
    ? ((b = (0, $.jsx)(fe, {
        requireVisibleAtPaint: !0,
        onPaint: () => {
          (r.recordRenderedFrame(et(_.units).trim() !== ``, !1),
            i || ke.get(n)?.paintOpportunity());
        },
      })),
      (t[12] = i),
      (t[13] = n),
      (t[14] = _.units),
      (t[15] = r),
      (t[16] = b))
    : (b = t[16]);
  let x;
  t[17] !== n || t[18] !== _.title || t[19] !== o
    ? ((x = (0, $.jsx)(ft, { pageId: n, space: o, title: _.title })),
      (t[17] = n),
      (t[18] = _.title),
      (t[19] = o),
      (t[20] = x))
    : (x = t[20]);
  let S;
  t[21] === u
    ? (S = t[22])
    : ((S = (0, $.jsx)(Ue, { editable: !1, registry: u })),
      (t[21] = u),
      (t[22] = S));
  let C;
  t[23] === s
    ? (C = t[24])
    : ((C = s.formatMessage({
        id: `codex.space.page.editorPreviewLabel`,
        defaultMessage: `Page document preview`,
        description: `Accessible label for the temporary read-only preview shown while a large Page prepares its full editor`,
      })),
      (t[23] = s),
      (t[24] = C));
  let w;
  t[25] === s.formatMessage
    ? (w = t[26])
    : ((w = Ce(s.formatMessage)), (t[25] = s.formatMessage), (t[26] = w));
  let T;
  t[27] !== u || t[28] !== d || t[29] !== _.units || t[30] !== C || t[31] !== w
    ? ((T = (0, $.jsx)(nt, {
        ariaLabel: C,
        checkboxes: u,
        markdown: w,
        mentionIcons: d,
        units: _.units,
      })),
      (t[27] = u),
      (t[28] = d),
      (t[29] = _.units),
      (t[30] = C),
      (t[31] = w),
      (t[32] = T))
    : (T = t[32]);
  let E;
  t[33] === d
    ? (E = t[34])
    : ((E = (0, $.jsx)(Ae, { registry: d })), (t[33] = d), (t[34] = E));
  let D;
  t[35] !== T || t[36] !== E || t[37] !== S
    ? ((D = (0, $.jsxs)(`div`, {
        className: `relative`,
        "data-page-document-selection": !0,
        children: [S, T, E],
      })),
      (t[35] = T),
      (t[36] = E),
      (t[37] = S),
      (t[38] = D))
    : (D = t[38]);
  let O;
  t[39] !== D || t[40] !== x
    ? ((O = (0, $.jsx)(mt, { heading: x, children: D })),
      (t[39] = D),
      (t[40] = x),
      (t[41] = O))
    : (O = t[41]);
  let k;
  return (
    t[42] !== O || t[43] !== v || t[44] !== b
      ? ((k = (0, $.jsxs)(`div`, {
          className: `min-h-0 flex-1 scrollbar-stable overflow-y-auto`,
          children: [v, b, O],
        })),
        (t[42] = O),
        (t[43] = v),
        (t[44] = b),
        (t[45] = k))
      : (k = t[45]),
    k
  );
}
function Pt() {
  return new se();
}
function Ft() {
  let e = (0, Z.c)(6),
    t = T(),
    n = j(),
    r;
  e[0] === n.search
    ? (r = e[1])
    : ((r = new URLSearchParams(n.search).get(`creation`)),
      (e[0] = n.search),
      (e[1] = r));
  let i = r;
  if (i != null) {
    let t;
    return (
      e[2] === i
        ? (t = e[3])
        : ((t = (0, $.jsx)(_t, { pageId: i })), (e[2] = i), (e[3] = t)),
      t
    );
  }
  let a;
  return (
    e[4] === t
      ? (a = e[5])
      : ((a = (0, $.jsx)(Ye, {
          onClose: (e) => {
            e === `cancel` && t(`/space`);
          },
        })),
        (e[4] = t),
        (e[5] = a)),
    a
  );
}
var Z, Q, $;
function It() {
  return (It = e(() => {
    ((Z = F()),
      I(),
      w(),
      m(),
      N(),
      (Q = b()),
      u(),
      h(),
      A(),
      f(),
      le(),
      ee(),
      Ve(),
      ve(),
      Xe(),
      Je(),
      Y(),
      He(),
      We(),
      tt(),
      $e(),
      be(),
      at(),
      L(),
      ct(),
      dt(),
      st(),
      Oe(),
      pt(),
      ht(),
      we(),
      ie(),
      it(),
      ue(),
      V(),
      Qe(),
      B(),
      d(),
      E(),
      Dt(),
      Te(),
      ($ = C()));
  }))();
}
export { It as n, Ot as t };
//# sourceMappingURL=page-b42e349e4bf4.js.map
