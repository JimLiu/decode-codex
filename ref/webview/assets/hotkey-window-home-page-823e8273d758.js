import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as n,
  $k as r,
  Am as i,
  BT as a,
  BTt as o,
  C5t as s,
  CEt as c,
  Dlt as l,
  Dqt as u,
  Elt as d,
  FG as f,
  H6t as p,
  HMt as m,
  KNt as h,
  Lun as g,
  M$t as _,
  ME as v,
  MS as y,
  Mst as b,
  NS as x,
  Nin as S,
  Nst as C,
  O$t as w,
  Oat as T,
  Oin as E,
  P7t as D,
  PE as O,
  PG as k,
  QMt as A,
  QT as j,
  Rin as ee,
  UTt as M,
  WMt as N,
  WTt as te,
  XT as ne,
  Y5t as P,
  YTt as F,
  YXt as I,
  _7t as re,
  aS as ie,
  cC as L,
  cEt as R,
  cfn as z,
  dQt as ae,
  eA as oe,
  eEt as se,
  eln as ce,
  f7t as B,
  hEt as V,
  i7t as le,
  jm as ue,
  kat as de,
  m7t as fe,
  mEt as pe,
  mOt as me,
  n7t as he,
  ndn as ge,
  oC as _e,
  oS as ve,
  ost as ye,
  pC as H,
  rNt as U,
  rS as be,
  rdn as xe,
  sfn as W,
  sst as Se,
  tS as Ce,
  tdn as we,
  vOt as Te,
  vYt as Ee,
  xEt as De,
  y7t as Oe,
  zT as ke,
  zTt as Ae,
} from "./app-shared-122c56612a72.js";
import {
  $In as je,
  An as Me,
  Fgt as Ne,
  HIn as Pe,
  JQt as Fe,
  KZt as Ie,
  LJ as Le,
  Nf as Re,
  Nn as ze,
  PQt as Be,
  Pf as Ve,
  Pgt as He,
  Qrn as Ue,
  RJ as We,
  SS as Ge,
  UZt as Ke,
  XIn as qe,
  Xin as Je,
  Yet as Ye,
  bQt as Xe,
  cQt as Ze,
  cin as Qe,
  ein as $e,
  jQt as et,
  nW as tt,
  pit as nt,
  qet as rt,
  ran as it,
  sQt as at,
  uin as ot,
  vit as st,
  xS as ct,
  zQt as G,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ab as lt,
  Ac as ut,
  Bb as dt,
  Cu as ft,
  Du as pt,
  Ef as mt,
  Fc as ht,
  Hb as K,
  Lb as gt,
  Ld as _t,
  Mb as vt,
  Mc as yt,
  Nb as bt,
  Nc as xt,
  Ob as St,
  Oc as Ct,
  Ou as wt,
  Pb as Tt,
  Pc as Et,
  Rd as q,
  Ub as Dt,
  _l as Ot,
  ah as kt,
  d as At,
  f as jt,
  jc as Mt,
  lh as Nt,
  oh as Pt,
  uh as Ft,
  vl as J,
  wf as It,
  xu as Lt,
  yl as Rt,
  zb as zt,
} from "./app-primary-1a9a7a89414a.js";
import {
  n as Bt,
  t as Vt,
} from "./use-floating-window-pointer-interactivity-5bf1568199ec.js";
import {
  c as Ht,
  i as Ut,
  n as Wt,
  r as Gt,
  s as Kt,
  t as qt,
} from "./worktree-environment-dropdown-eca39f1b9948.js";
import {
  n as Jt,
  t as Yt,
} from "./use-hotkey-window-dismiss-on-escape-38ad335c784b.js";
function Xt(e) {
  let t = (0, Y.c)(61),
    {
      canUseCloud: n,
      composerMode: r,
      worktreePromptContext: i,
      setComposerMode: a,
      showLabel: o,
      disabledTooltipText: s,
      isWorktreeAvailable: c,
    } = e,
    l = o !== void 0 && o,
    u = fe(Pe),
    f = ee(),
    p = N(`2785238453`),
    m = Oe(V),
    h;
  t[0] !== m || t[1] !== i
    ? ((h = i == null ? void 0 : { ...i, available: i.available && !m }),
      (t[0] = m),
      (t[1] = i),
      (t[2] = h))
    : (h = t[2]);
  let g = re(et, h),
    _ = r === `worktree` || (g && !p),
    x;
  t[3] !== r || t[4] !== c || t[5] !== _
    ? ((x =
        r === `cloud`
          ? (0, X.jsx)(pt, { className: `icon-2xs` })
          : _ && c
            ? (0, X.jsx)(He, { className: `icon-2xs` })
            : (0, X.jsx)(Le, { className: `icon-2xs` })),
      (t[3] = r),
      (t[4] = c),
      (t[5] = _),
      (t[6] = x))
    : (x = t[6]);
  let C;
  t[7] !== r || t[8] !== c || t[9] !== l || t[10] !== _
    ? ((C = l
        ? (0, X.jsx)(`span`, {
            className: `max-w-40 truncate text-start whitespace-nowrap`,
            children:
              r === `cloud`
                ? (0, X.jsx)(S, {
                    id: `composer.footer.v2.cloudTab`,
                    defaultMessage: `Cloud`,
                    description: `Cloud mode label`,
                  })
                : _ && c
                  ? (0, X.jsx)(S, {
                      id: `composer.mode.worktreeSegment`,
                      defaultMessage: `Worktree`,
                      description: `Worktree mode label for the segmented toggle`,
                    })
                  : (0, X.jsx)(S, {
                      id: `composer.hotkeyWindow.modeDropdown.localProject`,
                      defaultMessage: `Local project`,
                      description: `Hotkey window overflow menu label for local project mode`,
                    }),
          })
        : null),
      (t[7] = r),
      (t[8] = c),
      (t[9] = l),
      (t[10] = _),
      (t[11] = C))
    : (C = t[11]);
  let w;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, X.jsx)(y, { className: `icon-2xs text-tertiary` })),
      (t[12] = w))
    : (w = t[12]);
  let T;
  t[13] !== x || t[14] !== C
    ? ((T = (0, X.jsxs)(X.Fragment, { children: [x, C, w] })),
      (t[13] = x),
      (t[14] = C),
      (t[15] = T))
    : (T = t[15]);
  let E = T;
  if (s) {
    let e;
    t[16] === E
      ? (e = t[17])
      : ((e = (0, X.jsx)(`span`, {
          children: (0, X.jsx)(v, {
            size: `composerSm`,
            color: `ghost`,
            className: `gap-1 px-1.5`,
            disabled: !0,
            children: E,
          }),
        })),
        (t[16] = E),
        (t[17] = e));
    let n;
    return (
      t[18] !== s || t[19] !== e
        ? ((n = (0, X.jsx)(ne, { tooltipContent: s, children: e })),
          (t[18] = s),
          (t[19] = e),
          (t[20] = n))
        : (n = t[20]),
      n
    );
  }
  let D;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, X.jsx)(S, {
        id: `composer.hotkeyWindow.modeDropdown.tooltip`,
        defaultMessage: `Select where to run the chat`,
        description: `Tooltip for the hotkey-window mode selector`,
      })),
      (t[21] = D))
    : (D = t[21]);
  let O;
  t[22] === E
    ? (O = t[23])
    : ((O = (0, X.jsx)(ne, {
        tooltipContent: D,
        children: (0, X.jsx)(v, {
          size: `composerSm`,
          color: `ghost`,
          className: `gap-1 px-1.5`,
          children: E,
        }),
      })),
      (t[22] = E),
      (t[23] = O));
  let k = r === `local` && !_ ? b : void 0,
    A;
  t[24] !== r || t[25] !== u || t[26] !== a || t[27] !== g
    ? ((A = () => {
        (q(u, r, `local`, `native-control`, g), a(`local`));
      }),
      (t[24] = r),
      (t[25] = u),
      (t[26] = a),
      (t[27] = g),
      (t[28] = A))
    : (A = t[28]);
  let j;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, X.jsx)(S, {
        id: `composer.mode.local`,
        defaultMessage: `Work locally`,
        description: `Local mode label`,
      })),
      (t[29] = j))
    : (j = t[29]);
  let M;
  t[30] !== A || t[31] !== k
    ? ((M = (0, X.jsx)(L.Item, {
        leftIconAsset: de,
        rightIconAsset: k,
        onSelect: A,
        children: j,
      })),
      (t[30] = A),
      (t[31] = k),
      (t[32] = M))
    : (M = t[32]);
  let te = r === `cloud` ? b : void 0,
    P = !n,
    F;
  t[33] !== r || t[34] !== u || t[35] !== a || t[36] !== g
    ? ((F = () => {
        (q(u, r, `cloud`, `native-control`, g), a(`cloud`));
      }),
      (t[33] = r),
      (t[34] = u),
      (t[35] = a),
      (t[36] = g),
      (t[37] = F))
    : (F = t[37]);
  let I;
  t[38] !== n || t[39] !== f
    ? ((I = n
        ? void 0
        : f.formatMessage({
            id: `composer.hotkeyWindow.modeDropdown.cloudUnavailable`,
            defaultMessage: `Cloud is unavailable`,
            description: `Tooltip for disabled hotkey-window Cloud mode`,
          })),
      (t[38] = n),
      (t[39] = f),
      (t[40] = I))
    : (I = t[40]);
  let ie;
  t[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ie = (0, X.jsx)(S, {
        id: `composer.footer.v2.cloudTab`,
        defaultMessage: `Cloud`,
        description: `Cloud mode label`,
      })),
      (t[41] = ie))
    : (ie = t[41]);
  let R;
  t[42] !== te || t[43] !== P || t[44] !== F || t[45] !== I
    ? ((R = (0, X.jsx)(L.Item, {
        leftIconAsset: ye,
        rightIconAsset: te,
        disabled: P,
        onSelect: F,
        tooltipText: I,
        children: ie,
      })),
      (t[42] = te),
      (t[43] = P),
      (t[44] = F),
      (t[45] = I),
      (t[46] = R))
    : (R = t[46]);
  let z;
  t[47] !== r ||
  t[48] !== p ||
  t[49] !== f ||
  t[50] !== c ||
  t[51] !== u ||
  t[52] !== a ||
  t[53] !== g ||
  t[54] !== _
    ? ((z = p
        ? null
        : (0, X.jsx)(L.Item, {
            leftIconAsset: d,
            rightIconAsset: _ ? b : void 0,
            onSelect: () => {
              (q(u, r, `worktree`, `native-control`, g), a(`worktree`));
            },
            disabled: !c,
            tooltipText: c
              ? void 0
              : f.formatMessage({
                  id: `composer.hotkeyWindow.modeDropdown.localOnly`,
                  defaultMessage: `Initialize a git repo to run tasks in worktrees`,
                  description: `Tooltip for disabled hotkey-window worktree mode selector`,
                }),
            children: (0, X.jsx)(S, {
              id: `composer.mode.worktreeSegment`,
              defaultMessage: `Worktree`,
              description: `Worktree mode label for the segmented toggle`,
            }),
          })),
      (t[47] = r),
      (t[48] = p),
      (t[49] = f),
      (t[50] = c),
      (t[51] = u),
      (t[52] = a),
      (t[53] = g),
      (t[54] = _),
      (t[55] = z))
    : (z = t[55]);
  let ae;
  return (
    t[56] !== M || t[57] !== R || t[58] !== z || t[59] !== O
      ? ((ae = (0, X.jsxs)(_e, {
          triggerButton: O,
          contentWidth: `menuNarrow`,
          children: [M, R, z],
        })),
        (t[56] = M),
        (t[57] = R),
        (t[58] = z),
        (t[59] = O),
        (t[60] = ae))
      : (ae = t[60]),
    ae
  );
}
var Y, X;
function Z() {
  return (Z = e(() => {
    ((Y = W()),
      l(),
      C(),
      Se(),
      T(),
      B(),
      E(),
      O(),
      H(),
      j(),
      x(),
      wt(),
      We(),
      Ne(),
      je(),
      pe(),
      m(),
      G(),
      _t(),
      (X = ce()));
  }))();
}
function Zt({
  activeWorkspaceRoot: e,
  defaultToProjectless: t,
  localProjects: n,
  projectId: r,
}) {
  if (r === void 0) return t ? `~` : e;
  if (r == null) return `~`;
  let i = n[r];
  return w(i?.rootPaths);
}
function Qt({ composerWorkspaceRoot: e, selectedRemoteProjectPath: t }) {
  return t ?? (e === `~` ? null : e);
}
function $t() {
  return ($t = e(() => {
    Ee();
  }))();
}
var en, tn;
function nn() {
  return (nn = e(() => {
    ((en = t(g(), 1)),
      B(),
      Ee(),
      Dt(),
      bt(),
      ot(),
      G(),
      lt(),
      J(),
      Te(),
      gt(),
      je(),
      Ue(),
      M(),
      c(),
      h(),
      A(),
      $t(),
      (tn = D(
        Pe,
        ({ authMethod: e, project: t }, { get: r, scope: i }) => {
          let a = r(Ae),
            c = Zt({
              activeWorkspaceRoot: a?.[0] ?? null,
              defaultToProjectless:
                De(i.get, I.hotkeyWindowProjectlessDefaultEnabled) === !0,
              localProjects: r(te),
              projectId:
                t === void 0
                  ? void 0
                  : (t?.type === `local` && t.projectId) || null,
            }),
            l =
              t === void 0
                ? r(se)
                : r(F, t?.type === `remote` ? t.projectId : null),
            u = l == null && c === `~`,
            d = l?.hostId ?? `local`,
            f = r(R, d),
            p = Qt({
              composerWorkspaceRoot: c,
              selectedRemoteProjectPath: l?.remotePath ?? null,
            }),
            m =
              l == null &&
              c == null &&
              (t === void 0
                ? a == null
                : t?.type === `remote` &&
                  (me(i.get, s.REMOTE_PROJECTS).isLoading ||
                    me(i.get, s.SELECTED_PROJECT).isLoading)),
            h = Qe({ cwd: p, hostId: d, isLoading: m }),
            { data: g, isLoading: _ } = r(St, {
              cwd: p,
              hostId: d,
              hostConfig: f,
              surface: `hotkey`,
            }),
            v = g?.root ?? null,
            y = l == null && a != null && !_ && v == null,
            b = u || y,
            x = r(o, { hostId: d }).data?.codexHome,
            S = r(n, `505458`),
            C = r(at, h),
            w = {
              fallbackMode: `local`,
              isAvailabilityLoading:
                !b && ((l == null && a == null) || _ || r(U)),
              cloudUnavailableReason: Tt({
                cloudAccess: r(K, e),
                supportsCloud: !b,
                isPrimaryReviewComposer: r(zt),
                isRemoteProject:
                  l != null ||
                  (t === void 0
                    ? r($e)?.type === `remote`
                    : t?.type === `remote`),
              }),
              isLocalAvailable: !0,
              isWorktreeAvailable: p != null && v != null && S && !ae(p, x),
            };
          return {
            workspaceRoot: c,
            remoteProject: l,
            hostId: d,
            hostConfig: f,
            projectRoot: p,
            isProjectless: u,
            isProjectLoading: m,
            isGitlessLocalProject: y,
            projectKey: h,
            gitRoot: v,
            availability: w,
            effectiveMode: vt({
              ...w,
              composerMode:
                r(Ot, d) ??
                (C === `worktree` &&
                r(Ze) &&
                (r(n, `2785238453`) || r(Rt, d) === `local`)
                  ? `local`
                  : C),
              isEverydayWorkMode: !1,
            }),
          };
        },
        { isEqual: en.default },
      )));
  }))();
}
function rn(e) {
  let t = (0, an.c)(41),
    {
      composerMode: n,
      worktreePromptContext: r,
      enabled: i,
      setComposerMode: a,
      isWorktreeAvailable: o,
    } = e,
    s = fe(Pe),
    c = ee(),
    l = N(`3724118644`),
    u = Oe(V),
    d;
  t[0] !== u || t[1] !== r
    ? ((d = r == null ? void 0 : { ...r, available: r.available && !u }),
      (t[0] = u),
      (t[1] = r),
      (t[2] = d))
    : (d = t[2]);
  let f = re(et, d),
    p = N(`2785238453`),
    m = n === `worktree` || f,
    h;
  t[3] !== n || t[4] !== s || t[5] !== a || t[6] !== f
    ? ((h = () => {
        let e = n === `worktree` || f ? `local` : `worktree`;
        (q(s, n, e, `keyboard-shortcut`, f), a(e));
      }),
      (t[3] = n),
      (t[4] = s),
      (t[5] = a),
      (t[6] = f),
      (t[7] = h))
    : (h = t[7]);
  let g = i && o && !p,
    _;
  (t[8] === g ? (_ = t[9]) : ((_ = { enabled: g }), (t[8] = g), (t[9] = _)),
    Ve(`composer.toggleWorktreeMode`, h, _));
  let v;
  t[10] === c
    ? (v = t[11])
    : ((v = c.formatMessage({
        id: `composer.mode.local`,
        defaultMessage: `Work locally`,
        description: `Local mode label`,
      })),
      (t[10] = c),
      (t[11] = v));
  let y;
  t[12] === c
    ? (y = t[13])
    : ((y = c.formatMessage({
        id: `composer.hotkeyWindow.mode.localSlashCommand.description`,
        defaultMessage: `Run this chat locally`,
        description: `Description for the Quick Chat local mode slash command`,
      })),
      (t[12] = c),
      (t[13] = y));
  let b = i && (n !== `local` || f),
    x;
  t[14] !== n || t[15] !== s || t[16] !== a || t[17] !== f
    ? ((x = async () => {
        (q(s, n, `local`, `slash-command`, f), a(`local`));
      }),
      (t[14] = n),
      (t[15] = s),
      (t[16] = a),
      (t[17] = f),
      (t[18] = x))
    : (x = t[18]);
  let S = x,
    C;
  (t[19] !== v || t[20] !== y || t[21] !== b || t[22] !== S
    ? ((C = {
        id: `local`,
        title: v,
        description: y,
        requiresEmptyComposer: !1,
        Icon: Le,
        enabled: b,
        onSelect: S,
      }),
      (t[19] = v),
      (t[20] = y),
      (t[21] = b),
      (t[22] = S),
      (t[23] = C))
    : (C = t[23]),
    Ge(C));
  let w;
  t[24] === c
    ? (w = t[25])
    : ((w = c.formatMessage({
        id: `composer.mode.worktree`,
        defaultMessage: `New worktree`,
        description: `Worktree mode label`,
      })),
      (t[24] = c),
      (t[25] = w));
  let T;
  t[26] !== c || t[27] !== l || t[28] !== m
    ? ((T =
        l && m
          ? c.formatMessage({
              id: `composer.worktreeSlashCommand.disableDescription`,
              defaultMessage: `Turn worktree mode off`,
              description: `Description for the worktree slash command when the new task is set to run in a worktree`,
            })
          : c.formatMessage({
              id: `composer.hotkeyWindow.mode.worktreeSlashCommand.description`,
              defaultMessage: `Run this chat in a new worktree`,
              description: `Description for the Quick Chat worktree mode slash command`,
            })),
      (t[26] = c),
      (t[27] = l),
      (t[28] = m),
      (t[29] = T))
    : (T = t[29]);
  let E = i && o && !u && (!l || !p) && (l || !m),
    D;
  t[30] !== n || t[31] !== s || t[32] !== a || t[33] !== f || t[34] !== m
    ? ((D = async () => {
        let e = m ? `local` : `worktree`;
        (q(s, n, e, `slash-command`, f), a(e));
      }),
      (t[30] = n),
      (t[31] = s),
      (t[32] = a),
      (t[33] = f),
      (t[34] = m),
      (t[35] = D))
    : (D = t[35]);
  let O = D,
    k;
  return (
    t[36] !== w || t[37] !== T || t[38] !== E || t[39] !== O
      ? ((k = {
          id: `worktree`,
          title: w,
          description: T,
          requiresEmptyComposer: !1,
          Icon: He,
          enabled: E,
          onSelect: O,
        }),
        (t[36] = w),
        (t[37] = T),
        (t[38] = E),
        (t[39] = O),
        (t[40] = k))
      : (k = t[40]),
    Ge(k),
    null
  );
}
var an;
function on() {
  return (on = e(() => {
    ((an = W()), B(), E(), G(), ct(), Re(), _t(), We(), Ne(), je(), pe(), m());
  }))();
}
function sn(e) {
  let t = (0, cn.c)(4),
    { activationNonce: n, interactiveRegionRef: r, onInteractiveChange: i } = e,
    a;
  return (
    t[0] !== n || t[1] !== r || t[2] !== i
      ? ((a = {
          activationNonce: n,
          floatingElementSelectors: ln,
          includeInteractiveRegion: !0,
          interactiveRegionRef: r,
          onInteractiveChange: i,
        }),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i),
        (t[3] = a))
      : (a = t[3]),
    Bt(a)
  );
}
var cn, ln;
function un() {
  return (un = e(() => {
    ((cn = W()),
      Vt(),
      (ln = [
        `[data-composer-overlay-floating-ui]`,
        `[data-above-composer-portal] > *`,
        `[data-radix-popper-content-wrapper] > *`,
        `.codex-dialog-overlay[data-state="open"]`,
        `.codex-dialog[role="dialog"][data-state="open"]`,
      ]));
  }))();
}
var dn, fn, pn, mn, hn;
function gn() {
  return (gn = e(() => {
    ((dn = `_Home_1jnd9_1`),
      (fn = `_HomeShell_1jnd9_26`),
      (pn = `_ShellUnderlay_1jnd9_27`),
      (mn = `_ComposerSurface_1jnd9_28`),
      (hn = {
        Home: dn,
        HomeShell: fn,
        ShellUnderlay: pn,
        ComposerSurface: mn,
      }));
  }))();
}
function _n() {
  let e = (0, wn.c)(139),
    t = fe(Pe);
  Jt();
  let n = ee(),
    o = he(),
    s = le(),
    { authMethod: c } = f(),
    l = (0, Q.useRef)(null),
    d = (0, Q.useRef)(null),
    p = a(),
    m = (0, Q.useRef)(null),
    h = (0, Q.useRef)(null),
    g = o.state,
    v = g?.focusComposerNonce ?? null,
    y = g?.project,
    b = y?.type === `local` ? y.projectId : null,
    x;
  e[0] !== c || e[1] !== y
    ? ((x = { authMethod: c, project: y }), (e[0] = c), (e[1] = y), (e[2] = x))
    : (x = e[2]);
  let {
      workspaceRoot: C,
      remoteProject: w,
      isProjectless: T,
      hostId: E,
      hostConfig: D,
      projectRoot: O,
      isProjectLoading: k,
      projectKey: A,
      gitRoot: j,
      availability: M,
      effectiveMode: N,
      isGitlessLocalProject: te,
    } = re(tn, x),
    ne = Oe($e),
    P = M.isWorktreeAvailable,
    F = (P || M.isAvailabilityLoading) && N !== `cloud`,
    I;
  e[3] !== A || e[4] !== F
    ? ((I = { projectKey: A, available: F }),
      (e[3] = A),
      (e[4] = F),
      (e[5] = I))
    : (I = e[5]);
  let L = I,
    R = Oe(Ke),
    z = Oe(Ie),
    ae = Oe(Xe),
    oe;
  e[6] === t ? (oe = e[7]) : ((oe = qe(t)), (e[6] = t), (e[7] = oe));
  let se = re(kt, oe),
    ce = N === `worktree` && O != null,
    B;
  e[8] !== E || e[9] !== ce
    ? ((B = {
        enabled: ce,
        hostId: E,
        source: `hotkey_window_worktree_source`,
      }),
      (e[8] = E),
      (e[9] = ce),
      (e[10] = B))
    : (B = e[10]);
  let { gitRoot: V } = ft(O, B),
    ue = N === `worktree` ? Qe({ cwd: V ?? j, hostId: E }) : null,
    de = N === `worktree` && O != null,
    pe;
  e[11] === de
    ? (pe = e[12])
    : ((pe = { enabled: de }), (e[11] = de), (e[12] = pe));
  let { data: me } = Ft(V ?? O, D, `hotkey_window_home_page`, pe),
    _e = Be(R, z, me ?? null, ae, ue),
    ve = N === `worktree` ? O : null,
    ye;
  e[13] !== E || e[14] !== ve
    ? ((ye = { hostId: E, workspaceRoot: ve }),
      (e[13] = E),
      (e[14] = ve),
      (e[15] = ye))
    : (ye = e[15]);
  let {
      environments: H,
      isLoading: U,
      isFetching: W,
      error: Se,
      resolvedConfigPath: we,
      repairConfigPath: Te,
      updateSelection: Ee,
    } = st(ye),
    [De, ke] = (0, Q.useState)(!1),
    [Ae, je] = (0, Q.useState)(null),
    Ne;
  e[16] === v
    ? (Ne = e[17])
    : ((Ne = {
        activationNonce: v,
        interactiveRegionRef: d,
        onInteractiveChange: bn,
      }),
      (e[16] = v),
      (e[17] = Ne));
  let Le = sn(Ne),
    Re;
  (e[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = (e) => {
        je(e.topInsetPx);
      }),
      (e[18] = Re))
    : (Re = e[18]),
    xe(`hotkey-window-home-composer-position-changed`, Re));
  let ze;
  e[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ze = (e) => {
        let t = l.current,
          n = d.current;
        if (!t || !n) return;
        let i = Cn(window.getComputedStyle(t).paddingBottom),
          a = t.getBoundingClientRect(),
          o = n.getBoundingClientRect(),
          s = o.top;
        if (e)
          for (let e of Tn)
            for (let t of document.querySelectorAll(e))
              s = Math.min(s, t.getBoundingClientRect().top);
        let c = Math.max(0, Math.ceil(o.top - s)),
          u = {
            composerHeightPx: Math.ceil(o.height),
            composerLeftInsetPx: o.left,
            composerWidthPx: o.width,
            minimumComposerTopInsetPx: c,
            restingComposerTopInsetPx: Math.ceil(
              Math.max(0, a.height - o.height - i),
            ),
          },
          f = h.current;
        (f?.minimumComposerTopInsetPx !== u.minimumComposerTopInsetPx ||
          f.restingComposerTopInsetPx !== u.restingComposerTopInsetPx ||
          f.composerHeightPx !== u.composerHeightPx ||
          f.composerLeftInsetPx !== u.composerLeftInsetPx ||
          f.composerWidthPx !== u.composerWidthPx) &&
          ((h.current = u), r.hotkeyWindowHotkeys?.homeLayoutChanged(u));
      }),
      (e[19] = ze))
    : (ze = e[19]);
  let Ve = ze,
    He;
  (e[20] === v ? (He = e[21]) : ((He = [v]), (e[20] = v), (e[21] = He)),
    (0, Q.useEffect)(yn, He));
  let Ue = se || De,
    We,
    Ge;
  (e[22] === Ue
    ? ((We = e[23]), (Ge = e[24]))
    : ((We = () => {
        let e = null,
          t = () => {
            e ??= window.requestAnimationFrame(() => {
              ((e = null), Ve(Ue));
            });
          },
          n = typeof ResizeObserver > `u` ? null : new ResizeObserver(t),
          r =
            Ue && typeof MutationObserver < `u`
              ? new MutationObserver(t)
              : null;
        return (
          d.current != null && n?.observe(d.current),
          r?.observe(document.body, { childList: !0, subtree: !0 }),
          t(),
          () => {
            (e != null && window.cancelAnimationFrame(e),
              n?.disconnect(),
              r?.disconnect());
          }
        );
      }),
      (Ge = [Ue]),
      (e[22] = Ue),
      (e[23] = We),
      (e[24] = Ge)),
    (0, Q.useLayoutEffect)(We, Ge));
  let Je;
  e[25] !== A || e[26] !== t
    ? ((Je = (e) => {
        xt(t, A, e);
      }),
      (e[25] = A),
      (e[26] = t),
      (e[27] = Je))
    : (Je = e[27]);
  let Ye = Je,
    Ze;
  e[28] !== t || e[29] !== ue
    ? ((Ze = (e) => {
        Fe(t, e, ue);
      }),
      (e[28] = t),
      (e[29] = ue),
      (e[30] = Ze))
    : (Ze = e[30]);
  let et = Ze,
    nt;
  e[31] !== E ||
  e[32] !== O ||
  e[33] !== Se ||
  e[34] !== W ||
  e[35] !== U ||
  e[36] !== y ||
  e[37] !== ne ||
  e[38] !== H
    ? ((nt = (e) => {
        if (O == null) {
          ge.dispatchMessage(`show-settings`, {
            section: `local-environments`,
          });
          return;
        }
        let t = (y === void 0 ? ne : y)?.projectId,
          n = new URLSearchParams({ workspaceRoot: O });
        (t != null && n.set(`projectId`, t),
          ge.dispatchMessage(`show-settings`, {
            section:
              e == null && (U || W || Se != null || H.length > 0)
                ? `local-environments?${n.toString()}`
                : rt({
                    configPath: e,
                    projectId: t == null ? void 0 : _(t),
                    workspaceRoot: O,
                  }).slice(10),
            state: { hostId: E, returnTo: `/settings/local-environments` },
          }));
      }),
      (e[31] = E),
      (e[32] = O),
      (e[33] = Se),
      (e[34] = W),
      (e[35] = U),
      (e[36] = y),
      (e[37] = ne),
      (e[38] = H),
      (e[39] = nt))
    : (nt = e[39]);
  let it = nt,
    at = vn,
    ot;
  e[40] !== o.hash ||
  e[41] !== o.pathname ||
  e[42] !== o.search ||
  e[43] !== g ||
  e[44] !== s ||
  e[45] !== t
    ? ((ot = (e) => {
        Mt(t);
        let n = { ...g, project: e };
        s(
          { pathname: o.pathname, search: o.search, hash: o.hash },
          { replace: !0, state: n },
        );
      }),
      (e[40] = o.hash),
      (e[41] = o.pathname),
      (e[42] = o.search),
      (e[43] = g),
      (e[44] = s),
      (e[45] = t),
      (e[46] = ot))
    : (ot = e[46]);
  let ct = ot,
    G;
  e[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (e) => {
        m.current === e.pointerId &&
          ((m.current = null),
          e.currentTarget.hasPointerCapture?.(e.pointerId) &&
            e.currentTarget.releasePointerCapture?.(e.pointerId),
          r.hotkeyWindowHotkeys?.homeDragEnd());
      }),
      (e[47] = G))
    : (G = e[47]);
  let lt = G,
    ut;
  e[48] === p
    ? (ut = e[49])
    : ((ut = (e) => {
        e.button === 0 &&
          e.target instanceof Element &&
          e.currentTarget.contains(e.target) &&
          !e.target.closest(
            `button, a, input, textarea, select, [contenteditable=true], [role=button], [role=combobox], [role=menuitem]`,
          ) &&
          (e.preventDefault(),
          (m.current = e.pointerId),
          e.currentTarget.setPointerCapture?.(e.pointerId),
          r.hotkeyWindowHotkeys?.homeDragStart({
            pointerWindowX: e.clientX,
            pointerWindowY: e.clientY,
            guideColor: getComputedStyle(e.currentTarget)
              .getPropertyValue(`--codex-base-accent`)
              .trim(),
            reducedMotion: p,
          }));
      }),
      (e[48] = p),
      (e[49] = ut));
  let pt = ut,
    mt;
  e[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((mt = (e) => {
        m.current === e.pointerId && r.hotkeyWindowHotkeys?.homeDragMove();
      }),
      (e[50] = mt))
    : (mt = e[50]);
  let ht = mt,
    K;
  if (
    e[51] !== N ||
    e[52] !== O ||
    e[53] !== w?.label ||
    e[54] !== w?.remotePath ||
    e[55] !== n ||
    e[56] !== T
  ) {
    let t =
      tt(w?.remotePath ?? O, w?.label) ??
      n.formatMessage({
        id: `hotkeyWindow.home.placeholder.unknownProject`,
        defaultMessage: `this project`,
        description: `Fallback project name in the hotkey window composer placeholder`,
      });
    if (T) {
      let t;
      (e[58] === n
        ? (t = e[59])
        : ((t = n.formatMessage({
            id: `hotkeyWindow.home.placeholder.projectless`,
            defaultMessage: `Ask ChatGPT anything locally`,
            description: `Hotkey window placeholder for projectless local mode`,
          })),
          (e[58] = n),
          (e[59] = t)),
        (K = t));
    } else if (N === `cloud`) {
      let t;
      (e[60] === n
        ? (t = e[61])
        : ((t = n.formatMessage({
            id: `hotkeyWindow.home.placeholder.cloud`,
            defaultMessage: `Ask ChatGPT anything in the cloud`,
            description: `Hotkey window placeholder for cloud mode`,
          })),
          (e[60] = n),
          (e[61] = t)),
        (K = t));
    } else
      K =
        N === `worktree`
          ? n.formatMessage(
              {
                id: `hotkeyWindow.home.placeholder.worktree`,
                defaultMessage: `Ask ChatGPT anything in a worktree in {project}`,
                description: `Hotkey window placeholder for worktree mode`,
              },
              { project: t },
            )
          : n.formatMessage(
              {
                id: `hotkeyWindow.home.placeholder.local`,
                defaultMessage: `Ask ChatGPT anything locally in {project}`,
                description: `Hotkey window placeholder for local mode`,
              },
              { project: t },
            );
    ((e[51] = N),
      (e[52] = O),
      (e[53] = w?.label),
      (e[54] = w?.remotePath),
      (e[55] = n),
      (e[56] = T),
      (e[57] = K));
  } else K = e[57];
  let gt;
  if (k) {
    let t;
    (e[62] === n
      ? (t = e[63])
      : ((t = n.formatMessage({
          id: `hotkeyWindow.home.taskMenu.startIn.loadingTooltip`,
          defaultMessage: `Loading project`,
          description: `Tooltip shown when the hotkey-window project is still loading`,
        })),
        (e[62] = n),
        (e[63] = t)),
      (gt = t));
  } else if (T) {
    let t;
    (e[64] === n
      ? (t = e[65])
      : ((t = n.formatMessage({
          id: `hotkeyWindow.home.taskMenu.startIn.projectlessTooltip`,
          defaultMessage: `Standalone chats run in a local folder`,
          description: `Tooltip shown when the hotkey-window start-in control is disabled for projectless chats`,
        })),
        (e[64] = n),
        (e[65] = t)),
      (gt = t));
  } else if (te) {
    let t;
    (e[66] === n
      ? (t = e[67])
      : ((t = n.formatMessage({
          id: `hotkeyWindow.home.taskMenu.startIn.disabledTooltip`,
          defaultMessage: `Initialize a git repo to start in cloud or worktree mode`,
          description: `Tooltip shown when the hotkey-window start-in control is disabled because the project is not a git repo`,
        })),
        (e[66] = n),
        (e[67] = t)),
      (gt = t));
  }
  let _t;
  e[68] !== _e ||
  e[69] !== D ||
  e[70] !== N ||
  e[71] !== O ||
  e[72] !== j ||
  e[73] !== et ||
  e[74] !== V
    ? ((_t =
        N === `worktree`
          ? (0, $.jsx)(Kt, {
              startingState: _e,
              setStartingState: et,
              hostConfig: D,
              gitRootOverride: V ?? O,
              branchSource: `worktree`,
            })
          : j == null
            ? null
            : (0, $.jsx)(Gt, {
                gitRoot: j,
                hostConfig: D,
                localConversationId: null,
                shouldShow: !0,
              })),
      (e[68] = _e),
      (e[69] = D),
      (e[70] = N),
      (e[71] = O),
      (e[72] = j),
      (e[73] = et),
      (e[74] = V),
      (e[75] = _t))
    : (_t = e[75]);
  let vt = _t,
    yt;
  e[76] === n
    ? (yt = e[77])
    : ((yt = n.formatMessage({
        id: `hotkeyWindow.home.taskMenu.label`,
        defaultMessage: `Chat settings`,
        description: `Accessible label for the hotkey window chat settings menu`,
      })),
      (e[76] = n),
      (e[77] = yt));
  let bt = yt,
    St,
    wt;
  e[78] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((St = (0, $.jsx)(dt, {})),
      (wt = (0, $.jsx)(Et, {})),
      (e[78] = St),
      (e[79] = wt))
    : ((St = e[78]), (wt = e[79]));
  let Tt = Le ? `` : void 0,
    q;
  e[80] === Ae
    ? (q = e[81])
    : ((q = Ae == null ? void 0 : { bottom: `auto`, top: Ae }),
      (e[80] = Ae),
      (e[81] = q));
  let Dt;
  e[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Dt = (0, $.jsx)(`div`, {
        className: hn.ShellUnderlay,
        "aria-hidden": `true`,
      })),
      (e[82] = Dt))
    : (Dt = e[82]);
  let Ot = !T && !k,
    jt;
  e[83] !== N || e[84] !== P || e[85] !== Ye || e[86] !== Ot || e[87] !== L
    ? ((jt = (0, $.jsx)(rn, {
        worktreePromptContext: L,
        composerMode: N,
        enabled: Ot,
        setComposerMode: Ye,
        isWorktreeAvailable: P,
      })),
      (e[83] = N),
      (e[84] = P),
      (e[85] = Ye),
      (e[86] = Ot),
      (e[87] = L),
      (e[88] = jt))
    : (jt = e[88]);
  let Nt = C ?? (T || y !== void 0 ? `~` : void 0),
    Pt = T ? null : (y ?? ne),
    J;
  e[89] === bt
    ? (J = e[90])
    : ((J = (0, $.jsx)(ie, {
        asChild: !0,
        children: (0, $.jsx)(i, { label: bt }),
      })),
      (e[89] = bt),
      (e[90] = J));
  let Lt;
  e[91] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Lt = (0, $.jsx)(S, {
        id: `hotkeyWindow.home.taskMenu.project`,
        defaultMessage: `Project`,
        description: `Label for the hotkey window project row`,
      })),
      (e[91] = Lt))
    : (Lt = e[91]);
  let Rt = y === void 0 ? void 0 : b,
    zt;
  e[92] !== ct || e[93] !== Rt
    ? ((zt = (0, $.jsx)(Sn, {
        label: Lt,
        control: (0, $.jsx)(At, {
          activeProjectIdOverride: Rt,
          allowRemoteProjects: !1,
          onProjectSelected: ct,
        }),
      })),
      (e[92] = ct),
      (e[93] = Rt),
      (e[94] = zt))
    : (zt = e[94]);
  let Bt;
  e[95] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Bt = (0, $.jsx)(S, {
        id: `hotkeyWindow.home.taskMenu.startIn`,
        defaultMessage: `Start in`,
        description: `Label for the hotkey window mode row on the home page`,
      })),
      (e[95] = Bt))
    : (Bt = e[95]);
  let Vt = M.cloudUnavailableReason == null,
    Ht;
  e[96] !== N ||
  e[97] !== P ||
  e[98] !== Ye ||
  e[99] !== gt ||
  e[100] !== Vt ||
  e[101] !== L
    ? ((Ht = (0, $.jsx)(Sn, {
        label: Bt,
        control: (0, $.jsx)(Xt, {
          worktreePromptContext: L,
          canUseCloud: Vt,
          composerMode: N,
          setComposerMode: Ye,
          showLabel: !0,
          disabledTooltipText: gt,
          isWorktreeAvailable: P,
        }),
      })),
      (e[96] = N),
      (e[97] = P),
      (e[98] = Ye),
      (e[99] = gt),
      (e[100] = Vt),
      (e[101] = L),
      (e[102] = Ht))
    : (Ht = e[102]);
  let Ut;
  e[103] !== N ||
  e[104] !== it ||
  e[105] !== Se ||
  e[106] !== W ||
  e[107] !== U ||
  e[108] !== we ||
  e[109] !== Ee ||
  e[110] !== Te ||
  e[111] !== H
    ? ((Ut =
        N === `worktree`
          ? (0, $.jsx)(Sn, {
              label: (0, $.jsx)(S, {
                id: `hotkeyWindow.home.taskMenu.environment`,
                defaultMessage: `Environment`,
                description: `Label for the hotkey window environment row`,
              }),
              control: (0, $.jsx)(qt, {
                environments: H,
                isLoading: U || (W && H.length === 0),
                hasError: Se != null,
                selectedConfigPath: we,
                repairConfigPath: Te,
                onSelectConfigPath: Ee,
                onOpenSettings: it,
              }),
            })
          : null),
      (e[103] = N),
      (e[104] = it),
      (e[105] = Se),
      (e[106] = W),
      (e[107] = U),
      (e[108] = we),
      (e[109] = Ee),
      (e[110] = Te),
      (e[111] = H),
      (e[112] = Ut))
    : (Ut = e[112]);
  let Wt;
  e[113] === vt
    ? (Wt = e[114])
    : ((Wt = vt
        ? (0, $.jsx)(Sn, {
            label: (0, $.jsx)(S, {
              id: `hotkeyWindow.home.taskMenu.branch`,
              defaultMessage: `Branch`,
              description: `Label for the hotkey window branch row`,
            }),
            control: vt,
          })
        : null),
      (e[113] = vt),
      (e[114] = Wt));
  let Yt;
  e[115] === N
    ? (Yt = e[116])
    : ((Yt =
        N === `cloud`
          ? null
          : (0, $.jsx)(Me, {
              conversationId: null,
              hostId: u,
              DropdownContainer: xn,
            })),
      (e[115] = N),
      (e[116] = Yt));
  let Y;
  e[117] !== zt ||
  e[118] !== Ht ||
  e[119] !== Ut ||
  e[120] !== Wt ||
  e[121] !== Yt
    ? ((Y = (0, $.jsx)(be, {
        align: `center`,
        side: `top`,
        sideOffset: 10,
        className: `w-auto min-w-[320px] rounded-3xl p-0 no-drag`,
        children: (0, $.jsxs)(`div`, {
          className: `flex flex-col gap-4 p-3`,
          children: [zt, Ht, Ut, Wt, Yt],
        }),
      })),
      (e[117] = zt),
      (e[118] = Ht),
      (e[119] = Ut),
      (e[120] = Wt),
      (e[121] = Yt),
      (e[122] = Y))
    : (Y = e[122]);
  let X;
  e[123] !== De || e[124] !== J || e[125] !== Y
    ? ((X = (0, $.jsxs)(Ce, { open: De, onOpenChange: ke, children: [J, Y] })),
      (e[123] = De),
      (e[124] = J),
      (e[125] = Y),
      (e[126] = X))
    : (X = e[126]);
  let Z;
  e[127] !== M || e[128] !== K || e[129] !== Nt || e[130] !== Pt || e[131] !== X
    ? ((Z = (0, $.jsx)(`div`, {
        className: `relative no-drag`,
        children: (0, $.jsx)(It, {
          children: (0, $.jsx)(Ct, {
            showWorkspaceDropdownInUtilityBar: !1,
            showUtilityBar: !1,
            surfaceClassName: hn.ComposerSurface,
            composerModeAvailability: M,
            placeholderText: K,
            defaultCwd: Nt,
            selectedProject: Pt,
            hotkeyWindowHomeFooterControls: X,
            onLocalConversationCreated: at,
          }),
        }),
      })),
      (e[127] = M),
      (e[128] = K),
      (e[129] = Nt),
      (e[130] = Pt),
      (e[131] = X),
      (e[132] = Z))
    : (Z = e[132]);
  let Zt;
  return (
    e[133] !== pt ||
    e[134] !== Tt ||
    e[135] !== q ||
    e[136] !== jt ||
    e[137] !== Z
      ? ((Zt = (0, $.jsxs)(`div`, {
          ref: l,
          className: hn.Home,
          children: [
            St,
            wt,
            (0, $.jsxs)(`div`, {
              ref: d,
              className: hn.HomeShell,
              onLostPointerCapture: lt,
              onPointerCancel: lt,
              onPointerDown: pt,
              onPointerMove: ht,
              onPointerUp: lt,
              "data-drag-reactivation": Tt,
              style: q,
              children: [Dt, jt, Z],
            }),
          ],
        })),
        (e[133] = pt),
        (e[134] = Tt),
        (e[135] = q),
        (e[136] = jt),
        (e[137] = Z),
        (e[138] = Zt))
      : (Zt = e[138]),
    Zt
  );
}
function vn(e) {
  r.hotkeyWindowHotkeys?.open({ path: p(e) });
}
function yn() {
  Je();
}
function bn(e) {
  r.hotkeyWindowHotkeys?.homePointerInteractionChanged({ isInteractive: e });
}
function xn(e) {
  let t = (0, wn.c)(3),
    { children: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, $.jsx)(S, {
        id: `hotkeyWindow.home.taskMenu.permissions`,
        defaultMessage: `Permissions`,
        description: `Label for the hotkey window permissions row`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  return (
    t[1] === n
      ? (i = t[2])
      : ((i = (0, $.jsx)(Sn, { label: r, control: n })),
        (t[1] = n),
        (t[2] = i)),
    i
  );
}
function Sn(e) {
  let t = (0, wn.c)(7),
    { label: n, control: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, $.jsx)(`div`, {
        className: `shrink-0 text-sm font-medium text-default`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a = (0, $.jsx)(`div`, { className: `min-w-0`, children: r })),
      (t[2] = r),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, $.jsxs)(`div`, {
          className: `flex items-center justify-between gap-4`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function Cn(e) {
  return Number.parseFloat(e) || 0;
}
var wn, Q, $, Tn;
function En() {
  return (En = e(() => {
    ((wn = W()),
      B(),
      Ee(),
      (Q = z()),
      E(),
      P(),
      k(),
      Dt(),
      Ht(),
      ut(),
      mt(),
      ze(),
      ot(),
      Ut(),
      G(),
      it(),
      Z(),
      jt(),
      Pt(),
      Wt(),
      ht(),
      yt(),
      ue(),
      ve(),
      Nt(),
      ke(),
      nt(),
      we(),
      oe(),
      je(),
      Ue(),
      Ye(),
      h(),
      Lt(),
      nn(),
      on(),
      Yt(),
      un(),
      gn(),
      ($ = ce()),
      (Tn = [
        `[data-composer-overlay-floating-ui]`,
        `[data-above-composer-portal] > *`,
        `[data-radix-popper-content-wrapper] > *`,
      ]));
  }))();
}
En();
export { _n as HotkeyWindowHomePage };
//# sourceMappingURL=hotkey-window-home-page-823e8273d758.js.map
