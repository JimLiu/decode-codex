import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ct as n,
  Abt as r,
  Am as i,
  Apt as a,
  B2 as o,
  B7t as s,
  BGt as c,
  Czt as l,
  Dit as u,
  Ein as d,
  Eit as f,
  GJt as p,
  Gjt as m,
  HMt as h,
  Hcn as g,
  I4 as _,
  JJt as v,
  K4 as y,
  KF as b,
  KJt as x,
  LE as S,
  Lbt as C,
  Ldn as w,
  ME as T,
  MKt as E,
  Mdt as D,
  Nin as O,
  Npt as k,
  Oin as A,
  PE as j,
  Pbt as M,
  Q7 as N,
  QT as P,
  Qct as F,
  RE as I,
  Rin as ee,
  Sin as L,
  TTt as R,
  Ucn as z,
  V2 as B,
  V4 as te,
  WF as V,
  WMt as ne,
  Wjt as H,
  X4 as re,
  XT as U,
  Y5t as W,
  Z7 as ie,
  ZRt as G,
  _7t as ae,
  _B as oe,
  _Yt as se,
  aC as ce,
  cC as le,
  cD as ue,
  cfn as de,
  cot as fe,
  d7t as pe,
  dYt as me,
  eln as he,
  f7t as K,
  g7t as ge,
  gYt as _e,
  gsn as ve,
  h7 as ye,
  i7t as be,
  iC as xe,
  iD as Se,
  jbt as Ce,
  jjt as we,
  jm as Te,
  kAt as Ee,
  kjt as De,
  kpt as Oe,
  lot as ke,
  m7t as Ae,
  n7t as je,
  nzt as Me,
  oC as q,
  olt as Ne,
  pC as Pe,
  qJt as Fe,
  qin as Ie,
  sfn as J,
  slt as Le,
  uYt as Re,
  udn as ze,
  vB as Be,
  vtt as Ve,
  vw as He,
  wdt as Ue,
  x6 as We,
  xzt as Ge,
  y7t as Ke,
  yTt as qe,
  yw as Je,
  z8 as Ye,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as Xe,
  CJ as Ze,
  G2t as Qe,
  GFn as Y,
  KFn as $e,
  Mqt as et,
  Uln as tt,
  Uz as nt,
  Vln as rt,
  Wz as it,
  XFt as at,
  YFt as ot,
  a9 as st,
  bX as ct,
  eyn as lt,
  jqt as ut,
  mX as dt,
  nyn as ft,
  pX as pt,
  q2t as mt,
  qFn as ht,
  rIt as gt,
  s9 as _t,
  tyn as vt,
  wJ as yt,
  yX as bt,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as xt,
  c as St,
  l as Ct,
  o as wt,
  s as Tt,
} from "./appgen-sites-query-f0db8de26ce5.js";
import { n as Et, t as Dt } from "./appgen-disabled-tooltip-538c69e7dfcf.js";
import { n as Ot, r as kt } from "./start-appgen-conversation-e7214e9e701c.js";
import { a as At, i as jt } from "./query-195e5fe6f74b.js";
import { r as Mt, t as Nt } from "./appgen-automations-state-ff9ef18eefe9.js";
import { n as Pt, t as Ft } from "./page-header-button-8eeebfda4589.js";
import { n as It, t as Lt } from "./space-search-empty-state-77f998224171.js";
import { n as Rt, t as zt } from "./Curve-86ac28f14ca0.js";
import {
  a as Bt,
  i as Vt,
  n as Ht,
  o as Ut,
} from "./appgen-access-state-messages-920398196ae0.js";
import { l as Wt, s as Gt } from "./layout-f97ffcdd5294.js";
import { n as Kt, t as qt } from "./open-appgen-share-dialog-176bb438259c.js";
import { n as Jt, t as Yt } from "./appgen-view-controls-aa88aa43d8bb.js";
import { n as Xt, t as Zt } from "./appgen-view-mode-7dc1533a0127.js";
var Qt, $t;
function en() {
  return (en = e(() => {
    (K(),
      ze(),
      x(),
      oe(),
      At(),
      (Qt = w().int().positive().catch(5)),
      ($t = s(p, (e, { scope: t }) => {
        let n = new Map(),
          r = new Map(),
          i = null,
          a = !1;
        function o() {
          if (a || r.size === 0) return;
          let n = Qt.parse(
              t.get(Be, `821253728`)?.get(`traffic_graph_batch_size`, 5),
            ),
            i = [...r]
              .sort(([e], [t]) =>
                e.compareDocumentPosition(t) ===
                Node.DOCUMENT_POSITION_FOLLOWING
                  ? -1
                  : 1,
              )
              .slice(0, n);
          a = !0;
          for (let [e] of i) r.delete(e);
          Promise.allSettled(
            i.map(([, n]) =>
              t.query.fetch(jt, {
                includeRequestBreakdown: !1,
                granularity: `daily`,
                projectId: n,
                range: e,
              }),
            ),
          ).then(() => {
            ((a = !1), o());
          });
        }
        return {
          observe(e, t) {
            return (
              (i ??= new IntersectionObserver((e) => {
                for (let t of e) {
                  let e = n.get(t.target);
                  e != null &&
                    (t.isIntersecting
                      ? r.set(t.target, e)
                      : r.delete(t.target));
                }
                o();
              })),
              n.set(e, t),
              i.observe(e),
              () => {
                (n.delete(e),
                  r.delete(e),
                  i?.unobserve(e),
                  n.size === 0 && (i?.disconnect(), (i = null)));
              }
            );
          },
        };
      })));
  }))();
}
function tn(e) {
  let t = (0, on.c)(36),
    { onNavigateToSite: n, projectId: i, projectTitle: o } = e,
    s = Ae(p),
    c = ee(),
    u = be(),
    d = (0, sn.useId)(),
    f = ge($t, `30d`),
    m;
  t[0] === i
    ? (m = t[1])
    : ((m = {
        includeRequestBreakdown: !1,
        granularity: `daily`,
        projectId: i,
        range: `30d`,
      }),
      (t[0] = i),
      (t[1] = m));
  let h;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = { enabled: !1 }), (t[2] = h))
    : (h = t[2]);
  let { data: g, isError: _ } = ae(jt, m, h),
    v;
  if (g != null) {
    let e;
    t[3] === g
      ? (e = t[4])
      : ((e = (0, X.jsx)(`span`, {
          className: `block min-h-0 w-full flex-1`,
          children: (0, X.jsx)(nn, { overview: g }),
        })),
        (t[3] = g),
        (t[4] = e));
    let n = g.summary.pageViews,
      r;
    t[5] !== c || t[6] !== g.summary.pageViews
      ? ((r = c.formatNumber(g.summary.pageViews, {
          notation: `compact`,
          maximumFractionDigits: 1,
        })),
        (t[5] = c),
        (t[6] = g.summary.pageViews),
        (t[7] = r))
      : (r = t[7]);
    let i;
    t[8] !== g.summary.pageViews || t[9] !== r
      ? ((i = (0, X.jsx)(O, {
          id: `appgenPage.traffic.viewsTotal`,
          defaultMessage: `{count, plural, one {{views} View} other {{views} Views}}`,
          description: `Small label below a site's graph showing its total page views over the last 30 days. count is the numeric total used for pluralization; views is the same total formatted as a compact localized number, such as 1.2K.`,
          values: { count: n, views: r },
        })),
        (t[8] = g.summary.pageViews),
        (t[9] = r),
        (t[10] = i))
      : (i = t[10]);
    let a;
    t[11] !== i || t[12] !== d
      ? ((a = (0, X.jsx)(`span`, {
          id: d,
          className: `w-full shrink-0 truncate text-start text-xs leading-4 text-secondary tabular-nums select-none`,
          children: i,
        })),
        (t[11] = i),
        (t[12] = d),
        (t[13] = a))
      : (a = t[13]);
    let o;
    (t[14] !== e || t[15] !== a
      ? ((o = (0, X.jsxs)(X.Fragment, { children: [e, a] })),
        (t[14] = e),
        (t[15] = a),
        (t[16] = o))
      : (o = t[16]),
      (v = o));
  } else if (_) {
    let e;
    (t[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(`span`, {
          className: `sr-only`,
          children: (0, X.jsx)(O, {
            id: `appgenAnalytics.overview.error`,
            defaultMessage: `Unable to load analytics`,
            description: `Error shown when the site analytics overview cannot load`,
          }),
        })),
        (t[17] = e))
      : (e = t[17]),
      (v = e));
  } else {
    let e;
    (t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)($e, { lines: 1, size: `sm` })), (t[18] = e))
      : (e = t[18]),
      (v = e));
  }
  let y;
  t[19] !== i || t[20] !== f
    ? ((y = (e) => (e == null ? void 0 : f.observe(e, i))),
      (t[19] = i),
      (t[20] = f),
      (t[21] = y))
    : (y = t[21]);
  let b = g == null ? void 0 : d,
    x;
  t[22] !== c || t[23] !== o
    ? ((x = c.formatMessage(
        {
          id: `appgenPage.traffic.openAnalytics`,
          defaultMessage: `Open analytics for {siteTitle}: page views over the past 30 days`,
          description: `Accessible button label for a site owner's graph showing daily page views over the last 30 days. The siteTitle placeholder is the user-provided website title. Selecting the graph opens that site's analytics page.`,
        },
        { siteTitle: o },
      )),
      (t[22] = c),
      (t[23] = o),
      (t[24] = x))
    : (x = t[24]);
  let S;
  t[25] !== u || t[26] !== n || t[27] !== i || t[28] !== s
    ? ((S = () => {
        (a(s, {
          action: Ge.CODEX_APPGEN_INTERACTION_ACTION_ANALYTICS_OPENED,
          projectId: i,
          source: l.CODEX_APPGEN_INTERACTION_SOURCE_SITES,
        }),
          (n ?? u)(r(i)));
      }),
      (t[25] = u),
      (t[26] = n),
      (t[27] = i),
      (t[28] = s),
      (t[29] = S))
    : (S = t[29]);
  let C;
  return (
    t[30] !== v || t[31] !== y || t[32] !== b || t[33] !== x || t[34] !== S
      ? ((C = (0, X.jsx)(`button`, {
          ref: y,
          className: `pointer-events-auto relative z-10 flex h-14 w-24 shrink-0 cursor-interaction flex-col justify-center gap-1 rounded-md border border-transparent p-1 hover:border-strong focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [@container_(max-width:520px)]:hidden [@container_(max-width:720px)]:w-16`,
          "aria-describedby": b,
          "aria-label": x,
          type: `button`,
          onClick: S,
          children: v,
        })),
        (t[30] = v),
        (t[31] = y),
        (t[32] = b),
        (t[33] = x),
        (t[34] = S),
        (t[35] = C))
      : (C = t[35]),
    C
  );
}
function nn(e) {
  let t = (0, on.c)(24),
    { overview: n } = e,
    r = (0, sn.useId)(),
    i;
  if (t[0] !== n.endTimeMs || t[1] !== n.startTimeMs || t[2] !== n.traffic) {
    let e;
    t[4] !== n.endTimeMs || t[5] !== n.startTimeMs
      ? ((e = (e) => {
          let { timestampMs: t } = e;
          return t >= n.startTimeMs && t < n.endTimeMs;
        }),
        (t[4] = n.endTimeMs),
        (t[5] = n.startTimeMs),
        (t[6] = e))
      : (e = t[6]);
    let r = n.traffic.filter(e).toSorted(an),
      a = Math.max(1, ...r.map(rn)),
      o;
    (t[7] !== a || t[8] !== n.endTimeMs || t[9] !== n.startTimeMs
      ? ((o = (e) => {
          let { timestampMs: t, pageViews: r } = e;
          return {
            x:
              1 +
              (94 * (t - n.startTimeMs)) /
                (n.endTimeMs - n.startTimeMs - 864e5),
            y: 38 - (36 * r) / a,
          };
        }),
        (t[7] = a),
        (t[8] = n.endTimeMs),
        (t[9] = n.startTimeMs),
        (t[10] = o))
      : (o = t[10]),
      (i = r.map(o)),
      (t[0] = n.endTimeMs),
      (t[1] = n.startTimeMs),
      (t[2] = n.traffic),
      (t[3] = i));
  } else i = t[3];
  let a = i,
    o = `${r}-views`,
    s,
    c;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, X.jsx)(`stop`, {
        offset: `0`,
        stopColor: `var(--color-purple)`,
        stopOpacity: 0.2,
      })),
      (c = (0, X.jsx)(`stop`, {
        offset: `1`,
        stopColor: `var(--color-purple)`,
        stopOpacity: 0,
      })),
      (t[11] = s),
      (t[12] = c))
    : ((s = t[11]), (c = t[12]));
  let l;
  t[13] === o
    ? (l = t[14])
    : ((l = (0, X.jsx)(`defs`, {
        children: (0, X.jsxs)(`linearGradient`, {
          id: o,
          x1: `0`,
          x2: `0`,
          y1: `0`,
          y2: `1`,
          children: [s, c],
        }),
      })),
      (t[13] = o),
      (t[14] = l));
  let u = `url(#${r}-views)`,
    d;
  t[15] !== a || t[16] !== u
    ? ((d = (0, X.jsx)(zt, {
        baseLine: 38,
        fill: u,
        points: a,
        type: `monotoneX`,
      })),
      (t[15] = a),
      (t[16] = u),
      (t[17] = d))
    : (d = t[17]);
  let f;
  t[18] === a
    ? (f = t[19])
    : ((f = (0, X.jsx)(zt, {
        fill: `none`,
        points: a,
        stroke: `var(--color-purple)`,
        strokeLinecap: `round`,
        strokeLinejoin: `round`,
        strokeWidth: 2,
        type: `monotoneX`,
      })),
      (t[18] = a),
      (t[19] = f));
  let p;
  return (
    t[20] !== l || t[21] !== d || t[22] !== f
      ? ((p = (0, X.jsxs)(`svg`, {
          className: `size-full`,
          "aria-hidden": !0,
          focusable: `false`,
          preserveAspectRatio: `none`,
          viewBox: `0 0 96 40`,
          children: [l, d, f],
        })),
        (t[20] = l),
        (t[21] = d),
        (t[22] = f),
        (t[23] = p))
      : (p = t[23]),
    p
  );
}
function rn(e) {
  let { pageViews: t } = e;
  return t;
}
function an(e, t) {
  return e.timestampMs - t.timestampMs;
}
var on, sn, X;
function cn() {
  return (cn = e(() => {
    ((on = J()),
      K(),
      (sn = de()),
      A(),
      W(),
      Rt(),
      ht(),
      x(),
      Oe(),
      C(),
      At(),
      en(),
      (X = he()));
  }))();
}
function ln(e) {
  let t = (0, dn.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ className: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = g(`min-w-36 justify-end empty:hidden`, n)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, Z.jsx)(Gt, { className: i, ...r })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function un(e) {
  let t = (0, dn.c)(96),
    {
      children: n,
      canEdit: o,
      canManage: s,
      disabled: f,
      disabledBy: m,
      hasAutomations: h,
      initialIsOwner: g,
      liveUrl: v,
      onEdit: b,
      onNavigateToSite: x,
      projectId: C,
      projectTitle: w,
      surface: E,
      unpublished: D,
      viewMode: k,
    } = e,
    A = o === void 0 || o,
    j = s === void 0 || s,
    N = f !== void 0 && f,
    P = h !== void 0 && h,
    I = D !== void 0 && D,
    L = Ae(p),
    R = ee(),
    z = be(),
    B = ne(`262557526`),
    V = E === `sites` && k === `grid`,
    H;
  t[0] !== C || t[1] !== L || t[2] !== E
    ? ((H = (e) => {
        a(L, {
          action: e,
          projectId: C,
          source:
            E === `sites`
              ? l.CODEX_APPGEN_INTERACTION_SOURCE_SITES
              : l.CODEX_APPGEN_INTERACTION_SOURCE_LIBRARY,
        });
      }),
      (t[0] = C),
      (t[1] = L),
      (t[2] = E),
      (t[3] = H))
    : (H = t[3]);
  let W = H,
    ie;
  t[4] !== W || t[5] !== b
    ? ((ie = () => {
        (W(Ge.CODEX_APPGEN_INTERACTION_ACTION_EDIT_WITH_CHAT_CLICKED),
          b(`edit`));
      }),
      (t[4] = W),
      (t[5] = b),
      (t[6] = ie))
    : (ie = t[6]);
  let G = ie,
    ae;
  t[7] === b
    ? (ae = t[8])
    : ((ae = () => {
        b(`publish`);
      }),
      (t[7] = b),
      (t[8] = ae));
  let oe = ae,
    se;
  t[9] !== g || t[10] !== C || t[11] !== w || t[12] !== L || t[13] !== E
    ? ((se = () => {
        Kt(L, C, {
          initialIsOwner: g,
          initialProjectTitle: w,
          source:
            E === `library`
              ? c.CODEX_SITES_SHARING_SOURCE_LIBRARY
              : c.CODEX_SITES_SHARING_SOURCE_SITES,
        });
      }),
      (t[9] = g),
      (t[10] = C),
      (t[11] = w),
      (t[12] = L),
      (t[13] = E),
      (t[14] = se))
    : (se = t[14]);
  let ce = se,
    ue;
  t[15] !== W || t[16] !== z || t[17] !== x || t[18] !== C
    ? ((ue = () => {
        (W(Ge.CODEX_APPGEN_INTERACTION_ACTION_SETTINGS_OPENED), (x ?? z)(M(C)));
      }),
      (t[15] = W),
      (t[16] = z),
      (t[17] = x),
      (t[18] = C),
      (t[19] = ue))
    : (ue = t[19]);
  let de = ue,
    pe;
  t[20] !== R || t[21] !== w
    ? ((pe = R.formatMessage(
        {
          id: `appgenPage.actions.more`,
          defaultMessage: `More actions for {siteTitle}`,
          description: `Accessible label for opening the actions menu for a site`,
        },
        { siteTitle: w },
      )),
      (t[20] = R),
      (t[21] = w),
      (t[22] = pe))
    : (pe = t[22]);
  let me = pe,
    he;
  t[23] !== N || t[24] !== m
    ? ((he = N ? (0, Z.jsx)(Dt, { disabledBy: m }) : null),
      (t[23] = N),
      (t[24] = m),
      (t[25] = he))
    : (he = t[25]);
  let K = he,
    ge;
  t[26] === R
    ? (ge = t[27])
    : ((ge = R.formatMessage({
        id: `appgenPage.publish.ownerRequired`,
        defaultMessage: `Only the owner can publish the first version`,
        description: `Tooltip explaining why only the owner can publish a Site`,
      })),
      (t[26] = R),
      (t[27] = ge));
  let _e = ge,
    Se;
  t[28] !== j || t[29] !== R || t[30] !== _e || t[31] !== I
    ? ((Se =
        I && !j
          ? (0, Z.jsx)(U, {
              tooltipContent: _e,
              children: (0, Z.jsx)(`span`, {
                "aria-disabled": `true`,
                "aria-label": R.formatMessage({
                  id: `appgenPage.publish.label`,
                  defaultMessage: `Publish`,
                  description: `Button label for publishing an unpublished Site`,
                }),
                className: `inline-flex [@container_(max-width:520px)]:hidden`,
                role: `button`,
                tabIndex: 0,
                children: (0, Z.jsxs)(ve, {
                  "aria-hidden": `true`,
                  "aria-label": R.formatMessage({
                    id: `appgenPage.publish.label`,
                    defaultMessage: `Publish`,
                    description: `Button label for publishing an unpublished Site`,
                  }),
                  className: `[@container_(max-width:720px)]:aspect-square [@container_(max-width:720px)]:!px-0`,
                  color: `secondary`,
                  variant: `solid`,
                  pill: !0,
                  iconSize: `sm`,
                  disabled: !0,
                  size: `lg`,
                  children: [
                    (0, Z.jsx)(S, {
                      className: `hidden [@container_(max-width:720px)]:block`,
                      asset: Ne,
                      "aria-hidden": !0,
                    }),
                    (0, Z.jsx)(`span`, {
                      className: `[@container_(max-width:720px)]:hidden`,
                      children: (0, Z.jsx)(O, {
                        id: `appgenPage.publish.label`,
                        defaultMessage: `Publish`,
                        description: `Button label for publishing an unpublished Site`,
                      }),
                    }),
                  ],
                }),
              }),
            })
          : null),
      (t[28] = j),
      (t[29] = R),
      (t[30] = _e),
      (t[31] = I),
      (t[32] = Se))
    : (Se = t[32]);
  let we = Se,
    Te = N && m === `openai`,
    Ee;
  t[33] === K
    ? (Ee = t[34])
    : ((Ee =
        K ??
        (0, Z.jsx)(O, {
          id: `appgenPage.edit.tooltip`,
          defaultMessage: `Edit`,
          description: `Tooltip for starting a new conversation to edit a site`,
        })),
      (t[33] = K),
      (t[34] = Ee));
  let De;
  t[35] !== R || t[36] !== w
    ? ((De = R.formatMessage(
        {
          id: `appgenPage.edit`,
          defaultMessage: `Edit {siteTitle}`,
          description: `Accessible label for starting a new conversation to edit a site from the sites list`,
        },
        { siteTitle: w },
      )),
      (t[35] = R),
      (t[36] = w),
      (t[37] = De))
    : (De = t[37]);
  let Oe = k === `grid` ? `ghost` : `ghostTertiary`,
    ke = k === `grid` ? `full` : void 0,
    je = k === `grid` ? `iconCircle` : `composer`,
    Me;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = (0, Z.jsx)(S, { asset: u, "aria-hidden": !0 })), (t[38] = Me))
    : (Me = t[38]);
  let Pe;
  t[39] !== N ||
  t[40] !== G ||
  t[41] !== De ||
  t[42] !== Oe ||
  t[43] !== ke ||
  t[44] !== je
    ? ((Pe = (0, Z.jsx)(T, {
        "aria-label": De,
        color: Oe,
        disabled: N,
        radius: ke,
        size: je,
        uniform: !0,
        onClick: G,
        children: Me,
      })),
      (t[39] = N),
      (t[40] = G),
      (t[41] = De),
      (t[42] = Oe),
      (t[43] = ke),
      (t[44] = je),
      (t[45] = Pe))
    : (Pe = t[45]);
  let Fe;
  t[46] !== Te || t[47] !== Ee || t[48] !== Pe
    ? ((Fe = (0, Z.jsx)(U, {
        interactive: Te,
        tooltipContent: Ee,
        children: Pe,
      })),
      (t[46] = Te),
      (t[47] = Ee),
      (t[48] = Pe),
      (t[49] = Fe))
    : (Fe = t[49]);
  let Ie = Fe,
    J,
    Le;
  if (
    t[50] !== B ||
    t[51] !== A ||
    t[52] !== j ||
    t[53] !== N ||
    t[54] !== m ||
    t[55] !== K ||
    t[56] !== Ie ||
    t[57] !== G ||
    t[58] !== de ||
    t[59] !== oe ||
    t[60] !== ce ||
    t[61] !== P ||
    t[62] !== R ||
    t[63] !== V ||
    t[64] !== v ||
    t[65] !== W ||
    t[66] !== me ||
    t[67] !== z ||
    t[68] !== x ||
    t[69] !== C ||
    t[70] !== w ||
    t[71] !== we ||
    t[72] !== E ||
    t[73] !== I ||
    t[74] !== k
  ) {
    if (((J = []), V && v != null)) {
      let e;
      (t[77] === v
        ? (e = t[78])
        : ((e = () => {
            ft({
              href: v,
              initiator: `sites_library`,
              openTarget: `external-browser`,
              disposition: `new-tab`,
            });
          }),
          (t[77] = v),
          (t[78] = e)),
        J.push({
          id: `appgenPage.openSite.label`,
          message: d({
            id: `appgenPage.openSite.label`,
            defaultMessage: `Open site`,
            description: `Menu item for opening a published Site in a new external browser tab`,
          }),
          icon: re,
          onSelect: e,
        }));
    }
    if (
      (I &&
        J.push({
          id: `appgenPage.publish.label`,
          message: d({
            id: `appgenPage.publish.label`,
            defaultMessage: `Publish`,
            description: `Button label for publishing an unpublished Site`,
          }),
          icon: te,
          onSelect: j ? oe : void 0,
          enabled: j,
          tooltipMessage: j
            ? void 0
            : d({
                id: `appgenPage.publish.ownerRequired`,
                defaultMessage: `Only the owner can publish the first version`,
                description: `Tooltip explaining why only the owner can publish a Site`,
              }),
        }),
      j &&
        (I || E === `sites`) &&
        J.push({
          id: `appgenPage.share.label`,
          message: d({
            id: `appgenPage.share.label`,
            defaultMessage: `Share`,
            description: `Button label for opening site sharing settings`,
          }),
          icon: y,
          onSelect: ce,
        }),
      A &&
        J.push({
          id: `appgenPage.edit.label`,
          message: d({
            id: `appgenPage.edit.label`,
            defaultMessage: `Edit`,
            description: `Menu item for starting a new conversation to edit a site`,
          }),
          icon: ye,
          onSelect: G,
        }),
      P)
    ) {
      let e;
      (t[79] !== z || t[80] !== x || t[81] !== C
        ? ((e = () => void (x ?? z)(Ce(C))),
          (t[79] = z),
          (t[80] = x),
          (t[81] = C),
          (t[82] = e))
        : (e = t[82]),
        J.push({
          id: `appgenPage.schedules.label`,
          message: d({
            id: `appgenPage.schedules.label`,
            defaultMessage: `Schedules`,
            description: `Menu item for viewing a Site's existing schedules`,
          }),
          icon: We,
          onSelect: e,
        }));
    }
    if (j && B) {
      let e;
      (t[83] !== W || t[84] !== z || t[85] !== x || t[86] !== C
        ? ((e = () => {
            (W(Ge.CODEX_APPGEN_INTERACTION_ACTION_ANALYTICS_OPENED),
              (x ?? z)(r(C)));
          }),
          (t[83] = W),
          (t[84] = z),
          (t[85] = x),
          (t[86] = C),
          (t[87] = e))
        : (e = t[87]),
        J.push({
          id: `appgenPage.analytics.label`,
          message: d({
            id: `appgenPage.analytics.label`,
            defaultMessage: `Analytics`,
            description: `Menu item for opening site analytics`,
          }),
          icon: _,
          onSelect: e,
        }));
    }
    j &&
      J.push({
        id: `appgenPage.settings.label`,
        message: d({
          id: `appgenPage.settings.label`,
          defaultMessage: `Settings`,
          description: `Menu item for opening site settings`,
        }),
        icon: Ye,
        onSelect: de,
      });
    let e = j && (B || I),
      n = () =>
        N
          ? (0, Z.jsx)(i, {
              disabled: !0,
              label: me,
              pill: E === `sites` || k === `grid`,
              size: E === `sites` || k === `grid` ? `lg` : `md`,
            })
          : (0, Z.jsx)(q, {
              align: `end`,
              contentWidth: `menu`,
              triggerButton: (0, Z.jsx)(i, {
                label: me,
                pill: E === `sites` || k === `grid`,
                size: E === `sites` || k === `grid` ? `lg` : `md`,
              }),
              children: J.map((e) =>
                (0, Z.jsx)(
                  le.Item,
                  {
                    leftIcon:
                      typeof e.icon == `function`
                        ? (0, fn.createElement)(e.icon)
                        : void 0,
                    disabled: e.enabled === !1,
                    focusableWhenDisabled: e.enabled === !1,
                    tooltipText: e.tooltipMessage
                      ? R.formatMessage(e.tooltipMessage)
                      : void 0,
                    onSelect: e.onSelect,
                    children: (0, Z.jsx)(O, { ...e.message }),
                  },
                  e.id,
                ),
              ),
            });
    ((Le = (() => {
      let t = n(),
        r = (0, Z.jsx)(ve, {
          "aria-label": R.formatMessage(
            {
              id: `appgenPage.publish`,
              defaultMessage: `Publish {siteTitle}`,
              description: `Accessible label for publishing an unpublished Site from the Sites list`,
            },
            { siteTitle: w },
          ),
          color: `primary`,
          variant: `solid`,
          size: `lg`,
          pill: !0,
          disabled: N,
          onClick: oe,
          children: (0, Z.jsx)(`span`, {
            className: `text-sm`,
            children: (0, Z.jsx)(O, {
              id: `appgenPage.publish.label`,
              defaultMessage: `Publish`,
              description: `Button label for publishing an unpublished Site`,
            }),
          }),
        });
      if (V)
        return (0, Z.jsx)(Z.Fragment, {
          children: A || v != null || P ? t : null,
        });
      if (E === `sites`)
        return (0, Z.jsxs)(ln, {
          children: [
            A && I && j ? r : A && we,
            v != null && !N
              ? (0, Z.jsx)(ve, {
                  color: `secondary`,
                  variant: `ghost`,
                  pill: !0,
                  size: `lg`,
                  iconSize: `sm`,
                  uniform: !0,
                  "aria-label": R.formatMessage(
                    {
                      id: `appgenPage.openInNewTab`,
                      defaultMessage: `Open {siteTitle} in a new tab`,
                      description: `Accessible label for opening a published Site in a new external browser tab from the Sites list`,
                    },
                    { siteTitle: w },
                  ),
                  onClick: (e) => {
                    (e.stopPropagation(),
                      vt({
                        event: e,
                        href: v,
                        initiator: `sites_library`,
                        openTarget: `external-browser`,
                        disposition: `new-tab`,
                      }));
                  },
                  children: (0, Z.jsx)(re, {}),
                })
              : null,
            A ? t : null,
          ],
        });
      if (!j) {
        let e = (0, Z.jsxs)(Z.Fragment, { children: [we, Ie] });
        return k === `grid` ? e : (0, Z.jsx)(Gt, { children: e });
      }
      let i = (0, Z.jsx)(U, {
          interactive: N && m === `openai`,
          tooltipContent:
            K ??
            (0, Z.jsx)(O, {
              id: `appgenPage.settings.tooltip`,
              defaultMessage: `Settings`,
              description: `Tooltip for opening site settings from the sites list`,
            }),
          children: (0, Z.jsx)(T, {
            "aria-label": R.formatMessage(
              {
                id: `appgenPage.openSettings`,
                defaultMessage: `Open settings for {siteTitle}`,
                description: `Accessible label for opening site settings from the sites list`,
              },
              { siteTitle: w },
            ),
            color: k === `grid` ? `ghost` : `ghostTertiary`,
            disabled: N,
            radius: k === `grid` ? `full` : void 0,
            size: k === `grid` ? `iconCircle` : `composer`,
            uniform: !0,
            onClick: de,
            children: (0, Z.jsx)(S, { asset: fe, "aria-hidden": !0 }),
          }),
        }),
        a = k === `grid` ? `ghost` : `outline`,
        o = I
          ? r
          : (0, Z.jsxs)(T, {
              className:
                k === `list`
                  ? `[@container_(max-width:420px)]:aspect-square [@container_(max-width:420px)]:!px-0`
                  : void 0,
              "aria-label": R.formatMessage(
                {
                  id: `appgenPage.share`,
                  defaultMessage: `Share {siteTitle}`,
                  description: `Accessible label for opening site sharing settings from the sites list`,
                },
                { siteTitle: w },
              ),
              color: a,
              disabled: N,
              radius: k === `grid` ? `full` : void 0,
              size: k === `grid` ? `iconCircle` : `toolbar`,
              uniform: k === `grid`,
              onClick: ce,
              children: [
                (0, Z.jsx)(S, { asset: F, "aria-hidden": !0 }),
                k === `list`
                  ? (0, Z.jsx)(`span`, {
                      className: `[@container_(max-width:520px)]:hidden`,
                      children: (0, Z.jsx)(O, {
                        id: `appgenPage.share.label`,
                        defaultMessage: `Share`,
                        description: `Button label for opening site sharing settings`,
                      }),
                    })
                  : null,
              ],
            }),
        s = (0, Z.jsxs)(Z.Fragment, {
          children: [
            (0, Z.jsx)(U, {
              interactive: N && m === `openai`,
              tooltipContent:
                K ??
                (I
                  ? (0, Z.jsx)(O, {
                      id: `appgenPage.publish.label`,
                      defaultMessage: `Publish`,
                      description: `Button label for publishing an unpublished Site`,
                    })
                  : (0, Z.jsx)(O, {
                      id: `appgenPage.share.tooltip`,
                      defaultMessage: `Share`,
                      description: `Tooltip for opening site sharing settings`,
                    })),
              children: o,
            }),
            e ? t : null,
            e ? null : (0, Z.jsxs)(Z.Fragment, { children: [i, Ie] }),
          ],
        });
      return k === `grid` ? s : (0, Z.jsx)(Gt, { children: s });
    })()),
      (t[50] = B),
      (t[51] = A),
      (t[52] = j),
      (t[53] = N),
      (t[54] = m),
      (t[55] = K),
      (t[56] = Ie),
      (t[57] = G),
      (t[58] = de),
      (t[59] = oe),
      (t[60] = ce),
      (t[61] = P),
      (t[62] = R),
      (t[63] = V),
      (t[64] = v),
      (t[65] = W),
      (t[66] = me),
      (t[67] = z),
      (t[68] = x),
      (t[69] = C),
      (t[70] = w),
      (t[71] = we),
      (t[72] = E),
      (t[73] = I),
      (t[74] = k),
      (t[75] = J),
      (t[76] = Le));
  } else ((J = t[75]), (Le = t[76]));
  let Re = Le;
  if (n == null) return Re;
  let ze;
  t[88] !== Re || t[89] !== n
    ? ((ze = n(Re)), (t[88] = Re), (t[89] = n), (t[90] = ze))
    : (ze = t[90]);
  let Be = ze,
    Ve = V ? A || v != null || P : A,
    He;
  return (
    t[91] !== Be || t[92] !== N || t[93] !== Ve || t[94] !== J
      ? ((He =
          N || !Ve
            ? Be
            : (0, Z.jsx)(xe, {
                items: J,
                children: (0, Z.jsx)(`div`, {
                  className: `contents`,
                  children: Be,
                }),
              })),
        (t[91] = Be),
        (t[92] = N),
        (t[93] = Ve),
        (t[94] = J),
        (t[95] = He))
      : (He = t[95]),
    He
  );
}
var dn, fn, Z;
function pn() {
  return (pn = e(() => {
    ((dn = J()),
      E(),
      Ie(),
      Le(),
      n(),
      ke(),
      f(),
      z(),
      K(),
      (fn = de()),
      A(),
      W(),
      j(),
      ce(),
      Pe(),
      lt(),
      I(),
      Ve(),
      Te(),
      P(),
      Wt(),
      x(),
      h(),
      Oe(),
      Et(),
      C(),
      qt(),
      (Z = he()));
  }))();
}
function mn(e) {
  let t = (0, hn.c)(10),
    { dateString: n } = e,
    r = mt(),
    i;
  t[0] !== n || t[1] !== r
    ? ((i = pt(n, r)), (t[0] = n), (t[1] = r), (t[2] = i))
    : (i = t[2]);
  let { unit: a, value: o } = i;
  if (a === `minute`) {
    let e;
    return (
      t[3] === o
        ? (e = t[4])
        : ((e = (0, gn.jsx)(O, {
            id: `appgenPage.updatedMinutesAgo`,
            defaultMessage: `{value}m ago`,
            description: `Last edit time for a Site, in minutes; m abbreviates minutes`,
            values: { value: o },
          })),
          (t[3] = o),
          (t[4] = e)),
      e
    );
  }
  if (a === `hour`) {
    let e;
    return (
      t[5] === o
        ? (e = t[6])
        : ((e = (0, gn.jsx)(O, {
            id: `appgenPage.updatedHoursAgo`,
            defaultMessage: `{value}h ago`,
            description: `Last edit time for a Site, in hours; h abbreviates hours`,
            values: { value: o },
          })),
          (t[5] = o),
          (t[6] = e)),
      e
    );
  }
  if (a === `day` && o === 1) {
    let e;
    return (
      t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, gn.jsx)(O, {
            id: `appgenPage.updatedYesterday`,
            defaultMessage: `Yesterday`,
            description: `Last edit time for a Site edited yesterday`,
          })),
          (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  let s;
  return (
    t[8] === n
      ? (s = t[9])
      : ((s = (0, gn.jsx)(L, { value: n, month: `short`, day: `numeric` })),
        (t[8] = n),
        (t[9] = s)),
    s
  );
}
var hn, gn;
function _n() {
  return (_n = e(() => {
    ((hn = J()), A(), dt(), Qe(), (gn = he()));
  }))();
}
function vn(e) {
  let t = (0, yn.c)(5),
    { className: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = g(
        `flex aspect-8/5 items-center justify-center overflow-hidden bg-surface`,
        n,
      )),
      (t[0] = n),
      (t[1] = r));
  let i;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, bn.jsx)(o, { className: `shrink-0` })), (t[2] = i))
    : (i = t[2]);
  let a;
  return (
    t[3] === r
      ? (a = t[4])
      : ((a = (0, bn.jsx)(`div`, {
          "aria-hidden": !0,
          className: r,
          children: i,
        })),
        (t[3] = r),
        (t[4] = a)),
    a
  );
}
var yn, bn;
function xn() {
  return (xn = e(() => {
    ((yn = J()), z(), B(), (bn = he()));
  }))();
}
function Sn(e) {
  let t = (0, Q.c)(91),
    { collectionNavigation: n, onNavigateToSite: r, renderLayout: i } = e,
    o = Ae(p),
    { data: s, status: c } = R(),
    u = (0, er.useRef)(!1),
    d;
  t[0] === o
    ? (d = t[1])
    : ((d = () => {
        let e = o.get(Me).submitCodexAnalyticsEvent;
        u.current ||
          e == null ||
          ((u.current = !0), e({ eventKind: `appgen_my_apps_view` }));
      }),
      (t[0] = o),
      (t[1] = d));
  let f = (0, er.useEffectEvent)(d),
    m;
  t[2] !== s || t[3] !== c || t[4] !== f
    ? ((m = () => {
        c === `success` && s === !0 && f();
      }),
      (t[2] = s),
      (t[3] = c),
      (t[4] = f),
      (t[5] = m))
    : (m = t[5]);
  let h;
  (t[6] !== s || t[7] !== c
    ? ((h = [s, c]), (t[6] = s), (t[7] = c), (t[8] = h))
    : (h = t[8]),
    (0, er.useEffect)(m, h));
  let g = ee(),
    _ = (0, er.useId)(),
    y = Ke(b),
    x = ne(`476199071`),
    [S, C] = pe(),
    w = je(),
    T = new URL(n?.href ?? w.pathname + w.search, `https://chatgpt.com`),
    E = n == null ? S : T.searchParams,
    D = (e, t) => {
      if (n == null) C(e, t);
      else {
        let r = e(new URLSearchParams(E));
        n.onNavigate(T.pathname + (r.size > 0 ? `?${r}` : ``), t);
      }
    },
    A = `owned`;
  x &&
    (E.get(`view`) === `shared`
      ? (A = `shared`)
      : E.get(`view`) !== `owned` && n != null && (A = `all`));
  let [j, M] = (0, er.useState)(``),
    P = n == null ? j : (E.get(`search`) ?? ``),
    F;
  t[9] !== n || t[10] !== D
    ? ((F = (e) => {
        n == null
          ? M(e)
          : D(
              (t) => {
                let n = new URLSearchParams(t);
                return (e ? n.set(`search`, e) : n.delete(`search`), n);
              },
              { replace: !0 },
            );
      }),
      (t[9] = n),
      (t[10] = D),
      (t[11] = F))
    : (F = t[11]);
  let I = F,
    L = Ke(Xt),
    z = P.trim().toLowerCase(),
    B = A !== `owned`,
    te;
  t[12] === B
    ? (te = t[13])
    : ((te = { ...Ct, enabled: B, staleTime: H.THIRTY_SECONDS }),
      (t[12] = B),
      (t[13] = te));
  let { data: V, isLoading: re } = me(te),
    U = x && V?.supports_editable_listing !== !1,
    W = U ? A : `owned`,
    G = W !== `owned` && V?.enabled === !0 && V.supports_workspace_listing,
    ae = W !== `owned` && re,
    oe = W !== `owned` && !G && !ae,
    ce;
  t[14] === oe
    ? (ce = t[15])
    : ((ce = { ...Tt, staleTime: H.FIVE_MINUTES, enabled: oe }),
      (t[14] = oe),
      (t[15] = ce));
  let le = v(ce),
    ue,
    de;
  t[16] === le
    ? ((ue = t[17]), (de = t[18]))
    : (({ data: de, ...ue } = le), (t[16] = le), (t[17] = ue), (t[18] = de));
  let fe = W !== `shared`,
    he;
  t[19] === fe
    ? (he = t[20])
    : ((he = { ...wt, enabled: fe, staleTime: H.FIVE_MINUTES }),
      (t[19] = fe),
      (t[20] = he));
  let K = v(he),
    ge,
    _e;
  t[21] === K
    ? ((ge = t[22]), (_e = t[23]))
    : (({ data: _e, ...ge } = K), (t[21] = K), (t[22] = ge), (t[23] = _e));
  let { data: ve, ...ye } = v({
      ...St(z),
      enabled: G,
      staleTime: H.THIRTY_SECONDS,
    }),
    be = se(),
    { error: xe, isFetchNextPageError: Se } = ue,
    Ce;
  t[24] !== n ||
  t[25] !== Se ||
  t[26] !== be ||
  t[27] !== W ||
  t[28] !== D ||
  t[29] !== xe ||
  t[30] !== G
    ? ((Ce = () => {
        W === `owned` ||
          G ||
          Se ||
          !(xe instanceof De) ||
          xe.status !== 400 ||
          (be.setQueryData(Ct.queryKey, An),
          D(
            (e) => {
              let t = new URLSearchParams(e);
              return (n == null ? t.delete(`view`) : t.set(`view`, `owned`), t);
            },
            { replace: !0 },
          ));
      }),
      (t[24] = n),
      (t[25] = Se),
      (t[26] = be),
      (t[27] = W),
      (t[28] = D),
      (t[29] = xe),
      (t[30] = G),
      (t[31] = Ce))
    : (Ce = t[31]);
  let we = (0, er.useEffectEvent)(Ce),
    Te;
  t[32] === we
    ? (Te = t[33])
    : ((Te = () => {
        we();
      }),
      (t[32] = we),
      (t[33] = Te));
  let Ee;
  (t[34] !== Se || t[35] !== be || t[36] !== W || t[37] !== xe || t[38] !== G
    ? ((Ee = [be, W, G, xe, Se]),
      (t[34] = Se),
      (t[35] = be),
      (t[36] = W),
      (t[37] = xe),
      (t[38] = G),
      (t[39] = Ee))
    : (Ee = t[39]),
    (0, er.useEffect)(Te, Ee));
  let Oe = G ? ye : ue,
    ke;
  t[40] !== ge || t[41] !== W || t[42] !== Oe
    ? ((ke = W === `all` ? [ge, Oe] : [W === `owned` ? ge : Oe]),
      (t[40] = ge),
      (t[41] = W),
      (t[42] = Oe),
      (t[43] = ke))
    : (ke = t[43]);
  let q = ke,
    Ne = q.some(kn),
    Pe = q.some(On),
    Fe = q.some(Dn),
    Ie;
  t[44] !== q || t[45] !== ae
    ? ((Ie = ae || q.some(En)), (t[44] = q), (t[45] = ae), (t[46] = Ie))
    : (Ie = t[46]);
  let J = Ie,
    Le;
  t[47] === q
    ? (Le = t[48])
    : ((Le = (e) => {
        let t = e !== void 0 && e;
        for (let e of q)
          e.hasNextPage &&
            !e.isFetchingNextPage &&
            e.isFetchNextPageError === t &&
            e.fetchNextPage();
      }),
      (t[47] = q),
      (t[48] = Le));
  let Re = Le,
    ze = gt(),
    Be = (e) =>
      e.title.toLowerCase().includes(z) ||
      e.slug.toLowerCase().includes(z) ||
      e.description?.toLowerCase().includes(z) === !0,
    Ve = G ? ve : de,
    He = W === `owned` ? _e : Ve;
  W === `all` &&
    (He =
      _e == null && Ve == null
        ? void 0
        : (0, $n.default)(
            [...(_e?.filter(Be).map(Tn) ?? []), ...(Ve ?? [])],
            `id`,
          ).sort(wn));
  let Ue =
      He?.filter(
        (e) =>
          (W !== `shared` || G || e.current_user_role !== `owner`) &&
          (G || Be(e)),
      ) ?? null,
    We = q.some(Cn),
    qe = g.formatMessage({
      id: `appgenPage.sites.search`,
      defaultMessage: `Search sites`,
      description: `Accessible label and placeholder for searching Sites`,
    }),
    Je = G
      ? g.formatMessage({
          id: `appgenPage.sites.search.workspacePlaceholder`,
          defaultMessage: `Search across your workspace`,
          description: `Placeholder for Shared Sites search, which also finds accessible workspace sites while a query is entered`,
        })
      : qe,
    Ye;
  t[49] !== n?.state || t[50] !== o || t[51] !== ze
    ? ((Ye = () => {
        (a(o, {
          action: Ge.CODEX_APPGEN_INTERACTION_ACTION_CREATE_SITE_CLICKED,
          source: l.CODEX_APPGEN_INTERACTION_SOURCE_SITES,
        }),
          kt(o, ze, { type: `create` }, n?.state));
      }),
      (t[49] = n?.state),
      (t[50] = o),
      (t[51] = ze),
      (t[52] = Ye))
    : (Ye = t[52]);
  let Xe = Ye,
    Ze;
  t[53] !== n?.state || t[54] !== o || t[55] !== ze
    ? ((Ze = (e, t, r) => {
        kt(
          o,
          ze,
          {
            type: r === void 0 ? `edit` : r,
            liveUrl: t,
            projectId: e.id,
            projectTitle: e.title,
            latestEditContext: e.latest_edit_context,
          },
          n?.state,
        );
      }),
      (t[53] = n?.state),
      (t[54] = o),
      (t[55] = ze),
      (t[56] = Ze))
    : (Ze = t[56]);
  let Qe = Ze,
    Y;
  t[57] === q
    ? (Y = t[58])
    : ((Y = () => {
        for (let e of q) e.refetch();
      }),
      (t[57] = q),
      (t[58] = Y));
  let $e = Y,
    et;
  t[59] !== n ||
  t[60] !== U ||
  t[61] !== g ||
  t[62] !== _ ||
  t[63] !== W ||
  t[64] !== D
    ? ((et = U
        ? (0, $.jsx)(nt, {
            ariaLabel: g.formatMessage({
              id: `appgenPage.ownership.label`,
              defaultMessage: `Site ownership`,
              description: `Accessible label for switching Sites ownership`,
            }),
            tabs: [
              ...(n == null
                ? []
                : [
                    {
                      key: `all`,
                      panelId: `${_}-all`,
                      name: (0, $.jsx)(O, {
                        id: `appgenPage.ownership.all`,
                        defaultMessage: `All`,
                        description: `Tab listing owned sites and sites shared with the current user`,
                      }),
                    },
                  ]),
              {
                key: `owned`,
                panelId: `${_}-owned`,
                name:
                  n == null
                    ? (0, $.jsx)(O, {
                        id: `appgenPage.ownership.owned`,
                        defaultMessage: `Owned by you`,
                        description: `Tab listing sites owned by the current user`,
                      })
                    : (0, $.jsx)(O, {
                        id: `appgenPage.ownership.yours`,
                        defaultMessage: `Yours`,
                        description: `Tab listing sites owned by the current user`,
                      }),
              },
              {
                key: `shared`,
                panelId: `${_}-shared`,
                name: (0, $.jsx)(O, {
                  id: `appgenPage.ownership.shared`,
                  defaultMessage: `Shared with you`,
                  description: `Tab listing sites shared with the current user`,
                }),
              },
            ],
            selectedKey: W,
            variant: `browse`,
            scrollable: !0,
            onSelect: (e) => {
              (M(``),
                D((t) => {
                  let r = new URLSearchParams(t);
                  return (
                    r.delete(`search`),
                    e === `shared` || (n != null && e === `owned`)
                      ? r.set(`view`, e)
                      : r.delete(`view`),
                    r
                  );
                }));
            },
          })
        : void 0),
      (t[59] = n),
      (t[60] = U),
      (t[61] = g),
      (t[62] = _),
      (t[63] = W),
      (t[64] = D),
      (t[65] = et))
    : (et = t[65]);
  let tt = et,
    rt,
    it;
  t[66] === Re
    ? ((rt = t[67]), (it = t[68]))
    : ((rt = () => {
        Re();
      }),
      (it = () => Re(!0)),
      (t[66] = Re),
      (t[67] = rt),
      (t[68] = it));
  let at = (0, $.jsxs)(`div`, {
      id: U ? `${_}-${W}` : void 0,
      "aria-labelledby": U ? `${_}-${W}-tab` : void 0,
      role: U ? `tabpanel` : void 0,
      tabIndex: U ? 0 : void 0,
      className: `mx-auto flex min-h-full w-full flex-1 flex-col bg-surface`,
      children: [
        (0, $.jsx)(jn, {
          onNavigateToSite: r,
          hasNextPage: Ne,
          isFetchNextPageError: Pe,
          isFetchingNextPage: Fe,
          isLoading: J,
          projects: We && !Ue?.length ? null : Ue,
          emptyStateShared: W === `shared`,
          searchQuery: P.trim(),
          shared: W !== `owned`,
          viewMode: L,
          onCreate: Xe,
          onEdit: Qe,
          onLoadNextPage: rt,
          onRetryNextPage: it,
          onRetry: $e,
        }),
        We && Ue?.length ? (0, $.jsx)(Ln, { onRetry: $e }) : null,
      ],
    }),
    ot;
  t[69] !== o || t[70] !== L
    ? ((ot = (e) => {
        e !== L && (k(o, e), o.set(Xt, e));
      }),
      (t[69] = o),
      (t[70] = L),
      (t[71] = ot))
    : (ot = t[71]);
  let ct = ot;
  if (i != null)
    return i({
      tabs: tt,
      children: at,
      searchQuery: P,
      onSearchQueryChange: I,
      searchPlaceholder: Je,
      searchMaxLength: G ? 200 : void 0,
      viewMode: L,
      onViewModeChange: ct,
    });
  let lt;
  t[72] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((lt = { 16: ie, 20: N }), (t[72] = lt))
    : (lt = t[72]);
  let ut = y ? `browser:max-md:sr-only` : void 0,
    dt;
  t[73] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((dt = (0, $.jsx)(O, {
        id: `appgenPage.create`,
        defaultMessage: `Create`,
        description: `Button label for starting a new site from the Sites page`,
      })),
      (t[73] = dt))
    : (dt = t[73]);
  let ft;
  t[74] === ut
    ? (ft = t[75])
    : ((ft = (0, $.jsx)(`span`, { className: ut, children: dt })),
      (t[74] = ut),
      (t[75] = ft));
  let pt;
  t[76] !== Xe || t[77] !== y || t[78] !== ft
    ? ((pt = (0, $.jsx)(Ft, {
        color: `primary`,
        icon: lt,
        onClick: Xe,
        squareOnMobile: y,
        children: ft,
      })),
      (t[76] = Xe),
      (t[77] = y),
      (t[78] = ft),
      (t[79] = pt))
    : (pt = t[79]);
  let mt, ht;
  t[80] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((mt = (0, $.jsx)(O, {
        id: `appgenPage.title`,
        defaultMessage: `Sites`,
        description: `Header title for the Sites page`,
      })),
      (ht = (0, $.jsx)(O, {
        id: `codexAppgenAnnouncementModal.title`,
        defaultMessage: `Turn your ideas into live websites`,
        description: `Title for the Sites announcement modal`,
      })),
      (t[80] = mt),
      (t[81] = ht))
    : ((mt = t[80]), (ht = t[81]));
  let _t = G ? 200 : void 0,
    vt;
  t[82] !== qe || t[83] !== Je || t[84] !== P || t[85] !== I || t[86] !== _t
    ? ((vt = {
        id: `appgen-site-search`,
        autoFocus: !1,
        variant: `toolbar-compact`,
        label: qe,
        maxLength: _t,
        onSearchQueryChange: I,
        placeholder: Je,
        searchQuery: P,
      }),
      (t[82] = qe),
      (t[83] = Je),
      (t[84] = P),
      (t[85] = I),
      (t[86] = _t),
      (t[87] = vt))
    : (vt = t[87]);
  let yt;
  return (
    t[88] !== ct || t[89] !== L
      ? ((yt = (0, $.jsx)(Yt, { viewMode: L, onViewModeChange: ct })),
        (t[88] = ct),
        (t[89] = L),
        (t[90] = yt))
      : (yt = t[90]),
    (0, $.jsx)(`div`, {
      className: `flex h-full min-h-0 flex-col bg-surface`,
      children: (0, $.jsx)(st, {
        animateContentLayout: !1,
        collapseHeaderOnScroll: !0,
        expandSearchWhenWrapped: !0,
        contentClassName: `bg-surface`,
        contentWidth: `extraWide`,
        headerPlacement: `sticky`,
        headerVariant: `compact`,
        headerAction: pt,
        stickyControls: tt,
        title: mt,
        subtitle: ht,
        search: vt,
        searchToolbar: yt,
        children: at,
      }),
    })
  );
}
function Cn(e) {
  return e.isError && !e.isFetchNextPageError;
}
function wn(e, t) {
  return Date.parse(t.updated_at) - Date.parse(e.updated_at);
}
function Tn(e) {
  return { ...e, current_user_role: `owner` };
}
function En(e) {
  return e.isLoading;
}
function Dn(e) {
  return e.isFetchingNextPage;
}
function On(e) {
  return e.isFetchNextPageError;
}
function kn(e) {
  return e.hasNextPage && !e.isFetchNextPageError;
}
function An(e) {
  return e == null ? e : { ...e, supports_editable_listing: !1 };
}
function jn(e) {
  let t = (0, Q.c)(26),
    {
      emptyStateShared: n,
      hasNextPage: r,
      isFetchNextPageError: i,
      isFetchingNextPage: a,
      isLoading: o,
      onCreate: s,
      onEdit: c,
      onNavigateToSite: l,
      onLoadNextPage: u,
      onRetryNextPage: d,
      onRetry: f,
      projects: p,
      searchQuery: m,
      shared: h,
      viewMode: g,
    } = e,
    _ = d === void 0 ? u : d;
  if (o) {
    let e;
    return (
      t[0] !== h || t[1] !== g
        ? ((e = (0, $.jsx)(Mn, { shared: h, viewMode: g })),
          (t[0] = h),
          (t[1] = g),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  if (p == null) {
    let e;
    return (
      t[3] === f
        ? (e = t[4])
        : ((e = (0, $.jsx)(Ln, { onRetry: f })), (t[3] = f), (t[4] = e)),
      e
    );
  }
  if (p.length === 0 && !r && !i) {
    let e;
    return (
      t[5] !== n || t[6] !== s || t[7] !== m || t[8] !== h
        ? ((e =
            m.length > 0
              ? (0, $.jsx)(Lt, { query: m })
              : (0, $.jsx)(In, { onCreate: s, shared: n ?? h })),
          (t[5] = n),
          (t[6] = s),
          (t[7] = m),
          (t[8] = h),
          (t[9] = e))
        : (e = t[9]),
      e
    );
  }
  let v;
  t[10] !== r ||
  t[11] !== a ||
  t[12] !== c ||
  t[13] !== u ||
  t[14] !== l ||
  t[15] !== p ||
  t[16] !== h ||
  t[17] !== g
    ? ((v = (0, $.jsx)(Rn, {
        projects: p,
        hasNextPage: r,
        isFetchingNextPage: a,
        onEdit: c,
        onNavigateToSite: l,
        onLoadNextPage: u,
        shared: h,
        viewMode: g,
      })),
      (t[10] = r),
      (t[11] = a),
      (t[12] = c),
      (t[13] = u),
      (t[14] = l),
      (t[15] = p),
      (t[16] = h),
      (t[17] = g),
      (t[18] = v))
    : (v = t[18]);
  let y;
  t[19] !== i || t[20] !== a || t[21] !== _
    ? ((y = i
        ? (0, $.jsxs)(`div`, {
            className: `flex items-center justify-center gap-3 py-6 text-sm text-secondary`,
            role: `alert`,
            children: [
              (0, $.jsx)(O, {
                id: `appgenPage.pagination.error`,
                defaultMessage: `Unable to load more sites`,
                description: `Error below the Sites list when a later page fails to load and the list may be incomplete`,
              }),
              (0, $.jsx)(T, {
                color: `outline`,
                size: `toolbar`,
                loading: a,
                onClick: _,
                children: (0, $.jsx)(O, {
                  id: `appgenPage.pagination.retry`,
                  defaultMessage: `Retry`,
                  description: `Button to retry loading the failed next page of Sites without reloading already loaded sites`,
                }),
              }),
            ],
          })
        : null),
      (t[19] = i),
      (t[20] = a),
      (t[21] = _),
      (t[22] = y))
    : (y = t[22]);
  let b;
  return (
    t[23] !== v || t[24] !== y
      ? ((b = (0, $.jsxs)($.Fragment, { children: [v, y] })),
        (t[23] = v),
        (t[24] = y),
        (t[25] = b))
      : (b = t[25]),
    b
  );
}
function Mn(e) {
  let t = (0, Q.c)(10),
    { shared: n, viewMode: r } = e,
    i = (0, er.useId)(),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(O, {
        id: `appgenPage.loading`,
        defaultMessage: `Loading sites`,
        description: `Accessible status while the Sites page is loading`,
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] === i
    ? (o = t[2])
    : ((o = (0, $.jsx)(`h2`, { id: i, className: `sr-only`, children: a })),
      (t[1] = i),
      (t[2] = o));
  let s;
  t[3] !== n || t[4] !== r
    ? ((s =
        r === `grid`
          ? (0, $.jsx)(`div`, {
              className: `grid grid-cols-1 gap-6 pt-4 @md:grid-cols-2 @2xl:grid-cols-3 @5xl:grid-cols-4`,
              children: Array.from({ length: 6 }, Nn),
            })
          : (0, $.jsx)(`div`, {
              className: `@container`,
              children: (0, $.jsxs)(`div`, {
                className: g(`grid`, Un(n)),
                children: [
                  (0, $.jsx)(Wn, { shared: n }),
                  Array.from({ length: 7 }, (e, t) =>
                    (0, $.jsx)(Fn, { shared: n }, t),
                  ),
                ],
              }),
            })),
      (t[3] = n),
      (t[4] = r),
      (t[5] = s))
    : (s = t[5]);
  let c;
  return (
    t[6] !== i || t[7] !== o || t[8] !== s
      ? ((c = (0, $.jsxs)(`section`, {
          "aria-busy": `true`,
          "aria-labelledby": i,
          className: `@container pb-3`,
          "data-testid": `sites-loading-skeleton`,
          role: `status`,
          children: [o, s],
        })),
        (t[6] = i),
        (t[7] = o),
        (t[8] = s),
        (t[9] = c))
      : (c = t[9]),
    c
  );
}
function Nn(e, t) {
  return (0, $.jsx)(Pn, {}, t);
}
function Pn() {
  let e = (0, Q.c)(2),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, $.jsx)(Y, {
        className: `min-h-0 w-full flex-1 rounded-none`,
        size: `fill`,
        variant: `chatgpt-project`,
      })),
      (e[0] = t))
    : (t = e[0]);
  let n;
  return (
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsxs)(`div`, {
          "aria-hidden": !0,
          className: `flex h-64 flex-col overflow-hidden rounded-2xl border border-subtle bg-surface-card`,
          children: [
            t,
            (0, $.jsxs)(`div`, {
              className: `flex h-16 shrink-0 items-center justify-between border-t border-subtle px-3`,
              children: [
                (0, $.jsxs)(`div`, {
                  className: `min-w-0 flex-1`,
                  children: [
                    (0, $.jsx)(Y, {
                      className: `w-28 max-w-[75%]`,
                      size: `sm`,
                      variant: `chatgpt-project`,
                    }),
                    (0, $.jsx)(Y, {
                      className: `mt-2 w-36 max-w-[90%]`,
                      size: `sm`,
                      variant: `chatgpt-project`,
                    }),
                  ],
                }),
                (0, $.jsx)(Y, {
                  className: `ms-3 size-6 shrink-0`,
                  size: `fill`,
                  variant: `chatgpt-project`,
                }),
              ],
            }),
          ],
        })),
        (e[1] = n))
      : (n = e[1]),
    n
  );
}
function Fn(e) {
  let t = (0, Q.c)(8),
    { shared: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, $.jsx)(Y, {
        className: `h-[50px] w-20 shrink-0`,
        size: `fill`,
        variant: `chatgpt-project`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-4`,
        children: [
          r,
          (0, $.jsxs)(`div`, {
            className: `min-w-0 flex-1`,
            children: [
              (0, $.jsx)(Y, {
                className: `w-44 max-w-[58%]`,
                size: `sm`,
                variant: `chatgpt-project`,
              }),
              (0, $.jsx)(Y, {
                className: `mt-2 w-24`,
                size: `sm`,
                variant: `chatgpt-project`,
              }),
            ],
          }),
        ],
      })),
      (t[1] = i))
    : (i = t[1]);
  let a;
  t[2] === n
    ? (a = t[3])
    : ((a = n
        ? (0, $.jsxs)(`div`, {
            className: `hidden min-w-0 items-center gap-2 ps-4 [@container_(min-width:521px)]:flex`,
            children: [
              (0, $.jsx)(Y, {
                className: `size-5 shrink-0`,
                size: `fill`,
                variant: `chatgpt-project`,
              }),
              (0, $.jsx)(Y, {
                className: `w-20`,
                size: `sm`,
                variant: `chatgpt-project`,
              }),
            ],
          })
        : null),
      (t[2] = n),
      (t[3] = a));
  let o;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, $.jsx)(`div`, {
        className: `hidden min-w-0 ps-4 [@container_(min-width:521px)]:block`,
        children: (0, $.jsx)(Y, {
          className: `w-20`,
          size: `sm`,
          variant: `chatgpt-project`,
        }),
      })),
      (t[4] = o))
    : (o = t[4]);
  let s;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsxs)(ln, {
        children: [
          (0, $.jsx)(Y, {
            className: `h-9 w-[84px]`,
            size: `fill`,
            variant: `chatgpt-project`,
          }),
          (0, $.jsx)(Y, {
            className: `size-9`,
            size: `fill`,
            variant: `chatgpt-project`,
          }),
        ],
      })),
      (t[5] = s))
    : (s = t[5]);
  let c;
  return (
    t[6] === a
      ? (c = t[7])
      : ((c = (0, $.jsxs)(`div`, {
          "aria-hidden": !0,
          className: `col-span-full grid min-h-[82px] grid-cols-subgrid items-center px-4 py-4`,
          children: [i, a, o, s],
        })),
        (t[6] = a),
        (t[7] = c)),
    c
  );
}
function In(e) {
  let t = (0, Q.c)(11),
    { onCreate: n, shared: r } = e,
    i = r !== void 0 && r,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(`span`, {
        className: `flex size-12 shrink-0 items-center justify-center rounded-xl bg-background-secondary-soft`,
        children: (0, $.jsx)(S, { asset: Je }),
      })),
      (t[0] = a))
    : (a = t[0]);
  let o, s;
  t[1] === i
    ? ((o = t[2]), (s = t[3]))
    : ((o = i
        ? (0, $.jsx)(O, {
            id: `appgenPage.shared.empty.title`,
            defaultMessage: `No sites shared with you`,
            description: `Empty state title for Sites shared with the current user`,
          })
        : (0, $.jsx)(O, {
            id: `appgenPage.empty.title`,
            defaultMessage: `No sites yet`,
            description: `Empty state title for the Sites page`,
          })),
      (s = i
        ? void 0
        : (0, $.jsx)(O, {
            id: `appgenPage.empty.description`,
            defaultMessage: `Build websites and apps with databases and sign-in—try “Build a team dashboard” or “Create an event signup page”`,
            description: `Explanation shown to a first-time Sites user: they can create websites and applications with databases and authentication by asking for a team dashboard or event signup page`,
          })),
      (t[1] = i),
      (t[2] = o),
      (t[3] = s));
  let c;
  t[4] !== n || t[5] !== i
    ? ((c = i
        ? void 0
        : (0, $.jsx)(T, {
            color: `primary`,
            size: `toolbar`,
            onClick: n,
            children: (0, $.jsx)(O, {
              id: `appgenPage.empty.create`,
              defaultMessage: `Create new site`,
              description: `Button label for creating a new site from the empty state`,
            }),
          })),
      (t[4] = n),
      (t[5] = i),
      (t[6] = c))
    : (c = t[6]);
  let l;
  return (
    t[7] !== o || t[8] !== s || t[9] !== c
      ? ((l = (0, $.jsx)(ut, {
          className: `max-w-lg self-center text-balance select-none`,
          layout: `page`,
          spacing: `default`,
          illustration: a,
          title: o,
          description: s,
          actions: c,
        })),
        (t[7] = o),
        (t[8] = s),
        (t[9] = c),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
function Ln(e) {
  let t = (0, Q.c)(4),
    { onRetry: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, $.jsx)(O, {
        id: `appgenPage.error.title`,
        defaultMessage: `Unable to load sites`,
        description: `Error state title for the Sites page`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(O, {
        id: `appgenPage.error.retry`,
        defaultMessage: `Retry`,
        description: `Button label in the Sites error state that retries loading the user's Sites list`,
      })),
      (t[1] = i))
    : (i = t[1]);
  let a;
  return (
    t[2] === n
      ? (a = t[3])
      : ((a = (0, $.jsx)(ut, {
          layout: `browse`,
          title: r,
          actions: (0, $.jsx)(T, {
            color: `primary`,
            size: `toolbar`,
            onClick: n,
            children: i,
          }),
        })),
        (t[2] = n),
        (t[3] = a)),
    a
  );
}
function Rn(e) {
  let t = (0, Q.c)(57),
    {
      hasNextPage: n,
      isFetchingNextPage: r,
      onEdit: i,
      onNavigateToSite: a,
      onLoadNextPage: o,
      projects: s,
      shared: c,
      viewMode: l,
    } = e,
    u = ne(`282477705`),
    d;
  if (t[0] !== s || t[1] !== c) {
    let e;
    (t[3] === c
      ? (e = t[4])
      : ((e = (e) => !c || e.current_user_role === `owner`),
        (t[3] = c),
        (t[4] = e)),
      (d = s.filter(e).map(Vn)),
      (t[0] = s),
      (t[1] = c),
      (t[2] = d));
  } else d = t[2];
  let f = d,
    p = u && f.length > 0,
    m;
  t[5] === p ? (m = t[6]) : ((m = { enabled: p }), (t[5] = p), (t[6] = m));
  let { data: h } = ae(Nt, f, m),
    _ = u && f.length > 0,
    v;
  t[7] === _ ? (v = t[8]) : ((v = { enabled: _ }), (t[7] = _), (t[8] = v));
  let { data: y } = Ke(Se, v),
    b;
  t[9] === y?.items
    ? (b = t[10])
    : ((b = new Set(y?.items.map(Bn))), (t[9] = y?.items), (t[10] = b));
  let x = b,
    S;
  t[11] !== h || t[12] !== x
    ? ((S = new Set(
        h?.filter((e) => e.automation_ids.some((e) => x.has(e))).map(zn),
      )),
      (t[11] = h),
      (t[12] = x),
      (t[13] = S))
    : (S = t[13]);
  let C = S,
    w,
    T;
  if (t[14] !== c || t[15] !== l) {
    let e =
        l === `grid`
          ? `grid-cols-1 gap-6 @md:grid-cols-2 @2xl:grid-cols-3 @5xl:grid-cols-4`
          : Un(c),
      n = l === `grid` && `pt-4`;
    (t[18] === n
      ? (T = t[19])
      : ((T = g(`@container pb-3`, n)), (t[18] = n), (t[19] = T)),
      (w = g(`grid`, e)),
      (t[14] = c),
      (t[15] = l),
      (t[16] = w),
      (t[17] = T));
  } else ((w = t[16]), (T = t[17]));
  let E = l === `grid` ? `sites-grid` : `sites-table`,
    D;
  t[20] !== c || t[21] !== l
    ? ((D = l === `list` ? (0, $.jsx)(Wn, { shared: c }) : null),
      (t[20] = c),
      (t[21] = l),
      (t[22] = D))
    : (D = t[22]);
  let O;
  if (
    t[23] !== C ||
    t[24] !== u ||
    t[25] !== i ||
    t[26] !== a ||
    t[27] !== s ||
    t[28] !== c ||
    t[29] !== l
  ) {
    let e;
    (t[31] !== C ||
    t[32] !== u ||
    t[33] !== i ||
    t[34] !== a ||
    t[35] !== c ||
    t[36] !== l
      ? ((e = (e) =>
          (0, $.jsx)(
            Gn,
            {
              project: e,
              hasAutomations:
                u && (!c || e.current_user_role === `owner`) && C.has(e.id),
              shared: c,
              onEdit: i,
              onNavigateToSite: a,
              viewMode: l,
            },
            e.id,
          )),
        (t[31] = C),
        (t[32] = u),
        (t[33] = i),
        (t[34] = a),
        (t[35] = c),
        (t[36] = l),
        (t[37] = e))
      : (e = t[37]),
      (O = s.map(e)),
      (t[23] = C),
      (t[24] = u),
      (t[25] = i),
      (t[26] = a),
      (t[27] = s),
      (t[28] = c),
      (t[29] = l),
      (t[30] = O));
  } else O = t[30];
  let k;
  t[38] !== E || t[39] !== D || t[40] !== O || t[41] !== null || t[42] !== w
    ? ((k = (0, $.jsxs)(`div`, {
        className: w,
        "data-testid": E,
        children: [D, O, null],
      })),
      (t[38] = E),
      (t[39] = D),
      (t[40] = O),
      (t[41] = null),
      (t[42] = w),
      (t[43] = k))
    : (k = t[43]);
  let A;
  t[44] !== r || t[45] !== c || t[46] !== l
    ? ((A =
        l === `list` && r ? (0, $.jsx)(Hn, { shared: c, viewMode: l }) : null),
      (t[44] = r),
      (t[45] = c),
      (t[46] = l),
      (t[47] = A))
    : (A = t[47]);
  let j;
  t[48] !== n || t[49] !== r || t[50] !== o || t[51] !== A
    ? ((j = (0, $.jsx)(Ze, {
        browserLoadingPlaceholder: A,
        hasNextPage: n,
        isFetchingNextPage: r,
        onLoadNextPage: o,
      })),
      (t[48] = n),
      (t[49] = r),
      (t[50] = o),
      (t[51] = A),
      (t[52] = j))
    : (j = t[52]);
  let M;
  return (
    t[53] !== k || t[54] !== j || t[55] !== T
      ? ((M = (0, $.jsxs)(`div`, { className: T, children: [k, j] })),
        (t[53] = k),
        (t[54] = j),
        (t[55] = T),
        (t[56] = M))
      : (M = t[56]),
    M
  );
}
function zn(e) {
  return e.project_id;
}
function Bn(e) {
  let { automation: t } = e;
  return t.id;
}
function Vn(e) {
  return e.id;
}
function Hn(e) {
  let t = (0, Q.c)(4),
    { shared: n, viewMode: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(`span`, {
        className: `sr-only`,
        children: (0, $.jsx)(O, {
          id: `appgenPage.loadingMore`,
          defaultMessage: `Loading more sites`,
          description: `Accessible status while another page of Sites is loading`,
        }),
      })),
      (t[0] = i))
    : (i = t[0]);
  let a;
  return (
    t[1] !== n || t[2] !== r
      ? ((a = (0, $.jsxs)(`div`, {
          className: `w-full`,
          "data-testid": `sites-pagination-loading`,
          role: `status`,
          children: [
            i,
            r === `grid`
              ? (0, $.jsx)(Pn, {})
              : (0, $.jsx)(`div`, {
                  className: g(`grid`, Un(n)),
                  children: (0, $.jsx)(Fn, { shared: n }),
                }),
          ],
        })),
        (t[1] = n),
        (t[2] = r),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
function Un(e) {
  return e
    ? `grid-cols-[minmax(0,1fr)_minmax(120px,160px)_minmax(120px,160px)_auto] [@container_(max-width:720px)]:grid-cols-[minmax(0,1fr)_auto_auto_auto] [@container_(max-width:520px)]:grid-cols-[minmax(0,1fr)_auto]`
    : `grid-cols-[minmax(0,1fr)_minmax(120px,160px)_auto] [@container_(max-width:520px)]:grid-cols-[minmax(0,1fr)_auto]`;
}
function Wn(e) {
  let t = (0, Q.c)(12),
    { shared: n } = e,
    r = ne(`262557526`),
    i = ne(`60299493`),
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(`span`, {
        className: `min-w-0 flex-1`,
        children: (0, $.jsx)(O, {
          id: `appgenPage.list.site`,
          defaultMessage: `Site`,
          description: `Column header for a site in the Sites list`,
        }),
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] !== r || t[2] !== i
    ? ((o =
        r && i
          ? (0, $.jsx)(`span`, {
              className: `w-24 shrink-0 select-none [@container_(max-width:520px)]:hidden [@container_(max-width:720px)]:w-16`,
              children: (0, $.jsx)(O, {
                id: `appgenPage.list.pageViews`,
                defaultMessage: `30d Page Views`,
                description: `Column header above compact graphs and totals showing page views for each site over the past 30 days in the Sites list. 30d means 30 days.`,
              }),
            })
          : null),
      (t[1] = r),
      (t[2] = i),
      (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] === o
    ? (s = t[5])
    : ((s = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-4`,
        children: [a, o],
      })),
      (t[4] = o),
      (t[5] = s));
  let c;
  t[6] === n
    ? (c = t[7])
    : ((c = n
        ? (0, $.jsx)(`span`, {
            className: `ps-4 [@container_(max-width:520px)]:sr-only`,
            children: (0, $.jsx)(O, {
              id: `appgenPage.list.owner`,
              defaultMessage: `Owner`,
              description: `Column header for the owner of a shared site`,
            }),
          })
        : null),
      (t[6] = n),
      (t[7] = c));
  let l;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, $.jsx)(`span`, {
        className: `ps-4 [@container_(max-width:520px)]:sr-only`,
        children: (0, $.jsx)(O, {
          id: `appgenPage.list.sharedWith`,
          defaultMessage: `Shared with`,
          description: `Column header for who can access a site in the Sites list`,
        }),
      })),
      (t[8] = l))
    : (l = t[8]);
  let u;
  return (
    t[9] !== s || t[10] !== c
      ? ((u = (0, $.jsxs)(`div`, {
          className: `col-span-full grid grid-cols-subgrid border-b border-subtle px-4 py-2 text-xs leading-[18px] text-tertiary [&:has(+_[data-appgen-row]:hover)]:border-transparent`,
          children: [s, c, l],
        })),
        (t[9] = s),
        (t[10] = c),
        (t[11] = u))
      : (u = t[11]),
    u
  );
}
function Gn(e) {
  let t = (0, Q.c)(25),
    {
      hasAutomations: n,
      onEdit: r,
      onNavigateToSite: i,
      project: a,
      shared: o,
      viewMode: s,
    } = e,
    c = a.status === `suspended`,
    l = c ? null : a.live_url,
    u = o ? a.current_user_role === `owner` : a.current_user_role !== `editor`,
    d = u || a.current_user_role === `editor`,
    f = a.status === `active` && a.live_url == null,
    p;
  t[0] !== l || t[1] !== r || t[2] !== a
    ? ((p = (e) => r(a, l, e)), (t[0] = l), (t[1] = r), (t[2] = a), (t[3] = p))
    : (p = t[3]);
  let m;
  t[4] !== n ||
  t[5] !== r ||
  t[6] !== i ||
  t[7] !== a ||
  t[8] !== o ||
  t[9] !== s
    ? ((m = (e) =>
        s === `grid`
          ? (0, $.jsx)(qn, { actions: e, onEdit: r, project: a, shared: o })
          : (0, $.jsx)(Kn, {
              actions: e,
              hasAutomations: n,
              onEdit: r,
              onNavigateToSite: i,
              project: a,
              shared: o,
            })),
      (t[4] = n),
      (t[5] = r),
      (t[6] = i),
      (t[7] = a),
      (t[8] = o),
      (t[9] = s),
      (t[10] = m))
    : (m = t[10]);
  let h;
  return (
    t[11] !== u ||
    t[12] !== n ||
    t[13] !== c ||
    t[14] !== l ||
    t[15] !== i ||
    t[16] !== a.disabled_by ||
    t[17] !== a.id ||
    t[18] !== a.title ||
    t[19] !== d ||
    t[20] !== f ||
    t[21] !== p ||
    t[22] !== m ||
    t[23] !== s
      ? ((h = (0, $.jsx)(un, {
          canEdit: d,
          canManage: u,
          initialIsOwner: u,
          disabled: c,
          disabledBy: a.disabled_by,
          hasAutomations: n,
          liveUrl: l,
          projectId: a.id,
          projectTitle: a.title,
          surface: `sites`,
          unpublished: f,
          viewMode: s,
          onNavigateToSite: i,
          onEdit: p,
          children: m,
        })),
        (t[11] = u),
        (t[12] = n),
        (t[13] = c),
        (t[14] = l),
        (t[15] = i),
        (t[16] = a.disabled_by),
        (t[17] = a.id),
        (t[18] = a.title),
        (t[19] = d),
        (t[20] = f),
        (t[21] = p),
        (t[22] = m),
        (t[23] = s),
        (t[24] = h))
      : (h = t[24]),
    h
  );
}
function Kn(e) {
  let t = (0, Q.c)(78),
    {
      actions: n,
      hasAutomations: r,
      onEdit: i,
      onNavigateToSite: o,
      project: s,
      shared: c,
    } = e,
    u = Ae(p),
    d = ee(),
    f = ne(`262557526`),
    m = ne(`60299493`),
    h = s.live_url,
    _ = s.status === `suspended`,
    v = s.status === `active` && h == null,
    y = _ ? null : h,
    b = s.owner,
    x = c ? s.current_user_role === `owner` : s.current_user_role !== `editor`,
    S = x || s.current_user_role === `editor`,
    C;
  t[0] === s.disabled_by
    ? (C = t[1])
    : ((C = (0, $.jsx)(Dt, { disabledBy: s.disabled_by })),
      (t[0] = s.disabled_by),
      (t[1] = C));
  let w = C,
    T = !_ && `hover:bg-primary-ghost-hover`,
    E;
  t[2] === T
    ? (E = t[3])
    : ((E = g(
        `relative col-span-full grid min-h-[82px] grid-cols-subgrid items-center overflow-hidden rounded-xl px-4 py-4 select-none`,
        T,
      )),
      (t[2] = T),
      (t[3] = E));
  let D;
  t[4] !== y || t[5] !== S || t[6] !== d || t[7] !== s.title
    ? ((D =
        !S && y != null
          ? (0, $.jsx)(rt, {
              "aria-label": d.formatMessage(
                {
                  id: `appgenPage.visit`,
                  defaultMessage: `Visit {siteTitle}`,
                  description: `Accessible label for opening a live site from the sites list`,
                },
                { siteTitle: s.title },
              ),
              className: `absolute inset-0 cursor-interaction rounded-xl bg-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset`,
              href: y,
              initiator: `sites_library`,
              openTarget: `in-app-browser`,
            })
          : null),
      (t[4] = y),
      (t[5] = S),
      (t[6] = d),
      (t[7] = s.title),
      (t[8] = D))
    : (D = t[8]);
  let k;
  t[9] !== y ||
  t[10] !== S ||
  t[11] !== d ||
  t[12] !== _ ||
  t[13] !== i ||
  t[14] !== s ||
  t[15] !== u
    ? ((k = S
        ? (0, $.jsx)(`button`, {
            "aria-label": d.formatMessage(
              {
                id: `appgenPage.edit`,
                defaultMessage: `Edit {siteTitle}`,
                description: `Accessible label for starting a new conversation to edit a site from the sites list`,
              },
              { siteTitle: s.title },
            ),
            className: `absolute inset-0 cursor-interaction rounded-xl bg-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset`,
            disabled: _,
            type: `button`,
            onClick: () => {
              (a(u, {
                action:
                  Ge.CODEX_APPGEN_INTERACTION_ACTION_EDIT_WITH_CHAT_CLICKED,
                projectId: s.id,
                source: l.CODEX_APPGEN_INTERACTION_SOURCE_SITES,
              }),
                i(s, y, `edit`));
            },
          })
        : null),
      (t[9] = y),
      (t[10] = S),
      (t[11] = d),
      (t[12] = _),
      (t[13] = i),
      (t[14] = s),
      (t[15] = u),
      (t[16] = k))
    : (k = t[16]);
  let A;
  t[17] === s.screenshot_url
    ? (A = t[18])
    : ((A = (0, $.jsx)(Xn, {
        screenshotUrl: s.screenshot_url,
        viewMode: `list`,
      })),
      (t[17] = s.screenshot_url),
      (t[18] = A));
  let j;
  t[19] === s.title
    ? (j = t[20])
    : ((j = (0, $.jsx)(`span`, {
        className: `min-w-0 truncate text-base leading-6 text-default`,
        children: s.title,
      })),
      (t[19] = s.title),
      (t[20] = j));
  let M;
  t[21] !== r || t[22] !== o || t[23] !== s.id
    ? ((M = r
        ? (0, $.jsx)(Jn, { projectId: s.id, onNavigateToSite: o })
        : null),
      (t[21] = r),
      (t[22] = o),
      (t[23] = s.id),
      (t[24] = M))
    : (M = t[24]);
  let N;
  t[25] !== w || t[26] !== _ || t[27] !== s.disabled_by
    ? ((N = _
        ? (0, $.jsx)(U, {
            interactive: s.disabled_by === `openai`,
            tooltipContent: w,
            children: (0, $.jsx)(ot, {
              className: `pointer-events-auto shrink-0 px-1.5 py-0.5 text-xs font-medium`,
              children: (0, $.jsx)(O, {
                id: `appgenPage.disabledBadge`,
                defaultMessage: `Disabled`,
                description: `Status badge shown next to a site name when the site is disabled`,
              }),
            }),
          })
        : null),
      (t[25] = w),
      (t[26] = _),
      (t[27] = s.disabled_by),
      (t[28] = N))
    : (N = t[28]);
  let P;
  t[29] !== j || t[30] !== M || t[31] !== N
    ? ((P = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [j, M, N],
      })),
      (t[29] = j),
      (t[30] = M),
      (t[31] = N),
      (t[32] = P))
    : (P = t[32]);
  let F;
  t[33] === s.updated_at
    ? (F = t[34])
    : ((F = (0, $.jsx)(mn, { dateString: s.updated_at })),
      (t[33] = s.updated_at),
      (t[34] = F));
  let I;
  t[35] === v
    ? (I = t[36])
    : ((I = v
        ? (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsx)(`span`, {
                "aria-hidden": !0,
                className: `size-0.5 shrink-0 rounded-full bg-text-tertiary`,
              }),
              (0, $.jsx)(`span`, {
                className: `truncate`,
                children: (0, $.jsx)(O, {
                  id: `appgenPage.notPublished`,
                  defaultMessage: `Not published`,
                  description: `Sites row status for a Site that has not been published`,
                }),
              }),
            ],
          })
        : null),
      (t[35] = v),
      (t[36] = I));
  let L;
  t[37] === s.sharing
    ? (L = t[38])
    : ((L = (0, $.jsx)(Bt, {
        accessState: s.sharing,
        "aria-hidden": !0,
        className: `icon-xs hidden shrink-0 [@container_(max-width:520px)]:block`,
      })),
      (t[37] = s.sharing),
      (t[38] = L));
  let R;
  t[39] !== F || t[40] !== I || t[41] !== L
    ? ((R = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-1.5 text-sm leading-5 text-secondary`,
        children: [F, I, L],
      })),
      (t[39] = F),
      (t[40] = I),
      (t[41] = L),
      (t[42] = R))
    : (R = t[42]);
  let z;
  t[43] !== P || t[44] !== R
    ? ((z = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col gap-px`,
        children: [P, R],
      })),
      (t[43] = P),
      (t[44] = R),
      (t[45] = z))
    : (z = t[45]);
  let B;
  t[46] !== f ||
  t[47] !== x ||
  t[48] !== _ ||
  t[49] !== o ||
  t[50] !== s.id ||
  t[51] !== s.title ||
  t[52] !== m ||
  t[53] !== v
    ? ((B =
        f && m && x && !_ && !v
          ? (0, $.jsx)(tn, {
              onNavigateToSite: o,
              projectId: s.id,
              projectTitle: s.title,
            })
          : null),
      (t[46] = f),
      (t[47] = x),
      (t[48] = _),
      (t[49] = o),
      (t[50] = s.id),
      (t[51] = s.title),
      (t[52] = m),
      (t[53] = v),
      (t[54] = B))
    : (B = t[54]);
  let te;
  t[55] !== z || t[56] !== B || t[57] !== A
    ? ((te = (0, $.jsxs)(`div`, {
        className: `pointer-events-none relative z-10 flex min-w-0 items-center gap-4`,
        children: [A, z, B],
      })),
      (t[55] = z),
      (t[56] = B),
      (t[57] = A),
      (t[58] = te))
    : (te = t[58]);
  let V;
  t[59] !== b?.email ||
  t[60] !== b?.name ||
  t[61] !== s.current_user_role ||
  t[62] !== c
    ? ((V = c
        ? (0, $.jsx)(Yn, {
            ownerName: b?.name ?? b?.email,
            isCurrentUser: s.current_user_role === `owner`,
          })
        : null),
      (t[59] = b?.email),
      (t[60] = b?.name),
      (t[61] = s.current_user_role),
      (t[62] = c),
      (t[63] = V))
    : (V = t[63]);
  let H;
  t[64] !== x ||
  t[65] !== _ ||
  t[66] !== s.id ||
  t[67] !== s.sharing ||
  t[68] !== s.title
    ? ((H = (0, $.jsx)(Qn, {
        accessState: s.sharing,
        canManage: x,
        disabled: _,
        projectId: s.id,
        projectTitle: s.title,
        viewMode: `list`,
      })),
      (t[64] = x),
      (t[65] = _),
      (t[66] = s.id),
      (t[67] = s.sharing),
      (t[68] = s.title),
      (t[69] = H))
    : (H = t[69]);
  let re;
  return (
    t[70] !== n ||
    t[71] !== te ||
    t[72] !== V ||
    t[73] !== H ||
    t[74] !== E ||
    t[75] !== D ||
    t[76] !== k
      ? ((re = (0, $.jsxs)(`div`, {
          className: E,
          "data-appgen-row": !0,
          children: [D, k, te, V, H, n],
        })),
        (t[70] = n),
        (t[71] = te),
        (t[72] = V),
        (t[73] = H),
        (t[74] = E),
        (t[75] = D),
        (t[76] = k),
        (t[77] = re))
      : (re = t[77]),
    re
  );
}
function qn(e) {
  let t = (0, Q.c)(54),
    { actions: n, onEdit: r, project: i, shared: o } = e,
    s = Ae(p),
    c = ee(),
    u = i.live_url,
    d = i.status === `suspended`,
    f = d ? null : u,
    m = o ? i.current_user_role === `owner` : i.current_user_role !== `editor`,
    h = m || i.current_user_role === `editor`,
    _;
  t[0] === i.disabled_by
    ? (_ = t[1])
    : ((_ = (0, $.jsx)(Dt, { disabledBy: i.disabled_by })),
      (t[0] = i.disabled_by),
      (t[1] = _));
  let v = _,
    y;
  t[2] !== f || t[3] !== h || t[4] !== c || t[5] !== i.title
    ? ((y =
        !h && f != null
          ? (0, $.jsx)(rt, {
              "aria-label": c.formatMessage(
                {
                  id: `appgenPage.visit`,
                  defaultMessage: `Visit {siteTitle}`,
                  description: `Accessible label for opening a live site from the sites grid`,
                },
                { siteTitle: i.title },
              ),
              className: `absolute inset-0 cursor-interaction rounded-2xl bg-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset`,
              href: f,
              initiator: `sites_library`,
            })
          : null),
      (t[2] = f),
      (t[3] = h),
      (t[4] = c),
      (t[5] = i.title),
      (t[6] = y))
    : (y = t[6]);
  let b;
  t[7] !== f ||
  t[8] !== h ||
  t[9] !== c ||
  t[10] !== d ||
  t[11] !== r ||
  t[12] !== i ||
  t[13] !== s
    ? ((b = h
        ? (0, $.jsx)(`button`, {
            "aria-label": c.formatMessage(
              {
                id: `appgenPage.edit`,
                defaultMessage: `Edit {siteTitle}`,
                description: `Accessible label for starting a new conversation to edit a site from the sites list`,
              },
              { siteTitle: i.title },
            ),
            className: `absolute inset-0 cursor-interaction rounded-2xl bg-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset`,
            disabled: d,
            type: `button`,
            onClick: () => {
              (a(s, {
                action:
                  Ge.CODEX_APPGEN_INTERACTION_ACTION_EDIT_WITH_CHAT_CLICKED,
                projectId: i.id,
                source: l.CODEX_APPGEN_INTERACTION_SOURCE_SITES,
              }),
                r(i, f, `edit`));
            },
          })
        : null),
      (t[7] = f),
      (t[8] = h),
      (t[9] = c),
      (t[10] = d),
      (t[11] = r),
      (t[12] = i),
      (t[13] = s),
      (t[14] = b))
    : (b = t[14]);
  let x;
  t[15] === i.screenshot_url
    ? (x = t[16])
    : ((x = (0, $.jsx)(Xn, {
        screenshotUrl: i.screenshot_url,
        viewMode: `grid`,
      })),
      (t[15] = i.screenshot_url),
      (t[16] = x));
  let S = !d && `group-hover/site-card:bg-primary-ghost-hover`,
    C;
  t[17] === S
    ? (C = t[18])
    : ((C = g(
        `pointer-events-none relative z-10 grid h-16 min-w-0 shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center border-t border-subtle`,
        S,
      )),
      (t[17] = S),
      (t[18] = C));
  let w;
  t[19] === i.title
    ? (w = t[20])
    : ((w = (0, $.jsx)(`span`, {
        className: `min-w-0 truncate text-sm leading-5 font-medium text-default`,
        children: i.title,
      })),
      (t[19] = i.title),
      (t[20] = w));
  let T;
  t[21] !== v || t[22] !== d || t[23] !== i.disabled_by
    ? ((T = d
        ? (0, $.jsx)(U, {
            interactive: i.disabled_by === `openai`,
            tooltipContent: v,
            children: (0, $.jsx)(ot, {
              className: `pointer-events-auto shrink-0 px-1.5 py-0.5 text-xs font-medium`,
              children: (0, $.jsx)(O, {
                id: `appgenPage.disabledBadge`,
                defaultMessage: `Disabled`,
                description: `Status badge shown next to a site name when the site is disabled`,
              }),
            }),
          })
        : null),
      (t[21] = v),
      (t[22] = d),
      (t[23] = i.disabled_by),
      (t[24] = T))
    : (T = t[24]);
  let E;
  t[25] !== w || t[26] !== T
    ? ((E = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [w, T],
      })),
      (t[25] = w),
      (t[26] = T),
      (t[27] = E))
    : (E = t[27]);
  let D;
  t[28] !== m ||
  t[29] !== d ||
  t[30] !== i.id ||
  t[31] !== i.sharing ||
  t[32] !== i.title
    ? ((D = (0, $.jsx)(Qn, {
        accessState: i.sharing,
        canManage: m,
        disabled: d,
        projectId: i.id,
        projectTitle: i.title,
        viewMode: `grid`,
      })),
      (t[28] = m),
      (t[29] = d),
      (t[30] = i.id),
      (t[31] = i.sharing),
      (t[32] = i.title),
      (t[33] = D))
    : (D = t[33]);
  let k;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, $.jsx)(`span`, {
        "aria-hidden": !0,
        className: `size-0.5 shrink-0 rounded-full bg-text-tertiary`,
      })),
      (t[34] = k))
    : (k = t[34]);
  let A;
  t[35] === i.updated_at
    ? (A = t[36])
    : ((A = (0, $.jsx)(`span`, {
        className: `shrink-0 whitespace-nowrap`,
        children: (0, $.jsx)(mn, { dateString: i.updated_at }),
      })),
      (t[35] = i.updated_at),
      (t[36] = A));
  let j;
  t[37] !== D || t[38] !== A
    ? ((j = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-1.5 text-xs leading-4 text-secondary`,
        children: [D, k, A],
      })),
      (t[37] = D),
      (t[38] = A),
      (t[39] = j))
    : (j = t[39]);
  let M;
  t[40] !== j || t[41] !== E
    ? ((M = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-1 ps-3`,
        children: [E, j],
      })),
      (t[40] = j),
      (t[41] = E),
      (t[42] = M))
    : (M = t[42]);
  let N;
  t[43] === n
    ? (N = t[44])
    : ((N = (0, $.jsx)(`div`, {
        className: `pointer-events-auto relative z-10 flex items-center gap-1 pe-2`,
        children: n,
      })),
      (t[43] = n),
      (t[44] = N));
  let P;
  t[45] !== M || t[46] !== N || t[47] !== C
    ? ((P = (0, $.jsxs)(`div`, { className: C, children: [M, N] })),
      (t[45] = M),
      (t[46] = N),
      (t[47] = C),
      (t[48] = P))
    : (P = t[48]);
  let F;
  return (
    t[49] !== P || t[50] !== y || t[51] !== b || t[52] !== x
      ? ((F = (0, $.jsxs)(`article`, {
          className: `group/site-card relative flex h-64 min-w-0 flex-col overflow-hidden rounded-2xl border border-subtle bg-surface-card shadow-card`,
          children: [y, b, x, P],
        })),
        (t[49] = P),
        (t[50] = y),
        (t[51] = b),
        (t[52] = x),
        (t[53] = F))
      : (F = t[53]),
    F
  );
}
function Jn(e) {
  let t = (0, Q.c)(13),
    { projectId: n, onNavigateToSite: r } = e,
    i = be(),
    a = ee(),
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = a.formatMessage({
        id: `appgenAutomations.indicator`,
        defaultMessage: `View this Site’s schedules`,
        description: `Tooltip and accessible label for the clock icon on a Site with scheduled tasks`,
      })),
      (t[0] = a),
      (t[1] = o));
  let s = o,
    c;
  t[2] !== i || t[3] !== r || t[4] !== n
    ? ((c = () => void (r ?? i)(Ce(n))),
      (t[2] = i),
      (t[3] = r),
      (t[4] = n),
      (t[5] = c))
    : (c = t[5]);
  let l;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, $.jsx)(We, {})), (t[6] = l))
    : (l = t[6]);
  let u;
  t[7] !== s || t[8] !== c
    ? ((u = (0, $.jsx)(T, {
        "aria-label": s,
        className: `pointer-events-auto`,
        color: `ghost`,
        radius: `full`,
        size: `compact`,
        uniform: !0,
        onClick: c,
        children: l,
      })),
      (t[7] = s),
      (t[8] = c),
      (t[9] = u))
    : (u = t[9]);
  let d;
  return (
    t[10] !== s || t[11] !== u
      ? ((d = (0, $.jsx)(U, { tooltipContent: s, children: u })),
        (t[10] = s),
        (t[11] = u),
        (t[12] = d))
      : (d = t[12]),
    d
  );
}
function Yn(e) {
  let t = (0, Q.c)(13),
    { ownerName: n, isCurrentUser: r } = e,
    i = ee(),
    a;
  t[0] !== i || t[1] !== r || t[2] !== n
    ? ((a = r
        ? i.formatMessage({
            id: `appgenPage.ownerYou`,
            defaultMessage: `You`,
            description: `Owner label for a site owned by the current user`,
          })
        : n?.trim() || null),
      (t[0] = i),
      (t[1] = r),
      (t[2] = n),
      (t[3] = a))
    : (a = t[3]);
  let o = a,
    s;
  t[4] === o
    ? (s = t[5])
    : ((s = (0, $.jsx)(bt, { alt: ``, name: o, size: `response`, src: null })),
      (t[4] = o),
      (t[5] = s));
  let c;
  t[6] === o
    ? (c = t[7])
    : ((c =
        o ??
        (0, $.jsx)(O, {
          id: `appgenPage.ownerUnavailable`,
          defaultMessage: `Owner unavailable`,
          description: `Fallback shown when a shared site's owner display is unavailable`,
        })),
      (t[6] = o),
      (t[7] = c));
  let l;
  t[8] === c
    ? (l = t[9])
    : ((l = (0, $.jsx)(`span`, {
        className: `truncate text-default [@container_(max-width:520px)]:sr-only`,
        children: c,
      })),
      (t[8] = c),
      (t[9] = l));
  let u;
  return (
    t[10] !== s || t[11] !== l
      ? ((u = (0, $.jsxs)(`div`, {
          className: `pointer-events-none relative z-10 flex min-w-0 items-center gap-2 ps-4 text-sm leading-5 [@container_(max-width:520px)]:sr-only`,
          children: [s, l],
        })),
        (t[10] = s),
        (t[11] = l),
        (t[12] = u))
      : (u = t[12]),
    u
  );
}
function Xn(e) {
  let t = (0, Q.c)(16),
    { screenshotUrl: n, viewMode: r } = e,
    { data: i, isError: a } = D(n),
    [o, s] = (0, er.useState)(null),
    c = i != null && i === o;
  if (n == null || a) {
    let e;
    return (
      t[0] === r
        ? (e = t[1])
        : ((e = (0, $.jsx)(Zn, { viewMode: r })), (t[0] = r), (t[1] = e)),
      e
    );
  }
  let l =
      r === `grid` ? `min-h-0 flex-1` : `h-[50px] w-20 shrink-0 rounded-[6px]`,
    u;
  t[2] === l
    ? (u = t[3])
    : ((u = g(
        `pointer-events-none relative z-10 overflow-hidden bg-surface-secondary`,
        l,
      )),
      (t[2] = l),
      (t[3] = u));
  let d = !c,
    f;
  t[4] === d
    ? (f = t[5])
    : ((f = (0, $.jsx)(Y, {
        animate: d,
        className: `absolute inset-0 rounded-none`,
        size: `fill`,
        variant: `chatgpt-project`,
      })),
      (t[4] = d),
      (t[5] = f));
  let p;
  t[6] !== c || t[7] !== i
    ? ((p =
        i == null
          ? null
          : (0, $.jsx)(`img`, {
              alt: ``,
              className: g(
                `relative size-full object-cover motion-safe:transition-opacity motion-safe:duration-relaxed`,
                c ? `opacity-100` : `opacity-0`,
              ),
              loading: `lazy`,
              src: i,
              onLoad: () => s(i),
            })),
      (t[6] = c),
      (t[7] = i),
      (t[8] = p))
    : (p = t[8]);
  let m;
  t[9] === r
    ? (m = t[10])
    : ((m =
        r === `list`
          ? (0, $.jsx)(`span`, {
              "aria-hidden": !0,
              className: `pointer-events-none absolute inset-0 rounded-[6px] shadow-[inset_0_0_0_1px_var(--color-border)]`,
            })
          : null),
      (t[9] = r),
      (t[10] = m));
  let h;
  return (
    t[11] !== u || t[12] !== f || t[13] !== p || t[14] !== m
      ? ((h = (0, $.jsxs)(`div`, { className: u, children: [f, p, m] })),
        (t[11] = u),
        (t[12] = f),
        (t[13] = p),
        (t[14] = m),
        (t[15] = h))
      : (h = t[15]),
    h
  );
}
function Zn(e) {
  let t = (0, Q.c)(8),
    { viewMode: n } = e,
    r = n === void 0 ? `list` : n,
    i =
      r === `grid` ? `min-h-0 flex-1` : `h-[50px] w-20 shrink-0 rounded-[6px]`,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = g(`pointer-events-none relative z-10 overflow-hidden`, i)),
      (t[0] = i),
      (t[1] = a));
  let o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, $.jsx)(vn, { className: `size-full` })), (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] === r
    ? (s = t[4])
    : ((s =
        r === `list`
          ? (0, $.jsx)(`span`, {
              "aria-hidden": !0,
              className: `pointer-events-none absolute inset-0 rounded-[6px] shadow-[inset_0_0_0_1px_var(--color-border)]`,
            })
          : null),
      (t[3] = r),
      (t[4] = s));
  let c;
  return (
    t[5] !== a || t[6] !== s
      ? ((c = (0, $.jsxs)(`div`, { className: a, children: [o, s] })),
        (t[5] = a),
        (t[6] = s),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function Qn(e) {
  let t = (0, Q.c)(35),
    {
      accessState: n,
      canManage: r,
      disabled: i,
      projectId: a,
      projectTitle: o,
      viewMode: s,
    } = e,
    l = r === void 0 || r,
    u = i !== void 0 && i,
    d = Ae(p),
    f;
  t[0] === n
    ? (f = t[1])
    : ((f = (0, $.jsx)(Bt, {
        className: `icon-xs shrink-0`,
        accessState: n,
        "aria-hidden": !0,
      })),
      (t[0] = n),
      (t[1] = f));
  let m = s === `list` && `[@container_(max-width:520px)]:sr-only`,
    h;
  t[2] === m ? (h = t[3]) : ((h = g(`truncate`, m)), (t[2] = m), (t[3] = h));
  let _;
  t[4] === n ? (_ = t[5]) : ((_ = Ht(n)), (t[4] = n), (t[5] = _));
  let v;
  t[6] !== n || t[7] !== _
    ? ((v = (0, $.jsx)(O, { ..._, values: n })),
      (t[6] = n),
      (t[7] = _),
      (t[8] = v))
    : (v = t[8]);
  let y;
  t[9] !== h || t[10] !== v
    ? ((y = (0, $.jsx)(`span`, { className: h, children: v })),
      (t[9] = h),
      (t[10] = v),
      (t[11] = y))
    : (y = t[11]);
  let b;
  t[12] !== f || t[13] !== y
    ? ((b = (0, $.jsxs)($.Fragment, { children: [f, y] })),
      (t[12] = f),
      (t[13] = y),
      (t[14] = b))
    : (b = t[14]);
  let x = b;
  if (!l) {
    let e =
        s === `list`
          ? `ps-4 text-sm leading-5 text-default [@container_(max-width:520px)]:sr-only`
          : `text-xs leading-4 text-secondary`,
      n;
    t[15] === e
      ? (n = t[16])
      : ((n = g(
          `pointer-events-none relative z-10 flex min-w-0 items-center gap-1.5 justify-self-start`,
          e,
        )),
        (t[15] = e),
        (t[16] = n));
    let r;
    return (
      t[17] !== x || t[18] !== n
        ? ((r = (0, $.jsx)(`div`, { className: n, children: x })),
          (t[17] = x),
          (t[18] = n),
          (t[19] = r))
        : (r = t[19]),
      r
    );
  }
  let S =
      s === `list`
        ? `ps-4 text-sm leading-5 text-default [@container_(max-width:520px)]:sr-only [@container_(max-width:520px)]:focus:not-sr-only`
        : `text-xs leading-4 text-secondary`,
    C;
  t[20] === S
    ? (C = t[21])
    : ((C = g(
        `pointer-events-auto relative z-10 min-w-0 gap-1.5 justify-self-start text-start underline-offset-2 hover:underline focus-visible:underline disabled:opacity-50 disabled:hover:no-underline`,
        S,
      )),
      (t[20] = S),
      (t[21] = C));
  let w;
  t[22] !== l || t[23] !== a || t[24] !== o || t[25] !== d
    ? ((w = () =>
        Kt(d, a, {
          initialIsOwner: l,
          initialProjectTitle: o,
          source: c.CODEX_SITES_SHARING_SOURCE_SITES_ACCESS_BADGE,
        })),
      (t[22] = l),
      (t[23] = a),
      (t[24] = o),
      (t[25] = d),
      (t[26] = w))
    : (w = t[26]);
  let E;
  t[27] === o
    ? (E = t[28])
    : ((E = (0, $.jsx)(`span`, {
        className: `sr-only`,
        children: (0, $.jsx)(O, {
          id: `appgenPage.openSharingSettings`,
          defaultMessage: `, open sharing settings for {siteTitle}`,
          description: `Additional accessible button label for opening site sharing settings from the sites list access status`,
          values: { siteTitle: o },
        }),
      })),
      (t[27] = o),
      (t[28] = E));
  let D;
  return (
    t[29] !== x || t[30] !== u || t[31] !== C || t[32] !== w || t[33] !== E
      ? ((D = (0, $.jsxs)(T, {
          className: C,
          color: `ghostMuted`,
          disabled: u,
          size: `inline`,
          onClick: w,
          children: [x, E],
        })),
        (t[29] = x),
        (t[30] = u),
        (t[31] = C),
        (t[32] = w),
        (t[33] = E),
        (t[34] = D))
      : (D = t[34]),
    D
  );
}
var Q, $n, er, $;
function tr() {
  return (tr = e(() => {
    ((Q = J()),
      E(),
      He(),
      Fe(),
      Re(),
      _e(),
      z(),
      ($n = t(Ee(), 1)),
      K(),
      (er = de()),
      A(),
      W(),
      ue(),
      ct(),
      at(),
      j(),
      tt(),
      I(),
      Ve(),
      yt(),
      et(),
      Pt(),
      _t(),
      ht(),
      it(),
      P(),
      Xe(),
      It(),
      G(),
      qe(),
      x(),
      V(),
      h(),
      m(),
      we(),
      cn(),
      Ut(),
      Vt(),
      Oe(),
      Mt(),
      Et(),
      pn(),
      Ue(),
      C(),
      xt(),
      _n(),
      Jt(),
      Zt(),
      qt(),
      xn(),
      Ot(),
      ($ = he()));
  }))();
}
export { xn as a, vn as i, jn as n, un as o, tr as r, pn as s, Sn as t };
//# sourceMappingURL=appgen-page-51afb3676471.js.map
