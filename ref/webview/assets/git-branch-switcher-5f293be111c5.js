import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BC as t,
  CE as n,
  CEt as r,
  DM as i,
  Dmt as a,
  E$t as o,
  EJt as s,
  EOt as c,
  FE as l,
  Fmt as u,
  GJt as d,
  GS as f,
  Gjt as p,
  IE as m,
  Imt as h,
  KJt as g,
  KS as _,
  Lmt as v,
  ME as ee,
  MS as y,
  Mst as te,
  NC as b,
  NS as x,
  Nin as S,
  Nmt as C,
  Nst as w,
  Oin as T,
  PC as E,
  PE as D,
  QJt as O,
  QT as k,
  RK as A,
  Rin as ne,
  Rrt as j,
  Ry as M,
  SE as N,
  SOt as P,
  UPt as F,
  US as I,
  VC as L,
  WS as R,
  Wjt as z,
  XT as re,
  Y5t as B,
  YPt as ie,
  YS as ae,
  ZA as V,
  ZJt as H,
  ZS as oe,
  _7t as U,
  _Yt as se,
  cC as W,
  cfn as ce,
  cht as le,
  d4 as G,
  eC as ue,
  eln as K,
  f7t as de,
  gYt as fe,
  ght as pe,
  i7t as q,
  j1t as me,
  jEt as he,
  k7t as ge,
  kmt as _e,
  m7t as ve,
  nct as ye,
  oC as be,
  pC as xe,
  rct as J,
  sfn as Se,
  sht as Y,
  tC as Ce,
  u4 as we,
  vYt as X,
  vht as Te,
  wJt as Ee,
  y7t as De,
  yht as Oe,
  zK as ke,
  zrt as Ae,
  zy as je,
} from "./app-shared-122c56612a72.js";
import {
  $ht as Me,
  Xht as Ne,
  Yln as Pe,
  Zht as Fe,
  a2t as Ie,
  agt as Le,
  cBt as Re,
  egt as ze,
  n$ as Be,
  nBt as Ve,
  o2t as He,
  qln as Ue,
  r$ as We,
  rgt as Ge,
  sBt as Ke,
  tBt as qe,
} from "./app-initial-69cd8dbddec5.js";
import {
  Og as Je,
  cf as Ye,
  kg as Xe,
  lf as Ze,
  lh as Qe,
  uh as $e,
} from "./app-primary-1a9a7a89414a.js";
import {
  B as et,
  G as tt,
  H as nt,
  J as rt,
  K as it,
  L as at,
  N as ot,
  P as st,
  Q as ct,
  V as lt,
  W as ut,
  Y as dt,
  at as ft,
  et as pt,
  h as mt,
  i as ht,
  it as gt,
  n as _t,
  nt as vt,
  q as yt,
  r as bt,
  rt as xt,
  t as St,
  tt as Ct,
  v as wt,
  y as Tt,
  z as Et,
} from "./git-action-new-branch-field-8a28eae34c56.js";
import { n as Dt, t as Ot } from "./commit-552664297e69.js";
import {
  a as kt,
  i as At,
  n as jt,
  t as Mt,
} from "./git-branch-switcher-state-ff8df93405e4.js";
function Nt(e) {
  return o(e)?.repo ?? Ee(e);
}
function Pt() {
  return (Pt = e(() => {
    (X(), s());
  }))();
}
function Ft(e) {
  let t = (0, zt.c)(136),
    {
      open: n,
      onOpenChange: r,
      conversationId: a,
      target: o,
      codexWorktree: s,
      enablePushActions: c,
      operationSource: u,
      onStatusChange: f,
      onRequestReset: p,
    } = e,
    m = s !== void 0 && s,
    h = c !== void 0 && c,
    g = u === void 0 ? `commit_modal` : u,
    _ = ve(d),
    v = ne(),
    { cwd: b, hostConfig: x } = o,
    [C, w] = (0, Bt.useState)(null),
    [T, E] = (0, Bt.useState)(null),
    D = he(me.branchPrefix),
    O;
  t[0] !== a || t[1] !== x
    ? ((O = a == null ? null : { hostId: x.id, threadId: a }),
      (t[0] = a),
      (t[1] = x),
      (t[2] = O))
    : (O = t[2]);
  let k = U(i, O),
    A = De(Et),
    j = U(qe, a ?? null),
    N = a ?? null,
    P,
    F;
  t[3] !== m || t[4] !== o || t[5] !== N
    ? ((F = { ...o, codexWorktree: m, conversationId: N }),
      (P = ot(F)),
      (t[3] = m),
      (t[4] = o),
      (t[5] = N),
      (t[6] = P),
      (t[7] = F))
    : ((P = t[6]), (F = t[7]));
  let I = P,
    L = U(st, I),
    R = U(mt, F),
    z = U(Tt, F),
    re;
  t[8] !== b || t[9] !== x
    ? ((re = { cwd: b, hostConfig: x }), (t[8] = b), (t[9] = x), (t[10] = re))
    : (re = t[10]);
  let B = U(tt, re),
    ie;
  t[11] !== b || t[12] !== x
    ? ((ie = { cwd: b, hostConfig: x }), (t[11] = b), (t[12] = x), (t[13] = ie))
    : (ie = t[13]);
  let ae = U(ut, ie),
    V;
  t[14] !== g || t[15] !== F
    ? ((V = { ...F, operationSource: g }),
      (t[14] = g),
      (t[15] = F),
      (t[16] = V))
    : (V = t[16]);
  let H = U(ht, V),
    se;
  t[17] !== b || t[18] !== x || t[19] !== g
    ? ((se = { cwd: b, hostConfig: x, operationSource: g }),
      (t[17] = b),
      (t[18] = x),
      (t[19] = g),
      (t[20] = se))
    : (se = t[20]);
  let ce = U(vt, se),
    le = ce.type === `success` ? ce.data : void 0,
    G = U(at, I),
    K = H.isPending || G != null,
    de;
  t[21] !== b || t[22] !== x || t[23] !== A
    ? ((de = { cwd: b, hostConfig: x, includeUnstaged: A }),
      (t[21] = b),
      (t[22] = x),
      (t[23] = A),
      (t[24] = de))
    : (de = t[24]);
  let fe = U(nt, de),
    pe;
  t[25] !== b || t[26] !== x || t[27] !== A
    ? ((pe = { cwd: b, hostConfig: x, includeUnstaged: A }),
      (t[25] = b),
      (t[26] = x),
      (t[27] = A),
      (t[28] = pe))
    : (pe = t[28]);
  let q = U(lt, pe),
    ge;
  t[29] !== b || t[30] !== x
    ? ((ge = { cwd: b, hostConfig: x, includeUnstaged: !0 }),
      (t[29] = b),
      (t[30] = x),
      (t[31] = ge))
    : (ge = t[31]);
  let _e = U(lt, ge),
    ye = null;
  le && (ye = le.branch ?? le.upstreamRef ?? null);
  let xe;
  t[32] !== R || t[33] !== ye || t[34] !== z
    ? ((xe = !z && R?.trim() ? R.trim() : z ? null : ye),
      (t[32] = R),
      (t[33] = ye),
      (t[34] = z),
      (t[35] = xe))
    : (xe = t[35]);
  let J = xe,
    Se = h,
    Y = Se && (C ?? z),
    Ce;
  t[36] !== D || t[37] !== k
    ? ((Ce = Ne({ branchPrefix: D, conversationTitle: k })),
      (t[36] = D),
      (t[37] = k),
      (t[38] = Ce))
    : (Ce = t[38]);
  let X = T ?? Ce,
    Te;
  t[39] === X ? (Te = t[40]) : ((Te = X.trim()), (t[39] = X), (t[40] = Te));
  let Ee = Te,
    Oe = He(Ee, 200),
    ke;
  t[41] !== Y || t[42] !== Oe || t[43] !== n
    ? ((ke = n && Y && Oe.length > 0 && !Oe.endsWith(`/`)),
      (t[41] = Y),
      (t[42] = Oe),
      (t[43] = n),
      (t[44] = ke))
    : (ke = t[44]);
  let je = ke,
    Me;
  t[45] !== b || t[46] !== x
    ? ((Me = { cwd: b, hostConfig: x }), (t[45] = b), (t[46] = x), (t[47] = Me))
    : (Me = t[47]);
  let Pe;
  t[48] !== Oe || t[49] !== g || t[50] !== je || t[51] !== Me
    ? ((Pe = { branch: Oe, enabled: je, operationSource: g, lookup: Me }),
      (t[48] = Oe),
      (t[49] = g),
      (t[50] = je),
      (t[51] = Me),
      (t[52] = Pe))
    : (Pe = t[52]);
  let { data: Fe } = U(gt, Pe),
    Ie = Oe === Ee && Fe === !0,
    Le;
  t[53] !== Ie || t[54] !== Y || t[55] !== Ee
    ? ((Le = Y && (Ee.length === 0 || Ee.endsWith(`/`) || Ie)),
      (t[53] = Ie),
      (t[54] = Y),
      (t[55] = Ee),
      (t[56] = Le))
    : (Le = t[56]);
  let Re = Le,
    ze = _e == null || _e === `changes-loading`,
    Ve = q == null && !K && !Re,
    Ue = !K && !Re && (Y ? (le?.commitsAhead ?? 0) > 0 : B == null),
    We = Ve && (Y || ae == null),
    Ge;
  t[57] !== h || t[58] !== v
    ? ((Ge = h
        ? v.formatMessage({
            id: `review.commit.form.commitAndPushTitle`,
            defaultMessage: `Commit or push`,
            description: `Title for the commit modal when commit and push actions are available`,
          })
        : v.formatMessage({
            id: `review.commit.form.commitTitle`,
            defaultMessage: `Commit`,
            description: `Title for the commit modal when only commit is available`,
          })),
      (t[57] = h),
      (t[58] = v),
      (t[59] = Ge))
    : (Ge = t[59]);
  let Ke = Ge,
    Je;
  t[60] !== q ||
  t[61] !== Y ||
  t[62] !== Re ||
  t[63] !== K ||
  t[64] !== r ||
  t[65] !== p ||
  t[66] !== f ||
  t[67] !== Ee ||
  t[68] !== H
    ? ((Je = (e) => {
        if (K || Re || (e !== `push` && q != null)) return;
        (r(!1), f?.(`loading`));
        let t = Y
          ? { kind: `commit`, newBranch: Ee, nextStep: e }
          : { kind: `commit`, nextStep: e };
        H.mutate(t, {
          onSuccess: (e) => {
            f?.(e ? `success` : `error`);
          },
          onSettled: p,
        });
      }),
      (t[60] = q),
      (t[61] = Y),
      (t[62] = Re),
      (t[63] = K),
      (t[64] = r),
      (t[65] = p),
      (t[66] = f),
      (t[67] = Ee),
      (t[68] = H),
      (t[69] = Je))
    : (Je = t[69]);
  let Xe = Je,
    Ze;
  t[70] !== K || t[71] !== r || t[72] !== p
    ? ((Ze = (e) => {
        if (!e && !K) {
          p();
          return;
        }
        r(e);
      }),
      (t[70] = K),
      (t[71] = r),
      (t[72] = p),
      (t[73] = Ze))
    : (Ze = t[73]);
  let Qe = Ze,
    $e;
  t[74] === Ke
    ? ($e = t[75])
    : (($e = (0, Z.jsx)(ue, { className: `sr-only`, children: Ke })),
      (t[74] = Ke),
      (t[75] = $e));
  let et;
  t[76] !== Se ||
  t[77] !== ye ||
  t[78] !== Y ||
  t[79] !== J ||
  t[80] !== j ||
  t[81] !== K ||
  t[82] !== o.root
    ? ((et = (0, Z.jsx)(`div`, {
        className: `flex items-center gap-3`,
        children: (0, Z.jsx)(`span`, {
          className: `flex min-w-0 flex-1 items-center justify-between gap-2 text-codex-description`,
          children: Se
            ? (0, Z.jsxs)(be, {
                align: `start`,
                contentWidth: `xs`,
                disabled: K,
                triggerButton: (0, Z.jsxs)(ee, {
                  color: `ghostActive`,
                  size: `large`,
                  className: `w-full min-w-0 ps-2`,
                  children: [
                    (0, Z.jsx)(we, { className: `icon-xs shrink-0` }),
                    j
                      ? (0, Z.jsxs)(Z.Fragment, {
                          children: [
                            (0, Z.jsx)(`span`, {
                              className: `max-w-[30%] min-w-0 shrink-0 truncate`,
                              children: Nt(o.root),
                            }),
                            (0, Z.jsx)(`span`, {
                              "aria-hidden": !0,
                              className: `shrink-0`,
                              children: (0, Z.jsx)(S, {
                                id: `localConversationPage.gitActions.repositoryBranchSeparator`,
                                defaultMessage: `·`,
                                description: `Separator between the repository name and branch in a Git action dialog`,
                              }),
                            }),
                          ],
                        })
                      : null,
                    (0, Z.jsx)(`span`, {
                      className: `truncate`,
                      children: Y
                        ? (0, Z.jsx)(S, {
                            id: `review.commit.branchTarget.newBranch`,
                            defaultMessage: `New branch`,
                            description: `Label for selecting a new commit branch`,
                          })
                        : (J ??
                          (0, Z.jsx)(S, {
                            id: `review.commit.form.commitTo.none`,
                            defaultMessage: `-`,
                            description: `Placeholder shown when no commit target is available`,
                          })),
                    }),
                    (0, Z.jsx)(y, { className: `icon-2xs shrink-0` }),
                  ],
                }),
                children: [
                  (0, Z.jsx)(W.SectionLabel, {
                    children: (0, Z.jsx)(S, {
                      id: `review.commit.branchTarget.title`,
                      defaultMessage: `Commit to`,
                      description: `Heading for commit branch target options`,
                    }),
                  }),
                  J == null
                    ? null
                    : (0, Z.jsx)(W.Item, {
                        LeftIcon: we,
                        rightIconAsset: Y ? void 0 : te,
                        onSelect: () => {
                          w(!1);
                        },
                        children: J,
                      }),
                  (0, Z.jsx)(W.Item, {
                    leftIconAsset: Ae,
                    rightIconAsset: Y ? te : void 0,
                    onSelect: () => {
                      w(!0);
                    },
                    children: (0, Z.jsx)(S, {
                      id: `review.commit.branchTarget.newBranch`,
                      defaultMessage: `New branch`,
                      description: `Label for selecting a new commit branch`,
                    }),
                  }),
                ],
              })
            : (0, Z.jsxs)(`span`, {
                className: `flex min-w-0 items-center gap-1 px-3`,
                children: [
                  (0, Z.jsx)(we, { className: `icon-xs shrink-0` }),
                  j
                    ? (0, Z.jsxs)(Z.Fragment, {
                        children: [
                          (0, Z.jsx)(`span`, {
                            className: `max-w-[30%] min-w-0 shrink-0 truncate`,
                            children: Nt(o.root),
                          }),
                          (0, Z.jsx)(`span`, {
                            "aria-hidden": !0,
                            className: `shrink-0`,
                            children: (0, Z.jsx)(S, {
                              id: `localConversationPage.gitActions.repositoryBranchSeparator`,
                              defaultMessage: `·`,
                              description: `Separator between the repository name and branch in a Git action dialog`,
                            }),
                          }),
                        ],
                      })
                    : null,
                  (0, Z.jsx)(`span`, {
                    className: `truncate`,
                    children:
                      ye ??
                      (0, Z.jsx)(S, {
                        id: `review.commit.form.commitTo.none`,
                        defaultMessage: `-`,
                        description: `Placeholder shown when no commit target is available`,
                      }),
                  }),
                ],
              }),
        }),
      })),
      (t[76] = Se),
      (t[77] = ye),
      (t[78] = Y),
      (t[79] = J),
      (t[80] = j),
      (t[81] = K),
      (t[82] = o.root),
      (t[83] = et))
    : (et = t[83]);
  let rt;
  t[84] !== Ie || t[85] !== X || t[86] !== D || t[87] !== Y || t[88] !== K
    ? ((rt = Y
        ? (0, Z.jsx)(St, {
            branchAlreadyExists: Ie,
            disabled: K,
            placeholder: D?.trim(),
            value: X,
            onChange: E,
          })
        : null),
      (t[84] = Ie),
      (t[85] = X),
      (t[86] = D),
      (t[87] = Y),
      (t[88] = K),
      (t[89] = rt))
    : (rt = t[89]);
  let it;
  t[90] !== fe ||
  t[91] !== Y ||
  t[92] !== I ||
  t[93] !== A ||
  t[94] !== v ||
  t[95] !== K ||
  t[96] !== L ||
  t[97] !== _ ||
  t[98] !== ze
    ? ((it = ze
        ? (0, Z.jsxs)(Z.Fragment, {
            children: [
              (0, Z.jsx)(`textarea`, {
                autoFocus: !Y,
                rows: 3,
                className: `h-20 w-full resize-none bg-transparent px-3 py-2 text-default outline-none`,
                "aria-label": v.formatMessage({
                  id: `review.commit.messageLabel`,
                  defaultMessage: `Commit message`,
                  description: `Label for commit message textarea`,
                }),
                placeholder: v.formatMessage({
                  id: `review.commit.autoGeneratePlaceholder`,
                  defaultMessage: `Commit message (leave blank to generate)…`,
                  description: `Placeholder for commit message fields that can be generated automatically`,
                }),
                value: L,
                disabled: K,
                onKeyDown: It,
                onChange: (e) => {
                  _.set(st, I, e.target.value);
                },
              }),
              (0, Z.jsxs)(`div`, {
                className: `relative flex items-center gap-2 px-3 pt-2 pb-3`,
                children: [
                  (0, Z.jsx)(M, {
                    id: `commit-include-unstaged-changes`,
                    checked: A,
                    disabled: K,
                    onCheckedChange: (e) => {
                      _.set(Et, e);
                    },
                  }),
                  (0, Z.jsx)(`label`, {
                    htmlFor: `commit-include-unstaged-changes`,
                    className: `min-w-0 truncate text-default`,
                    children: (0, Z.jsx)(S, {
                      id: `review.commit.selection.includeUnstagedChanges`,
                      defaultMessage: `Include unstaged changes`,
                      description: `Label for selecting unstaged changes in the commit modal`,
                    }),
                  }),
                  (0, Z.jsxs)(`span`, {
                    className: `ms-auto flex shrink-0 items-center gap-2`,
                    children: [
                      fe.isLoading || fe.isFetching
                        ? (0, Z.jsx)(`span`, {
                            className: `inline-flex size-4 shrink-0 items-center justify-center`,
                            children: (0, Z.jsx)(l, {
                              className: `icon-xs text-codex-description`,
                            }),
                          })
                        : null,
                      (0, Z.jsx)(Lt, {
                        isLoading: fe.isLoading,
                        isUnavailable: fe.isUnavailable,
                        selectionSummary: fe.selectionSummary,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          })
        : null),
      (t[90] = fe),
      (t[91] = Y),
      (t[92] = I),
      (t[93] = A),
      (t[94] = v),
      (t[95] = K),
      (t[96] = L),
      (t[97] = _),
      (t[98] = ze),
      (t[99] = it))
    : (it = t[99]);
  let dt = !Ve,
    ft;
  t[100] === q
    ? (ft = t[101])
    : ((ft = (0, Z.jsx)(ct, { reason: q })), (t[100] = q), (t[101] = ft));
  let _t;
  t[102] === Xe
    ? (_t = t[103])
    : ((_t = () => Xe(`commit`)), (t[102] = Xe), (t[103] = _t));
  let yt;
  t[104] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((yt = (0, Z.jsx)(S, {
        id: `review.commit.nextSteps.commit`,
        defaultMessage: `Commit`,
        description: `Label for the commit-only option`,
      })),
      (t[104] = yt))
    : (yt = t[104]);
  let bt;
  t[105] !== K || t[106] !== dt || t[107] !== ft || t[108] !== _t
    ? ((bt = (0, Z.jsx)(Rt, {
        Icon: Ot,
        disabled: dt,
        loading: K,
        tooltipContent: ft,
        value: `commit`,
        onSelect: _t,
        children: yt,
      })),
      (t[105] = K),
      (t[106] = dt),
      (t[107] = ft),
      (t[108] = _t),
      (t[109] = bt))
    : (bt = t[109]);
  let xt;
  t[110] !== We ||
  t[111] !== q ||
  t[112] !== h ||
  t[113] !== ae ||
  t[114] !== Xe
    ? ((xt = h
        ? (0, Z.jsx)(Rt, {
            Icon: Ye,
            disabled: !We,
            loading: !1,
            tooltipContent:
              q == null
                ? (0, Z.jsx)(pt, { reason: ae })
                : (0, Z.jsx)(ct, { reason: q }),
            value: `commit-and-push`,
            onSelect: () => Xe(`commit-and-push`),
            children: (0, Z.jsx)(S, {
              id: `review.commit.nextSteps.commitAndPush`,
              defaultMessage: `Commit and push`,
              description: `Label for the commit and push option`,
            }),
          })
        : null),
      (t[110] = We),
      (t[111] = q),
      (t[112] = h),
      (t[113] = ae),
      (t[114] = Xe),
      (t[115] = xt))
    : (xt = t[115]);
  let Ct;
  t[116] !== Ue || t[117] !== h || t[118] !== B || t[119] !== Xe
    ? ((Ct = h
        ? (0, Z.jsx)(Rt, {
            Icon: Ye,
            disabled: !Ue,
            loading: !1,
            tooltipContent: (0, Z.jsx)(pt, { reason: B }),
            value: `push`,
            onSelect: () => Xe(`push`),
            children: (0, Z.jsx)(S, {
              id: `review.commit.nextSteps.push`,
              defaultMessage: `Push`,
              description: `Label for the push-only option`,
            }),
          })
        : null),
      (t[116] = Ue),
      (t[117] = h),
      (t[118] = B),
      (t[119] = Xe),
      (t[120] = Ct))
    : (Ct = t[120]);
  let wt;
  t[121] !== bt || t[122] !== xt || t[123] !== Ct
    ? ((wt = (0, Z.jsx)(`div`, {
        className: `border-t border-default py-1`,
        children: (0, Z.jsx)(Be.List, {
          children: (0, Z.jsxs)(`div`, {
            className: `flex flex-col gap-1`,
            children: [bt, xt, Ct],
          }),
        }),
      })),
      (t[121] = bt),
      (t[122] = xt),
      (t[123] = Ct),
      (t[124] = wt))
    : (wt = t[124]);
  let Dt;
  t[125] !== Ke ||
  t[126] !== et ||
  t[127] !== rt ||
  t[128] !== it ||
  t[129] !== wt
    ? ((Dt = (0, Z.jsx)(`div`, {
        className: `command-menu-dialog contents`,
        children: (0, Z.jsxs)(Be, {
          "data-codex-shortcut-capture": !0,
          className: `w-[420px] max-w-[92vw]`,
          label: Ke,
          shouldFilter: !1,
          loop: !0,
          children: [et, rt, it, wt],
        }),
      })),
      (t[125] = Ke),
      (t[126] = et),
      (t[127] = rt),
      (t[128] = it),
      (t[129] = wt),
      (t[130] = Dt))
    : (Dt = t[130]);
  let kt;
  return (
    t[131] !== Qe || t[132] !== n || t[133] !== $e || t[134] !== Dt
      ? ((kt = (0, Z.jsxs)(oe, {
          open: n,
          showDialogClose: !1,
          unstyledContent: !0,
          onOpenChange: Qe,
          children: [$e, Dt],
        })),
        (t[131] = Qe),
        (t[132] = n),
        (t[133] = $e),
        (t[134] = Dt),
        (t[135] = kt))
      : (kt = t[135]),
    kt
  );
}
function It(e) {
  e.key === `Enter` && !e.metaKey && !e.ctrlKey && e.stopPropagation();
}
function Lt(e) {
  let t = (0, zt.c)(2),
    { isLoading: n, isUnavailable: r, selectionSummary: i } = e;
  if (n || r) return null;
  let a;
  return (
    t[0] === i
      ? (a = t[1])
      : ((a = (0, Z.jsx)(`span`, {
          className: `flex shrink-0 items-center gap-1 text-codex-description`,
          children:
            i == null
              ? (0, Z.jsx)(S, {
                  id: `localConversation.sync.modal.noChanges`,
                  defaultMessage: `No changes`,
                  description: `Label shown when there are no changes to sync`,
                })
              : (0, Z.jsx)(Me, {
                  variant: `color`,
                  linesAdded: i.totalAdditions,
                  linesRemoved: i.totalDeletions,
                }),
        })),
        (t[0] = i),
        (t[1] = a)),
    a
  );
}
function Rt(e) {
  let t = (0, zt.c)(19),
    {
      children: n,
      Icon: r,
      disabled: i,
      loading: a,
      tooltipContent: o,
      value: s,
      onSelect: c,
    } = e,
    u;
  t[0] !== r || t[1] !== a
    ? ((u = a
        ? (0, Z.jsx)(l, { className: `icon-xs shrink-0` })
        : (0, Z.jsx)(r, { className: `icon-xs shrink-0` })),
      (t[0] = r),
      (t[1] = a),
      (t[2] = u))
    : (u = t[2]);
  let d;
  t[3] === n
    ? (d = t[4])
    : ((d = (0, Z.jsx)(`span`, { className: `truncate`, children: n })),
      (t[3] = n),
      (t[4] = d));
  let f;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Z.jsx)(`span`, {
        className: `invisible ms-auto flex shrink-0 items-center opacity-80 group-aria-[selected=true]:visible group-data-[selected=true]:visible`,
        children: (0, Z.jsx)(N, {
          keysLabel: b(`CmdOrCtrl+Enter`),
          variant: `button`,
        }),
      })),
      (t[5] = f))
    : (f = t[5]);
  let p;
  t[6] !== u || t[7] !== d
    ? ((p = (0, Z.jsxs)(`span`, {
        className: `flex w-full min-w-0 items-center gap-2`,
        children: [u, d, f],
      })),
      (t[6] = u),
      (t[7] = d),
      (t[8] = p))
    : (p = t[8]);
  let m;
  t[9] !== i || t[10] !== c || t[11] !== p || t[12] !== s
    ? ((m = (0, Z.jsx)(Be.Item, {
        className: `group`,
        disabled: i,
        value: s,
        onSelect: c,
        children: p,
      })),
      (t[9] = i),
      (t[10] = c),
      (t[11] = p),
      (t[12] = s),
      (t[13] = m))
    : (m = t[13]);
  let h = m;
  if (!i || o == null) return h;
  let g;
  t[14] === h
    ? (g = t[15])
    : ((g = (0, Z.jsx)(`div`, { children: h })), (t[14] = h), (t[15] = g));
  let _;
  return (
    t[16] !== g || t[17] !== o
      ? ((_ = (0, Z.jsx)(re, { tooltipContent: o, children: g })),
        (t[16] = g),
        (t[17] = o),
        (t[18] = _))
      : (_ = t[18]),
    _
  );
}
var zt, Bt, Z;
function Vt() {
  return (Vt = e(() => {
    ((zt = Se()),
      w(),
      j(),
      We(),
      de(),
      X(),
      (Bt = ce()),
      T(),
      V(),
      D(),
      je(),
      Ce(),
      xe(),
      n(),
      m(),
      k(),
      ze(),
      ft(),
      xt(),
      G(),
      x(),
      Dt(),
      Ze(),
      E(),
      g(),
      r(),
      Ve(),
      Pt(),
      Ie(),
      Ct(),
      it(),
      et(),
      wt(),
      bt(),
      _t(),
      Fe(),
      (Z = K()));
  }))();
}
function Ht({ cwd: e, enabled: t, hostConfig: n, operationSource: r }) {
  return JSON.stringify({
    cwd: e ?? null,
    enabled: t,
    hostConfig: n,
    operationSource: r,
  });
}
function Ut({
  cwd: e,
  enabled: t,
  hostConfig: n,
  operationSource: r,
  preserveRemoteRefs: i = !1,
  query: a,
}) {
  return JSON.stringify({
    cwd: e ?? null,
    enabled: t,
    hostConfig: n,
    operationSource: r,
    preserveRemoteRefs: i,
    query: a,
  });
}
var Wt, Gt;
function Kt() {
  return (Kt = e(() => {
    (de(),
      g(),
      p(),
      _e(),
      Oe(),
      (Wt = ge(
        d,
        ({ cwd: e, enabled: t, hostConfig: n, operationSource: r }) =>
          Te(e, pe(n), n, r, { enabled: t }),
        { key: Ht },
      )),
      (Gt = ge(
        d,
        (
          {
            cwd: e,
            enabled: t,
            hostConfig: n,
            operationSource: r,
            preserveRemoteRefs: i = !1,
            query: o,
          },
          { get: s },
        ) => {
          let c = s(Wt, {
            cwd: e,
            enabled: t,
            hostConfig: n,
            operationSource: r,
          }).data;
          return a(
            `search-branches`,
            c,
            c == null
              ? null
              : {
                  root: c.root,
                  operationSource: r,
                  preserveRemoteRefs: i,
                  query: o,
                  limit: 20,
                },
            pe(n),
            n,
            { enabled: t, staleTime: z.FIVE_SECONDS },
          );
        },
        { key: Ut },
      )));
  }))();
}
function qt(e, t, n, r) {
  let i = (0, Xt.c)(4),
    a;
  i[0] === n
    ? (a = i[1])
    : ((a = (e) => {
        let { root: t } = e;
        return { operationSource: n, root: t, limit: 100 };
      }),
      (i[0] = n),
      (i[1] = a));
  let o;
  return (
    i[2] === r
      ? (o = i[3])
      : ((o = { liveQuery: Yt, select: Jt, staleTime: 1 / 0, ...r }),
        (i[2] = r),
        (i[3] = o)),
    u(e, t, `recent-branches`, a, n, o)
  );
}
function Jt(e) {
  return e.branches;
}
function Yt(e) {
  return { method: `recent-branches`, params: e };
}
var Xt;
function Zt() {
  return (Zt = e(() => {
    ((Xt = Se()), _e());
  }))();
}
function Qt(e, t) {
  let n = (0, en.c)(12),
    r = se(),
    i = e?.cwd ?? null,
    a = e?.hostId ?? null,
    o;
  n[0] !== i || n[1] !== a
    ? ((o = [`vscode`, `git-checkout-branch`, i, a]),
      (n[0] = i),
      (n[1] = a),
      (n[2] = o))
    : (o = n[2]);
  let s;
  n[3] === t
    ? (s = n[4])
    : ((s = async (e) => {
        let { repositoryTarget: n, ...r } = e;
        return P(`git-checkout-branch`, {
          params: { ...r, cwd: n.cwd, hostId: n.hostId },
          source: t,
        });
      }),
      (n[3] = t),
      (n[4] = s));
  let c;
  n[5] !== t || n[6] !== r
    ? ((c = (e, n) => {
        let { repositoryTarget: i } = n;
        if (e.status !== `success`) return;
        let a = pe(i.hostConfig);
        r.fetchQuery(Te(i.cwd, a, i.hostConfig, t))
          .then((e) => {
            if (e != null) return C(r, e, { changeType: `head`, hostKey: a });
          })
          .catch($t);
      }),
      (n[5] = t),
      (n[6] = r),
      (n[7] = c))
    : (c = n[7]);
  let l;
  return (
    n[8] !== o || n[9] !== s || n[10] !== c
      ? ((l = {
          mutationKey: o,
          mutationFn: s,
          networkMode: `always`,
          onSuccess: c,
        }),
        (n[8] = o),
        (n[9] = s),
        (n[10] = c),
        (n[11] = l))
      : (l = n[11]),
    O(l)
  );
}
function $t() {}
var en;
function tn() {
  return (tn = e(() => {
    ((en = Se()), H(), fe(), _e(), Oe(), c());
  }))();
}
function nn(e, t) {
  let n = (0, rn.c)(16),
    r = se(),
    i = De(ke),
    a;
  n[0] === i
    ? (a = n[1])
    : ((a = { retainRepoWatch: i }), (n[0] = i), (n[1] = a));
  let { data: o } = v(e, t, a),
    s = e?.cwd ?? null,
    c = e?.hostId ?? null,
    l;
  n[2] !== s || n[3] !== c
    ? ((l = [`vscode`, `git-create-branch`, s, c]),
      (n[2] = s),
      (n[3] = c),
      (n[4] = l))
    : (l = n[4]);
  let u;
  n[5] !== t || n[6] !== e
    ? ((u = async (n) => {
        if (e == null) throw Error(`Expected a repository target`);
        return P(`git-create-branch`, {
          params: { ...n, cwd: e.cwd, hostId: e.hostId },
          source: t,
        });
      }),
      (n[5] = t),
      (n[6] = e),
      (n[7] = u))
    : (u = n[7]);
  let d;
  n[8] !== o || n[9] !== r || n[10] !== e
    ? ((d = (t, n, i) => {
        if (e != null && o != null) {
          let t = i.mode === `synced` ? `synced-branch` : `head`;
          C(r, o, { changeType: t, hostKey: pe(e.hostConfig) });
        }
      }),
      (n[8] = o),
      (n[9] = r),
      (n[10] = e),
      (n[11] = d))
    : (d = n[11]);
  let f;
  return (
    n[12] !== l || n[13] !== u || n[14] !== d
      ? ((f = {
          mutationKey: l,
          mutationFn: u,
          networkMode: `always`,
          onSettled: d,
        }),
        (n[12] = l),
        (n[13] = u),
        (n[14] = d),
        (n[15] = f))
      : (f = n[15]),
    O(f)
  );
}
var rn;
function an() {
  return (an = e(() => {
    ((rn = Se()), H(), fe(), de(), _e(), h(), A(), c());
  }))();
}
function on(e) {
  let t = (0, sn.c)(6),
    { showSetPrefix: n } = e,
    r = n === void 0 || n,
    i = q(),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, cn.jsx)(`span`, {
        className: `text-sm font-medium text-default`,
        children: (0, cn.jsx)(S, {
          id: `localConversation.syncSetup.branchName`,
          defaultMessage: `Branch name`,
          description: `Title for the branch name input in the sync setup modal`,
        }),
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] !== i || t[2] !== r
    ? ((o = r
        ? (0, cn.jsx)(ee, {
            className: `text-sm`,
            color: `ghostTertiary`,
            size: `inline`,
            onClick: () => {
              i(`/settings/git-settings`);
            },
            children: (0, cn.jsx)(S, {
              id: `localConversation.syncSetup.setPrefix`,
              defaultMessage: `Set prefix`,
              description: `Label for branch prefix configuration`,
            }),
          })
        : null),
      (t[1] = i),
      (t[2] = r),
      (t[3] = o))
    : (o = t[3]);
  let s;
  return (
    t[4] === o
      ? (s = t[5])
      : ((s = (0, cn.jsxs)(`div`, {
          className: `flex items-center justify-between gap-4`,
          children: [a, o],
        })),
        (t[4] = o),
        (t[5] = s)),
    s
  );
}
var sn, cn;
function ln() {
  return (ln = e(() => {
    ((sn = Se()), T(), B(), D(), (cn = K()));
  }))();
}
function un(e) {
  let t = (0, fn.c)(61),
    {
      branches: n,
      selectedBranch: r,
      disabled: i,
      isError: a,
      isLoading: o,
      isSearchError: s,
      isSearchLoading: c,
      onClose: u,
      onRetry: d,
      onRetrySearch: f,
      onSearchQueryChange: p,
      onSelectCustomBranch: m,
      onSelectBranch: h,
      repositoryName: g,
      renderBranchSubText: _,
      searchedBranches: v,
      searchQuery: ee,
    } = e,
    y = i !== void 0 && i,
    te = s !== void 0 && s,
    b = c !== void 0 && c,
    x = ne(),
    [C, w] = (0, pn.useState)(``),
    T = ee ?? C,
    E,
    D,
    O,
    k,
    A,
    j;
  if (
    t[0] !== n ||
    t[1] !== y ||
    t[2] !== a ||
    t[3] !== o ||
    t[4] !== te ||
    t[5] !== b ||
    t[6] !== d ||
    t[7] !== f ||
    t[8] !== h ||
    t[9] !== m ||
    t[10] !== _ ||
    t[11] !== T ||
    t[12] !== v ||
    t[13] !== r
  ) {
    j = T.trim();
    let e = j.toLowerCase();
    ((k = e.length > 0),
      (O =
        n == null
          ? void 0
          : k
            ? (v ?? n.filter((t) => t.toLowerCase().includes(e)))
            : n),
      (A = k ? b : o));
    let i = k ? te : a,
      s = k ? f : d;
    D = O?.find((e) => e === j);
    let c =
      k && m != null && (A || D == null)
        ? (0, Q.jsx)(W.Item, {
            disabled: y,
            onSelect: () => {
              m?.(j);
            },
            children: (0, Q.jsx)(S, {
              id: `composer.reviewMode.branches.useExactRef`,
              defaultMessage: `Use {branch}`,
              description: `Action to use an exact Git ref typed into the branch search field`,
              values: { branch: j },
            }),
          })
        : null;
    if (A) {
      let e;
      t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(W.Item, {
            disabled: !0,
            children: (0, Q.jsxs)(`span`, {
              className: `inline-flex items-center gap-2`,
              children: [
                (0, Q.jsx)(l, { className: `icon-xxs` }),
                (0, Q.jsx)(S, {
                  id: `localConversation.syncSetup.branchesLoading`,
                  defaultMessage: `Loading branches…`,
                  description: `Label shown while loading branches`,
                }),
              ],
            }),
          })),
          (t[20] = e))
        : (e = t[20]);
      let n = e,
        r;
      (t[21] === c
        ? (r = t[22])
        : ((r =
            c == null
              ? n
              : (0, Q.jsxs)(W.Section, {
                  className: `flex flex-col`,
                  children: [c, n],
                })),
          (t[21] = c),
          (t[22] = r)),
        (E = r));
    } else if (i) {
      let e;
      t[23] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(W.SectionLabel, {
            children: (0, Q.jsx)(S, {
              id: `composer.reviewMode.branches.error`,
              defaultMessage: `Unable to load branches`,
              description: `Error message when branch list could not be loaded`,
            }),
          })),
          (t[23] = e))
        : (e = t[23]);
      let n;
      t[24] === s
        ? (n = t[25])
        : ((n =
            s == null
              ? null
              : (0, Q.jsx)(W.Item, {
                  onSelect: () => {
                    s();
                  },
                  children: (0, Q.jsx)(S, {
                    id: `composer.reviewMode.branches.retry`,
                    defaultMessage: `Retry`,
                    description: `Retry button for branch list error`,
                  }),
                })),
          (t[24] = s),
          (t[25] = n));
      let r;
      (t[26] === n
        ? (r = t[27])
        : ((r = (0, Q.jsxs)(W.Section, {
            className: `flex flex-col gap-1`,
            children: [e, n],
          })),
          (t[26] = n),
          (t[27] = r)),
        (E = r));
    } else if (c != null && (O == null || O.length === 0)) E = c;
    else if (O == null || O.length === 0) {
      let e;
      (t[28] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(W.Item, {
            disabled: !0,
            children: (0, Q.jsx)(S, {
              id: `localConversation.syncSetup.noBranches`,
              defaultMessage: `No branches found`,
              description: `Label shown when no branches are available`,
            }),
          })),
          (t[28] = e))
        : (e = t[28]),
        (E = e));
    } else {
      let e;
      (t[29] !== y || t[30] !== h || t[31] !== _ || t[32] !== r
        ? ((e = (e) =>
            (0, Q.jsx)(
              dn,
              {
                branch: e,
                disabled: y,
                selected: e === r,
                subText: _?.(e) ?? null,
                onSelect: () => h(e),
              },
              e,
            )),
          (t[29] = y),
          (t[30] = h),
          (t[31] = _),
          (t[32] = r),
          (t[33] = e))
        : (e = t[33]),
        (E = (0, Q.jsxs)(W.Section, {
          className: `flex flex-col`,
          children: [c, O.map(e)],
        })));
    }
    ((t[0] = n),
      (t[1] = y),
      (t[2] = a),
      (t[3] = o),
      (t[4] = te),
      (t[5] = b),
      (t[6] = d),
      (t[7] = f),
      (t[8] = h),
      (t[9] = m),
      (t[10] = _),
      (t[11] = T),
      (t[12] = v),
      (t[13] = r),
      (t[14] = E),
      (t[15] = D),
      (t[16] = O),
      (t[17] = k),
      (t[18] = A),
      (t[19] = j));
  } else
    ((E = t[14]),
      (D = t[15]),
      (O = t[16]),
      (k = t[17]),
      (A = t[18]),
      (j = t[19]));
  let M;
  t[34] !== x || t[35] !== g
    ? ((M =
        g == null
          ? x.formatMessage({
              id: `codex.composer.searchBranches`,
              defaultMessage: `Search branches`,
              description: `Placeholder for the branch search input`,
            })
          : x.formatMessage(
              {
                id: `codex.composer.searchRepositoryBranches`,
                defaultMessage: `Search {repoName} branches`,
                description: `Placeholder for searching branches in the primary repository`,
              },
              { repoName: g },
            )),
      (t[34] = x),
      (t[35] = g),
      (t[36] = M))
    : (M = t[36]);
  let N;
  t[37] === p
    ? (N = t[38])
    : ((N = (e) => {
        let t = e.currentTarget.value;
        (w(t), p?.(t));
      }),
      (t[37] = p),
      (t[38] = N));
  let P;
  t[39] !== y ||
  t[40] !== D ||
  t[41] !== O ||
  t[42] !== k ||
  t[43] !== u ||
  t[44] !== h ||
  t[45] !== m ||
  t[46] !== r ||
  t[47] !== A ||
  t[48] !== j
    ? ((P = (e) => {
        if (e.key !== `Enter`) return;
        if ((e.preventDefault(), !k)) {
          u?.();
          return;
        }
        if (y || (A && m == null)) return;
        if (D != null) {
          h(D);
          return;
        }
        if (m != null) {
          m(j);
          return;
        }
        let t = O?.find((e) => e !== r) ?? O?.[0];
        if (t != null) {
          h(t);
          return;
        }
      }),
      (t[39] = y),
      (t[40] = D),
      (t[41] = O),
      (t[42] = k),
      (t[43] = u),
      (t[44] = h),
      (t[45] = m),
      (t[46] = r),
      (t[47] = A),
      (t[48] = j),
      (t[49] = P))
    : (P = t[49]);
  let F;
  t[50] !== T || t[51] !== M || t[52] !== N || t[53] !== P
    ? ((F = (0, Q.jsx)(W.SearchInput, {
        autoFocus: !1,
        placeholder: M,
        value: T,
        onChange: N,
        onKeyDown: P,
      })),
      (t[50] = T),
      (t[51] = M),
      (t[52] = N),
      (t[53] = P),
      (t[54] = F))
    : (F = t[54]);
  let I;
  t[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, Q.jsx)(W.SectionLabel, {
        children: (0, Q.jsx)(S, {
          id: `composer.remote.branchesSectionHeading`,
          defaultMessage: `Branches`,
          description: `Section heading for remote branch search results`,
        }),
      })),
      (t[55] = I))
    : (I = t[55]);
  let L;
  t[56] === E
    ? (L = t[57])
    : ((L = (0, Q.jsxs)(`div`, {
        className: `vertical-scroll-fade-mask flex h-[200px] flex-col gap-1.5 overflow-y-auto`,
        children: [I, E],
      })),
      (t[56] = E),
      (t[57] = L));
  let R;
  return (
    t[58] !== F || t[59] !== L
      ? ((R = (0, Q.jsxs)(`div`, {
          className: `flex w-72 flex-col gap-1.5 overflow-hidden`,
          children: [F, L],
        })),
        (t[58] = F),
        (t[59] = L),
        (t[60] = R))
      : (R = t[60]),
    R
  );
}
function dn(e) {
  let n = (0, fn.c)(6),
    { branch: r, disabled: i, onSelect: a, selected: o, subText: s } = e,
    c = o ? t : void 0,
    l;
  return (
    n[0] !== r || n[1] !== i || n[2] !== a || n[3] !== s || n[4] !== c
      ? ((l = (0, Q.jsx)(W.Item, {
          leftIconAsset: ye,
          tooltipText: r,
          tooltipSide: `top`,
          tooltipAlign: `start`,
          tooltipOpenWhen: `trigger-overflows`,
          disabled: i,
          RightIcon: c,
          subTextAllowWrap: !0,
          SubText: s,
          onSelect: a,
          children: r,
        })),
        (n[0] = r),
        (n[1] = i),
        (n[2] = a),
        (n[3] = s),
        (n[4] = c),
        (n[5] = l))
      : (l = n[5]),
    l
  );
}
var fn, pn, Q;
function mn() {
  return (mn = e(() => {
    ((fn = Se()), J(), (pn = ce()), T(), L(), xe(), m(), (Q = K()));
  }))();
}
function hn(e) {
  let t = (0, wn.c)(100),
    {
      cwd: n,
      gitRoot: r,
      hostConfig: a,
      localConversationId: o,
      isLoading: s,
      isReadOnly: c,
      revalidateBranchSelection: l,
      renderWhileLoading: u,
      shouldShow: f,
      side: p,
      align: m,
      getPlacement: h,
      renderStaticBranch: g,
      detachedControl: _,
      renderControl: v,
      onCloseAutoFocus: ee,
      onOpenChange: y,
      open: te,
    } = e,
    b = s !== void 0 && s,
    x = c !== void 0 && c,
    S = u !== void 0 && u,
    C = p === void 0 ? `top` : p,
    w = m === void 0 ? `end` : m,
    T = ve(d),
    E = ne(),
    D = (0, Tn.useRef)(!1),
    [O, k] = (0, Tn.useState)(!1),
    A = te ?? O,
    [j, M] = (0, Tn.useState)(!1),
    [N, P] = (0, Tn.useState)(!1),
    [F, I] = (0, Tn.useState)(!1),
    [L, R] = (0, Tn.useState)(!1),
    [z, re] = (0, Tn.useState)(0),
    [B, ae] = (0, Tn.useState)(null),
    V;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = []), (t[0] = V))
    : (V = t[0]);
  let [H, oe] = (0, Tn.useState)(V),
    [se, W] = (0, Tn.useState)(`idle`),
    ce;
  t[1] !== n || t[2] !== r || t[3] !== a
    ? ((ce = r == null ? null : Ke({ cwd: n, hostConfig: a, root: r })),
      (t[1] = n),
      (t[2] = r),
      (t[3] = a),
      (t[4] = ce))
    : (ce = t[4]);
  let G = ce,
    ue;
  t[5] !== a || t[6] !== G
    ? ((ue = G == null ? null : { cwd: G.cwd, hostConfig: a }),
      (t[5] = a),
      (t[6] = G),
      (t[7] = ue))
    : (ue = t[7]);
  let K;
  t[8] !== f || t[9] !== ue
    ? ((K = { enabled: f, operationSource: En, lookup: ue }),
      (t[8] = f),
      (t[9] = ue),
      (t[10] = K))
    : (K = t[10]);
  let { data: de, isLoading: fe, refetch: pe } = U(Ge, K),
    q = de?.branch?.trim() ?? null,
    me = f && (q != null || de?.isDetached === !0),
    he;
  t[11] !== a || t[12] !== o
    ? ((he = o == null ? null : { hostId: a.id, threadId: o }),
      (t[11] = a),
      (t[12] = o),
      (t[13] = he))
    : (he = t[13]);
  let ge = U(i, he),
    _e = L || se !== `idle`,
    ye = Qt(G, En),
    xe = nn(G, En),
    J = ye.isPending || xe.isPending,
    Se = E.formatMessage({
      id: `composer.footer.branchSwitch.tooltip`,
      defaultMessage: `Switch branch`,
      description: `Tooltip shown for controls that switch git branches`,
    }),
    Y;
  t[14] === y
    ? (Y = t[15])
    : ((Y = (e) => {
        (e && M(!0), k(e), y?.(e));
      }),
      (t[14] = y),
      (t[15] = Y));
  let Ce = Y,
    we;
  t[16] === Ce
    ? (we = t[17])
    : ((we = () => {
        Ce(!1);
      }),
      (t[16] = Ce),
      (t[17] = we));
  let X = we,
    Te;
  t[18] === l
    ? (Te = t[19])
    : ((Te = async () => l == null || (await l())), (t[18] = l), (t[19] = Te));
  let Ee = Te,
    De;
  t[20] !== E || t[21] !== T
    ? ((De = (e) => {
        T.get(ie).danger(
          E.formatMessage(
            {
              id: `composer.footer.branchSwitch.checkoutError`,
              defaultMessage: `Failed to switch branch: {message}`,
              description: `Toast shown when switching local branches from the composer footer fails`,
            },
            { message: e },
          ),
          {
            errorAnalytics: {
              toastId: `composer.footer.branchSwitch.checkoutError`,
            },
          },
        );
      }),
      (t[20] = E),
      (t[21] = T),
      (t[22] = De))
    : (De = t[22]);
  let Oe = De,
    ke;
  t[23] !== E || t[24] !== T
    ? ((ke = (e) => {
        T.get(ie).danger(
          E.formatMessage(
            {
              id: `composer.footer.branchSwitch.createBranchError`,
              defaultMessage: `Failed to create branch: {message}`,
              description: `Toast shown when creating a branch from the composer footer fails`,
            },
            { message: e },
          ),
          {
            errorAnalytics: {
              toastId: `composer.footer.branchSwitch.createBranchError`,
            },
          },
        );
      }),
      (t[23] = E),
      (t[24] = T),
      (t[25] = ke))
    : (ke = t[25]);
  let Ae = ke,
    je;
  t[26] === X
    ? (je = t[27])
    : ((je = (e) => {
        let { errorType: t, conflictedPaths: n, nextAction: r } = e;
        return (
          t === `blocked-by-working-tree-changes` &&
          ((D.current = !0), oe(n ?? []), ae(r), X(), I(!1), P(!0), !0)
        );
      }),
      (t[26] = X),
      (t[27] = je));
  let Me = je,
    Ne = async (e) => {
      if (!(J || G == null)) {
        if (e === q) {
          X();
          return;
        }
        try {
          if (!(await Ee())) return;
          let t = await ye.mutateAsync({ branch: e, repositoryTarget: G });
          if (t.status === `error`) {
            if (
              Me({
                errorType: t.errorType,
                conflictedPaths: t.conflictedPaths,
                nextAction: { type: `checkout`, branch: e },
              })
            )
              return;
            Oe(t.error);
            return;
          }
          (o != null && le(T, a.id, o, e, G.root), pe(), X());
        } catch (e) {
          let t = e;
          Oe(t instanceof Error ? t.message : String(t));
        }
      }
    },
    Pe;
  t[28] !== Ee ||
  t[29] !== ye ||
  t[30] !== xe ||
  t[31] !== a ||
  t[32] !== J ||
  t[33] !== o ||
  t[34] !== Me ||
  t[35] !== pe ||
  t[36] !== G ||
  t[37] !== T ||
  t[38] !== Oe ||
  t[39] !== Ae
    ? ((Pe = async (e) => {
        if (!(J || G == null))
          try {
            if (!(await Ee())) return;
            let t = await xe.mutateAsync({
              branch: e,
              mode: `worktree`,
              failIfExists: !0,
            });
            if (t.status === `error`) {
              Ae(t.error);
              return;
            }
            if (!(await Ee())) return;
            let n = await ye.mutateAsync({ branch: e, repositoryTarget: G });
            if (n.status === `error`) {
              if (
                Me({
                  errorType: n.errorType,
                  conflictedPaths: n.conflictedPaths,
                  nextAction: { type: `create-and-checkout`, branch: e },
                })
              )
                return;
              (Oe(n.error), I(!1));
              return;
            }
            (o != null && le(T, a.id, o, e, G.root), pe(), I(!1));
          } catch (e) {
            let t = e,
              n = t instanceof Error ? t.message : String(t);
            Ae(n);
          }
      }),
      (t[28] = Ee),
      (t[29] = ye),
      (t[30] = xe),
      (t[31] = a),
      (t[32] = J),
      (t[33] = o),
      (t[34] = Me),
      (t[35] = pe),
      (t[36] = G),
      (t[37] = T),
      (t[38] = Oe),
      (t[39] = Ae),
      (t[40] = Pe))
    : (Pe = t[40]);
  let Fe = Pe,
    Ie;
  t[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ie = () => {
        (R(!1), W(`idle`), oe([]), ae(null));
      }),
      (t[41] = Ie))
    : (Ie = t[41]);
  let Le = Ie,
    Re;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = (e) => {
        (P(e), e || (oe([]), ae(null)));
      }),
      (t[42] = Re))
    : (Re = t[42]);
  let ze = Re,
    Be;
  t[43] !== G || t[44] !== T
    ? ((Be = () => {
        G != null && (T.set(st, ot(G), ``), W(`idle`), re(gn), P(!1), R(!0));
      }),
      (t[43] = G),
      (t[44] = T),
      (t[45] = Be))
    : (Be = t[45]);
  let Ve = Be,
    He;
  t[46] !== Ne || t[47] !== Fe || t[48] !== Le || t[49] !== B
    ? ((He = (e) => {
        if (e === `success` && B != null) {
          let e = B;
          if ((Le(), e.type === `checkout`)) {
            Ne(e.branch);
            return;
          }
          Fe(e.branch);
          return;
        }
        W(e);
      }),
      (t[46] = Ne),
      (t[47] = Fe),
      (t[48] = Le),
      (t[49] = B),
      (t[50] = He))
    : (He = t[50]);
  let Ue = He;
  if (!me)
    return f && S && (b || fe)
      ? v({
          currentBranch: void 0,
          disabled: !0,
          isPending: !0,
          switchTooltipText: Se,
        })
      : null;
  if (G == null || x) return g?.({ currentBranch: q }) ?? null;
  if (q == null && _ !== void 0) return _;
  let We = be,
    qe;
  t[51] === ee
    ? (qe = t[52])
    : ((qe = (e) => {
        D.current ? ((D.current = !1), e.preventDefault()) : ee?.(e);
      }),
      (t[51] = ee),
      (t[52] = qe));
  let Je = v({
      currentBranch: q,
      disabled: J,
      isPending: J,
      switchTooltipText: Se,
    }),
    Ye;
  t[53] !== Ne ||
  t[54] !== X ||
  t[55] !== q ||
  t[56] !== j ||
  t[57] !== a ||
  t[58] !== J ||
  t[59] !== A ||
  t[60] !== G
    ? ((Ye =
        A || j
          ? (0, $.jsx)(_n, {
              currentBranch: q,
              cwd: G.cwd,
              gitRoot: G.root,
              hostConfig: a,
              isOpen: A,
              disabled: J,
              onCheckout: Ne,
              onClose: X,
              onOpenCreate: () => {
                ((D.current = !0), X(), I(!0));
              },
            })
          : null),
      (t[53] = Ne),
      (t[54] = X),
      (t[55] = q),
      (t[56] = j),
      (t[57] = a),
      (t[58] = J),
      (t[59] = A),
      (t[60] = G),
      (t[61] = Ye))
    : (Ye = t[61]);
  let Xe;
  t[62] !== We ||
  t[63] !== w ||
  t[64] !== h ||
  t[65] !== Ce ||
  t[66] !== A ||
  t[67] !== C ||
  t[68] !== qe ||
  t[69] !== Je ||
  t[70] !== Ye
    ? ((Xe = (0, $.jsx)(We, {
        side: C,
        open: A,
        align: w,
        getPlacement: h,
        onOpenChange: Ce,
        onCloseAutoFocus: qe,
        triggerButton: Je,
        children: Ye,
      })),
      (t[62] = We),
      (t[63] = w),
      (t[64] = h),
      (t[65] = Ce),
      (t[66] = A),
      (t[67] = C),
      (t[68] = qe),
      (t[69] = Je),
      (t[70] = Ye),
      (t[71] = Xe))
    : (Xe = t[71]);
  let Ze;
  t[72] !== ge ||
  t[73] !== Fe ||
  t[74] !== a ||
  t[75] !== F ||
  t[76] !== J ||
  t[77] !== G
    ? ((Ze = F
        ? (0, $.jsx)(vn, {
            open: F,
            onOpenChange: I,
            conversationTitle: ge,
            cwd: G.cwd,
            hostConfig: a,
            isPending: J,
            onSubmit: Fe,
          })
        : null),
      (t[72] = ge),
      (t[73] = Fe),
      (t[74] = a),
      (t[75] = F),
      (t[76] = J),
      (t[77] = G),
      (t[78] = Ze))
    : (Ze = t[78]);
  let Qe;
  t[79] !== H ||
  t[80] !== Ve ||
  t[81] !== ze ||
  t[82] !== a ||
  t[83] !== N ||
  t[84] !== B?.branch ||
  t[85] !== G
    ? ((Qe = N
        ? (0, $.jsx)(yn, {
            open: N,
            onOpenChange: ze,
            conflictFiles: H,
            cwd: G.cwd,
            hostConfig: a,
            targetBranch: B?.branch ?? null,
            onContinue: Ve,
          })
        : null),
      (t[79] = H),
      (t[80] = Ve),
      (t[81] = ze),
      (t[82] = a),
      (t[83] = N),
      (t[84] = B?.branch),
      (t[85] = G),
      (t[86] = Qe))
    : (Qe = t[86]);
  let $e;
  t[87] !== z ||
  t[88] !== Le ||
  t[89] !== Ue ||
  t[90] !== _e ||
  t[91] !== L ||
  t[92] !== o ||
  t[93] !== G
    ? (($e =
        _e && G != null
          ? (0, $.jsx)(
              Ft,
              {
                open: L,
                onOpenChange: R,
                conversationId: o,
                target: G,
                onStatusChange: Ue,
                onRequestReset: Le,
              },
              z,
            )
          : null),
      (t[87] = z),
      (t[88] = Le),
      (t[89] = Ue),
      (t[90] = _e),
      (t[91] = L),
      (t[92] = o),
      (t[93] = G),
      (t[94] = $e))
    : ($e = t[94]);
  let et;
  return (
    t[95] !== Xe || t[96] !== Ze || t[97] !== Qe || t[98] !== $e
      ? ((et = (0, $.jsxs)($.Fragment, { children: [Xe, Ze, Qe, $e] })),
        (t[95] = Xe),
        (t[96] = Ze),
        (t[97] = Qe),
        (t[98] = $e),
        (t[99] = et))
      : (et = t[99]),
    et
  );
}
function gn(e) {
  return e + 1;
}
function _n(e) {
  let t = (0, wn.c)(61),
    {
      currentBranch: n,
      cwd: r,
      gitRoot: i,
      hostConfig: a,
      isOpen: o,
      disabled: s,
      onCheckout: c,
      onClose: l,
      onOpenCreate: u,
    } = e,
    d = ne(),
    [f, p] = (0, Tn.useState)(``),
    m = He(f, 200),
    h;
  t[0] === o ? (h = t[1]) : ((h = { enabled: o }), (t[0] = o), (t[1] = h));
  let { data: g } = kt(r, a, En, h),
    _;
  t[2] === o ? (_ = t[3]) : ((_ = { enabled: o }), (t[2] = o), (t[3] = _));
  let {
      data: v,
      isLoading: ee,
      isFetching: y,
      isError: te,
      refetch: b,
    } = qt(r, a, En, _),
    x = v === void 0 ? [] : v,
    C;
  t[4] === o ? (C = t[5]) : ((C = { enabled: o }), (t[4] = o), (t[5] = C));
  let { data: w } = $e(r, a, En, C),
    T;
  t[6] === f ? (T = t[7]) : ((T = f.trim()), (t[6] = f), (t[7] = T));
  let E = T,
    D;
  t[8] === m ? (D = t[9]) : ((D = m.trim()), (t[8] = m), (t[9] = D));
  let O = D,
    k = E !== O,
    A = O.length > 0,
    j;
  t[10] !== r || t[11] !== a || t[12] !== O || t[13] !== A
    ? ((j = {
        cwd: r,
        hostConfig: a,
        operationSource: En,
        query: O,
        enabled: A,
      }),
      (t[10] = r),
      (t[11] = a),
      (t[12] = O),
      (t[13] = A),
      (t[14] = j))
    : (j = t[14]);
  let { data: M, isFetching: N, isError: P, refetch: F } = U(Gt, j),
    I = M?.branches,
    L = Sn({ branches: x, currentBranch: n, defaultBranch: w }),
    R = !ee && !y && !te && x.length === 0,
    z;
  t[15] !== s || t[16] !== R || t[17] !== g
    ? ((z = Mt({ disabled: s, hasNoCommits: R, statusSummary: g })),
      (t[15] = s),
      (t[16] = R),
      (t[17] = g),
      (t[18] = z))
    : (z = t[18]);
  let {
      branchSelectionDisabled: re,
      createAndCheckoutDisabled: B,
      uncommittedFileCount: ie,
    } = z,
    ae;
  t[19] !== R || t[20] !== d
    ? ((ae = R
        ? d.formatMessage({
            id: `composer.footer.branchSwitch.createAndCheckout.disabledTooltip`,
            defaultMessage: `Commit changes to create and checkout a new branch`,
            description: `Tooltip shown when create-and-checkout branch action is disabled because the repository has no commits`,
          })
        : void 0),
      (t[19] = R),
      (t[20] = d),
      (t[21] = ae))
    : (ae = t[21]);
  let V = ae,
    H;
  t[22] === i ? (H = t[23]) : ((H = Nt(i)), (t[22] = i), (t[23] = H));
  let oe = ee || (y && L.length === 0),
    se = k || N,
    ce;
  t[24] === b
    ? (ce = t[25])
    : ((ce = () => {
        b();
      }),
      (t[24] = b),
      (t[25] = ce));
  let le;
  t[26] === F
    ? (le = t[27])
    : ((le = () => {
        F();
      }),
      (t[26] = F),
      (t[27] = le));
  let G;
  t[28] === c
    ? (G = t[29])
    : ((G = (e) => {
        c(e);
      }),
      (t[28] = c),
      (t[29] = G));
  let ue;
  t[30] !== n || t[31] !== ie
    ? ((ue = (e) =>
        e === n && ie > 0
          ? (0, $.jsx)(`span`, {
              className: `inline-flex items-center gap-1 text-xs text-tertiary`,
              children: (0, $.jsx)(S, {
                id: `composer.footer.branchSwitch.uncommittedSummaryPrefix`,
                defaultMessage: `Uncommitted: {fileCount, plural, one {# file} other {# files}}`,
                description: `Prefix shown under the active branch in the branch dropdown when there are uncommitted tracked changes`,
                values: { fileCount: ie },
              }),
            })
          : null),
      (t[30] = n),
      (t[31] = ie),
      (t[32] = ue))
    : (ue = t[32]);
  let K;
  t[33] !== re ||
  t[34] !== n ||
  t[35] !== te ||
  t[36] !== P ||
  t[37] !== c ||
  t[38] !== l ||
  t[39] !== L ||
  t[40] !== f ||
  t[41] !== I ||
  t[42] !== H ||
  t[43] !== oe ||
  t[44] !== se ||
  t[45] !== ce ||
  t[46] !== le ||
  t[47] !== G ||
  t[48] !== ue
    ? ((K = (0, $.jsx)(un, {
        branches: L,
        repositoryName: H,
        selectedBranch: n,
        disabled: re,
        isError: te,
        isLoading: oe,
        isSearchError: P,
        isSearchLoading: se,
        onClose: l,
        onRetry: ce,
        onRetrySearch: le,
        onSearchQueryChange: p,
        onSelectCustomBranch: G,
        onSelectBranch: c,
        renderBranchSubText: ue,
        searchedBranches: I,
        searchQuery: f,
      })),
      (t[33] = re),
      (t[34] = n),
      (t[35] = te),
      (t[36] = P),
      (t[37] = c),
      (t[38] = l),
      (t[39] = L),
      (t[40] = f),
      (t[41] = I),
      (t[42] = H),
      (t[43] = oe),
      (t[44] = se),
      (t[45] = ce),
      (t[46] = le),
      (t[47] = G),
      (t[48] = ue),
      (t[49] = K))
    : (K = t[49]);
  let de;
  t[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = (0, $.jsx)(W.Separator, {})), (t[50] = de))
    : (de = t[50]);
  let fe;
  t[51] === u
    ? (fe = t[52])
    : ((fe = (e) => {
        (e.preventDefault(), u());
      }),
      (t[51] = u),
      (t[52] = fe));
  let pe;
  t[53] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = (0, $.jsx)(S, {
        id: `composer.footer.branchSwitch.createAndCheckout`,
        defaultMessage: `Create and checkout new branch…`,
        description: `Dropdown action label in the composer footer branch switcher to create and checkout a new branch`,
      })),
      (t[53] = pe))
    : (pe = t[53]);
  let q;
  t[54] !== B || t[55] !== V || t[56] !== fe
    ? ((q = (0, $.jsx)(W.Item, {
        leftIconAsset: Ae,
        disabled: B,
        tooltipText: V,
        onSelect: fe,
        children: pe,
      })),
      (t[54] = B),
      (t[55] = V),
      (t[56] = fe),
      (t[57] = q))
    : (q = t[57]);
  let me;
  return (
    t[58] !== K || t[59] !== q
      ? ((me = (0, $.jsxs)($.Fragment, { children: [K, de, q] })),
        (t[58] = K),
        (t[59] = q),
        (t[60] = me))
      : (me = t[60]),
    me
  );
}
function vn(e) {
  let t = (0, wn.c)(53),
    {
      open: n,
      onOpenChange: r,
      conversationTitle: i,
      cwd: a,
      hostConfig: o,
      isPending: s,
      onSubmit: c,
    } = e,
    l = ne(),
    u = he(me.branchPrefix),
    d;
  t[0] !== u || t[1] !== i
    ? ((d = Ne({ branchPrefix: u, conversationTitle: i })),
      (t[0] = u),
      (t[1] = i),
      (t[2] = d))
    : (d = t[2]);
  let [p, m] = (0, Tn.useState)(d),
    h;
  t[3] === n ? (h = t[4]) : ((h = { enabled: n }), (t[3] = n), (t[4] = h));
  let { data: g, isLoading: v, isFetching: y, isError: te } = qt(a, o, En, h),
    b,
    x,
    C,
    w;
  if (t[5] !== p || t[6] !== g) {
    b = g === void 0 ? [] : g;
    let e = Sn({ branches: b, currentBranch: ``, defaultBranch: null });
    ((w = p.trim()),
      (x = w.endsWith(`/`)),
      (C = w.length > 0 && e.includes(w)),
      (t[5] = p),
      (t[6] = g),
      (t[7] = b),
      (t[8] = x),
      (t[9] = C),
      (t[10] = w));
  } else ((b = t[7]), (x = t[8]), (C = t[9]), (w = t[10]));
  let T = C,
    E = !v && !y && !te && b.length === 0,
    D = !s && !v && !y && !E && w.length > 0 && !x && !T,
    O;
  t[11] !== D || t[12] !== c || t[13] !== w
    ? ((O = (e) => {
        (e.preventDefault(), D && c(w));
      }),
      (t[11] = D),
      (t[12] = c),
      (t[13] = w),
      (t[14] = O))
    : (O = t[14]);
  let k;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, $.jsx)(_, {
        children: (0, $.jsx)(f, {
          title: (0, $.jsx)(ue, {
            children: (0, $.jsx)(S, {
              id: `composer.footer.branchSwitch.createDialog.title`,
              defaultMessage: `Create and checkout branch`,
              description: `Title for dialog that creates and checks out a new branch from the composer footer`,
            }),
          }),
        }),
      })),
      (t[15] = k))
    : (k = t[15]);
  let A;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, $.jsx)(on, {})), (t[16] = A))
    : (A = t[16]);
  let j;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (e) => {
        m(Xe(e.target.value));
      }),
      (t[17] = j))
    : (j = t[17]);
  let M;
  t[18] === l
    ? (M = t[19])
    : ((M = l.formatMessage({
        id: `composer.footer.branchSwitch.createDialog.placeholder`,
        defaultMessage: `new-branch`,
        description: `Placeholder for branch name input in the composer footer create-and-checkout dialog`,
      })),
      (t[18] = l),
      (t[19] = M));
  let N;
  t[20] === l
    ? (N = t[21])
    : ((N = l.formatMessage({
        id: `composer.footer.branchSwitch.createDialog.ariaLabel`,
        defaultMessage: `Branch name`,
        description: `Aria label for branch name input in the composer footer create-and-checkout dialog`,
      })),
      (t[20] = l),
      (t[21] = N));
  let P;
  t[22] !== p || t[23] !== N || t[24] !== M
    ? ((P = (0, $.jsx)(Ue, {
        autoFocus: !0,
        value: p,
        onChange: j,
        placeholder: M,
        "aria-label": N,
      })),
      (t[22] = p),
      (t[23] = N),
      (t[24] = M),
      (t[25] = P))
    : (P = t[25]);
  let F;
  t[26] !== T || t[27] !== x || t[28] !== s
    ? ((F = x
        ? (0, $.jsx)(`p`, {
            className: `text-xs text-danger`,
            children: (0, $.jsx)(S, {
              id: `composer.footer.branchSwitch.createDialog.trailingSlashError`,
              defaultMessage: `Branch name cannot end with “/”.`,
              description: `Validation message shown in the create-and-checkout branch dialog when branch name ends with a slash`,
            }),
          })
        : T && !s
          ? (0, $.jsx)(`p`, {
              className: `text-xs text-danger`,
              children: (0, $.jsx)(S, {
                id: `composer.footer.branchSwitch.createDialog.branchExistsError`,
                defaultMessage: `Branch already exists.`,
                description: `Validation message shown in the create-and-checkout branch dialog when the entered branch already exists`,
              }),
            })
          : null),
      (t[26] = T),
      (t[27] = x),
      (t[28] = s),
      (t[29] = F))
    : (F = t[29]);
  let L;
  t[30] !== P || t[31] !== F
    ? ((L = (0, $.jsxs)(_, {
        className: `flex flex-col gap-2`,
        children: [A, P, F],
      })),
      (t[30] = P),
      (t[31] = F),
      (t[32] = L))
    : (L = t[32]);
  let z;
  t[33] === r
    ? (z = t[34])
    : ((z = () => {
        r(!1);
      }),
      (t[33] = r),
      (t[34] = z));
  let re;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = (0, $.jsx)(S, {
        id: `composer.footer.branchSwitch.createDialog.close`,
        defaultMessage: `Close`,
        description: `Secondary button label in create-and-checkout branch dialog shown from the composer footer`,
      })),
      (t[35] = re))
    : (re = t[35]);
  let B;
  t[36] === z
    ? (B = t[37])
    : ((B = (0, $.jsx)(ee, {
        color: `secondary`,
        type: `button`,
        onClick: z,
        children: re,
      })),
      (t[36] = z),
      (t[37] = B));
  let ie = !D,
    ae;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (0, $.jsx)(S, {
        id: `composer.footer.branchSwitch.createDialog.createAndCheckout`,
        defaultMessage: `Create and checkout`,
        description: `Primary button label in create-and-checkout branch dialog shown from the composer footer`,
      })),
      (t[38] = ae))
    : (ae = t[38]);
  let V;
  t[39] !== s || t[40] !== ie
    ? ((V = (0, $.jsx)(ee, {
        color: `primary`,
        disabled: ie,
        loading: s,
        type: `submit`,
        children: ae,
      })),
      (t[39] = s),
      (t[40] = ie),
      (t[41] = V))
    : (V = t[41]);
  let H;
  t[42] !== B || t[43] !== V
    ? ((H = (0, $.jsx)(_, { children: (0, $.jsxs)(R, { children: [B, V] }) })),
      (t[42] = B),
      (t[43] = V),
      (t[44] = H))
    : (H = t[44]);
  let U;
  t[45] !== L || t[46] !== H || t[47] !== O
    ? ((U = (0, $.jsxs)(I, {
        as: `form`,
        "data-codex-branch-create-dialog": ``,
        onSubmit: O,
        children: [k, L, H],
      })),
      (t[45] = L),
      (t[46] = H),
      (t[47] = O),
      (t[48] = U))
    : (U = t[48]);
  let se;
  return (
    t[49] !== r || t[50] !== n || t[51] !== U
      ? ((se = (0, $.jsx)(oe, {
          size: `feature`,
          open: n,
          onOpenChange: r,
          children: U,
        })),
        (t[49] = r),
        (t[50] = n),
        (t[51] = U),
        (t[52] = se))
      : (se = t[52]),
    se
  );
}
function yn(e) {
  let t = (0, wn.c)(57),
    {
      open: n,
      onOpenChange: r,
      conflictFiles: i,
      cwd: a,
      hostConfig: o,
      targetBranch: s,
      onContinue: c,
    } = e,
    { data: l } = kt(a, o, En),
    d;
  t[0] === a
    ? (d = t[1])
    : ((d = {
        cwd: a,
        includeUntrackedFiles: !1,
        operationSource: En,
        source: `staged`,
      }),
      (t[0] = a),
      (t[1] = d));
  let p;
  t[2] === n
    ? (p = t[3])
    : ((p = { enabled: n, liveQuery: xn, staleTime: 1 / 0 }),
      (t[2] = n),
      (t[3] = p));
  let { data: m } = u(a, o, `review-summary`, d, En, p),
    h;
  t[4] === a
    ? (h = t[5])
    : ((h = { cwd: a, operationSource: En, source: `unstaged` }),
      (t[4] = a),
      (t[5] = h));
  let g;
  t[6] === n
    ? (g = t[7])
    : ((g = { enabled: n, liveQuery: bn, staleTime: 1 / 0 }),
      (t[6] = n),
      (t[7] = g));
  let { data: v } = u(a, o, `review-summary`, h, En, g),
    y,
    te,
    b,
    x,
    C,
    w,
    T,
    E,
    D,
    O,
    k;
  if (
    t[8] !== i ||
    t[9] !== c ||
    t[10] !== r ||
    t[11] !== n ||
    t[12] !== m ||
    t[13] !== l ||
    t[14] !== s ||
    t[15] !== v
  ) {
    let e = [m, v],
      a = rt(e),
      o = a?.totalAdditions ?? 0,
      u = a?.totalDeletions ?? 0,
      d = o + u > 0,
      p = i.length > 0,
      h;
    t[27] === l ? (h = t[28]) : ((h = jt(l)), (t[27] = l), (t[28] = h));
    let g = h;
    ((b = oe),
      (x = `feature`),
      (C = n),
      (w = r),
      (te = I),
      (D = `form`),
      t[29] === c
        ? (O = t[30])
        : ((O = (e) => {
            (e.preventDefault(), c());
          }),
          (t[29] = c),
          (t[30] = O)),
      t[31] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, $.jsx)(_, {
            children: (0, $.jsx)(f, {
              title: (0, $.jsx)(ue, {
                children: (0, $.jsx)(S, {
                  id: `composer.footer.branchSwitch.uncommittedDialog.title`,
                  defaultMessage: `Commit changes to switch branch`,
                  description: `Title for dialog shown when branch switching is blocked by uncommitted changes`,
                }),
              }),
            }),
          })),
          (t[31] = k))
        : (k = t[31]),
      (y = _),
      (T = `text-codex-description`),
      (E = p
        ? (0, $.jsxs)(`div`, {
            className: `flex flex-col gap-2 text-sm`,
            children: [
              (0, $.jsx)(S, {
                id: `composer.footer.branchSwitch.uncommittedDialog.conflict.bodyPrefix`,
                defaultMessage: `Your changes to the following files would be overwritten by checkout:`,
                description: `Message shown in the uncommitted changes dialog before listing files that block checkout`,
              }),
              (0, $.jsx)(`div`, {
                className: `flex flex-col gap-1`,
                children: i.map((t, n) => {
                  let r = yt(t, e);
                  return (0, $.jsxs)(
                    `div`,
                    {
                      className: `inline-flex items-center gap-1 text-default`,
                      children: [
                        (0, $.jsx)(`span`, { children: t }),
                        r == null
                          ? null
                          : (0, $.jsx)(Me, {
                              className: `inline-flex align-middle`,
                              linesAdded: r.linesAdded,
                              linesRemoved: r.linesRemoved,
                            }),
                      ],
                    },
                    `${t}:${n}`,
                  );
                }),
              }),
              (0, $.jsx)(S, {
                id: `composer.footer.branchSwitch.uncommittedDialog.conflict.bodySuffix`,
                defaultMessage: `Please commit your changes to continue`,
                description: `Message shown in the uncommitted changes dialog after listing files that block checkout`,
              }),
            ],
          })
        : d
          ? (0, $.jsx)(`span`, {
              className: `inline-flex items-center gap-1 whitespace-nowrap`,
              children:
                s == null
                  ? (0, $.jsx)(S, {
                      id: `composer.footer.branchSwitch.uncommittedDialog.body.withDiff.unknownBranch`,
                      defaultMessage: `Commit <diffStats></diffStats> changes in {fileCount, plural, one {# file} other {# files}} to check out the selected branch.`,
                      description: `Body text in the uncommitted changes dialog when diff stats are available but the target branch name is unavailable`,
                      values: {
                        fileCount: g,
                        diffStats: () =>
                          (0, $.jsx)(Me, {
                            className: `inline-flex align-middle`,
                            linesAdded: o,
                            linesRemoved: u,
                          }),
                      },
                    })
                  : (0, $.jsx)(S, {
                      id: `composer.footer.branchSwitch.uncommittedDialog.body.withDiff.namedBranch`,
                      defaultMessage: `Commit <diffStats></diffStats> changes in {fileCount, plural, one {# file} other {# files}} to check out {branchName}.`,
                      description: `Body text in the uncommitted changes dialog when diff stats and the target branch name are available`,
                      values: {
                        fileCount: g,
                        branchName: s,
                        diffStats: () =>
                          (0, $.jsx)(Me, {
                            className: `inline-flex align-middle`,
                            linesAdded: o,
                            linesRemoved: u,
                          }),
                      },
                    }),
            })
          : s == null
            ? (0, $.jsx)(S, {
                id: `composer.footer.branchSwitch.uncommittedDialog.body.noDiff.unknownBranch`,
                defaultMessage: `Commit changes in {fileCount, plural, one {# file} other {# files}} to check out the selected branch.`,
                description: `Body text in the uncommitted changes dialog when diff stats and the target branch name are unavailable`,
                values: { fileCount: g },
              })
            : (0, $.jsx)(S, {
                id: `composer.footer.branchSwitch.uncommittedDialog.body.noDiff.namedBranch`,
                defaultMessage: `Commit changes in {fileCount, plural, one {# file} other {# files}} to check out {branchName}.`,
                description: `Body text in the uncommitted changes dialog when diff stats are unavailable but the target branch name is available`,
                values: { fileCount: g, branchName: s },
              })),
      (t[8] = i),
      (t[9] = c),
      (t[10] = r),
      (t[11] = n),
      (t[12] = m),
      (t[13] = l),
      (t[14] = s),
      (t[15] = v),
      (t[16] = y),
      (t[17] = te),
      (t[18] = b),
      (t[19] = x),
      (t[20] = C),
      (t[21] = w),
      (t[22] = T),
      (t[23] = E),
      (t[24] = D),
      (t[25] = O),
      (t[26] = k));
  } else
    ((y = t[16]),
      (te = t[17]),
      (b = t[18]),
      (x = t[19]),
      (C = t[20]),
      (w = t[21]),
      (T = t[22]),
      (E = t[23]),
      (D = t[24]),
      (O = t[25]),
      (k = t[26]));
  let A;
  t[32] !== y || t[33] !== T || t[34] !== E
    ? ((A = (0, $.jsx)(y, { className: T, children: E })),
      (t[32] = y),
      (t[33] = T),
      (t[34] = E),
      (t[35] = A))
    : (A = t[35]);
  let ne;
  t[36] === r
    ? (ne = t[37])
    : ((ne = () => {
        r(!1);
      }),
      (t[36] = r),
      (t[37] = ne));
  let j;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, $.jsx)(S, {
        id: `composer.footer.branchSwitch.uncommittedDialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Secondary button label in branch switching blocked dialog shown in the composer footer`,
      })),
      (t[38] = j))
    : (j = t[38]);
  let M;
  t[39] === ne
    ? (M = t[40])
    : ((M = (0, $.jsx)(ee, {
        color: `secondary`,
        type: `button`,
        onClick: ne,
        children: j,
      })),
      (t[39] = ne),
      (t[40] = M));
  let N;
  t[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, $.jsx)(ee, {
        autoFocus: !0,
        color: `primary`,
        type: `submit`,
        children: (0, $.jsx)(S, {
          id: `composer.footer.branchSwitch.uncommittedDialog.commit`,
          defaultMessage: `Commit and switch branch…`,
          description: `Primary button label in branch switching blocked dialog shown in the composer footer`,
        }),
      })),
      (t[41] = N))
    : (N = t[41]);
  let P;
  t[42] === M
    ? (P = t[43])
    : ((P = (0, $.jsx)(_, { children: (0, $.jsxs)(R, { children: [M, N] }) })),
      (t[42] = M),
      (t[43] = P));
  let F;
  t[44] !== te ||
  t[45] !== A ||
  t[46] !== P ||
  t[47] !== D ||
  t[48] !== O ||
  t[49] !== k
    ? ((F = (0, $.jsxs)(te, { as: D, onSubmit: O, children: [k, A, P] })),
      (t[44] = te),
      (t[45] = A),
      (t[46] = P),
      (t[47] = D),
      (t[48] = O),
      (t[49] = k),
      (t[50] = F))
    : (F = t[50]);
  let L;
  return (
    t[51] !== b || t[52] !== x || t[53] !== C || t[54] !== w || t[55] !== F
      ? ((L = (0, $.jsx)(b, {
          size: x,
          open: C,
          onOpenChange: w,
          children: F,
        })),
        (t[51] = b),
        (t[52] = x),
        (t[53] = C),
        (t[54] = w),
        (t[55] = F),
        (t[56] = L))
      : (L = t[56]),
    L
  );
}
function bn(e) {
  return { method: `review-summary`, params: e };
}
function xn(e) {
  return { method: `review-summary`, params: e };
}
function Sn({ branches: e, currentBranch: t, defaultBranch: n }) {
  let r = new Set(),
    i = [];
  return (
    Cn(n, i, r),
    Cn(t, i, r),
    e.forEach((e) => {
      Cn(e, i, r);
    }),
    i
  );
}
function Cn(e, t, n) {
  e && !n.has(e) && (n.add(e), t.push(e));
}
var wn, Tn, $, En;
function Dn() {
  return (Dn = e(() => {
    ((wn = Se()),
      j(),
      de(),
      X(),
      (Tn = ce()),
      T(),
      V(),
      Y(),
      D(),
      Ce(),
      ae(),
      xe(),
      Pe(),
      F(),
      ze(),
      _e(),
      Kt(),
      Le(),
      Re(),
      Zt(),
      Qe(),
      At(),
      tn(),
      an(),
      Vt(),
      et(),
      ln(),
      Fe(),
      mn(),
      g(),
      r(),
      Pt(),
      Ie(),
      dt(),
      Je(),
      ($ = K()),
      (En = `composer_branch_switcher`));
  }))();
}
export {
  on as a,
  qt as c,
  Ft as d,
  Vt as f,
  mn as i,
  Gt as l,
  Pt as m,
  Dn as n,
  ln as o,
  Nt as p,
  un as r,
  Zt as s,
  hn as t,
  Kt as u,
};
//# sourceMappingURL=git-branch-switcher-5f293be111c5.js.map
