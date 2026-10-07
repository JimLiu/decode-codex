import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  $Xt as r,
  Bb as i,
  CEt as a,
  CTt as o,
  Cin as s,
  D3 as c,
  DM as l,
  Din as u,
  Dqt as d,
  EEt as f,
  EU as p,
  Ey as m,
  FE as h,
  FU as g,
  Fy as _,
  G6 as v,
  GJt as y,
  GS as b,
  H7 as x,
  HMt as S,
  Hcn as C,
  IE as w,
  IHt as T,
  Ijt as E,
  KJt as D,
  KNt as O,
  KS as k,
  Ljt as A,
  ME as j,
  MKt as M,
  MS as N,
  NS as P,
  Nin as F,
  Ny as I,
  O5t as L,
  Oet as R,
  Oin as z,
  PE as B,
  RC as V,
  RTt as H,
  Rin as U,
  Ry as W,
  Sin as G,
  Ty as ee,
  U3 as K,
  U6t as q,
  US as te,
  UTt as ne,
  Ucn as re,
  W6t as ie,
  WMt as ae,
  WS as oe,
  WTt as se,
  Y5t as ce,
  YS as le,
  ZA as ue,
  ZRt as de,
  ZS as fe,
  ZTt as pe,
  _3 as me,
  _7 as he,
  _7t as ge,
  _E as _e,
  cfn as ve,
  d_ as ye,
  dtt as be,
  eC as xe,
  eln as Se,
  f7t as Ce,
  f_ as we,
  gC as Te,
  i7t as Ee,
  jEt as De,
  kEt as Oe,
  m7t as ke,
  mC as Ae,
  mE as je,
  qS as Me,
  sfn as Ne,
  tC as Pe,
  vYt as Fe,
  vtt as Ie,
  wM as Le,
  y7t as Re,
  yTt as ze,
  zC as Be,
  zTt as Ve,
  zb as He,
  zy as Ue,
} from "./app-shared-122c56612a72.js";
import {
  Amt as We,
  Cmt as Ge,
  Emt as Ke,
  FC as qe,
  Fmt as Je,
  GD as Ye,
  GS as Xe,
  IC as Ze,
  JB as Qe,
  Jpt as $e,
  KC as et,
  Lmt as tt,
  MC as nt,
  Mmt as rt,
  NC as it,
  PC as at,
  Pmt as ot,
  Smt as st,
  Tmt as ct,
  UC as lt,
  US as ut,
  Upt as dt,
  WC as ft,
  WD as pt,
  WS as mt,
  Wpt as ht,
  XS as gt,
  YB as _t,
  ZS as vt,
  aC as yt,
  aO as bt,
  cC as xt,
  dC as St,
  eMn as Ct,
  fX as wt,
  iC as Tt,
  imt as Et,
  jC as Dt,
  jmt as Ot,
  kmt as kt,
  lC as At,
  nC as jt,
  nmt as Mt,
  omt as Nt,
  qC as Pt,
  qS as Ft,
  qpt as It,
  rC as Lt,
  rMn as Rt,
  rmt as zt,
  sC as Bt,
  sO as Vt,
  smt as Ht,
  tC as Ut,
  uC as Wt,
  uX as Gt,
  vmt as Kt,
  wmt as qt,
  xmt as Jt,
  ymt as Yt,
} from "./app-initial-69cd8dbddec5.js";
import { _y as Xt, gy as Zt } from "./app-primary-1a9a7a89414a.js";
import { n as Qt, t as $t } from "./settings-loading-row-6008cab4f8c4.js";
import { r as en, t as tn } from "./hooks-settings-route-8191acda142e.js";
import {
  n as nn,
  o as rn,
  r as an,
  t as on,
} from "./use-external-agent-import-setup-actions-a851b347b5fc.js";
import { n as sn, r as cn, t as ln } from "./setup-d2300c7946ee.js";
import { n as un, t as dn } from "./settings-row-disclosure-e498c3db5b64.js";
function fn(e) {
  let n = (0, hn.c)(45),
    {
      isImportContextLoading: r,
      latestSuccessfulImportAtMs: i,
      workspaceRoots: a,
    } = e,
    o = ke(y),
    c = U(),
    l = Re(rt),
    u = ae(Et),
    f;
  n[0] === u ? (f = n[1]) : ((f = Nt(u)), (n[0] = u), (n[1] = f));
  let p = f,
    m = zt(),
    g;
  n[2] !== p || n[3] !== m || n[4] !== a
    ? ((g = {
        enabled: !0,
        hostId: d,
        providers: p,
        sessionLimits: m,
        workspaceRoots: a,
      }),
      (n[2] = p),
      (n[3] = m),
      (n[4] = a),
      (n[5] = g))
    : (g = n[5]);
  let {
      detectedItems: _,
      isDetecting: v,
      isDetectionError: b,
      refetchDetectedItems: x,
      unsupportedProjects: S,
    } = ht(g),
    w,
    D,
    O,
    k,
    A,
    M,
    N;
  if (
    n[6] !== _ ||
    n[7] !== c ||
    n[8] !== v ||
    n[9] !== b ||
    n[10] !== r ||
    n[11] !== i ||
    n[12] !== x ||
    n[13] !== l ||
    n[14] !== o ||
    n[15] !== m ||
    n[16] !== S
  ) {
    let e = Tt(_),
      a = l?.hostId === d,
      u =
        a && l != null
          ? Lt({ detectedItems: l.items, intl: c, providerIds: Tt(l.items) })
          : null;
    k = v || r;
    let f = (n, r) => {
        let i = Lt({ detectedItems: _, intl: c, providerIds: [n] });
        i != null &&
          (t(o, T, { source: `settings`, action: `shown`, ...jt(i, Ut(i), e) }),
          mt(o, {
            hostId: d,
            items: _,
            preselectedProviderIds: [n],
            restoreFocus: r,
            sessionLimits: m,
            source: `settings`,
          }));
      },
      p;
    n[24] === x
      ? (p = n[25])
      : ((p = () => {
          x();
        }),
        (n[24] = x),
        (n[25] = p));
    let g = p;
    ((O = gt), (M = Xe));
    let y;
    n[26] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((y = (0, J.jsx)(F, {
          id: `settings.agent.importSettings.sectionTitle.v2`,
          defaultMessage: `Import from another AI app`,
          description: `Settings section heading for importing configuration, projects, and chat history from a different AI coding app`,
        })),
        (n[26] = y))
      : (y = n[26]);
    let P =
      e.length === 0
        ? null
        : (0, J.jsx)(F, {
            id: `settings.agent.importSettings.sectionDescription`,
            defaultMessage: `Detected setup that can be added to {appName}`,
            description: `Description for the detected external agent apps that can be imported`,
            values: { appName: E },
          });
    (n[27] === P
      ? (N = n[28])
      : ((N = (0, J.jsx)(gt.Header, { title: y, subtitle: P })),
        (n[27] = P),
        (n[28] = N)),
      (D = gt.Content),
      (w = ee),
      (A = a
        ? (0, J.jsx)(I, {
            label: (0, J.jsx)(F, {
              id: `settings.agent.importSettings.importingLabel`,
              defaultMessage: `Import in progress`,
              description: `Settings row label shown while an external agent import is running`,
            }),
            description:
              u == null
                ? null
                : (0, J.jsx)(s, {
                    type: `unit`,
                    value: u.customizeItems.map(mn),
                  }),
            control: (0, J.jsx)(h, { className: `icon-xs` }),
          })
        : k
          ? (0, J.jsx)(I, {
              label: (0, J.jsx)(F, {
                id: `settings.agent.importSettings.loadingLabel.v2`,
                defaultMessage: `Checking for imports`,
                description: `Label shown while external agent setup is loading`,
              }),
              description: (0, J.jsx)(F, {
                id: `settings.agent.importSettings.detectingDescription.v2`,
                defaultMessage: `Looking for compatible setup, projects, and recent chats`,
                description: `Description shown while checking for external agent setup`,
              }),
              control: (0, J.jsx)(h, { className: `icon-xs` }),
            })
          : b
            ? (0, J.jsx)(I, {
                label: (0, J.jsx)(F, {
                  id: `settings.import.error.label`,
                  defaultMessage: `Couldn't check for imports`,
                  description: `Settings row label shown when external agent setup detection fails`,
                }),
                description: (0, J.jsx)(F, {
                  id: `settings.import.error.description`,
                  defaultMessage: `Try again to look for compatible setup, projects, and recent chats`,
                  description: `Settings row description shown when external agent setup detection fails`,
                }),
                control: (0, J.jsx)(j, {
                  color: `secondary`,
                  size: `toolbar`,
                  onClick: g,
                  children: (0, J.jsx)(F, {
                    id: `settings.import.error.retry`,
                    defaultMessage: `Retry`,
                    description: `Button label to retry external agent setup detection`,
                  }),
                }),
              })
            : e.length === 0 && S.length === 0 && i == null
              ? (0, J.jsx)(I, {
                  label: (0, J.jsx)(F, {
                    id: `settings.import.empty.label`,
                    defaultMessage: `Import from other AI apps`,
                    description: `Settings row label shown when no external agent setup can currently be imported`,
                  }),
                  description: (0, J.jsx)(F, {
                    id: `settings.import.empty.description`,
                    defaultMessage: `No importable setup found`,
                    description: `Settings row description shown when no external agent setup can currently be imported`,
                  }),
                  control: (0, J.jsx)(j, {
                    color: `secondary`,
                    size: `toolbar`,
                    disabled: !0,
                    children: (0, J.jsx)(F, {
                      id: `settings.import.empty.button`,
                      defaultMessage: `Import`,
                      description: `Disabled import button shown when no external agent setup can currently be imported`,
                    }),
                  }),
                })
              : e.length === 0 && S.length === 0
                ? (0, J.jsx)(I, {
                    label: (0, J.jsx)(F, {
                      id: `settings.import.empty.noNewItems`,
                      defaultMessage: `No new items found`,
                      description: `Settings row label shown when a previous import exists and no additional external agent setup is available`,
                    }),
                    description:
                      i == null
                        ? null
                        : (0, J.jsx)(F, {
                            id: `settings.import.empty.lastImported`,
                            defaultMessage: `Last imported {relativeTime} ago`,
                            description: `Description showing when another local agent setup was last imported`,
                            values: {
                              relativeTime: (0, J.jsx)(
                                Gt,
                                { dateString: new Date(i).toISOString() },
                                `last-imported-at`,
                              ),
                            },
                          }),
                    control: (0, J.jsx)(j, {
                      color: `secondary`,
                      size: `toolbar`,
                      onClick: g,
                      children: (0, J.jsx)(F, {
                        id: `settings.import.empty.checkAgain`,
                        defaultMessage: `Check again`,
                        description: `Button label to check again for importable external agent setup`,
                      }),
                    }),
                  })
                : e.map((e) => {
                    let t = gn[e],
                      n = Je(c, e);
                    return (0, J.jsx)(
                      I,
                      {
                        icon: (0, J.jsx)(`div`, {
                          "aria-hidden": !0,
                          className: C(
                            `flex size-10 shrink-0 items-center justify-center rounded-xl`,
                            e === `cursor`
                              ? `text-default`
                              : `bg-chart-orange text-inverse`,
                          ),
                          children: (0, J.jsx)(t, { className: `size-10` }),
                        }),
                        label: n,
                        control: (0, J.jsx)(j, {
                          "aria-label": c.formatMessage(
                            {
                              id: `settings.agent.importSettings.importProviderAriaLabel`,
                              defaultMessage: `Import from {provider}`,
                              description: `Accessible button label to import setup from a specific external agent app`,
                            },
                            { provider: n },
                          ),
                          color: `secondary`,
                          size: `toolbar`,
                          onClick: (t) => {
                            let n = t.currentTarget;
                            f(e, () => n.focus());
                          },
                          children: (0, J.jsx)(F, {
                            id: `settings.agent.importSettings.importProvider`,
                            defaultMessage: `Import`,
                            description: `Button label to review and import setup from a detected external agent app`,
                          }),
                        }),
                      },
                      e,
                    );
                  })),
      (n[6] = _),
      (n[7] = c),
      (n[8] = v),
      (n[9] = b),
      (n[10] = r),
      (n[11] = i),
      (n[12] = x),
      (n[13] = l),
      (n[14] = o),
      (n[15] = m),
      (n[16] = S),
      (n[17] = w),
      (n[18] = D),
      (n[19] = O),
      (n[20] = k),
      (n[21] = A),
      (n[22] = M),
      (n[23] = N));
  } else
    ((w = n[17]),
      (D = n[18]),
      (O = n[19]),
      (k = n[20]),
      (A = n[21]),
      (M = n[22]),
      (N = n[23]));
  let P;
  n[29] !== k || n[30] !== b || n[31] !== S
    ? ((P =
        !k && !b && S.length > 0
          ? (0, J.jsx)(I, {
              icon: (0, J.jsx)(Zt, {
                className: `icon-2xs shrink-0 text-warning`,
              }),
              label: (0, J.jsx)(F, {
                id: `settings.import.unsupportedProjects.label`,
                defaultMessage: `{count, plural, one {# project can't be imported} other {# projects can't be imported}}`,
                description: `Settings row label shown when detected external agent projects cannot be imported`,
                values: { count: S.length },
              }),
              description: (0, J.jsx)(F, {
                id: `settings.import.unsupportedProjects.description`,
                defaultMessage: `{projects} {count, plural, one {uses} other {use}} an unsupported project configuration`,
                description: `Settings row description listing detected external agent projects that cannot be imported`,
                values: {
                  count: S.length,
                  projects: (0, J.jsx)(
                    s,
                    { type: `conjunction`, value: S.map(pn) },
                    `unsupported-projects`,
                  ),
                },
              }),
              control: null,
            })
          : null),
      (n[29] = k),
      (n[30] = b),
      (n[31] = S),
      (n[32] = P))
    : (P = n[32]);
  let L;
  n[33] !== w || n[34] !== A || n[35] !== P
    ? ((L = (0, J.jsxs)(w, { children: [A, P] })),
      (n[33] = w),
      (n[34] = A),
      (n[35] = P),
      (n[36] = L))
    : (L = n[36]);
  let R;
  n[37] !== D || n[38] !== L
    ? ((R = (0, J.jsx)(D, { children: L })),
      (n[37] = D),
      (n[38] = L),
      (n[39] = R))
    : (R = n[39]);
  let z;
  return (
    n[40] !== O || n[41] !== M || n[42] !== N || n[43] !== R
      ? ((z = (0, J.jsxs)(O, { id: M, children: [N, R] })),
        (n[40] = O),
        (n[41] = M),
        (n[42] = N),
        (n[43] = R),
        (n[44] = z))
      : (z = n[44]),
    z
  );
}
function pn(e) {
  return e.name;
}
function mn(e) {
  return e.title;
}
var hn, J, gn;
function _n() {
  return (_n = e(() => {
    ((hn = Ne()),
      M(),
      re(),
      Ce(),
      z(),
      A(),
      B(),
      wt(),
      w(),
      ut(),
      Ot(),
      Ft(),
      tt(),
      Ht(),
      Mt(),
      dt(),
      Ze(),
      at(),
      nt(),
      Xt(),
      yt(),
      de(),
      D(),
      vt(),
      _(),
      m(),
      O(),
      S(),
      (J = Se()),
      (gn = { "claude-code": qe, "claude-cowork": it, cursor: Dt }));
  }))();
}
function vn(e) {
  let t = (0, Sn.c)(20),
    { category: n, history: r } = e,
    i = Ee(),
    a,
    o;
  if (t[0] !== n.itemType || t[1] !== r.failures || t[2] !== r.successes) {
    let e;
    t[5] === n.itemType
      ? (e = t[6])
      : ((e = (e) => e.itemType === n.itemType),
        (t[5] = n.itemType),
        (t[6] = e));
    let i = r.successes.filter(e),
      s;
    t[7] === n.itemType
      ? (s = t[8])
      : ((s = (e) => e.itemType === n.itemType),
        (t[7] = n.itemType),
        (t[8] = s));
    let c = r.failures.filter(s),
      l;
    (t[9] === n.itemType
      ? (l = t[10])
      : ((l = (e, t) =>
          n.itemType === `SESSIONS`
            ? (0, Y.jsx)(
                yn,
                { status: `success`, target: e.target },
                `success-${t}`,
              )
            : (0, Y.jsx)(
                bn,
                {
                  itemType: n.itemType,
                  label: e.source,
                  status: `success`,
                  target: e.target,
                },
                `success-${t}`,
              )),
        (t[9] = n.itemType),
        (t[10] = l)),
      (a = i.map(l)));
    let u;
    (t[11] === n.itemType
      ? (u = t[12])
      : ((u = (e, t) =>
          n.itemType === `SESSIONS`
            ? (0, Y.jsx)(
                yn,
                { failureMessage: e.message, status: `error` },
                `failure-${t}`,
              )
            : (0, Y.jsx)(
                bn,
                {
                  itemType: n.itemType,
                  failureMessage: e.message,
                  label: e.source,
                  status: `error`,
                },
                `failure-${t}`,
              )),
        (t[11] = n.itemType),
        (t[12] = u)),
      (o = c.map(u)),
      (t[0] = n.itemType),
      (t[1] = r.failures),
      (t[2] = r.successes),
      (t[3] = a),
      (t[4] = o));
  } else ((a = t[3]), (o = t[4]));
  let s;
  t[13] !== n.itemType || t[14] !== i
    ? ((s =
        n.itemType === `HOOKS`
          ? (0, Y.jsx)(I, {
              variant: `nested`,
              label: (0, Y.jsx)(F, {
                id: `settings.import.history.details.reviewHooks`,
                defaultMessage: `Manage imported hooks`,
                description: `Label for the inline action to manage imported hooks`,
              }),
              control: (0, Y.jsx)(j, {
                color: `ghost`,
                onClick: () => {
                  i(tn({ hostId: d }));
                },
                children: (0, Y.jsx)(F, {
                  id: `settings.import.history.details.openHooks`,
                  defaultMessage: `Open hooks settings`,
                  description: `Button label to open hooks settings from imported hooks`,
                }),
              }),
            })
          : null),
      (t[13] = n.itemType),
      (t[14] = i),
      (t[15] = s))
    : (s = t[15]);
  let c;
  return (
    t[16] !== a || t[17] !== o || t[18] !== s
      ? ((c = (0, Y.jsxs)(Y.Fragment, { children: [a, o, s] })),
        (t[16] = a),
        (t[17] = o),
        (t[18] = s),
        (t[19] = c))
      : (c = t[19]),
    c
  );
}
function yn(e) {
  let t = (0, Sn.c)(19),
    n = U(),
    r = Ee(),
    i;
  t[0] !== e.status || t[1] !== e.target
    ? ((i = e.status === `success` && e.target != null ? L(e.target) : null),
      (t[0] = e.status),
      (t[1] = e.target),
      (t[2] = i))
    : (i = t[2]);
  let a = i,
    o;
  t[3] === a
    ? (o = t[4])
    : ((o = a == null ? null : { hostId: d, threadId: a }),
      (t[3] = a),
      (t[4] = o));
  let s = ge(l, o),
    c = ge(Le, a),
    u = s ?? c?.title,
    f;
  t[5] === e.status
    ? (f = t[6])
    : ((f =
        e.status === `error`
          ? (0, Y.jsx)(je, {
              className: `shrink-0 text-danger`,
              "aria-hidden": !1,
              legacyIcon: Zt,
              asset16: He,
              legacyClassName: `icon-2xs`,
            })
          : null),
      (t[5] = e.status),
      (t[6] = f));
  let p;
  t[7] === u
    ? (p = t[8])
    : ((p =
        u ??
        (0, Y.jsx)(F, {
          id: `settings.import.history.details.untitledChat`,
          defaultMessage: `Untitled chat`,
          description: `Fallback title for an imported chat without a loaded thread title`,
        })),
      (t[7] = u),
      (t[8] = p));
  let m = e.status === `error` ? e.failureMessage : null,
    h;
  t[9] !== a || t[10] !== n || t[11] !== r || t[12] !== u
    ? ((h =
        a == null
          ? null
          : (0, Y.jsx)(j, {
              "aria-label":
                u == null
                  ? n.formatMessage({
                      id: `settings.import.history.details.openUntitledChat`,
                      defaultMessage: `Open untitled chat`,
                      description: `Accessible label to open an imported chat without a loaded thread title`,
                    })
                  : n.formatMessage(
                      {
                        id: `settings.import.history.details.openNamedChat`,
                        defaultMessage: `Open {title}`,
                        description: `Accessible label to open an imported chat by title`,
                      },
                      { title: u },
                    ),
              color: `ghost`,
              onClick: () => {
                r(q(a));
              },
              children: (0, Y.jsx)(F, {
                id: `settings.import.history.details.openChat`,
                defaultMessage: `Open chat`,
                description: `Button label to open an imported chat`,
              }),
            })),
      (t[9] = a),
      (t[10] = n),
      (t[11] = r),
      (t[12] = u),
      (t[13] = h))
    : (h = t[13]);
  let g;
  return (
    t[14] !== f || t[15] !== p || t[16] !== m || t[17] !== h
      ? ((g = (0, Y.jsx)(I, {
          variant: `nested`,
          icon: f,
          label: p,
          description: m,
          control: h,
        })),
        (t[14] = f),
        (t[15] = p),
        (t[16] = m),
        (t[17] = h),
        (t[18] = g))
      : (g = t[18]),
    g
  );
}
function bn(e) {
  let t = (0, Sn.c)(21),
    n = U(),
    r = Ee(),
    i = null;
  if (e.status === `error`) i = e.failureMessage;
  else if (e.target == null) {
    let e;
    (t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(F, {
          id: `settings.import.history.details.imported`,
          defaultMessage: `Imported`,
          description: `Fallback destination label for a successful import history detail item`,
        })),
        (t[0] = e))
      : (e = t[0]),
      (i = e));
  } else e.target !== e.label && (i = e.target);
  let a;
  t[1] !== e.itemType ||
  t[2] !== e.label ||
  t[3] !== e.status ||
  t[4] !== e.target
    ? ((a =
        e.status === `success` && e.label != null
          ? xn(e.itemType, e.label, e.target)
          : null),
      (t[1] = e.itemType),
      (t[2] = e.label),
      (t[3] = e.status),
      (t[4] = e.target),
      (t[5] = a))
    : (a = t[5]);
  let o = a,
    s;
  t[6] === e.label
    ? (s = t[7])
    : ((s =
        e.label ??
        (0, Y.jsx)(F, {
          id: `settings.import.history.details.unknownItem`,
          defaultMessage: `Imported item`,
          description: `Fallback label for an import history detail item without a source name`,
        })),
      (t[6] = e.label),
      (t[7] = s));
  let c = s,
    l;
  t[8] === e.status
    ? (l = t[9])
    : ((l =
        e.status === `error`
          ? (0, Y.jsx)(je, {
              className: `shrink-0 text-danger`,
              "aria-hidden": !1,
              legacyIcon: Zt,
              asset16: He,
              legacyClassName: `icon-2xs`,
            })
          : null),
      (t[8] = e.status),
      (t[9] = l));
  let u;
  t[10] !== n ||
  t[11] !== r ||
  t[12] !== o ||
  t[13] !== e.itemType ||
  t[14] !== e.label
    ? ((u =
        o == null
          ? null
          : (0, Y.jsx)(j, {
              "aria-label": n.formatMessage(
                {
                  id: `settings.import.history.details.openItem`,
                  defaultMessage: `Open {item}`,
                  description: `Accessible label to open an imported item`,
                },
                { item: e.label },
              ),
              color: `ghost`,
              onClick: () => {
                r(o, {
                  state:
                    e.itemType === `SKILLS` || e.itemType === `COMMANDS`
                      ? { initialHostId: d, initialTab: `skills` }
                      : void 0,
                });
              },
              children:
                e.itemType === `SKILLS` || e.itemType === `COMMANDS`
                  ? (0, Y.jsx)(F, {
                      id: `settings.import.history.details.openInSkills`,
                      defaultMessage: `Open in Skills`,
                      description: `Button label to open an imported skill or converted command in Skills`,
                    })
                  : e.itemType === `MCP_SERVER_CONFIG`
                    ? (0, Y.jsx)(F, {
                        id: `settings.import.history.details.openMcpSettings`,
                        defaultMessage: `Open MCP settings`,
                        description: `Button label to open an imported MCP server in settings`,
                      })
                    : (0, Y.jsx)(F, {
                        id: `settings.import.history.details.openPlugin`,
                        defaultMessage: `Open plugin`,
                        description: `Button label to open an imported plugin`,
                      }),
            })),
      (t[10] = n),
      (t[11] = r),
      (t[12] = o),
      (t[13] = e.itemType),
      (t[14] = e.label),
      (t[15] = u))
    : (u = t[15]);
  let f;
  return (
    t[16] !== i || t[17] !== c || t[18] !== l || t[19] !== u
      ? ((f = (0, Y.jsx)(I, {
          variant: `nested`,
          icon: l,
          label: c,
          description: i,
          control: u,
        })),
        (t[16] = i),
        (t[17] = c),
        (t[18] = l),
        (t[19] = u),
        (t[20] = f))
      : (f = t[20]),
    f
  );
}
function xn(e, t, n) {
  return e === `SKILLS` || e === `COMMANDS` || e === `MCP_SERVER_CONFIG`
    ? `${e === `MCP_SERVER_CONFIG` ? `/settings/mcp-settings` : `/skills`}?search=${encodeURIComponent(n ?? t)}`
    : e === `PLUGINS`
      ? ie({ hostId: d, pluginId: n ?? t })
      : null;
}
var Sn, Y;
function Cn() {
  return (Cn = e(() => {
    ((Sn = Ne()),
      i(),
      Ce(),
      Fe(),
      z(),
      ce(),
      ue(),
      B(),
      _e(),
      Xt(),
      en(),
      _(),
      O(),
      (Y = Se()));
  }))();
}
function wn(e) {
  let t = (0, In.c)(6),
    { defaultExpanded: n, entry: r, mcpServerStatuses: i } = e,
    a = n !== void 0 && n;
  if (r.kind === `running`) {
    let e;
    return (
      t[0] === r.runningImport
        ? (e = t[1])
        : ((e = (0, X.jsx)(Tn, { runningImport: r.runningImport })),
          (t[0] = r.runningImport),
          (t[1] = e)),
      e
    );
  }
  let o;
  return (
    t[2] !== a || t[3] !== r.history || t[4] !== i
      ? ((o = (0, X.jsx)(En, {
          defaultExpanded: a,
          history: r.history,
          mcpServerStatuses: i,
        })),
        (t[2] = a),
        (t[3] = r.history),
        (t[4] = i),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function Tn(e) {
  let t = (0, In.c)(6),
    { runningImport: n } = e,
    r = U(),
    i;
  if (t[0] !== r || t[1] !== n.items) {
    let e = Ge(n.items),
      a;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, X.jsx)(I, {
          label: (0, X.jsx)(F, {
            id: `settings.import.history.running`,
            defaultMessage: `Importing now`,
            description: `Header for an import history entry while its results are pending`,
          }),
          control: (0, X.jsx)(h, {
            className: `icon-xs shrink-0 text-secondary`,
          }),
        })),
        (t[3] = a))
      : (a = t[3]);
    let o;
    (t[4] === r
      ? (o = t[5])
      : ((o = (e) =>
          (0, X.jsx)(
            I,
            {
              variant: `nested`,
              label: ot(r, e),
              control: (0, X.jsx)(`span`, {
                className: `text-xs text-secondary`,
                children: (0, X.jsx)(F, {
                  id: `settings.import.history.runningBadge`,
                  defaultMessage: `Importing`,
                  description: `Status for an import history category while its results are pending`,
                }),
              }),
            },
            e,
          )),
        (t[4] = r),
        (t[5] = o)),
      (i = (0, X.jsxs)(ee, { children: [a, e.map(o)] })),
      (t[0] = r),
      (t[1] = n.items),
      (t[2] = i));
  } else i = t[2];
  return i;
}
function En(e) {
  let t = (0, In.c)(39),
    { defaultExpanded: n, history: r, mcpServerStatuses: i } = e,
    a = Jt(r),
    o = a.reduce(An, 0),
    s = a.reduce(kn, 0),
    c;
  t[0] !== r || t[1] !== i
    ? ((c = qt({ histories: [r], mcpServerStatuses: i })),
      (t[0] = r),
      (t[1] = i),
      (t[2] = c))
    : (c = t[2]);
  let l = c.length,
    u;
  t[3] === r.successes
    ? (u = t[4])
    : ((u = r.successes.filter(On)), (t[3] = r.successes), (t[4] = u));
  let d = l + u.length,
    [f, p] = (0, Ln.useState)(n),
    [m, h] = (0, Ln.useState)(null),
    g = `import-history-${r.importId}`,
    _;
  _ =
    s > 0 && d > 0
      ? (0, X.jsx)(F, {
          id: `settings.import.history.summaryWithFailuresAndWarnings`,
          defaultMessage: `{importedCount} imported · {failedCount} did not import · {warningCount} need review`,
          description: `Summary of imported, failed, and review-required items for a completed import`,
          values: { importedCount: o, failedCount: s, warningCount: d },
        })
      : s > 0
        ? (0, X.jsx)(F, {
            id: `settings.import.history.summaryWithFailures`,
            defaultMessage: `{importedCount} imported · {failedCount} did not import`,
            description: `Summary of imported and failed items for a completed import`,
            values: { importedCount: o, failedCount: s },
          })
        : d > 0
          ? (0, X.jsx)(F, {
              id: `settings.import.history.summaryWithWarnings`,
              defaultMessage: `{importedCount} imported · {warningCount} need review`,
              description: `Summary of imported and review-required items for a completed import`,
              values: { importedCount: o, warningCount: d },
            })
          : (0, X.jsx)(F, {
              id: `settings.import.history.summary`,
              defaultMessage: `{importedCount} imported`,
              description: `Summary of imported items for a completed import`,
              values: { importedCount: o },
            });
  let v = ee,
    y = dn,
    b =
      a.length === 0
        ? (0, X.jsx)(I, {
            variant: `nested`,
            label: (0, X.jsx)(F, {
              id: `settings.import.history.noResults`,
              defaultMessage: `No results recorded`,
              description: `Label shown when an import history entry has no category results`,
            }),
            control: null,
          })
        : a.map((e) => {
            let t = `${g}-${e.itemType}`,
              n = m === e.itemType;
            return (0, X.jsx)(
              dn,
              {
                content: (0, X.jsx)(vn, { category: e, history: r }),
                contentId: t,
                expanded: n,
                children: (0, X.jsx)(Nn, {
                  category: e,
                  contentId: t,
                  expanded: n,
                  history: r,
                  mcpServerStatuses: i,
                  onToggleExpanded: () => {
                    h(n ? null : e.itemType);
                  },
                }),
              },
              e.itemType,
            );
          }),
    x;
  t[5] === r.providerId
    ? (x = t[6])
    : ((x = (0, X.jsx)(jn, { providerId: r.providerId })),
      (t[5] = r.providerId),
      (t[6] = x));
  let S = Number(r.completedAtMs),
    w;
  t[7] === S
    ? (w = t[8])
    : ((w = (0, X.jsx)(G, {
        value: S,
        dateStyle: `medium`,
        timeStyle: `short`,
      })),
      (t[7] = S),
      (t[8] = w));
  let T;
  t[9] === _
    ? (T = t[10])
    : ((T = (0, X.jsx)(`span`, { children: _ })), (t[9] = _), (t[10] = T));
  let E;
  t[11] !== w || t[12] !== T
    ? ((E = (0, X.jsxs)(`span`, {
        className: `flex flex-wrap items-center gap-x-2`,
        children: [w, T],
      })),
      (t[11] = w),
      (t[12] = T),
      (t[13] = E))
    : (E = t[13]);
  let D;
  t[14] === r.providerId
    ? (D = t[15])
    : ((D = (0, X.jsx)(Mn, { providerId: r.providerId })),
      (t[14] = r.providerId),
      (t[15] = D));
  let O = f && `rotate-180`,
    k;
  t[16] === O
    ? (k = t[17])
    : ((k = C(`icon-2xs text-tertiary transition-transform`, O)),
      (t[16] = O),
      (t[17] = k));
  let A;
  t[18] === k
    ? (A = t[19])
    : ((A = (0, X.jsx)(N, { "aria-hidden": !0, className: k })),
      (t[18] = k),
      (t[19] = A));
  let j;
  t[20] === p
    ? (j = t[21])
    : ((j = () => {
        p(Dn);
      }),
      (t[20] = p),
      (t[21] = j));
  let M;
  t[22] !== g ||
  t[23] !== f ||
  t[24] !== D ||
  t[25] !== A ||
  t[26] !== j ||
  t[27] !== x ||
  t[28] !== E
    ? ((M = (0, X.jsx)(Fn, {
        contentId: g,
        expanded: f,
        label: x,
        description: E,
        icon: D,
        control: A,
        onClick: j,
      })),
      (t[22] = g),
      (t[23] = f),
      (t[24] = D),
      (t[25] = A),
      (t[26] = j),
      (t[27] = x),
      (t[28] = E),
      (t[29] = M))
    : (M = t[29]);
  let P;
  t[30] !== y || t[31] !== g || t[32] !== f || t[33] !== M || t[34] !== b
    ? ((P = (0, X.jsx)(y, {
        contentId: g,
        expanded: f,
        content: b,
        children: M,
      })),
      (t[30] = y),
      (t[31] = g),
      (t[32] = f),
      (t[33] = M),
      (t[34] = b),
      (t[35] = P))
    : (P = t[35]);
  let L;
  return (
    t[36] !== v || t[37] !== P
      ? ((L = (0, X.jsx)(v, { children: P })),
        (t[36] = v),
        (t[37] = P),
        (t[38] = L))
      : (L = t[38]),
    L
  );
}
function Dn(e) {
  return !e;
}
function On(e) {
  return e.itemType === `HOOKS`;
}
function kn(e, t) {
  return e + t.failedCount;
}
function An(e, t) {
  return e + t.importedCount;
}
function jn(e) {
  let t = (0, In.c)(6),
    { providerId: n } = e,
    r = U();
  switch (n) {
    case `claude-code`:
    case `claude-cowork`:
    case `cursor`: {
      let e;
      t[0] !== r || t[1] !== n
        ? ((e = Je(r, n)), (t[0] = r), (t[1] = n), (t[2] = e))
        : (e = t[2]);
      let i;
      return (
        t[3] === e
          ? (i = t[4])
          : ((i = (0, X.jsx)(F, {
              id: `settings.import.history.entryTitle.fromProvider`,
              defaultMessage: `Imported from {provider}`,
              description: `Title for a completed external agent import with a known source app`,
              values: { provider: e },
            })),
            (t[3] = e),
            (t[4] = i)),
        i
      );
    }
    case null:
    case void 0:
    default: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(F, {
              id: `settings.import.history.entryTitle`,
              defaultMessage: `Import`,
              description: `Generic title for a completed external agent import`,
            })),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
  }
}
function Mn(e) {
  let t = (0, In.c)(4),
    { providerId: n } = e;
  switch (n) {
    case `claude-code`:
    case `claude-cowork`: {
      let e = n === `claude-code` ? qe : it,
        r;
      return (
        t[0] === e
          ? (r = t[1])
          : ((r = (0, X.jsx)(`div`, {
              "aria-hidden": !0,
              className: `flex size-10 shrink-0 items-center justify-center rounded-lg bg-chart-orange text-inverse`,
              children: (0, X.jsx)(e, { className: `size-10` }),
            })),
            (t[0] = e),
            (t[1] = r)),
        r
      );
    }
    case `cursor`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(`div`, {
              "aria-hidden": !0,
              className: `flex size-10 shrink-0 items-center justify-center rounded-lg text-default`,
              children: (0, X.jsx)(Dt, { className: `size-10` }),
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case null:
    case void 0:
    default: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(`div`, {
              "aria-hidden": !0,
              className: `flex size-10 shrink-0 items-center justify-center rounded-xl bg-text/5 text-secondary`,
              children: (0, X.jsx)(ye, { className: `icon-sm` }),
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
  }
}
function Nn(e) {
  let t = (0, In.c)(28),
    {
      category: n,
      contentId: r,
      expanded: i,
      history: a,
      mcpServerStatuses: o,
      onToggleExpanded: s,
    } = e,
    c = U(),
    l;
  t[0] !== n.itemType || t[1] !== a || t[2] !== o
    ? ((l =
        n.itemType === `MCP_SERVER_CONFIG`
          ? qt({ histories: [a], mcpServerStatuses: o }).length
          : 0),
      (t[0] = n.itemType),
      (t[1] = a),
      (t[2] = o),
      (t[3] = l))
    : (l = t[3]);
  let u = l,
    d;
  t[4] !== n.itemType || t[5] !== c
    ? ((d = ot(c, n.itemType)), (t[4] = n.itemType), (t[5] = c), (t[6] = d))
    : (d = t[6]);
  let f;
  t[7] !== u || t[8] !== n.importedCount || t[9] !== n.itemType
    ? ((f =
        n.itemType === `COMMANDS`
          ? (0, X.jsx)(F, {
              id: `settings.import.history.destination.commands`,
              defaultMessage: `Converted into Codex skills`,
              description: `Destination label for imported commands`,
            })
          : n.itemType === `HOOKS` && n.importedCount > 0
            ? (0, X.jsx)(F, {
                id: `settings.import.history.manageHooks`,
                defaultMessage: `Manage imported hooks in Hooks settings`,
                description: `Description for opening imported hooks in Hooks settings`,
              })
            : u > 0
              ? (0, X.jsx)(F, {
                  id: `settings.import.history.authRequiredCount.v2`,
                  defaultMessage: `{count, plural, one {# server needs authentication} other {# servers need authentication}}`,
                  description: `Imported MCP server count that still requires authentication`,
                  values: { count: u },
                })
              : null),
      (t[7] = u),
      (t[8] = n.importedCount),
      (t[9] = n.itemType),
      (t[10] = f))
    : (f = t[10]);
  let p;
  t[11] !== u || t[12] !== n
    ? ((p = (0, X.jsx)(Pn, { authRequiredCount: u, category: n })),
      (t[11] = u),
      (t[12] = n),
      (t[13] = p))
    : (p = t[13]);
  let m = i && `rotate-90`,
    h;
  t[14] === m
    ? (h = t[15])
    : ((h = C(`icon-2xs shrink-0 text-tertiary transition-transform`, m)),
      (t[14] = m),
      (t[15] = h));
  let g;
  t[16] === h
    ? (g = t[17])
    : ((g = (0, X.jsx)(V, { className: h })), (t[16] = h), (t[17] = g));
  let _;
  t[18] !== p || t[19] !== g
    ? ((_ = (0, X.jsxs)(`div`, {
        className: `flex shrink-0 items-center gap-3 whitespace-nowrap`,
        children: [p, g],
      })),
      (t[18] = p),
      (t[19] = g),
      (t[20] = _))
    : (_ = t[20]);
  let v;
  return (
    t[21] !== r ||
    t[22] !== i ||
    t[23] !== s ||
    t[24] !== d ||
    t[25] !== f ||
    t[26] !== _
      ? ((v = (0, X.jsx)(Fn, {
          contentId: r,
          expanded: i,
          variant: `nested`,
          label: d,
          description: f,
          control: _,
          onClick: s,
        })),
        (t[21] = r),
        (t[22] = i),
        (t[23] = s),
        (t[24] = d),
        (t[25] = f),
        (t[26] = _),
        (t[27] = v))
      : (v = t[27]),
    v
  );
}
function Pn(e) {
  let t = (0, In.c)(11),
    { authRequiredCount: n, category: r } = e;
  if (r.failedCount > 0) {
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(`span`, {
          className: `size-2 shrink-0 rounded-full bg-chart-red`,
        })),
        (t[0] = e))
      : (e = t[0]);
    let n;
    return (
      t[1] !== r.failedCount || t[2] !== r.importedCount
        ? ((n = (0, X.jsxs)(`span`, {
            className: `inline-flex items-center gap-2 rounded-lg bg-chart-red/10 px-2 py-1 text-xs font-medium text-chart-red`,
            children: [
              e,
              (0, X.jsx)(F, {
                id: `settings.import.history.categorySummaryWithFailures`,
                defaultMessage: `{importedCount} imported · {failedCount} did not import`,
                description: `Summary of imported and failed items for an import history category`,
                values: {
                  importedCount: r.importedCount,
                  failedCount: r.failedCount,
                },
              }),
            ],
          })),
          (t[1] = r.failedCount),
          (t[2] = r.importedCount),
          (t[3] = n))
        : (n = t[3]),
      n
    );
  }
  if (n > 0 || (r.itemType === `HOOKS` && r.importedCount > 0)) {
    let e;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(`span`, {
          className: `size-2 shrink-0 rounded-full bg-text-warning`,
        })),
        (t[4] = e))
      : (e = t[4]);
    let i;
    return (
      t[5] !== n || t[6] !== r.importedCount
        ? ((i = (0, X.jsxs)(`span`, {
            className: `inline-flex items-center gap-2 rounded-lg px-2 py-1 text-xs font-medium text-warning`,
            children: [
              e,
              n > 0
                ? (0, X.jsx)(F, {
                    id: `settings.import.history.categorySummaryWithAuthentication`,
                    defaultMessage: `{importedCount} imported · {authRequiredCount, plural, one {# needs authentication} other {# need authentication}}`,
                    description: `Summary of imported MCP servers and how many still require authentication`,
                    values: {
                      authRequiredCount: n,
                      importedCount: r.importedCount,
                    },
                  })
                : (0, X.jsx)(F, {
                    id: `settings.import.history.categorySummaryNeedsReview`,
                    defaultMessage: `{importedCount} imported · Needs review`,
                    description: `Summary of imported hooks that still need review`,
                    values: { importedCount: r.importedCount },
                  }),
            ],
          })),
          (t[5] = n),
          (t[6] = r.importedCount),
          (t[7] = i))
        : (i = t[7]),
      i
    );
  }
  let i;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, X.jsx)(`span`, {
        className: `size-2 shrink-0 rounded-full bg-chart-green`,
      })),
      (t[8] = i))
    : (i = t[8]);
  let a;
  return (
    t[9] === r.importedCount
      ? (a = t[10])
      : ((a = (0, X.jsxs)(`span`, {
          className: `inline-flex items-center gap-2 text-xs font-medium text-default`,
          children: [
            i,
            (0, X.jsx)(F, {
              id: `settings.import.history.categorySummary`,
              defaultMessage: `{importedCount} imported`,
              description: `Summary of imported items for an import history category`,
              values: { importedCount: r.importedCount },
            }),
          ],
        })),
        (t[9] = r.importedCount),
        (t[10] = a)),
    a
  );
}
function Fn(e) {
  let t = (0, In.c)(11),
    {
      contentId: n,
      control: r,
      description: i,
      expanded: a,
      icon: o,
      label: s,
      onClick: c,
      variant: l,
    } = e,
    u;
  t[0] !== r || t[1] !== i || t[2] !== o || t[3] !== s || t[4] !== l
    ? ((u = (0, X.jsx)(I, {
        variant: l,
        label: s,
        description: i,
        icon: o,
        control: r,
      })),
      (t[0] = r),
      (t[1] = i),
      (t[2] = o),
      (t[3] = s),
      (t[4] = l),
      (t[5] = u))
    : (u = t[5]);
  let d;
  return (
    t[6] !== n || t[7] !== a || t[8] !== c || t[9] !== u
      ? ((d = (0, X.jsx)(`button`, {
          "aria-controls": n,
          "aria-expanded": a,
          className: `w-full cursor-interaction text-start hover:bg-primary-ghost-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring`,
          onClick: c,
          type: `button`,
          children: u,
        })),
        (t[6] = n),
        (t[7] = a),
        (t[8] = c),
        (t[9] = u),
        (t[10] = d))
      : (d = t[10]),
    d
  );
}
var In, Ln, X;
function Rn() {
  return (Rn = e(() => {
    ((In = Ne()),
      re(),
      (Ln = ve()),
      z(),
      w(),
      Ot(),
      tt(),
      Be(),
      P(),
      Ze(),
      at(),
      nt(),
      we(),
      _(),
      un(),
      m(),
      Cn(),
      (X = Se()));
  }))();
}
var zn, Bn, Vn;
function Hn() {
  return (Hn = e(() => {
    (z(),
      (zn = u({
        SESSIONS: {
          id: `settings.import.syncCategory.chats`,
          defaultMessage: `Chats`,
          description: `Conversation history category in automatic import sync settings`,
        },
        AGENTS_MD: {
          id: `settings.import.syncCategory.instructions`,
          defaultMessage: `Instructions`,
          description: `Agent instruction files category in automatic import sync settings`,
        },
        CONFIG: {
          id: `settings.import.syncCategory.settings`,
          defaultMessage: `Settings`,
          description: `Agent configuration category in automatic import sync settings`,
        },
        SKILLS: {
          id: `settings.import.syncCategory.skills`,
          defaultMessage: `Skills`,
          description: `Skills category in automatic import sync settings`,
        },
        PLUGINS: {
          id: `settings.import.syncCategory.plugins`,
          defaultMessage: `Plugins`,
          description: `Plugins category in automatic import sync settings`,
        },
        MCP_SERVER_CONFIG: {
          id: `settings.import.syncCategory.mcpServers`,
          defaultMessage: `MCP servers`,
          description: `MCP server configuration category in automatic import sync settings`,
        },
        SUBAGENTS: {
          id: `settings.import.syncCategory.agents`,
          defaultMessage: `Agents`,
          description: `Custom agents category in automatic import sync settings`,
        },
        HOOKS: {
          id: `settings.import.syncCategory.hooks`,
          defaultMessage: `Hooks`,
          description: `Hooks category in automatic import sync settings`,
        },
        COMMANDS: {
          id: `settings.import.syncCategory.commands`,
          defaultMessage: `Commands`,
          description: `Slash commands category in automatic import sync settings`,
        },
        MEMORY: {
          id: `settings.import.syncCategory.memory`,
          defaultMessage: `Memory`,
          description: `Agent memory category in automatic import sync settings`,
        },
      })),
      (Bn = u({
        CONFIG: {
          id: `settings.import.autosync.settingsDescription`,
          defaultMessage: `Cowork tools sync together with Settings`,
          description: `Warns that Cowork account configuration includes tool setup that cannot be filtered through the separate content categories`,
        },
        PLUGINS: {
          id: `settings.import.autosync.pluginsDescription`,
          defaultMessage: `Bundled skills and MCP servers sync with their plugin`,
          description: `Warns that importing plugins can also bring their bundled skills and MCP servers`,
        },
        COMMANDS: {
          id: `settings.import.autosync.commandsDescription`,
          defaultMessage: `Imported as skills`,
          description: `Explains that imported slash commands are represented as skills in Codex`,
        },
      })),
      (Vn = u({
        content: {
          id: `settings.import.autosync.content`,
          defaultMessage: `Content to sync`,
          description: `Label and dialog title for selecting categories to import during automatic sync`,
        },
      })));
  }))();
}
function Un(e) {
  let t = (0, Wn.c)(68),
    {
      itemTypes: r,
      initialPreferences: i,
      isSaving: a,
      syncState: o,
      onCancel: s,
      onSave: c,
    } = e,
    l = (0, Gn.useId)(),
    [u, d] = (0, Gn.useState)(i),
    [f, p] = (0, Gn.useState)(!1),
    [m, h] = (0, Gn.useState)(!1),
    g = m ? Bt : r,
    _ = u === `all` ? g : r,
    v;
  t[0] !== u || t[1] !== o || t[2] !== _
    ? ((v = At({ preferences: u, syncState: o, itemTypes: _ })),
      (t[0] = u),
      (t[1] = o),
      (t[2] = _),
      (t[3] = v))
    : (v = t[3]);
  let y = v,
    x;
  t[4] !== r || t[5] !== u || t[6] !== o
    ? ((x = Bt.some(
        (e) =>
          Wt({ preferences: u, syncState: o, itemType: e, itemTypes: r }) !==
          !1,
      )),
      (t[4] = r),
      (t[5] = u),
      (t[6] = o),
      (t[7] = x))
    : (x = t[7]);
  let S = x,
    C;
  t[8] !== S || t[9] !== a || t[10] !== c || t[11] !== u
    ? ((C = (e) => {
        (e.preventDefault(),
          S &&
            !a &&
            (p(!1),
            c(u).catch(() => {
              p(!0);
            })));
      }),
      (t[8] = S),
      (t[9] = a),
      (t[10] = c),
      (t[11] = u),
      (t[12] = C))
    : (C = t[12]);
  let w;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, Z.jsx)(xe, { children: (0, Z.jsx)(F, { ...Vn.content }) })),
      (t[13] = w))
    : (w = t[13]);
  let T;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Z.jsx)(k, {
        className: `shrink-0`,
        children: (0, Z.jsx)(b, {
          title: w,
          subtitle: (0, Z.jsx)(n, {
            children: (0, Z.jsx)(F, {
              id: `settings.import.autosync.customizeDescription`,
              defaultMessage: `Applies to all connected sources and projects`,
              description: `Explains that changing an automatic import category applies to all connected import sources and project-level content`,
            }),
          }),
        }),
      })),
      (t[14] = T))
    : (T = t[14]);
  let D;
  if (
    t[15] !== y ||
    t[16] !== l ||
    t[17] !== a ||
    t[18] !== r ||
    t[19] !== u ||
    t[20] !== o ||
    t[21] !== g
  ) {
    let e;
    (t[23] !== y ||
    t[24] !== l ||
    t[25] !== a ||
    t[26] !== r ||
    t[27] !== u ||
    t[28] !== o
      ? ((e = (e) => {
          let t =
              e === `CONFIG` && !o?.providerIds.includes(`claude-cowork`)
                ? void 0
                : Bn[e],
            n = `${l}-${e}`;
          return (0, Z.jsx)(
            `label`,
            {
              className: a ? void 0 : `cursor-interaction`,
              htmlFor: n,
              children: (0, Z.jsx)(I, {
                control: (t) =>
                  (0, Z.jsx)(`div`, {
                    className: `relative`,
                    children: (0, Z.jsx)(W, {
                      id: n,
                      ...t,
                      checked: Wt({
                        preferences: u,
                        syncState: o,
                        itemType: e,
                        itemTypes: r,
                      }),
                      disabled: a,
                      onCheckedChange: (t) => {
                        (d({ ...y, [e]: t }), p(!1));
                      },
                    }),
                  }),
                description: t == null ? void 0 : (0, Z.jsx)(F, { ...t }),
                icon: Kn[e],
                label: (0, Z.jsx)(F, { ...zn[e] }),
              }),
            },
            e,
          );
        }),
        (t[23] = y),
        (t[24] = l),
        (t[25] = a),
        (t[26] = r),
        (t[27] = u),
        (t[28] = o),
        (t[29] = e))
      : (e = t[29]),
      (D = g.map(e)),
      (t[15] = y),
      (t[16] = l),
      (t[17] = a),
      (t[18] = r),
      (t[19] = u),
      (t[20] = o),
      (t[21] = g),
      (t[22] = D));
  } else D = t[22];
  let O;
  t[30] === D
    ? (O = t[31])
    : ((O = (0, Z.jsx)(k, {
        className: `min-h-0 overflow-y-auto`,
        children: (0, Z.jsx)(ee, { children: D }),
      })),
      (t[30] = D),
      (t[31] = O));
  let A, M;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, Z.jsx)(F, {
        id: `settings.import.autosync.allCategories`,
        defaultMessage: `Sync all categories`,
        description: `Toggle to sync every import category from connected sources, including categories detected later`,
      })),
      (A = (0, Z.jsx)(F, {
        id: `settings.import.autosync.allCategoriesDescription`,
        defaultMessage: `Include categories found in the future`,
        description: `Explains that syncing all categories automatically includes categories absent from the original import`,
      })),
      (t[32] = A),
      (t[33] = M))
    : ((A = t[32]), (M = t[33]));
  let N;
  t[34] !== y || t[35] !== a || t[36] !== u
    ? ((N = (0, Z.jsx)(I, {
        label: M,
        description: A,
        control: (e) =>
          (0, Z.jsx)(Ae, {
            ...e,
            checked: u === `all`,
            disabled: a,
            onChange: (e) => {
              (d(e ? `all` : y), p(!1));
            },
          }),
      })),
      (t[34] = y),
      (t[35] = a),
      (t[36] = u),
      (t[37] = N))
    : (N = t[37]);
  let P;
  t[38] !== a || t[39] !== r.length || t[40] !== m
    ? ((P =
        r.length < Bt.length
          ? (0, Z.jsx)(I, {
              label: (0, Z.jsx)(F, {
                id: `settings.import.autosync.showAllCategories`,
                defaultMessage: `Show all categories`,
                description: `Toggle to also show automatic import categories not found in connected sources so they can be configured in advance`,
              }),
              description: (0, Z.jsx)(F, {
                id: `settings.import.autosync.showAllCategoriesDescription`,
                defaultMessage: `Choose what to sync when new categories become available`,
                description: `Explains that showing all import categories lets users choose in advance which categories to sync when their connected source apps have that content`,
              }),
              control: (e) =>
                (0, Z.jsx)(Ae, { ...e, checked: m, disabled: a, onChange: h }),
            })
          : null),
      (t[38] = a),
      (t[39] = r.length),
      (t[40] = m),
      (t[41] = P))
    : (P = t[41]);
  let L;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, Z.jsx)(`p`, {
        className: `text-sm leading-4 text-secondary`,
        children: (0, Z.jsx)(F, {
          id: `settings.import.autosync.futureSyncs.v2`,
          defaultMessage: `Changes apply to future syncs. Content already imported stays in {appName}`,
          description: `Explains that changing automatic import preferences does not remove content already imported into the named app`,
          values: { appName: E },
        }),
      })),
      (t[42] = L))
    : (L = t[42]);
  let R;
  t[43] === S
    ? (R = t[44])
    : ((R = S
        ? null
        : (0, Z.jsx)(`p`, {
            className: `text-sm leading-4 text-secondary`,
            role: `alert`,
            children: (0, Z.jsx)(F, {
              id: `settings.import.autosync.noCategories`,
              defaultMessage: `Select at least one category. To stop syncing, turn off “Keep imports in sync”`,
              description: `Validation message for an empty automatic import category selection, explaining how to pause sync instead`,
            }),
          })),
      (t[43] = S),
      (t[44] = R));
  let z;
  t[45] === f
    ? (z = t[46])
    : ((z = f
        ? (0, Z.jsx)(`p`, {
            className: `text-danger`,
            role: `alert`,
            children: (0, Z.jsx)(F, {
              id: `settings.import.autosync.saveError`,
              defaultMessage: `Couldn’t save sync preferences. Try again`,
              description: `Error shown when automatic import category preferences could not be saved; the dialog stays open for retry`,
            }),
          })
        : null),
      (t[45] = f),
      (t[46] = z));
  let B;
  t[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, Z.jsx)(F, {
        id: `settings.import.autosync.cancel`,
        defaultMessage: `Cancel`,
        description: `Discard unsaved automatic import category changes and close the dialog`,
      })),
      (t[47] = B))
    : (B = t[47]);
  let V;
  t[48] !== a || t[49] !== s
    ? ((V = (0, Z.jsx)(j, {
        type: `button`,
        color: `outline`,
        disabled: a,
        onClick: s,
        children: B,
      })),
      (t[48] = a),
      (t[49] = s),
      (t[50] = V))
    : (V = t[50]);
  let H = !S || a,
    U;
  t[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, Z.jsx)(F, {
        id: `settings.import.autosync.save`,
        defaultMessage: `Save`,
        description: `Save the selected categories for future automatic import syncs`,
      })),
      (t[51] = U))
    : (U = t[51]);
  let G;
  t[52] !== a || t[53] !== H
    ? ((G = (0, Z.jsx)(j, {
        type: `submit`,
        color: `primary`,
        disabled: H,
        loading: a,
        children: U,
      })),
      (t[52] = a),
      (t[53] = H),
      (t[54] = G))
    : (G = t[54]);
  let K;
  t[55] !== V || t[56] !== G
    ? ((K = (0, Z.jsxs)(oe, { children: [V, G] })),
      (t[55] = V),
      (t[56] = G),
      (t[57] = K))
    : (K = t[57]);
  let q;
  t[58] !== N || t[59] !== P || t[60] !== R || t[61] !== z || t[62] !== K
    ? ((q = (0, Z.jsx)(k, {
        className: `shrink-0`,
        children: (0, Z.jsxs)(Me, { children: [N, P, L, R, z, K] }),
      })),
      (t[58] = N),
      (t[59] = P),
      (t[60] = R),
      (t[61] = z),
      (t[62] = K),
      (t[63] = q))
    : (q = t[63]);
  let ne;
  return (
    t[64] !== q || t[65] !== C || t[66] !== O
      ? ((ne = (0, Z.jsxs)(te, {
          as: `form`,
          className: `max-h-[min(720px,calc(100vh-64px))] overflow-hidden select-none`,
          onSubmit: C,
          children: [T, O, q],
        })),
        (t[64] = q),
        (t[65] = C),
        (t[66] = O),
        (t[67] = ne))
      : (ne = t[67]),
    ne
  );
}
var Wn, Gn, Z, Kn;
function qn() {
  return (qn = e(() => {
    ((Wn = Ne()),
      (Gn = ve()),
      z(),
      A(),
      B(),
      Ue(),
      Pe(),
      le(),
      Ie(),
      Te(),
      St(),
      _(),
      m(),
      Hn(),
      (Z = Se()),
      (Kn = {
        SESSIONS: (0, Z.jsx)(K, {}),
        AGENTS_MD: (0, Z.jsx)(v, {}),
        CONFIG: (0, Z.jsx)(c, {}),
        SKILLS: (0, Z.jsx)(be, {}),
        PLUGINS: (0, Z.jsx)(x, {}),
        MCP_SERVER_CONFIG: (0, Z.jsx)(c, {}),
        SUBAGENTS: (0, Z.jsx)(he, {}),
        HOOKS: (0, Z.jsx)(me, {}),
        COMMANDS: (0, Z.jsx)(R, {}),
        MEMORY: (0, Z.jsx)(v, {}),
      }));
  }))();
}
function Jn(e) {
  let t = (0, Xn.c)(63),
    { workspaceRoots: n } = e,
    i = ke(y),
    a = De(r.syncEnabled),
    o = De(r.syncItemTypes),
    c = Re(Oe),
    l = Re(lt),
    u = ae(Et),
    p;
  t[0] === u ? (p = t[1]) : ((p = Nt(u)), (t[0] = u), (t[1] = p));
  let m = p,
    h = zt(),
    g = l != null,
    _;
  t[2] !== m || t[3] !== h || t[4] !== g || t[5] !== n
    ? ((_ = {
        enabled: g,
        hostId: d,
        providers: m,
        sessionLimits: h,
        workspaceRoots: n,
      }),
      (t[2] = m),
      (t[3] = h),
      (t[4] = g),
      (t[5] = n),
      (t[6] = _))
    : (_ = t[6]);
  let { detectedItems: v } = ht(_),
    { data: b } = ge(Kt, d),
    x = xt({ syncState: l, detectedItems: v, histories: b }),
    [S, C] = (0, Zn.useState)(!1),
    [w, T] = (0, Zn.useState)(!1),
    [E, D] = (0, Zn.useState)(!1),
    O = Bt.filter(
      (e) =>
        Wt({ preferences: o, syncState: l, itemType: e, itemTypes: x }) !== !1,
    ),
    k = c && l?.version === 1 && l.providerIds.length > 0,
    A = s,
    M = O.map(Yn),
    N;
  t[7] !== A || t[8] !== M
    ? ((N = (0, Q.jsx)(A, { type: `conjunction`, value: M })),
      (t[7] = A),
      (t[8] = M),
      (t[9] = N))
    : (N = t[9]);
  let P = N;
  if (o === `all`) {
    let e;
    (t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(F, {
          id: `settings.import.autosync.allCategoriesSummary`,
          defaultMessage: `All categories, including new ones`,
          description: `Summary when automatic import sync includes every category, even categories detected in the future`,
        })),
        (t[10] = e))
      : (e = t[10]),
      (P = e));
  } else if (O.length === 0) {
    let e;
    (t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(F, {
          id: `settings.import.autosync.noneSelected`,
          defaultMessage: `No content selected`,
          description: `Summary when no categories are selected for automatic import sync`,
        })),
        (t[11] = e))
      : (e = t[11]),
      (P = e));
  } else if (O.length === 1 && O[0] === `SESSIONS`) {
    let e;
    (t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(F, {
          id: `settings.import.autosync.chatsOnly`,
          defaultMessage: `Chats only`,
          description: `Summary when conversation history is the only category selected for automatic import sync`,
        })),
        (t[12] = e))
      : (e = t[12]),
      (P = e));
  } else if (O.length > 3) {
    let e;
    (t[13] === O.length
      ? (e = t[14])
      : ((e = (0, Q.jsx)(F, {
          id: `settings.import.autosync.selectedCount`,
          defaultMessage: `{count} categories selected`,
          description: `Number of content categories selected for automatic import sync`,
          values: { count: O.length },
        })),
        (t[13] = O.length),
        (t[14] = e)),
      (P = e));
  }
  let L;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, Q.jsx)(gt.Header, {
        title: (0, Q.jsx)(F, {
          id: `settings.import.autosync.title`,
          defaultMessage: `Automatic sync`,
          description: `Heading for the external agent import autosync settings`,
        }),
      })),
      (t[15] = L))
    : (L = t[15]);
  let R;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, Q.jsx)(F, {
        id: `settings.import.autosync.label`,
        defaultMessage: `Keep imports in sync`,
        description: `Label for the external agent import autosync setting`,
      })),
      (t[16] = R))
    : (R = t[16]);
  let z;
  t[17] === a
    ? (z = t[18])
    : ((z = a
        ? (0, Q.jsx)(F, {
            id: `settings.import.autosync.description`,
            defaultMessage: `Automatically sync new and updated content from connected sources`,
            description: `Description for the external agent import autosync setting`,
          })
        : (0, Q.jsx)(F, {
            id: `settings.import.autosync.paused`,
            defaultMessage: `Sync paused. Your content selections are saved`,
            description: `Explains that automatic imports are paused without discarding category preferences`,
          })),
      (t[17] = a),
      (t[18] = z));
  let B;
  t[19] !== i || t[20] !== D || t[21] !== c || t[22] !== a
    ? ((B = (e) =>
        (0, Q.jsx)(Ae, {
          ...e,
          checked: a,
          disabled: !c,
          onChange: (e) => {
            (D(!1),
              f(i, r.syncEnabled, e).catch(() => {
                D(!0);
              }));
          },
        })),
      (t[19] = i),
      (t[20] = D),
      (t[21] = c),
      (t[22] = a),
      (t[23] = B))
    : (B = t[23]);
  let V;
  t[24] !== z || t[25] !== B
    ? ((V = (0, Q.jsx)(I, { label: R, description: z, control: B })),
      (t[24] = z),
      (t[25] = B),
      (t[26] = V))
    : (V = t[26]);
  let H;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, Q.jsx)(F, { ...Vn.content })), (t[27] = H))
    : (H = t[27]);
  let U;
  t[28] !== P || t[29] !== l
    ? ((U =
        l == null || l.providerIds.length === 0
          ? (0, Q.jsx)(F, {
              id: `settings.import.autosync.afterImport`,
              defaultMessage: `Available after your first import`,
              description: `Explains that automatic import category preferences become editable after an import connects a source`,
            })
          : P),
      (t[28] = P),
      (t[29] = l),
      (t[30] = U))
    : (U = t[30]);
  let W;
  t[31] !== w || t[32] !== C
    ? ((W = (e) => {
        w || C(e);
      }),
      (t[31] = w),
      (t[32] = C),
      (t[33] = W))
    : (W = t[33]);
  let G = !k,
    K;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, Q.jsx)(F, {
        id: `settings.import.autosync.customize`,
        defaultMessage: `Customize`,
        description: `Open a dialog to choose the content categories for automatic import sync`,
      })),
      (t[34] = K))
    : (K = t[34]);
  let q;
  t[35] === G
    ? (q = t[36])
    : ((q = (0, Q.jsx)(j, {
        color: `secondary`,
        size: `toolbar`,
        disabled: G,
        children: K,
      })),
      (t[35] = G),
      (t[36] = q));
  let te;
  t[37] !== S ||
  t[38] !== w ||
  t[39] !== x ||
  t[40] !== o ||
  t[41] !== i ||
  t[42] !== C ||
  t[43] !== T ||
  t[44] !== l
    ? ((te = S
        ? (0, Q.jsx)(Un, {
            itemTypes: x,
            initialPreferences: o,
            isSaving: w,
            syncState: l,
            onCancel: () => C(!1),
            onSave: (e) => (
              T(!0),
              f(i, r.syncItemTypes, e)
                .then(() => {
                  C(!1);
                })
                .finally(() => {
                  T(!1);
                })
            ),
          })
        : null),
      (t[37] = S),
      (t[38] = w),
      (t[39] = x),
      (t[40] = o),
      (t[41] = i),
      (t[42] = C),
      (t[43] = T),
      (t[44] = l),
      (t[45] = te))
    : (te = t[45]);
  let ne;
  t[46] !== S || t[47] !== w || t[48] !== W || t[49] !== q || t[50] !== te
    ? ((ne = (0, Q.jsx)(fe, {
        open: S,
        onOpenChange: W,
        shouldIgnoreClickOutside: w,
        showDialogClose: !1,
        size: `xwide`,
        triggerContent: q,
        children: te,
      })),
      (t[46] = S),
      (t[47] = w),
      (t[48] = W),
      (t[49] = q),
      (t[50] = te),
      (t[51] = ne))
    : (ne = t[51]);
  let re;
  t[52] !== U || t[53] !== ne
    ? ((re = (0, Q.jsx)(I, { label: H, description: U, control: ne })),
      (t[52] = U),
      (t[53] = ne),
      (t[54] = re))
    : (re = t[54]);
  let ie;
  t[55] !== V || t[56] !== re
    ? ((ie = (0, Q.jsx)(gt.Content, {
        children: (0, Q.jsxs)(ee, { children: [V, re] }),
      })),
      (t[55] = V),
      (t[56] = re),
      (t[57] = ie))
    : (ie = t[57]);
  let oe;
  t[58] === E
    ? (oe = t[59])
    : ((oe = E
        ? (0, Q.jsx)(gt.Footer, {
            children: (0, Q.jsx)(`span`, {
              className: `text-danger`,
              role: `alert`,
              children: (0, Q.jsx)(F, {
                id: `settings.import.autosync.toggleError`,
                defaultMessage: `Couldn’t change automatic sync. Try again`,
                description: `Error shown when the automatic import sync switch could not be saved`,
              }),
            }),
          })
        : null),
      (t[58] = E),
      (t[59] = oe));
  let se;
  return (
    t[60] !== ie || t[61] !== oe
      ? ((se = (0, Q.jsxs)(gt, {
          className: `select-none`,
          children: [L, ie, oe],
        })),
        (t[60] = ie),
        (t[61] = oe),
        (t[62] = se))
      : (se = t[62]),
    se
  );
}
function Yn(e) {
  return (0, Q.jsx)(F, { ...zn[e] }, e);
}
var Xn, Zn, Q;
function Qn() {
  return (Qn = e(() => {
    ((Xn = Ne()),
      Ce(),
      Fe(),
      (Zn = ve()),
      z(),
      B(),
      Pe(),
      Te(),
      Ot(),
      Ht(),
      Mt(),
      ft(),
      St(),
      dt(),
      D(),
      a(),
      vt(),
      _(),
      m(),
      O(),
      S(),
      qn(),
      Hn(),
      (Q = Se()));
  }))();
}
function $n() {
  let e = (0, ir.c)(76),
    t = ae(et),
    n = Re(Ve),
    r = n == null,
    i = Re(pe),
    a = Re(se),
    s;
  e[0] !== a || e[1] !== i
    ? ((s = i?.type === `local` ? (a[i.projectId]?.rootPaths ?? []) : []),
      (e[0] = a),
      (e[1] = i),
      (e[2] = s))
    : (s = e[2]);
  let c = s,
    l = Re(H),
    u = Re(rt),
    { data: f, error: p, isLoading: m, refetch: h } = ge(Kt, d),
    _;
  e[3] === f ? (_ = e[4]) : ((_ = f?.some(nr) ?? !1), (e[3] = f), (e[4] = _));
  let v = _,
    y;
  e[5] === f ? (y = e[6]) : ((y = f ?? []), (e[5] = f), (e[6] = y));
  let b;
  e[7] === y ? (b = e[8]) : ((b = We(y)), (e[7] = y), (e[8] = b));
  let x = b,
    { data: S } = ge(It, d),
    { data: C } = ge(Yt, d),
    w;
  e[9] !== C || e[10] !== S?.connectors
    ? ((w =
        S?.connectors == null && C == null
          ? void 0
          : [...(S?.connectors ?? []), ...(C ?? [])]),
      (e[9] = C),
      (e[10] = S?.connectors),
      (e[11] = w))
    : (w = e[11]);
  let T = (w?.length ?? 0) > 0,
    D;
  e[12] === T
    ? (D = e[13])
    : ((D = { enabled: T, hostId: d }), (e[12] = T), (e[13] = D));
  let { hardRefetchAppsList: O, loadError: k } = Rt(D),
    A = ge(sn, d),
    M = A.status === `ready` && A.data.kind === `plugin-directory`,
    N;
  e[14] === M ? (N = e[15]) : ((N = { enabled: M }), (e[14] = M), (e[15] = N));
  let {
      availablePlugins: P,
      errorMessage: L,
      isLoading: R,
      refetch: z,
    } = g(d, void 0, N),
    B;
  e[16] !== P || e[17] !== A || e[18] !== R || e[19] !== L || e[20] !== z
    ? ((B = ln({
        inputsResult: A,
        pluginDirectory: {
          errorMessage: L,
          isLoading: R,
          plugins: P,
          refetch: z,
        },
      })),
      (e[16] = P),
      (e[17] = A),
      (e[18] = R),
      (e[19] = L),
      (e[20] = z),
      (e[21] = B))
    : (B = e[21]);
  let V = B,
    U = V.data,
    W;
  e[22] === x ? (W = e[23]) : ((W = { enabled: x }), (e[22] = x), (e[23] = W));
  let { data: G, error: K, refetch: q } = ge(o, d, W),
    te = st({
      histories: f ?? [],
      runningImport: u?.hostId === `local` ? u : null,
    }),
    ne = Ke(te),
    [re, ie] = (0, ar.useState)(!1),
    [oe, ce] = (0, ar.useState)(!1),
    le = oe ? te : ne,
    ue;
  e[24] === f ? (ue = e[25]) : ((ue = f?.find(tr)), (e[24] = f), (e[25] = ue));
  let de = ue,
    fe;
  e[26] === U?.appsRequiringConnection
    ? (fe = e[27])
    : ((fe = U?.appsRequiringConnection ?? []),
      (e[26] = U?.appsRequiringConnection),
      (e[27] = fe));
  let me = fe,
    he = k == null ? V.status : `error`,
    _e;
  e[28] !== f || e[29] !== G?.data
    ? ((_e = qt({ histories: f ?? [], mcpServerStatuses: G?.data ?? [] })),
      (e[28] = f),
      (e[29] = G?.data),
      (e[30] = _e))
    : (_e = e[30]);
  let ve = _e,
    ye;
  e[31] === f ? (ye = e[32]) : ((ye = f ?? []), (e[31] = f), (e[32] = ye));
  let be;
  e[33] === ye ? (be = e[34]) : ((be = kt(ye)), (e[33] = ye), (e[34] = be));
  let xe = be,
    Se = G?.data,
    Ce;
  e[35] !== f || e[36] !== p || e[37] !== K || e[38] !== Se
    ? ((Ce = ct({
        histories: f,
        historiesError: p,
        mcpServerStatuses: Se,
        mcpServerStatusesError: K,
      })),
      (e[35] = f),
      (e[36] = p),
      (e[37] = K),
      (e[38] = Se),
      (e[39] = Ce))
    : (Ce = e[39]);
  let we = Ce,
    Te = (v || T) && he !== `ready`,
    Ee = x && we !== `ready`,
    De = Ee && we === `error`,
    Oe =
      (U?.importedPlugins.length ?? 0) > 0 ||
      me.length > 0 ||
      Te ||
      ve.length > 0 ||
      xe ||
      De,
    ke = bt,
    Ae;
  e[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ae = (0, $.jsx)(pt, { slug: `import` })), (e[40] = Ae))
    : (Ae = e[40]);
  let je;
  e[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = (0, $.jsx)(F, {
        id: `settings.import.subtitle.v2`,
        defaultMessage: `Bring setup, projects, and chats from other AI apps into {appName}`,
        description: `Subtitle explaining that this page imports configuration, projects, and chat history from other AI coding apps into the named Codex app`,
        values: { appName: E },
      })),
      (e[41] = je))
    : (je = e[41]);
  let Me;
  e[42] !== c || e[43] !== n || e[44] !== t
    ? ((Me = t
        ? (0, $.jsx)(Jn, { workspaceRoots: n == null ? void 0 : c })
        : null),
      (e[42] = c),
      (e[43] = n),
      (e[44] = t),
      (e[45] = Me))
    : (Me = e[45]);
  let Ne = r || l || m,
    Pe = de == null ? null : Number(de.completedAtMs),
    Fe = n == null ? void 0 : c,
    Ie;
  e[46] !== Ne || e[47] !== Pe || e[48] !== Fe
    ? ((Ie = (0, $.jsx)(fn, {
        isImportContextLoading: Ne,
        latestSuccessfulImportAtMs: Pe,
        workspaceRoots: Fe,
      })),
      (e[46] = Ne),
      (e[47] = Pe),
      (e[48] = Fe),
      (e[49] = Ie))
    : (Ie = e[49]);
  let Le;
  e[50] !== k ||
  e[51] !== me ||
  e[52] !== O ||
  e[53] !== xe ||
  e[54] !== x ||
  e[55] !== re ||
  e[56] !== he ||
  e[57] !== ve ||
  e[58] !== we ||
  e[59] !== U?.importedPlugins ||
  e[60] !== V ||
  e[61] !== h ||
  e[62] !== q ||
  e[63] !== Oe ||
  e[64] !== Te ||
  e[65] !== De ||
  e[66] !== Ee
    ? ((Le =
        Oe || re
          ? (0, $.jsx)(rr, {
              appsRequiringConnection: me,
              hardRefetchAppsList: O,
              hasImportedHooks: xe,
              hasImportedMcpServers: x,
              importedConnectorDiscoveryStatus: he,
              importedMcpServerNamesRequiringAuthentication: ve,
              importedMcpSetupStatus: we,
              importedPlugins: U?.importedPlugins ?? [],
              retryImportHistories: () => {
                h();
              },
              retryImportedApps: () => {
                (V.status === `error` && V.retry(), k != null && O().catch(er));
              },
              retryMcpServerStatuses: () => {
                q();
              },
              onSetupStarted: () => {
                ie(!0);
              },
              shouldShowImportedConnectorStatus: Te,
              shouldShowMcpServerError: De,
              shouldShowMcpServerStatus: Ee,
            })
          : null),
      (e[50] = k),
      (e[51] = me),
      (e[52] = O),
      (e[53] = xe),
      (e[54] = x),
      (e[55] = re),
      (e[56] = he),
      (e[57] = ve),
      (e[58] = we),
      (e[59] = U?.importedPlugins),
      (e[60] = V),
      (e[61] = h),
      (e[62] = q),
      (e[63] = Oe),
      (e[64] = Te),
      (e[65] = De),
      (e[66] = Ee),
      (e[67] = Le))
    : (Le = e[67]);
  let ze =
      te.length > 0 || m || p != null
        ? (0, $.jsxs)(gt, {
            children: [
              (0, $.jsx)(gt.Header, {
                title: (0, $.jsx)(F, {
                  id: `settings.import.history.latestTitle`,
                  defaultMessage: `Import history`,
                  description: `Heading for external agent import results`,
                }),
              }),
              (0, $.jsxs)(gt.Content, {
                children: [
                  le.map((e) =>
                    (0, $.jsx)(
                      wn,
                      {
                        defaultExpanded:
                          e.kind === `completed` && ne.includes(e),
                        entry: e,
                        mcpServerStatuses: G?.data ?? [],
                      },
                      e.kind === `running`
                        ? `running-${e.runningImport.startedAtMs}`
                        : e.history.importId,
                    ),
                  ),
                  le.length < te.length
                    ? (0, $.jsx)(`div`, {
                        className: `flex justify-center`,
                        children: (0, $.jsx)(j, {
                          color: `secondary`,
                          size: `toolbar`,
                          onClick: () => {
                            ce(!0);
                          },
                          children: (0, $.jsx)(F, {
                            id: `settings.import.history.viewMore`,
                            defaultMessage: `View more`,
                            description: `Button label to reveal older external agent import history`,
                          }),
                        }),
                      })
                    : null,
                  m
                    ? (0, $.jsx)(ee, {
                        children: (0, $.jsx)($t, {
                          children: (0, $.jsx)(F, {
                            id: `settings.import.history.loading`,
                            defaultMessage: `Loading import history`,
                            description: `Label shown while import history is loading`,
                          }),
                        }),
                      })
                    : f == null && p != null
                      ? (0, $.jsx)(ee, {
                          children: (0, $.jsx)(I, {
                            label: (0, $.jsx)(F, {
                              id: `settings.import.history.error`,
                              defaultMessage: `Couldn't load import history`,
                              description: `Error shown when import history cannot be loaded`,
                            }),
                            control: (0, $.jsx)(j, {
                              color: `secondary`,
                              size: `toolbar`,
                              onClick: () => {
                                h();
                              },
                              children: (0, $.jsx)(F, {
                                id: `settings.import.history.retry`,
                                defaultMessage: `Retry`,
                                description: `Button label to retry loading import history`,
                              }),
                            }),
                          }),
                        })
                      : null,
                ],
              }),
            ],
          })
        : null,
    Be;
  return (
    e[68] !== ke ||
    e[69] !== Ae ||
    e[70] !== je ||
    e[71] !== Me ||
    e[72] !== Ie ||
    e[73] !== Le ||
    e[74] !== ze
      ? ((Be = (0, $.jsxs)(ke, {
          title: Ae,
          subtitle: je,
          children: [Me, Ie, Le, ze],
        })),
        (e[68] = ke),
        (e[69] = Ae),
        (e[70] = je),
        (e[71] = Me),
        (e[72] = Ie),
        (e[73] = Le),
        (e[74] = ze),
        (e[75] = Be))
      : (Be = e[75]),
    Be
  );
}
function er() {}
function tr(e) {
  return e.successes.length > 0;
}
function nr(e) {
  return e.successes.length > 0;
}
function rr(e) {
  let t = (0, ir.c)(46),
    {
      appsRequiringConnection: n,
      hardRefetchAppsList: r,
      hasImportedHooks: i,
      hasImportedMcpServers: a,
      importedConnectorDiscoveryStatus: o,
      importedMcpServerNamesRequiringAuthentication: s,
      importedMcpSetupStatus: c,
      importedPlugins: l,
      retryImportHistories: u,
      retryImportedApps: f,
      retryMcpServerStatuses: p,
      shouldShowImportedConnectorStatus: m,
      shouldShowMcpServerError: h,
      shouldShowMcpServerStatus: g,
      onSetupStarted: _,
    } = e,
    [v, y] = (0, ar.useState)(`apps`),
    b;
  t[0] !== r || t[1] !== a || t[2] !== u || t[3] !== f || t[4] !== p
    ? ((b = {
        hardRefetchAppsList: r,
        hasImportedMcpServers: a,
        hostId: d,
        retryImportHistories: u,
        retryImportedApps: f,
        retryMcpServerStatuses: p,
      }),
      (t[0] = r),
      (t[1] = a),
      (t[2] = u),
      (t[3] = f),
      (t[4] = p),
      (t[5] = b))
    : (b = t[5]);
  let {
      clearConnectingApp: x,
      connectedApps: S,
      connectingApp: C,
      handleAppConnectOAuthStarted: w,
      handleAppConnected: T,
      handleAuthenticateMcp: E,
      handleConnectApp: D,
      handleInstallPlugin: O,
      handleOpenHooksSettings: k,
      handleRetry: A,
      isAppConnectPending: M,
    } = nn(b),
    N = m ? o : `ready`,
    P = g ? c : `ready`,
    L;
  t[6] !== N || t[7] !== P
    ? ((L = { apps: N, hooks: `ready`, mcps: P }),
      (t[6] = N),
      (t[7] = P),
      (t[8] = L))
    : (L = t[8]);
  let R = L,
    z;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, $.jsx)(gt.Header, {
        title: (0, $.jsx)(F, {
          id: `settings.import.attention.title`,
          defaultMessage: `Needs attention`,
          description: `Heading for imported setup that needs review or authentication`,
        }),
        subtitle: (0, $.jsx)(F, {
          id: `settings.import.attention.subtitle`,
          defaultMessage: `Finish setting up items from a previous import`,
          description: `Subtitle for imported setup that needs review or authentication`,
        }),
      })),
      (t[9] = z))
    : (z = t[9]);
  let B;
  t[10] !== p || t[11] !== h
    ? ((B = h
        ? (0, $.jsx)(I, {
            label: (0, $.jsx)(F, {
              id: `settings.import.attention.mcps.error`,
              defaultMessage: `Couldn't check imported MCP servers`,
              description: `Error shown when Codex cannot determine whether imported MCP servers need authentication`,
            }),
            control: (0, $.jsx)(j, {
              color: `secondary`,
              size: `toolbar`,
              onClick: p,
              children: (0, $.jsx)(F, {
                id: `settings.import.attention.mcps.retry`,
                defaultMessage: `Retry`,
                description: `Button label to retry checking whether imported MCP servers need authentication`,
              }),
            }),
          })
        : null),
      (t[10] = p),
      (t[11] = h),
      (t[12] = B))
    : (B = t[12]);
  let V;
  t[13] !== D || t[14] !== _
    ? ((V = (e) => (_(), D(e))), (t[13] = D), (t[14] = _), (t[15] = V))
    : (V = t[15]);
  let H;
  t[16] !== O || t[17] !== _
    ? ((H = (e, t) => {
        (_(), O(e, t));
      }),
      (t[16] = O),
      (t[17] = _),
      (t[18] = H))
    : (H = t[18]);
  let U;
  t[19] !== n ||
  t[20] !== S ||
  t[21] !== E ||
  t[22] !== k ||
  t[23] !== A ||
  t[24] !== i ||
  t[25] !== s ||
  t[26] !== l ||
  t[27] !== M ||
  t[28] !== v ||
  t[29] !== V ||
  t[30] !== H ||
  t[31] !== R
    ? ((U = (0, $.jsx)(an, {
        appsRequiringConnection: n,
        connectedApps: S,
        hasImportedHooks: i,
        importedPlugins: l,
        isAppConnectPending: M,
        mcpServerNamesRequiringAuthentication: s,
        selectedTab: v,
        tabStatus: R,
        variant: `settings`,
        onConnectApp: V,
        onInstallPlugin: H,
        onOpenHooksSettings: k,
        onAuthenticateMcp: E,
        onRetry: A,
        onSelectTab: y,
      })),
      (t[19] = n),
      (t[20] = S),
      (t[21] = E),
      (t[22] = k),
      (t[23] = A),
      (t[24] = i),
      (t[25] = s),
      (t[26] = l),
      (t[27] = M),
      (t[28] = v),
      (t[29] = V),
      (t[30] = H),
      (t[31] = R),
      (t[32] = U))
    : (U = t[32]);
  let W;
  t[33] !== B || t[34] !== U
    ? ((W = (0, $.jsxs)(gt, {
        children: [
          z,
          (0, $.jsx)(gt.Content, {
            children: (0, $.jsxs)(ee, { children: [B, U] }),
          }),
        ],
      })),
      (t[33] = B),
      (t[34] = U),
      (t[35] = W))
    : (W = t[35]);
  let G;
  t[36] === x
    ? (G = t[37])
    : ((G = (e) => {
        e || x();
      }),
      (t[36] = x),
      (t[37] = G));
  let K;
  t[38] !== C || t[39] !== w || t[40] !== T || t[41] !== G
    ? ((K = (0, $.jsx)(Qe, {
        app: C,
        hostId: d,
        onOpenChange: G,
        onOAuthStarted: w,
        onConnected: T,
      })),
      (t[38] = C),
      (t[39] = w),
      (t[40] = T),
      (t[41] = G),
      (t[42] = K))
    : (K = t[42]);
  let q;
  return (
    t[43] !== W || t[44] !== K
      ? ((q = (0, $.jsxs)($.Fragment, { children: [W, K] })),
        (t[43] = W),
        (t[44] = K),
        (t[45] = q))
      : (q = t[45]),
    q
  );
}
var ir, ar, $;
function or() {
  return (or = e(() => {
    ((ir = Ne()),
      Ce(),
      (ar = ve()),
      z(),
      A(),
      Ct(),
      B(),
      Ot(),
      rn(),
      Pt(),
      $e(),
      cn(),
      on(),
      p(),
      ze(),
      ne(),
      Vt(),
      _t(),
      vt(),
      Qt(),
      _(),
      Ye(),
      m(),
      O(),
      S(),
      _n(),
      Rn(),
      Qn(),
      ($ = Se()));
  }))();
}
or();
export { $n as ImportSettings };
//# sourceMappingURL=import-settings-883af2956e3f.js.map
