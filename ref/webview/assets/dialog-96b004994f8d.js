import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Am as t,
  Din as n,
  Ey as r,
  Fy as i,
  GJt as a,
  GS as o,
  J7 as s,
  KJt as c,
  KS as l,
  ME as u,
  Nin as d,
  Ny as f,
  Oin as p,
  PE as m,
  Rin as h,
  S6 as ee,
  Ty as te,
  US as ne,
  WS as re,
  YS as ie,
  ZS as g,
  _7t as _,
  c7 as v,
  cC as y,
  cfn as ae,
  dYt as oe,
  dkt as b,
  eC as se,
  eln as ce,
  f7t as le,
  ikt as ue,
  jm as de,
  m7t as fe,
  mkt as pe,
  ntt as me,
  oC as he,
  pC as x,
  sfn as S,
  tC as C,
  uYt as w,
  vtt as T,
  y7t as ge,
  z7 as E,
} from "./app-shared-122c56612a72.js";
import {
  G7 as _e,
  Jln as ve,
  K7 as ye,
  OLt as be,
  Q7 as xe,
  Uln as D,
  Vln as O,
  XFt as k,
  Y7 as Se,
  YFt as Ce,
  Yln as A,
  kLt as j,
  nZt as M,
  qln as we,
  t9 as N,
  tZt as Te,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as P,
  t as Ee,
} from "./automation-delete-confirmation-dialog-5d587f3c39c0.js";
import {
  c as F,
  l as I,
  r as L,
  t as De,
} from "./automation-frequency-section-5fa30e5f7829.js";
import { n as Oe, t as ke } from "./detail-section-state-29c2010a2f69.js";
import {
  T as Ae,
  a as R,
  c as je,
  f as Me,
  p as Ne,
  v as z,
} from "./query-41763ed4c2a9.js";
import { a as Pe, o as Fe } from "./apps-query-c58684db6f80.js";
import {
  i as Ie,
  t as B,
} from "./workspace-agent-detail-query-681e725e96bc.js";
import { n as V, t as Le } from "./read-error-4f7c435c8492.js";
import {
  a as Re,
  c as H,
  d as U,
  f as ze,
  i as Be,
  l as W,
  n as Ve,
  o as He,
  p as Ue,
  r as G,
  s as We,
  t as Ge,
  u as K,
} from "./query-f16843bfe7c7.js";
var Ke;
function q() {
  return (q = e(() => {
    (p(),
      (Ke = n({
        chatGptDestination: {
          id: `workspaceAgents.schedules.chatGptDestination`,
          defaultMessage: `ChatGPT`,
          description: `Destination label for a private Workspace Agent automation in ChatGPT`,
        },
      })));
  }))();
}
function qe(e) {
  let t = (0, Ze.c)(134),
    {
      trigger: n,
      destinations: r,
      canEdit: i,
      pending: a,
      error: s,
      onClose: c,
      onSave: p,
      onSaveAndRun: m,
      notice: ee,
      saveDisabled: ie,
      onInteraction: g,
    } = e,
    _ = ie !== void 0 && ie,
    v = h(),
    [y, ae] = (0, Z.useState)(n?.instructions ?? ``),
    oe;
  t[0] === n
    ? (oe = t[1])
    : ((oe =
        n == null
          ? new Intl.DateTimeFormat().resolvedOptions().timeZone
          : (n.tz ?? `UTC`)),
      (t[0] = n),
      (t[1] = oe));
  let [b, ce] = (0, Z.useState)(oe),
    le;
  t[2] === n?.rules
    ? (le = t[3])
    : ((le = () =>
        (
          n?.rules ?? [
            {
              freq: `weekly`,
              hour: 9,
              minute: 0,
              byweekday: [0, 1, 2, 3, 4],
              interval: 1,
            },
          ]
        ).map(Y)),
      (t[2] = n?.rules),
      (t[3] = le));
  let [ue, de] = (0, Z.useState)(le),
    [fe, pe] = (0, Z.useState)(null),
    me = n?.channel_binding,
    he;
  t[4] !== r || t[5] !== me
    ? ((he = Be(r, me)), (t[4] = r), (t[5] = me), (t[6] = he))
    : (he = t[6]);
  let x = he,
    S;
  t[7] !== fe || t[8] !== r || t[9] !== x
    ? ((S =
        r.find((e) => {
          let { id: t } = e;
          return t === fe;
        }) ?? x),
      (t[7] = fe),
      (t[8] = r),
      (t[9] = x),
      (t[10] = S))
    : (S = t[10]);
  let C = S,
    w;
  t[11] !== C?.binding || t[12] !== n?.channel_binding
    ? ((w = C?.binding ?? n?.channel_binding ?? { type: `chatgpt` }),
      (t[11] = C?.binding),
      (t[12] = n?.channel_binding),
      (t[13] = w))
    : (w = t[13]);
  let T = w,
    ge = C?.parentTriggerId ?? (C === x ? n?.parent_trigger_id : void 0),
    E,
    _e,
    ye,
    be,
    xe,
    D,
    O,
    k,
    Se,
    Ce,
    A,
    j;
  if (
    t[14] !== T ||
    t[15] !== i ||
    t[16] !== y ||
    t[17] !== ge ||
    t[18] !== a ||
    t[19] !== ue ||
    t[20] !== _ ||
    t[21] !== b ||
    t[22] !== n
  ) {
    let e = ue.map(Xe);
    if (t[35] !== b) {
      j = !0;
      try {
        new Intl.DateTimeFormat(void 0, { timeZone: b });
      } catch {
        j = !1;
      }
      ((t[35] = b), (t[36] = j));
    } else j = t[36];
    ((A = e.every(J)),
      (_e = T.type === `slack` && !ge),
      (E = i && !a && !_ && y.length <= 6e3 && j && A && ue.length > 0 && !_e),
      (Se = n),
      (Ce = `SCHEDULE`),
      (ye = n?.enabled ?? !0),
      (be = y),
      (xe = b),
      (D = T),
      (O = T.type === `slack` ? ge : void 0),
      (k = e.filter(Ye)),
      (t[14] = T),
      (t[15] = i),
      (t[16] = y),
      (t[17] = ge),
      (t[18] = a),
      (t[19] = ue),
      (t[20] = _),
      (t[21] = b),
      (t[22] = n),
      (t[23] = E),
      (t[24] = _e),
      (t[25] = ye),
      (t[26] = be),
      (t[27] = xe),
      (t[28] = D),
      (t[29] = O),
      (t[30] = k),
      (t[31] = Se),
      (t[32] = Ce),
      (t[33] = A),
      (t[34] = j));
  } else
    ((E = t[23]),
      (_e = t[24]),
      (ye = t[25]),
      (be = t[26]),
      (xe = t[27]),
      (D = t[28]),
      (O = t[29]),
      (k = t[30]),
      (Se = t[31]),
      (Ce = t[32]),
      (A = t[33]),
      (j = t[34]));
  let M;
  t[37] !== ye ||
  t[38] !== be ||
  t[39] !== xe ||
  t[40] !== D ||
  t[41] !== O ||
  t[42] !== k ||
  t[43] !== Se ||
  t[44] !== Ce
    ? ((M = {
        ...Se,
        type: Ce,
        enabled: ye,
        instructions: be,
        tz: xe,
        channel_binding: D,
        parent_trigger_id: O,
        rules: k,
      }),
      (t[37] = ye),
      (t[38] = be),
      (t[39] = xe),
      (t[40] = D),
      (t[41] = O),
      (t[42] = k),
      (t[43] = Se),
      (t[44] = Ce),
      (t[45] = M))
    : (M = t[45]);
  let N = M,
    P;
  t[46] !== E || t[47] !== N || t[48] !== p
    ? ((P = (e) => {
        (e.preventDefault(), E && p(N));
      }),
      (t[46] = E),
      (t[47] = N),
      (t[48] = p),
      (t[49] = P))
    : (P = t[49]);
  let Ee;
  t[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ee = (0, Q.jsx)(l, {
        children: (0, Q.jsx)(o, {
          title: (0, Q.jsx)(se, {
            children: (0, Q.jsx)(d, {
              id: `workspaceAgents.schedules.editor.title`,
              defaultMessage: `Scheduled automation`,
              description: `Title of the editor for a Workspace Agent's scheduled run`,
            }),
          }),
        }),
      })),
      (t[50] = Ee))
    : (Ee = t[50]);
  let I;
  t[51] === s
    ? (I = t[52])
    : ((I = s == null ? null : (0, Q.jsx)(Te, { type: `error`, content: s })),
      (t[51] = s),
      (t[52] = I));
  let L;
  t[53] !== i || t[54] !== _e
    ? ((L =
        !i || _e
          ? (0, Q.jsx)(Te, {
              type: `normal`,
              content: (0, Q.jsx)(d, {
                id: `workspaceAgents.schedules.readOnly`,
                defaultMessage: `You can view this automation, but cannot change it with your current access or channel connection`,
                description: `Notice when permissions or a missing Slack connection prevent editing an agent schedule`,
              }),
            })
          : null),
      (t[53] = i),
      (t[54] = _e),
      (t[55] = L))
    : (L = t[55]);
  let Oe = !i || a,
    ke;
  t[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ke = (0, Q.jsx)(`span`, {
        className: `text-sm font-medium text-default select-none`,
        children: (0, Q.jsx)(d, {
          id: `workspaceAgents.schedules.prompt`,
          defaultMessage: `Instructions`,
          description: `Label for optional instructions used when a scheduled agent runs`,
        }),
      })),
      (t[56] = ke))
    : (ke = t[56]);
  let Ae;
  t[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ae = (e) => ae(e.target.value)), (t[57] = Ae))
    : (Ae = t[57]);
  let R;
  t[58] === y
    ? (R = t[59])
    : ((R = (0, Q.jsxs)(`label`, {
        className: `flex flex-col gap-2`,
        children: [
          ke,
          (0, Q.jsx)(ve, {
            autoFocus: !0,
            name: `instructions`,
            rows: 4,
            maxLength: 6e3,
            value: y,
            onChange: Ae,
          }),
        ],
      })),
      (t[58] = y),
      (t[59] = R));
  let je;
  t[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = (0, Q.jsx)(d, {
        id: `workspaceAgents.schedules.destination`,
        defaultMessage: `Destination`,
        description: `Label for where an agent's scheduled run will appear`,
      })),
      (t[60] = je))
    : (je = t[60]);
  let z;
  t[61] === v
    ? (z = t[62])
    : ((z = v.formatMessage({
        id: `workspaceAgents.schedules.destinationLabel`,
        defaultMessage: `Automation destination`,
        description: `Accessible label for choosing where a scheduled agent runs`,
      })),
      (t[61] = v),
      (t[62] = z));
  let Pe;
  t[63] === r ? (Pe = t[64]) : ((Pe = r.map(Je)), (t[63] = r), (t[64] = Pe));
  let Fe = C?.id ?? ``,
    Ie;
  t[65] !== T.channel_id ||
  t[66] !== T.type ||
  t[67] !== C?.label ||
  t[68] !== v
    ? ((Ie =
        T.type === `slack`
          ? (C?.label ?? `#${T.channel_id}`)
          : v.formatMessage(Ke.chatGptDestination)),
      (t[65] = T.channel_id),
      (t[66] = T.type),
      (t[67] = C?.label),
      (t[68] = v),
      (t[69] = Ie))
    : (Ie = t[69]);
  let B;
  t[70] !== r || t[71] !== g
    ? ((B = (e) => {
        (pe(e),
          g?.({
            actionType:
              Me.CHATGPT_AGENT_BUILDER_ACTION_TYPE_SCHEDULE_CHANNEL_CHANGE,
            schedule: {
              channelType:
                r.find((t) => t.id === e)?.binding.type === `slack`
                  ? Ne.CHATGPT_AGENT_BUILDER_CHANNEL_TYPE_SLACK
                  : Ne.CHATGPT_AGENT_BUILDER_CHANNEL_TYPE_CHATGPT,
            },
          }));
      }),
      (t[70] = r),
      (t[71] = g),
      (t[72] = B))
    : (B = t[72]);
  let V;
  t[73] !== z || t[74] !== Pe || t[75] !== Fe || t[76] !== Ie || t[77] !== B
    ? ((V = (0, Q.jsx)(f, {
        label: je,
        control: (0, Q.jsx)(F, {
          ariaLabel: z,
          options: Pe,
          selectedId: Fe,
          selectedLabel: Ie,
          onSelect: B,
        }),
      })),
      (t[73] = z),
      (t[74] = Pe),
      (t[75] = Fe),
      (t[76] = Ie),
      (t[77] = B),
      (t[78] = V))
    : (V = t[78]);
  let Le;
  t[79] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Le = (0, Q.jsx)(d, {
        id: `workspaceAgents.schedules.timezone`,
        defaultMessage: `Time zone`,
        description: `Label for the IANA time zone used by an agent schedule`,
      })),
      (t[79] = Le))
    : (Le = t[79]);
  let Re;
  t[80] === v
    ? (Re = t[81])
    : ((Re = v.formatMessage({
        id: `workspaceAgents.schedules.timezoneLabel`,
        defaultMessage: `Schedule time zone`,
        description: `Accessible label for editing a schedule's IANA time zone`,
      })),
      (t[80] = v),
      (t[81] = Re));
  let H;
  t[82] === g
    ? (H = t[83])
    : ((H = (e) => {
        (ce(e.target.value),
          g?.({
            actionType:
              Me.CHATGPT_AGENT_BUILDER_ACTION_TYPE_SCHEDULE_TIME_CHANGE,
            schedule: {},
          }));
      }),
      (t[82] = g),
      (t[83] = H));
  let U;
  t[84] !== Re || t[85] !== H || t[86] !== b
    ? ((U = (0, Q.jsx)(f, {
        label: Le,
        control: (0, Q.jsx)(we, {
          variant: `ghost`,
          name: `timezone`,
          "aria-label": Re,
          "aria-invalid": !j,
          value: b,
          onChange: H,
        }),
      })),
      (t[84] = Re),
      (t[85] = H),
      (t[86] = b),
      (t[87] = U))
    : (U = t[87]);
  let ze;
  t[88] !== V || t[89] !== U
    ? ((ze = (0, Q.jsxs)(te, { children: [V, U] })),
      (t[88] = V),
      (t[89] = U),
      (t[90] = ze))
    : (ze = t[90]);
  let W;
  if (t[91] !== g || t[92] !== ue || t[93] !== b || t[94] !== j) {
    let e;
    (t[96] !== g || t[97] !== b || t[98] !== j
      ? ((e = (e, t) =>
          (0, Q.jsx)(
            De,
            {
              intervalStyle: `default`,
              scheduleSource: `local`,
              timeZone: j ? b : void 0,
              scheduleConfig: e.config,
              onUpdateScheduleDraft: (n) => {
                let r = X(n.mode);
                (g?.({
                  actionType:
                    r === X(e.config.mode)
                      ? Me.CHATGPT_AGENT_BUILDER_ACTION_TYPE_SCHEDULE_TIME_CHANGE
                      : Me.CHATGPT_AGENT_BUILDER_ACTION_TYPE_SCHEDULE_TYPE_CHANGE,
                  schedule: { scheduleType: r },
                }),
                  de((e) =>
                    e.map((e, r) =>
                      r === t ? { ...e, config: n, dirty: !0 } : e,
                    ),
                  ));
              },
            },
            t,
          )),
        (t[96] = g),
        (t[97] = b),
        (t[98] = j),
        (t[99] = e))
      : (e = t[99]),
      (W = ue.map(e)),
      (t[91] = g),
      (t[92] = ue),
      (t[93] = b),
      (t[94] = j),
      (t[95] = W));
  } else W = t[95];
  let Ve;
  t[100] === A
    ? (Ve = t[101])
    : ((Ve = A
        ? null
        : (0, Q.jsx)(Te, {
            type: `error`,
            content: (0, Q.jsx)(d, {
              id: `workspaceAgents.schedules.invalidRule`,
              defaultMessage: `Choose a repeating schedule with one time per rule, at least 15 minutes apart, without a year, end date, or numbered weekday`,
              description: `Validation error for a recurrence that the Workspace Agent schedule service cannot represent`,
            }),
          })),
      (t[100] = A),
      (t[101] = Ve));
  let He;
  t[102] !== Oe ||
  t[103] !== R ||
  t[104] !== ze ||
  t[105] !== W ||
  t[106] !== Ve
    ? ((He = (0, Q.jsxs)(`fieldset`, {
        disabled: Oe,
        className: `flex min-w-0 flex-col gap-4`,
        children: [R, ze, W, Ve],
      })),
      (t[102] = Oe),
      (t[103] = R),
      (t[104] = ze),
      (t[105] = W),
      (t[106] = Ve),
      (t[107] = He))
    : (He = t[107]);
  let Ue;
  t[108] !== ee || t[109] !== I || t[110] !== L || t[111] !== He
    ? ((Ue = (0, Q.jsxs)(l, { children: [ee, I, L, He] })),
      (t[108] = ee),
      (t[109] = I),
      (t[110] = L),
      (t[111] = He),
      (t[112] = Ue))
    : (Ue = t[112]);
  let G;
  t[113] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, Q.jsx)(d, {
        id: `workspaceAgents.schedules.back`,
        defaultMessage: `Back`,
        description: `Returns to the automation list without saving the schedule`,
      })),
      (t[113] = G))
    : (G = t[113]);
  let We;
  t[114] !== c || t[115] !== a
    ? ((We = (0, Q.jsx)(u, {
        color: `outline`,
        type: `button`,
        disabled: a,
        onClick: c,
        children: G,
      })),
      (t[114] = c),
      (t[115] = a),
      (t[116] = We))
    : (We = t[116]);
  let Ge;
  t[117] !== i || t[118] !== E || t[119] !== N || t[120] !== m
    ? ((Ge =
        i && m != null
          ? (0, Q.jsx)(u, {
              color: `outline`,
              type: `button`,
              disabled: !E,
              onClick: () => {
                m(N);
              },
              children: (0, Q.jsx)(d, {
                id: `workspaceAgents.schedules.saveAndRunPreview`,
                defaultMessage: `Save and run preview`,
                description: `Saves the automation before starting a preview using the agent draft`,
              }),
            })
          : null),
      (t[117] = i),
      (t[118] = E),
      (t[119] = N),
      (t[120] = m),
      (t[121] = Ge))
    : (Ge = t[121]);
  let K;
  t[122] !== i || t[123] !== E || t[124] !== a
    ? ((K = i
        ? (0, Q.jsx)(u, {
            type: `submit`,
            disabled: !E,
            loading: a,
            children: (0, Q.jsx)(d, {
              id: `workspaceAgents.schedules.save`,
              defaultMessage: `Save`,
              description: `Saves a Workspace Agent automation`,
            }),
          })
        : null),
      (t[122] = i),
      (t[123] = E),
      (t[124] = a),
      (t[125] = K))
    : (K = t[125]);
  let q;
  t[126] !== We || t[127] !== Ge || t[128] !== K
    ? ((q = (0, Q.jsx)(l, {
        children: (0, Q.jsxs)(re, { children: [We, Ge, K] }),
      })),
      (t[126] = We),
      (t[127] = Ge),
      (t[128] = K),
      (t[129] = q))
    : (q = t[129]);
  let qe;
  return (
    t[130] !== P || t[131] !== Ue || t[132] !== q
      ? ((qe = (0, Q.jsxs)(ne, {
          as: `form`,
          size: `viewport`,
          onSubmit: P,
          children: [Ee, Ue, q],
        })),
        (t[130] = P),
        (t[131] = Ue),
        (t[132] = q),
        (t[133] = qe))
      : (qe = t[133]),
    qe
  );
}
function Je(e) {
  let { id: t, label: n } = e;
  return { id: t, label: n };
}
function Ye(e) {
  return e != null;
}
function J(e) {
  return e != null;
}
function Xe(e) {
  return e.dirty ? W(e.config) : e.original;
}
function Y(e) {
  return { original: e, config: K(e), dirty: !1 };
}
function X(e) {
  return e === `hourly`
    ? z.CHATGPT_AGENT_BUILDER_SCHEDULE_TYPE_HOURLY
    : [`daily`, `weekdays`, `weekly`].includes(e)
      ? z.CHATGPT_AGENT_BUILDER_SCHEDULE_TYPE_WEEKLY
      : z.CHATGPT_AGENT_BUILDER_SCHEDULE_TYPE_CUSTOM;
}
var Ze, Z, Q;
function Qe() {
  return (Qe = e(() => {
    ((Ze = S()),
      Ae(),
      (Z = ae()),
      p(),
      L(),
      I(),
      M(),
      m(),
      C(),
      ie(),
      A(),
      i(),
      r(),
      q(),
      H(),
      (Q = ce()));
  }))();
}
function $e(e) {
  let t = (0, it.c)(19),
    {
      accountId: n,
      agentId: r,
      versionScope: i,
      onPreviewRun: a,
      onClose: o,
      onCloseAutoFocus: s,
    } = e,
    c = i === void 0 ? `published` : i,
    l = _(Ge, r),
    [u, d] = (0, at.useState)(!1),
    f;
  t[0] !== l || t[1] !== o || t[2] !== u
    ? ((f = (e) => {
        !e && !l.isPending && !u && o();
      }),
      (t[0] = l),
      (t[1] = o),
      (t[2] = u),
      (t[3] = f))
    : (f = t[3]);
  let p;
  t[4] === s
    ? (p = t[5])
    : ((p = {
        onCloseAutoFocus: (e) => {
          s != null && (e.preventDefault(), s());
        },
      }),
      (t[4] = s),
      (t[5] = p));
  let m;
  t[6] !== o || t[7] !== a
    ? ((m =
        a == null
          ? void 0
          : (e) => (
              d(!0),
              Promise.resolve()
                .then(() => a(e))
                .then(o)
                .finally(() => d(!1))
            )),
      (t[6] = o),
      (t[7] = a),
      (t[8] = m))
    : (m = t[8]);
  let h;
  t[9] !== n || t[10] !== r || t[11] !== u || t[12] !== m || t[13] !== c
    ? ((h = (0, $.jsx)(et, {
        accountId: n,
        agentId: r,
        versionScope: c,
        previewPending: u,
        onPreviewRun: m,
      })),
      (t[9] = n),
      (t[10] = r),
      (t[11] = u),
      (t[12] = m),
      (t[13] = c),
      (t[14] = h))
    : (h = t[14]);
  let ee;
  return (
    t[15] !== f || t[16] !== p || t[17] !== h
      ? ((ee = (0, $.jsx)(g, {
          open: !0,
          onOpenChange: f,
          contentProps: p,
          children: h,
        })),
        (t[15] = f),
        (t[16] = p),
        (t[17] = h),
        (t[18] = ee))
      : (ee = t[18]),
    ee
  );
}
function et(e) {
  let n = (0, it.c)(126),
    {
      accountId: r,
      agentId: i,
      versionScope: c,
      previewPending: u,
      onPreviewRun: f,
    } = e,
    p = fe(a),
    m = h(),
    { data: te, isPending: re, error: ie, refetch: g } = _(Ve, i),
    ae = c === `published`,
    ce;
  n[0] === ae
    ? (ce = n[1])
    : ((ce = { enabled: ae }), (n[0] = ae), (n[1] = ce));
  let { data: le, error: de, isPending: pe, refetch: x } = _(Ie, i, ce),
    S = c === `draft`,
    C;
  n[2] === S ? (C = n[3]) : ((C = { enabled: S }), (n[2] = S), (n[3] = C));
  let { data: w, error: T, isPending: _e, refetch: ve } = _(je, i, C),
    D = c === `draft` ? w : le,
    O = c === `draft` ? w?.draft_version : le?.latest_published_version,
    k = c === `draft` ? T : de,
    A = c === `draft` ? _e : pe,
    j =
      w?.agent.viewer_capability === `hermes_admin` ||
      w?.agent.viewer_capability === `hermes_write`,
    { accountUserId: M, authenticatedUserId: we } = ge(b),
    N = ge(ye) === !0,
    P = ge(Se) === !0,
    F = _(Ge, i),
    I = F.isPending || u,
    L = (0, at.useId)(),
    [De, Oe] = (0, at.useState)(null),
    [Ae, R] = (0, at.useState)(null),
    [z, Fe] = (0, at.useState)(!1),
    [B, V] = (0, at.useState)(null),
    H;
  n[4] !== r || n[5] !== i || n[6] !== z || n[7] !== c
    ? ((H = Pe({ accountId: r, agentId: i, versionScope: c, enabled: z })),
      (n[4] = r),
      (n[5] = i),
      (n[6] = z),
      (n[7] = c),
      (n[8] = H))
    : (H = n[8]);
  let { data: U, isFetching: W, error: G, refetch: K } = oe(H),
    q;
  n[9] === U ? (q = n[10]) : ((q = U?.some(rt)), (n[9] = U), (n[10] = q));
  let Je = q,
    Ye,
    J,
    Xe,
    Y,
    X,
    Ze,
    Z;
  if (
    n[11] !== r ||
    n[12] !== B ||
    n[13] !== i ||
    n[14] !== we ||
    n[15] !== N ||
    n[16] !== j ||
    n[17] !== P ||
    n[18] !== K ||
    n[19] !== W ||
    n[20] !== G ||
    n[21] !== z ||
    n[22] !== Ae ||
    n[23] !== D ||
    n[24] !== m ||
    n[25] !== re ||
    n[26] !== ie ||
    n[27] !== k ||
    n[28] !== A ||
    n[29] !== F ||
    n[30] !== Je ||
    n[31] !== f ||
    n[32] !== I ||
    n[33] !== U ||
    n[34] !== g ||
    n[35] !== ve ||
    n[36] !== x ||
    n[37] !== te ||
    n[38] !== L ||
    n[39] !== p ||
    n[40] !== De ||
    n[41] !== M ||
    n[42] !== O ||
    n[43] !== c
  ) {
    Ze = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = te?.filter(nt),
        a = e?.find((e) => {
          let { id: t } = e;
          return t === De;
        });
      ((Xe = e?.find((e) => {
        let { id: t } = e;
        return t === Ae;
      })),
        (Ye = N && M != null && O != null && (c === `published` || j)));
      let o = We(O),
        s = [
          {
            id: `chatgpt`,
            label: m.formatMessage(Ke.chatGptDestination),
            binding: { type: `chatgpt` },
          },
        ];
      P && D?.agent.creator_id === M && s.push(...o);
      let l;
      n[51] !== N || n[52] !== P || n[53] !== D?.agent.creator_id || n[54] !== M
        ? ((l = (e) =>
            He({
              resource: e,
              userId: M,
              agentCreatorId: D?.agent.creator_id,
              canAccess: N,
              canShare: P,
            })),
          (n[51] = N),
          (n[52] = P),
          (n[53] = D?.agent.creator_id),
          (n[54] = M),
          (n[55] = l))
        : (l = n[55]);
      let u = l,
        h;
      (n[56] === m
        ? (h = n[57])
        : ((h = (e) =>
            V(
              (e instanceof Error ? e.message : null) ||
                m.formatMessage({
                  id: `workspaceAgents.schedules.actionError`,
                  defaultMessage: `Could not update the automation. Try again`,
                  description: `Error shown when changing an agent schedule fails`,
                }),
            )),
          (n[56] = m),
          (n[57] = h)),
        (Y = h));
      let ne;
      (n[58] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ne = () => {
            (Oe(null), Fe(!1), R(null), V(null));
          }),
          (n[58] = ne))
        : (ne = n[58]),
        (X = ne));
      let _;
      n[59] !== r ||
      n[60] !== i ||
      n[61] !== we ||
      n[62] !== m ||
      n[63] !== f ||
      n[64] !== p ||
      n[65] !== M ||
      n[66] !== c
        ? ((_ = async (e) => {
            let t = p.get(b);
            if (
              f == null ||
              e.trigger.type !== `SCHEDULE` ||
              p.get(ue) !== r ||
              t.accountUserId !== M ||
              t.authenticatedUserId !== we ||
              we == null ||
              p.get(ye) !== !0
            )
              return;
            V(null);
            let n = Ue(
              p,
              i,
              {
                actionType:
                  Me.CHATGPT_AGENT_BUILDER_ACTION_TYPE_SCHEDULE_RUN_NOW,
                schedule: {
                  scheduleTriggerId: e.id,
                  channelType:
                    e.trigger.channel_binding?.type === `slack`
                      ? Ne.CHATGPT_AGENT_BUILDER_CHANNEL_TYPE_SLACK
                      : Ne.CHATGPT_AGENT_BUILDER_CHANNEL_TYPE_CHATGPT,
                },
              },
              c,
            );
            try {
              (await f(
                e.trigger.instructions?.trim() ||
                  m.formatMessage({
                    id: `workspaceAgents.schedules.previewFallbackPrompt`,
                    defaultMessage: `Start execution`,
                    description: `First user message in an agent draft preview when the automation has no additional instructions`,
                  }),
              ),
                n(!0));
            } catch (e) {
              let t = e;
              (n(!1),
                V(
                  t instanceof Error
                    ? t.message
                    : m.formatMessage({
                        id: `workspaceAgents.schedules.previewError`,
                        defaultMessage: `Could not start the preview. Try again`,
                        description: `Error shown when the saved automation cannot start an agent draft preview`,
                      }),
                ));
            }
          }),
          (n[59] = r),
          (n[60] = i),
          (n[61] = we),
          (n[62] = m),
          (n[63] = f),
          (n[64] = p),
          (n[65] = M),
          (n[66] = c),
          (n[67] = _))
        : (_ = n[67]);
      let ae = _;
      if (
        ((J = e?.map((e) => {
          if (e.trigger.type !== `SCHEDULE`) return null;
          let n = e.trigger,
            { canEdit: a, canDelete: s } = u(e),
            l =
              f != null &&
              N &&
              e.owner_user_id === M &&
              (n.channel_binding?.type !== `slack` ||
                D?.agent.creator_id === M),
            h = Re(n, m),
            te =
              n.channel_binding?.type === `slack`
                ? (Be(o, n.channel_binding)?.label ??
                  `#${n.channel_binding.channel_id}`)
                : m.formatMessage(Ke.chatGptDestination);
          return (0, $.jsx)(
            xe,
            {
              ariaLabel: h,
              ariaDescribedBy: `${L}-${e.id}-details${n.enabled === !1 ? ` ${L}-${e.id}-paused` : ``}`,
              isSelected: De === e.id,
              hasInteractiveContent: !0,
              isDisabled: I,
              onSelect: () => {
                (ze(
                  p,
                  i,
                  {
                    actionType:
                      Me.CHATGPT_AGENT_BUILDER_ACTION_TYPE_SCHEDULE_SELECT,
                    schedule: { scheduleTriggerId: e.id },
                  },
                  c,
                ),
                  Oe(e.id),
                  V(null));
              },
              title: h,
              icon:
                n.channel_binding?.type === `slack`
                  ? (0, $.jsx)(be, {
                      alt: ``,
                      knownAppId: `slack`,
                      size: 20,
                      fallback: (0, $.jsx)(ee, {}),
                    })
                  : (0, $.jsx)(ee, {}),
              titleAdornment:
                n.enabled === !1
                  ? (0, $.jsx)(`span`, {
                      id: `${L}-${e.id}-paused`,
                      children: (0, $.jsx)(Ce, {
                        variant: `outline`,
                        children: (0, $.jsx)(d, {
                          id: `workspaceAgents.schedules.paused`,
                          defaultMessage: `Paused`,
                          description: `Status badge for a paused Workspace Agent automation`,
                        }),
                      }),
                    })
                  : null,
              secondLine: (0, $.jsx)(`div`, {
                id: `${L}-${e.id}-details`,
                className: `truncate`,
                children: n.instructions
                  ? (0, $.jsx)(d, {
                      id: `workspaceAgents.schedules.rowDescription`,
                      defaultMessage: `{destination} · {instructions}`,
                      description: `Destination and instructions beneath an agent automation's schedule`,
                      values: { destination: te, instructions: n.instructions },
                    })
                  : te,
              }),
              rightText: (0, $.jsx)(`div`, {
                className: `pointer-events-auto`,
                children: (0, $.jsxs)(he, {
                  align: `end`,
                  triggerButton: (0, $.jsx)(t, {
                    label: m.formatMessage({
                      id: `workspaceAgents.schedules.moreActions`,
                      defaultMessage: `Automation actions`,
                      description: `Accessible label for an automation's pause and delete menu`,
                    }),
                    disabled: I || (!a && !s && !l),
                  }),
                  children: [
                    l
                      ? (0, $.jsx)(y.Item, {
                          LeftIcon: E,
                          disabled: I,
                          onSelect: () => void ae(e),
                          children: (0, $.jsx)(d, {
                            id: `workspaceAgents.schedules.runPreview`,
                            defaultMessage: `Run preview`,
                            description: `Starts a preview of the agent draft with this automation's instructions`,
                          }),
                        })
                      : null,
                    (0, $.jsx)(y.Item, {
                      LeftIcon: n.enabled === !1 ? E : v,
                      disabled: !a || I,
                      onSelect: () => {
                        (V(null),
                          F.mutate(
                            {
                              accountId: r,
                              versionScope: c,
                              resource: e,
                              trigger: { ...n, enabled: n.enabled === !1 },
                            },
                            { onError: Y },
                          ));
                      },
                      children:
                        n.enabled === !1
                          ? (0, $.jsx)(d, {
                              id: `workspaceAgents.schedules.resume`,
                              defaultMessage: `Resume`,
                              description: `Resumes a paused Workspace Agent schedule`,
                            })
                          : (0, $.jsx)(d, {
                              id: `workspaceAgents.schedules.pause`,
                              defaultMessage: `Pause`,
                              description: `Pauses a Workspace Agent schedule`,
                            }),
                    }),
                    s
                      ? (0, $.jsx)(y.Item, {
                          LeftIcon: me,
                          disabled: I,
                          onSelect: () => {
                            (R(e.id), V(null));
                          },
                          children: (0, $.jsx)(d, {
                            id: `workspaceAgents.schedules.delete`,
                            defaultMessage: `Delete`,
                            description: `Deletes a Workspace Agent schedule after confirmation`,
                          }),
                        })
                      : null,
                  ],
                }),
              }),
            },
            e.id,
          );
        })),
        ie != null || k != null)
      ) {
        let e;
        (n[68] !== g || n[69] !== ve || n[70] !== x || n[71] !== c
          ? ((e = (0, $.jsx)(Le, {
              onRetry: () => {
                (g(), c === `draft` ? ve() : x());
              },
            })),
            (n[68] = g),
            (n[69] = ve),
            (n[70] = x),
            (n[71] = c),
            (n[72] = e))
          : (e = n[72]),
          (J = e));
      } else if (re || A) {
        let e;
        (n[73] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(ke, {
              children: (0, $.jsx)(d, {
                id: `workspaceAgents.schedules.loading`,
                defaultMessage: `Loading automations…`,
                description: `Loading state for an agent's schedules`,
              }),
            })),
            (n[73] = e))
          : (e = n[73]),
          (J = e));
      } else if (e?.length === 0) {
        let e;
        (n[74] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(ke, {
              children: (0, $.jsx)(d, {
                id: `workspaceAgents.schedules.empty`,
                defaultMessage: `No automations yet`,
                description: `Empty state when an agent has no accessible scheduled runs`,
              }),
            })),
            (n[74] = e))
          : (e = n[74]),
          (J = e));
      }
      let oe;
      if (
        (n[75] !== D || n[76] !== c
          ? ((oe =
              c === `draft` && D != null && D.latest_published_version == null
                ? (0, $.jsx)(Te, {
                    type: `normal`,
                    content: (0, $.jsx)(d, {
                      id: `workspaceAgents.schedules.unpublishedDraft`,
                      defaultMessage: `Automations will start running after you publish this agent`,
                      description: `Notice in the agent editor's automation dialog when configuring a saved draft that has never been published`,
                    }),
                  })
                : null),
            (n[75] = D),
            (n[76] = c),
            (n[77] = oe))
          : (oe = n[77]),
        (Z = oe),
        z || a?.trigger.type === `SCHEDULE`)
      ) {
        let e;
        n[78] !== K ||
        n[79] !== W ||
        n[80] !== G ||
        n[81] !== z ||
        n[82] !== Je ||
        n[83] !== U
          ? ((e =
              z && (U == null || W || G != null || Je)
                ? (0, $.jsx)(Te, {
                    type: G ? `error` : `normal`,
                    content: W
                      ? (0, $.jsx)(d, {
                          id: `workspaceAgents.schedules.checkingConnections`,
                          defaultMessage: `Checking app connections…`,
                          description: `Status while checking personal app connections before scheduling an agent`,
                        })
                      : (0, $.jsx)(d, {
                          id: `workspaceAgents.schedules.repairConnections`,
                          defaultMessage: `Review this agent's app connections in <link>ChatGPT settings</link>, then check again to continue`,
                          description: `Recovery instructions with a link to app connection settings before creating an automation`,
                          values: { link: tt },
                        }),
                    primaryCtaText: (0, $.jsx)(d, {
                      id: `workspaceAgents.schedules.checkConnections`,
                      defaultMessage: `Check again`,
                      description: `Rechecks the agent's app connections after the user repairs them`,
                    }),
                    isPrimaryCtaDisabled: W,
                    onPrimaryCtaClick: () => {
                      (V(null), K());
                    },
                  })
                : null),
            (n[78] = K),
            (n[79] = W),
            (n[80] = G),
            (n[81] = z),
            (n[82] = Je),
            (n[83] = U),
            (n[84] = e))
          : (e = n[84]);
        let t;
        (n[85] !== e || n[86] !== Z
          ? ((t = (0, $.jsxs)($.Fragment, { children: [Z, e] })),
            (n[85] = e),
            (n[86] = Z),
            (n[87] = t))
          : (t = n[87]),
          (Ze = (0, $.jsx)(
            qe,
            {
              trigger: a?.trigger.type === `SCHEDULE` ? a.trigger : null,
              destinations: s,
              canEdit: a == null ? Ye : u(a).canEdit,
              pending: I,
              saveDisabled: z && (W || U == null || G != null || Je === !0),
              notice: t,
              onInteraction: (e) =>
                ze(
                  p,
                  i,
                  {
                    ...e,
                    schedule: { ...e.schedule, scheduleTriggerId: a?.id },
                  },
                  c,
                ),
              error: B,
              onClose: X,
              onSaveAndRun:
                f == null
                  ? void 0
                  : async (e) => {
                      V(null);
                      try {
                        let t = await F.mutateAsync({
                          accountId: r,
                          versionScope: c,
                          resource: a,
                          trigger: e,
                        });
                        if (t == null) return;
                        (Fe(!1), Oe(t.id), await ae(t));
                      } catch (e) {
                        Y(e);
                      }
                    },
              onSave: (e) => {
                (V(null),
                  F.mutate(
                    { accountId: r, versionScope: c, resource: a, trigger: e },
                    { onSuccess: X, onError: Y },
                  ));
              },
            },
            a?.id ?? `new`,
          )));
        break bb0;
      }
    }
    ((n[11] = r),
      (n[12] = B),
      (n[13] = i),
      (n[14] = we),
      (n[15] = N),
      (n[16] = j),
      (n[17] = P),
      (n[18] = K),
      (n[19] = W),
      (n[20] = G),
      (n[21] = z),
      (n[22] = Ae),
      (n[23] = D),
      (n[24] = m),
      (n[25] = re),
      (n[26] = ie),
      (n[27] = k),
      (n[28] = A),
      (n[29] = F),
      (n[30] = Je),
      (n[31] = f),
      (n[32] = I),
      (n[33] = U),
      (n[34] = g),
      (n[35] = ve),
      (n[36] = x),
      (n[37] = te),
      (n[38] = L),
      (n[39] = p),
      (n[40] = De),
      (n[41] = M),
      (n[42] = O),
      (n[43] = c),
      (n[44] = Ye),
      (n[45] = J),
      (n[46] = Xe),
      (n[47] = Y),
      (n[48] = X),
      (n[49] = Ze),
      (n[50] = Z));
  } else
    ((Ye = n[44]),
      (J = n[45]),
      (Xe = n[46]),
      (Y = n[47]),
      (X = n[48]),
      (Ze = n[49]),
      (Z = n[50]));
  if (Ze !== Symbol.for(`react.early_return_sentinel`)) return Ze;
  let Q;
  n[88] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Q = (0, $.jsx)(l, {
        children: (0, $.jsx)(o, {
          title: (0, $.jsx)(se, {
            children: (0, $.jsx)(d, {
              id: `workspaceAgents.schedules.title`,
              defaultMessage: `Automations`,
              description: `Title of the list of a Workspace Agent's scheduled runs`,
            }),
          }),
        }),
      })),
      (n[88] = Q))
    : (Q = n[88]);
  let Qe;
  n[89] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Qe = (0, $.jsx)(s, {})), (n[89] = Qe))
    : (Qe = n[89]);
  let $e = !Ye || I,
    et;
  n[90] !== i || n[91] !== p || n[92] !== c
    ? ((et = () => {
        (ze(
          p,
          i,
          { actionType: Me.CHATGPT_AGENT_BUILDER_ACTION_TYPE_SCHEDULE_ADD },
          c,
        ),
          Fe(!0),
          V(null));
      }),
      (n[90] = i),
      (n[91] = p),
      (n[92] = c),
      (n[93] = et))
    : (et = n[93]);
  let ot;
  n[94] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ot = (0, $.jsx)(d, {
        id: `workspaceAgents.schedules.add`,
        defaultMessage: `Add automation`,
        description: `Opens the form to schedule a Workspace Agent`,
      })),
      (n[94] = ot))
    : (ot = n[94]);
  let st;
  n[95] !== $e || n[96] !== et
    ? ((st = (0, $.jsx)(xe, {
        icon: Qe,
        isSelected: !1,
        isDisabled: $e,
        onSelect: et,
        title: ot,
      })),
      (n[95] = $e),
      (n[96] = et),
      (n[97] = st))
    : (st = n[97]);
  let ct;
  n[98] === B
    ? (ct = n[99])
    : ((ct = B == null ? null : (0, $.jsx)(Te, { type: `error`, content: B })),
      (n[98] = B),
      (n[99] = ct));
  let lt;
  n[100] === J
    ? (lt = n[101])
    : ((lt = (0, $.jsx)(`div`, { className: `flex flex-col`, children: J })),
      (n[100] = J),
      (n[101] = lt));
  let ut = Xe != null,
    dt;
  n[102] === m
    ? (dt = n[103])
    : ((dt = m.formatMessage({
        id: `workspaceAgents.schedules.automationName`,
        defaultMessage: `this automation`,
        description: `Name used when confirming deletion of an unnamed Workspace Agent schedule`,
      })),
      (n[102] = m),
      (n[103] = dt));
  let ft;
  n[104] === I
    ? (ft = n[105])
    : ((ft = () => {
        I || R(null);
      }),
      (n[104] = I),
      (n[105] = ft));
  let pt;
  n[106] !== r ||
  n[107] !== Xe ||
  n[108] !== F ||
  n[109] !== Y ||
  n[110] !== X ||
  n[111] !== I ||
  n[112] !== c
    ? ((pt = () => {
        Xe == null ||
          I ||
          (V(null),
          F.mutate(
            { accountId: r, versionScope: c, resource: Xe, delete: !0 },
            {
              onSuccess: X,
              onError: (e) => {
                (R(null), Y(e));
              },
            },
          ));
      }),
      (n[106] = r),
      (n[107] = Xe),
      (n[108] = F),
      (n[109] = Y),
      (n[110] = X),
      (n[111] = I),
      (n[112] = c),
      (n[113] = pt))
    : (pt = n[113]);
  let mt;
  n[114] !== I ||
  n[115] !== ut ||
  n[116] !== dt ||
  n[117] !== ft ||
  n[118] !== pt
    ? ((mt = (0, $.jsx)(Ee, {
        open: ut,
        isPending: I,
        name: dt,
        onCancel: ft,
        onConfirm: pt,
      })),
      (n[114] = I),
      (n[115] = ut),
      (n[116] = dt),
      (n[117] = ft),
      (n[118] = pt),
      (n[119] = mt))
    : (mt = n[119]);
  let ht;
  return (
    n[120] !== st ||
    n[121] !== ct ||
    n[122] !== lt ||
    n[123] !== mt ||
    n[124] !== Z
      ? ((ht = (0, $.jsxs)(ne, {
          size: `viewport`,
          children: [
            Q,
            (0, $.jsx)(l, {
              children: (0, $.jsxs)(`div`, {
                className: `flex flex-col gap-4`,
                children: [Z, st, ct, lt, mt],
              }),
            }),
          ],
        })),
        (n[120] = st),
        (n[121] = ct),
        (n[122] = lt),
        (n[123] = mt),
        (n[124] = Z),
        (n[125] = ht))
      : (ht = n[125]),
    ht
  );
}
function tt(e) {
  return (0, $.jsx)(O, {
    href: `https://chatgpt.com/#settings/Connectors`,
    initiator: `external_link`,
    openTarget: `external-browser`,
    children: e,
  });
}
function nt(e) {
  return e.trigger.type === `SCHEDULE`;
}
function rt(e) {
  return (
    e.auth_type === `PERSONAL` &&
    [
      `missing_link`,
      `missing_actions`,
      `needs_reconnect`,
      `scope_upgrade_required`,
    ].includes(e.link_status)
  );
}
var it, at, $;
function ot() {
  return (ot = e(() => {
    ((it = S()),
      Ae(),
      w(),
      le(),
      (at = ae()),
      p(),
      pe(),
      P(),
      j(),
      k(),
      M(),
      Oe(),
      C(),
      ie(),
      x(),
      D(),
      T(),
      de(),
      N(),
      c(),
      _e(),
      Fe(),
      R(),
      V(),
      B(),
      U(),
      Qe(),
      q(),
      H(),
      G(),
      ($ = ce()));
  }))();
}
ot();
export { $e as WorkspaceAgentSchedulesDialog };
//# sourceMappingURL=dialog-96b004994f8d.js.map
