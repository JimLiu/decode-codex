import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DO as t,
  Ey as n,
  Fy as r,
  HO as i,
  Hcn as a,
  ME as o,
  MO as s,
  MS as c,
  Mst as l,
  NS as u,
  Nin as d,
  Nst as f,
  Ny as p,
  OO as m,
  Oin as h,
  PE as g,
  RA as _,
  Rin as v,
  Ty as y,
  Ucn as b,
  ZA as x,
  ZO as S,
  _7t as ee,
  cC as C,
  eln as w,
  f7t as T,
  jTt as E,
  kO as te,
  l0t as D,
  oC as O,
  pC as k,
  sfn as A,
  vYt as j,
  y7t as ne,
  yTt as M,
} from "./app-shared-122c56612a72.js";
import {
  Bsn as re,
  Oqt as N,
  Tqt as ie,
  Vsn as ae,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as oe,
  i as se,
  n as ce,
  o as le,
  r as P,
  s as F,
  t as ue,
} from "./automation-destination-dropdowns-b656cea4c259.js";
import {
  a as I,
  i as L,
  n as de,
  r as fe,
  t as pe,
} from "./automation-dialog-a1fe1c940cf2.js";
import { n as me, r as R } from "./automation-team-row-9114c97ee3c8.js";
import {
  a as he,
  i as ge,
  r as z,
  t as _e,
} from "./automation-frequency-section-5fa30e5f7829.js";
function ve(e) {
  let t = (0, V.c)(34),
    { kind: n, value: r, align: i, className: s, onChange: u } = e,
    f = i === void 0 ? `start` : i,
    p = v(),
    m;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, H.jsx)(d, {
        id: `settings.automations.notifications.failedRunsOnly`,
        defaultMessage: `Failed runs only`,
        description: `Automation notification policy that suppresses completed runs`,
      })),
      (t[0] = m))
    : (m = t[0]);
  let h = m,
    g;
  t[1] === p
    ? (g = t[2])
    : ((g = p.formatMessage({
        id: `settings.automations.notifications.ariaLabel`,
        defaultMessage: `Notifications`,
        description: `Aria label for automation notification policy`,
      })),
      (t[1] = p),
      (t[2] = g));
  let _;
  t[3] === s ? (_ = t[4]) : ((_ = a(`min-w-0`, s)), (t[3] = s), (t[4] = _));
  let y;
  t[5] !== n || t[6] !== r
    ? ((y = (0, H.jsx)(`span`, {
        className: `truncate text-start text-default`,
        children: r === `failed_runs_only` ? h : (0, H.jsx)(B, { kind: n }),
      })),
      (t[5] = n),
      (t[6] = r),
      (t[7] = y))
    : (y = t[7]);
  let b;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, H.jsx)(c, { className: `icon-2xs shrink-0 text-tertiary` })),
      (t[8] = b))
    : (b = t[8]);
  let x;
  t[9] !== g || t[10] !== _ || t[11] !== y
    ? ((x = (0, H.jsxs)(o, {
        "aria-label": g,
        size: `composerSm`,
        color: `ghost`,
        className: _,
        children: [y, b],
      })),
      (t[9] = g),
      (t[10] = _),
      (t[11] = y),
      (t[12] = x))
    : (x = t[12]);
  let S;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, H.jsx)(C.Title, {
        children: (0, H.jsx)(d, {
          id: `settings.automations.notifications.title`,
          defaultMessage: `Notifications`,
          description: `Header for automation notification policy options`,
        }),
      })),
      (t[13] = S))
    : (S = t[13]);
  let ee = r == null ? l : void 0,
    w;
  t[14] === u ? (w = t[15]) : ((w = () => u(void 0)), (t[14] = u), (t[15] = w));
  let T;
  t[16] === n
    ? (T = t[17])
    : ((T = (0, H.jsx)(B, { kind: n })), (t[16] = n), (t[17] = T));
  let E;
  t[18] !== w || t[19] !== T || t[20] !== ee
    ? ((E = (0, H.jsx)(C.Item, {
        rightIconAsset: ee,
        onSelect: w,
        children: T,
      })),
      (t[18] = w),
      (t[19] = T),
      (t[20] = ee),
      (t[21] = E))
    : (E = t[21]);
  let te = r === `failed_runs_only` ? l : void 0,
    D;
  t[22] === u
    ? (D = t[23])
    : ((D = () => u(`failed_runs_only`)), (t[22] = u), (t[23] = D));
  let k;
  t[24] !== te || t[25] !== D
    ? ((k = (0, H.jsx)(C.Item, {
        rightIconAsset: te,
        onSelect: D,
        children: h,
      })),
      (t[24] = te),
      (t[25] = D),
      (t[26] = k))
    : (k = t[26]);
  let A;
  t[27] !== E || t[28] !== k
    ? ((A = (0, H.jsxs)(C.Section, { children: [E, k] })),
      (t[27] = E),
      (t[28] = k),
      (t[29] = A))
    : (A = t[29]);
  let j;
  return (
    t[30] !== f || t[31] !== A || t[32] !== x
      ? ((j = (0, H.jsxs)(O, { align: f, triggerButton: x, children: [S, A] })),
        (t[30] = f),
        (t[31] = A),
        (t[32] = x),
        (t[33] = j))
      : (j = t[33]),
    j
  );
}
function B(e) {
  let t = (0, V.c)(2),
    { kind: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r =
          n === `cron`
            ? (0, H.jsx)(d, {
                id: `settings.automations.notifications.allRuns`,
                defaultMessage: `All runs`,
                description: `Default cron automation notification behavior`,
              })
            : (0, H.jsx)(d, {
                id: `settings.automations.notifications.importantUpdates`,
                defaultMessage: `Important updates`,
                description: `Default heartbeat notification behavior`,
              })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var V, H;
function U() {
  return (U = e(() => {
    ((V = A()), f(), b(), h(), g(), k(), u(), (H = w()));
  }))();
}
function W(e) {
  let t = (0, Se.c)(90),
    {
      afterFrequency: n,
      allowCloudTeamSelection: r,
      allowNewThread: a,
      detailsTrailing: o,
      disablePromptAutoFocus: s,
      draft: c,
      executionLocation: l,
      formId: u,
      setDraft: f,
      resolvedProjects: m,
      onSubmit: h,
    } = e,
    g = r === void 0 || r,
    b = a !== void 0 && a,
    x = s !== void 0 && s,
    S = v(),
    C = l?.selectedLocation === `cloud`,
    w = ne(_),
    T = !C,
    O;
  t[0] === T ? (O = t[1]) : ((O = { enabled: T }), (t[0] = T), (t[1] = O));
  let { data: k } = ee(E, w, O),
    A = k?.config.sandbox_mode === `read-only`,
    j = k?.config.sandbox_mode === `danger-full-access`,
    M,
    N;
  if (t[2] !== c.projectId || t[3] !== m) {
    M = m.filter(be);
    let e;
    t[6] === c.projectId
      ? (e = t[7])
      : ((e = (e) => e.projectId === c.projectId),
        (t[6] = c.projectId),
        (t[7] = e));
    let n = M.find(e);
    ((N = c.projectId == null ? [D(`~`)] : n == null ? [] : re(n).map(D)),
      (t[2] = c.projectId),
      (t[3] = m),
      (t[4] = M),
      (t[5] = N));
  } else ((M = t[4]), (N = t[5]));
  let ie = N,
    ae;
  t[8] === S
    ? (ae = t[9])
    : ((ae = S.formatMessage({
        id: `settings.automations.projectDropdown.placeholder`,
        defaultMessage: `Select project`,
        description: `Placeholder text for automation project dropdown`,
      })),
      (t[8] = S),
      (t[9] = ae));
  let oe = ae,
    P = c.kind === `heartbeat`,
    F;
  t[10] !== M || t[11] !== f
    ? ((F = (e) => {
        let t = e === `~` ? null : e,
          n = M.find((e) => e.projectId === t),
          r = t == null ? [D(`~`)] : n == null ? [] : re(n).map(D);
        f((e) => te(e, t, r));
      }),
      (t[10] = M),
      (t[11] = f),
      (t[12] = F))
    : (F = t[12]);
  let ue = F,
    I;
  t[13] === f
    ? (I = t[14])
    : ((I = (e) => {
        f((t) => ({
          ...t,
          rawRrule: null,
          scheduleConfig: e,
          scheduleDirty: !0,
        }));
      }),
      (t[13] = f),
      (t[14] = I));
  let L = I,
    R;
  t[15] !== c.scheduleConfig ||
  t[16] !== l ||
  t[17] !== L ||
  t[18] !== P ||
  t[19] !== f
    ? ((R = (e) => {
        (e === `cloud` && P
          ? f(ye)
          : e === `local` &&
            c.scheduleConfig.mode === `monthly` &&
            L(i(c.scheduleConfig, `custom`)),
          l?.onSelect?.(e));
      }),
      (t[15] = c.scheduleConfig),
      (t[16] = l),
      (t[17] = L),
      (t[18] = P),
      (t[19] = f),
      (t[20] = R))
    : (R = t[20]);
  let he = R,
    z;
  t[21] === f
    ? (z = t[22])
    : ((z = (e, t) => {
        f((n) => ({ ...n, model: e, reasoningEffort: t }));
      }),
      (t[21] = f),
      (t[22] = z));
  let B = z,
    V;
  t[23] !== x ||
  t[24] !== c ||
  t[25] !== u ||
  t[26] !== h ||
  t[27] !== ie ||
  t[28] !== f
    ? ((V = (0, G.jsx)(y, {
        children: (0, G.jsx)(`div`, {
          className: `min-h-0 min-w-0 flex-1`,
          children: (0, G.jsx)(pe, {
            disablePromptAutoFocus: x,
            draft: c,
            formId: u,
            promptSize: `compact`,
            roots: ie,
            setDraft: f,
            onSubmit: h,
          }),
        }),
      })),
      (t[23] = x),
      (t[24] = c),
      (t[25] = u),
      (t[26] = h),
      (t[27] = ie),
      (t[28] = f),
      (t[29] = V))
    : (V = t[29]);
  let H;
  t[30] !== C || t[31] !== j || t[32] !== P || t[33] !== A
    ? ((H =
        P || C
          ? null
          : (0, G.jsx)(fe, { isDangerFullAccess: j, isReadOnlySandbox: A })),
      (t[30] = C),
      (t[31] = j),
      (t[32] = P),
      (t[33] = A),
      (t[34] = H))
    : (H = t[34]);
  let U;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, G.jsx)(d, {
        id: `inbox.automations.details`,
        defaultMessage: `Details`,
        description: `Section label above the automation details rail`,
      })),
      (t[35] = U))
    : (U = t[35]);
  let W;
  t[36] !== l || t[37] !== he
    ? ((W =
        l?.onSelect == null
          ? null
          : (0, G.jsx)(p, {
              control: (0, G.jsx)(ce, {
                selectedLocation: l.selectedLocation,
                onSelect: he,
              }),
              label: (0, G.jsx)(d, { ...se.label }),
              variant: `nested`,
            })),
      (t[36] = l),
      (t[37] = he),
      (t[38] = W))
    : (W = t[38]);
  let K;
  t[39] !== g ||
  t[40] !== c.cloudTeam ||
  t[41] !== c.id ||
  t[42] !== C ||
  t[43] !== f
    ? ((K =
        g && C && c.id == null
          ? (0, G.jsx)(me, {
              selection: c.cloudTeam,
              onSelect: (e) => {
                f((t) => ({ ...t, cloudTeam: e }));
              },
            })
          : null),
      (t[39] = g),
      (t[40] = c.cloudTeam),
      (t[41] = c.id),
      (t[42] = C),
      (t[43] = f),
      (t[44] = K))
    : (K = t[44]);
  let q;
  t[45] !== b || t[46] !== c || t[47] !== C || t[48] !== f
    ? ((q = C
        ? null
        : (0, G.jsx)(xe, { allowNewThread: b, draft: c, setDraft: f })),
      (t[45] = b),
      (t[46] = c),
      (t[47] = C),
      (t[48] = f),
      (t[49] = q))
    : (q = t[49]);
  let J;
  t[50] !== c.model ||
  t[51] !== c.projectId ||
  t[52] !== c.reasoningEffort ||
  t[53] !== B ||
  t[54] !== ue ||
  t[55] !== S ||
  t[56] !== C ||
  t[57] !== P ||
  t[58] !== M ||
  t[59] !== oe
    ? ((J =
        !C && !P
          ? (0, G.jsxs)(G.Fragment, {
              children: [
                (0, G.jsx)(p, {
                  control: (0, G.jsx)(le, {
                    localOnlyTooltip: S.formatMessage({
                      id: `settings.automations.projectDropdown.localOnlyTooltip`,
                      defaultMessage: `Only local projects are available here`,
                      description: `Tooltip explaining why the scheduled task project picker only lists local projects when remote connections are connected`,
                    }),
                    align: `end`,
                    className: `!text-base`,
                    placeholder: oe,
                    projects: M,
                    projectlessActionLabel: S.formatMessage({
                      id: `composer.localCwdDropdown.clearProject`,
                      defaultMessage: `Don't work in a project`,
                      description: `Menu item that clears the selected project and starts projectless tasks`,
                    }),
                    projectlessLabel: S.formatMessage({
                      id: `settings.automations.projectDropdown.none`,
                      defaultMessage: `None`,
                      description: `Label for selecting no project in the automation project dropdown`,
                    }),
                    selectedProjectId: c.projectId ?? `~`,
                    showIcon: !1,
                    onChange: ue,
                  }),
                  label: S.formatMessage({
                    id: `inbox.automations.folder.label`,
                    defaultMessage: `Project`,
                    description: `Label for the automation folder row in the details rail`,
                  }),
                  variant: `nested`,
                }),
                (0, G.jsx)(p, {
                  control: (0, G.jsx)(de, {
                    align: `end`,
                    className: `!text-base`,
                    field: `model`,
                    reasoningEffort: c.reasoningEffort,
                    selectedModel: c.model,
                    onSelect: B,
                  }),
                  label: S.formatMessage({
                    id: `inbox.automations.model.label`,
                    defaultMessage: `Model`,
                    description: `Label for the automation model row in the details rail`,
                  }),
                  variant: `nested`,
                }),
                (0, G.jsx)(p, {
                  control: (0, G.jsx)(de, {
                    align: `end`,
                    className: `!text-base`,
                    field: `reasoning`,
                    reasoningEffort: c.reasoningEffort,
                    selectedModel: c.model,
                    onSelect: B,
                  }),
                  label: S.formatMessage({
                    id: `inbox.automations.reasoning.label`,
                    defaultMessage: `Reasoning`,
                    description: `Label for the automation reasoning level row in the details rail`,
                  }),
                  variant: `nested`,
                }),
              ],
            })
          : null),
      (t[50] = c.model),
      (t[51] = c.projectId),
      (t[52] = c.reasoningEffort),
      (t[53] = B),
      (t[54] = ue),
      (t[55] = S),
      (t[56] = C),
      (t[57] = P),
      (t[58] = M),
      (t[59] = oe),
      (t[60] = J))
    : (J = t[60]);
  let Y;
  t[61] !== o || t[62] !== W || t[63] !== K || t[64] !== q || t[65] !== J
    ? ((Y = (0, G.jsxs)(y, { children: [W, K, q, J, o] })),
      (t[61] = o),
      (t[62] = W),
      (t[63] = K),
      (t[64] = q),
      (t[65] = J),
      (t[66] = Y))
    : (Y = t[66]);
  let X;
  t[67] === C
    ? (X = t[68])
    : ((X = C
        ? (0, G.jsx)(`p`, {
            className: `mt-2 px-1 text-sm text-codex-description select-none`,
            children: (0, G.jsx)(d, {
              id: `inbox.automations.executionLocation.cloudDescription`,
              defaultMessage: `Runs in the cloud even when this device is offline. Chat, project, model, and reasoning settings aren't available for cloud tasks`,
              description: `Explains that cloud scheduled tasks run independently of the device and do not support local chat, project, model, or reasoning settings`,
            }),
          })
        : null),
      (t[67] = C),
      (t[68] = X));
  let Z;
  t[69] !== H || t[70] !== Y || t[71] !== X
    ? ((Z = (0, G.jsxs)(ge, { actions: H, title: U, children: [Y, X] })),
      (t[69] = H),
      (t[70] = Y),
      (t[71] = X),
      (t[72] = Z))
    : (Z = t[72]);
  let Q;
  t[73] !== c.kind ||
  t[74] !== c.notificationPolicy ||
  t[75] !== S ||
  t[76] !== C ||
  t[77] !== f
    ? ((Q = C
        ? void 0
        : (0, G.jsx)(p, {
            control: (0, G.jsx)(ve, {
              align: `end`,
              kind: c.kind,
              value: c.notificationPolicy,
              onChange: (e) => {
                f((t) => ({ ...t, notificationPolicy: e }));
              },
            }),
            label: S.formatMessage({
              id: `inbox.automations.notifications.label`,
              defaultMessage: `Notifications`,
              description: `Label for the automation notification policy control`,
            }),
            variant: `nested`,
          })),
      (t[73] = c.kind),
      (t[74] = c.notificationPolicy),
      (t[75] = S),
      (t[76] = C),
      (t[77] = f),
      (t[78] = Q))
    : (Q = t[78]);
  let Ce = P && !C ? `heartbeat` : `default`,
    we = C ? `cloud` : `local`,
    $;
  t[79] !== c.scheduleConfig ||
  t[80] !== L ||
  t[81] !== Q ||
  t[82] !== Ce ||
  t[83] !== we
    ? (($ = (0, G.jsx)(_e, {
        afterScheduleRows: Q,
        intervalStyle: Ce,
        scheduleConfig: c.scheduleConfig,
        scheduleSource: we,
        onUpdateScheduleDraft: L,
      })),
      (t[79] = c.scheduleConfig),
      (t[80] = L),
      (t[81] = Q),
      (t[82] = Ce),
      (t[83] = we),
      (t[84] = $))
    : ($ = t[84]);
  let Te;
  return (
    t[85] !== n || t[86] !== V || t[87] !== Z || t[88] !== $
      ? ((Te = (0, G.jsxs)(`div`, {
          className: `flex min-h-0 flex-col gap-6`,
          children: [V, Z, $, n],
        })),
        (t[85] = n),
        (t[86] = V),
        (t[87] = Z),
        (t[88] = $),
        (t[89] = Te))
      : (Te = t[89]),
    Te
  );
}
function ye(e) {
  return m(e, `new-task`);
}
function be(e) {
  return e.projectKind === `local`;
}
function xe(e) {
  let n = (0, Se.c)(7),
    { allowNewThread: r, draft: i, setDraft: a } = e,
    o;
  if (n[0] !== r || n[1] !== i || n[2] !== a) {
    let { missingRequirements: e } = t(i, `local`, { allowNewThread: r }),
      s = (0, G.jsx)(ue, {
        align: `end`,
        allowNewThread: r,
        draft: i,
        setDraft: a,
      }),
      c;
    n[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((c = (0, G.jsx)(d, {
          id: `inbox.automations.destination.label`,
          defaultMessage: `Runs in`,
          description: `Label for choosing whether a scheduled task runs in a new or existing task`,
        })),
        (n[4] = c))
      : (c = n[4]);
    let l;
    (n[5] === s
      ? (l = n[6])
      : ((l = (0, G.jsx)(p, {
          control: s,
          label: c,
          labelSizing: `content`,
          variant: `nested`,
        })),
        (n[5] = s),
        (n[6] = l)),
      (o = (0, G.jsxs)(`div`, {
        children: [
          l,
          e.includes(`thread`)
            ? (0, G.jsx)(`p`, {
                className: `px-4 py-2 text-sm text-danger select-none`,
                role: `alert`,
                children: (0, G.jsx)(d, {
                  id: `inbox.automations.targetThread.required`,
                  defaultMessage: `Select a chat for this task`,
                  description: `Validation message beneath the destination picker when a scheduled task needs an existing chat before it can be saved`,
                }),
              })
            : null,
        ],
      })),
      (n[0] = r),
      (n[1] = i),
      (n[2] = a),
      (n[3] = o));
  } else o = n[3];
  return o;
}
var Se, G;
function K() {
  return (K = e(() => {
    ((Se = A()),
      T(),
      j(),
      h(),
      x(),
      F(),
      ae(),
      M(),
      I(),
      r(),
      n(),
      R(),
      P(),
      oe(),
      z(),
      U(),
      S(),
      s(),
      he(),
      (G = w()));
  }))();
}
function q(e) {
  let t = (0, J.c)(40),
    {
      actions: n,
      autoFocusName: r,
      children: i,
      closeAction: a,
      footer: o,
      name: s,
      onKeyDown: c,
      onNameChange: l,
      renderSlots: u,
      statusLabel: d,
    } = e,
    f = r !== void 0 && r,
    p = o === void 0 ? null : o,
    m;
  t[0] === d
    ? (m = t[1])
    : ((m =
        d == null
          ? null
          : (0, Y.jsx)(`div`, {
              className: `text-sm font-medium text-info electron:ms-1 extension:-ms-1`,
              children: d,
            })),
      (t[0] = d),
      (t[1] = m));
  let h = m,
    g =
      u == null || n != null || h != null
        ? `h-full overflow-y-auto px-panel pb-panel`
        : `h-full overflow-y-auto p-panel`,
    _;
  t[2] !== f || t[3] !== s || t[4] !== l
    ? ((_ =
        l == null
          ? (0, Y.jsx)(L, {
              id: `automation-detail-panel-title`,
              readOnly: !0,
              value: s,
            })
          : (0, Y.jsx)(L, {
              id: `automation-detail-panel-title`,
              autoFocus: f,
              value: s,
              onChange: l,
            })),
      (t[2] = f),
      (t[3] = s),
      (t[4] = l),
      (t[5] = _))
    : (_ = t[5]);
  let v;
  t[6] !== i || t[7] !== _
    ? ((v = (0, Y.jsxs)(`div`, {
        className: `flex flex-col gap-6`,
        children: [_, i],
      })),
      (t[6] = i),
      (t[7] = _),
      (t[8] = v))
    : (v = t[8]);
  let y;
  t[9] !== g || t[10] !== v
    ? ((y = (0, Y.jsx)(`div`, { className: g, children: v })),
      (t[9] = g),
      (t[10] = v),
      (t[11] = y))
    : (y = t[11]);
  let b = y;
  if (u != null) {
    let e;
    if (
      t[12] !== n ||
      t[13] !== b ||
      t[14] !== p ||
      t[15] !== h ||
      t[16] !== c ||
      t[17] !== u
    ) {
      let r;
      t[19] !== n || t[20] !== h
        ? ((r =
            n == null && h == null
              ? null
              : (0, Y.jsxs)(`div`, {
                  className: `flex h-toolbar min-w-0 shrink-0 items-center gap-2 px-toolbar`,
                  children: [
                    h,
                    (0, Y.jsx)(`div`, {
                      className: `ms-auto flex min-w-0 shrink-0 items-center gap-1.5`,
                      children: n,
                    }),
                  ],
                })),
          (t[19] = n),
          (t[20] = h),
          (t[21] = r))
        : (r = t[21]);
      let i;
      t[22] === b
        ? (i = t[23])
        : ((i = (0, Y.jsx)(`div`, {
            className: `min-h-0 flex-1`,
            children: b,
          })),
          (t[22] = b),
          (t[23] = i));
      let a;
      t[24] === p
        ? (a = t[25])
        : ((a =
            p == null
              ? null
              : (0, Y.jsx)(`div`, {
                  className: `shrink-0 border-t border-default p-panel`,
                  children: p,
                })),
          (t[24] = p),
          (t[25] = a));
      let o;
      (t[26] !== c || t[27] !== i || t[28] !== a || t[29] !== r
        ? ((o = (0, Y.jsxs)(`div`, {
            className: `flex h-full min-h-0 flex-col bg-surface`,
            role: `presentation`,
            onKeyDown: c,
            children: [r, i, a],
          })),
          (t[26] = c),
          (t[27] = i),
          (t[28] = a),
          (t[29] = r),
          (t[30] = o))
        : (o = t[30]),
        (e = u({ headerRows: [], content: o })),
        (t[12] = n),
        (t[13] = b),
        (t[14] = p),
        (t[15] = h),
        (t[16] = c),
        (t[17] = u),
        (t[18] = e));
    } else e = t[18];
    return e;
  }
  let x;
  t[31] === a
    ? (x = t[32])
    : ((x =
        a == null
          ? { showCloseButton: !1 }
          : { closeLabel: a.label, onClose: a.onClose }),
      (t[31] = a),
      (t[32] = x));
  let S;
  return (
    t[33] !== n ||
    t[34] !== b ||
    t[35] !== p ||
    t[36] !== h ||
    t[37] !== c ||
    t[38] !== x
      ? ((S = (0, Y.jsx)(ie, {
          actions: n,
          footer: p,
          leading: h,
          onKeyDown: c,
          ...x,
          children: b,
        })),
        (t[33] = n),
        (t[34] = b),
        (t[35] = p),
        (t[36] = h),
        (t[37] = c),
        (t[38] = x),
        (t[39] = S))
      : (S = t[39]),
    S
  );
}
var J, Y;
function X() {
  return (X = e(() => {
    ((J = A()), N(), I(), (Y = w()));
  }))();
}
export { K as i, X as n, W as r, q as t };
//# sourceMappingURL=automation-detail-panel-1f14031f0700.js.map
