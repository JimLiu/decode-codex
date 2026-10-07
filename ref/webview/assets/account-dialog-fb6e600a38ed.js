import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  $ft as n,
  ADt as r,
  BH as i,
  Dy as a,
  EU as o,
  FE as s,
  FG as c,
  FH as l,
  Fy as u,
  GJt as d,
  Gjt as f,
  H7 as p,
  Hpt as m,
  I1t as h,
  IE as g,
  IKt as _,
  J7 as v,
  K3 as y,
  KJt as b,
  ME as x,
  Nin as S,
  Ny as C,
  Oin as w,
  PE as T,
  PG as E,
  PKt as D,
  Qcn as O,
  Rin as ee,
  UPt as k,
  US as te,
  Wjt as ne,
  YH as A,
  YPt as j,
  YS as M,
  Z3 as N,
  ZS as re,
  _7t as ie,
  aU as P,
  ajt as ae,
  c6 as oe,
  cfn as F,
  cjt as I,
  dDt as L,
  dYt as R,
  dkt as z,
  eC as se,
  eU as ce,
  eln as B,
  ept as V,
  f7t as H,
  i8 as U,
  iU as le,
  jjt as W,
  kjt as G,
  kqt as ue,
  ky as de,
  m7 as fe,
  m7t as pe,
  mU as me,
  mkt as K,
  pDt as q,
  q6 as he,
  qG as J,
  rFt as ge,
  sYt as _e,
  sfn as ve,
  tC as ye,
  tFt as be,
  uYt as xe,
  vW as Se,
  vYt as Ce,
  vtt as we,
  y7t as Te,
  yW as Ee,
  zDt as De,
  zpt as Oe,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as ke,
  Ayn as Ae,
  BB as je,
  CB as Me,
  FEt as Ne,
  Fnn as Pe,
  Fyn as Fe,
  JB as Ie,
  J_n as Le,
  Lnn as Re,
  MEt as ze,
  OLt as Be,
  SMn as Ve,
  TZ as He,
  Ubn as Ue,
  VB as We,
  X_n as Y,
  YB as Ge,
  YLn as X,
  bxt as Ke,
  eMn as qe,
  kCn as Je,
  kLt as Ye,
  nIt as Xe,
  nRn as Ze,
  oGt as Qe,
  rMn as $e,
  sGt as et,
  wB as tt,
  wMn as nt,
  wZ as rt,
  xxt as it,
} from "./app-initial-69cd8dbddec5.js";
import { n as at, t as ot } from "./apps-availability-a6dc310fcea9.js";
import { n as st, t as ct } from "./connector-logo-stack-57890c28e654.js";
import { n as lt, t as ut } from "./writing-style-demo-cab6908153aa.js";
import { i as dt, r as ft } from "./contracts-88d362955f7a.js";
import { n as pt, r as mt, t as ht } from "./preference-6cd2a980d145.js";
import { n as gt, t as _t } from "./background-91813ef7d497.js";
function vt(e) {
  let t = (0, xt.c)(11),
    { apps: n, isContinuing: r, pendingAppId: i, onConnect: o } = e,
    s;
  if (t[0] !== n || t[1] !== r || t[2] !== o || t[3] !== i) {
    let e;
    (t[5] !== r || t[6] !== o || t[7] !== i
      ? ((e = (e) =>
          (0, Z.jsx)(
            bt,
            {
              app: e,
              disabled: r || i != null,
              pending: i === e.id,
              onConnect: o,
            },
            e.id,
          )),
        (t[5] = r),
        (t[6] = o),
        (t[7] = i),
        (t[8] = e))
      : (e = t[8]),
      (s = [...n].sort(yt).map(e)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = o),
      (t[3] = i),
      (t[4] = s));
  } else s = t[4];
  let c;
  return (
    t[9] === s
      ? (c = t[10])
      : ((c = (0, Z.jsx)(`div`, { className: a, children: s })),
        (t[9] = s),
        (t[10] = c)),
    c
  );
}
function yt(e, t) {
  return (
    Number(e.connection === `connected`) - Number(t.connection === `connected`)
  );
}
function bt(e) {
  let t = (0, xt.c)(28),
    { app: n, disabled: r, pending: i, onConnect: a } = e,
    o = ee(),
    s;
  t[0] !== n.connection || t[1] !== n.name || t[2] !== o
    ? ((s = o.formatMessage(
        {
          id: `writingStyle.apps.sourceActionLabel`,
          defaultMessage: `{action, select, reauth {Reconnect} disabled {Enable} refresh {Refresh} other {Connect}} {appName}`,
          description: `Accessible action for a writing source. action indicates reauthorization, enablement, refreshing host readiness, or connecting. appName is the product name.`,
        },
        { action: n.connection, appName: n.name },
      )),
      (t[0] = n.connection),
      (t[1] = n.name),
      (t[2] = o),
      (t[3] = s))
    : (s = t[3]);
  let c = s,
    l = n.connection === `disconnected` || n.connection === `connect`,
    u;
  if (l) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(v, {})), (t[4] = e))
      : (e = t[4]),
      (u = e));
  } else {
    let e;
    (t[5] === n.connection
      ? (e = t[6])
      : ((e = (0, Z.jsx)(S, {
          id: `writingStyle.apps.sourceAction`,
          defaultMessage: `{action, select, reauth {Reconnect} disabled {Enable} other {Refresh}}`,
          description: `Action for an installed writing source needing authorization, enablement, or refreshed host readiness`,
          values: { action: n.connection },
        })),
        (t[5] = n.connection),
        (t[6] = e)),
      (u = e));
  }
  let d;
  if (n.connection === `connected`) {
    let e;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(N, {})), (t[7] = e))
      : (e = t[7]);
    let n;
    (t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Z.jsxs)(`span`, {
          className: `flex size-9 shrink-0 items-center justify-center`,
          role: `status`,
          children: [
            e,
            (0, Z.jsx)(`span`, {
              className: `sr-only`,
              children: (0, Z.jsx)(S, {
                id: `writingStyle.apps.connected`,
                defaultMessage: `Connected`,
                description: `Status of an app that can supply the user's writing examples`,
              }),
            }),
          ],
        })),
        (t[8] = n))
      : (n = t[8]),
      (d = n));
  } else if (n.connection === `unavailable`) {
    let e;
    (t[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(S, {
          id: `writingStyle.apps.unavailable`,
          defaultMessage: `Unavailable`,
          description: `Status of a writing source app that is unavailable for this account or execution host`,
        })),
        (t[9] = e))
      : (e = t[9]),
      (d = e));
  } else {
    let e = l ? `inputIcon` : `medium`,
      o;
    t[10] !== n || t[11] !== a
      ? ((o = () => a(n)), (t[10] = n), (t[11] = a), (t[12] = o))
      : (o = t[12]);
    let s;
    (t[13] !== c ||
    t[14] !== u ||
    t[15] !== r ||
    t[16] !== i ||
    t[17] !== e ||
    t[18] !== o
      ? ((s = (0, Z.jsx)(x, {
          type: `button`,
          color: `ghostSecondary`,
          size: e,
          radius: `full`,
          "aria-label": c,
          title: c,
          "aria-busy": i,
          disabled: r,
          onClick: o,
          children: u,
        })),
        (t[13] = c),
        (t[14] = u),
        (t[15] = r),
        (t[16] = i),
        (t[17] = e),
        (t[18] = o),
        (t[19] = s))
      : (s = t[19]),
      (d = s));
  }
  let f;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Z.jsx)(p, {})), (t[20] = f))
    : (f = t[20]);
  let m;
  t[21] !== n.logoDarkUrl || t[22] !== n.logoUrl
    ? ((m = (0, Z.jsx)(Be, {
        className: `size-5`,
        alt: ``,
        logoUrl: n.logoUrl,
        logoDarkUrl: n.logoDarkUrl,
        fallback: f,
      })),
      (t[21] = n.logoDarkUrl),
      (t[22] = n.logoUrl),
      (t[23] = m))
    : (m = t[23]);
  let h;
  return (
    t[24] !== n.name || t[25] !== d || t[26] !== m
      ? ((h = (0, Z.jsx)(C, {
          variant: `featured`,
          label: n.name,
          icon: m,
          control: d,
        })),
        (t[24] = n.name),
        (t[25] = d),
        (t[26] = m),
        (t[27] = h))
      : (h = t[27]),
    h
  );
}
var xt, Z;
function St() {
  return (St = e(() => {
    ((xt = ve()), w(), Ye(), T(), we(), u(), de(), (Z = B()));
  }))();
}
function Ct(e) {
  let n = (0, Ot.c)(100),
    {
      apps: r,
      enabled: i,
      onManage: o,
      category: c,
      onCategoryChange: l,
      error: u,
      isContinuing: d,
      isLoading: f,
      isRefreshing: p,
      pendingAppId: m,
      onClose: h,
      onConnect: g,
      onContinue: _,
      onRetry: v,
    } = e,
    y = p !== void 0 && p,
    b = ee(),
    w = (0, kt.useRef)(null),
    T,
    E,
    D,
    O,
    k,
    ne,
    A,
    j,
    M,
    N,
    ie,
    P,
    ae,
    F,
    I,
    L,
    R,
    z,
    ce,
    B,
    V,
    H,
    U;
  if (
    n[0] !== r ||
    n[1] !== c ||
    n[2] !== i ||
    n[3] !== b ||
    n[4] !== d ||
    n[5] !== f ||
    n[6] !== l ||
    n[7] !== h ||
    n[8] !== _ ||
    n[9] !== o ||
    n[10] !== m
  ) {
    let e = r?.filter(Dt);
    ((D = d || m != null), (O = !D));
    let u = (e) => {
      D || (l(e), w.current?.focus());
    };
    ((E = re),
      (ie = !0),
      (P = `setup`),
      (ae = `chatgpt`),
      n[34] === h
        ? (F = n[35])
        : ((F = (e) => !e && h()), (n[34] = h), (n[35] = F)),
      n[36] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = {
            onOpenAutoFocus: (e) => {
              (e.preventDefault(), w.current?.focus());
            },
          }),
          (n[36] = L))
        : (L = n[36]),
      (T = te),
      (H = `form`),
      (U = `full`),
      (k = `chatgpt`),
      (ne = `relative overflow-hidden`),
      n[37] !== O || n[38] !== _
        ? ((A = (e) => {
            (e.preventDefault(), O && _());
          }),
          (n[37] = O),
          (n[38] = _),
          (n[39] = A))
        : (A = n[39]),
      n[40] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((j = (0, Q.jsx)(_t, {})), (n[40] = j))
        : (j = n[40]),
      n[41] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, Q.jsx)(`div`, {
            className: `relative flex shrink-0 items-center justify-center pt-8 select-none`,
            children: (0, Q.jsx)(`span`, {
              className: `flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl border border-default bg-surface text-default shadow-sm`,
              children: (0, Q.jsx)(fe, {}),
            }),
          })),
          (n[41] = M))
        : (M = n[41]),
      (N =
        c == null
          ? null
          : (0, Q.jsx)(x, {
              className: `absolute top-6 left-6`,
              type: `button`,
              color: `ghostSecondary`,
              size: `inputIcon`,
              radius: `full`,
              disabled: D,
              onClick: () => u(null),
              "aria-label": b.formatMessage({
                id: `writingStyle.setup.back`,
                defaultMessage: `Back`,
                description: `Button returning from the Writing style source picker to its overview without saving consent`,
              }),
              children: (0, Q.jsx)(oe, {}),
            })),
      (B = `relative flex min-h-0 flex-1 flex-col gap-4 px-8 pt-6 pb-4`));
    let p;
    n[42] === i
      ? (p = n[43])
      : ((p = (0, Q.jsx)(se, {
          asChild: !0,
          children: (0, Q.jsx)(`h2`, {
            ref: w,
            tabIndex: -1,
            className: `heading-lg font-semibold`,
            children: i
              ? (0, Q.jsx)(S, {
                  id: `writingStyle.setup.enabledTitle`,
                  defaultMessage: `Writing style is personalized`,
                  description: `Heading confirming that writing-style personalization has been enabled`,
                })
              : (0, Q.jsx)(S, {
                  id: `writingStyle.setup.title`,
                  defaultMessage: `Set up writing style`,
                  description: `Heading while writing-style personalization has not yet been enabled`,
                }),
          }),
        })),
        (n[42] = i),
        (n[43] = p));
    let g;
    (n[44] === o
      ? (g = n[45])
      : ((g = (0, Q.jsx)(t, {
          className: `text-base text-secondary`,
          children: (0, Q.jsx)(S, {
            id: `writingStyle.setup.descriptionWithManage`,
            defaultMessage: `ChatGPT uses your chats and Library files to write in your style. <manage>Manage</manage>`,
            description: `Writing-style setup description. Library is ChatGPT's file library. The inline Manage link closes setup and opens Personalization settings.`,
            values: {
              manage: (e) =>
                (0, Q.jsx)(`button`, {
                  type: `button`,
                  className: `cursor-interaction underline`,
                  onClick: o,
                  children: e,
                }),
            },
          }),
        })),
        (n[44] = o),
        (n[45] = g)),
      n[46] !== p || n[47] !== g
        ? ((V = (0, Q.jsxs)(`div`, {
            className: `flex shrink-0 flex-col items-center gap-2 text-center select-none`,
            children: [p, g],
          })),
          (n[46] = p),
          (n[47] = g),
          (n[48] = V))
        : (V = n[48]),
      (I = `flex min-h-0 flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto`),
      n[49] === c
        ? (R = n[50])
        : ((R =
            c == null
              ? (0, Q.jsx)(`h3`, {
                  className: `font-semibold`,
                  children: (0, Q.jsx)(S, {
                    id: `writingStyle.setup.improve`,
                    defaultMessage: `Connect apps to improve writing (optional)`,
                    description: `Heading above optional app connections that provide additional writing examples`,
                  }),
                })
              : null),
          (n[49] = c),
          (n[50] = R)),
      n[51] === f
        ? (z = n[52])
        : ((z = f
            ? (0, Q.jsxs)(`div`, {
                role: `status`,
                className: `flex items-center justify-center gap-2 text-secondary`,
                children: [
                  (0, Q.jsx)(s, {}),
                  (0, Q.jsx)(S, {
                    id: `writingStyle.apps.loading`,
                    defaultMessage: `Checking connected apps…`,
                    description: `Status while Writing style setup checks plugins, host availability and account links`,
                  }),
                ],
              })
            : null),
          (n[51] = f),
          (n[52] = z)),
      (ce =
        r != null && c == null
          ? (0, Q.jsx)(`div`, {
              className: a,
              children: At.map((t) => {
                let n = jt[t],
                  r = e?.filter((e) => e.category === t),
                  i = r != null && r.length > 0;
                return (0, Q.jsx)(
                  C,
                  {
                    className: `justify-between max-sm:flex-wrap`,
                    variant: `featured`,
                    icon: (0, Q.jsx)(n, {}),
                    label: (0, Q.jsx)(S, {
                      id: `writingStyle.setup.category`,
                      defaultMessage: `{category, select, email {Email} messaging {Messaging} other {Documents}}`,
                      description: `Writing category label in setup; category is email, messaging or documents`,
                      values: { category: t },
                    }),
                    control: (0, Q.jsxs)(Q.Fragment, {
                      children: [
                        i
                          ? (0, Q.jsxs)(Q.Fragment, {
                              children: [
                                (0, Q.jsx)(ct, {
                                  ariaLabel: b.formatList(r.map(Et)),
                                  children: r.map(Tt),
                                }),
                                (0, Q.jsx)(S, {
                                  id: `writingStyle.apps.connected`,
                                  defaultMessage: `Connected`,
                                  description: `Status of an app that can supply the user's writing examples`,
                                }),
                              ],
                            })
                          : null,
                        (0, Q.jsx)(x, {
                          type: `button`,
                          color: `ghostSecondary`,
                          size: `toolbar`,
                          disabled: D,
                          "aria-label": i
                            ? b.formatMessage(
                                {
                                  id: `writingStyle.setup.connectedCategoryAction`,
                                  defaultMessage: `{category, select, email {Connect more email apps} messaging {Connect more messaging apps} other {Connect more document apps}}. Connected: {apps}`,
                                  description: `Accessible name for the connected-app chevron in Writing style setup. It opens that category picker; category is email, messaging or documents, and apps is the complete localized list of connected product names.`,
                                },
                                { category: t, apps: b.formatList(r.map(wt)) },
                              )
                            : b.formatMessage(
                                {
                                  id: `writingStyle.setup.openCategory`,
                                  defaultMessage: `{category, select, email {Set up email} messaging {Set up messaging} other {Set up documents}}`,
                                  description: `Accessible action opening a category's app picker in Writing style setup, including with connected apps; category is email, messaging or documents`,
                                },
                                { category: t },
                              ),
                          onClick: () => u(t),
                          children: (0, Q.jsx)(S, {
                            id: `writingStyle.setup.setUp`,
                            defaultMessage: `Set up`,
                            description: `Opens the optional app picker for a writing category`,
                          }),
                        }),
                      ],
                    }),
                  },
                  t,
                );
              }),
            })
          : null),
      (n[0] = r),
      (n[1] = c),
      (n[2] = i),
      (n[3] = b),
      (n[4] = d),
      (n[5] = f),
      (n[6] = l),
      (n[7] = h),
      (n[8] = _),
      (n[9] = o),
      (n[10] = m),
      (n[11] = T),
      (n[12] = E),
      (n[13] = D),
      (n[14] = O),
      (n[15] = k),
      (n[16] = ne),
      (n[17] = A),
      (n[18] = j),
      (n[19] = M),
      (n[20] = N),
      (n[21] = ie),
      (n[22] = P),
      (n[23] = ae),
      (n[24] = F),
      (n[25] = I),
      (n[26] = L),
      (n[27] = R),
      (n[28] = z),
      (n[29] = ce),
      (n[30] = B),
      (n[31] = V),
      (n[32] = H),
      (n[33] = U));
  } else
    ((T = n[11]),
      (E = n[12]),
      (D = n[13]),
      (O = n[14]),
      (k = n[15]),
      (ne = n[16]),
      (A = n[17]),
      (j = n[18]),
      (M = n[19]),
      (N = n[20]),
      (ie = n[21]),
      (P = n[22]),
      (ae = n[23]),
      (F = n[24]),
      (I = n[25]),
      (L = n[26]),
      (R = n[27]),
      (z = n[28]),
      (ce = n[29]),
      (B = n[30]),
      (V = n[31]),
      (H = n[32]),
      (U = n[33]));
  let le;
  n[53] !== r ||
  n[54] !== c ||
  n[55] !== d ||
  n[56] !== y ||
  n[57] !== g ||
  n[58] !== m
    ? ((le =
        r != null && c != null
          ? (0, Q.jsx)(vt, {
              apps: r.filter((e) => e.category === c),
              isContinuing: d || y,
              pendingAppId: m,
              onConnect: g,
            })
          : null),
      (n[53] = r),
      (n[54] = c),
      (n[55] = d),
      (n[56] = y),
      (n[57] = g),
      (n[58] = m),
      (n[59] = le))
    : (le = n[59]);
  let W;
  n[60] !== D || n[61] !== u || n[62] !== y || n[63] !== v
    ? ((W =
        u == null
          ? null
          : (0, Q.jsxs)(`div`, {
              role: `alert`,
              className: `flex flex-col items-center gap-2`,
              children: [
                (0, Q.jsx)(`p`, { children: u }),
                (0, Q.jsx)(x, {
                  type: `button`,
                  color: `secondary`,
                  disabled: D || y,
                  loading: y,
                  onClick: v,
                  children: (0, Q.jsx)(S, {
                    id: `writingStyle.retry`,
                    defaultMessage: `Retry`,
                    description: `Button to retry loading writing style or source app information after a failure`,
                  }),
                }),
              ],
            })),
      (n[60] = D),
      (n[61] = u),
      (n[62] = y),
      (n[63] = v),
      (n[64] = W))
    : (W = n[64]);
  let G;
  n[65] !== I ||
  n[66] !== le ||
  n[67] !== W ||
  n[68] !== R ||
  n[69] !== z ||
  n[70] !== ce
    ? ((G = (0, Q.jsxs)(`div`, { className: I, children: [R, z, ce, le, W] })),
      (n[65] = I),
      (n[66] = le),
      (n[67] = W),
      (n[68] = R),
      (n[69] = z),
      (n[70] = ce),
      (n[71] = G))
    : (G = n[71]);
  let ue = !O,
    de;
  n[72] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = (0, Q.jsx)(S, {
        id: `writingStyle.setup.showMe`,
        defaultMessage: `Show me`,
        description: `Saves writing-style personalization and starts a demonstration in chat; connecting apps is optional`,
      })),
      (n[72] = de))
    : (de = n[72]);
  let pe;
  n[73] !== d || n[74] !== ue
    ? ((pe = (0, Q.jsx)(`div`, {
        className: `flex shrink-0 flex-col gap-2`,
        children: (0, Q.jsx)(x, {
          type: `submit`,
          size: `beaconAction`,
          "aria-busy": d,
          disabled: ue,
          children: de,
        }),
      })),
      (n[73] = d),
      (n[74] = ue),
      (n[75] = pe))
    : (pe = n[75]);
  let me;
  n[76] !== G || n[77] !== pe || n[78] !== B || n[79] !== V
    ? ((me = (0, Q.jsxs)(`div`, { className: B, children: [V, G, pe] })),
      (n[76] = G),
      (n[77] = pe),
      (n[78] = B),
      (n[79] = V),
      (n[80] = me))
    : (me = n[80]);
  let K;
  n[81] !== T ||
  n[82] !== k ||
  n[83] !== ne ||
  n[84] !== A ||
  n[85] !== j ||
  n[86] !== M ||
  n[87] !== N ||
  n[88] !== me ||
  n[89] !== H ||
  n[90] !== U
    ? ((K = (0, Q.jsxs)(T, {
        as: H,
        size: U,
        variant: k,
        className: ne,
        onSubmit: A,
        children: [j, M, N, me],
      })),
      (n[81] = T),
      (n[82] = k),
      (n[83] = ne),
      (n[84] = A),
      (n[85] = j),
      (n[86] = M),
      (n[87] = N),
      (n[88] = me),
      (n[89] = H),
      (n[90] = U),
      (n[91] = K))
    : (K = n[91]);
  let q;
  return (
    n[92] !== E ||
    n[93] !== ie ||
    n[94] !== P ||
    n[95] !== ae ||
    n[96] !== F ||
    n[97] !== L ||
    n[98] !== K
      ? ((q = (0, Q.jsx)(E, {
          open: ie,
          size: P,
          variant: ae,
          onOpenChange: F,
          contentProps: L,
          children: K,
        })),
        (n[92] = E),
        (n[93] = ie),
        (n[94] = P),
        (n[95] = ae),
        (n[96] = F),
        (n[97] = L),
        (n[98] = K),
        (n[99] = q))
      : (q = n[99]),
    q
  );
}
function wt(e) {
  return e.name;
}
function Tt(e) {
  return (0, Q.jsx)(
    Be,
    {
      className: `size-5`,
      alt: ``,
      logoUrl: e.logoUrl,
      logoDarkUrl: e.logoDarkUrl,
      fallback: (0, Q.jsx)(p, {}),
    },
    e.id,
  );
}
function Et(e) {
  return e.name;
}
function Dt(e) {
  return e.connection === `connected`;
}
var Ot, kt, Q, At, jt;
function Mt() {
  return (Mt = e(() => {
    ((Ot = ve()),
      (kt = F()),
      w(),
      gt(),
      Ye(),
      st(),
      T(),
      ye(),
      M(),
      we(),
      g(),
      u(),
      de(),
      St(),
      (Q = B()),
      (At = [`messaging`, `email`, `documents`]),
      (jt = { messaging: y, email: U, documents: he }));
  }))();
}
function Nt(e, t, n, r, i, a) {
  let o = n?.apps.map(({ id: e }) => J(e)),
    s = Ft(t.id, n, a),
    c = s?.plugin ?? n?.summary,
    l = a == null ? c?.installed === !0 : s != null,
    u = i?.filter(
      (e) => e.visibility !== `HIDDEN` && !e.id.startsWith(`implicit_link::`),
    ),
    d = n == null ? void 0 : Pt(n.apps, i),
    f = n != null && n.apps.length > 0 && d == null,
    p = r?.filter((e) => o?.includes(J(e.id))),
    m = o?.every((e) =>
      p?.some((t) => J(t.id) === e && t.isAccessible && t.isEnabled),
    ),
    h = `disconnected`;
  return (
    c == null ||
    o?.length === 0 ||
    He(c) ||
    c.installPolicy === `NOT_AVAILABLE` ||
    (it(e) && p?.some((e) => !e.isEnabled))
      ? (h = `unavailable`)
      : (l && !c.enabled) || p?.some((e) => !e.isEnabled)
        ? (h = `disabled`)
        : f && m
          ? (h = `connected`)
          : u?.some(
                (e) =>
                  d != null &&
                  J(d.id) === J(e.connector_id) &&
                  e.auth_status === `REAUTH_REQUIRED`,
              )
            ? (h = `reauth`)
            : l && (h = f ? `refresh` : `connect`),
    {
      ...t,
      name: n?.summary.interface?.displayName ?? t.name,
      logoUrl: n?.summary.interface?.logoUrl ?? null,
      logoDarkUrl: n?.summary.interface?.logoUrlDark ?? null,
      connection: h,
    }
  );
}
function Pt(e, t) {
  return e.find(
    (e) =>
      !t?.some(
        (t) =>
          t.visibility !== `HIDDEN` &&
          !t.id.startsWith(`implicit_link::`) &&
          (t.auth_status ?? `ACTIVE`) === `ACTIVE` &&
          J(t.connector_id) === J(e.id),
      ),
  );
}
function Ft(e, t, n) {
  return n?.find(
    ({ plugin: n, canonicalAppId: r }) =>
      n.remotePluginId === e ||
      n.id === t?.summary.id ||
      (r != null && t?.apps.some(({ id: e }) => J(e) === J(r))),
  );
}
var It;
function Lt() {
  return (Lt = e(() => {
    (Ke(),
      rt(),
      (It = [
        {
          id: `plugin_connector_1p_95d39881713c8191931482a62d6edff9`,
          category: `email`,
          name: `Gmail`,
        },
        {
          id: `plugin_connector_1p_6bcb5879c73c819196abc70016166099`,
          category: `email`,
          name: `Outlook Email`,
        },
        {
          id: `plugin_asdk_app_69a1d78e929881919bba0dbda1f6436d`,
          category: `messaging`,
          name: `Slack`,
        },
        {
          id: `plugin_connector_1p_eba8b52fe53881918408d4b46b957644`,
          category: `messaging`,
          name: `Teams`,
        },
        {
          id: `plugin_connector_1p_ab21a553bfbc81919ea8fd1858e3ffa7`,
          category: `documents`,
          name: `Google Drive`,
        },
        {
          id: `plugin_connector_1p_dca009ae2c848191ae14df3a47c5e7fd`,
          category: `documents`,
          name: `SharePoint`,
        },
        {
          id: `plugin_asdk_app_69c18c28f1188191bf5b8445c4ab0a2e`,
          category: `documents`,
          name: `Notion`,
        },
      ]));
  }))();
}
function Rt(e) {
  let t = (0, Vt.c)(139),
    {
      accountId: n,
      hostId: r,
      userId: i,
      workspaceRoots: a,
      onClose: o,
      onContinue: s,
      onManage: c,
    } = e,
    u = pe(d),
    f = ee(),
    p;
  t[0] !== n || t[1] !== r || t[2] !== i
    ? ((p = { accountId: n, userId: i, hostId: r }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = p))
    : (p = t[3]);
  let m = ie(mt, p),
    [h, g] = (0, $.useState)(null),
    _ = (0, $.useRef)(null),
    v;
  t[4] !== n || t[5] !== r || t[6] !== i
    ? ((v = { accountId: n, userId: i, hostId: r }),
      (t[4] = n),
      (t[5] = r),
      (t[6] = i),
      (t[7] = v))
    : (v = t[7]);
  let { data: y } = ie(pt, v),
    b;
  t[8] === r ? (b = t[9]) : ((b = { hostId: r }), (t[8] = r), (t[9] = b));
  let { setPluginEnabled: x } = Fe(b),
    C;
  t[10] === r ? (C = t[11]) : ((C = { hostId: r }), (t[10] = r), (t[11] = C));
  let { setAppEnabled: w } = at(C),
    T;
  t[12] !== r || t[13] !== a
    ? ((T = { hostId: r, roots: a }), (t[12] = r), (t[13] = a), (t[14] = T))
    : (T = t[14]);
  let { data: E, error: D, isLoading: O, refetch: k } = ce(T),
    [te, A] = (0, $.useState)(null),
    [j, M] = (0, $.useState)(null),
    [N, re] = (0, $.useState)(null),
    [P, oe] = (0, $.useState)(null),
    F;
  t[15] === r ? (F = t[16]) : ((F = { hostId: r }), (t[15] = r), (t[16] = F));
  let {
      clearPendingAppConnect: I,
      handleAppConnectOAuthStarted: L,
      isAppConnectPending: se,
    } = tt(F),
    B;
  t[17] !== se || t[18] !== N || t[19] !== te || t[20] !== P?.sourceId
    ? ((B =
        te ?? P?.sourceId ?? (N != null && se(N.appId) ? N.sourceId : null)),
      (t[17] = se),
      (t[18] = N),
      (t[19] = te),
      (t[20] = P?.sourceId),
      (t[21] = B))
    : (B = t[21]);
  let H = B,
    U = (0, $.useRef)(!0),
    W = (0, $.useRef)(null),
    G,
    ue;
  (t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = () => (
        (U.current = !0),
        () => {
          ((U.current = !1), W.current?.abort(), _.current?.abort());
        }
      )),
      (ue = []),
      (t[22] = G),
      (t[23] = ue))
    : ((G = t[22]), (ue = t[23])),
    (0, $.useEffect)(G, ue));
  let [de, fe] = (0, $.useState)(!1),
    [K, q] = (0, $.useState)(!1),
    he;
  t[24] === r
    ? (he = t[25])
    : ((he = { hostId: r }), (t[24] = r), (t[25] = he));
  let {
      data: ge,
      loadError: ve,
      isLoading: ye,
      isFetching: be,
      isHardRefetchingAppsList: xe,
      hardRefetchAppsList: Ce,
    } = $e(he),
    we;
  t[26] !== n || t[27] !== i
    ? ((we = Ve({ accountId: n, userId: i })),
      (t[26] = n),
      (t[27] = i),
      (t[28] = we))
    : (we = t[28]);
  let Te;
  t[29] === H
    ? (Te = t[30])
    : ((Te = () => H == null && _.current == null), (t[29] = H), (t[30] = Te));
  let Ee;
  t[31] !== we || t[32] !== Te
    ? ((Ee = { ...we, staleTime: ne.ONE_MINUTE, refetchOnWindowFocus: Te }),
      (t[31] = we),
      (t[32] = Te),
      (t[33] = Ee))
    : (Ee = t[33]);
  let {
      data: Oe,
      error: ke,
      isLoading: Ae,
      isFetching: Me,
      refetch: Ne,
    } = R(Ee),
    Pe = it(r) ? `chatgpt` : `codex`,
    Le;
  if (t[34] !== n || t[35] !== Pe || t[36] !== i) {
    let e;
    (t[38] !== n || t[39] !== Pe
      ? ((e = async (e) => {
          let { signal: t } = e,
            r = await Promise.all(
              It.map(async (e) => {
                let { id: r } = e,
                  i = await ae
                    .safeGet(`/ps/plugins/{plugin_id}`, {
                      parameters: { path: { plugin_id: r } },
                      additionalHeaders: { ...Se(Pe), "ChatGPT-Account-Id": n },
                      expectedErrorStatuses: [404],
                      signal: le(t),
                    })
                    .catch(Bt);
                return i == null ? null : [r, i];
              }),
            );
          return Object.fromEntries(r.filter(zt));
        }),
        (t[38] = n),
        (t[39] = Pe),
        (t[40] = e))
      : (e = t[40]),
      (Le = _e({
        queryKey: [`plugins`, `writing-style-sources`, n, i, Pe],
        queryFn: e,
        retry: !1,
        staleTime: ne.FIVE_MINUTES,
      })),
      (t[34] = n),
      (t[35] = Pe),
      (t[36] = i),
      (t[37] = Le));
  } else Le = t[37];
  let {
      data: Re,
      error: ze,
      isLoading: Be,
      isFetching: He,
      refetch: Ue,
    } = R(Le),
    We,
    Y,
    Ge,
    X,
    Ke,
    qe;
  if (
    t[41] !== n ||
    t[42] !== be ||
    t[43] !== ye ||
    t[44] !== j ||
    t[45] !== ge ||
    t[46] !== r ||
    t[47] !== K ||
    t[48] !== D ||
    t[49] !== O ||
    t[50] !== E ||
    t[51] !== xe ||
    t[52] !== Oe ||
    t[53] !== ke ||
    t[54] !== Me ||
    t[55] !== Ae ||
    t[56] !== ve ||
    t[57] !== u ||
    t[58] !== Re ||
    t[59] !== ze ||
    t[60] !== He ||
    t[61] !== Be ||
    t[62] !== i
  ) {
    let e;
    (t[69] === Re
      ? (e = t[70])
      : ((e = (e) => {
          let { id: t } = e,
            n = Re?.[t];
          return n == null ? void 0 : l(n);
        }),
        (t[69] = Re),
        (t[70] = e)),
      (Ke = It.map(e)));
    let a;
    (t[71] !== n || t[72] !== u || t[73] !== i
      ? ((a = () =>
          U.current &&
          u.get(V) === n &&
          u.get(z).userId === i &&
          u.get(De).status === `allowed`),
        (t[71] = n),
        (t[72] = u),
        (t[73] = i),
        (t[74] = a))
      : (a = t[74]),
      (Y = a),
      (Ge = O || ye || Ae || Be),
      (We =
        K || j != null || D != null || ve != null || ke != null || ze != null),
      (X = be || xe || Me || He),
      (qe =
        E == null || ge == null || Oe == null || Re == null
          ? void 0
          : It.map((e, t) => Nt(r, e, Ke[t], ge, Oe, E))),
      (t[41] = n),
      (t[42] = be),
      (t[43] = ye),
      (t[44] = j),
      (t[45] = ge),
      (t[46] = r),
      (t[47] = K),
      (t[48] = D),
      (t[49] = O),
      (t[50] = E),
      (t[51] = xe),
      (t[52] = Oe),
      (t[53] = ke),
      (t[54] = Me),
      (t[55] = Ae),
      (t[56] = ve),
      (t[57] = u),
      (t[58] = Re),
      (t[59] = ze),
      (t[60] = He),
      (t[61] = Be),
      (t[62] = i),
      (t[63] = We),
      (t[64] = Y),
      (t[65] = Ge),
      (t[66] = X),
      (t[67] = Ke),
      (t[68] = qe));
  } else
    ((We = t[63]),
      (Y = t[64]),
      (Ge = t[65]),
      (X = t[66]),
      (Ke = t[67]),
      (qe = t[68]));
  let Je = qe,
    Ye;
  t[75] !== Ce ||
  t[76] !== r ||
  t[77] !== Y ||
  t[78] !== k ||
  t[79] !== Ne ||
  t[80] !== Ue
    ? ((Ye = async (e) => {
        let [t, n, i, a] = await Promise.all([
          Ce(),
          Ne({ throwOnError: !0 }),
          k({ throwOnError: !0, cancelRefetch: !1 }),
          Ue({ throwOnError: !0, cancelRefetch: !1 }),
        ]);
        if (!Y()) return null;
        let o = It.findIndex((t) => {
            let { id: n } = t;
            return n === e;
          }),
          s = e == null ? void 0 : a.data?.[e];
        return o < 0
          ? null
          : Nt(r, It[o], s == null ? void 0 : l(s), t, n.data, i.data)
              .connection;
      }),
      (t[75] = Ce),
      (t[76] = r),
      (t[77] = Y),
      (t[78] = k),
      (t[79] = Ne),
      (t[80] = Ue),
      (t[81] = Ye))
    : (Ye = t[81]);
  let Xe = Ye,
    Ze = P?.app == null ? je : Ie,
    et;
  t[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((et = (0, Ht.createPortal)(
        (0, Ut.jsx)(Qe, { className: `pointer-events-none fixed inset-0` }),
        document.body,
      )),
      (t[82] = et))
    : (et = t[82]);
  let nt = y?.enabled === !0,
    rt;
  t[83] === We
    ? (rt = t[84])
    : ((rt = We
        ? (0, Ut.jsx)(S, {
            id: `writingStyle.apps.error`,
            defaultMessage: `Couldn't finish Writing style setup. Try again.`,
            description: `Recoverable error loading sources, saving Writing style, or starting its ordinary chat`,
          })
        : null),
      (t[83] = We),
      (t[84] = rt));
  let ot = de || m.isPending,
    st = Ge && Je == null,
    ct;
  t[85] === o
    ? (ct = t[86])
    : ((ct = () => {
        ((U.current = !1), W.current?.abort(), _.current?.abort(), o());
      }),
      (t[85] = o),
      (t[86] = ct));
  let ut;
  t[87] !== j ||
  t[88] !== ge ||
  t[89] !== r ||
  t[90] !== E ||
  t[91] !== Y ||
  t[92] !== X ||
  t[93] !== Oe ||
  t[94] !== H ||
  t[95] !== Ke ||
  t[96] !== Xe ||
  t[97] !== u ||
  t[98] !== w ||
  t[99] !== x
    ? ((ut = (e) => {
        if (!Y() || H != null || X || _.current != null) return;
        let t = It.findIndex((t) => {
            let { id: n } = t;
            return n === e.id;
          }),
          n = Ke[t],
          i = Ft(e.id, n, E),
          a = n == null ? void 0 : { ...n, summary: i?.plugin ?? n.summary };
        if (
          a == null ||
          e.connection === `unavailable` ||
          (e.connection === `connected` && j !== e.id)
        )
          return;
        if (
          (W.current?.abort(),
          (W.current = null),
          M(null),
          re(null),
          e.connection === `reauth` || e.connection === `connect`)
        ) {
          let t = Pt(a.apps, Oe)?.id,
            n = Oe?.find(
              (e) =>
                e.visibility !== `HIDDEN` &&
                !e.id.startsWith(`implicit_link::`) &&
                e.auth_status === `REAUTH_REQUIRED` &&
                t != null &&
                J(t) === J(e.connector_id),
            ),
            r = ge?.find((e) => {
              let { id: n } = e;
              return J(n) === J(t ?? ``);
            });
          if (t == null || (e.connection === `reauth` && n == null)) {
            M(e.id);
            return;
          }
          oe({ app: r, connectorId: t, linkId: n?.id, sourceId: e.id });
          return;
        }
        (A(e.id), q(!1));
        let o = new AbortController();
        ((W.current = o),
          (async () => {
            if (e.connection === `disabled`) {
              i != null &&
                !i.plugin.enabled &&
                (await x({
                  pluginId: a.summary.id,
                  pluginDisplayName: e.name,
                  plugin: a.summary,
                  enabled: !0,
                }));
              for (let e of ge ?? []) {
                if (!Y() || o.signal.aborted) return;
                !e.isEnabled &&
                  a.apps.some((t) => {
                    let { id: n } = t;
                    return J(n) === J(e.id);
                  }) &&
                  (await w({ appId: e.id, enabled: !0 }));
              }
            } else if (
              e.connection !== `refresh` &&
              e.connection !== `connected`
            ) {
              let t = await dt(u, me(a), { hostId: r, signal: o.signal });
              if (t !== `installed`) {
                Y() && !o.signal.aborted && M(t === `failed` ? e.id : null);
                return;
              }
            }
            if (Y() && !o.signal.aborted) {
              let t = await Xe(e.id);
              Y() &&
                !o.signal.aborted &&
                M(
                  t === `connected` || t === `connect` || t === `reauth`
                    ? null
                    : e.id,
                );
            }
          })()
            .catch(() => {
              Y() && !o.signal.aborted && M(e.id);
            })
            .finally(() => {
              W.current === o && ((W.current = null), U.current && A(null));
            }));
      }),
      (t[87] = j),
      (t[88] = ge),
      (t[89] = r),
      (t[90] = E),
      (t[91] = Y),
      (t[92] = X),
      (t[93] = Oe),
      (t[94] = H),
      (t[95] = Ke),
      (t[96] = Xe),
      (t[97] = u),
      (t[98] = w),
      (t[99] = x),
      (t[100] = ut))
    : (ut = t[100]);
  let ft;
  t[101] !== n ||
  t[102] !== r ||
  t[103] !== f ||
  t[104] !== Y ||
  t[105] !== s ||
  t[106] !== H ||
  t[107] !== m ||
  t[108] !== u ||
  t[109] !== i
    ? ((ft = () => {
        if (
          !Y() ||
          _.current != null ||
          H != null ||
          u.get(mt, { accountId: n, userId: i, hostId: r }).isPending
        )
          return;
        let e = new AbortController();
        ((_.current = e),
          fe(!0),
          q(!1),
          (async () => {
            let t = await m.mutateAsync({
              enabled: !0,
              prepareForChat: !0,
              hostId: r,
              signal: e.signal,
            });
            if (t.status !== `cancelled` && Y()) {
              if (t.status === `failed`) {
                q(!0);
                return;
              }
              Y() && !e.signal.aborted && (await s(lt(f), e.signal));
            }
          })()
            .catch(() => {
              Y() && q(!0);
            })
            .finally(() => {
              ((_.current = null), U.current && fe(!1));
            }));
      }),
      (t[101] = n),
      (t[102] = r),
      (t[103] = f),
      (t[104] = Y),
      (t[105] = s),
      (t[106] = H),
      (t[107] = m),
      (t[108] = u),
      (t[109] = i),
      (t[110] = ft))
    : (ft = t[110]);
  let ht;
  t[111] !== Y || t[112] !== Xe
    ? ((ht = () => {
        Xe()
          .then(() => {
            Y() && (q(!1), M(null));
          })
          .catch(() => {
            Y() && q(!0);
          });
      }),
      (t[111] = Y),
      (t[112] = Xe),
      (t[113] = ht))
    : (ht = t[113]);
  let gt;
  t[114] !== Je ||
  t[115] !== h ||
  t[116] !== X ||
  t[117] !== c ||
  t[118] !== H ||
  t[119] !== nt ||
  t[120] !== rt ||
  t[121] !== ot ||
  t[122] !== st ||
  t[123] !== ct ||
  t[124] !== ut ||
  t[125] !== ft ||
  t[126] !== ht
    ? ((gt = (0, Ut.jsx)(Ct, {
        apps: Je,
        enabled: nt,
        onManage: c,
        category: h,
        onCategoryChange: g,
        error: rt,
        isContinuing: ot,
        isLoading: st,
        isRefreshing: X,
        pendingAppId: H,
        onClose: ct,
        onConnect: ut,
        onContinue: ft,
        onRetry: ht,
      })),
      (t[114] = Je),
      (t[115] = h),
      (t[116] = X),
      (t[117] = c),
      (t[118] = H),
      (t[119] = nt),
      (t[120] = rt),
      (t[121] = ot),
      (t[122] = st),
      (t[123] = ct),
      (t[124] = ut),
      (t[125] = ft),
      (t[126] = ht),
      (t[127] = gt))
    : (gt = t[127]);
  let _t;
  t[128] !== Ze ||
  t[129] !== I ||
  t[130] !== L ||
  t[131] !== r ||
  t[132] !== Y ||
  t[133] !== P ||
  t[134] !== Xe
    ? ((_t =
        P == null
          ? null
          : (0, Ut.jsx)(Ze, {
              app: P.app ?? null,
              connectorId: P.connectorId,
              hostId: r,
              isReconnecting: P?.linkId != null,
              reauthLinkId: P?.linkId,
              beforeConnect: async () => Y(),
              onOpenChange: (e) => {
                e || oe(null);
              },
              onOAuthStarted: (e) => {
                let t = L(e);
                if (P != null && t != null) {
                  let n = new AbortController();
                  ((W.current = n),
                    n.signal.addEventListener(
                      `abort`,
                      () => I({ oauthState: t }),
                      { once: !0 },
                    ),
                    re({
                      sourceId: P.sourceId,
                      appId: e.app.id,
                      oauthState: t,
                    }));
                }
              },
              onConnectFailed: () => {
                Y() && M(P?.sourceId ?? null);
              },
              onConnected: async () => {
                if (Y())
                  try {
                    let e = await Xe(P?.sourceId);
                    Y() && M(e === `connected` ? null : (P?.sourceId ?? null));
                  } catch {
                    Y() && M(P?.sourceId ?? null);
                  }
              },
            })),
      (t[128] = Ze),
      (t[129] = I),
      (t[130] = L),
      (t[131] = r),
      (t[132] = Y),
      (t[133] = P),
      (t[134] = Xe),
      (t[135] = _t))
    : (_t = t[135]);
  let vt;
  return (
    t[136] !== gt || t[137] !== _t
      ? ((vt = (0, Ut.jsxs)(Ut.Fragment, { children: [et, gt, _t] })),
        (t[136] = gt),
        (t[137] = _t),
        (t[138] = vt))
      : (vt = t[138]),
    vt
  );
}
function zt(e) {
  return e != null;
}
function Bt(e) {
  if (e instanceof G && e.status === 404) return null;
  throw e;
}
var Vt, $, Ht, Ut;
function Wt() {
  return (Wt = e(() => {
    ((Vt = ve()),
      xe(),
      H(),
      ($ = F()),
      (Ht = O()),
      w(),
      We(),
      ot(),
      qe(),
      Ke(),
      nt(),
      Me(),
      n(),
      K(),
      r(),
      et(),
      Ee(),
      Ae(),
      i(),
      P(),
      A(),
      o(),
      b(),
      Ge(),
      f(),
      I(),
      W(),
      ft(),
      ht(),
      Mt(),
      Lt(),
      (Ut = B()));
  }))();
}
function Gt(e) {
  let t = (0, Kt.c)(37),
    {
      accountId: n,
      userId: r,
      hostId: i,
      onClose: a,
      workspaceRoots: o,
      project: s,
    } = e,
    l = pe(d),
    u = ee(),
    { userId: f } = c(),
    p = Te(V),
    m = Te(De),
    g;
  t[0] === l
    ? (g = t[1])
    : ((g = () => {
        D(l, Gt);
      }),
      (t[0] = l),
      (t[1] = g));
  let _ = (0, qt.useEffectEvent)(g),
    v;
  t[2] !== n ||
  t[3] !== _ ||
  t[4] !== p ||
  t[5] !== f ||
  t[6] !== r ||
  t[7] !== m.status
    ? ((v = () => {
        (p !== n || f !== r || m.status !== `allowed`) && _();
      }),
      (t[2] = n),
      (t[3] = _),
      (t[4] = p),
      (t[5] = f),
      (t[6] = r),
      (t[7] = m.status),
      (t[8] = v))
    : (v = t[8]);
  let y;
  if (
    (t[9] !== n ||
    t[10] !== p ||
    t[11] !== f ||
    t[12] !== r ||
    t[13] !== m.status
      ? ((y = [p, f, n, r, m.status]),
        (t[9] = n),
        (t[10] = p),
        (t[11] = f),
        (t[12] = r),
        (t[13] = m.status),
        (t[14] = y))
      : (y = t[14]),
    (0, qt.useEffect)(v, y),
    p !== n || f !== r || m.status !== `allowed`)
  )
    return null;
  let b = `${n}:${r}:${i}`,
    x;
  t[15] === o ? (x = t[16]) : ((x = o ?? []), (t[15] = o), (t[16] = x));
  let S;
  t[17] !== a || t[18] !== l
    ? ((S = () => {
        (a(), l.get(be).navigate(`/settings/personalization`));
      }),
      (t[17] = a),
      (t[18] = l),
      (t[19] = S))
    : (S = t[19]);
  let C;
  t[20] !== n ||
  t[21] !== i ||
  t[22] !== u ||
  t[23] !== a ||
  t[24] !== s ||
  t[25] !== l ||
  t[26] !== r
    ? ((C = async (e, t) => {
        let o = () =>
          !t.aborted &&
          l.get(V) === n &&
          l.get(z).userId === r &&
          l.get(De).status === `allowed`;
        if (!o()) return;
        if (it(i)) {
          let n = await l.query.getOrFetch(Je);
          if (!o()) return;
          let r = ut(n),
            i = Oe(),
            s = l.get(be).prepareNavigation(L(i));
          if (s == null || (await s(), !o())) return;
          let c = await Ne(l, {
            conversationId: i,
            conversationOrigin: `tpp`,
            prompt: e,
            model: r.slug,
            thinkingEffort: r.thinkingEffort,
            requireDispatchAcceptance: !0,
            startupSignal: t,
            isSubmissionCurrent: o,
          });
          if (!o()) return;
          if (c == null) throw Error(`Writing style sample was not accepted`);
          a();
          return;
        }
        let c = i === h;
        if (c && !l.get(Le))
          throw Error(`Writing style cloud execution is unavailable`);
        if (!c && i !== `local` && s?.type !== `remote`) {
          l.get(j).danger(
            u.formatMessage({
              id: `writingStyle.remoteProjectRequired`,
              defaultMessage: `Close this dialog and select a project on the remote host to start Writing style`,
              description: `Actionable error when starting a Writing style sample on an SSH host without a selected remote project`,
            }),
            {
              errorAnalytics: { toastId: `writingStyle.remoteProjectRequired` },
            },
          );
          return;
        }
        Xe(l, {
          activeProject: c ? null : Pe(s ?? null),
          codexAppMode: c ? `codex` : void 0,
          prefillPrompt: e,
          prefillComposerMode: `local`,
          prefillCloudThreadPrototype: c,
          startInSidebar: !0,
          onNavigate: () => {
            (Ze(l, `work`), a());
          },
        });
      }),
      (t[20] = n),
      (t[21] = i),
      (t[22] = u),
      (t[23] = a),
      (t[24] = s),
      (t[25] = l),
      (t[26] = r),
      (t[27] = C))
    : (C = t[27]);
  let w;
  return (
    t[28] !== n ||
    t[29] !== i ||
    t[30] !== a ||
    t[31] !== b ||
    t[32] !== x ||
    t[33] !== S ||
    t[34] !== C ||
    t[35] !== r
      ? ((w = (0, Jt.jsx)(
          Rt,
          {
            accountId: n,
            hostId: i,
            userId: r,
            workspaceRoots: x,
            onClose: a,
            onManage: S,
            onContinue: C,
          },
          b,
        )),
        (t[28] = n),
        (t[29] = i),
        (t[30] = a),
        (t[31] = b),
        (t[32] = x),
        (t[33] = S),
        (t[34] = C),
        (t[35] = r),
        (t[36] = w))
      : (w = t[36]),
    w
  );
}
var Kt, qt, Jt;
function Yt() {
  return (Yt = e(() => {
    ((Kt = ve()),
      H(),
      Ce(),
      (qt = F()),
      w(),
      ge(),
      Ke(),
      n(),
      K(),
      r(),
      E(),
      Ue(),
      m(),
      ze(),
      q(),
      Y(),
      X(),
      _(),
      k(),
      ke(),
      Re(),
      b(),
      ue(),
      Wt(),
      (Jt = B()));
  }))();
}
Yt();
export { Gt as AccountWritingStyleDialog };
//# sourceMappingURL=account-dialog-fb6e600a38ed.js.map
