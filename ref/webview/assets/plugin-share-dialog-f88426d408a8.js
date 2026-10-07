import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  A5 as t,
  ADt as n,
  BGt as r,
  Bg as i,
  Bvt as a,
  Cat as o,
  Din as s,
  FE as c,
  FG as l,
  GDt as u,
  GJt as d,
  Gvt as f,
  Gx as p,
  HMt as m,
  Hcn as h,
  IE as g,
  KDt as _,
  KJt as v,
  KMt as ee,
  KS as te,
  LE as ne,
  ME as y,
  MKt as re,
  Mst as ie,
  N3 as b,
  Nin as x,
  Nst as S,
  Oin as C,
  PE as ae,
  PG as oe,
  QT as se,
  RE as ce,
  Rdn as w,
  Rin as le,
  Sat as ue,
  Stn as T,
  Ucn as de,
  Ux as E,
  W8 as D,
  WMt as fe,
  XT as pe,
  YS as me,
  _7t as he,
  _B as ge,
  _dn as O,
  cfn as _e,
  dYt as ve,
  dtn as k,
  eln as A,
  f7t as ye,
  ftn as be,
  kDt as xe,
  m7t as Se,
  sfn as Ce,
  uYt as we,
  udn as Te,
  vB as Ee,
  vtt as De,
  xtn as Oe,
  zg as ke,
} from "./app-shared-122c56612a72.js";
import {
  B0t as j,
  GR as Ae,
  WR as je,
  nZt as Me,
  nz as Ne,
  q0t as Pe,
  rz as Fe,
  tZt as Ie,
} from "./app-initial-69cd8dbddec5.js";
import { n as M, t as Le } from "./team-9c213a298e41.js";
import { n as Re, t as ze } from "./open-appgen-share-dialog-176bb438259c.js";
import {
  n as Be,
  r as Ve,
  t as He,
} from "./workspace-team-recipient-suggestions-84253aeb11f2.js";
import { a as Ue, r as We } from "./use-workspace-users-ee9dc4da333e.js";
import { n as Ge, t as Ke } from "./access-list-6a543ca3a14f.js";
import { n as qe, t as Je } from "./dialog-shell-a08fd04a0163.js";
import { n as N, r as P, t as Ye } from "./dialog-utils-21c4d759328d.js";
import { n as F, t as I } from "./team-avatar-fef5b0ac6318.js";
import { n as L, t as Xe } from "./group-avatar-670c39d0fc63.js";
import { n as Ze, t as Qe } from "./permission-dropdown-7ee77a60d140.js";
import {
  i as $e,
  n as R,
  r as et,
  t as tt,
} from "./access-section-8b19511c5199.js";
import { n as nt, r as z } from "./team-plugins-3a7675395626.js";
function rt(e) {
  let t = (0, at.c)(22),
    {
      actions: n,
      cancelAction: r,
      disabled: i,
      hasPendingAccessChange: a,
      hasPendingInvitees: o,
      idleActions: s,
      isSaving: c,
      size: l,
    } = e,
    u = l === void 0 ? `medium` : l,
    d;
  t[0] !== a || t[1] !== o
    ? ((d = B({ hasPendingAccessChange: a, hasPendingInvitees: o })),
      (t[0] = a),
      (t[1] = o),
      (t[2] = d))
    : (d = t[2]);
  let f = d;
  if (f == null) return s ?? null;
  let p;
  t[3] !== r || t[4] !== i || t[5] !== c || t[6] !== u
    ? ((p =
        r == null
          ? null
          : (0, V.jsx)(y, {
              color: `secondary`,
              disabled: (r.disabled ?? i) || c,
              size: u,
              onClick: r.onClick,
              children: (0, V.jsx)(x, {
                id: `shareDialog.primaryAction.cancel`,
                defaultMessage: `Cancel`,
                description: `Button label for cancelling staged changes in a share dialog`,
              }),
            })),
      (t[3] = r),
      (t[4] = i),
      (t[5] = c),
      (t[6] = u),
      (t[7] = p))
    : (p = t[7]);
  let m = n[f],
    h = n[f],
    g;
  t[8] !== f || t[9] !== n || t[10] !== c
    ? ((g = c
        ? (0, V.jsx)(x, {
            id: `shareDialog.primaryAction.saving`,
            defaultMessage: `Saving`,
            description: `Button label while a share dialog saves permissions or invites`,
          })
        : (n[f].label ?? (0, V.jsx)(it, { action: f }))),
      (t[8] = f),
      (t[9] = n),
      (t[10] = c),
      (t[11] = g))
    : (g = t[11]);
  let _;
  t[12] !== i ||
  t[13] !== c ||
  t[14] !== u ||
  t[15] !== m.onClick ||
  t[16] !== h.type ||
  t[17] !== g
    ? ((_ = (0, V.jsx)(y, {
        "aria-busy": c,
        color: `primary`,
        disabled: i,
        loading: c,
        size: u,
        onClick: m.onClick,
        type: h.type,
        children: g,
      })),
      (t[12] = i),
      (t[13] = c),
      (t[14] = u),
      (t[15] = m.onClick),
      (t[16] = h.type),
      (t[17] = g),
      (t[18] = _))
    : (_ = t[18]);
  let v;
  return (
    t[19] !== p || t[20] !== _
      ? ((v = (0, V.jsxs)(`div`, {
          className: `flex max-w-full shrink-0 flex-wrap items-center justify-end gap-3`,
          children: [p, _],
        })),
        (t[19] = p),
        (t[20] = _),
        (t[21] = v))
      : (v = t[21]),
    v
  );
}
function it(e) {
  let t = (0, at.c)(2),
    { action: n } = e;
  switch (n) {
    case `invite`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, V.jsx)(x, {
              id: `shareDialog.primaryAction.invite`,
              defaultMessage: `Invite`,
              description: `Button label for inviting selected people or groups in a share dialog`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `share`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, V.jsx)(x, {
              id: `shareDialog.primaryAction.save`,
              defaultMessage: `Save`,
              description: `Button label for saving a share dialog access change`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
  }
}
function B({ hasPendingAccessChange: e, hasPendingInvitees: t }) {
  return !e && !t ? null : e && !t ? `share` : `invite`;
}
var at, V;
function H() {
  return (H = e(() => {
    ((at = Ce()), C(), ae(), (V = A()));
  }))();
}
function ot({ teams: e, query: t, existingGroupIds: n, selectedGroupIds: r }) {
  let i = t.trim().toLocaleLowerCase();
  if (e == null) return;
  let a = new Set([...n, ...r]);
  return {
    id: `teams`,
    label:
      i.length === 0
        ? (0, U.jsx)(x, {
            id: `plugins.detail.shareDialog.teams.yourTeams`,
            defaultMessage: `Your teams`,
            description: `Section heading for the user's teams suggested before entering a plugin share search`,
          })
        : (0, U.jsx)(x, {
            id: `plugins.detail.shareDialog.teams`,
            defaultMessage: `Teams`,
            description: `Section heading for matching teams in the plugin share dialog`,
          }),
    options: e
      .filter((e) => e.name.toLocaleLowerCase().includes(i) && !a.has(e.id))
      .map((e) => ({
        avatar: (0, U.jsx)(I, { avatar: e.avatar, size: `small` }),
        chipLabel: e.name,
        id: `group:${e.id}`,
        label: e.name,
        target: {
          kind: `group`,
          group: { id: e.id, name: e.name, num_members: null },
        },
      })),
  };
}
var U, st;
function ct() {
  return (ct = e(() => {
    (C(),
      F(),
      (U = A()),
      (st = s({
        invite: {
          id: `plugins.detail.shareDialog.teams.invite`,
          defaultMessage: `Add people or teams`,
          description: `Placeholder and accessible label for inviting people or teams to a plugin`,
        },
        noMatches: {
          id: `plugins.detail.shareDialog.teams.noMatches`,
          defaultMessage: `No matching people or teams`,
          description: `Empty search results in the plugin share dialog`,
        },
        noInvitees: {
          id: `plugins.detail.shareDialog.teams.noInvitees`,
          defaultMessage: `No people or teams invited yet`,
          description: `Empty access list in the plugin share dialog`,
        },
      })));
  }))();
}
function lt(e) {
  let t = (0, G.c)(27),
    { state: n } = e,
    r = be(),
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = { state: n, value: `auto`, shouldAnimate: !1 }),
      (t[0] = n),
      (t[1] = i));
  let [a, o] = (0, pt.useState)(i),
    s;
  t[2] === n
    ? (s = t[3])
    : ((s = (e) => {
        let t = Math.ceil(e.contentRect.width);
        t <= 0 ||
          o((e) =>
            e.state === n && e.value === t
              ? e
              : {
                  state: n,
                  value: t,
                  shouldAnimate: e.value !== `auto` && e.state !== n,
                },
          );
      }),
      (t[2] = n),
      (t[3] = s));
  let c = p(s),
    l;
  t[4] === n
    ? (l = t[5])
    : ((l = (0, K.jsx)(y, {
        className: `max-w-full justify-center overflow-hidden`,
        color: `primary`,
        size: `medium`,
        children: (0, K.jsx)(W, { state: n }),
      })),
      (t[4] = n),
      (t[5] = l));
  let u;
  t[6] !== c || t[7] !== l
    ? ((u = (0, K.jsx)(`div`, {
        ref: c,
        "aria-hidden": !0,
        className: `pointer-events-none invisible fixed top-0 left-0 min-w-max`,
        children: l,
      })),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u))
    : (u = t[8]);
  let d = n === `progress` ? `justify-start` : `justify-center`,
    f;
  t[9] === d
    ? (f = t[10])
    : ((f = h(`max-w-full overflow-hidden`, d)), (t[9] = d), (t[10] = f));
  let m;
  t[11] === a.value
    ? (m = t[12])
    : ((m = { width: a.value }), (t[11] = a.value), (t[12] = m));
  let g;
  t[13] !== a.shouldAnimate || t[14] !== a.value || t[15] !== r
    ? ((g = r || a.value === `auto` || !a.shouldAnimate ? { duration: 0 } : St),
      (t[13] = a.shouldAnimate),
      (t[14] = a.value),
      (t[15] = r),
      (t[16] = g))
    : (g = t[16]);
  let _;
  t[17] === n
    ? (_ = t[18])
    : ((_ = (0, K.jsx)(W, { state: n })), (t[17] = n), (t[18] = _));
  let v;
  t[19] !== f || t[20] !== m || t[21] !== g || t[22] !== _
    ? ((v = (0, K.jsx)(mt, {
        className: f,
        animate: m,
        color: `primary`,
        initial: !1,
        size: `medium`,
        transition: g,
        type: `submit`,
        children: _,
      })),
      (t[19] = f),
      (t[20] = m),
      (t[21] = g),
      (t[22] = _),
      (t[23] = v))
    : (v = t[23]);
  let ee;
  return (
    t[24] !== v || t[25] !== u
      ? ((ee = (0, K.jsxs)(K.Fragment, { children: [u, v] })),
        (t[24] = v),
        (t[25] = u),
        (t[26] = ee))
      : (ee = t[26]),
    ee
  );
}
function W(e) {
  let t = (0, G.c)(7),
    { state: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r =
        n === `creating` || n === `progress`
          ? (0, K.jsx)(c, { className: `icon-xs` })
          : n === `copied`
            ? (0, K.jsx)(ne, { asset: ie })
            : (0, K.jsx)(ne, { asset: o })),
      (t[0] = n),
      (t[1] = r));
  let i;
  t[2] === n
    ? (i = t[3])
    : ((i = (0, K.jsx)(`span`, {
        className: `inline-block`,
        children:
          n === `copied`
            ? (0, K.jsx)(x, {
                id: `plugins.detail.shareDialog.copied`,
                defaultMessage: `Copied`,
                description: `Button label after copying a plugin share link`,
              })
            : n === `progress`
              ? (0, K.jsx)(ut, {})
              : (0, K.jsx)(x, {
                  id: `plugins.detail.shareDialog.copyLink`,
                  defaultMessage: `Copy link`,
                  description: `Button label for copying a plugin share link`,
                }),
      })),
      (t[2] = n),
      (t[3] = i));
  let a;
  return (
    t[4] !== r || t[5] !== i
      ? ((a = (0, K.jsxs)(K.Fragment, { children: [r, i] })),
        (t[4] = r),
        (t[5] = i),
        (t[6] = a))
      : (a = t[6]),
    a
  );
}
function ut() {
  let e = (0, G.c)(5);
  if (be()) {
    let t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, K.jsx)(x, { ...wt[0] })), (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  let t;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, K.jsx)(`span`, {
        className: `sr-only`,
        children: (0, K.jsx)(x, { ...wt[0] }),
      })),
      (e[1] = t))
    : (t = e[1]);
  let n;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = wt.map(ft)), (e[2] = n))
    : (n = e[2]);
  let r;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = { y: xt }), (e[3] = r))
    : (r = e[3]);
  let i;
  return (
    e[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, K.jsxs)(K.Fragment, {
          children: [
            t,
            (0, K.jsxs)(`span`, {
              "aria-hidden": !0,
              className: `inline-grid h-[18px] overflow-hidden leading-[18px]`,
              children: [
                n,
                (0, K.jsx)(T.span, {
                  animate: r,
                  className: `col-start-1 row-start-1 flex flex-col`,
                  initial: { y: _t },
                  transition: { duration: yt, ease: `easeInOut`, times: bt },
                  children: wt.map(dt),
                }),
              ],
            }),
          ],
        })),
        (e[4] = i))
      : (i = e[4]),
    i
  );
}
function dt(e) {
  return (0, K.jsx)(
    `span`,
    {
      className: `h-[18px] whitespace-nowrap`,
      children: (0, K.jsx)(x, { ...e }),
    },
    e.id,
  );
}
function ft(e) {
  return (0, K.jsx)(
    `span`,
    {
      className: `invisible col-start-1 row-start-1 whitespace-nowrap`,
      children: (0, K.jsx)(x, { ...e }),
    },
    `${e.id}-measure`,
  );
}
var G, pt, K, mt, ht, q, gt, _t, J, vt, yt, bt, xt, St, Ct, wt;
function Tt() {
  return (Tt = e(() => {
    ((G = Ce()),
      S(),
      ue(),
      de(),
      Oe(),
      k(),
      (pt = _e()),
      C(),
      ae(),
      ce(),
      g(),
      E(),
      (K = A()),
      (mt = T.create(y)),
      (ht = 2.4),
      (q = 0.35),
      (gt = 0.32),
      (_t = 18),
      (J = 0.51),
      (vt = [
        [0, 1],
        ...Array.from({ length: 4 }, (e, t) => {
          let n = J + ht * t;
          return [
            [n, 1 - t],
            [n + gt, -t],
          ];
        }).flat(),
      ]),
      (yt = vt.at(-1)?.[0] ?? 0),
      (bt = vt.map(([e]) => e / yt)),
      (xt = vt.map(([, e]) => e * _t)),
      (St = { type: `spring`, duration: q, bounce: 0.02 }),
      (Ct = s({
        preparingPlugin: {
          id: `plugins.detail.shareDialog.preparingPlugin`,
          defaultMessage: `Preparing your plugin`,
          description: `First animated status label while a plugin share link is being created`,
        },
        uploadingPlugin: {
          id: `plugins.detail.shareDialog.uploadingPlugin`,
          defaultMessage: `Uploading`,
          description: `Second animated status label while a plugin share link is being created`,
        },
        generatingPluginLink: {
          id: `plugins.detail.shareDialog.generatingPluginLink`,
          defaultMessage: `Generating a link`,
          description: `Third animated status label while a plugin share link is being created`,
        },
        finalizingPluginDetails: {
          id: `plugins.detail.shareDialog.finalizingPluginDetails`,
          defaultMessage: `Finalizing details`,
          description: `Fourth animated status label while a plugin share link is being created`,
        },
      })),
      (wt = [
        Ct.preparingPlugin,
        Ct.uploadingPlugin,
        Ct.generatingPluginLink,
        Ct.finalizingPluginDetails,
      ]));
  }))();
}
function Et(e) {
  let t = (0, Dt.c)(17),
    { getSiteProjectId: n, onClose: a } = e,
    o = Se(d),
    s = i(),
    c,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Y.jsx)(x, {
        id: `plugins.detail.siteShareDialog.title`,
        defaultMessage: `Give recipients access to the Site`,
        description: `Title of the reminder after sharing a plugin hosted on a Site`,
      })),
      (l = (0, Y.jsx)(x, {
        id: `plugins.detail.siteShareDialog.description`,
        defaultMessage: `People also need access to the Site to use its tools`,
        description: `Explains that sharing a Site's plugin does not grant access to the Site itself`,
      })),
      (t[0] = c),
      (t[1] = l))
    : ((c = t[0]), (l = t[1]));
  let u;
  t[2] !== n || t[3] !== s || t[4] !== a || t[5] !== o
    ? ((u = () => {
        let e = n();
        e != null &&
          Re(o, e, {
            onBeforeOpen: a,
            shouldOpen: () => s() && n() === e,
            source: r.CODEX_SITES_SHARING_SOURCE_PLUGIN_SHARING,
          });
      }),
      (t[2] = n),
      (t[3] = s),
      (t[4] = a),
      (t[5] = o),
      (t[6] = u))
    : (u = t[6]);
  let f;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Y.jsx)(x, {
        id: `plugins.detail.siteShareDialog.notNow`,
        defaultMessage: `Not now`,
        description: `Dismisses the reminder to share the Site after sharing its plugin`,
      })),
      (t[7] = f))
    : (f = t[7]);
  let p;
  t[8] === a
    ? (p = t[9])
    : ((p = (0, Y.jsx)(y, { color: `secondary`, onClick: a, children: f })),
      (t[8] = a),
      (t[9] = p));
  let m;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Y.jsx)(y, {
        color: `primary`,
        type: `submit`,
        children: (0, Y.jsx)(x, {
          id: `plugins.detail.siteShareDialog.shareSite`,
          defaultMessage: `Share Site`,
          description: `Opens Site sharing so the creator can give plugin recipients access`,
        }),
      })),
      (t[10] = m))
    : (m = t[10]);
  let h;
  t[11] === p
    ? (h = t[12])
    : ((h = (0, Y.jsxs)(Y.Fragment, { children: [p, m] })),
      (t[11] = p),
      (t[12] = h));
  let g;
  return (
    t[13] !== a || t[14] !== u || t[15] !== h
      ? ((g = (0, Y.jsx)(Je, {
          title: c,
          subtitle: l,
          onClose: a,
          onSubmit: u,
          footer: h,
          children: null,
        })),
        (t[13] = a),
        (t[14] = u),
        (t[15] = h),
        (t[16] = g))
      : (g = t[16]),
    g
  );
}
var Dt, Y;
function Ot() {
  return (Ot = e(() => {
    ((Dt = Ce()), re(), ye(), C(), ze(), ae(), v(), qe(), ke(), (Y = A()));
  }))();
}
function kt(e) {
  let t = (0, Zt.c)(106),
    {
      canShareToWorkspace: n,
      enforceAccessPermissions: r,
      getSiteProjectId: o,
      siteSharingReady: s,
      initialCanPublishToWorkspace: u,
      initialDiscoverability: f,
      initialSharePrincipals: p,
      onClose: m,
      onCopyLink: h,
      onSaveShareTargets: g,
      onUpdateSharedVersion: v,
      pluginDisplayName: ne,
      shouldShowCopyLinkCreationProgress: re,
      shouldShowUpdateSharedVersion: ie,
      sourceGizmoId: b,
    } = e,
    S = n === void 0 || n,
    C = r !== void 0 && r,
    ae = f === void 0 ? `PRIVATE` : f,
    oe = p === void 0 ? [] : p,
    se = ie !== void 0 && ie,
    ce = Se(d),
    w = le(),
    ue = i(),
    { accountId: T, userId: de } = l(),
    { data: E } = Pe(),
    D = T != null && E?.id === T && E.structure === `workspace`,
    [me, ge] = (0, Q.useState)(u),
    O = D && b != null && (S === !1 || me === !1),
    _e;
  t[0] === D ? (_e = t[1]) : ((_e = { enabled: D }), (t[0] = D), (t[1] = _e));
  let { data: k, isError: A, isFetching: ye } = he(xe, T ?? ``, _e),
    be;
  t[2] !== E || t[3] !== D || t[4] !== k?.permissions
    ? ((be =
        D &&
        ((E.account_user_role === `account-owner` && k?.permissions != null) ||
          k?.permissions?.includes(en) === !0)),
      (t[2] = E),
      (t[3] = D),
      (t[4] = k?.permissions),
      (t[5] = be))
    : (be = t[5]);
  let Ce = be,
    we;
  t[6] === E?.name
    ? (we = t[7])
    : ((we = E?.name?.trim() || null), (t[6] = E?.name), (t[7] = we));
  let Te = we,
    De = fe(`2248542797`),
    { client: Oe, isLoading: ke } = ee(),
    j = he(Ee, `2826703856`),
    Ae;
  t[8] === j
    ? (Ae = t[9])
    : ((Ae = j?.get(`enable_gpt_fe_controls`, !1)), (t[8] = j), (t[9] = Ae));
  let Me = Ae,
    Ne;
  t[10] !== T || t[11] !== j || t[12] !== Oe || t[13] !== ke
    ? ((Ne =
        !ke && j != null && Oe.getContext().user.customIDs?.account_id === T),
      (t[10] = T),
      (t[11] = j),
      (t[12] = Oe),
      (t[13] = ke),
      (t[14] = Ne))
    : (Ne = t[14]);
  let Fe = Ne,
    [M, Le] = (0, Q.useState)(!1),
    [Re, ze] = (0, Q.useState)(!1),
    [He, We] = (0, Q.useState)(!1),
    [Ge, qe] = (0, Q.useState)(!1),
    [N, P] = (0, Q.useState)(`idle`),
    F = (0, Q.useRef)(null),
    I = (0, Q.useRef)(null),
    [L, Xe] = (0, Q.useState)(``),
    [Ze, Qe] = (0, Q.useState)(null),
    $e;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($e = []), (t[15] = $e))
    : ($e = t[15]);
  let [R, et] = (0, Q.useState)($e),
    nt = It(oe, ae),
    [z, it] = (0, Q.useState)(nt),
    [B, at] = (0, Q.useState)(nt),
    V = me ?? Ce,
    H;
  t[16] !== T || t[17] !== b || t[18] !== de
    ? ((H = [`chatgpt-gizmos`, `plugin-share-source`, T, de, b]),
      (t[16] = T),
      (t[17] = b),
      (t[18] = de),
      (t[19] = H))
    : (H = t[19]);
  let U;
  t[20] !== T || t[21] !== ce || t[22] !== b
    ? ((U = async (e) => {
        let { signal: t } = e;
        if (T == null || b == null)
          throw Error(
            `Migrated plugin sharing requires a source GPT and account`,
          );
        return (
          await ce.query.cancel(xe, T),
          t.throwIfAborted(),
          await _(T),
          t.throwIfAborted(),
          await ce.get(xe, T).refetch({ throwOnError: !0 }),
          t.throwIfAborted(),
          a.safeGet(`/gizmos/{gizmo_id_or_short_url}`, {
            parameters: { path: { gizmo_id_or_short_url: b } },
            additionalHeaders: { "ChatGPT-Account-ID": T },
            expectedErrorStatuses: [401, 403, 404],
            signal: t,
          })
        );
      }),
      (t[20] = T),
      (t[21] = ce),
      (t[22] = b),
      (t[23] = U))
    : (U = t[23]);
  let ct;
  t[24] !== O || t[25] !== H || t[26] !== U
    ? ((ct = {
        queryKey: H,
        queryFn: U,
        enabled: O,
        retry: !1,
        staleTime: 0,
        refetchOnMount: `always`,
        refetchOnWindowFocus: !1,
      }),
      (t[24] = O),
      (t[25] = H),
      (t[26] = U),
      (t[27] = ct))
    : (ct = t[27]);
  let { data: W, isError: ut, isFetching: dt } = ve(ct),
    ft;
  t[28] === k?.share_settings
    ? (ft = t[29])
    : ((ft = tn.safeParse(k?.share_settings).data?.gpt_share_setting),
      (t[28] = k?.share_settings),
      (t[29] = ft));
  let G = ft,
    pt;
  t[30] !== T ||
  t[31] !== E?.account_user_id ||
  t[32] !== Me ||
  t[33] !== dt ||
  t[34] !== ye ||
  t[35] !== O ||
  t[36] !== W ||
  t[37] !== ut ||
  t[38] !== G ||
  t[39] !== Fe ||
  t[40] !== k?.permissions ||
  t[41] !== A
    ? ((pt =
        O &&
        !ut &&
        !dt &&
        W?.gizmo.current_user_permission?.can_read === !0 &&
        W.gizmo.workspace_id === T &&
        W.gizmo.author.user_id === E?.account_user_id &&
        !A &&
        !ye &&
        Fe &&
        (G === `anyone` || G === `workspace_only`) &&
        (!Me ||
          k?.permissions?.includes(`chatgpt.workspace.gpt.share_workspace`) ===
            !0)),
      (t[30] = T),
      (t[31] = E?.account_user_id),
      (t[32] = Me),
      (t[33] = dt),
      (t[34] = ye),
      (t[35] = O),
      (t[36] = W),
      (t[37] = ut),
      (t[38] = G),
      (t[39] = Fe),
      (t[40] = k?.permissions),
      (t[41] = A),
      (t[42] = pt))
    : (pt = t[42]);
  let K = pt,
    mt = (z === `workspace` && !S) || (z === `workspaceListed` && !V),
    ht = Wt(oe),
    [q, gt] = (0, Q.useState)(() => Lt(oe)),
    _t = he(Ve, T ?? ``),
    J = D && _t,
    {
      data: vt,
      isError: yt,
      isLoading: bt,
    } = he(Be, T ?? ``, { enabled: J }) ?? {},
    { data: xt, isError: St, isPending: Ct } = Ue(L),
    wt = Ye({
      currentAccountUserId: E?.account_user_id,
      existingAccountUserIds: q.flatMap(Ft),
      selectedAccountUserIds: R.flatMap(Pt),
      workspaceUsers: xt,
    }),
    Tt = q.flatMap(Nt),
    Dt = R.flatMap(Mt),
    Y = J
      ? ot({
          teams: yt ? void 0 : vt,
          query: L,
          existingGroupIds: Tt,
          selectedGroupIds: Dt,
        })
      : void 0,
    Ot;
  t[43] === L ? (Ot = t[44]) : ((Ot = L.trim()), (t[43] = L), (t[44] = Ot));
  let kt = Ot.length > 0,
    Rt =
      ((kt && Ct) || (J && bt)) &&
      (!kt || (wt?.length ?? 0) === 0) &&
      (Y?.options.length ?? 0) === 0
        ? void 0
        : [
            ...(Y ? [Y] : []),
            {
              id: `people`,
              label: (0, $.jsx)(x, {
                id: `plugins.detail.shareDialog.people`,
                defaultMessage: `People`,
                description: `Section heading for people invite results in the plugin share dialog`,
              }),
              options: kt ? (wt?.map(zt) ?? []) : [],
            },
          ],
    Bt = B !== z,
    X = R.length > 0,
    Z = N === `creating` || N === `progress` || M || He,
    qt = se && !Ge && v != null && !X && !Bt,
    Jt,
    Yt;
  (t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Jt = () => () => {
        (F.current != null && clearTimeout(F.current),
          I.current != null && clearTimeout(I.current));
      }),
      (Yt = []),
      (t[45] = Jt),
      (t[46] = Yt))
    : ((Jt = t[45]), (Yt = t[46])),
    (0, Q.useEffect)(Jt, Yt));
  let Xt = async (e, t) => {
      if (
        Z ||
        (C &&
          t !== z &&
          (mt || (t === `workspace` && !S) || (t === `workspaceListed` && !V)))
      )
        return !1;
      let n =
        t === `workspace`
          ? (ht ??
            (T == null
              ? null
              : {
                  principal_type: `workspace`,
                  principal_id: T,
                  role: `reader`,
                }))
          : null;
      return t === `workspace` && n == null
        ? !1
        : (Le(!0),
          (async () => {
            try {
              let r = Ut(e, n),
                i = t === `workspaceListed` ? `LISTED` : null,
                { canPublishToWorkspace: a, principals: o } =
                  i == null ? await g(r) : await g(r, i);
              a != null && ge(a);
              let s = It(o, i);
              return (
                gt(Lt(o)),
                it(s),
                at((e) => (e === z ? s : e)),
                P(`idle`),
                !0
              );
            } catch {
              return (ze(!1), !1);
            }
          })().finally(() => {
            Le(!1);
          }));
    },
    nn = (e) => {
      S && Xt(e, z);
    },
    rn;
  t[47] !== o || t[48] !== ue || t[49] !== s
    ? ((rn = () => {
        let e = o?.() != null;
        return (
          ze(e),
          e ||
            s?.then(() => {
              ue() && ze(o?.() != null);
            }),
          e
        );
      }),
      (t[47] = o),
      (t[48] = ue),
      (t[49] = s),
      (t[50] = rn))
    : (rn = t[50]);
  let an = rn,
    on = async () => {
      if (Z) return;
      if (R.length > 0) {
        let e = [...q, ...R.map(jt)];
        (await Xt(e, B)) && (et([]), Xe(``), an());
        return;
      }
      if (Bt) {
        (await Xt(q, B)) &&
          (z === `invited` || B === `workspaceListed`) &&
          an();
        return;
      }
      let e = re?.() === !0,
        t = N === `copied`;
      (t && F.current != null && (clearTimeout(F.current), (F.current = null)),
        e &&
          (P(`creating`),
          (I.current = setTimeout(() => {
            (P(`progress`), (I.current = null));
          }, $t))));
      let { canPublishToWorkspace: n, didCopy: r } = await h();
      if (
        (n != null && ge(n),
        I.current != null && (clearTimeout(I.current), (I.current = null)),
        r)
      ) {
        if (an()) return;
        (P(`copied`),
          F.current != null && clearTimeout(F.current),
          (F.current = setTimeout(() => {
            P(`idle`);
          }, Qt)));
        return;
      }
      if (e) {
        P(`idle`);
        return;
      }
      t &&
        (F.current = setTimeout(() => {
          P(`idle`);
        }, Qt));
    },
    sn;
  t[51] !== Z || t[52] !== v
    ? ((sn = async () => {
        v == null ||
          Z ||
          (We(!0),
          await (async () => {
            try {
              (await v(), qe(!0));
            } catch {
              return;
            }
          })().finally(() => {
            We(!1);
          }));
      }),
      (t[51] = Z),
      (t[52] = v),
      (t[53] = sn))
    : (sn = t[53]);
  let cn = sn,
    ln;
  t[54] === ne
    ? (ln = t[55])
    : ((ln = (0, $.jsx)(x, {
        id: `plugins.detail.shareDialog.title`,
        defaultMessage: `Share {name}`,
        description: `Title for the plugin sharing dialog`,
        values: { name: ne },
      })),
      (t[54] = ne),
      (t[55] = ln));
  let un = ln,
    dn;
  t[56] !== J || t[57] !== w
    ? ((dn = J
        ? w.formatMessage(st.invite)
        : w.formatMessage({
            id: `plugins.detail.shareDialog.peopleSearch`,
            defaultMessage: `Add people`,
            description: `Placeholder and accessible label for searching workspace people in the plugin share dialog when team discovery is unavailable`,
          })),
      (t[56] = J),
      (t[57] = w),
      (t[58] = dn))
    : (dn = t[58]);
  let fn = dn;
  if (Re && o != null && !Z && !X && !Bt && L === ``) {
    let e;
    return (
      t[59] !== o || t[60] !== m
        ? ((e = (0, $.jsx)(Et, { getSiteProjectId: o, onClose: m })),
          (t[59] = o),
          (t[60] = m),
          (t[61] = e))
        : (e = t[61]),
      e
    );
  }
  let pn;
  t[62] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pn = { invite: { type: `submit` }, share: { type: `submit` } }),
      (t[62] = pn))
    : (pn = t[62]);
  let mn;
  t[63] !== X || t[64] !== z
    ? ((mn = X
        ? {
            onClick: (e) => {
              (e.preventDefault(), et([]), Xe(``), P(`idle`));
            },
          }
        : {
            onClick: (e) => {
              (e.preventDefault(), at(z), P(`idle`));
            },
          }),
      (t[63] = X),
      (t[64] = z),
      (t[65] = mn))
    : (mn = t[65]);
  let hn;
  t[66] !== N || t[67] !== M
    ? ((hn = M
        ? (0, $.jsxs)(y, {
            color: `primary`,
            disabled: !0,
            size: `medium`,
            children: [
              (0, $.jsx)(c, { className: `icon-xs` }),
              (0, $.jsx)(x, {
                id: `plugins.detail.shareDialog.saving`,
                defaultMessage: `Saving`,
                description: `Button label shown while plugin share settings are being saved`,
              }),
            ],
          })
        : (0, $.jsx)(lt, { state: N })),
      (t[66] = N),
      (t[67] = M),
      (t[68] = hn))
    : (hn = t[68]);
  let gn;
  t[69] !== X ||
  t[70] !== Bt ||
  t[71] !== M ||
  t[72] !== Z ||
  t[73] !== mn ||
  t[74] !== hn
    ? ((gn = (0, $.jsx)(rt, {
        actions: pn,
        cancelAction: mn,
        disabled: Z,
        hasPendingAccessChange: Bt,
        hasPendingInvitees: X,
        idleActions: hn,
        isSaving: M,
      })),
      (t[69] = X),
      (t[70] = Bt),
      (t[71] = M),
      (t[72] = Z),
      (t[73] = mn),
      (t[74] = hn),
      (t[75] = gn))
    : (gn = t[75]);
  let _n;
  t[76] === S
    ? (_n = t[77])
    : ((_n =
        S === !1
          ? (0, $.jsx)(x, {
              id: `plugins.detail.shareDialog.invitingUnavailableTooltip`,
              defaultMessage: `Plugin sharing isn't enabled for your role or workspace`,
              description: `Neutral tooltip on the disabled Add people or teams field in the Share Plugin modal. Explains to a workspace user that inviting people or teams to this plugin is unavailable for their role or workspace. Shown on hover or keyboard focus only after sharing permission is confirmed denied, not while permissions load. Publishing to the workspace directory is a separate permission and may still be available.`,
            })
          : null),
      (t[76] = S),
      (t[77] = _n));
  let vn;
  if (t[78] !== w || t[79] !== R) {
    let e;
    (t[81] === w
      ? (e = t[82])
      : ((e = (e) => Vt(e, w)), (t[81] = w), (t[82] = e)),
      (vn = R.map(e)),
      (t[78] = w),
      (t[79] = R),
      (t[80] = vn));
  } else vn = t[80];
  let yn, bn;
  t[83] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((yn = (e) => {
        et((t) => t.filter((t) => Ht(t) !== Ht(e.target)));
      }),
      (bn = (e) => {
        et((t) => [...t, e.target]);
      }),
      (t[83] = yn),
      (t[84] = bn))
    : ((yn = t[83]), (bn = t[84]));
  let xn;
  t[85] === w
    ? (xn = t[86])
    : ((xn = (e) =>
        w.formatMessage(
          {
            id: `plugins.detail.shareDialog.removeSelectedUser`,
            defaultMessage: `Remove {name}`,
            description: `Accessible label for removing a selected workspace share target from the plugin share dialog`,
          },
          { name: e.chipLabel ?? e.label },
        )),
      (t[85] = w),
      (t[86] = xn));
  let Sn;
  t[87] !== qt || t[88] !== cn || t[89] !== He
    ? ((Sn = qt
        ? (0, $.jsx)(te, {
            children: (0, $.jsx)(Ie, {
              content: (0, $.jsx)(x, {
                id: `plugins.detail.shareDialog.sharedVersionOutOfDate`,
                defaultMessage: `Shared version is out of date`,
                description: `Status text shown in the plugin share dialog when the local plugin version is newer than the shared version`,
              }),
              customCtas: (0, $.jsx)(y, {
                color: `secondary`,
                loading: He,
                onClick: () => {
                  cn();
                },
                children: (0, $.jsx)(x, {
                  id: `plugins.detail.shareDialog.updateSharedVersion`,
                  defaultMessage: `Update`,
                  description: `Button label for uploading a newer local plugin version to an existing plugin share`,
                }),
              }),
              stackOnNarrow: !0,
            }),
          })
        : null),
      (t[87] = qt),
      (t[88] = cn),
      (t[89] = He),
      (t[90] = Sn))
    : (Sn = t[90]);
  let Cn = tt,
    wn = C && (Z || mt),
    Tn = K && S === !1,
    En = K && me === !1,
    Dn;
  t[91] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Dn = (e) => {
        at(e);
      }),
      (t[91] = Dn))
    : (Dn = t[91]);
  let On;
  t[92] !== V ||
  t[93] !== S ||
  t[94] !== B ||
  t[95] !== wn ||
  t[96] !== Tn ||
  t[97] !== En ||
  t[98] !== Te
    ? ((On = (0, $.jsx)(Gt, {
        canPublishToWorkspace: V,
        canShareToWorkspace: S,
        disabled: wn,
        shareAccess: B,
        showUnavailableSharing: Tn,
        showUnavailablePublishing: En,
        workspaceName: Te,
        onShareAccessChange: Dn,
      })),
      (t[92] = V),
      (t[93] = S),
      (t[94] = B),
      (t[95] = wn),
      (t[96] = Tn),
      (t[97] = En),
      (t[98] = Te),
      (t[99] = On))
    : (On = t[99]);
  let kn =
      q.length === 0
        ? (0, $.jsx)(`div`, {
            className: `text-sm text-codex-description`,
            children: (0, $.jsx)(x, {
              id: `plugins.detail.shareDialog.noInvitedShareTargets`,
              defaultMessage: `No people or teams invited yet`,
              description: `Empty state shown when no people or teams have been invited to a plugin yet`,
            }),
          })
        : (0, $.jsx)(Ke, {
            entries: q.map((e) => ({
              id: `${e.type}:${e.id}`,
              label: e.name,
              isTeam: e.type === `group`,
              isOwner: e.role === `owner`,
              row: (0, $.jsx)(Kt, {
                disabled: Z || !S,
                isEditorRoleEnabled: De,
                isTeam:
                  e.type === `group` && vt?.some((t) => t.id === e.id) === !0,
                principal: e,
                onRoleChange: (t) => {
                  nn(
                    q.map((n) =>
                      n.type === e.type && n.id === e.id
                        ? { ...n, role: t }
                        : n,
                    ),
                  );
                },
                onRemoveAccess: () => {
                  nn(q.filter((t) => t.type !== e.type || t.id !== e.id));
                },
              }),
            })),
          }),
    An;
  t[100] === kn
    ? (An = t[101])
    : ((An = (0, $.jsx)(`div`, {
        className: `flex flex-col gap-3`,
        children: kn,
      })),
      (t[100] = kn),
      (t[101] = An));
  let jn;
  return (
    t[102] !== Cn || t[103] !== On || t[104] !== An
      ? ((jn = (0, $.jsxs)(Cn, { children: [On, An] })),
        (t[102] = Cn),
        (t[103] = On),
        (t[104] = An),
        (t[105] = jn))
      : (jn = t[105]),
    (0, $.jsxs)(Je, {
      title: un,
      onClose: m,
      onOpenAutoFocus: At,
      onPortalContainerChange: Qe,
      onSubmit: () => {
        on();
      },
      footer: gn,
      children: [
        (0, $.jsx)(te, {
          children: (0, $.jsx)(pe, {
            tooltipContent: _n,
            children: (0, $.jsx)(`div`, {
              "aria-disabled": S === !1 || void 0,
              "aria-label": S === !1 ? fn : void 0,
              role: S === !1 ? `button` : void 0,
              tabIndex: S === !1 ? 0 : void 0,
              children: (0, $.jsx)(je, {
                searchStatus: {
                  peopleError: kt && St,
                  teamsError: J && yt,
                  teamsLoading: J && bt,
                },
                ariaLabel: fn,
                disabled: Z || !S,
                emptyMessage:
                  St || (J && yt)
                    ? null
                    : (0, $.jsx)(x, {
                        id: `plugins.detail.shareDialog.noWorkspaceShareTargets`,
                        defaultMessage: `No matching people or teams`,
                        description: `Empty state shown when no workspace users or teams match the plugin share dialog autocomplete query`,
                      }),
                optionSections: Rt,
                placeholder: fn,
                portalContainer: Ze,
                query: L,
                showSuggestionsOnFocus: J,
                selectedOptions: vn,
                onQueryChange: Xe,
                onRemoveOption: yn,
                onSelectOption: bn,
                getRemoveLabel: xn,
              }),
            }),
          }),
        }),
        Sn,
        jn,
      ],
    })
  );
}
function At(e) {
  (e.preventDefault(),
    e.currentTarget instanceof HTMLElement &&
      e.currentTarget.focus({ preventScroll: !0 }));
}
function jt(e) {
  return Rt(e, `reader`);
}
function Mt(e) {
  return e.kind === `group` ? [e.group.id] : [];
}
function Nt(e) {
  return e.type === `group` ? [e.id] : [];
}
function Pt(e) {
  return e.kind === `user` ? [e.user.account_user_id] : [];
}
function Ft(e) {
  return e.type === `user` ? [e.id] : [];
}
function It(e, t) {
  return t === `LISTED`
    ? `workspaceListed`
    : e.some((e) => e.principal_type === `workspace`)
      ? `workspace`
      : `invited`;
}
function Lt(e) {
  let t = e.flatMap((e) =>
    e.principal_type === `workspace`
      ? []
      : [
          {
            email: null,
            id: e.principal_id,
            name: e.name,
            role: e.role ?? `reader`,
            type: e.principal_type,
          },
        ],
  );
  return [
    ...t.filter((e) => e.role === `owner`),
    ...t.filter((e) => e.role !== `owner`),
  ];
}
function Rt(e, t) {
  switch (e.kind) {
    case `group`:
      return {
        email: null,
        id: e.group.id,
        name: e.group.name,
        role: t,
        type: `group`,
      };
    case `user`:
      return {
        email: e.user.email ?? null,
        id: e.user.account_user_id,
        name: P(e.user),
        role: t,
        type: `user`,
      };
  }
}
function zt(e) {
  return { ...N(e), target: { kind: `user`, user: e } };
}
function Bt(e, t) {
  return {
    chipLabel: e.name,
    Icon: Le,
    id: `group:${e.id}`,
    label: e.name,
    secondaryLabel:
      e.num_members == null
        ? void 0
        : t.formatMessage(
            {
              id: `shareDialog.workspaceGroupMemberCount`,
              defaultMessage: `{count, plural, one {# member} other {# members}}`,
              description: `Member count shown for a workspace group invite result`,
            },
            { count: e.num_members },
          ),
    target: { kind: `group`, group: e },
  };
}
function Vt(e, t) {
  switch (e.kind) {
    case `group`:
      return Bt(e.group, t);
    case `user`:
      return zt(e.user);
  }
}
function Ht(e) {
  switch (e.kind) {
    case `group`:
      return `group:${e.group.id}`;
    case `user`:
      return `user:${e.user.account_user_id}`;
  }
}
function Ut(e, t) {
  return [
    ...e.flatMap((e) =>
      e.role === `owner`
        ? []
        : [{ principal_type: e.type, principal_id: e.id, role: e.role }],
    ),
    ...(t == null ? [] : [t]),
  ];
}
function Wt(e) {
  let t = e.find((e) => e.principal_type === `workspace`);
  return t == null
    ? null
    : {
        principal_type: t.principal_type,
        principal_id: t.principal_id,
        role: t.role === `editor` ? `editor` : `reader`,
      };
}
function Gt(e) {
  let t = (0, Zt.c)(17),
    {
      canPublishToWorkspace: n,
      canShareToWorkspace: r,
      disabled: i,
      shareAccess: a,
      showUnavailableSharing: o,
      showUnavailablePublishing: s,
      workspaceName: c,
      onShareAccessChange: l,
    } = e,
    u,
    d,
    f;
  if (t[0] !== n || t[1] !== r || t[2] !== i || t[3] !== s || t[4] !== o) {
    let e = [`invited`];
    ((r || o) && e.push(`workspace`),
      (n || s) && e.push(`workspaceListed`),
      (u = et),
      (d = i),
      (f = e.map((e) => {
        let t;
        return (
          e === `workspace` && o
            ? (t = (0, $.jsx)(x, {
                id: `plugins.detail.shareDialog.migrationSharingUnavailableTooltip`,
                defaultMessage: `Plugin sharing isn't enabled for your role or workspace`,
                description: `Neutral tooltip on the disabled workspace-link choice in the Share Plugin modal after GPT migration. Shown to the source GPT's creator only when their confirmed workspace policy allows GPT sharing but plugin sharing is denied. Sharing by link is not directory listing. Hidden when permission data is unavailable.`,
              }))
            : e === `workspaceListed` &&
              s &&
              (t = (0, $.jsx)(x, {
                id: `plugins.detail.shareDialog.migrationPublishingUnavailableTooltip`,
                defaultMessage: `Publishing plugins to the workspace directory isn't enabled for your role or workspace`,
                description: `Neutral tooltip on the disabled workspace-directory choice in the Share Plugin modal after GPT migration. Shown to the source GPT's creator only when their confirmed workspace policy allows listing GPTs but plugin publishing is denied. Directory listing is within the workspace, not public sharing. Hidden when permission data is unavailable.`,
              })),
          {
            disabled:
              (e === `workspace` && !r) || (e === `workspaceListed` && !n),
            icon: Xt(e),
            value: e,
            tooltipText: t,
          }
        );
      })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = s),
      (t[4] = o),
      (t[5] = u),
      (t[6] = d),
      (t[7] = f));
  } else ((u = t[5]), (d = t[6]), (f = t[7]));
  let p;
  t[8] === c
    ? (p = t[9])
    : ((p = (e) => (0, $.jsx)(X, { shareAccess: e, workspaceName: c })),
      (t[8] = c),
      (t[9] = p));
  let m;
  return (
    t[10] !== u ||
    t[11] !== l ||
    t[12] !== a ||
    t[13] !== d ||
    t[14] !== f ||
    t[15] !== p
      ? ((m = (0, $.jsx)(u, {
          disabled: d,
          options: f,
          value: a,
          renderLabel: p,
          onChange: l,
        })),
        (t[10] = u),
        (t[11] = l),
        (t[12] = a),
        (t[13] = d),
        (t[14] = f),
        (t[15] = p),
        (t[16] = m))
      : (m = t[16]),
    m
  );
}
function X(e) {
  let t = (0, Zt.c)(5),
    { shareAccess: n, workspaceName: r } = e;
  switch (n) {
    case `invited`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(x, {
              id: `plugins.detail.shareDialog.access.invited`,
              defaultMessage: `Only those invited`,
              description: `Private access option for a shared plugin`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `workspace`: {
      let e;
      return (
        t[1] === r
          ? (e = t[2])
          : ((e =
              r == null
                ? (0, $.jsx)(x, {
                    id: `plugins.detail.shareDialog.access.workspace`,
                    defaultMessage: `Anyone in this workspace with the link`,
                    description: `Workspace-wide access option for a shared plugin when the current workspace name is unavailable`,
                  })
                : (0, $.jsx)(x, {
                    id: `plugins.detail.shareDialog.access.workspaceNamed`,
                    defaultMessage: `Anyone in {workspaceName} with the link`,
                    description: `Workspace-wide access option for a shared plugin in the named workspace`,
                    values: { workspaceName: r },
                  })),
            (t[1] = r),
            (t[2] = e)),
        e
      );
    }
    case `workspaceListed`: {
      let e;
      return (
        t[3] === r
          ? (e = t[4])
          : ((e =
              r == null
                ? (0, $.jsx)(x, {
                    id: `plugins.detail.shareDialog.access.workspaceListedFallback`,
                    defaultMessage: `Visible in workspace directory`,
                    description: `Option to make a shared plugin discoverable in the current workspace directory when its name is unavailable`,
                  })
                : (0, $.jsx)(x, {
                    id: `plugins.detail.shareDialog.access.workspaceListed`,
                    defaultMessage: `Visible in {workspaceName} directory`,
                    description: `Option to make a shared plugin discoverable in the named workspace directory; {workspaceName} is the workspace name`,
                    values: { workspaceName: r },
                  })),
            (t[3] = r),
            (t[4] = e)),
        e
      );
    }
  }
}
function Kt(e) {
  let t = (0, Zt.c)(20),
    {
      disabled: n,
      isEditorRoleEnabled: r,
      isTeam: i,
      principal: a,
      onRoleChange: o,
      onRemoveAccess: s,
    } = e,
    c;
  if (i) {
    let e;
    (t[0] !== n || t[1] !== s
      ? ((e = (0, $.jsx)(nt, { disabled: n, onRemoveAccess: s })),
        (t[0] = n),
        (t[1] = s),
        (t[2] = e))
      : (e = t[2]),
      (c = e));
  } else if (a.role === `owner`) {
    let e;
    (t[3] === a.role
      ? (e = t[4])
      : ((e = (0, $.jsx)(Yt, { role: a.role })), (t[3] = a.role), (t[4] = e)),
      (c = e));
  } else {
    let e;
    (t[5] !== n || t[6] !== r || t[7] !== s || t[8] !== o || t[9] !== a.role
      ? ((e = (0, $.jsx)(Z, {
          disabled: n,
          isEditorRoleEnabled: r,
          role: a.role,
          onRoleChange: o,
          onRemoveAccess: s,
        })),
        (t[5] = n),
        (t[6] = r),
        (t[7] = s),
        (t[8] = o),
        (t[9] = a.role),
        (t[10] = e))
      : (e = t[10]),
      (c = e));
  }
  let l;
  t[11] !== a.id || t[12] !== a.type
    ? ((l = a.type === `group` ? (0, $.jsx)(Xe, { groupId: a.id }) : void 0),
      (t[11] = a.id),
      (t[12] = a.type),
      (t[13] = l))
    : (l = t[13]);
  let u = a.type === `user` ? a.id : void 0,
    d;
  return (
    t[14] !== c ||
    t[15] !== a.email ||
    t[16] !== a.name ||
    t[17] !== l ||
    t[18] !== u
      ? ((d = (0, $.jsx)(Ne, {
          avatar: l,
          label: a.name,
          colorKey: u,
          secondaryLabel: a.email,
          trailingContent: c,
        })),
        (t[14] = c),
        (t[15] = a.email),
        (t[16] = a.name),
        (t[17] = l),
        (t[18] = u),
        (t[19] = d))
      : (d = t[19]),
    d
  );
}
function Z(e) {
  let t = (0, Zt.c)(9),
    {
      disabled: n,
      isEditorRoleEnabled: r,
      role: i,
      onRoleChange: a,
      onRemoveAccess: o,
    } = e,
    s;
  t[0] === r ? (s = t[1]) : ((s = Jt(r)), (t[0] = r), (t[1] = s));
  let c;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $.jsx)(x, {
        id: `plugins.detail.shareDialog.permission.remove`,
        defaultMessage: `Remove access`,
        description: `Menu item for removing plugin access`,
      })),
      (t[2] = c))
    : (c = t[2]);
  let l;
  return (
    t[3] !== n || t[4] !== o || t[5] !== a || t[6] !== i || t[7] !== s
      ? ((l = (0, $.jsx)(Qe, {
          disabled: n,
          options: s,
          removeLabel: c,
          value: i,
          renderLabel: qt,
          onChange: a,
          onRemoveAccess: o,
        })),
        (t[3] = n),
        (t[4] = o),
        (t[5] = a),
        (t[6] = i),
        (t[7] = s),
        (t[8] = l))
      : (l = t[8]),
    l
  );
}
function qt(e) {
  return (0, $.jsx)(Yt, { role: e });
}
function Jt(e) {
  return e ? [{ value: `reader` }, { value: `editor` }] : [{ value: `reader` }];
}
function Yt(e) {
  let t = (0, Zt.c)(3),
    { role: n } = e;
  switch (n) {
    case `reader`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(x, {
              id: `plugins.detail.shareDialog.permission.viewer`,
              defaultMessage: `Can view`,
              description: `Viewer permission label in the plugin sharing dialog`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `editor`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(x, {
              id: `plugins.detail.shareDialog.permission.chat`,
              defaultMessage: `Can edit`,
              description: `Editor permission label in the plugin sharing dialog`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `owner`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(x, {
              id: `plugins.detail.shareDialog.permission.owner`,
              defaultMessage: `Owner`,
              description: `Owner permission label in the plugin sharing dialog`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
  }
}
function Xt(e) {
  switch (e) {
    case `invited`:
      return (0, $.jsx)(t, {});
    case `workspace`:
      return (0, $.jsx)(b, {});
    case `workspaceListed`:
      return (0, $.jsx)(D, {});
  }
}
var Zt, Q, $, Qt, $t, en, tn;
function nn() {
  return (nn = e(() => {
    ((Zt = Ce()),
      we(),
      ye(),
      (Q = _e()),
      C(),
      Te(),
      He(),
      u(),
      n(),
      oe(),
      f(),
      j(),
      Me(),
      ae(),
      me(),
      De(),
      g(),
      se(),
      M(),
      We(),
      v(),
      $e(),
      Ge(),
      R(),
      H(),
      qe(),
      L(),
      Ae(),
      Ze(),
      Fe(),
      m(),
      ge(),
      ct(),
      z(),
      ke(),
      Tt(),
      Ot(),
      ($ = A()),
      (Qt = 2e3),
      ($t = 1e3),
      (en = `chatgpt.workspace_plugins.publish`),
      (tn = w({
        gpt_share_setting: O([`anyone`, `workspace_only`, `no_one`]),
      })));
  }))();
}
export { nn as n, kt as t };
//# sourceMappingURL=plugin-share-dialog-f88426d408a8.js.map
