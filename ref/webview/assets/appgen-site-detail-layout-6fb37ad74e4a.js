import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  A5 as t,
  Abt as n,
  Apt as r,
  B2 as i,
  B5t as a,
  Czt as o,
  Dit as s,
  Ebt as c,
  Eit as l,
  Ey as u,
  Fy as d,
  GJt as f,
  GMt as p,
  HMt as m,
  KJt as h,
  LE as g,
  Lbt as _,
  ME as v,
  Mbt as ee,
  Mdt as te,
  NE as ne,
  Nin as y,
  Ny as b,
  Oin as x,
  PE as S,
  Pbt as re,
  QMt as ie,
  QT as ae,
  RE as oe,
  Rin as se,
  Szt as ce,
  Ty as C,
  V2 as w,
  WMt as le,
  X4 as ue,
  XT as T,
  Y5t as E,
  _7t as de,
  _Yt as fe,
  c6 as pe,
  cfn as me,
  clt as he,
  dYt as ge,
  eln as D,
  f7t as O,
  gYt as k,
  i7t as _e,
  jbt as ve,
  jjt as ye,
  kjt as be,
  kpt as A,
  llt as xe,
  m7t as Se,
  pdt as Ce,
  rNt as we,
  sfn as j,
  uYt as Te,
  vtt as M,
  wdt as N,
  xzt as Ee,
  y7t as De,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as P,
  CHt as Oe,
  GFn as F,
  JO as I,
  KFn as ke,
  Mqt as L,
  QGt as R,
  SHt as Ae,
  Uln as z,
  Uz as je,
  Vln as B,
  Wz as Me,
  XS as V,
  YO as H,
  ZGt as Ne,
  ZS as U,
  eKt as W,
  eyn as G,
  iet as Pe,
  jqt as K,
  net as Fe,
  qFn as q,
  rIt as Ie,
  ret as Le,
  tyn as Re,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as ze,
  i as Be,
  t as Ve,
} from "./appgen-sites-query-f0db8de26ce5.js";
import { n as He, t as Ue } from "./appgen-disabled-tooltip-538c69e7dfcf.js";
import { n as We, r as Ge } from "./start-appgen-conversation-e7214e9e701c.js";
function Ke() {
  let e = (0, Ye.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, J.jsxs)(`div`, {
          className: `flex flex-col gap-10`,
          "aria-busy": `true`,
          role: `status`,
          children: [
            (0, J.jsx)(`span`, {
              className: `sr-only`,
              children: (0, J.jsx)(y, {
                id: `appgenSettings.loading`,
                defaultMessage: `Loading site settings…`,
                description: `Accessible status while the Site settings page or dialog loads its initial data and displays placeholder rows`,
              }),
            }),
            [
              { key: `general`, rows: 5 },
              { key: `environment`, rows: 2 },
              { key: `danger`, rows: 1 },
            ].map(qe),
          ],
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function qe(e) {
  let { key: t, rows: n } = e;
  return (0, J.jsxs)(
    V,
    {
      children: [
        (0, J.jsx)(V.Header, {
          title: (0, J.jsx)(F, { className: `w-32`, size: `lg` }),
          subtitle: (0, J.jsx)(F, { className: `mt-2 w-1/2`, size: `sm` }),
        }),
        (0, J.jsx)(V.Content, {
          children: (0, J.jsx)(C, {
            variant: `flat`,
            children: Array.from({ length: n }, Je),
          }),
        }),
      ],
    },
    t,
  );
}
function Je(e, t) {
  return (0, J.jsx)(
    b,
    {
      layout: `split`,
      label: (0, J.jsx)(F, { className: `w-24`, size: `md` }),
      description: (0, J.jsx)(F, { className: `mt-2 w-40`, size: `sm` }),
      control: (0, J.jsx)(`div`, {
        className: `h-9 w-40`,
        children: (0, J.jsx)(F, { size: `fill` }),
      }),
    },
    t,
  );
}
var Ye, J;
function Xe() {
  return (Xe = e(() => {
    ((Ye = j()), x(), q(), U(), d(), u(), (J = D()));
  }))();
}
function Ze(e) {
  let t = (0, Qe.c)(7),
    { navigation: n, to: r } = e,
    i = n?.onNavigate,
    o,
    s;
  (t[0] !== i || t[1] !== r
    ? ((o = () => {
        i?.(r, { replace: !0 });
      }),
      (s = [i, r]),
      (t[0] = i),
      (t[1] = r),
      (t[2] = o),
      (t[3] = s))
    : ((o = t[2]), (s = t[3])),
    (0, $e.useEffect)(o, s));
  let c;
  return (
    t[4] !== i || t[5] !== r
      ? ((c = i == null ? (0, et.jsx)(a, { replace: !0, to: r }) : null),
        (t[4] = i),
        (t[5] = r),
        (t[6] = c))
      : (c = t[6]),
    c
  );
}
var Qe, $e, et;
function tt() {
  return (tt = e(() => {
    ((Qe = j()), ($e = me()), E(), (et = D()));
  }))();
}
function nt(e) {
  let t = (0, it.c)(16),
    { disabled: n, isRefreshing: r, onRefresh: i } = e,
    a = n === void 0 || n,
    o = r !== void 0 && r,
    s = se(),
    c;
  t[0] !== s || t[1] !== o
    ? ((c = o
        ? s.formatMessage({
            id: `appgenSettings.database.refreshing.ariaLabel`,
            defaultMessage: `Refreshing database`,
            description: `Accessible label while refreshing live Site database data`,
          })
        : s.formatMessage({
            id: `appgenSettings.database.refresh.ariaLabel`,
            defaultMessage: `Refresh database`,
            description: `Accessible label for refreshing live Site database data`,
          })),
      (t[0] = s),
      (t[1] = o),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] === o
    ? (l = t[4])
    : ((l = o ? null : (0, Y.jsx)(g, { asset: he })), (t[3] = o), (t[4] = l));
  let u;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Y.jsx)(y, {
        id: `appgenSettings.database.refresh`,
        defaultMessage: `Refresh`,
        description: `Button label for refreshing live Site database data`,
      })),
      (t[5] = u))
    : (u = t[5]);
  let d;
  t[6] !== a || t[7] !== o || t[8] !== i || t[9] !== c || t[10] !== l
    ? ((d = (0, Y.jsxs)(v, {
        "aria-label": c,
        color: `outline`,
        disabled: a,
        loading: o,
        size: `toolbar`,
        type: `button`,
        onClick: i,
        children: [l, u],
      })),
      (t[6] = a),
      (t[7] = o),
      (t[8] = i),
      (t[9] = c),
      (t[10] = l),
      (t[11] = d))
    : (d = t[11]);
  let f, p;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Y.jsx)(y, {
        id: `appgenSettings.database.description`,
        defaultMessage: `View the data used by your live site`,
        description: `Description for the Site database viewer`,
      })),
      (p = (0, Y.jsx)(y, {
        id: `appgenSettings.database.title`,
        defaultMessage: `Database`,
        description: `Heading for the Site database viewer`,
      })),
      (t[12] = f),
      (t[13] = p))
    : ((f = t[12]), (p = t[13]));
  let m;
  return (
    t[14] === d
      ? (m = t[15])
      : ((m = (0, Y.jsx)(V.Header, {
          size: `base`,
          actions: d,
          subtitle: f,
          title: p,
        })),
        (t[14] = d),
        (t[15] = m)),
    m
  );
}
function rt(e) {
  let t = (0, it.c)(9),
    { disabled: n, filter: r, onCreate: i } = e,
    a = n === void 0 || n,
    o,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Y.jsx)(y, {
        id: `appgenAutomations.title`,
        defaultMessage: `Scheduled tasks`,
        description: `Heading for the list of a Site's cloud scheduled tasks`,
      })),
      (s = (0, Y.jsx)(y, {
        id: `appgenAutomations.description`,
        defaultMessage: `Update your site automatically on a schedule`,
        description: `Description of the Site Scheduled tab`,
      })),
      (t[0] = o),
      (t[1] = s))
    : ((o = t[0]), (s = t[1]));
  let c;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Y.jsx)(y, {
        id: `appgenAutomations.createTask`,
        defaultMessage: `Create task`,
        description: `Button to open the existing cloud task setup for this Site`,
      })),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] !== a || t[4] !== i
    ? ((l = (0, Y.jsx)(v, {
        color: `outlineSurface`,
        radius: `large`,
        size: `composerSmLabel`,
        disabled: a,
        onClick: i,
        children: c,
      })),
      (t[3] = a),
      (t[4] = i),
      (t[5] = l))
    : (l = t[5]);
  let u;
  return (
    t[6] !== r || t[7] !== l
      ? ((u = (0, Y.jsx)(V.Header, {
          size: `base`,
          subtitleWrap: `wrap`,
          title: o,
          subtitle: s,
          actions: (0, Y.jsxs)(`div`, {
            className: `flex items-center gap-2`,
            children: [r, l],
          }),
        })),
        (t[6] = r),
        (t[7] = l),
        (t[8] = u))
      : (u = t[8]),
    u
  );
}
var it, Y;
function at() {
  return (at = e(() => {
    ((it = j()), xe(), x(), S(), oe(), U(), (Y = D()));
  }))();
}
function ot(e) {
  let t = (0, dt.c)(7),
    { tab: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = n === `database` ? (0, X.jsx)(nt, {}) : (0, X.jsx)(rt, {})),
      (t[0] = n),
      (t[1] = r));
  let i;
  t[2] === n
    ? (i = t[3])
    : ((i = (0, X.jsx)(V.Content, {
        children:
          n === `database`
            ? (0, X.jsx)(C, { children: (0, X.jsx)(st, {}) })
            : (0, X.jsx)(lt, {}),
      })),
      (t[2] = n),
      (t[3] = i));
  let a;
  return (
    t[4] !== r || t[5] !== i
      ? ((a = (0, X.jsxs)(V, { children: [r, i] })),
        (t[4] = r),
        (t[5] = i),
        (t[6] = a))
      : (a = t[6]),
    a
  );
}
function st(e) {
  let t = (0, dt.c)(7),
    { children: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r =
        n ??
        (0, X.jsx)(y, {
          id: `appgenSettings.database.loading`,
          defaultMessage: `Loading database…`,
          description: `Loading status while Site database metadata is being loaded`,
        })),
      (t[0] = n),
      (t[1] = r));
  let i;
  t[2] === r
    ? (i = t[3])
    : ((i = (0, X.jsx)(`span`, { className: `sr-only`, children: r })),
      (t[2] = r),
      (t[3] = i));
  let a;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = [0, 1, 2].map(ct)), (t[4] = a))
    : (a = t[4]);
  let o;
  return (
    t[5] === i
      ? (o = t[6])
      : ((o = (0, X.jsxs)(`div`, {
          className: `flex min-h-40 gap-4 px-4 py-8`,
          "aria-busy": `true`,
          role: `status`,
          children: [i, a],
        })),
        (t[5] = i),
        (t[6] = o)),
    o
  );
}
function ct(e) {
  return (0, X.jsx)(ke, { lines: 5 }, e);
}
function lt() {
  let e = (0, dt.c)(2),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, X.jsx)(`span`, {
        className: `sr-only`,
        children: (0, X.jsx)(y, {
          id: `appgenAutomations.loading`,
          defaultMessage: `Loading scheduled tasks…`,
          description: `Accessible loading status while the Scheduled tab for a Site loads its linked cloud tasks`,
        }),
      })),
      (e[0] = t))
    : (t = e[0]);
  let n;
  return (
    e[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, X.jsxs)(`div`, {
          "aria-busy": `true`,
          role: `status`,
          children: [
            t,
            (0, X.jsx)(C, {
              dividers: !1,
              children: (0, X.jsx)(`div`, {
                className: `p-3`,
                children: [0, 1, 2].map(ut),
              }),
            }),
          ],
        })),
        (e[1] = n))
      : (n = e[1]),
    n
  );
}
function ut(e) {
  return (0, X.jsxs)(
    `div`,
    {
      className: `flex min-w-0 flex-col gap-0.5 px-3 py-3`,
      children: [
        (0, X.jsx)(`div`, {
          className: `flex h-lh items-center text-sm`,
          children: (0, X.jsx)(F, { className: `w-32 max-w-full`, size: `md` }),
        }),
        (0, X.jsx)(`div`, {
          className: `flex h-4 items-center`,
          children: (0, X.jsx)(F, { className: `w-48 max-w-full`, size: `sm` }),
        }),
      ],
    },
    e,
  );
}
var dt, X;
function ft() {
  return (ft = e(() => {
    ((dt = j()), x(), q(), U(), u(), at(), (X = D()));
  }))();
}
function pt(e) {
  let t = (0, Z.c)(7),
    n = (0, Q.useContext)(wt);
  if (n != null) {
    let r;
    t[0] !== n || t[1] !== e.children
      ? ((r = e.children(n)), (t[0] = n), (t[1] = e.children), (t[2] = r))
      : (r = t[2]);
    let i;
    return (
      t[3] === r
        ? (i = t[4])
        : ((i = (0, $.jsx)($.Fragment, { children: r })),
          (t[3] = r),
          (t[4] = i)),
      i
    );
  }
  let r;
  return (
    t[5] === e
      ? (r = t[6])
      : ((r = (0, $.jsx)(Q.Suspense, {
          fallback: (0, $.jsx)(mt, { ...e, loadingOnly: !0 }, e.projectId),
          children: (0, $.jsx)(mt, { ...e }, e.projectId),
        })),
        (t[5] = e),
        (t[6] = r)),
    r
  );
}
function mt(e) {
  let t = (0, Z.c)(114),
    {
      children: i,
      loadingOnly: a,
      navigation: s,
      prefetchTab: l,
      projectId: u,
      selectedTab: d,
    } = e,
    m = a !== void 0 && a,
    h = Se(f),
    g = fe(),
    _ = _e(),
    v = se(),
    [te, ne] = (0, Q.useState)(!1),
    [b, x] = (0, Q.useState)(d === `settings`);
  b && d !== `settings` && x(!1);
  let S = Ie(),
    ie = le(`282477705`),
    ae = p(`282477705`),
    oe = De(we),
    C = le(`262557526`),
    w = le(`1912312436`),
    ue = p(`1912312436`),
    T;
  t[0] === u ? (T = t[1]) : ((T = Ve(u)), (t[0] = u), (t[1] = T));
  let { data: E, error: pe, isError: me, isLoading: he, refetch: D } = ge(T),
    O;
  if (E != null) O = E;
  else if (he) {
    let e;
    (t[2] !== u || t[3] !== g
      ? ((e = Be(g, u)), (t[2] = u), (t[3] = g), (t[4] = e))
      : (e = t[4]),
      (O = e));
  }
  let k = E != null,
    ye = d === `settings` && k,
    A;
  t[5] === ye ? (A = t[6]) : ((A = { enabled: ye }), (t[5] = ye), (t[6] = A));
  let { isLoading: xe } = de(Ce, u, A),
    j;
  t[7] !== u || t[8] !== h || t[9] !== d
    ? ((j = () => {
        let e;
        bb21: switch (d) {
          case `automations`:
            return;
          case `analytics`:
            e = ce.CODEX_APPGEN_INTERACTION_PAGE_ANALYTICS;
            break bb21;
          case `database`:
            e = ce.CODEX_APPGEN_INTERACTION_PAGE_DATABASE;
            break bb21;
          case `settings`:
            e = ce.CODEX_APPGEN_INTERACTION_PAGE_SETTINGS;
        }
        r(h, {
          action: Ee.CODEX_APPGEN_INTERACTION_ACTION_PAGE_VIEWED,
          page: e,
          projectId: u,
          source: o.CODEX_APPGEN_INTERACTION_SOURCE_SITE_DETAILS,
        });
      }),
      (t[7] = u),
      (t[8] = h),
      (t[9] = d),
      (t[10] = j))
    : (j = t[10]);
  let Te = (0, Q.useEffectEvent)(j),
    M =
      E == null ||
      m ||
      he ||
      me ||
      (d === `settings` && !k) ||
      d === `automations` ||
      (d === `analytics` && !C) ||
      (d === `database` && !w)
        ? null
        : `${E.id}:${d}`,
    N;
  t[11] !== Te || t[12] !== M
    ? ((N = () => {
        M != null && Te();
      }),
      (t[11] = Te),
      (t[12] = M),
      (t[13] = N))
    : (N = t[13]);
  let P;
  (t[14] === M ? (P = t[15]) : ((P = [M]), (t[14] = M), (t[15] = P)),
    (0, Q.useEffect)(N, P));
  let Oe = d === `automations` && (oe || ae),
    I =
      he ||
      m ||
      Oe ||
      (d === `database` && ue) ||
      (b && d === `settings` && xe);
  if (I) {
    let e;
    (t[16] !== u || t[17] !== g
      ? ((e = Be(g, u)), (t[16] = u), (t[17] = g), (t[18] = e))
      : (e = t[18]),
      (O = e));
  }
  let ke = E?.status === `suspended` ? null : E?.live_url;
  if (pe instanceof be && (pe.status === 403 || pe.status === 404)) {
    let e;
    return (
      t[19] === s
        ? (e = t[20])
        : ((e = (0, $.jsx)(Ze, { navigation: s, to: c })),
          (t[19] = s),
          (t[20] = e)),
      e
    );
  }
  if (d === `automations` && !Oe && (!ie || (E != null && !k))) {
    let e;
    t[21] === u ? (e = t[22]) : ((e = re(u)), (t[21] = u), (t[22] = e));
    let n;
    return (
      t[23] !== s || t[24] !== e
        ? ((n = (0, $.jsx)(Ze, { navigation: s, to: e })),
          (t[23] = s),
          (t[24] = e),
          (t[25] = n))
        : (n = t[25]),
      n
    );
  }
  let L;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = {
        key: `settings`,
        name: (0, $.jsx)(y, {
          id: `appgenSiteDetail.navigation.settings`,
          defaultMessage: `Settings`,
          description: `Tab label for Site settings`,
        }),
        panelId: Ct,
      }),
      (t[26] = L))
    : (L = t[26]);
  let R;
  if (
    t[27] !== C ||
    t[28] !== ie ||
    t[29] !== k ||
    t[30] !== w ||
    t[31] !== d
  ) {
    if (((R = [L]), C || d === `analytics`)) {
      let e;
      (t[33] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = {
            key: `analytics`,
            name: (0, $.jsx)(y, {
              id: `appgenSiteDetail.navigation.analytics`,
              defaultMessage: `Analytics`,
              description: `Tab label for Site analytics`,
            }),
            panelId: bt,
          }),
          (t[33] = e))
        : (e = t[33]),
        R.push(e));
    }
    if (w || d === `database`) {
      let e;
      (t[34] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = {
            key: `database`,
            name: (0, $.jsx)(y, {
              id: `appgenSiteDetail.navigation.database`,
              defaultMessage: `Database`,
              description: `Tab label for the Site database viewer`,
            }),
            panelId: xt,
          }),
          (t[34] = e))
        : (e = t[34]),
        R.push(e));
    }
    if (ie && k) {
      let e;
      (t[35] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = {
            key: `automations`,
            name: (0, $.jsx)(y, {
              id: `appgenSiteDetail.navigation.automations`,
              defaultMessage: `Scheduled`,
              description: `Tab label for a Site's cloud scheduled tasks`,
            }),
            panelId: St,
          }),
          (t[35] = e))
        : (e = t[35]),
        R.push(e));
    }
    ((t[27] = C),
      (t[28] = ie),
      (t[29] = k),
      (t[30] = w),
      (t[31] = d),
      (t[32] = R));
  } else R = t[32];
  let z, B;
  bb0: switch (d) {
    case `automations`: {
      z = St;
      let e;
      (t[36] === v
        ? (e = t[37])
        : ((e = v.formatMessage({
            id: `appgenSiteDetail.navigation.automations`,
            defaultMessage: `Scheduled`,
            description: `Tab label for a Site's cloud scheduled tasks`,
          })),
          (t[36] = v),
          (t[37] = e)),
        (B = e));
      break bb0;
    }
    case `settings`: {
      z = Ct;
      let e;
      (t[38] === v
        ? (e = t[39])
        : ((e = v.formatMessage({
            id: `appgenSiteDetail.navigation.settings`,
            defaultMessage: `Settings`,
            description: `Tab label for Site settings`,
          })),
          (t[38] = v),
          (t[39] = e)),
        (B = e));
      break bb0;
    }
    case `analytics`: {
      z = bt;
      let e;
      (t[40] === v
        ? (e = t[41])
        : ((e = v.formatMessage({
            id: `appgenSiteDetail.navigation.analytics`,
            defaultMessage: `Analytics`,
            description: `Tab label for Site analytics`,
          })),
          (t[40] = v),
          (t[41] = e)),
        (B = e));
      break bb0;
    }
    case `database`: {
      z = xt;
      let e;
      (t[42] === v
        ? (e = t[43])
        : ((e = v.formatMessage({
            id: `appgenSiteDetail.navigation.database`,
            defaultMessage: `Database`,
            description: `Tab label for the Site database viewer`,
          })),
          (t[42] = v),
          (t[43] = e)),
        (B = e));
    }
  }
  let Me;
  t[44] !== ke || t[45] !== h || t[46] !== I || t[47] !== E || t[48] !== S
    ? ((Me =
        E == null || I
          ? void 0
          : () => {
              (r(h, {
                action:
                  Ee.CODEX_APPGEN_INTERACTION_ACTION_EDIT_WITH_CHAT_CLICKED,
                projectId: E.id,
                source: o.CODEX_APPGEN_INTERACTION_SOURCE_SITE_DETAILS,
              }),
                Ge(h, S, {
                  type: `edit`,
                  liveUrl: ke,
                  projectId: E.id,
                  projectTitle: E.title,
                  latestEditContext: E.latest_edit_context,
                }));
            }),
      (t[44] = ke),
      (t[45] = h),
      (t[46] = I),
      (t[47] = E),
      (t[48] = S),
      (t[49] = Me))
    : (Me = t[49]);
  let V = Me,
    H;
  t[50] !== _ || t[51] !== s?.onNavigate
    ? ((H = () => {
        (s?.onNavigate ?? _)(`/sites`);
      }),
      (t[50] = _),
      (t[51] = s?.onNavigate),
      (t[52] = H))
    : (H = t[52]);
  let Ne;
  t[53] !== O || t[54] !== V || t[55] !== H
    ? ((Ne = (0, $.jsx)(gt, { site: O, onBack: H, onEdit: V })),
      (t[53] = O),
      (t[54] = V),
      (t[55] = H),
      (t[56] = Ne))
    : (Ne = t[56]);
  let U = Ne,
    W;
  if (I) {
    let e;
    if (d === `settings`) {
      let n;
      (t[57] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsx)(`div`, {
                className: `border-b border-subtle pb-6`,
                "aria-hidden": !0,
                children: (0, $.jsxs)(`div`, {
                  className: `flex items-center gap-4`,
                  children: [
                    (0, $.jsx)(`div`, {
                      className: `h-9 w-24`,
                      children: (0, $.jsx)(F, { size: `fill` }),
                    }),
                    (0, $.jsx)(F, { className: `w-24` }),
                  ],
                }),
              }),
              (0, $.jsx)(Ke, {}),
            ],
          })),
          (t[57] = n))
        : (n = t[57]),
        (e = n));
    } else if (d === `analytics`) {
      let n;
      (t[58] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(Le, { showIdentity: !1 })), (t[58] = n))
        : (n = t[58]),
        (e = n));
    } else {
      let n;
      t[59] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(`div`, {
            className: `border-b border-subtle pb-6`,
            "aria-hidden": !0,
            children: (0, $.jsx)(`div`, {
              className: `h-9 w-24`,
              children: (0, $.jsx)(F, { size: `fill` }),
            }),
          })),
          (t[59] = n))
        : (n = t[59]);
      let r;
      (t[60] === d
        ? (r = t[61])
        : ((r = (0, $.jsxs)($.Fragment, {
            children: [n, (0, $.jsx)(ot, { tab: d })],
          })),
          (t[60] = d),
          (t[61] = r)),
        (e = r));
    }
    let n;
    t[62] === O
      ? (n = t[63])
      : ((n =
          O == null
            ? (0, $.jsxs)(`div`, {
                className: `mb-2 flex min-w-0 items-center gap-4`,
                "aria-hidden": !0,
                children: [
                  (0, $.jsx)(`div`, {
                    className: `aspect-video w-28 shrink-0`,
                    children: (0, $.jsx)(F, { size: `fill` }),
                  }),
                  (0, $.jsxs)(`div`, {
                    className: `flex min-w-0 flex-1 flex-col gap-2`,
                    children: [
                      (0, $.jsx)(F, { className: `w-1/2`, size: `lg` }),
                      (0, $.jsx)(F, { className: `w-2/3`, size: `sm` }),
                    ],
                  }),
                ],
              })
            : (0, $.jsx)(_t, { site: O }, O.id)),
        (t[62] = O),
        (t[63] = n));
    let r;
    (t[64] !== e || t[65] !== n
      ? ((r = (0, $.jsxs)($.Fragment, { children: [n, e] })),
        (t[64] = e),
        (t[65] = n),
        (t[66] = r))
      : (r = t[66]),
      (W = r));
  } else if (me || E == null) {
    let e;
    (t[67] === D
      ? (e = t[68])
      : ((e = (0, $.jsx)(yt, { onRetry: () => void D() })),
        (t[67] = D),
        (t[68] = e)),
      (W = e));
  } else {
    let e;
    if (d === `settings`) {
      let n;
      (t[69] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(Ke, {})), (t[69] = n))
        : (n = t[69]),
        (e = n));
    } else if (d === `analytics`) {
      let n;
      (t[70] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(Fe, {})), (t[70] = n))
        : (n = t[70]),
        (e = n));
    } else {
      let n;
      (t[71] === d
        ? (n = t[72])
        : ((n = (0, $.jsx)(ot, { tab: d })), (t[71] = d), (t[72] = n)),
        (e = n));
    }
    let r;
    t[73] === E
      ? (r = t[74])
      : ((r = (0, $.jsx)(_t, { site: E }, E.id)), (t[73] = E), (t[74] = r));
    let a;
    t[75] === v
      ? (a = t[76])
      : ((a = v.formatMessage({
          id: `appgenSiteDetail.navigation.label`,
          defaultMessage: `Site details`,
          description: `Accessible label for navigation between Site settings, analytics, and database`,
        })),
        (t[75] = v),
        (t[76] = a));
    let o;
    t[77] !== _ || t[78] !== s?.onNavigate || t[79] !== l || t[80] !== u
      ? ((o = (e) => {
          let t;
          bb227: switch (e) {
            case `automations`:
              t = ve(u);
              break bb227;
            case `settings`:
              t = re(u);
              break bb227;
            case `analytics`:
              t = n(u);
              break bb227;
            case `database`:
              t = ee(u);
          }
          (l?.(e).catch(ht), (s?.onNavigate ?? _)(t));
        }),
        (t[77] = _),
        (t[78] = s?.onNavigate),
        (t[79] = l),
        (t[80] = u),
        (t[81] = o))
      : (o = t[81]);
    let c;
    t[82] !== d || t[83] !== a || t[84] !== o || t[85] !== R
      ? ((c = (0, $.jsx)(`div`, {
          className: `pb-6`,
          children: (0, $.jsx)(je, {
            ariaLabel: a,
            selectedKey: d,
            tabs: R,
            scrollable: !0,
            variant: `browse`,
            onSelect: o,
          }),
        })),
        (t[82] = d),
        (t[83] = a),
        (t[84] = o),
        (t[85] = R),
        (t[86] = c))
      : (c = t[86]);
    let f;
    t[87] !== i || t[88] !== b || t[89] !== d || t[90] !== E || t[91] !== e
      ? ((f =
          d === `settings` && b
            ? i(E)
            : (0, $.jsx)(Q.Suspense, { fallback: e, children: i(E) }, d)),
        (t[87] = i),
        (t[88] = b),
        (t[89] = d),
        (t[90] = E),
        (t[91] = e),
        (t[92] = f))
      : (f = t[92]);
    let p;
    t[93] !== E || t[94] !== f
      ? ((p = (0, $.jsx)(wt, { value: E, children: f })),
        (t[93] = E),
        (t[94] = f),
        (t[95] = p))
      : (p = t[95]);
    let m;
    t[96] !== z || t[97] !== B || t[98] !== p
      ? ((m = (0, $.jsx)(`div`, {
          id: z,
          "aria-label": B,
          role: `tabpanel`,
          children: p,
        })),
        (t[96] = z),
        (t[97] = B),
        (t[98] = p),
        (t[99] = m))
      : (m = t[99]);
    let h;
    (t[100] !== r || t[101] !== c || t[102] !== m
      ? ((h = (0, $.jsxs)($.Fragment, { children: [r, c, m] })),
        (t[100] = r),
        (t[101] = c),
        (t[102] = m),
        (t[103] = h))
      : (h = t[103]),
      (W = h));
  }
  let G;
  t[104] !== U || t[105] !== te || t[106] !== s
    ? ((G =
        s == null
          ? (0, $.jsxs)($.Fragment, {
              children: [
                null,
                (0, $.jsx)($.Fragment, {
                  children: (0, $.jsx)(Ae, { separator: te, children: U }),
                }),
              ],
            })
          : U),
      (t[104] = U),
      (t[105] = te),
      (t[106] = s),
      (t[107] = G))
    : (G = t[107]);
  let Pe;
  t[108] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = (e) => {
        ne(e.currentTarget.scrollTop > 0);
      }),
      (t[108] = Pe))
    : (Pe = t[108]);
  let K;
  t[109] === W
    ? (K = t[110])
    : ((K = (0, $.jsx)(`div`, {
        className: `min-h-0 flex-1 scrollbar-stable overflow-y-auto px-panel pt-panel pb-panel md:pt-16`,
        onScroll: Pe,
        children: (0, $.jsx)(`div`, {
          className: `mx-auto flex w-full max-w-3xl flex-col gap-6 pb-8`,
          children: W,
        }),
      })),
      (t[109] = W),
      (t[110] = K));
  let q;
  return (
    t[111] !== G || t[112] !== K
      ? ((q = (0, $.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col bg-surface`,
          children: [G, K],
        })),
        (t[111] = G),
        (t[112] = K),
        (t[113] = q))
      : (q = t[113]),
    q
  );
}
function ht() {}
function gt(e) {
  let t = (0, Z.c)(15),
    { onBack: n, onEdit: r, site: i } = e,
    a = i?.status === `suspended` ? null : i?.live_url,
    o,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, $.jsx)(pe, { className: `rtl:rotate-180` })),
      (s = (0, $.jsx)(y, {
        id: `appgenSiteDetail.header.sites`,
        defaultMessage: `Sites`,
        description: `Back button from Site details to Sites`,
      })),
      (t[0] = o),
      (t[1] = s))
    : ((o = t[0]), (s = t[1]));
  let c;
  t[2] === n
    ? (c = t[3])
    : ((c = (0, $.jsxs)(v, {
        color: `ghostActive`,
        size: `toolbar`,
        onClick: n,
        children: [o, s],
      })),
      (t[2] = n),
      (t[3] = c));
  let l;
  t[4] === a
    ? (l = t[5])
    : ((l =
        a == null
          ? null
          : (0, $.jsxs)(ne, {
              color: `outlineSurface`,
              href: a,
              size: `toolbar`,
              onClick: (e) => {
                Re({
                  event: e,
                  href: a,
                  initiator: `sites_library`,
                  openAsWebsite: !0,
                });
              },
              children: [
                (0, $.jsx)(ue, {}),
                (0, $.jsx)(y, {
                  id: `appgenSiteDetail.visit`,
                  defaultMessage: `Visit`,
                  description: `Button on the Site details page that opens the published website`,
                }),
              ],
            })),
      (t[4] = a),
      (t[5] = l));
  let u;
  t[6] !== r || t[7] !== i
    ? ((u =
        i == null || r == null ? null : (0, $.jsx)(vt, { site: i, onEdit: r })),
      (t[6] = r),
      (t[7] = i),
      (t[8] = u))
    : (u = t[8]);
  let d;
  t[9] !== l || t[10] !== u
    ? ((d = (0, $.jsxs)(R, { children: [l, u] })),
      (t[9] = l),
      (t[10] = u),
      (t[11] = d))
    : (d = t[11]);
  let f;
  return (
    t[12] !== c || t[13] !== d
      ? ((f = (0, $.jsxs)(Ne, { children: [c, d] })),
        (t[12] = c),
        (t[13] = d),
        (t[14] = f))
      : (f = t[14]),
    f
  );
}
function _t(e) {
  let n = (0, Z.c)(20),
    { site: r } = e,
    { data: a, isLoading: o } = te(r.screenshot_url),
    [s, c] = (0, Q.useState)(a),
    l = r.screenshot_url == null ? void 0 : (a ?? s);
  l !== s && c(l);
  let u = r.status === `suspended` ? null : r.live_url,
    d;
  if (l != null) {
    let e;
    (n[0] === l
      ? (e = n[1])
      : ((e = (0, $.jsx)(`img`, {
          alt: ``,
          className: `size-full object-cover`,
          src: l,
        })),
        (n[0] = l),
        (n[1] = e)),
      (d = e));
  } else if (o) {
    let e;
    (n[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(F, { size: `fill` })), (n[2] = e))
      : (e = n[2]),
      (d = e));
  } else {
    let e;
    (n[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(i, { "aria-hidden": !0, className: `icon-md` })),
        (n[3] = e))
      : (e = n[3]),
      (d = e));
  }
  let f;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, $.jsx)(`span`, {
        "aria-hidden": !0,
        className: `pointer-events-none absolute inset-0 rounded-lg ring-1 ring-border ring-inset`,
      })),
      (n[4] = f))
    : (f = n[4]);
  let p;
  n[5] === d
    ? (p = n[6])
    : ((p = (0, $.jsxs)(`div`, {
        className: `relative flex h-15 w-26 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-secondary/92`,
        children: [d, f],
      })),
      (n[5] = d),
      (n[6] = p));
  let m;
  n[7] === r.title
    ? (m = n[8])
    : ((m = (0, $.jsx)(`h1`, {
        className: `text-2xl leading-8 font-normal wrap-anywhere text-default`,
        children: r.title,
      })),
      (n[7] = r.title),
      (n[8] = m));
  let h;
  n[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, $.jsx)(t, { "aria-hidden": !0, className: `shrink-0` })),
      (n[9] = h))
    : (h = n[9]);
  let g;
  n[10] !== u || n[11] !== r.slug
    ? ((g = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-1 text-sm leading-5 text-tertiary`,
        children: [
          h,
          u == null
            ? (0, $.jsx)(`span`, {
                className: `min-w-0 truncate`,
                children: r.slug,
              })
            : (0, $.jsx)(B, {
                className: `min-w-0 truncate text-sm`,
                appearance: `secondary`,
                underline: `hover`,
                href: u,
                initiator: `sites_library`,
                openAsWebsite: !0,
                children: I(u),
              }),
        ],
      })),
      (n[10] = u),
      (n[11] = r.slug),
      (n[12] = g))
    : (g = n[12]);
  let _;
  n[13] !== m || n[14] !== g
    ? ((_ = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col gap-2`,
        children: [m, g],
      })),
      (n[13] = m),
      (n[14] = g),
      (n[15] = _))
    : (_ = n[15]);
  let v;
  return (
    n[16] !== r.title || n[17] !== p || n[18] !== _
      ? ((v = (0, $.jsxs)(`section`, {
          "aria-label": r.title,
          className: `flex min-w-0 items-center gap-4`,
          children: [p, _],
        })),
        (n[16] = r.title),
        (n[17] = p),
        (n[18] = _),
        (n[19] = v))
      : (v = n[19]),
    v
  );
}
function vt(e) {
  let t = (0, Z.c)(9),
    { onEdit: n, site: r } = e,
    i = r.status === `suspended`,
    a,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(g, { asset: s })),
      (o = (0, $.jsx)(y, {
        id: `appgenSiteDetail.edit`,
        defaultMessage: `Edit`,
        description: `Button label for editing a Site from its details page`,
      })),
      (t[0] = a),
      (t[1] = o))
    : ((a = t[0]), (o = t[1]));
  let c;
  t[2] !== i || t[3] !== n
    ? ((c = (0, $.jsxs)(v, {
        color: `outlineSurface`,
        disabled: i,
        size: `toolbar`,
        onClick: n,
        children: [a, o],
      })),
      (t[2] = i),
      (t[3] = n),
      (t[4] = c))
    : (c = t[4]);
  let l = c,
    u;
  return (
    t[5] !== l || t[6] !== i || t[7] !== r.disabled_by
      ? ((u = i
          ? (0, $.jsx)(T, {
              interactive: r.disabled_by === `openai`,
              tooltipContent: (0, $.jsx)(Ue, { disabledBy: r.disabled_by }),
              children: l,
            })
          : l),
        (t[5] = l),
        (t[6] = i),
        (t[7] = r.disabled_by),
        (t[8] = u))
      : (u = t[8]),
    u
  );
}
function yt(e) {
  let t = (0, Z.c)(6),
    { onRetry: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, $.jsx)(y, {
        id: `appgenSiteDetail.error.retry`,
        defaultMessage: `Retry`,
        description: `Button to retry loading Site details after a load failure`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === n
    ? (i = t[2])
    : ((i = (0, $.jsx)(v, { color: `outline`, onClick: n, children: r })),
      (t[1] = n),
      (t[2] = i));
  let a;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(y, {
        id: `appgenSiteDetail.error.title`,
        defaultMessage: `Unable to load site`,
        description: `Error state shown when Site details cannot load`,
      })),
      (t[3] = a))
    : (a = t[3]);
  let o;
  return (
    t[4] === i
      ? (o = t[5])
      : ((o = (0, $.jsx)(K, {
          className: `min-h-96 flex-1`,
          actions: i,
          title: a,
        })),
        (t[4] = i),
        (t[5] = o)),
    o
  );
}
var Z, Q, $, bt, xt, St, Ct, wt;
function Tt() {
  return (Tt = e(() => {
    ((Z = j()),
      l(),
      Te(),
      k(),
      O(),
      (Q = me()),
      x(),
      E(),
      Oe(),
      W(),
      S(),
      z(),
      G(),
      oe(),
      M(),
      L(),
      q(),
      Me(),
      ae(),
      P(),
      w(),
      h(),
      m(),
      ie(),
      ye(),
      Pe(),
      A(),
      He(),
      N(),
      _(),
      Xe(),
      tt(),
      ze(),
      ft(),
      H(),
      We(),
      ($ = D()),
      (bt = `appgen-site-detail-analytics`),
      (xt = `appgen-site-detail-database`),
      (St = `appgen-site-detail-automations`),
      (Ct = `appgen-site-detail-settings`),
      (wt = (0, Q.createContext)(null)));
  }))();
}
export {
  ft as a,
  at as c,
  Ke as d,
  Xe as f,
  lt as i,
  Ze as l,
  Tt as n,
  nt as o,
  st as r,
  rt as s,
  pt as t,
  tt as u,
};
//# sourceMappingURL=appgen-site-detail-layout-6fb37ad74e4a.js.map
