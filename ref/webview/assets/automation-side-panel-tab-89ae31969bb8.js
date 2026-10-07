import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $O as n,
  $yt as r,
  B7t as i,
  Bx as a,
  COt as o,
  D$ as s,
  DO as c,
  Dk as l,
  Dqt as u,
  EOt as d,
  EU as f,
  Ejt as p,
  FE as m,
  FU as h,
  Gct as g,
  HMt as _,
  IE as v,
  IO as ee,
  KNt as y,
  LO as te,
  ME as b,
  MO as x,
  Nin as S,
  OOt as ne,
  Oin as C,
  P$ as re,
  PE as w,
  QT as ie,
  Rin as ae,
  SO as oe,
  TO as se,
  UPt as ce,
  Uyt as le,
  WMt as ue,
  Wct as de,
  XT as fe,
  YPt as pe,
  ZO as me,
  ZRt as he,
  _7t as ge,
  _E as _e,
  _Yt as ve,
  cD as ye,
  cfn as be,
  ck as xe,
  dO as Se,
  eln as Ce,
  f7t as we,
  fk as Te,
  g7t as Ee,
  gO as De,
  gYt as Oe,
  k$ as ke,
  kAt as T,
  kjt as Ae,
  m7t as je,
  mE as Me,
  mO as Ne,
  ndn as Pe,
  nzt as Fe,
  ok as Ie,
  pO as Le,
  sfn as E,
  tD as Re,
  tdn as ze,
  uO as Be,
  vO as Ve,
  vYt as D,
  vk as He,
  vtt as Ue,
  wO as We,
  wk as Ge,
  x6 as O,
  xO as Ke,
  y7t as k,
  yO as qe,
  zx as A,
} from "./app-shared-122c56612a72.js";
import {
  Bsn as Je,
  Bv as Ye,
  Ew as Xe,
  FBt as j,
  Gin as M,
  HPn as N,
  IL as P,
  KPn as Ze,
  LL as Qe,
  NBt as $e,
  Tw as et,
  Uin as F,
  Vsn as I,
  Vv as L,
  Win as R,
  a2t as z,
  ban as tt,
  bzt as nt,
  dl as rt,
  gan as B,
  i6 as V,
  iFn as H,
  lgn as it,
  nZt as at,
  o2t as ot,
  r6 as U,
  tZt as W,
  ugn as st,
  ul as ct,
  vsn as G,
  xsn as lt,
  xzt as ut,
} from "./app-initial-69cd8dbddec5.js";
import { n as dt, t as K } from "./elicitation-events-c23f450365f5.js";
import { i as q, r as ft } from "./cloud-automation-actions-8aae5021e104.js";
import {
  n as pt,
  t as mt,
} from "./automation-delete-confirmation-dialog-5d587f3c39c0.js";
import { a as J, i as ht } from "./automation-dialog-a1fe1c940cf2.js";
import { i as gt, r as _t } from "./automation-detail-panel-1f14031f0700.js";
import { n as vt, t as yt } from "./automation-submit-tooltip-4d66166fa78a.js";
import {
  n as bt,
  t as xt,
} from "./cloud-automation-detail-panel-5492be2bb747.js";
import { a as St } from "./detail-panel-1c999729a9a5.js";
import {
  n as Ct,
  t as Y,
} from "./site-automation-create-panel-d8596f6986ae.js";
function wt(e) {
  let t = (0, At.c)(171),
    {
      automation: i,
      draftInstanceId: l,
      models: d,
      renderSlots: f,
      session: p,
      onClose: m,
      onNameChange: g,
      onSaved: _,
    } = e,
    v = f === void 0 ? a : f,
    y = je(s),
    x = ae(),
    C = ve(),
    re = k(r),
    w = k(Fe),
    ie = ue(`3350594700`),
    ce = k(et),
    le;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((le = { hostId: u, cwd: null }), (t[0] = le))
    : (le = t[0]);
  let me = ut(le),
    he = se({ defaultModel: ce, models: d, modelSettings: me }),
    ge;
  t[1] !== i ||
  t[2] !== ce ||
  t[3] !== d ||
  t[4] !== y.value ||
  t[5] !== p.seed ||
  t[6] !== p.type
    ? ((ge =
        p.type === `proposal`
          ? qe({
              defaultModel: ce,
              seed: p.seed,
              targetAutomation: i,
              models: d,
            })
          : i == null
            ? { ...Be, targetThreadId: ke(y.value) }
            : Ve(i, d, ce)),
      (t[1] = i),
      (t[2] = ce),
      (t[3] = d),
      (t[4] = y.value),
      (t[5] = p.seed),
      (t[6] = p.type),
      (t[7] = ge))
    : (ge = t[7]);
  let _e = ge,
    ye = _e.pluginTemplateId != null && !ie,
    be;
  t[8] === ye
    ? (be = t[9])
    : ((be = { enabled: ye }), (t[8] = ye), (t[9] = be));
  let { availablePlugins: xe, installedPlugins: Ce } = h(u, void 0, be),
    we;
  t[10] !== xe || t[11] !== Ce
    ? ((we = (0, jt.default)([...xe, ...Ce], Ot).map(Ie)),
      (t[10] = xe),
      (t[11] = Ce),
      (t[12] = we))
    : (we = t[12]);
  let Oe = we,
    T;
  t[13] === p ? (T = t[14]) : ((T = Qe(p)), (t[13] = p), (t[14] = T));
  let Ae;
  t[15] !== l || t[16] !== _e || t[17] !== T
    ? ((Ae = { draftInstanceId: l, initialDraft: _e, sessionKey: T }),
      (t[15] = l),
      (t[16] = _e),
      (t[17] = T),
      (t[18] = Ae))
    : (Ae = t[18]);
  let E = Ee(Pt, Ae),
    Re = k(E.draft$),
    ze;
  t[19] !== i || t[20] !== Oe || t[21] !== y || t[22] !== ie
    ? ((ze = async (e) => {
        if (!ie) return Oe;
        if (e.kind !== `cron`) return;
        let t = null;
        `pluginTemplateId` in e
          ? (t = e.pluginTemplateId ?? null)
          : `id` in e && i?.kind === `cron` && (t = i.pluginTemplateId);
        let n =
            `projectId` in e
              ? y.get(lt).find((t) => {
                  let { projectId: n } = t;
                  return n === e.projectId;
                })
              : null,
          r = n?.projectKind === `local` ? Je(n) : [],
          a = await y.query
            .getOrFetch(Ye, {
              hostId: u,
              pluginTemplateId: t,
              roots: `cwds` in e ? e.cwds : r,
            })
            .catch(Dt);
        return a == null ? void 0 : [a];
      }),
      (t[19] = i),
      (t[20] = Oe),
      (t[21] = y),
      (t[22] = ie),
      (t[23] = ze))
    : (ze = t[23]);
  let D = ze,
    Ue = k(E.hasUserEdited$),
    [O, A] = (0, Mt.useState)(null),
    [Xe, j] = (0, Mt.useState)(!1),
    M = Se({ draft: Re, modelSettings: he }),
    N = te({ draft: M, serverConversationId: re }),
    P = (e) => {
      let t = Se({ draft: y.get(E.draft$), modelSettings: he }),
        n = typeof e == `function` ? e(t) : e;
      n !== t && (y.set(E.hasUserEdited$, !0), y.set(E.draft$, n));
    },
    Ze = k(lt),
    { trimmedName: $e, trimmedPrompt: F, canSave: I } = c(N),
    L = ee(N),
    R =
      M.id != null && I && L != null && M.status !== `DELETED`
        ? oe({ draft: N, name: $e, prompt: F, status: M.status, rrule: L })
        : null,
    z = ot(R, 600),
    tt;
  t[24] !== O || t[25] !== R
    ? ((tt = R != null && Le(O, R)), (t[24] = O), (t[25] = R), (t[26] = tt))
    : (tt = t[26]);
  let nt = tt,
    rt;
  t[27] !== C || t[28] !== A
    ? ((rt = (e) => {
        (C.setQueryData(o(`list-automations`), (t) =>
          t == null
            ? { items: [e] }
            : {
                ...t,
                items: t.items.some((t) => t.id === e.id)
                  ? t.items.map((t) => (t.id === e.id ? e : t))
                  : [...t.items, e],
              },
        ),
          C.invalidateQueries({ queryKey: o(`list-automations`) }),
          A(null));
      }),
      (t[27] = C),
      (t[28] = A),
      (t[29] = rt))
    : (rt = t[29]);
  let B = rt,
    V;
  t[30] !== B ||
  t[31] !== D ||
  t[32] !== _ ||
  t[33] !== w ||
  t[34] !== y ||
  t[35] !== p.seed ||
  t[36] !== p.type
    ? ((V = (e) => {
        let { item: t } = e;
        (D(t).then((e) =>
          n(
            w,
            {
              action: Te.CODEX_AUTOMATION_ACTION_CREATED,
              source: Ge.CODEX_AUTOMATION_SOURCE_SUGGESTED_CARD,
              success: !0,
            },
            t,
            e,
          ),
        ),
          B(t),
          p.type === `proposal` &&
            y.set(Ne, {
              directiveKey: p.seed.directiveKey,
              automationId: t.id,
            }),
          _(t));
      }),
      (t[30] = B),
      (t[31] = D),
      (t[32] = _),
      (t[33] = w),
      (t[34] = y),
      (t[35] = p.seed),
      (t[36] = p.type),
      (t[37] = V))
    : (V = t[37]);
  let H;
  t[38] !== D || t[39] !== x || t[40] !== w || t[41] !== y
    ? ((H = (e, t) => {
        (D(t).then((e) =>
          n(
            w,
            {
              action: Te.CODEX_AUTOMATION_ACTION_CREATED,
              source: Ge.CODEX_AUTOMATION_SOURCE_SUGGESTED_CARD,
              success: !1,
              failureReason: He.CODEX_AUTOMATION_FAILURE_REASON_HOST_ERROR,
            },
            t,
            e,
          ),
        ),
          kt(y, x, e.message));
      }),
      (t[38] = D),
      (t[39] = x),
      (t[40] = w),
      (t[41] = y),
      (t[42] = H))
    : (H = t[42]);
  let it;
  t[43] !== V || t[44] !== H
    ? ((it = { onSuccess: V, onError: H }),
      (t[43] = V),
      (t[44] = H),
      (t[45] = it))
    : (it = t[45]);
  let at = ne(`automation-create`, it),
    U;
  t[46] !== B ||
  t[47] !== D ||
  t[48] !== _ ||
  t[49] !== w ||
  t[50] !== y ||
  t[51] !== p.seed ||
  t[52] !== p.type
    ? ((U = (e) => {
        let { item: t } = e;
        (D(t).then((e) =>
          n(
            w,
            {
              action: Te.CODEX_AUTOMATION_ACTION_UPDATED,
              source: Ge.CODEX_AUTOMATION_SOURCE_SUGGESTED_CARD,
              success: !0,
            },
            t,
            e,
          ),
        ),
          B(t),
          p.type === `proposal` &&
            (y.set(Ne, {
              directiveKey: p.seed.directiveKey,
              automationId: t.id,
            }),
            _(t)));
      }),
      (t[46] = B),
      (t[47] = D),
      (t[48] = _),
      (t[49] = w),
      (t[50] = y),
      (t[51] = p.seed),
      (t[52] = p.type),
      (t[53] = U))
    : (U = t[53]);
  let W;
  t[54] !== i ||
  t[55] !== D ||
  t[56] !== x ||
  t[57] !== w ||
  t[58] !== y ||
  t[59] !== A
    ? ((W = (e, t) => {
        (A(t),
          D(t).then((r) =>
            n(
              w,
              {
                action: Te.CODEX_AUTOMATION_ACTION_UPDATED,
                source: Ge.CODEX_AUTOMATION_SOURCE_SUGGESTED_CARD,
                success: !1,
                failureReason:
                  e.message ===
                  `Automation does not exist in the app and could not be updated. It may have been deleted manually by the user.`
                    ? He.CODEX_AUTOMATION_FAILURE_REASON_MISSING_AUTOMATION
                    : He.CODEX_AUTOMATION_FAILURE_REASON_HOST_ERROR,
              },
              t,
              r,
              i,
            ),
          ),
          kt(y, x, e.message));
      }),
      (t[54] = i),
      (t[55] = D),
      (t[56] = x),
      (t[57] = w),
      (t[58] = y),
      (t[59] = A),
      (t[60] = W))
    : (W = t[60]);
  let st;
  t[61] !== U || t[62] !== W
    ? ((st = { onSuccess: U, onError: W }),
      (t[61] = U),
      (t[62] = W),
      (t[63] = st))
    : (st = t[63]);
  let G = ne(`automation-update`, st),
    K;
  t[64] !== x || t[65] !== m || t[66] !== C || t[67] !== y || t[68] !== j
    ? ((K = (e, t) => {
        let { id: n } = t;
        if ((j(!1), !e.success)) {
          y.get(pe).danger(
            x.formatMessage({
              id: `inbox.automations.deleteError`,
              defaultMessage: `Could not delete scheduled task`,
              description: `Toast title when deleting a scheduled task fails`,
            }),
            { errorAnalytics: { toastId: `inbox.automations.deleteError` } },
          );
          return;
        }
        (m(),
          C.setQueryData(o(`list-automations`), (e) =>
            e == null ? e : { ...e, items: e.items.filter((e) => e.id !== n) },
          ),
          C.invalidateQueries({ queryKey: o(`list-automations`) }));
      }),
      (t[64] = x),
      (t[65] = m),
      (t[66] = C),
      (t[67] = y),
      (t[68] = j),
      (t[69] = K))
    : (K = t[69]);
  let q;
  t[70] !== x || t[71] !== y || t[72] !== j
    ? ((q = (e) => {
        (j(!1),
          y.get(pe).danger(
            x.formatMessage({
              id: `inbox.automations.deleteError`,
              defaultMessage: `Could not delete scheduled task`,
              description: `Toast title when deleting a scheduled task fails`,
            }),
            {
              errorAnalytics: { toastId: `inbox.automations.deleteError` },
              description: e.message,
            },
          ));
      }),
      (t[70] = x),
      (t[71] = y),
      (t[72] = j),
      (t[73] = q))
    : (q = t[73]);
  let pt;
  t[74] !== K || t[75] !== q
    ? ((pt = { onSuccess: K, onError: q }),
      (t[74] = K),
      (t[75] = q),
      (t[76] = pt))
    : (pt = t[76]);
  let J = ne(`automation-delete`, pt),
    gt,
    vt;
  (t[77] !== i ||
  t[78] !== z ||
  t[79] !== O ||
  t[80] !== Ue ||
  t[81] !== p.type ||
  t[82] !== G
    ? ((gt = () => {
        p.type !== `persisted` ||
          !Ue ||
          i == null ||
          z == null ||
          G.isPending ||
          We(i, z) ||
          Le(O, z) ||
          G.mutate(z);
      }),
      (vt = [i, z, O, Ue, p.type, G, G.isPending]),
      (t[77] = i),
      (t[78] = z),
      (t[79] = O),
      (t[80] = Ue),
      (t[81] = p.type),
      (t[82] = G),
      (t[83] = gt),
      (t[84] = vt))
    : ((gt = t[83]), (vt = t[84])),
    (0, Mt.useEffect)(gt, vt));
  let bt;
  t[85] !== I ||
  t[86] !== at ||
  t[87] !== N ||
  t[88] !== L ||
  t[89] !== y ||
  t[90] !== p.seed ||
  t[91] !== p.type ||
  t[92] !== $e ||
  t[93] !== F ||
  t[94] !== G ||
  t[95] !== R
    ? ((bt = (e) => {
        if ((e.preventDefault(), p.type === `proposal` && I && L != null)) {
          if (
            (p.seed.elicitation != null && dt(y, p.seed.elicitation, `accept`),
            R != null)
          ) {
            G.mutate(R);
            return;
          }
          at.mutate(De({ draft: N, name: $e, prompt: F, rrule: L }));
        }
      }),
      (t[85] = I),
      (t[86] = at),
      (t[87] = N),
      (t[88] = L),
      (t[89] = y),
      (t[90] = p.seed),
      (t[91] = p.type),
      (t[92] = $e),
      (t[93] = F),
      (t[94] = G),
      (t[95] = R),
      (t[96] = bt))
    : (bt = t[96]);
  let xt = bt,
    St;
  t[97] !== A || t[98] !== G || t[99] !== R
    ? ((St = () => {
        R == null || G.isPending || (A(null), G.mutate(R));
      }),
      (t[97] = A),
      (t[98] = G),
      (t[99] = R),
      (t[100] = St))
    : (St = t[100]);
  let Ct = St,
    Y = at.isPending || G.isPending,
    wt;
  t[101] !== I || t[102] !== N
    ? ((wt = I ? null : (0, X.jsx)(yt, { draft: N })),
      (t[101] = I),
      (t[102] = N),
      (t[103] = wt))
    : (wt = t[103]);
  let Z = wt,
    Ft;
  if (
    t[104] !== i ||
    t[105] !== I ||
    t[106] !== J ||
    t[107] !== M ||
    t[108] !== xt ||
    t[109] !== nt ||
    t[110] !== Xe ||
    t[111] !== Y ||
    t[112] !== m ||
    t[113] !== g ||
    t[114] !== v ||
    t[115] !== Ze ||
    t[116] !== Ct ||
    t[117] !== p.automationId ||
    t[118] !== p.targetAutomationId ||
    t[119] !== p.type ||
    t[120] !== P ||
    t[121] !== j ||
    t[122] !== Z ||
    t[123] !== G
  ) {
    let e;
    t[125] !== g || t[126] !== P
      ? ((e = (e) => {
          (P((t) => ({ ...t, name: e })), g(e));
        }),
        (t[125] = g),
        (t[126] = P),
        (t[127] = e))
      : (e = t[127]);
    let n;
    t[128] !== M.name || t[129] !== e
      ? ((n = (0, X.jsx)(ht, {
          id: `${Nt}-title`,
          value: M.name,
          onChange: e,
        })),
        (t[128] = M.name),
        (t[129] = e),
        (t[130] = n))
      : (n = t[130]);
    let r;
    t[131] !== i ||
    t[132] !== J ||
    t[133] !== M.status ||
    t[134] !== Y ||
    t[135] !== p.type ||
    t[136] !== P ||
    t[137] !== j ||
    t[138] !== G
      ? ((r =
          p.type === `persisted` && i != null
            ? (0, X.jsx)(ft, {
                deleteAction: {
                  disabled: J.isPending || Y,
                  onSelect: () => {
                    j(!0);
                  },
                },
                isPaused: M.status === `PAUSED`,
                pauseAction: {
                  disabled: J.isPending || Y,
                  onSelect: () => {
                    (P(Et), G.mutate(Ke(i, `PAUSED`)));
                  },
                },
                pauseResumeInMenu: !0,
                resumeAction: {
                  disabled: J.isPending || Y,
                  onSelect: () => {
                    (P(Tt), G.mutate(Ke(i, `ACTIVE`)));
                  },
                },
              })
            : null),
        (t[131] = i),
        (t[132] = J),
        (t[133] = M.status),
        (t[134] = Y),
        (t[135] = p.type),
        (t[136] = P),
        (t[137] = j),
        (t[138] = G),
        (t[139] = r))
      : (r = t[139]);
    let a;
    t[140] !== n || t[141] !== r
      ? ((a = (0, X.jsxs)(`div`, {
          className: `flex items-center gap-2`,
          children: [n, r],
        })),
        (t[140] = n),
        (t[141] = r),
        (t[142] = a))
      : (a = t[142]);
    let o;
    t[143] !== M || t[144] !== xt || t[145] !== Ze || t[146] !== P
      ? ((o = (0, X.jsx)(_t, {
          draft: M,
          formId: `${Nt}-prompt`,
          setDraft: P,
          resolvedProjects: Ze,
          onSubmit: xt,
        })),
        (t[143] = M),
        (t[144] = xt),
        (t[145] = Ze),
        (t[146] = P),
        (t[147] = o))
      : (o = t[147]);
    let s;
    t[148] !== a || t[149] !== o
      ? ((s = (0, X.jsx)(`div`, {
          className: `min-h-0 flex-1 overflow-y-auto`,
          children: (0, X.jsxs)(`div`, {
            className: `flex min-h-0 flex-col gap-6 p-panel`,
            children: [a, o],
          }),
        })),
        (t[148] = a),
        (t[149] = o),
        (t[150] = s))
      : (s = t[150]);
    let c;
    t[151] !== I ||
    t[152] !== nt ||
    t[153] !== Y ||
    t[154] !== m ||
    t[155] !== Ct ||
    t[156] !== p.automationId ||
    t[157] !== p.targetAutomationId ||
    t[158] !== p.type ||
    t[159] !== Z ||
    t[160] !== G.isPending
      ? ((c = (0, X.jsx)(`div`, {
          className: `flex shrink-0 items-center justify-end gap-2 border-t border-default p-panel`,
          children:
            p.type === `proposal`
              ? (0, X.jsxs)(X.Fragment, {
                  children: [
                    (0, X.jsx)(b, {
                      color: `ghost`,
                      size: `toolbar`,
                      onClick: m,
                      children: (0, X.jsx)(S, {
                        id: `automation.sidePanel.cancel`,
                        defaultMessage: `Cancel`,
                        description: `Cancel button label for the scheduled task editor`,
                      }),
                    }),
                    (0, X.jsx)(fe, {
                      delayOpen: !0,
                      disabled: Z == null,
                      tooltipContent: Z,
                      children: (0, X.jsx)(`span`, {
                        className: `inline-flex`,
                        children: (0, X.jsx)(b, {
                          className: I ? void 0 : `pointer-events-none`,
                          color: `outline`,
                          disabled: !I,
                          form: `${Nt}-prompt`,
                          loading: Y,
                          size: `toolbar`,
                          type: `submit`,
                          children:
                            p.targetAutomationId == null
                              ? (0, X.jsx)(S, {
                                  id: `automation.sidePanel.createSuggestion`,
                                  defaultMessage: `Create scheduled task`,
                                  description: `Button label for accepting a suggested scheduled task`,
                                })
                              : (0, X.jsx)(S, {
                                  id: `automation.sidePanel.applySuggestion`,
                                  defaultMessage: `Apply changes`,
                                  description: `Button label for accepting a suggested scheduled task update`,
                                }),
                        }),
                      }),
                    }),
                  ],
                })
              : (0, X.jsxs)(X.Fragment, {
                  children: [
                    nt
                      ? (0, X.jsx)(b, {
                          color: `outline`,
                          loading: G.isPending,
                          size: `toolbar`,
                          onClick: Ct,
                          children: (0, X.jsx)(S, {
                            id: `automation.sidePanel.retrySave`,
                            defaultMessage: `Retry save`,
                            description: `Button label for retrying a failed scheduled task save`,
                          }),
                        })
                      : null,
                    (0, X.jsxs)(b, {
                      color: `outline`,
                      size: `toolbar`,
                      onClick: () => {
                        Pe.dispatchHostMessage({
                          type: `navigate-to-route`,
                          path: `/automations?automationId=${p.automationId}`,
                        });
                      },
                      children: [
                        (0, X.jsx)(S, {
                          id: `automation.sidePanel.openScheduledTask`,
                          defaultMessage: `Open settings`,
                          description: `Button label for opening scheduled task settings from the task side panel`,
                        }),
                        (0, X.jsx)(Me, {
                          "aria-hidden": !1,
                          legacyIcon: ct,
                          asset16: de,
                          legacyClassName: `icon-2xs`,
                        }),
                      ],
                    }),
                  ],
                }),
        })),
        (t[151] = I),
        (t[152] = nt),
        (t[153] = Y),
        (t[154] = m),
        (t[155] = Ct),
        (t[156] = p.automationId),
        (t[157] = p.targetAutomationId),
        (t[158] = p.type),
        (t[159] = Z),
        (t[160] = G.isPending),
        (t[161] = c))
      : (c = t[161]);
    let l;
    t[162] !== i || t[163] !== J || t[164] !== Xe || t[165] !== j
      ? ((l =
          i == null
            ? null
            : (0, X.jsx)(mt, {
                isPending: J.isPending,
                name: i.name,
                open: Xe,
                onCancel: () => {
                  j(!1);
                },
                onConfirm: () => {
                  J.mutate({ id: i.id });
                },
              })),
        (t[162] = i),
        (t[163] = J),
        (t[164] = Xe),
        (t[165] = j),
        (t[166] = l))
      : (l = t[166]);
    let u;
    (t[167] !== s || t[168] !== c || t[169] !== l
      ? ((u = (0, X.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col bg-surface`,
          children: [s, c, l],
        })),
        (t[167] = s),
        (t[168] = c),
        (t[169] = l),
        (t[170] = u))
      : (u = t[170]),
      (Ft = v({ headerRows: [], content: u })),
      (t[104] = i),
      (t[105] = I),
      (t[106] = J),
      (t[107] = M),
      (t[108] = xt),
      (t[109] = nt),
      (t[110] = Xe),
      (t[111] = Y),
      (t[112] = m),
      (t[113] = g),
      (t[114] = v),
      (t[115] = Ze),
      (t[116] = Ct),
      (t[117] = p.automationId),
      (t[118] = p.targetAutomationId),
      (t[119] = p.type),
      (t[120] = P),
      (t[121] = j),
      (t[122] = Z),
      (t[123] = G),
      (t[124] = Ft));
  } else Ft = t[124];
  return Ft;
}
function Tt(e) {
  return { ...e, status: `ACTIVE` };
}
function Et(e) {
  return { ...e, status: `PAUSED` };
}
function Dt() {
  return null;
}
function Ot(e) {
  let { plugin: t } = e;
  return t.id;
}
function kt(e, t, n) {
  e.get(pe).danger(
    t.formatMessage({
      id: `inbox.automations.saveError`,
      defaultMessage: `Could not save scheduled task`,
      description: `Toast title when saving a scheduled task fails`,
    }),
    {
      errorAnalytics: { toastId: `inbox.automations.saveError` },
      description: n,
    },
  );
}
var At, jt, Mt, X, Nt, Pt;
function Z() {
  return (Z = e(() => {
    ((At = E()),
      l(),
      g(),
      Oe(),
      (jt = t(T(), 1)),
      we(),
      D(),
      (Mt = be()),
      C(),
      xe(),
      L(),
      K(),
      A(),
      gt(),
      x(),
      w(),
      _e(),
      ce(),
      ie(),
      nt(),
      rt(),
      ze(),
      f(),
      he(),
      I(),
      Xe(),
      re(),
      le(),
      J(),
      y(),
      G(),
      _(),
      z(),
      d(),
      q(),
      pt(),
      me(),
      vt(),
      (X = Ce()),
      (Nt = `automation-side-panel-form`),
      (Pt = i(
        s,
        ({ initialDraft: e }, { signal: t }) => ({
          draft$: t(e),
          hasUserEdited$: t(!1),
        }),
        { excludeFieldsFromKey: [`initialDraft`] },
      )));
  }))();
}
function Ft(e) {
  let t = (0, Q.c)(8);
  if (e.request.type === `site`) {
    let n;
    return (
      t[0] !== e.renderSlots ||
      t[1] !== e.request.proposal ||
      t[2] !== e.setTabState ||
      t[3] !== e.tabId ||
      t[4] !== e.tabState
        ? ((n = (0, $.jsx)(Y, {
            proposal: e.request.proposal,
            renderSlots: e.renderSlots,
            tabId: e.tabId,
            tabState: e.tabState,
            setTabState: e.setTabState,
          })),
          (t[0] = e.renderSlots),
          (t[1] = e.request.proposal),
          (t[2] = e.setTabState),
          (t[3] = e.tabId),
          (t[4] = e.tabState),
          (t[5] = n))
        : (n = t[5]),
      n
    );
  }
  let n;
  return (
    t[6] === e
      ? (n = t[7])
      : ((n = (0, $.jsx)(It, { ...e, request: e.request })),
        (t[6] = e),
        (t[7] = n)),
    n
  );
}
function It(e) {
  let t = (0, Q.c)(32),
    { renderSlots: n, request: r, setTabState: i, tabId: a, tabState: o } = e,
    c = je(s),
    l = k(st),
    { data: u, isLoading: d } = j(),
    f;
  t[0] !== r || t[1] !== o.savedAutomationId
    ? ((f = P({ request: r, savedAutomationId: o.savedAutomationId })),
      (t[0] = r),
      (t[1] = o.savedAutomationId),
      (t[2] = f))
    : (f = t[2]);
  let p = f,
    m = p.type === `persisted` ? p.automationId : p.targetAutomationId,
    h;
  t[3] !== l || t[4] !== m
    ? ((h = m == null ? null : (l.data?.items.find((e) => e.id === m) ?? null)),
      (t[3] = l),
      (t[4] = m),
      (t[5] = h))
    : (h = t[5]);
  let g = h,
    _;
  t[6] !== c || t[7] !== a
    ? ((_ = () => {
        tt.closeTab(c, a);
      }),
      (t[6] = c),
      (t[7] = a),
      (t[8] = _))
    : (_ = t[8]);
  let v = _;
  if (
    (m != null && g == null && (l.isLoading || l.isFetching)) ||
    (u == null && d)
  ) {
    let e;
    if (t[9] !== n) {
      let r;
      (t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((r = (0, $.jsx)(Rt, {})), (t[11] = r))
        : (r = t[11]),
        (e = n({ headerRows: [], content: r })),
        (t[9] = n),
        (t[10] = e));
    } else e = t[10];
    return e;
  }
  if (m != null && g == null) {
    let e;
    return (
      t[12] !== n || t[13] !== a || t[14] !== m
        ? ((e = (0, $.jsx)(Lt, { automationId: m, renderSlots: n, tabId: a })),
          (t[12] = n),
          (t[13] = a),
          (t[14] = m),
          (t[15] = e))
        : (e = t[15]),
      e
    );
  }
  let ee;
  t[16] !== c || t[17] !== a
    ? ((ee = (e) => {
        let t = e.trim();
        t.length !== 0 && tt.updateTab(c, a, { title: t, tooltip: t });
      }),
      (t[16] = c),
      (t[17] = a),
      (t[18] = ee))
    : (ee = t[18]);
  let y = ee,
    te =
      p.type === `persisted`
        ? `persisted:${p.automationId}`
        : `proposal:${p.seed.directiveKey}`,
    b = u?.models,
    x;
  t[19] !== i || t[20] !== y
    ? ((x = (e) => {
        (i((t) => ({ ...t, savedAutomationId: e.id })), y(e.name));
      }),
      (t[19] = i),
      (t[20] = y),
      (t[21] = x))
    : (x = t[21]);
  let S;
  return (
    t[22] !== g ||
    t[23] !== v ||
    t[24] !== n ||
    t[25] !== p ||
    t[26] !== te ||
    t[27] !== b ||
    t[28] !== x ||
    t[29] !== o.draftInstanceId ||
    t[30] !== y
      ? ((S = (0, $.jsx)(
          wt,
          {
            automation: g,
            draftInstanceId: o.draftInstanceId,
            models: b,
            renderSlots: n,
            session: p,
            onClose: v,
            onNameChange: y,
            onSaved: x,
          },
          te,
        )),
        (t[22] = g),
        (t[23] = v),
        (t[24] = n),
        (t[25] = p),
        (t[26] = te),
        (t[27] = b),
        (t[28] = x),
        (t[29] = o.draftInstanceId),
        (t[30] = y),
        (t[31] = S))
      : (S = t[31]),
    S
  );
}
function Lt(e) {
  let t = (0, Q.c)(26),
    { automationId: n, renderSlots: r, tabId: i } = e,
    a = je(s),
    o = (0, Vt.useRef)(null),
    c,
    l;
  (t[0] !== a || t[1] !== i
    ? ((c = () => {
        let e = R(a, i);
        if (e == null) return;
        let t = F(e),
          n = a.get(t.tabById$, i);
        if (n == null) return;
        let r = () => o.current?.requestClose() ?? !0;
        t.updateTab(a, i, { onBeforeClose: r });
        let s = St(
          () => {
            t.isCurrentTabInstance(a, n) &&
              a.get(t.activeTab$)?.tabId === i &&
              a.get(e === `right` ? Ze : N) &&
              t.closeTab(a, i);
          },
          document.querySelector(`[data-app-shell-main-content-layout]`),
          `click`,
        );
        return () => {
          (s?.(),
            a.get(t.tabById$, i)?.onBeforeClose === r &&
              t.updateTab(a, i, { onBeforeClose: n.onBeforeClose }));
        };
      }),
      (l = [a, i]),
      (t[0] = a),
      (t[1] = i),
      (t[2] = c),
      (t[3] = l))
    : ((c = t[2]), (l = t[3])),
    (0, Vt.useEffect)(c, l));
  let {
    data: u,
    error: d,
    isFetching: f,
    isLoading: p,
    refetch: m,
  } = ge(Re, n);
  if (u == null && (p || f)) {
    let e;
    if (t[4] !== r) {
      let n;
      (t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(Rt, {})), (t[6] = n))
        : (n = t[6]),
        (e = r({ headerRows: [], content: n })),
        (t[4] = r),
        (t[5] = e));
    } else e = t[5];
    return e;
  }
  if (u == null && d != null && !(d instanceof Ae && d.status === 404)) {
    let e;
    if (t[7] !== m || t[8] !== r) {
      let n, i;
      t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(S, {
            id: `inbox.automations.cloud.loadError`,
            defaultMessage: `Cloud scheduled tasks could not be loaded`,
            description: `Error shown when cloud scheduled tasks fail to load`,
          })),
          (i = (0, $.jsx)(S, {
            id: `inbox.automations.cloud.loadError.retry`,
            defaultMessage: `Try again`,
            description: `Button to retry loading cloud scheduled tasks`,
          })),
          (t[10] = n),
          (t[11] = i))
        : ((n = t[10]), (i = t[11]));
      let a;
      (t[12] === m
        ? (a = t[13])
        : ((a = (0, $.jsx)(`div`, {
            className: `flex h-full min-h-0 flex-col bg-surface p-panel`,
            children: (0, $.jsx)(W, {
              content: n,
              primaryCtaText: i,
              type: `error`,
              onPrimaryCtaClick: () => {
                m();
              },
            }),
          })),
          (t[12] = m),
          (t[13] = a)),
        (e = r({ headerRows: [], content: a })),
        (t[7] = m),
        (t[8] = r),
        (t[9] = e));
    } else e = t[9];
    return e;
  }
  if (u == null) {
    let e;
    if (t[14] !== r) {
      let n;
      (t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(zt, {})), (t[16] = n))
        : (n = t[16]),
        (e = r({ headerRows: [], content: n })),
        (t[14] = r),
        (t[15] = e));
    } else e = t[15];
    return e;
  }
  let h, g;
  t[17] !== a || t[18] !== i
    ? ((h = () => {
        let e = R(a, i);
        e != null && F(e).closeTab(a, i);
      }),
      (g = (e) => {
        let t = R(a, i);
        t != null && F(t).updateTab(a, i, { title: e.title, tooltip: e.title });
      }),
      (t[17] = a),
      (t[18] = i),
      (t[19] = h),
      (t[20] = g))
    : ((h = t[19]), (g = t[20]));
  let _;
  return (
    t[21] !== u || t[22] !== r || t[23] !== h || t[24] !== g
      ? ((_ = (0, $.jsx)(xt, {
          ref: o,
          item: u,
          showCloseButton: !1,
          renderSlots: r,
          onClose: h,
          onSaved: g,
        })),
        (t[21] = u),
        (t[22] = r),
        (t[23] = h),
        (t[24] = g),
        (t[25] = _))
      : (_ = t[25]),
    _
  );
}
function Rt() {
  let e = (0, Q.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(`div`, {
          className: `flex h-full min-h-0 items-center justify-center bg-surface p-panel text-codex-description`,
          children: (0, $.jsx)(m, { className: `icon-sm` }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function zt() {
  let e = (0, Q.c)(3),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, $.jsx)(`span`, {
        className: `flex size-10 items-center justify-center rounded-lg bg-surface-secondary/92 text-secondary`,
        children: (0, $.jsx)(U, { className: `icon-sm` }),
      })),
      (e[0] = t))
    : (t = e[0]);
  let n;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, $.jsx)(`div`, {
        className: `text-lg text-default`,
        children: (0, $.jsx)(S, {
          id: `automation.sidePanel.missingTitleUnavailable`,
          defaultMessage: `Scheduled task unavailable`,
          description: `Title shown when a scheduled task side panel points to a missing scheduled task`,
        }),
      })),
      (e[1] = n))
    : (n = e[1]);
  let r;
  return (
    e[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, $.jsx)(`div`, {
          className: `flex h-full min-h-0 flex-col bg-surface p-panel`,
          children: (0, $.jsx)(`div`, {
            className: `flex min-h-0 flex-1 items-center justify-center`,
            children: (0, $.jsxs)(`div`, {
              className: `flex max-w-sm flex-col items-center gap-3 text-center`,
              children: [
                t,
                n,
                (0, $.jsx)(`div`, {
                  className: `text-sm text-codex-description`,
                  children: (0, $.jsx)(S, {
                    id: `automation.sidePanel.missingDescriptionDevice`,
                    defaultMessage: `This scheduled task may have been deleted or is no longer available on this device`,
                    description: `Description shown when a scheduled task side panel points to a missing scheduled task`,
                  }),
                }),
              ],
            }),
          }),
        })),
        (e[2] = r))
      : (r = e[2]),
    r
  );
}
function Bt() {
  let e = (0, Q.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(O, { "aria-hidden": !1 })), (e[0] = t))
      : (t = e[0]),
    t
  );
}
var Q, Vt, $;
function Ht() {
  return (Ht = e(() => {
    ((Q = E()),
      we(),
      (Vt = be()),
      C(),
      B(),
      H(),
      at(),
      Ue(),
      v(),
      V(),
      $e(),
      re(),
      M(),
      p(),
      it(),
      Z(),
      bt(),
      ye(),
      Ct(),
      ($ = Ce()));
  }))();
}
Ht();
export {
  Ft as AutomationSidePanelTabContent,
  Bt as AutomationSidePanelTabIcon,
};
//# sourceMappingURL=automation-side-panel-tab-89ae31969bb8.js.map
