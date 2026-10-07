import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  Bx as n,
  D$ as r,
  Ey as i,
  Fy as a,
  GJt as o,
  Gyt as s,
  KJt as c,
  ME as l,
  Nin as u,
  Ny as d,
  Oin as f,
  P$ as p,
  P7t as m,
  PE as h,
  Q3 as ee,
  QT as g,
  Qcn as _,
  Qyt as te,
  Rin as ne,
  Rx as re,
  Ty as v,
  Uyt as y,
  XT as ie,
  _7t as b,
  bDt as x,
  cC as S,
  cfn as C,
  eln as w,
  f7t as T,
  g7t as E,
  gtt as ae,
  h7 as oe,
  ikt as D,
  lkt as O,
  m7t as k,
  mkt as A,
  pC as j,
  sfn as M,
  vYt as N,
  vtt as P,
  x8t as se,
  y7t as ce,
} from "./app-shared-122c56612a72.js";
import {
  $G as F,
  $W as le,
  CW as ue,
  DW as de,
  EG as fe,
  FW as I,
  GW as pe,
  HG as me,
  HW as he,
  JG as ge,
  JW as _e,
  LG as ve,
  LW as ye,
  Ljt as be,
  MW as xe,
  OW as Se,
  PG as Ce,
  PW as we,
  RW as Te,
  Rjt as Ee,
  VW as L,
  XG as R,
  XS as De,
  YG as Oe,
  Yln as ke,
  ZS as Ae,
  _G as je,
  aK as Me,
  bX as Ne,
  dG as Pe,
  eG as Fe,
  eK as Ie,
  fm as Le,
  iG as Re,
  jW as z,
  kW as ze,
  nG as Be,
  nK as B,
  oK as V,
  pm as H,
  qln as U,
  rG as W,
  sG as G,
  tG as Ve,
  vG as He,
  wW as K,
  xG as Ue,
  yG as We,
  yX as Ge,
  zG as q,
  zW as Ke,
} from "./app-initial-69cd8dbddec5.js";
import { n as J, t as qe } from "./pending-onboarding-54e847de375f.js";
import { r as Je, t as Ye } from "./validation-message-dabbd316d1ac.js";
import {
  c as Xe,
  h as Y,
  m as Ze,
  n as Qe,
  p as $e,
  s as et,
  t as tt,
} from "./configuration-fields-8b76fec93b14.js";
import { n as nt, t as rt } from "./report-issue-button-22217eb390a5.js";
import {
  a as it,
  c as at,
  d as ot,
  i as st,
  l as ct,
  n as lt,
  o as ut,
  r as dt,
  s as ft,
  t as pt,
  u as mt,
} from "./publish-actions-7e79edf04c4f.js";
function ht(e) {
  let t = (0, vt.c)(20),
    { conversationId: n } = e,
    r = b(xe, n),
    i = b(Ce, n),
    a;
  t[0] !== i?.access ||
  t[1] !== i?.environmentVariableNames ||
  t[2] !== i?.name ||
  t[3] !== i?.networkDomains ||
  t[4] !== i?.networkEnabled ||
  t[5] !== i?.outboundIdentityRequirements ||
  t[6] !== i?.repositories ||
  t[7] !== i?.secretNames ||
  t[8] !== i?.setupScript ||
  t[9] !== i?.startSkill
    ? ((a = []),
      i?.name !== void 0 && a.push(`name`),
      (i?.setupScript !== void 0 || i?.startSkill !== void 0) &&
        a.push(`scripts`),
      (i?.networkEnabled !== void 0 || i?.networkDomains !== void 0) &&
        a.push(`network`),
      i?.repositories !== void 0 && a.push(`repositories`),
      i?.secretNames !== void 0 && a.push(`secrets`),
      i?.environmentVariableNames !== void 0 && a.push(`variables`),
      i?.access !== void 0 && a.push(`privacy`),
      i?.outboundIdentityRequirements !== void 0 && a.push(`connections`),
      (t[0] = i?.access),
      (t[1] = i?.environmentVariableNames),
      (t[2] = i?.name),
      (t[3] = i?.networkDomains),
      (t[4] = i?.networkEnabled),
      (t[5] = i?.outboundIdentityRequirements),
      (t[6] = i?.repositories),
      (t[7] = i?.secretNames),
      (t[8] = i?.setupScript),
      (t[9] = i?.startSkill),
      (t[10] = a))
    : (a = t[10]);
  let o;
  if (t[11] !== r || t[12] !== a) {
    let e;
    (t[14] === a
      ? (e = t[15])
      : ((e = (e) => !a.includes(e)), (t[14] = a), (t[15] = e)),
      (o = r.filter(e)),
      (t[11] = r),
      (t[12] = a),
      (t[13] = o));
  } else o = t[13];
  let s = o,
    c = s.length + a.length,
    d;
  return (
    t[16] !== s || t[17] !== c || t[18] !== a
      ? ((d = (0, X.jsx)(`div`, {
          className: `min-w-0 truncate text-sm text-secondary select-none`,
          children:
            c === 0
              ? (0, X.jsx)(u, {
                  id: `restricted.environmentSetup.changes.saved`,
                  defaultMessage: `All changes saved`,
                  description: `Status when there are no unreviewed agent updates or unsaved user edits in the environment panel`,
                })
              : (0, X.jsx)(ie, {
                  align: `start`,
                  delayDuration: 0,
                  interactive: !0,
                  side: `top`,
                  variant: `rich`,
                  tooltipContent: (0, X.jsxs)(`div`, {
                    className: `w-60 py-1`,
                    children: [
                      s.length > 0
                        ? (0, X.jsxs)(`div`, {
                            children: [
                              (0, X.jsx)(S.SectionLabel, {
                                children: (0, X.jsx)(u, {
                                  id: `restricted.environmentSetup.changes.byCodex`,
                                  defaultMessage: `By Codex`,
                                  description: `Heading for environment sections changed by the setup agent and awaiting user review`,
                                }),
                              }),
                              (0, X.jsx)(gt, { sections: s }),
                            ],
                          })
                        : null,
                      a.length > 0
                        ? (0, X.jsxs)(`div`, {
                            children: [
                              (0, X.jsx)(S.SectionLabel, {
                                children: (0, X.jsx)(u, {
                                  id: `restricted.environmentSetup.changes.byYou`,
                                  defaultMessage: `By you`,
                                  description: `Heading for environment sections with unsaved edits made by the user`,
                                }),
                              }),
                              (0, X.jsx)(gt, { sections: a }),
                            ],
                          })
                        : null,
                    ],
                  }),
                  children: (0, X.jsx)(l, {
                    color: `ghostSecondary`,
                    size: `compact`,
                    children: (0, X.jsx)(u, {
                      id: `restricted.environmentSetup.changes.count`,
                      defaultMessage: `{count, plural, one {# change} other {# changes}}`,
                      description: `Button showing the number of changed environment sections, including saved agent proposals awaiting review and unsaved user edits`,
                      values: { count: c },
                    }),
                  }),
                }),
        })),
        (t[16] = s),
        (t[17] = c),
        (t[18] = a),
        (t[19] = d))
      : (d = t[19]),
    d
  );
}
function gt(e) {
  let t = (0, vt.c)(4),
    { sections: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = n.map(_t)), (t[0] = n), (t[1] = r));
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i = (0, X.jsx)(`ul`, {
          className: `flex flex-col text-sm`,
          children: r,
        })),
        (t[2] = r),
        (t[3] = i)),
    i
  );
}
function _t(e) {
  return (0, X.jsx)(
    `li`,
    { className: `px-row-x py-row-y`, children: (0, X.jsx)(u, { ...et[e] }) },
    e,
  );
}
var vt, X;
function yt() {
  return (yt = e(() => {
    ((vt = M()), T(), f(), h(), j(), g(), Xe(), I(), q(), (X = w()));
  }))();
}
var bt;
function xt() {
  return (xt = e(() => {
    (T(),
      c(),
      K(),
      Ke(),
      He(),
      (bt = m(o, (e, { get: t }) =>
        [
          { action: `Save`, mutation: t(Te, e) },
          { action: `Publish`, mutation: t(ue, e) },
        ].flatMap(({ action: n, mutation: r }) => {
          let i = t(je, { conversationId: e, action: n });
          return (r.error != null || r.isPending) && i != null ? [i] : [];
        }),
      )));
  }))();
}
function St(e) {
  let t = (0, wt.c)(46),
    {
      name: n,
      isReadOnly: r,
      issue: i,
      errorId: a,
      saveAttempt: o,
      onNameChange: s,
    } = e,
    c = ne(),
    [d, f] = (0, Tt.useState)(null),
    p = (0, Tt.useRef)(null);
  d != null &&
    (r || d.saveAttempt !== o) &&
    f(!r && i != null ? { ...d, saveAttempt: o } : null);
  let m = !r && d != null,
    h;
  t[0] === c
    ? (h = t[1])
    : ((h = c.formatMessage({
        id: `environmentSetup.name.save`,
        defaultMessage: `Save environment name`,
        description: `Save the inline cloud environment name edit along with any other pending configuration changes`,
      })),
      (t[0] = c),
      (t[1] = h));
  let g = h,
    _;
  t[2] !== c || t[3] !== m
    ? ((_ = m
        ? c.formatMessage({
            id: `environmentSetup.name.cancel`,
            defaultMessage: `Cancel name edit`,
            description: `Cancel the current inline cloud environment name edit`,
          })
        : c.formatMessage({
            id: `environmentSetup.name.edit`,
            defaultMessage: `Edit environment name`,
            description: `Edit the cloud environment name beside its heading`,
          })),
      (t[2] = c),
      (t[3] = m),
      (t[4] = _))
    : (_ = t[4]);
  let te = _,
    re;
  t[5] !== d || t[6] !== s
    ? ((re = () => {
        (d != null && s(d.originalName), f(null), p.current?.focus());
      }),
      (t[5] = d),
      (t[6] = s),
      (t[7] = re))
    : (re = t[7]);
  let v = re,
    y;
  t[8] !== v ||
  t[9] !== a ||
  t[10] !== c ||
  t[11] !== i ||
  t[12] !== n ||
  t[13] !== s ||
  t[14] !== m
    ? ((y = m
        ? (0, Z.jsx)(U, {
            variant: `heading`,
            "aria-label": c.formatMessage({
              id: `restricted.environmentSetup.configuration.environmentName`,
              defaultMessage: `Environment name`,
              description: `Label for the shared environment name in the configuration review form`,
            }),
            "aria-invalid": i != null,
            "aria-describedby": i == null ? void 0 : a,
            autoFocus: !0,
            "data-codex-escape-boundary": ``,
            "data-environment-invalid": i != null,
            maxLength: 128,
            value: n ?? ``,
            onChange: (e) => s(e.currentTarget.value),
            onFocus: Ct,
            onKeyDown: (e) => {
              e.key === `Escape` &&
                (e.preventDefault(), e.stopPropagation(), v());
            },
          })
        : (0, Z.jsx)(`h2`, {
            className: `truncate text-lg font-medium select-none`,
            children:
              n ||
              (0, Z.jsx)(u, {
                id: `restricted.environmentSetup.sidePanel.untitled`,
                defaultMessage: `New environment`,
                description: `Side-panel heading before a cloud environment has been named`,
              }),
          })),
      (t[8] = v),
      (t[9] = a),
      (t[10] = c),
      (t[11] = i),
      (t[12] = n),
      (t[13] = s),
      (t[14] = m),
      (t[15] = y))
    : (y = t[15]);
  let b;
  t[16] !== g || t[17] !== m
    ? ((b =
        m &&
        (0, Z.jsx)(ie, {
          tooltipContent: g,
          children: (0, Z.jsx)(l, {
            "aria-label": g,
            color: `ghost`,
            size: `toolbar`,
            type: `submit`,
            uniform: !0,
            onClick: () => p.current?.focus(),
            children: (0, Z.jsx)(ee, {}),
          }),
        })),
      (t[16] = g),
      (t[17] = m),
      (t[18] = b))
    : (b = t[18]);
  let x = i == null ? void 0 : a,
    S = !m && i != null,
    C;
  t[19] !== v || t[20] !== n || t[21] !== o || t[22] !== m
    ? ((C = () => (m ? v() : f({ originalName: n, saveAttempt: o }))),
      (t[19] = v),
      (t[20] = n),
      (t[21] = o),
      (t[22] = m),
      (t[23] = C))
    : (C = t[23]);
  let w;
  t[24] === m
    ? (w = t[25])
    : ((w = m ? (0, Z.jsx)(ae, {}) : (0, Z.jsx)(oe, {})),
      (t[24] = m),
      (t[25] = w));
  let T;
  t[26] !== r ||
  t[27] !== te ||
  t[28] !== x ||
  t[29] !== S ||
  t[30] !== C ||
  t[31] !== w
    ? ((T = (0, Z.jsx)(l, {
        ref: p,
        "aria-label": te,
        "aria-describedby": x,
        color: `ghost`,
        "data-environment-invalid": S,
        disabled: r,
        size: `toolbar`,
        uniform: !0,
        onClick: C,
        children: w,
      })),
      (t[26] = r),
      (t[27] = te),
      (t[28] = x),
      (t[29] = S),
      (t[30] = C),
      (t[31] = w),
      (t[32] = T))
    : (T = t[32]);
  let E;
  t[33] !== te || t[34] !== T
    ? ((E = (0, Z.jsx)(ie, { tooltipContent: te, children: T })),
      (t[33] = te),
      (t[34] = T),
      (t[35] = E))
    : (E = t[35]);
  let D;
  t[36] !== E || t[37] !== y || t[38] !== b
    ? ((D = (0, Z.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [y, b, E],
      })),
      (t[36] = E),
      (t[37] = y),
      (t[38] = b),
      (t[39] = D))
    : (D = t[39]);
  let O;
  t[40] !== a || t[41] !== i
    ? ((O = i == null ? null : (0, Z.jsx)($e, { id: a, issue: i })),
      (t[40] = a),
      (t[41] = i),
      (t[42] = O))
    : (O = t[42]);
  let k;
  return (
    t[43] !== D || t[44] !== O
      ? ((k = (0, Z.jsxs)(`section`, {
          className: `flex min-w-0 flex-1 flex-col gap-2`,
          "data-environment-section": `name`,
          children: [D, O],
        })),
        (t[43] = D),
        (t[44] = O),
        (t[45] = k))
      : (k = t[45]),
    k
  );
}
function Ct(e) {
  return e.currentTarget.select();
}
var wt, Tt, Z;
function Et() {
  return (Et = e(() => {
    ((wt = M()), (Tt = C()), f(), h(), P(), ke(), g(), Y(), (Z = w()));
  }))();
}
function Dt(e) {
  let t = (0, kt.c)(5),
    { loadingLabel: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = (0, Q.jsx)(`span`, { className: `sr-only`, children: n })),
      (t[0] = n),
      (t[1] = r));
  let i;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Q.jsxs)(`div`, {
        "aria-hidden": `true`,
        className: `flex flex-col gap-6 motion-safe:animate-pulse`,
        children: [
          At.map(Ot),
          (0, Q.jsx)(`div`, {
            className: `h-6 w-24 self-end rounded bg-text/10`,
          }),
        ],
      })),
      (t[2] = i))
    : (i = t[2]);
  let a;
  return (
    t[3] === r
      ? (a = t[4])
      : ((a = (0, Q.jsxs)(`div`, {
          className: `min-h-0 flex-1 overflow-y-auto p-panel`,
          role: `status`,
          children: [r, i],
        })),
        (t[3] = r),
        (t[4] = a)),
    a
  );
}
function Ot(e) {
  return (0, Q.jsxs)(
    De,
    {
      children: [
        (0, Q.jsx)(De.Header, {
          actions: e.showAction
            ? (0, Q.jsx)(`div`, { className: `h-6 w-20 rounded bg-text/10` })
            : void 0,
          size: `compact`,
          title: (0, Q.jsx)(`div`, {
            className: `h-3 w-20 rounded bg-text/10`,
          }),
        }),
        (0, Q.jsx)(De.Content, {
          children: (0, Q.jsx)(v, {
            children: Array.from({ length: e.rowCount }, (t, n) =>
              (0, Q.jsx)(
                d,
                {
                  control: (0, Q.jsx)(`div`, {
                    className: `h-3 w-12 shrink-0 rounded bg-text/10`,
                  }),
                  icon: e.showIcon
                    ? (0, Q.jsx)(`div`, {
                        className: `size-4 shrink-0 rounded bg-text/10`,
                      })
                    : void 0,
                  label: (0, Q.jsx)(`div`, {
                    className: `h-3 w-20 rounded bg-text/10`,
                  }),
                },
                n,
              ),
            ),
          }),
        }),
      ],
    },
    e.key,
  );
}
var kt, Q, At;
function jt() {
  return (jt = e(() => {
    ((kt = M()),
      Ae(),
      a(),
      i(),
      (Q = w()),
      (At = [
        { key: `repositories`, rowCount: 1, showAction: !0, showIcon: !0 },
        { key: `secrets`, rowCount: 1, showAction: !0, showIcon: !0 },
        { key: `network`, rowCount: 2, showAction: !1, showIcon: !1 },
        { key: `privacy`, rowCount: 1, showAction: !1, showIcon: !1 },
      ]));
  }))();
}
function Mt(e) {
  let t = (0, Gt.c)(3),
    n = b(F, e.conversationId),
    r;
  return (
    t[0] !== n || t[1] !== e
      ? ((r = (0, $.jsx)(Nt, { ...e }, n)), (t[0] = n), (t[1] = e), (t[2] = r))
      : (r = t[2]),
    r
  );
}
function Nt(e) {
  let t = (0, Gt.c)(233),
    { conversationId: i, renderSlots: a } = e,
    o = a === void 0 ? n : a,
    s = k(r),
    c = ne(),
    d = ce(D),
    f = ce(O),
    p = (0, Kt.useId)(),
    m = ce(x),
    [h, ee] = (0, Kt.useState)(0),
    g;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = { pending: !1, valid: !0 }), (t[0] = g))
    : (g = t[0]);
  let [_, te] = (0, Kt.useState)(g),
    re = (0, Kt.useRef)(null),
    [v, y] = (0, Kt.useState)(null),
    ie = (0, Kt.useRef)(null),
    S = Ee(i, `[data-environment-setup-publication-content]`),
    C = b(Le, i),
    w = b(de, i),
    T = b(pe, i),
    ae = b(ze, i),
    oe = E(bt, i),
    { isPending: A } = b(ue, i),
    j = b(Se, i),
    M = b(ve, i),
    N = b(Ce, i),
    { isPending: P, variables: se } = b(Te, i),
    F = b(ye, i),
    { data: I, fetchStatus: _e, isError: be, refetch: xe } = b(fe, i),
    L = b(ge, i),
    R = b(We, i),
    De = j != null && (M == null || I != null),
    ke;
  t[1] !== i || t[2] !== s || t[3] !== C
    ? ((ke = () => {
        let e = ie.current;
        if (C == null || e == null) return;
        let t = e.querySelector(`[data-environment-section="${C}"]`);
        (t != null &&
          (t.getBoundingClientRect().height > e.getBoundingClientRect().height
            ? (t.firstElementChild ?? t)
            : t
          ).scrollIntoView({ block: `nearest`, inline: `nearest` }),
          s.set(Le, i, null));
      }),
      (t[1] = i),
      (t[2] = s),
      (t[3] = C),
      (t[4] = ke))
    : (ke = t[4]);
  let Ae;
  (t[5] !== i || t[6] !== De || t[7] !== s || t[8] !== C
    ? ((Ae = [i, De, s, C]),
      (t[5] = i),
      (t[6] = De),
      (t[7] = s),
      (t[8] = C),
      (t[9] = Ae))
    : (Ae = t[9]),
    (0, Kt.useLayoutEffect)(ke, Ae));
  let je, Ne;
  if (
    (t[10] !== P || t[11] !== h
      ? ((je = () => {
          h > 0 && !P && Ve(ie.current);
        }),
        (Ne = [h, P]),
        (t[10] = P),
        (t[11] = h),
        (t[12] = je),
        (t[13] = Ne))
      : ((je = t[12]), (Ne = t[13])),
    (0, Kt.useLayoutEffect)(je, Ne),
    M != null && I == null)
  ) {
    let e = null;
    if (be) {
      let n;
      t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(u, {
            id: `restricted.environmentSetup.sidePanel.loadError`,
            defaultMessage: `Couldn’t load environment`,
            description: `Error when the cloud environment configuration cannot be loaded`,
          })),
          (t[14] = n))
        : (n = t[14]);
      let r;
      t[15] === xe
        ? (r = t[16])
        : ((r = () => void xe()), (t[15] = xe), (t[16] = r));
      let i;
      t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((i = (0, $.jsx)(u, {
            id: `restricted.environmentSetup.sidePanel.retry`,
            defaultMessage: `Retry`,
            description: `Button to retry loading a cloud environment configuration`,
          })),
          (t[17] = i))
        : (i = t[17]);
      let a;
      (t[18] === r
        ? (a = t[19])
        : ((a = (0, $.jsxs)($.Fragment, {
            children: [
              n,
              (0, $.jsx)(l, {
                color: `secondary`,
                size: `compact`,
                onClick: r,
                children: i,
              }),
            ],
          })),
          (t[18] = r),
          (t[19] = a)),
        (e = a));
    } else if (_e === `idle`) {
      let n;
      (t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(u, {
            id: `restricted.environmentSetup.sidePanel.unavailable`,
            defaultMessage: `Environment unavailable for this account`,
            description: `Status shown when a cloud environment cannot be loaded because its account or environment service is unavailable`,
          })),
          (t[20] = n))
        : (n = t[20]),
        (e = n));
    }
    let n;
    if (t[21] !== j?.name || t[22] !== o || t[23] !== e) {
      let r;
      t[25] === j?.name
        ? (r = t[26])
        : ((r =
            j?.name ??
            (0, $.jsx)(u, {
              id: `restricted.environmentSetup.sidePanel.heading`,
              defaultMessage: `Environment`,
              description: `Side-panel heading when an environment is unavailable for the selected account`,
            })),
          (t[25] = j?.name),
          (t[26] = r));
      let i;
      t[27] === r
        ? (i = t[28])
        : ((i = (0, $.jsx)(`div`, {
            className: `flex h-toolbar min-w-0 shrink-0 items-center gap-2 px-toolbar`,
            children: (0, $.jsx)(`span`, {
              className: `truncate text-lg font-medium select-none`,
              children: r,
            }),
          })),
          (t[27] = r),
          (t[28] = i));
      let a;
      t[29] === e
        ? (a = t[30])
        : ((a =
            e == null
              ? (0, $.jsx)(Dt, {
                  loadingLabel: (0, $.jsx)(u, {
                    id: `restricted.environmentSetup.sidePanel.loading`,
                    defaultMessage: `Loading environment…`,
                    description: `Status shown while the cloud environment configuration is being loaded`,
                  }),
                })
              : (0, $.jsx)(`div`, {
                  className: `flex items-center gap-2 p-panel`,
                  role: `status`,
                  children: e,
                })),
          (t[29] = e),
          (t[30] = a));
      let s;
      (t[31] !== a || t[32] !== i
        ? ((s = (0, $.jsxs)(`div`, {
            className: `flex h-full min-h-0 flex-col bg-surface`,
            children: [i, a],
          })),
          (t[31] = a),
          (t[32] = i),
          (t[33] = s))
        : (s = t[33]),
        (n = o({ headerRows: [], content: s })),
        (t[21] = j?.name),
        (t[22] = o),
        (t[23] = e),
        (t[24] = n));
    } else n = t[24];
    return n;
  }
  if (j == null) {
    let e;
    return (
      t[34] === o
        ? (e = t[35])
        : ((e = o({ headerRows: [], content: null })),
          (t[34] = o),
          (t[35] = e)),
      e
    );
  }
  let z, B, V, H, U, W, G;
  if (
    t[36] !== d ||
    t[37] !== v ||
    t[38] !== j ||
    t[39] !== P ||
    t[40] !== L ||
    t[41] !== h ||
    t[42] !== F ||
    t[43] !== se ||
    t[44] !== N?.networkDomains ||
    t[45] !== N?.networkEnabled ||
    t[46] !== N?.networkPreset ||
    t[47] !== N?.secretNames ||
    t[48] !== I ||
    t[49] !== M ||
    t[50] !== f
  ) {
    ((W = Oe(I, L) ?? j.secretNames.map(Wt)),
      (G = he(j, W, N?.secretNames != null, !1, {
        validateNetwork:
          N?.networkEnabled != null ||
          N?.networkPreset != null ||
          N?.networkDomains != null,
      })),
      (B =
        se?.configuration.accountId === d && se.configuration.userId === f
          ? Be(
              F instanceof Error &&
                F !== v &&
                !(
                  M?.draftId != null &&
                  F instanceof le &&
                  F.conflict != null &&
                  F.issues.every((e) => {
                    let { code: t, valuesSaved: n } = e;
                    return (
                      t === `conflict` && (!n || F.conflict === `revision`)
                    );
                  })
                )
                ? F
                : null,
            )
          : []),
      (V = [
        ...(!P && (h > 0 || B.length > 0) ? G : []),
        ...B.filter(
          (e) => !G.some((t) => t.field === e.field && t.code === e.code),
        ),
      ]),
      (H = V.find(Ut)),
      (z =
        B.some(Ht) &&
        (M?.draftId == null || I?.draft?.id === M.draftId) &&
        !(
          F instanceof le &&
          (F.conflict === `base` || F.conflict === `locked`)
        )));
    let e =
        B.length > 0 && !(F instanceof Re) ? `saveFailed` : `reviewSettings`,
      n;
    if (
      (t[58] === e ? (n = t[59]) : ((n = at(e)), (t[58] = e), (t[59] = n)),
      (U = n),
      B.some(Vt))
    ) {
      let e;
      (t[60] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = at(`saveAuthentication`)), (t[60] = e))
        : (e = t[60]),
        (U = e));
    } else if (B.some(Bt)) {
      let e;
      (t[61] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = at(`saveDenied`)), (t[61] = e))
        : (e = t[61]),
        (U = e));
    } else if (B.some(zt)) {
      let e = z ? `unsavedChangesConflict` : `environmentChanged`,
        n;
      (t[62] === e ? (n = t[63]) : ((n = at(e)), (t[62] = e), (t[63] = n)),
        (U = n));
    } else if (B.some(Rt)) {
      let e;
      (t[64] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = at(`saveUnconfirmed`)), (t[64] = e))
        : (e = t[64]),
        (U = e));
    }
    ((t[36] = d),
      (t[37] = v),
      (t[38] = j),
      (t[39] = P),
      (t[40] = L),
      (t[41] = h),
      (t[42] = F),
      (t[43] = se),
      (t[44] = N?.networkDomains),
      (t[45] = N?.networkEnabled),
      (t[46] = N?.networkPreset),
      (t[47] = N?.secretNames),
      (t[48] = I),
      (t[49] = M),
      (t[50] = f),
      (t[51] = z),
      (t[52] = B),
      (t[53] = V),
      (t[54] = H),
      (t[55] = U),
      (t[56] = W),
      (t[57] = G));
  } else
    ((z = t[51]),
      (B = t[52]),
      (V = t[53]),
      (H = t[54]),
      (U = t[55]),
      (W = t[56]),
      (G = t[57]));
  let He;
  t[65] !== m ||
  t[66] !== j.phase ||
  t[67] !== A ||
  t[68] !== P ||
  t[69] !== I ||
  t[70] !== M
    ? ((He =
        (M?.draftId != null &&
          (M.promotedVersionId != null || M.approval != null)) ||
        !Pe(I, m) ||
        P ||
        A ||
        (M == null && (j.phase === `finalizing` || j.phase === `ready`))),
      (t[65] = m),
      (t[66] = j.phase),
      (t[67] = A),
      (t[68] = P),
      (t[69] = I),
      (t[70] = M),
      (t[71] = He))
    : (He = t[71]);
  let K = He,
    Ue;
  t[72] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ue = (0, $.jsx)(u, {
        id: `environmentSetup.sidePanel.saveChangesTooltip`,
        defaultMessage: `Save settings; publish environment content changes separately`,
        description: `Tooltip for Save in the cloud environment editor. Name and sharing changes take effect immediately; changes to the environment contents require a separate Publish action.`,
      })),
      (t[72] = Ue))
    : (Ue = t[72]);
  let q = Ue;
  if (P) {
    let e;
    (t[73] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(u, {
          id: `environmentSetup.sidePanel.savingChangesTooltip`,
          defaultMessage: `Your settings are being saved`,
          description: `Tooltip explaining why Save is unavailable while a save is in progress`,
        })),
        (t[73] = e))
      : (e = t[73]),
      (q = e));
  } else if (A) {
    let e;
    (t[74] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(u, {
          id: `restricted.environmentSetup.sidePanel.publishingTooltip`,
          defaultMessage: `Wait for publishing to finish before saving changes`,
          description: `Tooltip explaining why Save is unavailable during cloud environment publication`,
        })),
        (t[74] = e))
      : (e = t[74]),
      (q = e));
  } else if (ae.includes(`variables`)) {
    let e;
    (t[75] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(u, {
          id: `restricted.environmentSetup.sidePanel.missingVariablesTooltip`,
          defaultMessage: `Enter a valid value for each environment variable before saving the draft`,
          description: `Tooltip explaining why Save is disabled when an environment variable value is missing or invalid`,
        })),
        (t[75] = e))
      : (e = t[75]),
      (q = e));
  } else if (N == null && !w) {
    let e;
    (t[76] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(u, {
          id: `restricted.environmentSetup.sidePanel.allChangesSavedTooltip`,
          defaultMessage: `All changes are saved`,
          description: `Tooltip explaining that Save is disabled because there are no configuration changes to save or review`,
        })),
        (t[76] = e))
      : (e = t[76]),
      (q = e));
  } else if (G.length > 0) {
    let e;
    (t[77] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(u, {
          id: `restricted.environmentSetup.sidePanel.invalidDraftTooltip`,
          defaultMessage: `Complete or fix the required settings before saving the draft`,
          description: `Tooltip for Save when form validation will prevent saving; clicking the button reveals the field errors`,
        })),
        (t[77] = e))
      : (e = t[77]),
      (q = e));
  }
  let Ke;
  t[78] !== L || t[79] !== F
    ? ((Ke = (e) => {
        let t = e === void 0 ? L : e,
          n = F instanceof Error ? F : null;
        Fe(n, L, t) && y(n);
      }),
      (t[78] = L),
      (t[79] = F),
      (t[80] = Ke))
    : (Ke = t[80]);
  let J = Ke,
    qe;
  t[81] !== d ||
  t[82] !== i ||
  t[83] !== J ||
  t[84] !== K ||
  t[85] !== L ||
  t[86] !== s ||
  t[87] !== f
    ? ((qe = (e) => {
        if (K) return;
        let t = {
          currentStep: L?.currentStep ?? 0,
          ...L,
          secrets: e,
          secretsEditMode: `replace`,
          secretsDraft: void 0,
          secretsOwner: { accountId: d, userId: f },
        };
        (J(t),
          s.set(Ie, i, t),
          me(s, i, { phase: `collecting_input`, secretNames: e.flatMap(Lt) }));
      }),
      (t[81] = d),
      (t[82] = i),
      (t[83] = J),
      (t[84] = K),
      (t[85] = L),
      (t[86] = s),
      (t[87] = f),
      (t[88] = qe))
    : (qe = t[88]);
  let Je = qe,
    Xe;
  t[89] !== i ||
  t[90] !== K ||
  t[91] !== R ||
  t[92] !== s ||
  t[93] !== G ||
  t[94] !== _
    ? ((Xe = (e) => {
        K ||
          R ||
          !_.valid ||
          (ee(It),
          !(G.length > 0) &&
            (e ? st : it)(
              s,
              i,
              _.pending
                ? () => {
                    let e = re.current?.save;
                    if (e == null) throw Error(`unavailable`);
                    return e();
                  }
                : void 0,
            ));
      }),
      (t[89] = i),
      (t[90] = K),
      (t[91] = R),
      (t[92] = s),
      (t[93] = G),
      (t[94] = _),
      (t[95] = Xe))
    : (Xe = t[95]);
  let Y = Xe,
    Qe;
  if (
    t[96] !== d ||
    t[97] !== z ||
    t[98] !== w ||
    t[99] !== i ||
    t[100] !== J ||
    t[101] !== j ||
    t[102] !== oe ||
    t[103] !== B ||
    t[104] !== p ||
    t[105] !== T ||
    t[106] !== c ||
    t[107] !== A ||
    t[108] !== K ||
    t[109] !== P ||
    t[110] !== V ||
    t[111] !== ae ||
    t[112] !== H ||
    t[113] !== R ||
    t[114] !== L ||
    t[115] !== S ||
    t[116] !== o ||
    t[117] !== h ||
    t[118] !== U ||
    t[119] !== Y ||
    t[120] !== F ||
    t[121] !== q ||
    t[122] !== s ||
    t[123] !== W ||
    t[124] !== C ||
    t[125] !== N ||
    t[126] !== I ||
    t[127] !== M ||
    t[128] !== Je ||
    t[129] !== f ||
    t[130] !== _
  ) {
    let e;
    t[132] === c
      ? (e = t[133])
      : ((e = c.formatMessage({
          id: `restricted.environmentSetup.sidePanel.form`,
          defaultMessage: `Environment configuration`,
          description: `Accessible label for the cloud environment side-panel configuration form`,
        })),
        (t[132] = c),
        (t[133] = e));
    let n;
    t[134] === Y
      ? (n = t[135])
      : ((n = (e) => {
          (e.preventDefault(), Y(!1));
        }),
        (t[134] = Y),
        (t[135] = n));
    let r = `${d}:${f}:${i}`,
      a = `${p}-name-error`,
      l;
    t[136] !== i || t[137] !== J || t[138] !== s
      ? ((l = (e) => {
          (J(), me(s, i, { name: e, phase: `collecting_input` }));
        }),
        (t[136] = i),
        (t[137] = J),
        (t[138] = s),
        (t[139] = l))
      : (l = t[139]);
    let m;
    t[140] !== j.name ||
    t[141] !== K ||
    t[142] !== H ||
    t[143] !== h ||
    t[144] !== r ||
    t[145] !== a ||
    t[146] !== l
      ? ((m = (0, $.jsx)(
          St,
          {
            name: j.name,
            isReadOnly: K,
            issue: H,
            errorId: a,
            saveAttempt: h,
            onNameChange: l,
          },
          r,
        )),
        (t[140] = j.name),
        (t[141] = K),
        (t[142] = H),
        (t[143] = h),
        (t[144] = r),
        (t[145] = a),
        (t[146] = l),
        (t[147] = m))
      : (m = t[147]);
    let ee;
    t[148] === j.creatorName
      ? (ee = t[149])
      : ((ee =
          j.creatorName != null &&
          (0, $.jsxs)(`div`, {
            className: `flex items-center gap-2 text-sm text-secondary select-none`,
            children: [
              (0, $.jsx)(u, {
                id: `settings.localEnvironments.catalog.editor.creator`,
                defaultMessage: `Created by {creator}`,
                description: `Label identifying the creator of a cloud environment`,
                values: { creator: j.creatorName },
              }),
              (0, $.jsx)(Ge, { alt: ``, name: j.creatorName, src: null }),
            ],
          })),
        (t[148] = j.creatorName),
        (t[149] = ee));
    let g;
    t[150] !== m || t[151] !== ee
      ? ((g = (0, $.jsxs)(`div`, {
          className: `flex min-w-0 flex-wrap items-center gap-2`,
          children: [m, ee],
        })),
        (t[150] = m),
        (t[151] = ee),
        (t[152] = g))
      : (g = t[152]);
    let ne;
    t[153] === M ? (ne = t[154]) : ((ne = !1), (t[153] = M), (t[154] = ne));
    let v;
    t[155] !== g || t[156] !== ne
      ? ((v = (0, $.jsxs)(`div`, {
          className: `flex flex-col gap-2`,
          children: [g, ne],
        })),
        (t[155] = g),
        (t[156] = ne),
        (t[157] = v))
      : (v = t[157]);
    let y = `${d}:${f}:${i}`,
      b;
    t[158] === J
      ? (b = t[159])
      : ((b = (e, t) => {
          (J(), te({ pending: e, valid: t }));
        }),
        (t[158] = J),
        (t[159] = b));
    let x;
    t[160] !== I || t[161] !== M?.reviewedDraft
      ? ((x = I?.draft == null ? void 0 : we(I, M?.reviewedDraft)),
        (t[160] = I),
        (t[161] = M?.reviewedDraft),
        (t[162] = x))
      : (x = t[162]);
    let E = C === `connections`,
      D;
    t[163] !== i || t[164] !== J || t[165] !== s
      ? ((D = (e) => {
          (J(), me(s, i, { ...e, phase: `collecting_input` }));
        }),
        (t[163] = i),
        (t[164] = J),
        (t[165] = s),
        (t[166] = D))
      : (D = t[166]);
    let O;
    t[167] !== L || t[168] !== I
      ? ((O = Me(I, L)), (t[167] = L), (t[168] = I), (t[169] = O))
      : (O = t[169]);
    let k;
    t[170] !== d ||
    t[171] !== i ||
    t[172] !== J ||
    t[173] !== L ||
    t[174] !== s ||
    t[175] !== M ||
    t[176] !== f
      ? ((k =
          M == null
            ? void 0
            : (e, t) => {
                let n = {
                  currentStep: L?.currentStep ?? 0,
                  ...L,
                  environmentVariables: e,
                  removedEnvironmentVariableNames: [
                    ...(L?.removedEnvironmentVariableNames ?? []),
                    ...t,
                  ],
                  environmentVariablesOwner: { accountId: d, userId: f },
                };
                (J(n),
                  s.set(Ie, i, n),
                  me(s, i, {
                    phase: `collecting_input`,
                    environmentVariableNames: e.map(Ft),
                  }));
              }),
        (t[170] = d),
        (t[171] = i),
        (t[172] = J),
        (t[173] = L),
        (t[174] = s),
        (t[175] = M),
        (t[176] = f),
        (t[177] = k))
      : (k = t[177]);
    let se = (I?.draft ?? I)?.network_policy,
      ce;
    t[178] !== j ||
    t[179] !== K ||
    t[180] !== V ||
    t[181] !== L ||
    t[182] !== W ||
    t[183] !== I ||
    t[184] !== M ||
    t[185] !== Je ||
    t[186] !== y ||
    t[187] !== b ||
    t[188] !== x ||
    t[189] !== E ||
    t[190] !== D ||
    t[191] !== O ||
    t[192] !== k ||
    t[193] !== se
      ? ((ce = (0, $.jsx)(
          tt,
          {
            vpnRef: re,
            onVpnPendingChange: b,
            configuration: M,
            draft: j,
            scriptBaseline: x,
            isReadOnly: K,
            issues: V,
            revealConnections: E,
            onDraftChange: D,
            panelState: L,
            secrets: W,
            environmentVariables: O,
            setEnvironmentVariables: k,
            config: I,
            serverNetworkPolicy: se,
            setSecrets: Je,
          },
          y,
        )),
        (t[178] = j),
        (t[179] = K),
        (t[180] = V),
        (t[181] = L),
        (t[182] = W),
        (t[183] = I),
        (t[184] = M),
        (t[185] = Je),
        (t[186] = y),
        (t[187] = b),
        (t[188] = x),
        (t[189] = E),
        (t[190] = D),
        (t[191] = O),
        (t[192] = k),
        (t[193] = se),
        (t[194] = ce))
      : (ce = t[194]);
    let le;
    t[195] !== K || t[196] !== ce
      ? ((le = (0, $.jsx)(`fieldset`, {
          className: `flex min-w-0 flex-col gap-6`,
          disabled: K,
          children: ce,
        })),
        (t[195] = K),
        (t[196] = ce),
        (t[197] = le))
      : (le = t[197]);
    let ue;
    t[198] !== p ||
    t[199] !== e ||
    t[200] !== n ||
    t[201] !== v ||
    t[202] !== le
      ? ((ue = (0, $.jsxs)(`form`, {
          id: p,
          ref: ie,
          "aria-label": e,
          className: `flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto p-panel`,
          noValidate: !0,
          onSubmit: n,
          children: [v, le],
        })),
        (t[198] = p),
        (t[199] = e),
        (t[200] = n),
        (t[201] = v),
        (t[202] = le),
        (t[203] = ue))
      : (ue = t[203]);
    let de;
    t[204] !== i || t[205] !== S || t[206] !== Y || t[207] !== _
      ? ((de =
          S != null &&
          (0, qt.createPortal)(
            (0, $.jsx)(pt, {
              conversationId: i,
              hasPendingVpn: _.pending,
              pill: {
                onReview: () => Ve(ie.current),
                onSaveAndPublish: () => Y(!0),
              },
            }),
            S,
          )),
        (t[204] = i),
        (t[205] = S),
        (t[206] = Y),
        (t[207] = _),
        (t[208] = de))
      : (de = t[208]);
    let fe;
    t[209] !== z ||
    t[210] !== w ||
    t[211] !== i ||
    t[212] !== oe ||
    t[213] !== B ||
    t[214] !== p ||
    t[215] !== T ||
    t[216] !== A ||
    t[217] !== K ||
    t[218] !== P ||
    t[219] !== V ||
    t[220] !== ae ||
    t[221] !== R ||
    t[222] !== U ||
    t[223] !== F ||
    t[224] !== q ||
    t[225] !== N ||
    t[226] !== M ||
    t[227] !== _
      ? ((fe =
          M == null
            ? null
            : (0, $.jsx)(`div`, {
                className: `shrink-0 border-t border-default p-panel`,
                children: (0, $.jsx)(pt, {
                  conversationId: i,
                  hasPendingVpn: _.pending,
                  inFooter: !0,
                  size: `dialog`,
                  editingSummary: (0, $.jsx)(ht, { conversationId: i }),
                  editingError:
                    V.length > 0
                      ? {
                          ...U,
                          content: (0, $.jsxs)(`div`, {
                            className: `flex min-w-0 flex-col gap-2`,
                            children: [
                              U.content,
                              B.length > 0 && F instanceof Re
                                ? (0, $.jsx)(`p`, {
                                    className: `min-w-0 flex-1 text-sm text-secondary`,
                                    children: (0, $.jsx)(Ye, {
                                      name: F.variableName,
                                    }),
                                  })
                                : (0, $.jsx)(Ze, {
                                    issues: z ? V.filter(Pt) : V,
                                    announce: !1,
                                  }),
                            ],
                          }),
                        }
                      : void 0,
                  editingActions: (0, $.jsx)(mt, {
                    form: p,
                    size: `dialog`,
                    color: `secondary`,
                    loading: P,
                    disabled:
                      K ||
                      R ||
                      !_.valid ||
                      ae.includes(`variables`) ||
                      (N == null && (!w || T) && !_.pending),
                    tooltipContent: q,
                    type: `submit`,
                    children: (0, $.jsx)(u, {
                      id: `environmentSetup.sidePanel.saveChanges`,
                      defaultMessage: `Save draft`,
                      description: `Button that saves cloud environment settings from the side-panel editor. Publishing changes to the environment contents is a separate action.`,
                    }),
                  }),
                  children: z
                    ? (0, $.jsx)(ut, { conversationId: i })
                    : (0, $.jsx)(rt, {
                        info: oe,
                        disabled: A,
                        includeSaveFailure: !1,
                      }),
                }),
              })),
        (t[209] = z),
        (t[210] = w),
        (t[211] = i),
        (t[212] = oe),
        (t[213] = B),
        (t[214] = p),
        (t[215] = T),
        (t[216] = A),
        (t[217] = K),
        (t[218] = P),
        (t[219] = V),
        (t[220] = ae),
        (t[221] = R),
        (t[222] = U),
        (t[223] = F),
        (t[224] = q),
        (t[225] = N),
        (t[226] = M),
        (t[227] = _),
        (t[228] = fe))
      : (fe = t[228]);
    let pe;
    (t[229] !== ue || t[230] !== de || t[231] !== fe
      ? ((pe = (0, $.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col bg-surface`,
          children: [ue, de, fe],
        })),
        (t[229] = ue),
        (t[230] = de),
        (t[231] = fe),
        (t[232] = pe))
      : (pe = t[232]),
      (Qe = o({ headerRows: [], content: pe })),
      (t[96] = d),
      (t[97] = z),
      (t[98] = w),
      (t[99] = i),
      (t[100] = J),
      (t[101] = j),
      (t[102] = oe),
      (t[103] = B),
      (t[104] = p),
      (t[105] = T),
      (t[106] = c),
      (t[107] = A),
      (t[108] = K),
      (t[109] = P),
      (t[110] = V),
      (t[111] = ae),
      (t[112] = H),
      (t[113] = R),
      (t[114] = L),
      (t[115] = S),
      (t[116] = o),
      (t[117] = h),
      (t[118] = U),
      (t[119] = Y),
      (t[120] = F),
      (t[121] = q),
      (t[122] = s),
      (t[123] = W),
      (t[124] = C),
      (t[125] = N),
      (t[126] = I),
      (t[127] = M),
      (t[128] = Je),
      (t[129] = f),
      (t[130] = _),
      (t[131] = Qe));
  } else Qe = t[131];
  return Qe;
}
function Pt(e) {
  let { code: t } = e;
  return t !== `conflict`;
}
function Ft(e) {
  let { name: t } = e;
  return t;
}
function It(e) {
  return e + 1;
}
function Lt(e) {
  let { name: t } = e;
  return t.trim().length > 0 ? [t.trim()] : [];
}
function Rt(e) {
  let { code: t } = e;
  return t === `unconfirmed` || t === `unavailable`;
}
function zt(e) {
  let { code: t } = e;
  return t === `conflict`;
}
function Bt(e) {
  let { code: t } = e;
  return t === `permission`;
}
function Vt(e) {
  let { code: t } = e;
  return t === `authentication`;
}
function Ht(e) {
  let { code: t } = e;
  return t === `conflict`;
}
function Ut(e) {
  let { field: t } = e;
  return t === `name`;
}
function Wt(e, t) {
  return { id: t, name: e, value: `` };
}
var Gt, Kt, qt, $;
function Jt() {
  return (Jt = e(() => {
    ((Gt = M()),
      T(),
      (Kt = C()),
      (qt = _()),
      f(),
      re(),
      A(),
      t(),
      be(),
      Ne(),
      h(),
      p(),
      ot(),
      K(),
      ct(),
      I(),
      yt(),
      Qe(),
      Ue(),
      xt(),
      nt(),
      ft(),
      q(),
      B(),
      G(),
      Je(),
      V(),
      R(),
      Et(),
      lt(),
      z(),
      _e(),
      dt(),
      Y(),
      W(),
      L(),
      H(),
      Ke(),
      jt(),
      ($ = w()));
  }))();
}
function Yt(e) {
  let t = (0, Xt.c)(17),
    { conversationId: r, onClose: i, renderSlots: a } = e,
    o = a === void 0 ? n : a,
    c = b(J, se(r) ? r : null),
    l = b(s, se(r) ? r : null),
    d = b(te, r) ?? c?.conversationId;
  if (d != null) {
    let e;
    return (
      t[0] !== d || t[1] !== i || t[2] !== o
        ? ((e = (0, Zt.jsx)(Mt, {
            conversationId: d,
            onClose: i,
            renderSlots: o,
          })),
          (t[0] = d),
          (t[1] = i),
          (t[2] = o),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  if (c == null) {
    let e;
    return (
      t[4] === o
        ? (e = t[5])
        : ((e = o({ headerRows: [], content: null })), (t[4] = o), (t[5] = e)),
      e
    );
  }
  let f;
  if (t[6] !== c.name || t[7] !== o || t[8] !== l?.status) {
    let e;
    t[10] === c.name
      ? (e = t[11])
      : ((e = (0, Zt.jsx)(`div`, {
          className: `flex h-toolbar min-w-0 shrink-0 items-center gap-2 px-toolbar`,
          children: (0, Zt.jsx)(`span`, {
            className: `truncate text-lg font-medium select-none`,
            children: c.name,
          }),
        })),
        (t[10] = c.name),
        (t[11] = e));
    let n;
    t[12] === l?.status
      ? (n = t[13])
      : ((n =
          l?.status === `failed`
            ? (0, Zt.jsx)(`p`, {
                className: `p-panel text-sm text-secondary`,
                role: `alert`,
                children: (0, Zt.jsx)(u, {
                  id: `restricted.environmentSetup.onboarding.creationFailed`,
                  defaultMessage: `Couldn’t create the environment. Try again to continue setup`,
                  description: `Environment configuration panel error after environment acquisition fails`,
                }),
              })
            : (0, Zt.jsx)(Dt, {
                loadingLabel: (0, Zt.jsx)(u, {
                  id: `restricted.environmentSetup.onboarding.loadingConfiguration`,
                  defaultMessage: `Creating environment configuration…`,
                  description: `Status in the environment configuration panel before the creation request returns`,
                }),
              })),
        (t[12] = l?.status),
        (t[13] = n));
    let r;
    (t[14] !== e || t[15] !== n
      ? ((r = (0, Zt.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col bg-surface`,
          children: [e, n],
        })),
        (t[14] = e),
        (t[15] = n),
        (t[16] = r))
      : (r = t[16]),
      (f = o({ headerRows: [], content: r })),
      (t[6] = c.name),
      (t[7] = o),
      (t[8] = l?.status),
      (t[9] = f));
  } else f = t[9];
  return f;
}
var Xt, Zt;
function Qt() {
  return (Qt = e(() => {
    ((Xt = M()), T(), N(), f(), re(), y(), qe(), Jt(), jt(), (Zt = w()));
  }))();
}
Qt();
export { Yt as EnvironmentSetupTabPanel };
//# sourceMappingURL=tab-panel-e64d51032c08.js.map
