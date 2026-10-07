import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $k as n,
  A5 as r,
  BS as i,
  Bvt as a,
  Cat as o,
  Din as s,
  Ejt as c,
  FG as l,
  FUt as u,
  GDt as d,
  GJt as f,
  Gjt as p,
  Gm as m,
  Gvt as h,
  HMt as g,
  HUt as _,
  Hcn as v,
  Idt as y,
  KJt as b,
  KS as x,
  LE as S,
  LGt as C,
  MKt as w,
  N3 as T,
  Nin as E,
  Oin as D,
  PG as O,
  Pdt as k,
  QJt as A,
  QT as j,
  RE as M,
  RGt as N,
  Rin as P,
  Sat as ee,
  UPt as te,
  Ucn as ne,
  VDt as re,
  VS as ie,
  W8 as F,
  WDt as ae,
  WMt as oe,
  Wjt as se,
  Wm as I,
  XJt as ce,
  XT as le,
  YPt as ue,
  YS as de,
  ZJt as fe,
  ZRt as L,
  _7t as pe,
  _Yt as me,
  cfn as he,
  dYt as ge,
  eA as _e,
  eln as ve,
  f7t as R,
  fOt as ye,
  gC as be,
  gYt as xe,
  gsn as Se,
  iOt as Ce,
  kdn as we,
  kjt as z,
  m7t as Te,
  mC as Ee,
  nWt as De,
  o9t as Oe,
  qin as ke,
  sYt as Ae,
  sfn as je,
  u9t as Me,
  uYt as Ne,
  udn as Pe,
  vtt as B,
  y7t as Fe,
  zGt as Ie,
} from "./app-shared-122c56612a72.js";
import {
  $R as V,
  B0t as Le,
  BR as Re,
  GFn as ze,
  GR as Be,
  Jvt as Ve,
  WR as He,
  Xln as Ue,
  ZR as We,
  Zln as Ge,
  _Ht as Ke,
  az as qe,
  dN as H,
  eyn as Je,
  ez as U,
  fN as Ye,
  gHt as Xe,
  gyt as Ze,
  gz as Qe,
  hyt as W,
  hz as $e,
  iz as et,
  nZt as tt,
  nz as nt,
  q0t as rt,
  qFn as it,
  qvt as at,
  rz as ot,
  tZt as st,
  tyn as ct,
  tz as lt,
  zR as ut,
} from "./app-initial-69cd8dbddec5.js";
import { n as dt, o as ft } from "./appgen-access-e71011dbf77a.js";
import {
  a as pt,
  i as mt,
  n as ht,
  o as gt,
  r as G,
} from "./sites-share-query-fa046e369814.js";
import {
  n as _t,
  r as vt,
  t as yt,
} from "./workspace-team-recipient-suggestions-84253aeb11f2.js";
import { n as bt, t as xt } from "./profile-avatar-b44e1907dc25.js";
import { n as St, r as Ct, t as wt } from "./pin-analytics-65b5da507dbc.js";
import {
  a as Tt,
  i as Et,
  n as Dt,
  r as Ot,
} from "./use-workspace-users-ee9dc4da333e.js";
import { n as kt, t as At } from "./access-list-6a543ca3a14f.js";
import { n as jt, t as Mt } from "./dialog-shell-a08fd04a0163.js";
import { n as Nt, t as Pt } from "./dialog-utils-21c4d759328d.js";
import { n as Ft, t as It } from "./team-avatar-fef5b0ac6318.js";
import { n as Lt, t as Rt } from "./group-avatar-670c39d0fc63.js";
import { n as zt, t as Bt } from "./link-copied-toast-6adfe4dfed19.js";
import { n as Vt, t as Ht } from "./modal-footer-c48180e4f58a.js";
import { n as Ut, t as Wt } from "./modal-permission-dropdown-954b1f549c6b.js";
function Gt(e, t, n) {
  return Ae({
    queryKey: [`profile`, `pins`, t, e],
    queryFn:
      !n || e == null || t == null
        ? Me
        : ({ signal: t }) =>
            a.safeGet(`/profiles/me/page/pins`, {
              signal: t,
              additionalHeaders: { "ChatGPT-Account-ID": e },
              expectedErrorStatuses: [403, 404],
            }),
    staleTime: se.ONE_MINUTE,
    refetchOnMount: `always`,
    retry: !1,
  });
}
function Kt({
  scope: e,
  accountId: t,
  userId: n,
  queryClient: r,
  artifact: i,
  pins: o,
}) {
  let { queryKey: s } = Gt(t, n, !0),
    c = o?.pins?.items?.find(
      (e) => e.kind === i.kind && e.artifact_id === i.artifact_id,
    );
  return ce({
    mutationFn: async (e) => {
      if (t == null || o?.pins == null)
        throw Error(`Profile pins are unavailable`);
      if (e) {
        let e = await a.safePost(`/profiles/me/page/pins`, {
          additionalHeaders: { "ChatGPT-Account-ID": t },
          requestBody: i,
          expectedErrorStatuses: [403, 404, 409, 422, 503],
        });
        if (e.error != null || e.pins == null)
          throw Error(`Profile pins could not be saved`);
        return e;
      }
      return c == null
        ? o
        : a.safeDelete(`/profiles/me/page/pins/{pin_id}`, {
            additionalHeaders: { "ChatGPT-Account-ID": t },
            parameters: {
              path: { pin_id: c.pin_id },
              query: { expected_version: o.page_version },
            },
            expectedErrorStatuses: [403, 404, 409, 422],
          });
    },
    retry: !1,
    onMutate: () => c != null,
    onSuccess: async (a, o, c) => {
      (a.error == null &&
        a.pins != null &&
        o !== c &&
        St(
          e,
          o ? [] : [i],
          o ? [i] : [],
          _.CODEX_PROFILE_PIN_ENTRY_POINT_SITE_SHARE_DIALOG,
        ),
        await r.cancelQueries({ queryKey: s }),
        r.setQueryData(s, a),
        await r.invalidateQueries({ queryKey: [`profile`, `page`, n, t] }));
    },
    onError: async () => {
      await r.invalidateQueries({ queryKey: s });
    },
  });
}
function K() {
  return (K = e(() => {
    (w(), Oe(), h(), wt(), p());
  }))();
}
function qt({
  pins: e,
  artifact: t,
  selectedPinned: n,
  canPin: r,
  enabled: i,
}) {
  let a = e?.pins?.items?.find(
      (e) => e.kind === t.kind && e.artifact_id === t.artifact_id,
    ),
    o = r && (n ?? a != null);
  return {
    pinned: o,
    atLimit:
      a == null &&
      e?.pins?.max_pins != null &&
      (e.pins.items?.length ?? 0) >= e.pins.max_pins,
    hasPendingChange: i && e?.pins != null && o !== (a != null),
  };
}
function Jt() {
  let e = (0, q.c)(6),
    t = P(),
    n;
  e[0] === t
    ? (n = e[1])
    : ((n = t.formatMessage({
        id: `appgenShareDialog.profilePin.loading`,
        defaultMessage: `Loading profile settings…`,
        description: `Accessible status for the Sites share modal's profile showcase placeholder while profile eligibility and saved pins load`,
      })),
      (e[0] = t),
      (e[1] = n));
  let r;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, J.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [
          (0, J.jsx)(`div`, {
            className: `size-7 shrink-0 overflow-hidden rounded-lg`,
            children: (0, J.jsx)(ze, { size: `fill` }),
          }),
          (0, J.jsx)(ze, { className: `w-36`, size: `md` }),
        ],
      })),
      (e[2] = r))
    : (r = e[2]);
  let i;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, J.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3 py-1`,
        "aria-hidden": !0,
        children: [
          r,
          (0, J.jsx)(`div`, {
            className: `h-5 w-8 shrink-0 overflow-hidden rounded-full`,
            children: (0, J.jsx)(ze, { size: `fill` }),
          }),
        ],
      })),
      (e[3] = i))
    : (i = e[3]);
  let a;
  return (
    e[4] === n
      ? (a = e[5])
      : ((a = (0, J.jsx)(x, {
          spacing: `large`,
          children: (0, J.jsx)(`div`, {
            className: `border-t border-default pt-3`,
            role: `status`,
            "aria-busy": `true`,
            "aria-label": n,
            children: i,
          }),
        })),
        (e[4] = n),
        (e[5] = a)),
    a
  );
}
function Yt(e) {
  let t = (0, q.c)(29),
    {
      atLimit: n,
      canPin: r,
      checked: i,
      disabled: a,
      error: o,
      isFetching: s,
      isWorkspaceAccount: c,
      onChange: l,
    } = e,
    u = (0, Xt.useId)(),
    d;
  if (!s && !r) {
    let e;
    (t[0] === c
      ? (e = t[1])
      : ((e = c
          ? (0, J.jsx)(E, {
              id: `appgenShareDialog.profilePin.workspaceOnly`,
              defaultMessage: `You can only pin Sites shared to your workspace on your profile`,
              description: `Tooltip explaining that a workspace profile can showcase a Site only when it is shared with at least everyone in the workspace`,
            })
          : (0, J.jsx)(E, {
              id: `appgenShareDialog.profilePin.publicOnly`,
              defaultMessage: `You can only pin Sites shared with “Anyone on the Internet” to your profile`,
              description: `Tooltip explaining that a personal profile can showcase only publicly shared Sites. The quoted text matches the Anyone on the Internet option in the sharing dropdown.`,
            })),
        (t[0] = c),
        (t[1] = e)),
      (d = e));
  } else if (!s && n) {
    let e;
    (t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, J.jsx)(E, {
          id: `appgenShareDialog.profilePin.limit`,
          defaultMessage: `Your profile showcase is full. Remove an item before pinning this Site.`,
          description: `Tooltip explaining why another Site cannot be pinned when the profile pin limit is reached`,
        })),
        (t[2] = e))
      : (e = t[2]),
      (d = e));
  }
  let f = d,
    p = d == null ? void 0 : 0,
    h = a && `opacity-60`,
    g;
  t[3] === h
    ? (g = t[4])
    : ((g = v(`flex min-w-0 items-center gap-2`, h)), (t[3] = h), (t[4] = g));
  let _;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, J.jsx)(`div`, {
        className: `flex size-7 shrink-0 items-center justify-center rounded-lg bg-surface-tertiary`,
        children: (0, J.jsx)(S, { asset: m }),
      })),
      (t[5] = _))
    : (_ = t[5]);
  let y;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, J.jsx)(E, {
        id: `appgenShareDialog.profilePin.label`,
        defaultMessage: `Showcase this site on your profile`,
        description: `Toggle label in the Site sharing dialog to add or remove the Site from the user's profile showcase`,
      })),
      (t[6] = y))
    : (y = t[6]);
  let b;
  t[7] === u
    ? (b = t[8])
    : ((b = (0, J.jsx)(`span`, { id: u, className: `text-sm`, children: y })),
      (t[7] = u),
      (t[8] = b));
  let C;
  t[9] !== g || t[10] !== b
    ? ((C = (0, J.jsxs)(`div`, { className: g, children: [_, b] })),
      (t[9] = g),
      (t[10] = b),
      (t[11] = C))
    : (C = t[11]);
  let w;
  t[12] !== i || t[13] !== a || t[14] !== u || t[15] !== l
    ? ((w = (0, J.jsx)(Ee, {
        className: `shrink-0`,
        "aria-labelledby": u,
        checked: i,
        disabled: a,
        onChange: l,
      })),
      (t[12] = i),
      (t[13] = a),
      (t[14] = u),
      (t[15] = l),
      (t[16] = w))
    : (w = t[16]);
  let T;
  t[17] !== p || t[18] !== C || t[19] !== w
    ? ((T = (0, J.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3 py-1`,
        tabIndex: p,
        children: [C, w],
      })),
      (t[17] = p),
      (t[18] = C),
      (t[19] = w),
      (t[20] = T))
    : (T = t[20]);
  let D;
  t[21] !== T || t[22] !== d
    ? ((D = (0, J.jsx)(le, { tooltipContent: f, children: T })),
      (t[21] = T),
      (t[22] = d),
      (t[23] = D))
    : (D = t[23]);
  let O;
  t[24] === o
    ? (O = t[25])
    : ((O =
        o == null
          ? null
          : (0, J.jsx)(`div`, {
              role: `alert`,
              className: `text-sm text-secondary`,
              children:
                o instanceof z && o.status === 409
                  ? (0, J.jsx)(E, {
                      id: `appgenShareDialog.profilePin.conflict`,
                      defaultMessage: `Your profile changed. Try again.`,
                      description: `A concurrent profile edit prevented changing this Site pin; the latest pins are reloaded so the user can try again`,
                    })
                  : (0, J.jsx)(E, {
                      id: `appgenShareDialog.profilePin.saveError`,
                      defaultMessage: `Unable to update your profile. Try again.`,
                      description: `Error adding or removing the Site from the profile; the draft toggle state is preserved for retry with Save`,
                    }),
            })),
      (t[24] = o),
      (t[25] = O));
  let k;
  return (
    t[26] !== D || t[27] !== O
      ? ((k = (0, J.jsx)(x, {
          spacing: `large`,
          children: (0, J.jsxs)(`div`, {
            className: `flex flex-col gap-3 border-t border-default pt-3 select-none`,
            children: [D, O],
          }),
        })),
        (t[26] = D),
        (t[27] = O),
        (t[28] = k))
      : (k = t[28]),
    k
  );
}
var q, Xt, J;
function Zt() {
  return (Zt = e(() => {
    ((q = je()),
      I(),
      ne(),
      (Xt = he()),
      D(),
      de(),
      M(),
      it(),
      be(),
      j(),
      c(),
      (J = ve()));
  }))();
}
function Y(e) {
  let r = (0, Z.c)(160),
    {
      initialIsOwner: i,
      initialProjectTitle: a,
      onClose: o,
      projectId: s,
      showVisitAction: c,
      source: d,
    } = e,
    p = c === void 0 || c,
    m = Te(f),
    h = P(),
    { accountId: g, email: v, userId: b } = l(),
    { data: S } = rt(),
    C = S?.structure === `workspace`,
    w = oe(`998088620`),
    { isProfileVisible: T, isProfileVisibilityLoading: D } = Ve(),
    O = oe(`476199071`),
    k = oe(`2196156952`),
    j = S?.plan_type,
    M;
  r[0] === j ? (M = r[1]) : ((M = ye(j)), (r[0] = j), (r[1] = M));
  let ee = M,
    te = Fe(re),
    ne = S?.id,
    ie;
  r[2] === ne
    ? (ie = r[3])
    : ((ie = [`accounts`, `settings`, ne]), (r[2] = ne), (r[3] = ie));
  let F = k && C && ee,
    I;
  r[4] !== S?.id || r[5] !== m || r[6] !== te
    ? ((I = (e) => {
        let { signal: t } = e;
        if (te) throw Error(`Account input subscription unavailable`);
        return ae(m, S?.id ?? ``, t);
      }),
      (r[4] = S?.id),
      (r[5] = m),
      (r[6] = te),
      (r[7] = I))
    : (I = r[7]);
  let ce;
  r[8] !== ie || r[9] !== F || r[10] !== I
    ? ((ce = {
        queryKey: ie,
        enabled: F,
        queryFn: I,
        staleTime: n?.accessInputs == null ? se.ONE_MINUTE : 0,
      }),
      (r[8] = ie),
      (r[9] = F),
      (r[10] = I),
      (r[11] = ce))
    : (ce = r[11]);
  let { data: le } = ge(ce),
    de;
  r[12] !== S || r[13] !== k || r[14] !== ee || r[15] !== le?.permissions
    ? ((de =
        S != null &&
        k &&
        (!ee ||
          (S.account_user_role === `account-owner` &&
            le?.permissions != null) ||
          le?.permissions?.includes(
            `chatgpt.workspace.feature.sites.invite_external.access`,
          ) === !0)),
      (r[12] = S),
      (r[13] = k),
      (r[14] = ee),
      (r[15] = le?.permissions),
      (r[16] = de))
    : (de = r[16]);
  let fe = de,
    { data: L, isError: he, isLoading: _e } = pe(pt, s),
    ve;
  r[17] !== L?.users ||
  r[18] !== S?.account_user_id ||
  r[19] !== v ||
  r[20] !== he
    ? ((ve =
        !he &&
        L?.users.some(
          (e) =>
            e.role === `owner` &&
            (e.account_user_id === S?.account_user_id ||
              e.email?.toLowerCase() === v?.toLowerCase()),
        ) === !0),
      (r[17] = L?.users),
      (r[18] = S?.account_user_id),
      (r[19] = v),
      (r[20] = he),
      (r[21] = ve))
    : (ve = r[21]);
  let R = ve,
    { data: be } = pe(y, s),
    xe = w && T && !D && R && S != null && L != null && !he,
    Ce = me(),
    we;
  r[22] !== g || r[23] !== xe || r[24] !== b
    ? ((we = Gt(g, b, xe)),
      (r[22] = g),
      (r[23] = xe),
      (r[24] = b),
      (r[25] = we))
    : (we = r[25]);
  let { data: z, isError: Ee, isFetching: Oe } = ge(we),
    [ke, Ae] = (0, Q.useState)(null),
    je;
  r[26] !== g ||
  r[27] !== z ||
  r[28] !== s ||
  r[29] !== Ce ||
  r[30] !== m ||
  r[31] !== b
    ? ((je = Kt({
        scope: m,
        accountId: g,
        userId: b,
        queryClient: Ce,
        artifact: { kind: `site`, artifact_id: s },
        pins: z,
      })),
      (r[26] = g),
      (r[27] = z),
      (r[28] = s),
      (r[29] = Ce),
      (r[30] = m),
      (r[31] = b),
      (r[32] = je))
    : (je = r[32]);
  let { mutateAsync: Me, isPending: Ne, error: Pe, reset: B } = A(je),
    V = pe(gt, s),
    [Le, Re] = (0, Q.useState)(``),
    [ze, Be] = (0, Q.useState)(null),
    [Ue, We] = (0, Q.useState)(0),
    Ge = (0, Q.useRef)(null),
    [Ke, qe] = (0, Q.useState)(null),
    [H, Je] = (0, Q.useState)(null),
    U = V.isPending || Ue > 0 || Ne,
    Ye;
  r[33] !== U ||
  r[34] !== Ne ||
  r[35] !== C ||
  r[36] !== V.isPending ||
  r[37] !== V.variables
    ? ((Ye = !Ne && (!U || (C && (!V.isPending || mt(V.variables))))),
      (r[33] = U),
      (r[34] = Ne),
      (r[35] = C),
      (r[36] = V.isPending),
      (r[37] = V.variables),
      (r[38] = Ye))
    : (Ye = r[38]);
  let Xe = Ye,
    Ze;
  r[39] === Le ? (Ze = r[40]) : ((Ze = Le.trim()), (r[39] = Le), (r[40] = Ze));
  let W = Ze,
    { data: $e, isError: et, isPending: tt } = Tt(C ? Le : ``),
    nt = pe(vt, g ?? ``),
    it = C && nt,
    {
      data: at,
      isError: ot,
      isLoading: ct,
    } = pe(_t, g ?? ``, { enabled: it }) ?? {},
    { data: lt, isError: ut, isLoading: dt, refetch: ft } = Et(C ? W : ``),
    G = ze ?? L?.access_mode ?? null,
    yt = L?.users.map(hn) ?? [],
    bt = L?.groups ?? [],
    xt = C ? (L?.allowed_editors?.map(mn) ?? []) : [],
    St = new Set([...yt, ...xt].flatMap(pn)),
    wt = Pt({
      currentAccountUserId: S?.account_user_id,
      existingAccountUserIds: St,
      workspaceUsers: $e,
    })?.filter(fn),
    Ot = new Set(bt.map(dn)),
    kt = new Set(bt.filter(un).map(ln)),
    At =
      it && !ot && !U
        ? (at ?? [])
            .filter(
              (e) =>
                !Ot.has(e.id) &&
                e.name.toLocaleLowerCase().includes(W.toLocaleLowerCase()),
            )
            .map(cn)
        : [],
    jt =
      !ut && !U && W !== ``
        ? (lt ?? [])
            .filter(
              (e) =>
                e.name.toLocaleLowerCase().includes(W.toLocaleLowerCase()) &&
                !Ot.has(e.id) &&
                !At.some((t) => t.id === `group:workspace:${e.id}`),
            )
            .map(sn)
        : [],
    Nt = W.toLowerCase(),
    Ft =
      fe &&
      Ln.safeParse(Nt).success &&
      v?.trim().toLowerCase() !== Nt &&
      ![...yt, ...xt].some((e) => e.email?.trim().toLowerCase() === Nt) &&
      !wt?.some((e) => e.email?.trim().toLowerCase() === Nt),
    It = [...(wt?.map(Fn) ?? []), ...(Ft && !U ? [In(Nt)] : [])],
    Lt = a,
    Rt;
  r[41] === Lt
    ? (Rt = r[42])
    : ((Rt =
        Lt == null
          ? (0, $.jsx)(E, {
              id: `appgenShareDialog.title`,
              defaultMessage: `Share`,
              description: `Title for the site sharing dialog`,
            })
          : (0, $.jsx)(E, {
              id: `appgenShareDialog.projectTitle`,
              defaultMessage: `Share {siteTitle}`,
              description: `Title for the site sharing dialog including the site title`,
              values: { siteTitle: Lt },
            })),
      (r[41] = Lt),
      (r[42] = Rt));
  let zt = Rt,
    Bt;
  if (!C) {
    let e;
    (r[43] === h
      ? (e = r[44])
      : ((e = h.formatMessage({
          id: `appgenShareDialog.externalEmailPlaceholder`,
          defaultMessage: `Enter an email address`,
          description: `Placeholder for entering an external viewer email address in the site share dialog`,
        })),
        (r[43] = h),
        (r[44] = e)),
      (Bt = e));
  } else if (it) {
    let e;
    (r[45] === h
      ? (e = r[46])
      : ((e = h.formatMessage({
          id: `appgenShareDialog.peopleTeamsPlaceholder`,
          defaultMessage: `Add people or teams`,
          description: `Placeholder and accessible label for inviting people and teams to a site`,
        })),
        (r[45] = h),
        (r[46] = e)),
      (Bt = e));
  } else {
    let e;
    (r[47] === h
      ? (e = r[48])
      : ((e = h.formatMessage({
          id: `appgenShareDialog.peopleGroupsPlaceholder`,
          defaultMessage: `Add people or groups`,
          description: `Placeholder and accessible label for searching workspace people and groups in the site sharing dialog; eligible teams are also suggested`,
        })),
        (r[47] = h),
        (r[48] = e)),
      (Bt = e));
  }
  let Vt = C && O && R,
    Ht = yt.some(on),
    Ut =
      R &&
      L?.access_mode !== `admins_only` &&
      (G !== `public` || O) &&
      (C || fe || Ht),
    Wt = Ut && (C || fe),
    K = L != null && G !== L.access_mode,
    q = G === `public` || (C && G === `workspace_all`),
    Xt;
  r[49] !== q || r[50] !== z || r[51] !== s || r[52] !== ke || r[53] !== xe
    ? ((Xt = qt({
        pins: z,
        artifact: { kind: `site`, artifact_id: s },
        selectedPinned: ke,
        canPin: q,
        enabled: xe,
      })),
      (r[49] = q),
      (r[50] = z),
      (r[51] = s),
      (r[52] = ke),
      (r[53] = xe),
      (r[54] = Xt))
    : (Xt = r[54]);
  let { pinned: J, atLimit: Zt, hasPendingChange: Y } = Xt,
    _n = z == null || Ee || Oe,
    vn = _n || (J && Zt),
    xn = U || (!K && Y && vn),
    Sn;
  r[55] !== h || r[56] !== m
    ? ((Sn = function () {
        m.get(ue).danger(
          h.formatMessage({
            id: `appgenShareDialog.save.error`,
            defaultMessage: `Unable to save sharing settings`,
            description: `Error toast shown when saving site sharing settings fails`,
          }),
          {
            errorAnalytics: {
              toastId: `tpp_sites_response_share_modal_access_save_error`,
            },
          },
        );
      }),
      (r[55] = h),
      (r[56] = m),
      (r[57] = Sn))
    : (Sn = r[57]);
  let X = Sn,
    Cn;
  r[58] !== L ||
  r[59] !== G ||
  r[60] !== J ||
  r[61] !== K ||
  r[62] !== Y ||
  r[63] !== vn ||
  r[64] !== o ||
  r[65] !== s ||
  r[66] !== Me ||
  r[67] !== m ||
  r[68] !== X ||
  r[69] !== d ||
  r[70] !== V
    ? ((Cn = async function () {
        if (L == null || G == null) {
          o();
          return;
        }
        if (K && G !== `admins_only`) {
          try {
            await V.mutateAsync({ access_mode: G });
          } catch {
            X();
            return;
          }
          try {
            t(m, Ie, {
              accessMode: zn[G],
              action: N.CODEX_SITES_SHARING_ACTION_ACCESS_SAVED,
              addedIndividuals: !1,
              projectId: s,
              source: d,
            });
          } catch {}
          Be(null);
        }
        if (Y && !vn)
          try {
            (await Me(J), Ae(null));
          } catch {}
      }),
      (r[58] = L),
      (r[59] = G),
      (r[60] = J),
      (r[61] = K),
      (r[62] = Y),
      (r[63] = vn),
      (r[64] = o),
      (r[65] = s),
      (r[66] = Me),
      (r[67] = m),
      (r[68] = X),
      (r[69] = d),
      (r[70] = V),
      (r[71] = Cn))
    : (Cn = r[71]);
  let wn = Cn,
    En;
  r[72] === B
    ? (En = r[73])
    : ((En = function () {
        (Be(null), Ae(null), B());
      }),
      (r[72] = B),
      (r[73] = En));
  let Dn = En,
    On;
  r[74] !== C || r[75] !== B || r[76] !== ke
    ? ((On = function (e) {
        (Be(e),
          ke === !0 &&
            e !== `public` &&
            (!C || e !== `workspace_all`) &&
            (Ae(null), B()),
          e === `public` && Re(``));
      }),
      (r[74] = C),
      (r[75] = B),
      (r[76] = ke),
      (r[77] = On))
    : (On = r[77]);
  let kn = On,
    An;
  r[78] !== L ||
  r[79] !== yt ||
  r[80] !== s ||
  r[81] !== m ||
  r[82] !== X ||
  r[83] !== d ||
  r[84] !== V
    ? ((An = function (e) {
        if (L == null) return;
        let n;
        ((n =
          e.kind === `user`
            ? {
                viewer_changes: {
                  add_viewer_account_user_ids: [e.user.account_user_id],
                },
              }
            : e.kind === `group`
              ? {
                  allowed_workspace_group_ids: Array.from(
                    new Set([...L.groups.filter(an).map(rn), e.groupId]),
                  ),
                }
              : { allowed_user_emails: [...yt.flatMap(nn), e.email] }),
          Re(``),
          V.mutateAsync({
            ...n,
            ...(e.kind === `user`
              ? {
                  optimistic_user: {
                    account_user_id: e.user.account_user_id,
                    email: e.user.email,
                    name: e.user.name ?? null,
                    role: `viewer`,
                  },
                }
              : {}),
          }).then(
            (n) => {
              try {
                t(m, Ie, {
                  accessMode: zn[n.access_mode],
                  action: N.CODEX_SITES_SHARING_ACTION_ACCESS_SAVED,
                  addedIndividuals: e.kind === `user` || e.kind === `external`,
                  projectId: s,
                  source: d,
                });
              } catch {}
            },
            () => {
              X();
            },
          ));
      }),
      (r[78] = L),
      (r[79] = yt),
      (r[80] = s),
      (r[81] = m),
      (r[82] = X),
      (r[83] = d),
      (r[84] = V),
      (r[85] = An))
    : (An = r[85]);
  let jn = An,
    Mn;
  r[86] !== s ||
  r[87] !== Ce ||
  r[88] !== m ||
  r[89] !== X ||
  r[90] !== d ||
  r[91] !== V
    ? ((Mn = function (e) {
        return ht(Ce, s, e)
          ? Promise.resolve()
          : V.mutateAsync(e).then(
              (e) => {
                try {
                  t(m, Ie, {
                    accessMode: zn[e.access_mode],
                    action: N.CODEX_SITES_SHARING_ACTION_ACCESS_SAVED,
                    addedIndividuals: !1,
                    projectId: s,
                    source: d,
                  });
                } catch {}
              },
              (e) => {
                throw (X(), e);
              },
            );
      }),
      (r[86] = s),
      (r[87] = Ce),
      (r[88] = m),
      (r[89] = X),
      (r[90] = d),
      (r[91] = V),
      (r[92] = Mn))
    : (Mn = r[92]);
  let Pn = Mn,
    Rn;
  r[93] !== L ||
  r[94] !== S ||
  r[95] !== s ||
  r[96] !== m ||
  r[97] !== X ||
  r[98] !== d ||
  r[99] !== V
    ? ((Rn = async function (e) {
        let n = e.email,
          r = e.account_user_id;
        if (L == null || S == null || n == null || r == null) {
          X();
          return;
        }
        (We(tn),
          await (async () => {
            try {
              let i = await Dt(S.id, n);
              if (i == null) {
                X();
                return;
              }
              if (
                !m
                  .get(pt, s)
                  .data?.users.some(
                    (t) => t.account_user_id === e.account_user_id,
                  )
              )
                return;
              let a = await V.mutateAsync({
                editor_changes: { add_editor_account_user_ids: [i] },
                optimistic_user: { ...e, account_user_id: r, role: `editor` },
              });
              try {
                t(m, Ie, {
                  accessMode: zn[a.access_mode],
                  action: N.CODEX_SITES_SHARING_ACTION_ACCESS_SAVED,
                  addedIndividuals: !1,
                  projectId: s,
                  source: d,
                });
              } catch {}
            } catch {
              X();
            }
          })().finally(() => {
            We(en);
          }));
      }),
      (r[93] = L),
      (r[94] = S),
      (r[95] = s),
      (r[96] = m),
      (r[97] = X),
      (r[98] = d),
      (r[99] = V),
      (r[100] = Rn))
    : (Rn = r[100]);
  let Bn = Rn,
    Vn;
  r[101] !== L || r[102] !== Pn
    ? ((Vn = function (e) {
        if (L == null) return Promise.resolve();
        switch (e.kind) {
          case `user`:
            return Pn(
              e.user.account_user_id == null
                ? {
                    allowed_user_emails: L.users.flatMap((t) =>
                      t.email == null || t.email === e.user.email
                        ? []
                        : [t.email],
                    ),
                  }
                : {
                    viewer_changes: {
                      remove_viewer_account_user_ids: [e.user.account_user_id],
                    },
                  },
            );
          case `group`:
            return Pn({
              allowed_workspace_group_ids: L.groups
                .filter((t) => t.editable && t.id !== e.group.id)
                .map($t),
            });
          case `editor`:
            return e.user.account_user_id == null
              ? Promise.resolve()
              : Pn({
                  viewer_changes: {
                    remove_viewer_account_user_ids: [e.user.account_user_id],
                  },
                  editor_changes: {
                    remove_editor_account_user_ids: [e.user.account_user_id],
                  },
                });
        }
      }),
      (r[101] = L),
      (r[102] = Pn),
      (r[103] = Vn))
    : (Vn = r[103]);
  let Hn = Vn,
    Un;
  r[104] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Un = (0, $.jsx)(x, {
        className: `py-10`,
        children: (0, $.jsx)(`div`, {
          className: `text-center text-sm font-medium text-secondary`,
          children: (0, $.jsx)(E, {
            id: `appgenShareDialog.error`,
            defaultMessage: `Unable to load sharing settings`,
            description: `Error state title in the site share dialog`,
          }),
        }),
      })),
      (r[104] = Un))
    : (Un = r[104]);
  let Wn = Un,
    Gn = w && S != null && !he && !Ee && (_e ? i === !0 : R && L != null),
    Kn = null;
  if (Gn && (D || (T && (_e || z == null)))) {
    let e;
    (r[105] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(Jt, {})), (r[105] = e))
      : (e = r[105]),
      (Kn = e));
  } else if (Gn && T) {
    let e = _e || !q || U || Zt || _n,
      t = Y ? Pe : null,
      n = _e || Oe,
      i;
    r[106] !== S || r[107] !== C || r[108] !== B || r[109] !== m
      ? ((i = (e) => {
          let t;
          (S != null &&
            (t = C
              ? u.CODEX_PROFILE_PAGE_SCOPE_WORKSPACE
              : u.CODEX_PROFILE_PAGE_SCOPE_PERSONAL),
            Ct(
              m,
              e
                ? De.CODEX_PROFILE_SHOWCASE_EDIT_ACTION_TYPE_ADD
                : De.CODEX_PROFILE_SHOWCASE_EDIT_ACTION_TYPE_REMOVE,
              `site`,
              _.CODEX_PROFILE_PIN_ENTRY_POINT_SITE_SHARE_DIALOG,
              t,
            ),
            Ae(e),
            B());
        }),
        (r[106] = S),
        (r[107] = C),
        (r[108] = B),
        (r[109] = m),
        (r[110] = i))
      : (i = r[110]);
    let a;
    (r[111] !== Zt ||
    r[112] !== q ||
    r[113] !== J ||
    r[114] !== C ||
    r[115] !== e ||
    r[116] !== t ||
    r[117] !== n ||
    r[118] !== i
      ? ((a = (0, $.jsx)(Yt, {
          atLimit: Zt,
          canPin: q,
          checked: J,
          disabled: e,
          error: t,
          isFetching: n,
          isWorkspaceAccount: C,
          onChange: i,
        })),
        (r[111] = Zt),
        (r[112] = q),
        (r[113] = J),
        (r[114] = C),
        (r[115] = e),
        (r[116] = t),
        (r[117] = n),
        (r[118] = i),
        (r[119] = a))
      : (a = r[119]),
      (Kn = a));
  }
  let qn = Ke ?? void 0,
    Jn;
  r[120] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Jn = () => {
        let e = document.activeElement;
        Ge.current = e instanceof HTMLElement ? e : null;
      }),
      (r[120] = Jn))
    : (Jn = r[120]);
  let Yn;
  r[121] === Ke
    ? (Yn = r[122])
    : ((Yn = (e) => {
        (e.preventDefault(),
          Ge.current?.isConnected &&
            (document.activeElement === document.body ||
              Ke?.contains(document.activeElement)) &&
            Ge.current.focus({ preventScroll: !0 }));
      }),
      (r[121] = Ke),
      (r[122] = Yn));
  let Xn;
  r[123] !== R || r[124] !== wn || r[125] !== K || r[126] !== Y || r[127] !== xn
    ? ((Xn = () => {
        R && (K || Y) && !xn && wn();
      }),
      (r[123] = R),
      (r[124] = wn),
      (r[125] = K),
      (r[126] = Y),
      (r[127] = xn),
      (r[128] = Xn))
    : (Xn = r[128]);
  let Zn =
      !_e && !he && L != null && Wt
        ? (0, $.jsx)(x, {
            children: (0, $.jsx)(He, {
              searchStatus: {
                peopleError: C && W !== `` && et,
                groupsError: W !== `` && ut,
                teamsError: it && ot,
                teamsLoading: it && ct,
              },
              ariaLabel: Bt,
              emptyMessage:
                et || ut || (it && ot)
                  ? null
                  : (0, $.jsx)(E, {
                      id: `appgenShareDialog.noWorkspaceRecipients`,
                      defaultMessage: `No matching people or groups`,
                      description: `Empty state shown when no workspace people or groups match the site share dialog autocomplete query`,
                    }),
              disabled: !Xe,
              optionSections:
                C &&
                ((W !== `` && tt) || (it && ct) || dt) &&
                jt.length === 0 &&
                At.length === 0 &&
                It.length === 0
                  ? void 0
                  : [
                      {
                        id: `teams`,
                        label: (0, $.jsx)(E, {
                          id: `appgenShareDialog.yourTeams`,
                          defaultMessage: `Your teams`,
                          description: `Heading for the user's team suggestions in the site sharing dialog`,
                        }),
                        options: At,
                      },
                      {
                        id: `groups`,
                        label: (0, $.jsx)(E, {
                          id: `appgenShareDialog.groups`,
                          defaultMessage: `Groups`,
                          description: `Heading for matching workspace groups in the site sharing dialog`,
                        }),
                        options: jt,
                      },
                      {
                        id: `people`,
                        label: (0, $.jsx)(E, {
                          id: `appgenShareDialog.people`,
                          defaultMessage: `People`,
                          description: `Heading for matching people in the site sharing dialog`,
                        }),
                        options: It,
                      },
                    ],
              showSuggestionsOnFocus: it,
              trailingContent:
                ut && W !== ``
                  ? (0, $.jsx)(Se, {
                      color: `secondary`,
                      size: `sm`,
                      onClick: () => void ft(),
                      children: (0, $.jsx)(E, {
                        id: `appgenShareDialog.retryGroups`,
                        defaultMessage: `Retry`,
                        description: `Retries the failed workspace group search in site sharing`,
                      }),
                    })
                  : null,
              placeholder: Bt,
              portalContainer: Ke,
              query: Le,
              onQueryChange: Re,
              onSelectOption: (e) => {
                jn(e.target);
              },
            }),
          })
        : null,
    Qn = be?.live_url,
    $n;
  r[129] !== R ||
  r[130] !== G ||
  r[131] !== Dn ||
  r[132] !== K ||
  r[133] !== Y ||
  r[134] !== xn ||
  r[135] !== U ||
  r[136] !== o ||
  r[137] !== s ||
  r[138] !== p ||
  r[139] !== d ||
  r[140] !== Qn
    ? (($n = (0, $.jsx)(Nn, {
        accessMode: G,
        canManageProjectSharing: R,
        hasPendingAccessChange: K,
        hasPendingProfilePinChange: Y,
        isSaving: U,
        isSaveDisabled: xn,
        liveUrl: Qn,
        projectId: s,
        showVisitAction: p,
        source: d,
        onCancelChanges: Dn,
        onClose: o,
      })),
      (r[129] = R),
      (r[130] = G),
      (r[131] = Dn),
      (r[132] = K),
      (r[133] = Y),
      (r[134] = xn),
      (r[135] = U),
      (r[136] = o),
      (r[137] = s),
      (r[138] = p),
      (r[139] = d),
      (r[140] = Qn),
      (r[141] = $n))
    : ($n = r[141]);
  let er = _e
      ? (0, $.jsx)(
          gn,
          { error: Wn, inviteInputLabel: Bt, profilePinToggle: Kn },
          s,
        )
      : he || L == null
        ? Wn
        : (0, $.jsxs)($.Fragment, {
            children: [
              L.show_private_tunnels_warning === !0 &&
              G === `public` &&
              L.access_mode !== `public`
                ? (0, $.jsx)(x, {
                    children: (0, $.jsx)(st, {
                      type: `warning`,
                      content: (0, $.jsx)(E, {
                        id: `appgenShareDialog.publicPrivateServicesWarning`,
                        defaultMessage: `If this site uses private tunnels, anyone with the link may be able to use features that reach connected private services.`,
                        description: `Warning shown in the Site sharing dialog when a publisher with tunnel attachment permission selects public access for a site with private tunnels attached. Public visitors may be able to reach connected private services.`,
                      }),
                    }),
                  })
                : null,
              (0, $.jsx)(bn, {
                accessPolicy: L,
                activeAccessGroups: bt,
                activeAccessUsers: yt,
                activeEditors: xt,
                availableAccessModes: L.available_access_modes,
                canManageEditors: Vt,
                canManageInvitees: Ut,
                canManageProjectSharing: R,
                canContinueUserChanges: Xe,
                isSaving: U,
                isWorkspaceAccount: C,
                removableAccessGroupIds: kt,
                selectedAccessMode: G,
                ownerEmail: v,
                ownerId: S?.account_user_id,
                onAccessModeChange: kn,
                onDowngradeEditor: (e) => {
                  V.mutateAsync({
                    ...(L.access_mode === `custom`
                      ? {
                          allowed_user_emails: [
                            ...new Set([
                              ...yt.flatMap(Qt),
                              ...(e.email == null ? [] : [e.email]),
                            ]),
                          ],
                        }
                      : {}),
                    editor_changes: {
                      remove_editor_account_user_ids:
                        e.account_user_id == null ? [] : [e.account_user_id],
                    },
                  })
                    .then((e) => {
                      try {
                        t(m, Ie, {
                          accessMode: zn[e.access_mode],
                          action: N.CODEX_SITES_SHARING_ACTION_ACCESS_SAVED,
                          addedIndividuals: !1,
                          projectId: s,
                          source: d,
                        });
                      } catch {}
                    })
                    .catch(X);
                },
                onInviteEditor: (e) => {
                  Bn(e);
                },
                onRemoveAccessUser: (e) => {
                  Je({ kind: `user`, user: e });
                },
                onRemoveAccessGroup: (e) => {
                  Je({ kind: `group`, group: e });
                },
                onRemoveEditor: (e) => {
                  Je({ kind: `editor`, user: e });
                },
              }),
            ],
          }),
    tr = _e ? null : Kn,
    nr;
  r[142] !== L || r[143] !== Hn || r[144] !== H || r[145] !== Lt
    ? ((nr =
        H != null && L != null
          ? (0, $.jsx)(yn, {
              accessKind: H.kind,
              label: H.kind === `group` ? H.group.name : Tn(H.user),
              siteTitle: Lt ?? ``,
              onConfirm: () => Hn(H),
              onClose: () => Je(null),
            })
          : null),
      (r[142] = L),
      (r[143] = Hn),
      (r[144] = H),
      (r[145] = Lt),
      (r[146] = nr))
    : (nr = r[146]);
  let rr;
  r[147] !== o ||
  r[148] !== Yn ||
  r[149] !== Xn ||
  r[150] !== Zn ||
  r[151] !== $n ||
  r[152] !== er ||
  r[153] !== tr ||
  r[154] !== nr ||
  r[155] !== zt
    ? ((rr = (0, $.jsxs)(Mt, {
        title: zt,
        onClose: o,
        onOpenAutoFocus: Jn,
        onCloseAutoFocus: Yn,
        onPortalContainerChange: qe,
        onSubmit: Xn,
        headerContent: Zn,
        footer: $n,
        children: [er, tr, nr],
      })),
      (r[147] = o),
      (r[148] = Yn),
      (r[149] = Xn),
      (r[150] = Zn),
      (r[151] = $n),
      (r[152] = er),
      (r[153] = tr),
      (r[154] = nr),
      (r[155] = zt),
      (r[156] = rr))
    : (rr = r[156]);
  let ir;
  return (
    r[157] !== qn || r[158] !== rr
      ? ((ir = (0, $.jsx)(Qe, { radixPortalContainer: qn, children: rr })),
        (r[157] = qn),
        (r[158] = rr),
        (r[159] = ir))
      : (ir = r[159]),
    ir
  );
}
function Qt(e) {
  return e.email == null ? [] : [e.email];
}
function $t(e) {
  return e.id;
}
function en(e) {
  return e - 1;
}
function tn(e) {
  return e + 1;
}
function nn(e) {
  return e.email == null ? [] : [e.email];
}
function rn(e) {
  return e.id;
}
function an(e) {
  return e.editable;
}
function on(e) {
  return e.account_user_id == null;
}
function sn(e) {
  return {
    id: `group:workspace:${e.id}`,
    label: e.name,
    avatar: (0, $.jsx)(Rt, { groupId: e.id }),
    target: { kind: `group`, groupId: e.id },
  };
}
function cn(e) {
  return {
    id: `group:workspace:${e.id}`,
    label: e.name,
    avatar: (0, $.jsx)(It, { avatar: e.avatar, size: `small` }),
    target: { kind: `group`, groupId: e.id },
  };
}
function ln(e) {
  return e.id;
}
function un(e) {
  return e.editable;
}
function dn(e) {
  return e.id;
}
function fn(e) {
  return e.email != null;
}
function pn(e) {
  return e.account_user_id == null ? [] : [e.account_user_id];
}
function mn(e) {
  return {
    ...e,
    name: e.name ?? null,
    email: e.email ?? null,
    role: `editor`,
    editable: !0,
  };
}
function hn(e) {
  return {
    ...e,
    account_user_id: e.account_user_id ?? null,
    email: e.email ?? null,
    name: e.name ?? null,
  };
}
function gn(e) {
  let t = (0, Z.c)(6),
    { error: n, inviteInputLabel: r, profilePinToggle: i } = e,
    [a, o] = (0, Q.useState)(!1),
    s;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = () => o(!0)), (t[0] = s))
    : (s = t[0]),
    Ke(s, a ? null : Rn));
  let c;
  return (
    t[1] !== n || t[2] !== r || t[3] !== i || t[4] !== a
      ? ((c = a
          ? n
          : (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(x, {
                  spacing: `large`,
                  children: (0, $.jsx)(He, {
                    ariaLabel: r,
                    placeholder: r,
                    disabled: !0,
                    emptyMessage: null,
                    query: ``,
                    onQueryChange: vn,
                    onSelectOption: _n,
                  }),
                }),
                (0, $.jsx)(et, { kind: `link`, children: (0, $.jsx)(We, {}) }),
                (0, $.jsx)(et, { children: (0, $.jsx)(U, {}) }),
                i,
              ],
            })),
        (t[1] = n),
        (t[2] = r),
        (t[3] = i),
        (t[4] = a),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
function _n() {}
function vn() {}
function yn(e) {
  let t = (0, Z.c)(27),
    { accessKind: n, label: r, onClose: i, onConfirm: a, siteTitle: o } = e,
    [s, c] = (0, Q.useState)(!1),
    l;
  t[0] === r
    ? (l = t[1])
    : ((l = (0, $.jsx)(E, {
        id: `appgenShareDialog.removeDialog.title`,
        defaultMessage: `Remove {label}?`,
        description: `Title for dialog confirming removal of a person's or group's site access`,
        values: { label: r },
      })),
      (t[0] = r),
      (t[1] = l));
  let u;
  t[2] !== n || t[3] !== r || t[4] !== o
    ? ((u =
        n === `editor`
          ? (0, $.jsx)(E, {
              id: `appgenShareDialog.removeDialog.editorDescription`,
              defaultMessage: `{label} will no longer be able to edit {siteTitle}`,
              description: `Warning shown when removing an accepted site editor`,
              values: { label: r, siteTitle: o },
            })
          : (0, $.jsx)(E, {
              id: `appgenShareDialog.removeDialog.description`,
              defaultMessage: `{label} will no longer be able to visit {siteTitle}`,
              description: `Warning shown when removing a person or group from a site's access list`,
              values: {
                label: (0, $.jsx)(`span`, {
                  className: `font-medium text-default`,
                  children: r,
                }),
                siteTitle: o,
              },
            })),
      (t[2] = n),
      (t[3] = r),
      (t[4] = o),
      (t[5] = u))
    : (u = t[5]);
  let d;
  t[6] !== s || t[7] !== i || t[8] !== a
    ? ((d = () => {
        s ||
          (c(!0),
          a().then(i, () => {
            c(!1);
          }));
      }),
      (t[6] = s),
      (t[7] = i),
      (t[8] = a),
      (t[9] = d))
    : (d = t[9]);
  let f;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, $.jsx)(E, {
        id: `appgenShareDialog.removeDialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button label for access removal confirmation dialog`,
      })),
      (t[10] = f))
    : (f = t[10]);
  let p;
  t[11] !== s || t[12] !== i
    ? ((p = (0, $.jsx)(Se, {
        color: `secondary`,
        size: `xl`,
        disabled: s,
        onClick: i,
        children: f,
      })),
      (t[11] = s),
      (t[12] = i),
      (t[13] = p))
    : (p = t[13]);
  let m;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, $.jsx)(E, {
        id: `appgenShareDialog.removeDialog.confirm`,
        defaultMessage: `Remove`,
        description: `Confirmation button label for removing site access`,
      })),
      (t[14] = m))
    : (m = t[14]);
  let h;
  t[15] === s
    ? (h = t[16])
    : ((h = (0, $.jsx)(Se, {
        color: `danger`,
        size: `xl`,
        loading: s,
        disabled: s,
        type: `submit`,
        children: m,
      })),
      (t[15] = s),
      (t[16] = h));
  let g;
  t[17] !== p || t[18] !== h
    ? ((g = (0, $.jsxs)($.Fragment, { children: [p, h] })),
      (t[17] = p),
      (t[18] = h),
      (t[19] = g))
    : (g = t[19]);
  let _;
  return (
    t[20] !== s ||
    t[21] !== i ||
    t[22] !== l ||
    t[23] !== u ||
    t[24] !== d ||
    t[25] !== g
      ? ((_ = (0, $.jsx)(Mt, {
          collapseEmptyContent: !0,
          title: l,
          subtitle: u,
          isDismissalDisabled: s,
          onClose: i,
          onSubmit: d,
          footer: g,
        })),
        (t[20] = s),
        (t[21] = i),
        (t[22] = l),
        (t[23] = u),
        (t[24] = d),
        (t[25] = g),
        (t[26] = _))
      : (_ = t[26]),
    _
  );
}
function bn(e) {
  let t = (0, Z.c)(73),
    {
      activeAccessGroups: n,
      activeAccessUsers: r,
      activeEditors: i,
      accessPolicy: a,
      availableAccessModes: o,
      canManageEditors: s,
      canManageInvitees: c,
      canManageProjectSharing: l,
      canContinueUserChanges: u,
      isSaving: d,
      isWorkspaceAccount: f,
      removableAccessGroupIds: p,
      selectedAccessMode: m,
      ownerEmail: h,
      ownerId: g,
      onAccessModeChange: _,
      onDowngradeEditor: v,
      onInviteEditor: y,
      onRemoveAccessGroup: b,
      onRemoveAccessUser: x,
      onRemoveEditor: S,
    } = e,
    C = P(),
    w,
    T,
    D,
    O,
    k;
  if (
    t[0] !== a.access_mode ||
    t[1] !== n ||
    t[2] !== r ||
    t[3] !== i ||
    t[4] !== o ||
    t[5] !== u ||
    t[6] !== s ||
    t[7] !== c ||
    t[8] !== l ||
    t[9] !== C ||
    t[10] !== d ||
    t[11] !== f ||
    t[12] !== _ ||
    t[13] !== v ||
    t[14] !== y ||
    t[15] !== b ||
    t[16] !== x ||
    t[17] !== S ||
    t[18] !== h ||
    t[19] !== g ||
    t[20] !== p ||
    t[21] !== m
  ) {
    let e = wn({
        activeAccessUsers: r,
        currentAccountUserId: g,
        currentUserEmail: h,
      }),
      A;
    t[27] === i
      ? (A = t[28])
      : ((A = new Set(i.map(X))), (t[27] = i), (t[28] = A));
    let j = A,
      M = l && !d,
      N = s && u,
      P = c && u,
      ee;
    t[29] === r
      ? (ee = t[30])
      : ((ee = r.every(Sn)), (t[29] = r), (t[30] = ee));
    let te = ee,
      ne = a.access_mode !== `custom` || te,
      re = r.filter(
        (t) =>
          t.account_user_id !== e?.account_user_id && !j.has(t.account_user_id),
      ),
      ie = a.access_mode,
      F;
    t[31] === r ? (F = t[32]) : ((F = r.some(xn)), (t[31] = r), (t[32] = F));
    let ae = m ?? a.access_mode;
    (t[33] !== a.access_mode ||
    t[34] !== o ||
    t[35] !== M ||
    t[36] !== f ||
    t[37] !== _ ||
    t[38] !== F ||
    t[39] !== ae
      ? ((k = (0, $.jsx)(et, {
          kind: `link`,
          children: (0, $.jsx)(`div`, {
            className: `flex items-center justify-between gap-3`,
            children: (0, $.jsx)(
              jn,
              {
                availableAccessModes: o,
                canManageAccess: M,
                hasExternalVisitors: F,
                currentAccessMode: a.access_mode,
                isWorkspaceAccount: f,
                selectedAccessMode: ae,
                onAccessModeChange: _,
              },
              ie,
            ),
          }),
        })),
        (t[33] = a.access_mode),
        (t[34] = o),
        (t[35] = M),
        (t[36] = f),
        (t[37] = _),
        (t[38] = F),
        (t[39] = ae),
        (t[40] = k))
      : (k = t[40]),
      (T = et),
      (O = `vertical-scroll-fade-mask -mx-5 flex max-h-64 flex-col gap-3 overflow-y-auto px-5`),
      (w = At));
    let oe;
    t[41] !== a.access_mode ||
    t[42] !== ne ||
    t[43] !== N ||
    t[44] !== M ||
    t[45] !== f ||
    t[46] !== v ||
    t[47] !== S
      ? ((oe = (e) => ({
          id: `user:${e.account_user_id ?? e.email}`,
          label: Tn(e),
          row: (0, $.jsx)(nt, {
            avatar: (0, $.jsx)(Cn, { user: e }),
            label: Tn(e),
            secondaryLabel: Dn(e),
            trailingContent: (0, $.jsx)(On, {
              value: `edit`,
              readOnly: !M && !N,
              onChange:
                f && M && ne && (e.email != null || a.access_mode !== `custom`)
                  ? (t) => {
                      t === `visit` && v(e);
                    }
                  : void 0,
              onRemoveAccess:
                f && (M || N)
                  ? () => {
                      S(e);
                    }
                  : void 0,
            }),
          }),
        })),
        (t[41] = a.access_mode),
        (t[42] = ne),
        (t[43] = N),
        (t[44] = M),
        (t[45] = f),
        (t[46] = v),
        (t[47] = S),
        (t[48] = oe))
      : (oe = t[48]);
    let se;
    t[49] !== N || t[50] !== P || t[51] !== d || t[52] !== y || t[53] !== x
      ? ((se = (e) => ({
          id: `user:${e.account_user_id ?? e.email}`,
          label: Tn(e),
          row: (0, $.jsx)(nt, {
            avatar: (0, $.jsx)(Cn, { user: e }),
            label: Tn(e),
            secondaryLabel: Dn(e),
            trailingContent: (0, $.jsx)(On, {
              readOnly: !P || !e.editable || (d && e.account_user_id == null),
              onChange:
                N && e.email != null && e.account_user_id != null
                  ? (t) => {
                      t === `edit` && y(e);
                    }
                  : void 0,
              onRemoveAccess:
                P && e.editable && (!d || e.account_user_id != null)
                  ? () => {
                      x(e);
                    }
                  : void 0,
            }),
          }),
        })),
        (t[49] = N),
        (t[50] = P),
        (t[51] = d),
        (t[52] = y),
        (t[53] = x),
        (t[54] = se))
      : (se = t[54]);
    let I;
    (t[55] !== M || t[56] !== P || t[57] !== C || t[58] !== b || t[59] !== p
      ? ((I = (e) => ({
          id: `group:${e.id}`,
          label: e.name,
          isTeam: !0,
          row: (0, $.jsx)(nt, {
            avatar: (0, $.jsx)(Rt, { groupId: e.id }),
            label: e.name,
            secondaryLabel: C.formatMessage(
              {
                id: `appgenShareDialog.access.groupSize`,
                defaultMessage: `{count, plural, one {# member} other {# members}}`,
                description: `Member count shown for a group in the site share dialog`,
              },
              { count: e.size },
            ),
            trailingContent: (0, $.jsx)(On, {
              readOnly: !M || !e.editable,
              onRemoveAccess:
                P && p.has(e.id)
                  ? () => {
                      b(e);
                    }
                  : void 0,
            }),
          }),
        })),
        (t[55] = M),
        (t[56] = P),
        (t[57] = C),
        (t[58] = b),
        (t[59] = p),
        (t[60] = I))
      : (I = t[60]),
      (D = [
        ...(e == null
          ? []
          : [
              {
                id: `user:${e.account_user_id}`,
                label: Tn(e),
                isOwner: !0,
                row: (0, $.jsx)(nt, {
                  avatar: (0, $.jsx)(Cn, { user: e }),
                  label: Tn(e),
                  secondaryLabel: Dn(e),
                  trailingContent: (0, $.jsx)(`span`, {
                    className: `text-sm text-codex-description`,
                    children: (0, $.jsx)(E, {
                      id: `appgenShareDialog.permission.owner`,
                      defaultMessage: `Owner`,
                      description: `Label for the owner in the site share dialog`,
                    }),
                  }),
                }),
              },
            ]),
        ...i.map(oe),
        ...re.map(se),
        ...n.map(I),
      ]),
      (t[0] = a.access_mode),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = o),
      (t[5] = u),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = C),
      (t[10] = d),
      (t[11] = f),
      (t[12] = _),
      (t[13] = v),
      (t[14] = y),
      (t[15] = b),
      (t[16] = x),
      (t[17] = S),
      (t[18] = h),
      (t[19] = g),
      (t[20] = p),
      (t[21] = m),
      (t[22] = w),
      (t[23] = T),
      (t[24] = D),
      (t[25] = O),
      (t[26] = k));
  } else ((w = t[22]), (T = t[23]), (D = t[24]), (O = t[25]), (k = t[26]));
  let A;
  t[61] !== w || t[62] !== D
    ? ((A = (0, $.jsx)(w, { entries: D })),
      (t[61] = w),
      (t[62] = D),
      (t[63] = A))
    : (A = t[63]);
  let j;
  t[64] !== O || t[65] !== A
    ? ((j = (0, $.jsx)(`div`, { className: O, children: A })),
      (t[64] = O),
      (t[65] = A),
      (t[66] = j))
    : (j = t[66]);
  let M;
  t[67] !== T || t[68] !== j
    ? ((M = (0, $.jsx)(T, { children: j })),
      (t[67] = T),
      (t[68] = j),
      (t[69] = M))
    : (M = t[69]);
  let N;
  return (
    t[70] !== k || t[71] !== M
      ? ((N = (0, $.jsxs)($.Fragment, { children: [k, M] })),
        (t[70] = k),
        (t[71] = M),
        (t[72] = N))
      : (N = t[72]),
    N
  );
}
function xn(e) {
  return e.account_user_id == null;
}
function Sn(e) {
  return e.email != null;
}
function X(e) {
  return e.account_user_id;
}
function Cn(e) {
  let t = (0, Z.c)(18),
    { user: n } = e,
    { accountId: r, userId: i, email: a, profilePictureUrlAtLogin: o } = l(),
    { data: s } = rt(),
    c;
  t[0] !== s?.account_user_id ||
  t[1] !== a ||
  t[2] !== n.account_user_id ||
  t[3] !== n.email
    ? ((c =
        (n.account_user_id != null &&
          n.account_user_id === s?.account_user_id) ||
        (a != null && n.email?.toLowerCase() === a.toLowerCase())),
      (t[0] = s?.account_user_id),
      (t[1] = a),
      (t[2] = n.account_user_id),
      (t[3] = n.email),
      (t[4] = c))
    : (c = t[4]);
  let u = c,
    d = n.avatar_url == null && n.role === `owner` && u,
    { isProfileVisible: f } = Ve(),
    p = d && f,
    m;
  t[5] !== r || t[6] !== p || t[7] !== i
    ? ((m = Ze({ accountId: r, userId: i, enabled: p })),
      (t[5] = r),
      (t[6] = p),
      (t[7] = i),
      (t[8] = m))
    : (m = t[8]);
  let { data: h } = ge(m),
    g = n.avatar_url;
  d && (g = h == null ? o : h.profile_details.profile_picture_url);
  let _ = g,
    v;
  t[9] !== n.account_user_id || t[10] !== n.email
    ? ((v = n.account_user_id ?? n.email?.toLowerCase()),
      (t[9] = n.account_user_id),
      (t[10] = n.email),
      (t[11] = v))
    : (v = t[11]);
  let y;
  t[12] === n ? (y = t[13]) : ((y = En(n)), (t[12] = n), (t[13] = y));
  let b;
  return (
    t[14] !== g || t[15] !== v || t[16] !== y
      ? ((b = (0, $.jsx)(xt, { avatarUrl: _, colorKey: v, name: y })),
        (t[14] = g),
        (t[15] = v),
        (t[16] = y),
        (t[17] = b))
      : (b = t[17]),
    b
  );
}
function wn({
  activeAccessUsers: e,
  currentAccountUserId: t,
  currentUserEmail: n,
}) {
  let r = e.find((e) => e.role === `owner`);
  if (r != null) return r;
  let i = n?.trim().toLowerCase();
  if (i != null && i.length > 0) {
    let t = e.find((e) => e.email?.trim().toLowerCase() === i);
    if (t != null) return t;
  }
  return t == null ? null : (e.find((e) => e.account_user_id === t) ?? null);
}
function Tn(e) {
  return e.name ?? e.email ?? e.account_user_id ?? ``;
}
function En(e) {
  return e.name ?? e.email ?? e.account_user_id?.replace(/[-_]/g, ` `) ?? ``;
}
function Dn(e) {
  return e.name == null ? null : e.email;
}
function On(e) {
  let t = (0, Z.c)(14),
    { value: n, readOnly: r, onChange: i, onRemoveAccess: a } = e,
    o = n === void 0 ? `visit` : n,
    s = r !== void 0 && r,
    c = P();
  if (s) {
    let e;
    return (
      t[0] === o
        ? (e = t[1])
        : ((e = (0, $.jsx)(`span`, {
            className: `text-sm text-codex-description`,
            children: (0, $.jsx)(An, { permission: o }),
          })),
          (t[0] = o),
          (t[1] = e)),
      e
    );
  }
  let l;
  t[2] !== i || t[3] !== o
    ? ((l = i == null ? [o] : [`visit`, `edit`]),
      (t[2] = i),
      (t[3] = o),
      (t[4] = l))
    : (l = t[4]);
  let u = l,
    d;
  t[5] !== c || t[6] !== u
    ? ((d = u.map((e) => ({
        value: e,
        ariaLabel: c.formatMessage(Bn[e]),
        description: c.formatMessage(Bn[`${e}Description`]),
      }))),
      (t[5] = c),
      (t[6] = u),
      (t[7] = d))
    : (d = t[7]);
  let f;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, $.jsx)(E, {
        id: `appgenShareDialog.permission.remove`,
        defaultMessage: `Remove access`,
        description: `Menu item for removing a person's site access`,
      })),
      (t[8] = f))
    : (f = t[8]);
  let p;
  return (
    t[9] !== i || t[10] !== a || t[11] !== d || t[12] !== o
      ? ((p = (0, $.jsx)(Wt, {
          opticallyAlign: `end`,
          options: d,
          renderLabel: kn,
          removeLabel: f,
          value: o,
          variant: `inline`,
          onChange: i,
          onRemoveAccess: a,
        })),
        (t[9] = i),
        (t[10] = a),
        (t[11] = d),
        (t[12] = o),
        (t[13] = p))
      : (p = t[13]),
    p
  );
}
function kn(e) {
  return (0, $.jsx)(An, { permission: e });
}
function An(e) {
  let t = (0, Z.c)(2),
    { permission: n } = e,
    r = Bn[n],
    i;
  return (
    t[0] === r
      ? (i = t[1])
      : ((i = (0, $.jsx)(E, { ...r })), (t[0] = r), (t[1] = i)),
    i
  );
}
function jn(e) {
  let t = (0, Z.c)(19),
    {
      availableAccessModes: n,
      canManageAccess: r,
      currentAccessMode: i,
      hasExternalVisitors: a,
      isWorkspaceAccount: o,
      selectedAccessMode: s,
      onAccessModeChange: c,
    } = e,
    l,
    u,
    d;
  if (t[0] !== n || t[1] !== r || t[2] !== i || t[3] !== o) {
    let e = dt({
      availableAccessModes: n,
      currentAccessMode: i,
      isWorkspaceAccount: o,
    });
    ((l = ut), (u = `thumbnail`));
    let a;
    (t[7] === r
      ? (a = t[8])
      : ((a = (e) => {
          let { disabled: t, value: n } = e;
          return { disabled: t || !r, icon: Mn(n), value: n };
        }),
        (t[7] = r),
        (t[8] = a)),
      (d = e.map(a)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = o),
      (t[4] = l),
      (t[5] = u),
      (t[6] = d));
  } else ((l = t[4]), (u = t[5]), (d = t[6]));
  let f;
  t[9] !== a || t[10] !== o
    ? ((f = (e) =>
        e === `custom` && !o && !a
          ? (0, $.jsx)(E, {
              id: `appgenAccess.state.personalOwnerOnly`,
              defaultMessage: `Just me`,
              description: `Label for a personal site whose access is limited to its owner`,
            })
          : (0, $.jsx)(E, { ...Bn[e] })),
      (t[9] = a),
      (t[10] = o),
      (t[11] = f))
    : (f = t[11]);
  let p;
  return (
    t[12] !== l ||
    t[13] !== c ||
    t[14] !== s ||
    t[15] !== u ||
    t[16] !== d ||
    t[17] !== f
      ? ((p = (0, $.jsx)(l, {
          iconVariant: u,
          options: d,
          value: s,
          renderLabel: f,
          onChange: c,
        })),
        (t[12] = l),
        (t[13] = c),
        (t[14] = s),
        (t[15] = u),
        (t[16] = d),
        (t[17] = f),
        (t[18] = p))
      : (p = t[18]),
    p
  );
}
function Mn(e) {
  switch (e) {
    case `admins_only`:
    case `custom`:
      return (0, $.jsx)(r, {});
    case `workspace_all`:
      return (0, $.jsx)(T, {});
    case `public`:
      return (0, $.jsx)(F, {});
  }
}
function Nn(e) {
  let n = (0, Z.c)(31),
    {
      accessMode: r,
      canManageProjectSharing: a,
      hasPendingAccessChange: s,
      hasPendingProfilePinChange: c,
      isSaving: l,
      isSaveDisabled: u,
      liveUrl: d,
      projectId: p,
      showVisitAction: m,
      source: h,
      onCancelChanges: g,
      onClose: _,
    } = e,
    v = Te(f),
    y = P(),
    b;
  n[0] === d
    ? (b = n[1])
    : ((b = Pn({ action: `copyLink`, liveUrl: d })), (n[0] = d), (n[1] = b));
  let x = b,
    C;
  n[2] === d
    ? (C = n[3])
    : ((C = Pn({ action: `visit`, liveUrl: d })), (n[2] = d), (n[3] = C));
  let w = C,
    T = d == null && !a,
    D;
  n[4] === y
    ? (D = n[5])
    : ((D = y.formatMessage({
        id: `appgenShareDialog.publish.ownerRequired`,
        defaultMessage: `Only the owner can publish the first version`,
        description: `Tooltip explaining why only the owner can publish a Site`,
      })),
      (n[4] = y),
      (n[5] = D));
  let O = D,
    k;
  n[6] !== r || n[7] !== s
    ? ((k =
        s && r === `public`
          ? (0, $.jsx)(E, {
              id: `appgenShareDialog.publish`,
              defaultMessage: `Publish`,
              description: `Button label for publishing a site to the public internet`,
            })
          : void 0),
      (n[6] = r),
      (n[7] = s),
      (n[8] = k))
    : (k = n[8]);
  let A = s || c,
    j;
  n[9] !== r ||
  n[10] !== x ||
  n[11] !== T ||
  n[12] !== s ||
  n[13] !== c ||
  n[14] !== y ||
  n[15] !== d ||
  n[16] !== p ||
  n[17] !== O ||
  n[18] !== v ||
  n[19] !== m ||
  n[20] !== h ||
  n[21] !== w
    ? ((j =
        d === void 0 || s || c
          ? null
          : (0, $.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [
                T
                  ? (0, $.jsx)(le, {
                      tooltipContent: O,
                      children: (0, $.jsx)(`span`, {
                        "aria-disabled": `true`,
                        "aria-label": y.formatMessage({
                          id: `appgenShareDialog.publish`,
                          defaultMessage: `Publish`,
                          description: `Button label for publishing a site to the public internet`,
                        }),
                        className: `inline-flex`,
                        role: `button`,
                        tabIndex: 0,
                        children: (0, $.jsx)(Se, {
                          "aria-hidden": `true`,
                          color: `secondary`,
                          disabled: !0,
                          size: `xl`,
                          children: (0, $.jsx)(E, {
                            id: `appgenShareDialog.publish`,
                            defaultMessage: `Publish`,
                            description: `Button label for publishing a site to the public internet`,
                          }),
                        }),
                      }),
                    })
                  : null,
                m && !T
                  ? (0, $.jsx)(le, {
                      tooltipContent: w,
                      children: (0, $.jsx)(`span`, {
                        className: `inline-flex`,
                        children: (0, $.jsxs)(Se, {
                          color: `primary`,
                          variant: `outline`,
                          disabled: d == null,
                          size: `xl`,
                          onClick: (e) => {
                            d != null &&
                              ct({
                                event: e,
                                href: d,
                                initiator: `mcp_app_resource`,
                                openTarget: `external-browser`,
                              });
                          },
                          children: [
                            d == null
                              ? null
                              : (0, $.jsx)(Ue, {
                                  className: `icon-xs`,
                                  ExternalIcon: H,
                                  href: d,
                                  openTarget: `external-browser`,
                                }),
                            (0, $.jsx)(E, {
                              id: `appgenShareDialog.visit`,
                              defaultMessage: `Visit`,
                              description: `Button label for opening a live site externally`,
                            }),
                          ],
                        }),
                      }),
                    })
                  : null,
                T
                  ? null
                  : (0, $.jsx)(le, {
                      tooltipContent: x,
                      children: (0, $.jsx)(`span`, {
                        className: `inline-flex`,
                        children: (0, $.jsxs)(Se, {
                          color: `primary`,
                          variant: `outline`,
                          disabled: d == null,
                          size: `xl`,
                          onClick: () => {
                            d != null &&
                              i(d).then((e) => {
                                if (e) {
                                  try {
                                    t(v, Ie, {
                                      accessMode: r == null ? void 0 : zn[r],
                                      action:
                                        N.CODEX_SITES_SHARING_ACTION_LINK_COPIED,
                                      projectId: p,
                                      source: h,
                                    });
                                  } catch {}
                                  zt(v);
                                }
                              });
                          },
                          children: [
                            (0, $.jsx)(S, { "aria-hidden": !1, asset: o }),
                            (0, $.jsx)(E, {
                              id: `appgenShareDialog.copyLink`,
                              defaultMessage: `Copy link`,
                              description: `Button label for copying a live site URL`,
                            }),
                          ],
                        }),
                      }),
                    }),
              ],
            })),
      (n[9] = r),
      (n[10] = x),
      (n[11] = T),
      (n[12] = s),
      (n[13] = c),
      (n[14] = y),
      (n[15] = d),
      (n[16] = p),
      (n[17] = O),
      (n[18] = v),
      (n[19] = m),
      (n[20] = h),
      (n[21] = w),
      (n[22] = j))
    : (j = n[22]);
  let M;
  return (
    n[23] !== u ||
    n[24] !== l ||
    n[25] !== g ||
    n[26] !== _ ||
    n[27] !== k ||
    n[28] !== A ||
    n[29] !== j
      ? ((M = (0, $.jsx)(Ht, {
          saveLabel: k,
          onCancel: g,
          onClose: _,
          disabled: u,
          hasPendingAccessChange: A,
          hasPendingInvitees: !1,
          copyLink: j,
          isSaving: l,
        })),
        (n[23] = u),
        (n[24] = l),
        (n[25] = g),
        (n[26] = _),
        (n[27] = k),
        (n[28] = A),
        (n[29] = j),
        (n[30] = M))
      : (M = n[30]),
    M
  );
}
function Pn({ action: e, liveUrl: t }) {
  if (t == null)
    switch (e) {
      case `copyLink`:
        return (0, $.jsx)(E, {
          id: `appgenShareDialog.copyLinkDisabled.notPublished`,
          defaultMessage: `Publish this site to copy its link`,
          description: `Tooltip explaining why the site share dialog copy link button is disabled`,
        });
      case `visit`:
        return (0, $.jsx)(E, {
          id: `appgenShareDialog.visitDisabled.notPublished`,
          defaultMessage: `Publish this site before visiting it`,
          description: `Tooltip explaining why the site share dialog visit button is disabled`,
        });
    }
  return null;
}
function Fn(e) {
  let t = Nt(e);
  return {
    chipLabel: t.chipLabel,
    colorKey: t.colorKey,
    id: `user:${e.account_user_id ?? e.email}`,
    label: t.label,
    secondaryLabel: t.secondaryLabel,
    target: { kind: `user`, user: e },
  };
}
function In(e) {
  return {
    id: `external:${e}`,
    label: e,
    target: { kind: `external`, email: e },
  };
}
var Z, Q, $, Ln, Rn, zn, Bn;
function Vn() {
  return (Vn = e(() => {
    ((Z = je()),
      w(),
      ke(),
      $e(),
      ee(),
      fe(),
      Ne(),
      xe(),
      R(),
      (Q = he()),
      D(),
      Pe(),
      yt(),
      d(),
      O(),
      bt(),
      Le(),
      tt(),
      de(),
      Je(),
      Ge(),
      M(),
      B(),
      te(),
      j(),
      Ye(),
      L(),
      wt(),
      W(),
      Ot(),
      _e(),
      b(),
      K(),
      at(),
      kt(),
      jt(),
      Lt(),
      Be(),
      Bt(),
      Re(),
      Vt(),
      Ut(),
      lt(),
      ot(),
      qe(),
      V(),
      g(),
      Ft(),
      ie(),
      p(),
      Ce(),
      Xe(),
      ft(),
      Zt(),
      k(),
      G(),
      ($ = ve()),
      (Ln = we()),
      (Rn = 1e4),
      (zn = {
        admins_only: C.CODEX_SITES_ACCESS_MODE_ADMINS_ONLY,
        custom: C.CODEX_SITES_ACCESS_MODE_CUSTOM,
        public: C.CODEX_SITES_ACCESS_MODE_PUBLIC,
        workspace_all: C.CODEX_SITES_ACCESS_MODE_WORKSPACE_ALL,
      }),
      (Bn = s({
        admins_only: {
          id: `appgenAccess.state.ownerOnly`,
          defaultMessage: `Just me`,
          description: `Label for a site whose access is limited to its owner`,
        },
        custom: {
          id: `appgenAccess.state.privatelyShared`,
          defaultMessage: `Only those invited`,
          description: `Label for a site shared privately with invited people`,
        },
        public: {
          id: `appgenAccess.state.public`,
          defaultMessage: `Anyone on the Internet`,
          description: `Label for a site shared publicly on the internet`,
        },
        workspace_all: {
          id: `appgenAccess.state.workspaceAll`,
          defaultMessage: `Anyone in this workspace with the link`,
          description: `Label for a site shared with anyone in the workspace`,
        },
        publicLabel: {
          id: `appgenAccess.label.public`,
          defaultMessage: `Public`,
          description: `Short label for the public Site audience in the upcoming sharing menu`,
        },
        workspaceLabel: {
          id: `appgenAccess.label.workspace`,
          defaultMessage: `Workspace`,
          description: `Fallback workspace label in the upcoming Site sharing menu when the account name is unavailable`,
        },
        workspaceMemberCount: {
          id: `appgenAccess.description.workspaceMemberCount`,
          defaultMessage: `{count, plural, one {# workspace member with the link can view} other {# workspace members with the link can view}}`,
          description: `Site audience description with the number of active members in the current workspace, as returned by the account service`,
        },
        admins_onlyDescription: {
          id: `appgenAccess.description.ownerOnly`,
          defaultMessage: `People who already have access can view`,
          description: `Description of restricted Site viewing access; existing editors retain their access`,
        },
        customDescription: {
          id: `appgenAccess.description.invited`,
          defaultMessage: `You and people you’ve added can view`,
          description: `Description of private Site audience access for invited people`,
        },
        workspace_allDescription: {
          id: `appgenAccess.description.workspace`,
          defaultMessage: `Workspace members with the link can view`,
          description: `Description of workspace-wide Site viewing access while the member count is unavailable`,
        },
        publicDescription: {
          id: `appgenAccess.description.public`,
          defaultMessage: `Anyone on the internet with the link can view`,
          description: `Description of public Site viewing access when public sharing is permitted`,
        },
        edit: {
          id: `appgenShareDialog.permission.editor`,
          defaultMessage: `Editor`,
          description: `Editor role label in the site share dialog`,
        },
        editDescription: {
          id: `appgenShareDialog.permission.editDescription`,
          defaultMessage: `Edit the site and publish updates. Access, download, change, or delete its data.`,
          description: `Description of the editor role and its access to site data in the site sharing permission menu`,
        },
        visit: {
          id: `appgenShareDialog.permission.viewer`,
          defaultMessage: `Viewer`,
          description: `Viewer role label in the site share dialog; the other available role is Editor`,
        },
        visitDescription: {
          id: `appgenShareDialog.permission.visitDescription`,
          defaultMessage: `View and use the site.`,
          description: `Description of the viewer role in the site sharing permission menu`,
        },
      })));
  }))();
}
Vn();
export { yn as AppgenRemoveAccessDialog, Y as AppgenShareDialog };
//# sourceMappingURL=appgen-share-dialog-c1fbe57b9a7c.js.map
