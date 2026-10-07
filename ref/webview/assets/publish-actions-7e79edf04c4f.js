import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  Aa as n,
  BPt as r,
  C5t as i,
  Din as a,
  E_t as o,
  FE as s,
  GJt as c,
  IE as l,
  Jvt as u,
  KJt as d,
  LE as f,
  ME as p,
  Nin as m,
  Oin as h,
  P7t as g,
  PE as _,
  Q3 as v,
  QT as y,
  RE as b,
  T7t as x,
  T_t as S,
  UJt as C,
  UTt as ee,
  WJt as w,
  XT as T,
  Yvt as te,
  ZTt as ne,
  _7t as E,
  cfn as re,
  dkt as ie,
  eA as ae,
  eln as D,
  f7t as O,
  gtt as oe,
  ikt as se,
  ka as ce,
  lkt as le,
  m7t as ue,
  m9t as de,
  mkt as fe,
  q3 as pe,
  qKt as me,
  qvt as k,
  rFt as A,
  sfn as j,
  tEt as he,
  tFt as ge,
  u6 as M,
  vOt as N,
  vYt as P,
  vtt as F,
  y7t as I,
  yOt as _e,
  zPt as L,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as ve,
  $G as ye,
  $W as be,
  AW as xe,
  A_n as Se,
  CG as Ce,
  CW as we,
  DG as Te,
  DW as R,
  EG as Ee,
  FW as z,
  GW as De,
  Hnn as Oe,
  IG as ke,
  IW as B,
  JW as Ae,
  J_n as je,
  KW as Me,
  LG as V,
  LW as Ne,
  NG as Pe,
  NW as Fe,
  N_n as Ie,
  OW as Le,
  PG as Re,
  P_n as H,
  QG as U,
  RW as ze,
  SG as Be,
  SW as Ve,
  TG as He,
  VG as W,
  XG as G,
  X_n as Ue,
  bG as We,
  cK as Ge,
  eK as Ke,
  gK as qe,
  hG as Je,
  hK as Ye,
  jW as Xe,
  kW as Ze,
  lK as Qe,
  mG as $e,
  nIt as et,
  nK as tt,
  nZt as nt,
  pG as rt,
  qW as it,
  qnn as at,
  rG as ot,
  rK as st,
  sK as ct,
  tK as lt,
  tZt as ut,
  uK as dt,
  wG as ft,
  wW as pt,
  xG as mt,
  xW as ht,
  yG as gt,
  zG as _t,
  zW as vt,
} from "./app-initial-69cd8dbddec5.js";
function yt(e) {
  let t = (0, bt.c)(23),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ tooltipContent: i, size: r, ...n } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a = r === void 0 ? `compact` : r,
    o = (0, xt.useId)(),
    s = (0, xt.useId)(),
    [c, l] = (0, xt.useState)(null),
    u = n.disabled || n.loading,
    d = c ?? void 0,
    f = u ? l : void 0,
    m = u ? s : void 0,
    h = u || void 0,
    g = u ? o : void 0,
    _ = u ? `group` : void 0,
    v = u ? 0 : void 0,
    y = u ? void 0 : l,
    b = u ? void 0 : s,
    x;
  t[4] !== o || t[5] !== n || t[6] !== a || t[7] !== b || t[8] !== y
    ? ((x = (0, St.jsx)(p, {
        id: o,
        ref: y,
        "aria-describedby": b,
        size: a,
        ...n,
      })),
      (t[4] = o),
      (t[5] = n),
      (t[6] = a),
      (t[7] = b),
      (t[8] = y),
      (t[9] = x))
    : (x = t[9]);
  let S;
  t[10] !== x ||
  t[11] !== f ||
  t[12] !== m ||
  t[13] !== h ||
  t[14] !== g ||
  t[15] !== _ ||
  t[16] !== v
    ? ((S = (0, St.jsx)(`span`, {
        ref: f,
        className: `inline-flex max-w-full min-w-0 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
        "aria-describedby": m,
        "aria-disabled": h,
        "aria-labelledby": g,
        role: _,
        tabIndex: v,
        children: x,
      })),
      (t[10] = x),
      (t[11] = f),
      (t[12] = m),
      (t[13] = h),
      (t[14] = g),
      (t[15] = _),
      (t[16] = v),
      (t[17] = S))
    : (S = t[17]);
  let C;
  return (
    t[18] !== S || t[19] !== d || t[20] !== i || t[21] !== s
      ? ((C = (0, St.jsx)(T, {
          color: `inverse`,
          tooltipContent: i,
          tooltipId: s,
          triggerElement: d,
          children: S,
        })),
        (t[18] = S),
        (t[19] = d),
        (t[20] = i),
        (t[21] = s),
        (t[22] = C))
      : (C = t[22]),
    C
  );
}
var bt, xt, St;
function Ct() {
  return (Ct = e(() => {
    ((bt = j()), (xt = re()), _(), y(), (St = D()));
  }))();
}
function K(e) {
  return {
    title: (0, wt.jsx)(m, { ...Tt[e].title }),
    content: (0, wt.jsx)(m, { ...Tt[e].body }),
  };
}
var wt, Tt;
function Et() {
  return (Et = e(() => {
    (h(),
      (wt = D()),
      (Tt = {
        settingsConflict: a({
          title: {
            id: `environmentSetup.banner.settingsConflict.title`,
            defaultMessage: `Review your settings`,
            description: `Banner title for a publishing conflict that may indicate changed settings or a draft in use`,
          },
          body: {
            id: `environmentSetup.banner.settingsConflict.body`,
            defaultMessage: `These settings changed or are in use. Review them before trying again.`,
            description: `Publishing conflict guidance when the response does not distinguish changed settings from a lock`,
          },
        }),
        reviewSettings: a({
          title: {
            id: `environmentSetup.banner.reviewSettings.title`,
            defaultMessage: `Review your settings`,
            description: `Banner title for invalid fields that must be corrected before environment settings can be saved`,
          },
          body: {
            id: `environmentSetup.banner.reviewSettings.body`,
            defaultMessage: `Fix the highlighted fields before saving.`,
            description: `Banner explanation for invalid fields that must be corrected before environment settings can be saved`,
          },
        }),
        saveFailed: a({
          title: {
            id: `environmentSetup.banner.saveFailed.title`,
            defaultMessage: `Couldn’t save changes`,
            description: `Banner title for confirmed failure to save some environment changes`,
          },
          body: {
            id: `environmentSetup.banner.saveFailed.body`,
            defaultMessage: `Some changes couldn’t be saved. Review the details and try again.`,
            description: `Banner explanation for confirmed failure to save some environment changes`,
          },
        }),
        saveUnconfirmed: a({
          title: {
            id: `environmentSetup.banner.saveUnconfirmed.title`,
            defaultMessage: `Couldn’t confirm changes were saved`,
            description: `Banner title for an unconfirmed save outcome; existing details explain whether retry may create another value`,
          },
          body: {
            id: `environmentSetup.banner.saveUnconfirmed.body`,
            defaultMessage: `Your edits are still here. Review the save details before trying again.`,
            description: `Banner explanation for an unconfirmed save outcome; existing details explain whether retry may create another value`,
          },
        }),
        saveAuthentication: a({
          title: {
            id: `environmentSetup.banner.saveAuthentication.title`,
            defaultMessage: `Check your sign-in`,
            description: `Banner title for a save blocked by expired or changed account authentication`,
          },
          body: {
            id: `environmentSetup.banner.saveAuthentication.body`,
            defaultMessage: `Use the account and workspace where you started setup, then try saving again.`,
            description: `Banner explanation for a save blocked by expired or changed account authentication`,
          },
        }),
        saveDenied: a({
          title: {
            id: `environmentSetup.banner.saveDenied.title`,
            defaultMessage: `Access denied`,
            description: `Banner title for a save blocked by missing permission`,
          },
          body: {
            id: `environmentSetup.banner.saveDenied.body`,
            defaultMessage: `You don’t have permission to save these changes. Check your account and environment access.`,
            description: `Banner explanation for a save blocked by missing permission`,
          },
        }),
        publishFailed: a({
          title: {
            id: `environmentSetup.banner.publishFailed.title`,
            defaultMessage: `Couldn’t publish environment`,
            description: `Banner title for a confirmed publishing failure before snapshot creation; settings remain saved and retry is supported`,
          },
          body: {
            id: `environmentSetup.banner.publishFailed.body`,
            defaultMessage: `Your settings are saved. Try publishing again.`,
            description: `Banner explanation for a confirmed publishing failure before snapshot creation; settings remain saved and retry is supported`,
          },
        }),
        publishIncomplete: a({
          title: {
            id: `environmentSetup.banner.publishIncomplete.title`,
            defaultMessage: `Couldn’t finish publishing`,
            description: `Banner title for a publishing failure after the setup snapshot was saved; retry reuses that snapshot`,
          },
          body: {
            id: `environmentSetup.banner.publishIncomplete.body`,
            defaultMessage: `Your setup was saved. Try again to finish publishing.`,
            description: `Banner explanation for a publishing failure after the setup snapshot was saved; retry reuses that snapshot`,
          },
        }),
        statusUnknown: a({
          title: {
            id: `environmentSetup.banner.statusUnknown.title`,
            defaultMessage: `Couldn’t confirm publishing status`,
            description: `Banner title for an interrupted or failed status check; publication itself may still be running`,
          },
          body: {
            id: `environmentSetup.banner.statusUnknown.body`,
            defaultMessage: `Publishing may still be running. Check its status to continue.`,
            description: `Banner explanation for an interrupted or failed status check; publication itself may still be running`,
          },
        }),
        reconnectFailed: a({
          title: {
            id: `environmentSetup.banner.reconnectFailed.title`,
            defaultMessage: `Couldn’t connect this chat`,
            description: `Banner title for successful publication followed by failure to reconnect the setup chat`,
          },
          body: {
            id: `environmentSetup.banner.reconnectFailed.body`,
            defaultMessage: `Your environment was published, but this chat couldn’t connect. Try again to reconnect.`,
            description: `Banner explanation for successful publication followed by failure to reconnect the setup chat`,
          },
        }),
        unsavedChangesConflict: a({
          title: {
            id: `environmentSetup.banner.environmentChanged.title`,
            defaultMessage: `Environment changed`,
            description: `Banner title for environment settings changed elsewhere and need review before saving`,
          },
          body: {
            id: `environmentSetup.banner.unsavedChangesConflict.body`,
            defaultMessage: `Your unsaved edits conflict with newer settings. Discard them to load the latest saved version`,
            description: `Explains how to resolve an environment editor conflict by discarding only local unsaved edits`,
          },
        }),
        environmentChanged: a({
          title: {
            id: `environmentSetup.banner.environmentChanged.title`,
            defaultMessage: `Environment changed`,
            description: `Banner title for environment settings changed elsewhere and need review before saving`,
          },
          body: {
            id: `environmentSetup.banner.environmentChanged.body`,
            defaultMessage: `Load the latest settings and review your changes before saving.`,
            description: `Banner explanation for environment settings changed elsewhere and need review before saving`,
          },
        }),
        draftLocked: a({
          title: {
            id: `environmentSetup.banner.draftLocked.title`,
            defaultMessage: `Draft unavailable`,
            description: `Banner title for a locked draft whose publishing outcome is not yet known`,
          },
          body: {
            id: `environmentSetup.banner.draftLocked.body`,
            defaultMessage: `This draft is locked, and publishing may still be running. Check its status before trying again.`,
            description: `Banner explanation for a locked draft whose publishing outcome is not yet known`,
          },
        }),
        authentication: a({
          title: {
            id: `environmentSetup.banner.authentication.title`,
            defaultMessage: `Check your sign-in`,
            description: `Banner title for a publishing status check interrupted by missing or changed account authentication`,
          },
          body: {
            id: `environmentSetup.banner.authentication.body`,
            defaultMessage: `Use the account and workspace where you started setup, then check publishing status.`,
            description: `Banner explanation for a publishing status check interrupted by missing or changed account authentication`,
          },
        }),
        accessDenied: a({
          title: {
            id: `environmentSetup.banner.accessDenied.title`,
            defaultMessage: `Access denied`,
            description: `Banner title for a publishing status check rejected because of missing access`,
          },
          body: {
            id: `environmentSetup.banner.accessDenied.body`,
            defaultMessage: `We couldn’t access the publishing status. Check your account and workspace.`,
            description: `Banner explanation for a publishing status check rejected because of missing access`,
          },
        }),
        vpn: a({
          title: {
            id: `environmentSetup.banner.vpn.title`,
            defaultMessage: `VPN connection needs attention`,
            description: `Banner title for a VPN connection problem; additional body details identify the cause and recovery step`,
          },
          body: {
            id: `environmentSetup.banner.vpn.body`,
            defaultMessage: `Review the VPN connection in Internet access before trying again.`,
            description: `Banner explanation for a VPN connection problem; additional body details identify the cause and recovery step`,
          },
        }),
        investigation: a({
          title: {
            id: `environmentSetup.banner.investigation.title`,
            defaultMessage: `Publishing needs investigation`,
            description: `Banner title for a failed publishing operation with no confirmed reusable setup; the user must report the issue`,
          },
          body: {
            id: `environmentSetup.banner.investigation.body`,
            defaultMessage: `We couldn’t confirm your setup was saved. Report this issue before starting again.`,
            description: `Banner explanation for a failed publishing operation with no confirmed reusable setup; the user must report the issue`,
          },
        }),
        openTaskFailed: a({
          title: {
            id: `environmentSetup.banner.openTaskFailed.title`,
            defaultMessage: `Couldn’t open a task`,
            description: `Banner title for successful publication followed by failure to open a new task`,
          },
          body: {
            id: `environmentSetup.banner.openTaskFailed.body`,
            defaultMessage: `Your environment is published. Try opening a new task again.`,
            description: `Banner explanation for successful publication followed by failure to open a new task`,
          },
        }),
        setupChanged: a({
          title: {
            id: `environmentSetup.banner.setupChanged.title`,
            defaultMessage: `Environment changed`,
            description: `Banner title for the user switched environment configurations during publication`,
          },
          body: {
            id: `environmentSetup.banner.setupChanged.body`,
            defaultMessage: `Return to the original setup to check publishing status.`,
            description: `Banner explanation for the user switched environment configurations during publication`,
          },
        }),
        returnToSetup: a({
          title: {
            id: `environmentSetup.banner.returnToSetup.title`,
            defaultMessage: `Couldn’t confirm publishing status`,
            description: `Banner title for publication history is unavailable on this client; the user must return to the original setup client`,
          },
          body: {
            id: `environmentSetup.banner.returnToSetup.body`,
            defaultMessage: `Reopen this chat where you started setup to confirm publication.`,
            description: `Banner explanation for publication history is unavailable on this client; the user must return to the original setup client`,
          },
        }),
        settingsUnavailable: a({
          title: {
            id: `environmentSetup.banner.settingsUnavailable.title`,
            defaultMessage: `Couldn’t load your settings`,
            description: `Banner title for the required settings refresh failed before a publishing retry`,
          },
          body: {
            id: `environmentSetup.banner.settingsUnavailable.body`,
            defaultMessage: `Try publishing again to reload your saved settings.`,
            description: `Banner explanation for the required settings refresh failed before a publishing retry`,
          },
        }),
        connectionNeedsAttention: a({
          title: {
            id: `environmentSetup.banner.connectionNeedsAttention.title`,
            defaultMessage: `Review your settings`,
            description: `Banner title for an invalid saved outbound identity connection that needs review in Internet access`,
          },
          body: {
            id: `environmentSetup.banner.connectionNeedsAttention.body`,
            defaultMessage: `Review connections in Internet access before publishing.`,
            description: `Banner explanation for an invalid saved outbound identity connection that needs review in Internet access`,
          },
        }),
        lockedNeedsInvestigation: a({
          title: {
            id: `environmentSetup.banner.lockedNeedsInvestigation.title`,
            defaultMessage: `Draft unavailable`,
            description: `Banner title for an earlier publishing attempt left a lock that retry cannot clear`,
          },
          body: {
            id: `environmentSetup.banner.lockedNeedsInvestigation.body`,
            defaultMessage: `An earlier publishing attempt left this draft locked. Report the issue before trying again.`,
            description: `Banner explanation for an earlier publishing attempt left a lock that retry cannot clear`,
          },
        }),
        publishUnconfirmed: a({
          title: {
            id: `environmentSetup.banner.publishUnconfirmed.title`,
            defaultMessage: `Couldn’t confirm publishing status`,
            description: `Banner title for publication completion is unknown and the existing retry first checks saved settings`,
          },
          body: {
            id: `environmentSetup.banner.publishUnconfirmed.body`,
            defaultMessage: `Try publishing again to check your saved settings.`,
            description: `Banner explanation for publication completion is unknown and the existing retry first checks saved settings`,
          },
        }),
        genericPublishFailed: a({
          title: {
            id: `environmentSetup.banner.genericPublishFailed.title`,
            defaultMessage: `Couldn’t publish environment`,
            description: `Banner title for a publishing error without a more specific known cause`,
          },
          body: {
            id: `environmentSetup.banner.genericPublishFailed.body`,
            defaultMessage: `Try publishing again. If it still fails, report the issue.`,
            description: `Banner explanation for a publishing error without a more specific known cause`,
          },
        }),
      }));
  }))();
}
function Dt(e) {
  let t = (0, At.c)(18),
    { conversationId: n } = e,
    r = ue(c),
    i = E(Ne, n),
    [a, o] = (0, jt.useState)(`ready`),
    s;
  t[0] !== n || t[1] !== r
    ? ((s = async () => {
        let e = r.get(V, n),
          t = r.get(U, n),
          i = r.get(lt, n),
          a = r.get(Ke, n),
          s = () => r.get(ze, n).isPending || r.get(we, n).isPending;
        if (!(e == null || e.approval != null || s())) {
          o(`pending`);
          try {
            let { data: c } = await r.get(Ee, n).refetch({ throwOnError: !0 }),
              l = r.get(V, n);
            if (
              l == null ||
              !st(l, e) ||
              l.accountId !== r.get(se) ||
              l.userId !== r.get(le) ||
              l.approval != null ||
              l.draftConflict !== e.draftConflict ||
              s() ||
              c?.id !== l.configId ||
              (l.draftId != null && c.draft?.id !== l.draftId) ||
              r.get(U, n) !== t ||
              r.get(lt, n) !== i ||
              r.get(Ke, n) !== a
            ) {
              o(`ready`);
              return;
            }
            (de(r, () => {
              (r.set(lt, n, null),
                r.set(Ke, n, null),
                r.set(U, n, r.get(Le, n)),
                l.draftConflict === `revision` &&
                  W(r, n, { ...l, draftConflict: void 0 }),
                B(r, n),
                r.set(ye, n, kt));
            }),
              o(`ready`));
          } catch {
            o(`error`);
          }
        }
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = s))
    : (s = t[2]);
  let l = s,
    u;
  t[3] === i
    ? (u = t[4])
    : ((u =
        i instanceof be &&
        i.issues.some(Ot) &&
        (0, q.jsx)(`p`, {
          className: `text-sm`,
          children: (0, q.jsx)(m, {
            id: `environmentSetup.discard.valuesAlreadySaved`,
            defaultMessage: `Some secret or variable values were already saved. Discarding unsaved changes won’t undo those saves`,
            description: `Explains that discarding local edits after a partial save does not delete values already written to the server`,
          }),
        })),
      (t[3] = i),
      (t[4] = u));
  let d;
  t[5] === a
    ? (d = t[6])
    : ((d =
        a === `error` &&
        (0, q.jsx)(`p`, {
          role: `alert`,
          className: `text-sm`,
          children: (0, q.jsx)(m, {
            id: `environmentSetup.discard.loadFailed`,
            defaultMessage: `Couldn’t load the latest settings. Your unsaved changes are still here`,
            description: `Shown when refreshing fails before discarding local environment edits; no edits have been discarded`,
          }),
        })),
      (t[5] = a),
      (t[6] = d));
  let f = a === `pending`,
    h = a === `pending`,
    g;
  t[7] === l ? (g = t[8]) : ((g = () => void l()), (t[7] = l), (t[8] = g));
  let _;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, q.jsx)(m, {
        id: `environmentSetup.discard.unsavedChanges`,
        defaultMessage: `Discard unsaved changes`,
        description: `Discard local environment editor inputs and load the latest saved settings without writing to the server`,
      })),
      (t[9] = _))
    : (_ = t[9]);
  let v;
  t[10] !== f || t[11] !== h || t[12] !== g
    ? ((v = (0, q.jsx)(p, {
        color: `secondary`,
        size: `dialog`,
        disabled: f,
        loading: h,
        onClick: g,
        children: _,
      })),
      (t[10] = f),
      (t[11] = h),
      (t[12] = g),
      (t[13] = v))
    : (v = t[13]);
  let y;
  return (
    t[14] !== u || t[15] !== d || t[16] !== v
      ? ((y = (0, q.jsxs)(`div`, {
          className: `flex flex-col items-start gap-2`,
          children: [u, d, v],
        })),
        (t[14] = u),
        (t[15] = d),
        (t[16] = v),
        (t[17] = y))
      : (y = t[17]),
    y
  );
}
function Ot(e) {
  let { valuesSaved: t } = e;
  return t;
}
function kt(e) {
  return e + 1;
}
var At, jt, q;
function Mt() {
  return (Mt = e(() => {
    ((At = j()),
      O(),
      (jt = re()),
      h(),
      fe(),
      _(),
      d(),
      pt(),
      _t(),
      tt(),
      G(),
      Xe(),
      ot(),
      vt(),
      (q = D()));
  }))();
}
function Nt(e) {
  let t = (0, Pt.c)(17),
    { conversationId: n } = e,
    r = ue(c),
    [i, a] = (0, Ft.useState)(`available`),
    o = E(We, n),
    s = E(Be, n);
  if (o?.phase !== `ready` || s == null) return null;
  let l, u;
  t[0] === i
    ? ((l = t[1]), (u = t[2]))
    : ((l =
        i === `confirming`
          ? (0, It.jsx)(m, {
              id: `environmentSetup.conflict.restoreDescription`,
              defaultMessage: `This replaces any unsaved edits currently in the editor, including secret and variable inputs. Review the restored changes before saving. Nothing is saved or sent to the agent by this action.`,
              description: `Explains what restoring preserved inputs replaces; saving remains a separate user action`,
            })
          : (0, It.jsx)(m, {
              id: `environmentSetup.conflict.savedInputs`,
              defaultMessage: `Your previous unsaved edits are still available in this window. You can restore them to the editor and review them before saving.`,
              description: `Same-chat recovery retains local edits separately from the new draft and agent turn`,
            })),
      (u =
        i === `confirming`
          ? (0, It.jsx)(m, {
              id: `environmentSetup.conflict.restoreConfirm`,
              defaultMessage: `Restore edits`,
              description: `Replace the current editor inputs with preserved environment edits for review`,
            })
          : (0, It.jsx)(m, {
              id: `environmentSetup.conflict.restoreInputs`,
              defaultMessage: `Restore unsaved edits`,
              description: `Restore preserved inputs, asking for confirmation if this would replace newer local edits`,
            })),
      (t[0] = i),
      (t[1] = l),
      (t[2] = u));
  let d;
  t[3] !== n || t[4] !== s || t[5] !== o || t[6] !== r || t[7] !== i
    ? ((d = () => {
        let e = r.get(V, n);
        if (r.get(We, n) === o && e?.draftId === o.target.draftId) {
          if (
            i !== `confirming` &&
            (r.get(lt, n) != null || r.get(Ke, n) != null)
          ) {
            a(`confirming`);
            return;
          }
          (r.set(lt, n, s.changes),
            r.set(
              Ke,
              n,
              s.inputs == null
                ? null
                : { ...s.inputs, requestId: void 0, secretsDraft: void 0 },
            ),
            W(r, n, { ...e, recovery: { ...o, editsRestored: !0 } }));
        }
      }),
      (t[3] = n),
      (t[4] = s),
      (t[5] = o),
      (t[6] = r),
      (t[7] = i),
      (t[8] = d))
    : (d = t[8]);
  let f;
  t[9] === i
    ? (f = t[10])
    : ((f =
        i === `confirming`
          ? (0, It.jsx)(m, {
              id: `environmentSetup.conflict.restoreCancel`,
              defaultMessage: `Cancel`,
              description: `Cancel restoring unsaved environment edits`,
            })
          : void 0),
      (t[9] = i),
      (t[10] = f));
  let p;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = () => a(`available`)), (t[11] = p))
    : (p = t[11]);
  let h;
  return (
    t[12] !== l || t[13] !== u || t[14] !== d || t[15] !== f
      ? ((h = (0, It.jsx)(ut, {
          variant: `callout`,
          content: l,
          primaryCtaText: u,
          onPrimaryCtaClick: d,
          secondaryCtaText: f,
          onSecondaryCtaClick: p,
        })),
        (t[12] = l),
        (t[13] = u),
        (t[14] = d),
        (t[15] = f),
        (t[16] = h))
      : (h = t[16]),
    h
  );
}
var Pt, Ft, It;
function Lt() {
  return (Lt = e(() => {
    ((Pt = j()), O(), (Ft = re()), h(), nt(), d(), _t(), G(), mt(), (It = D()));
  }))();
}
var Rt;
function zt() {
  return (zt = e(() => {
    (O(),
      w(),
      fe(),
      u(),
      L(),
      ae(),
      d(),
      o(),
      dt(),
      _t(),
      tt(),
      Te(),
      He(),
      mt(),
      (Rt = x(c, (e, { scope: n }) => ({
        mutationKey: [`create-environment-recovery-draft`, e],
        retry: !1,
        mutationFn: async (i = `recover`) => {
          let a = n.get(V, e),
            o = t?.environmentConfigs;
          if (a?.draftId == null || o == null) return;
          let s = () =>
            n.get(se) === a.accountId &&
            n.get(le) === a.userId &&
            st(n.get(V, e), a);
          if (!s()) return;
          let c = () => n.get(Qe, e)?.isActive === !1 || n.get(Ge, e),
            l = (t) => {
              let r = n.get(V, e);
              r != null && st(r, a) && W(n, e, { ...r, recovery: t });
            },
            u = n.get(We, e);
          if (u?.phase === `ready`) {
            if (n.get(ft, e) !== `base` || n.get(Be, e) != null) return;
            u = null;
          }
          if (u?.phase === `unsupported`) return;
          let d = C(n, S());
          if (u == null || !(`target` in u)) {
            if (i === `check` || n.get(ft, e) !== `base` || !c()) return;
            l({ sourceDraftId: a.draftId, phase: `creating` });
            try {
              try {
                var f = me();
                let e = f.u(
                  await o.createDraft({
                    accountId: a.accountId,
                    userId: a.userId,
                    configId: a.configId,
                    method: `POST`,
                    body: { start_thread: !1 },
                  }),
                );
                if (!e.ok) {
                  l({ sourceDraftId: a.draftId, phase: `unconfirmed` });
                  return;
                }
                ((u = {
                  sourceDraftId: a.draftId,
                  phase: e.data.thread_id == null ? `created` : `unsupported`,
                  target: {
                    draftId: e.data.draft_id,
                    environmentId: e.data.environment_id,
                  },
                  clientUserMessageId: crypto.randomUUID(),
                }),
                  l(u));
              } catch (e) {
                f.e = e;
              } finally {
                f.d();
              }
            } catch {
              l({ sourceDraftId: a.draftId, phase: `unconfirmed` });
              return;
            }
          }
          if (!s() || u.phase === `unsupported` || !(`target` in u)) return;
          let p = u,
            m = () => {
              if (!s()) return;
              let t = n.get(V, e);
              t != null &&
                (W(n, e, {
                  ...t,
                  draftId: p.target.draftId,
                  environmentId: p.target.environmentId,
                  draftConflict: void 0,
                  approval: void 0,
                  promotedVersionId: void 0,
                  promotedTurnId: void 0,
                  reviewedDraft: void 0,
                  reviewProgress: void 0,
                  recovery: { ...p, phase: `ready` },
                }),
                te(n, e, k(n, p.target.environmentId)),
                n.query.invalidate(Ee, e));
            };
          if (i === `check`) {
            try {
              if (
                (
                  await d.listThreadTurns(e, {
                    limit: 50,
                    itemLimit: 10,
                    itemSnapshot: `latest`,
                    sortDirection: `desc`,
                  })
                ).response.data.some((e) =>
                  e.items.some(
                    (e) =>
                      e.type === `userMessage` &&
                      e.clientId === p.clientUserMessageId,
                  ),
                )
              ) {
                let t = await d.resumeThread({ threadId: e });
                t.thread.environments?.length === 1 &&
                  t.thread.environments[0]?.environmentId ===
                    p.target.environmentId &&
                  (await d.ensureConversationHistoryLoaded(e, [], {
                    force: !0,
                  }),
                  m());
              }
            } catch {}
            return;
          }
          if (
            p.phase !== `starting` &&
            p.phase !== `start-unconfirmed` &&
            c()
          ) {
            l({ ...p, phase: `starting` });
            try {
              let t = await d.startTurnWithOutcome(e, {
                request: {
                  threadId: e,
                  clientUserMessageId: p.clientUserMessageId,
                  environments: [
                    {
                      environmentId: p.target.environmentId,
                      cwd: `/workspace`,
                    },
                  ],
                  turnTrigger: `environment_onboarding`,
                  input: [
                    {
                      type: `text`,
                      text_elements: [],
                      text: n.get(r).formatMessage(
                        {
                          id: `environmentSetup.conflict.reapplyPromptWithEditorState`,
                          defaultMessage: `The published environment changed, so a new draft based on the latest published version is now loaded in this chat. Reapply the environment changes we discussed in this conversation to this new draft, preserving the newer published changes. Ask me if the changes conflict.{hasUnsavedChanges, select, true { My unsaved editor changes haven’t been applied to this draft.} other {}}`,
                          description: `User message sent after same-chat environment conflict recovery. Include the final sentence only when local editor changes or inputs are preserved separately from the replacement draft.`,
                        },
                        {
                          hasUnsavedChanges:
                            n.get(lt, e) != null || n.get(Ke, e) != null,
                        },
                      ),
                    },
                  ],
                },
                context: {
                  environmentDraftReplacement: {
                    accountId: a.accountId,
                    userId: a.userId,
                    configId: a.configId,
                    draftId: p.target.draftId,
                    expectedDraftId: p.sourceDraftId,
                  },
                  assertRequestCurrent: async () => {
                    if (!s())
                      throw Error(
                        `Environment recovery account or draft changed`,
                      );
                  },
                },
              });
              t === `accepted`
                ? m()
                : l({
                    ...p,
                    phase: t === `rejected` ? `created` : `start-unconfirmed`,
                  });
            } catch {
              l({ ...p, phase: `start-unconfirmed` });
            }
          }
        },
      }))));
  }))();
}
function Bt(e) {
  let t = (0, Vt.c)(37),
    { conversationId: n } = e,
    r = E(Qe, n),
    i = E(Ge, n),
    a = E(ft, n),
    o = E(We, n),
    s = E(Be, n),
    { mutate: c, isPending: l } = E(Rt, n);
  if (a == null) {
    let e = o?.sourceDraftId,
      r;
    return (
      t[0] !== n || t[1] !== e
        ? ((r = (0, J.jsx)(Nt, { conversationId: n }, e)),
          (t[0] = n),
          (t[1] = e),
          (t[2] = r))
        : (r = t[2]),
      r
    );
  }
  let u = o?.phase === `start-unconfirmed` || (o?.phase === `starting` && !l),
    d = o?.phase === `unsupported`,
    f = r == null ? !i : r.isActive,
    h,
    g = null;
  if (a === `base`) {
    let e;
    (t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, J.jsx)(m, {
          id: `environmentSetup.conflict.base`,
          defaultMessage: `A newer version has been published. Load the latest base in this chat and ask the agent to reapply your changes. Your unsaved editor inputs will be preserved separately.`,
          description: `Explains the user-confirmed same-chat recovery flow after another draft publishes`,
        })),
        (t[3] = e))
      : (e = t[3]),
      (h = e));
    let n;
    if (
      (t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, J.jsx)(m, {
            id: `environmentSetup.conflict.loadLatest`,
            defaultMessage: `Load latest base`,
            description: `Create a replacement draft and ask the agent to reapply changes in the same chat`,
          })),
          (t[4] = n))
        : (n = t[4]),
      (g = n),
      s != null)
    ) {
      let e;
      (t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(m, {
            id: `environmentSetup.conflict.restoreBeforeRecovery`,
            defaultMessage: `A newer version has been published. Restore your previous unsaved edits below before loading the latest base again.`,
            description: `Keep earlier unsaved changes accessible until the user restores them before another recovery`,
          })),
          (t[5] = e))
        : (e = t[5]),
        (h = e));
    } else if (u) {
      let e;
      (t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(m, {
            id: `environmentSetup.conflict.turnUnconfirmed`,
            defaultMessage: `The draft may already have switched, but we couldn’t confirm whether the reapply message was accepted. Check recovery to look for the accepted message. Your edits and replacement draft are preserved.`,
            description: `A missing turn response does not mean the draft switch or message failed`,
          })),
          (t[6] = e))
        : (e = t[6]),
        (h = e));
      let n;
      (t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, J.jsx)(m, {
            id: `environmentSetup.conflict.checkRecovery`,
            defaultMessage: `Check recovery`,
            description: `Read recent turns to check whether the recovery message was accepted`,
          })),
          (t[7] = n))
        : (n = t[7]),
        (g = n));
    } else if (d) {
      let e;
      (t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(m, {
            id: `environmentSetup.conflict.recoveryUnavailable`,
            defaultMessage: `Recovery in this chat is not available yet. Your draft and edits are still here.`,
            description: `Same-chat recovery is unavailable until the backend capability is enabled`,
          })),
          (t[8] = e))
        : (e = t[8]),
        (h = e));
    } else if (o?.phase === `created`) {
      let e;
      (t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(m, {
            id: `environmentSetup.conflict.turnRejected`,
            defaultMessage: `The new draft is ready, but the reapply message did not start. Retry recovery to use the same draft.`,
            description: `Retry after a rejected turn reuses the created draft and environment`,
          })),
          (t[9] = e))
        : (e = t[9]),
        (h = e));
      let n;
      (t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, J.jsx)(m, {
            id: `environmentSetup.conflict.retryRecovery`,
            defaultMessage: `Retry recovery`,
            description: `Retry the reapply turn using the existing replacement draft without creating another`,
          })),
          (t[10] = n))
        : (n = t[10]),
        (g = n));
    } else if (o?.phase === `unconfirmed` || (o?.phase === `creating` && !l)) {
      let e;
      (t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(m, {
            id: `environmentSetup.conflict.createUnconfirmed`,
            defaultMessage: `We couldn’t confirm whether the new draft was created. Another attempt may create an additional draft and environment.`,
            description: `Draft creation is non-idempotent and requires an explicit user retry after an unconfirmed response`,
          })),
          (t[11] = e))
        : (e = t[11]),
        (h = e));
    } else if (f) {
      let e;
      (t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(m, {
            id: `environmentSetup.conflict.waitForChat`,
            defaultMessage: `Wait for this chat to finish loading or running before recovery`,
            description: `Draft replacement requires a loaded and idle conversation`,
          })),
          (t[12] = e))
        : (e = t[12]),
        (h = e));
    }
  } else {
    let e;
    (t[13] === a
      ? (e = t[14])
      : ((e =
          a === `revision`
            ? K(`unsavedChangesConflict`).content
            : (0, J.jsx)(m, {
                id: `environmentSetup.conflict.locked`,
                defaultMessage: `This draft is locked, and publishing may still be in progress. Check the publishing task before trying again. Your edits are still here.`,
                description: `A locked draft is distinct from a stale revision; reading it does not prove that publication failed or unlock it`,
              })),
        (t[13] = a),
        (t[14] = e)),
      (h = e));
  }
  let _;
  if (a === `revision`) {
    let e;
    (t[15] === n
      ? (e = t[16])
      : ((e = (0, J.jsx)(Dt, { conversationId: n })), (t[15] = n), (t[16] = e)),
      (_ = e));
  } else if (a === `base`) {
    let e = l || s != null || (!u && (d || f)),
      n;
    t[17] !== u || t[18] !== c
      ? ((n = () => c(u ? `check` : `recover`)),
        (t[17] = u),
        (t[18] = c),
        (t[19] = n))
      : (n = t[19]);
    let r;
    (t[20] !== g || t[21] !== l || t[22] !== e || t[23] !== n
      ? ((r = (0, J.jsx)(p, {
          color: `primary`,
          loading: l,
          disabled: e,
          onClick: n,
          children: g,
        })),
        (t[20] = g),
        (t[21] = l),
        (t[22] = e),
        (t[23] = n),
        (t[24] = r))
      : (r = t[24]),
      (_ = r));
  }
  let v = a === `locked` ? `draftLocked` : `environmentChanged`,
    y;
  t[25] === v ? (y = t[26]) : ((y = K(v)), (t[25] = v), (t[26] = y));
  let b;
  t[27] !== _ || t[28] !== h || t[29] !== y.title
    ? ((b = (0, J.jsx)(ut, {
        variant: `callout`,
        type: `warning`,
        layout: `vertical`,
        title: y.title,
        content: h,
        customCtas: _,
      })),
      (t[27] = _),
      (t[28] = h),
      (t[29] = y.title),
      (t[30] = b))
    : (b = t[30]);
  let x = o?.sourceDraftId,
    S;
  t[31] !== n || t[32] !== x
    ? ((S = (0, J.jsx)(Nt, { conversationId: n }, x)),
      (t[31] = n),
      (t[32] = x),
      (t[33] = S))
    : (S = t[33]);
  let C;
  return (
    t[34] !== b || t[35] !== S
      ? ((C = (0, J.jsxs)(J.Fragment, { children: [b, S] })),
        (t[34] = b),
        (t[35] = S),
        (t[36] = C))
      : (C = t[36]),
    C
  );
}
var Vt, J;
function Ht() {
  return (Ht = e(() => {
    ((Vt = j()),
      O(),
      h(),
      nt(),
      _(),
      dt(),
      Et(),
      Mt(),
      He(),
      Lt(),
      zt(),
      mt(),
      (J = D()));
  }))();
}
function Ut(e) {
  if (e.canRetryPublication) return K(`publishFailed`);
  if (e.blocked) return K(`draftLocked`);
  if (e.debugInfo?.state === `SUCCEEDED`) return K(`reconnectFailed`);
  switch (e.interruptionReason) {
    case `authentication`:
    case `authentication_changed`:
    case `account_changed`:
      return K(`authentication`);
    case `access_denied`:
      return K(`accessDenied`);
    case `configuration_changed`:
      return K(`setupChanged`);
    case `wait_limit`:
    case `not_found`:
    case `invalid_response`:
    case `unavailable`:
      return K(`statusUnknown`);
  }
}
function Wt() {
  return (Wt = e(() => {
    Et();
  }))();
}
function Gt(e) {
  let t = (0, Kt.c)(4),
    { error: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = Ut(n)), (t[0] = n), (t[1] = r));
  let i;
  return (
    t[2] === r.content
      ? (i = t[3])
      : ((i = (0, qt.jsx)(qt.Fragment, { children: r.content })),
        (t[2] = r.content),
        (t[3] = i)),
    i
  );
}
var Kt, qt;
function Jt() {
  return (Jt = e(() => {
    ((Kt = j()), Wt(), (qt = D()));
  }))();
}
function Yt(e) {
  let t = e?.failure,
    n = t?.vpn_failure_stage,
    r = t?.vpn_failure_class,
    i = n != null && r != null ? Qt.get(`${n}:${r}`) : void 0;
  return i == null
    ? t?.code === `APPROVAL_FAILED_AFTER_SNAPSHOT`
      ? K(`publishIncomplete`)
      : K(`investigation`)
    : { ...K(`vpn`), content: (0, Xt.jsx)(m, { ...i }) };
}
var Xt, Zt, Qt;
function $t() {
  return ($t = e(() => {
    (h(),
      Et(),
      (Xt = D()),
      (Zt = a({
        "setup:unknown": {
          id: `environmentSetup.vpnFailure.setupUnknown`,
          defaultMessage: `Publishing failed during proxy setup. The command exited without a known cause`,
          description: `The replacement VPN proxy failed before starting the Tailscale daemon; the private command output did not identify a safe cause`,
        },
        "daemon_start:socket_timeout": {
          id: `environmentSetup.vpnFailure.daemonSocketTimeout`,
          defaultMessage: `Publishing failed during daemon startup. The Tailscale socket timed out`,
          description: `The replacement VPN proxy's Tailscale daemon did not open its socket before the startup deadline`,
        },
        "daemon_start:daemon_exited": {
          id: `environmentSetup.vpnFailure.daemonExitedEarly`,
          defaultMessage: `Publishing failed during daemon startup. Tailscale exited`,
          description: `The replacement VPN proxy's Tailscale daemon exited before its socket was ready`,
        },
        "daemon_start:tun_permission": {
          id: `environmentSetup.vpnFailure.daemonTunPermission`,
          defaultMessage: `Publishing failed during daemon startup. The TUN device lacks permission`,
          description: `The replacement VPN proxy's Tailscale daemon was denied permission to use its TUN device`,
        },
        "daemon_start:tun_unavailable": {
          id: `environmentSetup.vpnFailure.daemonTunUnavailable`,
          defaultMessage: `Publishing failed during daemon startup. The TUN device is unavailable`,
          description: `The replacement VPN proxy's Tailscale daemon could not find its TUN device`,
        },
        "daemon_start:route_permission": {
          id: `environmentSetup.vpnFailure.daemonRoutePermission`,
          defaultMessage: `Publishing failed during daemon startup. Route setup lacks permission`,
          description: `The replacement VPN proxy's Tailscale daemon was denied permission to configure network routes`,
        },
        "tailscale_up:tun_permission": {
          id: `environmentSetup.vpnFailure.enrollmentTunPermission`,
          defaultMessage: `Publishing failed during Tailscale enrollment. The TUN device lacks permission`,
          description: `The replacement VPN proxy was denied permission to use its TUN device while enrolling`,
        },
        "tailscale_up:tun_unavailable": {
          id: `environmentSetup.vpnFailure.enrollmentTunUnavailable`,
          defaultMessage: `Publishing failed during Tailscale enrollment. The TUN device is unavailable`,
          description: `The replacement VPN proxy could not find its TUN device while enrolling`,
        },
        "tailscale_up:route_permission": {
          id: `environmentSetup.vpnFailure.enrollmentRoutePermission`,
          defaultMessage: `Publishing failed during Tailscale enrollment. Route setup lacks permission`,
          description: `The replacement VPN proxy was denied permission to configure network routes while enrolling`,
        },
        "tailscale_up:daemon_exited": {
          id: `environmentSetup.vpnFailure.enrollmentDaemonExited`,
          defaultMessage: `Publishing failed during Tailscale enrollment. The daemon exited`,
          description: `The replacement VPN proxy's Tailscale daemon stopped during enrollment`,
        },
        "tailscale_up:daemon_unavailable": {
          id: `environmentSetup.vpnFailure.enrollmentDaemonUnavailable`,
          defaultMessage: `Publishing failed during Tailscale enrollment. The daemon is unreachable`,
          description: `The replacement VPN proxy's Tailscale client could not reach its local daemon`,
        },
        "tailscale_up:auth_key_file_unavailable": {
          id: `environmentSetup.vpnFailure.enrollmentKeyFile`,
          defaultMessage: `Publishing failed during Tailscale enrollment. The auth key file is unavailable`,
          description: `The replacement VPN proxy's Tailscale client could not read its staged auth key file`,
        },
        "tailscale_up:auth_rejected": {
          id: `environmentSetup.vpnFailure.enrollmentAuthRejected`,
          defaultMessage: `Your VPN access key was rejected. Review the VPN connection in Internet access and replace its key before retrying`,
          description: `The replacement VPN proxy's Tailscale client rejected the saved VPN authorization key`,
        },
        "tailscale_up:approval_required": {
          id: `environmentSetup.vpnFailure.enrollmentApprovalRequired`,
          defaultMessage: `Your VPN needs approval. Ask a Tailscale administrator for a pre-approved auth key, then update the VPN connection in Internet access`,
          description: `The replacement VPN proxy's Tailscale device requires administrator approval; an administrator can provide an auth key that pre-approves new devices`,
        },
        "tailscale_up:dns_failure": {
          id: `environmentSetup.vpnFailure.enrollmentDns`,
          defaultMessage: `Publishing failed during Tailscale enrollment. DNS lookup failed`,
          description: `The replacement VPN proxy's Tailscale client could not resolve a required host`,
        },
        "tailscale_up:network_unreachable": {
          id: `environmentSetup.vpnFailure.enrollmentNetwork`,
          defaultMessage: `Publishing failed during Tailscale enrollment. The network is unreachable`,
          description: `The replacement VPN proxy's Tailscale client reported an unreachable network or missing route`,
        },
        "tailscale_up:timeout": {
          id: `environmentSetup.vpnFailure.enrollmentTimeout`,
          defaultMessage: `Publishing failed during Tailscale enrollment. The connection timed out`,
          description: `The replacement VPN proxy's Tailscale enrollment exceeded its network deadline`,
        },
        "tailscale_up:unsupported_option": {
          id: `environmentSetup.vpnFailure.enrollmentOption`,
          defaultMessage: `Publishing failed during Tailscale enrollment. The client rejected a command option`,
          description: `The replacement VPN proxy's installed Tailscale client did not recognize an enrollment option`,
        },
        "tailscale_up:permission_denied": {
          id: `environmentSetup.vpnFailure.enrollmentPermission`,
          defaultMessage: `Publishing failed during Tailscale enrollment. Permission was denied`,
          description: `The replacement VPN proxy's Tailscale client was denied a required operation during enrollment`,
        },
        "tailscale_up:backend_error": {
          id: `environmentSetup.vpnFailure.enrollmentBackend`,
          defaultMessage: `Publishing failed during Tailscale enrollment. Tailscale reported a backend error`,
          description: `The replacement VPN proxy's Tailscale client reported an unspecified backend error`,
        },
        "tailscale_up:unknown": {
          id: `environmentSetup.vpnFailure.enrollmentUnknown`,
          defaultMessage: `Publishing failed during Tailscale enrollment. The command exited without a known cause`,
          description: `The replacement VPN proxy's Tailscale command failed without enough safe evidence to classify its cause`,
        },
      })),
      (Qt = new Map(Object.entries(Zt))));
  }))();
}
function en(e) {
  let t = (0, nn.c)(9),
    { children: n, message: r, icon: i, role: a } = e,
    o = a === void 0 ? `status` : a,
    s;
  t[0] !== i || t[1] !== r || t[2] !== o
    ? ((s =
        r == null
          ? null
          : (0, Y.jsxs)(`div`, {
              className: `flex min-w-0 items-start gap-2`,
              children: [
                i,
                (0, Y.jsx)(`div`, {
                  className: `min-w-0 flex-1 break-words`,
                  role: o,
                  children: r,
                }),
              ],
            })),
      (t[0] = i),
      (t[1] = r),
      (t[2] = o),
      (t[3] = s))
    : (s = t[3]);
  let c;
  t[4] === n
    ? (c = t[5])
    : ((c = (0, Y.jsx)(`div`, {
        className: `flex min-w-0 flex-wrap items-center justify-end gap-2`,
        children: n,
      })),
      (t[4] = n),
      (t[5] = c));
  let l;
  return (
    t[6] !== s || t[7] !== c
      ? ((l = (0, Y.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-2 text-sm select-none`,
          children: [s, c],
        })),
        (t[6] = s),
        (t[7] = c),
        (t[8] = l))
      : (l = t[8]),
    l
  );
}
function tn(e) {
  let t = (0, nn.c)(7),
    { children: n, secondaryActions: r } = e,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = (0, Y.jsx)(`div`, {
        className: `flex min-w-0 flex-auto flex-wrap items-center gap-2`,
        children: r,
      })),
      (t[0] = r),
      (t[1] = i));
  let a;
  t[2] === n
    ? (a = t[3])
    : ((a = (0, Y.jsx)(`div`, {
        className: `ms-auto flex max-w-full shrink-0 flex-wrap items-center justify-end gap-2`,
        children: n,
      })),
      (t[2] = n),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, Y.jsxs)(Y.Fragment, { children: [i, a] })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
var nn, Y;
function rn() {
  return (rn = e(() => {
    ((nn = j()), (Y = D()));
  }))();
}
function an(e) {
  let t = (0, on.c)(5),
    { children: n, operation: r } = e,
    i;
  t[0] === r ? (i = t[1]) : ((i = Yt(r)), (t[0] = r), (t[1] = i));
  let a;
  return (
    t[2] !== n || t[3] !== i.content
      ? ((a = (0, sn.jsx)(en, {
          message: i.content,
          role: `alert`,
          children: n,
        })),
        (t[2] = n),
        (t[3] = i.content),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
var on, sn;
function cn() {
  return (cn = e(() => {
    ((on = j()), $t(), rn(), (sn = D()));
  }))();
}
function ln(e) {
  let t = (0, un.c)(13),
    { children: n, status: r, error: i, errorActions: a } = e,
    o;
  t[0] !== i || t[1] !== a
    ? ((o =
        i != null &&
        (0, dn.jsx)(ut, {
          variant: `callout`,
          type: `error`,
          layout: `vertical`,
          role: `alert`,
          title: i.title,
          content: i.content,
          customCtas: a,
        })),
      (t[0] = i),
      (t[1] = a),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] === r
    ? (s = t[4])
    : ((s = (0, dn.jsx)(`div`, {
        className: `flex min-w-0 flex-auto items-center gap-2 text-secondary`,
        children: r,
      })),
      (t[3] = r),
      (t[4] = s));
  let c;
  t[5] === n
    ? (c = t[6])
    : ((c = (0, dn.jsx)(`div`, {
        className: `ms-auto flex shrink-0 items-center gap-2`,
        children: n,
      })),
      (t[5] = n),
      (t[6] = c));
  let l;
  t[7] !== s || t[8] !== c
    ? ((l = (0, dn.jsxs)(`div`, {
        className: `flex min-w-0 flex-wrap items-center gap-2`,
        children: [s, c],
      })),
      (t[7] = s),
      (t[8] = c),
      (t[9] = l))
    : (l = t[9]);
  let u;
  return (
    t[10] !== o || t[11] !== l
      ? ((u = (0, dn.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-3 text-sm select-none`,
          children: [o, l],
        })),
        (t[10] = o),
        (t[11] = l),
        (t[12] = u))
      : (u = t[12]),
    u
  );
}
var un, dn;
function fn() {
  return (fn = e(() => {
    ((un = j()), nt(), (dn = D()));
  }))();
}
var pn;
function mn() {
  return (mn = e(() => {
    (h(),
      (pn = a({
        publish: {
          id: `restricted.environmentSetup.result.promote`,
          defaultMessage: `Publish`,
          description: `Button that publishes an environment draft so it can run tasks`,
        },
        republish: {
          id: `restricted.environmentSetup.result.republish`,
          defaultMessage: `Republish`,
          description: `Publishes another environment snapshot after further agent activity, which may have changed files or installed packages`,
        },
        retry: {
          id: `restricted.environmentSetup.result.retryPromotion`,
          defaultMessage: `Retry publishing`,
          description: `Retries publishing the reviewed environment setup, reusing its saved snapshot when available`,
        },
        check: {
          id: `restricted.environmentSetup.result.checkPublishingStatus`,
          defaultMessage: `Check status`,
          description: `Resume following a saved environment publishing operation without starting a new publication`,
        },
        checkAgain: {
          id: `environmentSetup.checkPublishingAgain`,
          defaultMessage: `Check again`,
          description: `Retries finding the same publishing attempt; this does not restart publication or guarantee recovery`,
        },
        reconnect: {
          id: `environmentSetup.reconnectChat`,
          defaultMessage: `Try again`,
          description: `Retries reconnecting the setup chat after confirmed publication, without taking another snapshot`,
        },
        publishing: {
          id: `restricted.environmentSetup.result.promoting`,
          defaultMessage: `Publishing`,
          description: `Short disabled button label while the environment is publishing; elapsed time appears separately in the status`,
        },
        connecting: {
          id: `environmentSetup.reconnectingChat`,
          defaultMessage: `Connecting…`,
          description: `Short disabled button label while the app automatically reconnects the setup chat after publication`,
        },
      })));
  }))();
}
function hn(e) {
  let t = (0, vn.c)(26),
    { conversationId: n, children: r, elapsedOnly: i, compact: a } = e,
    o = i !== void 0 && i,
    s = a !== void 0 && a,
    c = E(V, n),
    l = E($e, n),
    u = c?.approval,
    d = E(Ve, n),
    f =
      u != null && l?.idempotencyKey === u.idempotencyKey
        ? l.state
        : `checking`,
    [p, h] = (0, yn.useState)(Date.now),
    g;
  t[0] !== u || t[1] !== d
    ? ((g = u?.startedAt == null ? (d ?? NaN) : Date.parse(u.startedAt)),
      (t[0] = u),
      (t[1] = d),
      (t[2] = g))
    : (g = t[2]);
  let _ = g,
    v = f === `SUCCEEDED`,
    y,
    b;
  (t[3] !== o || t[4] !== v || t[5] !== _
    ? ((y = () => {
        if ((!o && v) || !Number.isFinite(_)) return;
        let e = setInterval(
          () =>
            h((e) => {
              let t = Date.now();
              return !o &&
                Math.floor((t - _) / 6e4) === Math.floor((e - _) / 6e4)
                ? e
                : t;
            }),
          1e3,
        );
        return () => clearInterval(e);
      }),
      (b = [o, v, _]),
      (t[3] = o),
      (t[4] = v),
      (t[5] = _),
      (t[6] = y),
      (t[7] = b))
    : ((y = t[6]), (b = t[7])),
    (0, yn.useEffect)(y, b));
  let x = Math.max(0, Math.floor((p - _) / 6e4));
  if (o) {
    let e;
    t[8] !== p || t[9] !== _
      ? ((e = Number.isFinite(_) ? Math.max(0, Math.floor((p - _) / 1e3)) : 0),
        (t[8] = p),
        (t[9] = _),
        (t[10] = e))
      : (e = t[10]);
    let n = e,
      r;
    t[11] === n
      ? (r = t[12])
      : ((r = Math.floor(n / 60)
          .toString()
          .padStart(2, `0`)),
        (t[11] = n),
        (t[12] = r));
    let i;
    t[13] === n
      ? (i = t[14])
      : ((i = (n % 60).toString().padStart(2, `0`)), (t[13] = n), (t[14] = i));
    let a = `${r}:${i}`,
      o;
    t[15] !== s || t[16] !== a
      ? ((o = s
          ? a
          : (0, X.jsx)(m, {
              id: `environmentSetup.publishingElapsedTime`,
              defaultMessage: `{elapsed} elapsed`,
              description: `Elapsed minutes and seconds since environment publishing started, including reconnection; not an estimate of remaining time`,
              values: { elapsed: a },
            })),
        (t[15] = s),
        (t[16] = a),
        (t[17] = o))
      : (o = t[17]);
    let c;
    return (
      t[18] === o
        ? (c = t[19])
        : ((c = (0, X.jsx)(`span`, {
            className: `whitespace-nowrap text-secondary tabular-nums`,
            role: `timer`,
            children: o,
          })),
          (t[18] = o),
          (t[19] = c)),
      c
    );
  }
  let S;
  t[20] === x
    ? (S = t[21])
    : ((S = Number.isFinite(x) ? x : null), (t[20] = x), (t[21] = S));
  let C;
  return (
    t[22] !== r || t[23] !== f || t[24] !== S
      ? ((C = (0, X.jsx)(gn, { state: f, minutes: S, children: r })),
        (t[22] = r),
        (t[23] = f),
        (t[24] = S),
        (t[25] = C))
      : (C = t[25]),
    C
  );
}
function gn(e) {
  let t = (0, vn.c)(7),
    { state: n, children: r, minutes: i } = e,
    a = i === void 0 ? null : i,
    o = null;
  if (n === `retrying`) {
    let e;
    (t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(m, {
          id: `environmentSetup.retryingStatusCheck`,
          defaultMessage: `Can’t read publishing status · Checking again automatically`,
          description: `The app is automatically retrying a temporary status-read failure, not starting a new publish`,
        })),
        (t[0] = e))
      : (e = t[0]),
      (o = e));
  }
  if (n === `checking` || n === `PENDING` || n === `RUNNING`) {
    let e;
    (t[1] === a
      ? (e = t[2])
      : ((e =
          a != null && a >= 1
            ? (0, X.jsx)(m, {
                id: `environmentSetup.publishingElapsedLabel`,
                defaultMessage: `Publishing · {minutes, plural, one {#m elapsed} other {#m elapsed}}`,
                description: `Publishing status with time since this attempt began on the client, not an estimate of worker progress`,
                values: { minutes: a },
              })
            : (0, X.jsx)(m, {
                id: `environmentSetup.publicationDurationHint`,
                defaultMessage: `Publishing · This can take a while`,
                description: `Sets expectations beside the elapsed publishing timer without estimating when publishing will finish`,
              })),
        (t[1] = a),
        (t[2] = e)),
      (o = e));
  }
  if (n === `SUCCEEDED`) {
    let e;
    (t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(_n, {})), (t[3] = e))
      : (e = t[3]),
      (o = e));
  }
  let s;
  return (
    t[4] !== r || t[5] !== o
      ? ((s = (0, X.jsx)(en, { message: o, children: r })),
        (t[4] = r),
        (t[5] = o),
        (t[6] = s))
      : (s = t[6]),
    s
  );
}
function _n() {
  let e = (0, vn.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, X.jsx)(m, {
          id: `environmentSetup.connectingDetails`,
          defaultMessage: `Published · Connecting this chat automatically. No action needed`,
          description: `The app reconnects the setup chat automatically after publishing; this is not an instruction for the user`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var vn, yn, X;
function bn() {
  return (bn = e(() => {
    ((vn = j()),
      O(),
      (yn = re()),
      h(),
      pt(),
      Je(),
      _t(),
      rn(),
      mn(),
      (X = D()));
  }))();
}
function xn(e) {
  let t = (0, Cn.c)(20),
    {
      conversationId: r,
      state: i,
      editAction: a,
      disabled: o,
      onAction: s,
    } = e;
  if (i === `saving` || i === `publishing`) {
    let e = i === `saving`,
      a;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, Z.jsx)(`p`, {
          className: `p-3`,
          children: (0, Z.jsx)(m, {
            id: `environmentSetup.pill.publishingHint`,
            defaultMessage: `Publishing can take several minutes`,
            description: `Hover card above the publishing status pill, explaining that publishing a cloud environment can take several minutes`,
          }),
        })),
        (t[0] = a))
      : (a = t[0]);
    let o;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((o = (0, Z.jsx)(f, {
          className: `motion-safe:animate-spin`,
          asset: n,
        })),
        (t[1] = o))
      : (o = t[1]);
    let s;
    t[2] !== r || t[3] !== i
      ? ((s = (0, Z.jsx)(Sn, {
          icon: o,
          status:
            i === `saving`
              ? (0, Z.jsx)(`span`, {
                  role: `status`,
                  children: (0, Z.jsx)(m, {
                    id: `environmentSetup.pill.saving`,
                    defaultMessage: `Saving`,
                    description: `Status in the composer pill while environment changes are saved before publication`,
                  }),
                })
              : (0, Z.jsxs)(Z.Fragment, {
                  children: [
                    (0, Z.jsx)(`span`, {
                      role: `status`,
                      children: (0, Z.jsx)(m, { ...pn.publishing }),
                    }),
                    (0, Z.jsx)(hn, {
                      conversationId: r,
                      elapsedOnly: !0,
                      compact: !0,
                    }),
                  ],
                }),
        })),
        (t[2] = r),
        (t[3] = i),
        (t[4] = s))
      : (s = t[4]);
    let c;
    return (
      t[5] !== e || t[6] !== s
        ? ((c = (0, Z.jsx)(T, {
            className: `min-w-0 rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
            align: `center`,
            disabled: e,
            interactive: !0,
            side: `top`,
            sideOffset: 4,
            triggerAsChild: !1,
            tooltipContent: a,
            variant: `rich`,
            children: s,
          })),
          (t[5] = e),
          (t[6] = s),
          (t[7] = c))
        : (c = t[7]),
      c
    );
  }
  let c = a;
  if (i === `error`) {
    let e;
    (t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(`span`, {
          role: `status`,
          children: (0, Z.jsx)(m, {
            id: `environmentSetup.pill.couldNotPublish`,
            defaultMessage: `Couldn’t publish`,
            description: `The save and publish flow did not finish; Review opens the panel with error details and recovery actions`,
          }),
        })),
        (t[8] = e))
      : (e = t[8]),
      (c = e));
  } else if (i === `review` && a == null) {
    let e;
    (t[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(m, {
          id: `environmentSetup.pill.needsReview`,
          defaultMessage: `Needs review`,
          description: `Environment configuration needs review before it can be saved and published`,
        })),
        (t[9] = e))
      : (e = t[9]),
      (c = e));
  }
  let l;
  t[10] === i
    ? (l = t[11])
    : ((l =
        i === `error` ? (0, Z.jsx)(oe, { className: `text-danger` }) : void 0),
      (t[10] = i),
      (t[11] = l));
  let u;
  t[12] === i
    ? (u = t[13])
    : ((u =
        i === `ready`
          ? (0, Z.jsx)(m, {
              id: `environmentSetup.pill.saveAndPublish`,
              defaultMessage: `Save and publish`,
              description: `Save the current environment configuration, then publish it for running tasks`,
            })
          : (0, Z.jsx)(m, {
              id: `environmentSetup.pill.review`,
              defaultMessage: `Review`,
              description: `Open the environment panel to review settings or publishing errors`,
            })),
      (t[12] = i),
      (t[13] = u));
  let d;
  return (
    t[14] !== o || t[15] !== s || t[16] !== c || t[17] !== l || t[18] !== u
      ? ((d = (0, Z.jsx)(Sn, {
          status: c,
          icon: l,
          action: u,
          disabled: o,
          onAction: s,
        })),
        (t[14] = o),
        (t[15] = s),
        (t[16] = c),
        (t[17] = l),
        (t[18] = u),
        (t[19] = d))
      : (d = t[19]),
    d
  );
}
function Sn(e) {
  let t = (0, Cn.c)(13),
    { status: n, icon: r, action: i, onAction: a, disabled: o, loading: c } = e,
    l;
  t[0] !== i || t[1] !== n
    ? ((l =
        n != null &&
        i != null &&
        (0, Z.jsx)(`span`, {
          "aria-hidden": !0,
          className: `text-secondary`,
          children: (0, Z.jsx)(m, {
            id: `codex.ui.bulletSeparator`,
            defaultMessage: `·`,
            description: `Middle dot separator used between inline items`,
          }),
        })),
      (t[0] = i),
      (t[1] = n),
      (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] !== i || t[4] !== o || t[5] !== c || t[6] !== a
    ? ((u =
        i != null &&
        (0, Z.jsxs)(`button`, {
          className: `flex min-w-0 cursor-interaction items-center gap-1 rounded-sm text-size-chat text-secondary not-disabled:hover:text-default focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-default disabled:opacity-40`,
          disabled: o || c,
          type: `button`,
          onClick: a,
          children: [
            c && (0, Z.jsx)(s, { className: `icon-xxs` }),
            i,
            (0, Z.jsx)(M, {}),
          ],
        })),
      (t[3] = i),
      (t[4] = o),
      (t[5] = c),
      (t[6] = a),
      (t[7] = u))
    : (u = t[7]);
  let d;
  return (
    t[8] !== r || t[9] !== n || t[10] !== l || t[11] !== u
      ? ((d = (0, Z.jsxs)(`div`, {
          className: `flex max-w-full min-w-0 flex-wrap items-center justify-center gap-2 text-size-chat select-none`,
          children: [r, n, l, u],
        })),
        (t[8] = r),
        (t[9] = n),
        (t[10] = l),
        (t[11] = u),
        (t[12] = d))
      : (d = t[12]),
    d
  );
}
var Cn, Z;
function wn() {
  return (wn = e(() => {
    ((Cn = j()), ce(), h(), b(), F(), l(), y(), mn(), bn(), (Z = D()));
  }))();
}
function Tn(e) {
  let t = (0, En.c)(37),
    {
      children: n,
      error: r,
      isOpening: i,
      onStartNewTask: a,
      size: o,
      footerActions: s,
      footerError: c,
      inPill: l,
    } = e,
    u = o === void 0 ? `compact` : o;
  if (l !== void 0 && l) {
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(v, { className: `text-success` })), (t[0] = e))
      : (e = t[0]);
    let n;
    t[1] === r?.title
      ? (n = t[2])
      : ((n =
          r?.title ??
          (0, Q.jsx)(m, {
            id: `environmentSetup.pill.published`,
            defaultMessage: `Environment published`,
            description: `The environment was published and the setup chat reconnected successfully`,
          })),
        (t[1] = r?.title),
        (t[2] = n));
    let o;
    t[3] === n
      ? (o = t[4])
      : ((o = (0, Q.jsx)(`span`, { role: `status`, children: n })),
        (t[3] = n),
        (t[4] = o));
    let s;
    t[5] === a
      ? (s = t[6])
      : ((s =
          a == null
            ? void 0
            : (0, Q.jsx)(m, {
                id: `environmentSetup.pill.startTask`,
                defaultMessage: `Start a task`,
                description: `Open a new task with this published environment selected, without submitting a prompt`,
              })),
        (t[5] = a),
        (t[6] = s));
    let c;
    return (
      t[7] !== i || t[8] !== a || t[9] !== o || t[10] !== s
        ? ((c = (0, Q.jsx)(Sn, {
            icon: e,
            status: o,
            action: s,
            onAction: a,
            loading: i,
          })),
          (t[7] = i),
          (t[8] = a),
          (t[9] = o),
          (t[10] = s),
          (t[11] = c))
        : (c = t[11]),
      c
    );
  }
  if (s != null) {
    let e = r ?? c,
      o;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((o = (0, Q.jsx)(v, { className: `text-success` })), (t[12] = o))
      : (o = t[12]);
    let l;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((l = (0, Q.jsx)(`span`, {
          role: `status`,
          children: (0, Q.jsx)(m, {
            id: `environmentSetup.footer.published`,
            defaultMessage: `Published`,
            description: `Compact status confirming that environment publication and reconnection completed`,
          }),
        })),
        (t[13] = l))
      : (l = t[13]);
    let u;
    t[14] !== i || t[15] !== a
      ? ((u =
          a != null &&
          (0, Q.jsxs)(Q.Fragment, {
            children: [
              (0, Q.jsx)(`span`, {
                "aria-hidden": !0,
                children: (0, Q.jsx)(m, {
                  id: `codex.ui.bulletSeparator`,
                  defaultMessage: `·`,
                  description: `Middle dot separator used between inline items`,
                }),
              }),
              (0, Q.jsxs)(p, {
                color: `ghostMuted`,
                loading: i,
                size: `inline`,
                onClick: a,
                children: [
                  (0, Q.jsx)(m, {
                    id: `environmentSetup.footer.try`,
                    defaultMessage: `Try`,
                    description: `Open a new task with the published environment selected, without submitting a prompt`,
                  }),
                  (0, Q.jsx)(M, {}),
                ],
              }),
            ],
          })),
        (t[14] = i),
        (t[15] = a),
        (t[16] = u))
      : (u = t[16]);
    let d;
    t[17] === u
      ? (d = t[18])
      : ((d = (0, Q.jsxs)(Q.Fragment, { children: [o, l, u] })),
        (t[17] = u),
        (t[18] = d));
    let f;
    return (
      t[19] !== n || t[20] !== s || t[21] !== e || t[22] !== d
        ? ((f = (0, Q.jsx)(ln, {
            error: e,
            errorActions: n,
            status: d,
            children: s,
          })),
          (t[19] = n),
          (t[20] = s),
          (t[21] = e),
          (t[22] = d),
          (t[23] = f))
        : (f = t[23]),
      f
    );
  }
  let d;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Q.jsx)(pe, { className: `text-success` })), (t[24] = d))
    : (d = t[24]);
  let f = r == null ? `status` : `alert`,
    h;
  t[25] === r?.content
    ? (h = t[26])
    : ((h =
        r?.content ??
        (0, Q.jsx)(m, {
          id: `restricted.environmentSetup.result.published`,
          defaultMessage: `Environment published`,
          description: `Confirms that publishing this Cloud environment completed successfully`,
        })),
      (t[25] = r?.content),
      (t[26] = h));
  let g;
  t[27] !== r || t[28] !== i || t[29] !== a || t[30] !== u
    ? ((g =
        a == null
          ? null
          : (0, Q.jsx)(p, {
              color: `primary`,
              loading: i,
              size: u,
              onClick: a,
              children:
                r == null
                  ? (0, Q.jsx)(m, {
                      id: `restricted.environmentSetup.result.startNewTask`,
                      defaultMessage: `Start a new task`,
                      description: `Opens the new-task composer with the published Cloud environment selected, without submitting a prompt`,
                    })
                  : (0, Q.jsx)(m, {
                      id: `environmentSetup.result.retryNewTask`,
                      defaultMessage: `Try again`,
                      description: `Retries opening a new task with the published environment after the previous attempt failed`,
                    }),
            })),
      (t[27] = r),
      (t[28] = i),
      (t[29] = a),
      (t[30] = u),
      (t[31] = g))
    : (g = t[31]);
  let _;
  return (
    t[32] !== n || t[33] !== f || t[34] !== h || t[35] !== g
      ? ((_ = (0, Q.jsxs)(en, {
          icon: d,
          role: f,
          message: h,
          children: [n, g],
        })),
        (t[32] = n),
        (t[33] = f),
        (t[34] = h),
        (t[35] = g),
        (t[36] = _))
      : (_ = t[36]),
    _
  );
}
var En, Q;
function Dn() {
  return (Dn = e(() => {
    ((En = j()), h(), _(), F(), fn(), wn(), rn(), (Q = D()));
  }))();
}
function On(e) {
  let t = (0, kn.c)(15),
    {
      configuration: n,
      conversationId: r,
      children: a,
      size: o,
      footerActions: s,
      footerError: l,
      inPill: u,
    } = e,
    d = ue(c),
    f = I(je),
    [p, m] = (0, An.useState)(!1),
    [h, g] = (0, An.useState)(!1),
    _;
  t[0] !== n || t[1] !== r || t[2] !== d
    ? ((_ = function () {
        (m(!0), g(!1));
        let e = d.get(ge).pathname,
          t = function () {
            let t = d.get(ke, r),
              i = d.get(V, r),
              a = d.query.getData(Ee, r);
            return (
              t !== void 0 &&
              t === n.promotedTurnId &&
              !d.get(ie).authLoading &&
              d.get(se) === n.accountId &&
              d.get(le) === n.userId &&
              i?.configId === n.configId &&
              i.draftId === n.draftId &&
              i.promotedVersionId === n.promotedVersionId &&
              i.promotedTurnId === n.promotedTurnId &&
              i.approval == null &&
              a?.id === n.configId &&
              a.version_id === n.promotedVersionId &&
              (a.draft == null ||
                (n.draftId != null && a.draft.id === n.draftId)) &&
              d.get(Re, r) == null &&
              d.get(ge).pathname === e &&
              d.get(je)
            );
          };
        Ie(n.accountId, n.userId, [n.configId])
          .then(async (e) => {
            if (!t()) return;
            let r = e.ok ? e.configs[0] : void 0;
            if (
              r == null ||
              !Se(r) ||
              r.latestReadyVersionId !== n.promotedVersionId
            ) {
              g(!0);
              return;
            }
            (await _e(d, i.SELECTED_PROJECT, null, { throwOnFailure: !0 }),
              t() &&
                (he(d, null),
                at(d, r, d.get(ne)),
                et(d, {
                  codexAppMode: `codex`,
                  prefillComposerMode: `local`,
                  prefillCloudThreadPrototype: !0,
                })));
          })
          .catch(() => g(!0))
          .finally(() => m(!1));
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = d),
      (t[3] = _))
    : (_ = t[3]);
  let v = f ? _ : void 0,
    y;
  t[4] === h
    ? (y = t[5])
    : ((y = h ? K(`openTaskFailed`) : void 0), (t[4] = h), (t[5] = y));
  let b;
  return (
    t[6] !== a ||
    t[7] !== s ||
    t[8] !== l ||
    t[9] !== u ||
    t[10] !== p ||
    t[11] !== o ||
    t[12] !== v ||
    t[13] !== y
      ? ((b = (0, jn.jsx)(Tn, {
          size: o,
          footerActions: s,
          footerError: l,
          inPill: u,
          isOpening: p,
          onStartNewTask: v,
          error: y,
          children: a,
        })),
        (t[6] = a),
        (t[7] = s),
        (t[8] = l),
        (t[9] = u),
        (t[10] = p),
        (t[11] = o),
        (t[12] = v),
        (t[13] = y),
        (t[14] = b))
      : (b = t[14]),
    b
  );
}
var kn, An, jn;
function Mn() {
  return (Mn = e(() => {
    ((kn = j()),
      O(),
      P(),
      (An = re()),
      A(),
      fe(),
      Ue(),
      N(),
      ve(),
      d(),
      ee(),
      Oe(),
      H(),
      Et(),
      _t(),
      Dn(),
      vt(),
      (jn = D()));
  }))();
}
async function Nn(e, t, n) {
  let r = e.get(V, t),
    i = e.get(Ee, t).data,
    a = e.get(Le, t),
    o = e.get(Re, t),
    s = e.get(R, t),
    { isPending: c, mutateAsync: l } = e.get(ze, t),
    u = e.get(we, t).isPending;
  if (
    r == null ||
    i == null ||
    a == null ||
    (o == null && n == null && !s) ||
    (o == null && n == null && e.get(De, t)) ||
    c ||
    u ||
    e.get(gt, t) ||
    (r.draftId != null && r.approval != null) ||
    e.get(Ze, t).some((e) => e !== `secrets`)
  )
    return !1;
  try {
    return (
      await l({ configuration: r, config: i, changes: o ?? {}, saveVpn: n }),
      !0
    );
  } catch {
    return !1;
  }
}
async function Pn(e, t, n) {
  let r = e.get(V, t),
    i = e.get(ke, t),
    a = e.query.getData(Ee, t);
  if (
    r == null ||
    a == null ||
    it(a, r).length > 0 ||
    !e.get(Fn, t) ||
    ((e.get(xe, t) || n != null) && !(await Nn(e, t, n)))
  )
    return;
  let o = e.get(V, t),
    s = e.query.getData(Ee, t);
  o == null ||
    s == null ||
    it(s, o).length > 0 ||
    !e.get(Fn, t) ||
    e.get(xe, t) ||
    !st(o, r) ||
    e.get(ke, t) !== i ||
    (await e
      .get(we, t)
      .mutateAsync({ configuration: o, config: s })
      .catch(() => {}));
}
var Fn;
function In() {
  return (In = e(() => {
    (O(),
      d(),
      dt(),
      pt(),
      mt(),
      _t(),
      tt(),
      Xe(),
      Ae(),
      vt(),
      (Fn = g(c, (e, { get: t }) => {
        let n = t(Pe, e),
          { data: r, isFetchedAfterMount: i, isSuccess: a } = t(Ee, e);
        return (
          n != null &&
          t(V, e) != null &&
          r != null &&
          i &&
          a &&
          !t(ct, e) &&
          t(ke, e) !== void 0 &&
          t(Me, e).length === 0 &&
          t(Ze, e).length === 0 &&
          !t(gt, e) &&
          !t(ze, e).isPending &&
          !t(we, e).isPending &&
          (n.phase === `ready` || t(xe, e))
        );
      })));
  }))();
}
function Ln(e) {
  let t = (0, Bn.c)(171),
    {
      conversationId: n,
      children: r,
      editingActions: i,
      editingSummary: a,
      editingError: o,
      inFooter: s,
      hideWhenReviewNeeded: c,
      hasPendingVpn: l,
      size: u,
      pill: d,
    } = e,
    f = s !== void 0 && s,
    h = c !== void 0 && c,
    g = l !== void 0 && l,
    _ = u === void 0 ? `compact` : u,
    v = E(ft, n),
    y = E(Pe, n),
    b = E(V, n),
    { data: x } = E(Ee, n),
    { error: S, isPending: C, mutate: ee } = E(we, n),
    w = E($e, n),
    T = E(xe, n) || g,
    te = E(De, n),
    ne = E(Fn, n),
    re = E(Me, n),
    ie = E(ke, n),
    ae = ie !== void 0,
    D = E(Re, n),
    O = D != null,
    se = E(Ge, n),
    { isPending: ce } = E(ze, n),
    le = E(Ne, n),
    ue = E(Ze, n),
    de = E(ct, n);
  if ((d != null && de) || x == null || b == null || y == null) {
    let e;
    return (
      t[0] === d
        ? (e = t[1])
        : ((e =
            d?.editAction == null
              ? null
              : (0, $.jsx)($.Fragment, { children: d.editAction })),
          (t[0] = d),
          (t[1] = e)),
      e
    );
  }
  if (d != null && (ce || C)) {
    let e = ce ? `saving` : `publishing`,
      r;
    return (
      t[2] !== n || t[3] !== e
        ? ((r = (0, $.jsx)(xn, { conversationId: n, state: e })),
          (t[2] = n),
          (t[3] = e),
          (t[4] = r))
        : (r = t[4]),
      r
    );
  }
  if (d != null && re.length > 0) {
    let e;
    return (
      t[5] === d.editAction
        ? (e = t[6])
        : ((e =
            d.editAction == null
              ? null
              : (0, $.jsx)($.Fragment, { children: d.editAction })),
          (t[5] = d.editAction),
          (t[6] = e)),
      e
    );
  }
  let fe;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fe = (0, $.jsx)(m, { ...pn.publish })), (t[7] = fe))
    : (fe = t[7]);
  let pe;
  t[8] === _
    ? (pe = t[9])
    : ((pe = (0, $.jsx)(p, {
        color: `primary`,
        disabled: !0,
        size: _,
        children: fe,
      })),
      (t[8] = _),
      (t[9] = pe));
  let me = pe;
  if (v != null) {
    if (d != null) {
      let e;
      return (
        t[10] !== n || t[11] !== d.onReview
          ? ((e = (0, $.jsx)(xn, {
              conversationId: n,
              state: `review`,
              onAction: d.onReview,
            })),
            (t[10] = n),
            (t[11] = d.onReview),
            (t[12] = e))
          : (e = t[12]),
        e
      );
    }
    let e = `${b.accountId}:${b.userId}:${b.draftId}`,
      s;
    t[13] !== n || t[14] !== e
      ? ((s = (0, $.jsx)(Bt, { conversationId: n }, e)),
        (t[13] = n),
        (t[14] = e),
        (t[15] = s))
      : (s = t[15]);
    let c;
    t[16] !== r ||
    t[17] !== i ||
    t[18] !== o ||
    t[19] !== a ||
    t[20] !== f ||
    t[21] !== me
      ? ((c = f
          ? (0, $.jsxs)(ln, {
              status: a,
              error: o,
              errorActions: r,
              children: [i, me],
            })
          : (0, $.jsxs)(`div`, {
              className: `flex min-w-0 flex-wrap items-center justify-end gap-2`,
              children: [a, r, i],
            })),
        (t[16] = r),
        (t[17] = i),
        (t[18] = o),
        (t[19] = a),
        (t[20] = f),
        (t[21] = me),
        (t[22] = c))
      : (c = t[22]);
    let l;
    return (
      t[23] !== s || t[24] !== c
        ? ((l = (0, $.jsxs)(`div`, {
            className: `flex min-w-0 flex-col gap-2 text-sm select-none`,
            children: [s, c],
          })),
          (t[23] = s),
          (t[24] = c),
          (t[25] = l))
        : (l = t[25]),
      l
    );
  }
  let k = b.draftId != null && S instanceof Ce ? null : S,
    A = x.draft,
    j = b.publicationStateUnknown && b.approval == null && A == null,
    he;
  t[26] === j
    ? (he = t[27])
    : ((he = j ? K(`returnToSetup`).content : null), (t[26] = j), (t[27] = he));
  let ge = he,
    M = k instanceof rt ? k : void 0,
    N = M?.canRetryPublication === !0,
    P = M?.canRetryRestore === !0,
    F = b.approval != null && !N,
    I = M?.operation?.state === `FAILED`,
    _e;
  t[28] !== x || t[29] !== A
    ? ((_e = qe.optional().safeParse((A ?? x).outbound_identity_requirements)),
      (t[28] = x),
      (t[29] = A),
      (t[30] = _e))
    : (_e = t[30]);
  let L = !_e.success,
    ve =
      k instanceof ht && (k.retryIssue !== `changed` || A == null) ? k : void 0,
    ye =
      k instanceof ht &&
      k.result.status === 409 &&
      k.result.message === `draft cannot be edited in its current state`;
  if (
    (b.draftId != null && b.promotedVersionId != null) ||
    (!C &&
      b.approval == null &&
      ae &&
      b.promotedTurnId === ie &&
      !O &&
      !g &&
      k == null &&
      A == null &&
      b.promotedVersionId === x.version_id)
  ) {
    let e;
    t[31] !== i || t[32] !== f || t[33] !== me
      ? ((e = f ? (0, $.jsxs)($.Fragment, { children: [i, me] }) : void 0),
        (t[31] = i),
        (t[32] = f),
        (t[33] = me),
        (t[34] = e))
      : (e = t[34]);
    let a = d != null,
      s;
    return (
      t[35] !== r ||
      t[36] !== b ||
      t[37] !== n ||
      t[38] !== o ||
      t[39] !== _ ||
      t[40] !== a ||
      t[41] !== e
        ? ((s = (0, $.jsx)(On, {
            size: _,
            configuration: b,
            conversationId: n,
            footerActions: e,
            footerError: o,
            inPill: a,
            children: r,
          })),
          (t[35] = r),
          (t[36] = b),
          (t[37] = n),
          (t[38] = o),
          (t[39] = _),
          (t[40] = a),
          (t[41] = e),
          (t[42] = s))
        : (s = t[42]),
      s
    );
  }
  if (d != null) {
    let e = k != null || le != null || F || j || ue.length > 0,
      r = e ? `review` : `ready`;
    if (((k != null || le != null) && (r = `error`), !e && !ne)) {
      let e;
      return (
        t[43] === d.editAction
          ? (e = t[44])
          : ((e =
              d.editAction == null
                ? null
                : (0, $.jsx)($.Fragment, { children: d.editAction })),
            (t[43] = d.editAction),
            (t[44] = e)),
        e
      );
    }
    let i = e ? d.onReview : d.onSaveAndPublish,
      a;
    return (
      t[45] !== n || t[46] !== d.editAction || t[47] !== r || t[48] !== i
        ? ((a = (0, $.jsx)(xn, {
            conversationId: n,
            state: r,
            editAction: d.editAction,
            onAction: i,
          })),
          (t[45] = n),
          (t[46] = d.editAction),
          (t[47] = r),
          (t[48] = i),
          (t[49] = a))
        : (a = t[49]),
      a
    );
  }
  if (I && !N && !f) {
    let e;
    return (
      t[50] !== r || t[51] !== i || t[52] !== a || t[53] !== M.operation
        ? ((e = (0, $.jsxs)(an, {
            operation: M.operation,
            children: [a, r, i],
          })),
          (t[50] = r),
          (t[51] = i),
          (t[52] = a),
          (t[53] = M.operation),
          (t[54] = e))
        : (e = t[54]),
      e
    );
  }
  let be;
  t[55] !== F ||
  t[56] !== x ||
  t[57] !== b.draftId ||
  t[58] !== k ||
  t[59] !== g ||
  t[60] !== h ||
  t[61] !== L ||
  t[62] !== se ||
  t[63] !== C ||
  t[64] !== T ||
  t[65] !== P ||
  t[66] !== A ||
  t[67] !== D
    ? ((be =
        ((h && (T || L)) ||
          (b.draftId != null &&
            se &&
            x.status === `ready` &&
            A?.base_version_id === x.version_id &&
            (A.vpn_connection_id ?? null) === (x.vpn_connection_id ?? null) &&
            Fe(x, void 0).length === 0 &&
            !g &&
            (D == null || Object.keys(D).every(zn)) &&
            k == null)) &&
        !C &&
        !F &&
        !P),
      (t[55] = F),
      (t[56] = x),
      (t[57] = b.draftId),
      (t[58] = k),
      (t[59] = g),
      (t[60] = h),
      (t[61] = L),
      (t[62] = se),
      (t[63] = C),
      (t[64] = T),
      (t[65] = P),
      (t[66] = A),
      (t[67] = D),
      (t[68] = be))
    : (be = t[68]);
  let Se = be,
    Te;
  t[69] === j
    ? (Te = t[70])
    : ((Te = j ? K(`returnToSetup`) : null), (t[69] = j), (t[70] = Te));
  let R = Te;
  if (f && (P || (I && !N))) {
    let e;
    (t[71] === M.operation
      ? (e = t[72])
      : ((e = Yt(M.operation)), (t[71] = M.operation), (t[72] = e)),
      (R = e));
  } else if (M != null) {
    let e;
    (t[73] === M ? (e = t[74]) : ((e = Ut(M)), (t[73] = M), (t[74] = e)),
      (R = e));
  } else if (L) {
    let e;
    (t[75] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = K(`connectionNeedsAttention`)), (t[75] = e))
      : (e = t[75]),
      (R = e));
  } else if (k instanceof ht && k.retryIssue === `refresh`) {
    let e;
    (t[76] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = K(`settingsUnavailable`)), (t[76] = e))
      : (e = t[76]),
      (R = e));
  } else if (k instanceof ht && k.retryIssue === `missing`) {
    let e;
    (t[77] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = K(`investigation`)), (t[77] = e))
      : (e = t[77]),
      (R = e));
  } else if (k instanceof ht && k.retryIssue === `changed`) {
    let e;
    (t[78] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = K(`environmentChanged`)), (t[78] = e))
      : (e = t[78]),
      (R = e));
  } else if (k instanceof Error && k.message === `conflict`) {
    let e;
    (t[79] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = K(`settingsConflict`)), (t[79] = e))
      : (e = t[79]),
      (R = e));
  } else if (ye) {
    let e;
    (t[80] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = K(`lockedNeedsInvestigation`)), (t[80] = e))
      : (e = t[80]),
      (R = e));
  } else if (k instanceof ht) {
    let e;
    (t[81] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = K(`publishUnconfirmed`)), (t[81] = e))
      : (e = t[81]),
      (R = e));
  } else if (k != null) {
    let e;
    (t[82] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = K(`genericPublishFailed`)), (t[82] = e))
      : (e = t[82]),
      (R = e));
  }
  let z = `publish`;
  C
    ? (z =
        w?.idempotencyKey === b.approval?.idempotencyKey &&
        w?.state === `SUCCEEDED`
          ? `connecting`
          : `publishing`)
    : M?.debugInfo?.state === `SUCCEEDED`
      ? (z = `reconnect`)
      : P
        ? (z = `retry`)
        : F && M?.interruptionReason === `not_found`
          ? (z = `checkAgain`)
          : F && !I
            ? (z = `check`)
            : k != null && (ve != null || !(k instanceof ht))
              ? (z = `retry`)
              : !F &&
                k == null &&
                b.promotedVersionId != null &&
                (z = `republish`);
  let Oe;
  t[83] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Oe = (0, $.jsx)(m, {
        id: `restricted.environmentSetup.result.publishTooltip`,
        defaultMessage: `Publish the saved configuration and environment snapshot so it can run tasks`,
        description: `Tooltip explaining that publishing makes the saved cloud environment configuration and snapshot available for running tasks`,
      })),
      (t[83] = Oe))
    : (Oe = t[83]);
  let B = Oe;
  if (C) {
    let e;
    (t[84] !== b.approval?.idempotencyKey ||
    t[85] !== w?.idempotencyKey ||
    t[86] !== w?.state
      ? ((e =
          w?.idempotencyKey === b.approval?.idempotencyKey &&
          w?.state === `SUCCEEDED`
            ? (0, $.jsx)(_n, {})
            : (0, $.jsx)(m, {
                id: `restricted.environmentSetup.result.publishingTooltip`,
                defaultMessage: `Your environment is being published`,
                description: `Tooltip explaining why the environment publishing action is unavailable while publication is in progress`,
              })),
        (t[84] = b.approval?.idempotencyKey),
        (t[85] = w?.idempotencyKey),
        (t[86] = w?.state),
        (t[87] = e))
      : (e = t[87]),
      (B = e));
  } else if (ce) {
    let e;
    (t[88] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(m, {
          id: `restricted.environmentSetup.result.savingTooltip`,
          defaultMessage: `Wait for your configuration draft to finish saving`,
          description: `Tooltip explaining why environment publication or its status check is unavailable while saving`,
        })),
        (t[88] = e))
      : (e = t[88]),
      (B = e));
  } else if (M != null) {
    let e;
    (t[89] === M
      ? (e = t[90])
      : ((e = (0, $.jsx)(Gt, { error: M })), (t[89] = M), (t[90] = e)),
      (B = e));
  } else if (F) {
    let e;
    (t[91] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(m, {
          id: `restricted.environmentSetup.result.checkStatusTooltip`,
          defaultMessage: `The app stopped waiting for a publishing update. Publishing may still be running. Check its status without starting another publish`,
          description: `Tooltip for Check status, which follows the current cloud environment publishing attempt`,
        })),
        (t[91] = e))
      : (e = t[91]),
      (B = e));
  } else if (ge != null) B = ge;
  else if (L) {
    let e;
    (t[92] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(m, {
          id: `restricted.environmentSetup.result.invalidOidcConnections`,
          defaultMessage: `A connection needs attention · Review connections in Internet access before publishing`,
          description: `Explains where to fix or detach invalid saved outbound identity attachments before publishing an environment`,
        })),
        (t[92] = e))
      : (e = t[92]),
      (B = e));
  } else if (te) {
    let e;
    (t[93] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(m, {
          id: `environmentSetup.review.beforePublishing`,
          defaultMessage: `Open Needs attention above the composer to finish reviewing your configuration`,
          description: `Guidance in the full environment editor when stepped onboarding review remains incomplete`,
        })),
        (t[93] = e))
      : (e = t[93]),
      (B = e));
  } else if (T) {
    let e;
    (t[94] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(m, {
          id: `restricted.environmentSetup.result.saveBeforePublishingTooltip`,
          defaultMessage: `Save your configuration, then publish`,
          description: `Tooltip explaining that configuration changes must be saved before publishing the cloud environment`,
        })),
        (t[94] = e))
      : (e = t[94]),
      (B = e));
  } else if (!ae || y.phase !== `ready`) {
    let e;
    (t[95] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(m, {
          id: `restricted.environmentSetup.result.finishSetupBeforePublishing`,
          defaultMessage: `Environment setup must finish before you can publish`,
          description: `Explains why publishing remains unavailable when configuration is saved but the setup task has not completed`,
        })),
        (t[95] = e))
      : (e = t[95]),
      (B = e));
  }
  let Ae = pn[f && z === `republish` ? `publish` : z],
    je;
  t[96] === Ae
    ? (je = t[97])
    : ((je = (0, $.jsx)(m, { ...Ae })), (t[96] = Ae), (t[97] = je));
  let Ie = je;
  if (f && z === `retry`) {
    let e;
    (t[98] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(m, {
          id: `environmentSetup.footer.retry`,
          defaultMessage: `Retry`,
          description: `Retry the failed environment publication using its existing recovery action`,
        })),
        (t[98] = e))
      : (e = t[98]),
      (Ie = e));
  } else if (f && z === `publishing`) {
    let e;
    (t[99] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(m, {
          id: `environmentSetup.footer.publishing`,
          defaultMessage: `Publishing…`,
          description: `Disabled primary action while environment publication is in progress`,
        })),
        (t[99] = e))
      : (e = t[99]),
      (Ie = e));
  }
  let Le;
  t[100] !== F ||
  t[101] !== x ||
  t[102] !== b ||
  t[103] !== y ||
  t[104] !== ae ||
  t[105] !== g ||
  t[106] !== O ||
  t[107] !== Se ||
  t[108] !== f ||
  t[109] !== L ||
  t[110] !== C ||
  t[111] !== ce ||
  t[112] !== T ||
  t[113] !== M ||
  t[114] !== I ||
  t[115] !== ee ||
  t[116] !== j ||
  t[117] !== Ie ||
  t[118] !== B ||
  t[119] !== ve ||
  t[120] !== N ||
  t[121] !== P ||
  t[122] !== _
    ? ((Le =
        Se && !f
          ? null
          : (0, $.jsx)(yt, {
              sizingLabels: f ? void 0 : Object.entries(pn).map(Rn),
              size: _,
              color: !f && T && !F ? `secondary` : `primary`,
              disabled:
                (f && (Se || (I && !N))) ||
                ce ||
                j ||
                (P
                  ? g || O || !ae
                  : !F && (L || !ae || T || y.phase !== `ready`)),
              loading: C,
              tooltipContent: B,
              onClick: () =>
                ee({
                  configuration: N && !P ? { ...b, approval: void 0 } : b,
                  config: x,
                  retry: ve,
                  failedOperationId: P ? M.operation?.id : void 0,
                }),
              children: (0, $.jsx)(`span`, {
                className: `min-w-0 break-words`,
                children: Ie,
              }),
            })),
      (t[100] = F),
      (t[101] = x),
      (t[102] = b),
      (t[103] = y),
      (t[104] = ae),
      (t[105] = g),
      (t[106] = O),
      (t[107] = Se),
      (t[108] = f),
      (t[109] = L),
      (t[110] = C),
      (t[111] = ce),
      (t[112] = T),
      (t[113] = M),
      (t[114] = I),
      (t[115] = ee),
      (t[116] = j),
      (t[117] = Ie),
      (t[118] = B),
      (t[119] = ve),
      (t[120] = N),
      (t[121] = P),
      (t[122] = _),
      (t[123] = Le))
    : (Le = t[123]);
  let H = Le;
  if (f) {
    let e = a;
    if (C) {
      let r;
      (t[124] === n
        ? (r = t[125])
        : ((r = (0, $.jsx)(hn, { conversationId: n, elapsedOnly: !0 })),
          (t[124] = n),
          (t[125] = r)),
        (e = r));
    } else if (R != null || o != null) {
      let n;
      t[126] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(oe, { className: `text-danger` })), (t[126] = n))
        : (n = t[126]);
      let r;
      (t[127] === I
        ? (r = t[128])
        : ((r = (0, $.jsxs)($.Fragment, {
            children: [
              n,
              I
                ? (0, $.jsx)(m, {
                    id: `environmentSetup.footer.publicationFailed`,
                    defaultMessage: `Couldn’t publish`,
                    description: `Compact footer status for a confirmed failed environment publication`,
                  })
                : (0, $.jsx)(m, {
                    id: `environmentSetup.footer.needsAttention`,
                    defaultMessage: `Needs attention`,
                    description: `Compact footer status when environment settings or publishing status need attention; details appear in the banner above`,
                  }),
            ],
          })),
          (t[127] = I),
          (t[128] = r)),
        (e = r));
    }
    let s = `${b.accountId}:${b.userId}:${b.draftId}`,
      c;
    t[129] !== n || t[130] !== s
      ? ((c = (0, $.jsx)(Bt, { conversationId: n }, s)),
        (t[129] = n),
        (t[130] = s),
        (t[131] = c))
      : (c = t[131]);
    let l = o ?? (C ? null : R),
      u;
    t[132] !== r || t[133] !== i || t[134] !== H || t[135] !== e || t[136] !== l
      ? ((u = (0, $.jsxs)(ln, {
          status: e,
          error: l,
          errorActions: r,
          children: [i, H],
        })),
        (t[132] = r),
        (t[133] = i),
        (t[134] = H),
        (t[135] = e),
        (t[136] = l),
        (t[137] = u))
      : (u = t[137]);
    let d;
    return (
      t[138] !== c || t[139] !== u
        ? ((d = (0, $.jsxs)(`div`, {
            className: `flex min-w-0 flex-col gap-3`,
            children: [c, u],
          })),
          (t[138] = c),
          (t[139] = u),
          (t[140] = d))
        : (d = t[140]),
      d
    );
  }
  if (P) {
    let e;
    t[141] !== r || t[142] !== a
      ? ((e = (0, $.jsxs)($.Fragment, { children: [a, r] })),
        (t[141] = r),
        (t[142] = a),
        (t[143] = e))
      : (e = t[143]);
    let n;
    t[144] !== i || t[145] !== H || t[146] !== e
      ? ((n = (0, $.jsxs)(tn, { secondaryActions: e, children: [i, H] })),
        (t[144] = i),
        (t[145] = H),
        (t[146] = e),
        (t[147] = n))
      : (n = t[147]);
    let o;
    return (
      t[148] !== M.operation || t[149] !== n
        ? ((o = (0, $.jsx)(an, { operation: M.operation, children: n })),
          (t[148] = M.operation),
          (t[149] = n),
          (t[150] = o))
        : (o = t[150]),
      o
    );
  }
  if (R == null && r == null && i == null && a == null && H == null) {
    let e;
    return (
      t[151] === n
        ? (e = t[152])
        : ((e = (0, $.jsx)(Bt, { conversationId: n })),
          (t[151] = n),
          (t[152] = e)),
      e
    );
  }
  let U;
  t[153] !== r || t[154] !== a
    ? ((U = (0, $.jsxs)($.Fragment, { children: [a, r] })),
      (t[153] = r),
      (t[154] = a),
      (t[155] = U))
    : (U = t[155]);
  let Be;
  t[156] !== i || t[157] !== H || t[158] !== U
    ? ((Be = (0, $.jsxs)(tn, { secondaryActions: U, children: [i, H] })),
      (t[156] = i),
      (t[157] = H),
      (t[158] = U),
      (t[159] = Be))
    : (Be = t[159]);
  let Ve = Be,
    He = `${b.accountId}:${b.userId}:${b.draftId}`,
    W;
  t[160] !== n || t[161] !== He
    ? ((W = (0, $.jsx)(Bt, { conversationId: n }, He)),
      (t[160] = n),
      (t[161] = He),
      (t[162] = W))
    : (W = t[162]);
  let G;
  t[163] !== Ve || t[164] !== n || t[165] !== C || t[166] !== R?.content
    ? ((G = C
        ? (0, $.jsx)(hn, { conversationId: n, children: Ve })
        : (0, $.jsx)(en, { message: R?.content, role: `alert`, children: Ve })),
      (t[163] = Ve),
      (t[164] = n),
      (t[165] = C),
      (t[166] = R?.content),
      (t[167] = G))
    : (G = t[167]);
  let Ue;
  return (
    t[168] !== W || t[169] !== G
      ? ((Ue = (0, $.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-2 text-sm select-none`,
          children: [W, G],
        })),
        (t[168] = W),
        (t[169] = G),
        (t[170] = Ue))
      : (Ue = t[170]),
    Ue
  );
}
function Rn(e) {
  let [t, n] = e;
  return (0, $.jsx)(m, { ...n }, t);
}
function zn(e) {
  return e === `name` || e === `access`;
}
var Bn, $;
function Vn() {
  return (Vn = e(() => {
    ((Bn = j()),
      O(),
      Ye(),
      h(),
      _(),
      F(),
      Ct(),
      dt(),
      pt(),
      Je(),
      Et(),
      z(),
      He(),
      Ht(),
      _t(),
      Wt(),
      Jt(),
      cn(),
      $t(),
      fn(),
      wn(),
      rn(),
      mn(),
      Mn(),
      bn(),
      Xe(),
      Ae(),
      In(),
      vt(),
      ($ = D()));
  }))();
}
export {
  Nn as a,
  K as c,
  Ct as d,
  Pn as i,
  Et as l,
  Vn as n,
  Dt as o,
  In as r,
  Mt as s,
  Ln as t,
  yt as u,
};
//# sourceMappingURL=publish-actions-7e79edf04c4f.js.map
