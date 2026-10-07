import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Jt as n,
  $Mt as r,
  $Rt as i,
  $S as a,
  BPt as o,
  Bg as s,
  Bvt as c,
  CW as l,
  Din as u,
  FE as d,
  FW as f,
  GJt as ee,
  GS as p,
  Gjt as m,
  Gvt as h,
  H7t as g,
  H9 as _,
  Hcn as v,
  IE as y,
  KJt as b,
  KS as x,
  LE as S,
  ME as C,
  Mw as w,
  Nin as T,
  Oin as E,
  P7t as D,
  PE as O,
  QJt as k,
  QMt as A,
  QT as j,
  RE as M,
  Rin as te,
  T3 as N,
  UPt as P,
  US as ne,
  Ucn as F,
  WS as re,
  Wjt as I,
  XT as L,
  Y5t as R,
  YPt as ie,
  YS as z,
  ZJt as B,
  ZRt as V,
  ZS as ae,
  _7t as H,
  cfn as U,
  cft as W,
  dYt as G,
  eC as oe,
  eYt as se,
  eln as K,
  f7t as q,
  fYt as ce,
  ikt as J,
  kAt as le,
  lkt as Y,
  ls as ue,
  m7t as de,
  mkt as fe,
  n7t as pe,
  nMt as me,
  oA as he,
  oMt as ge,
  oft as _e,
  pYt as ve,
  q4 as ye,
  qG as be,
  qS as xe,
  sA as Se,
  sfn as Ce,
  tC as we,
  tNt as Te,
  uYt as Ee,
  ukt as De,
  us as Oe,
  vtt as ke,
  w5 as Ae,
  wW as je,
  y7t as Me,
  zPt as Ne,
  zg as Pe,
} from "./app-shared-122c56612a72.js";
import {
  AAn as Fe,
  Apn as Ie,
  BSn as Le,
  Cun as Re,
  Dpn as ze,
  FN as Be,
  Ipn as Ve,
  JB as He,
  Jln as Ue,
  Jpn as We,
  KSn as Ge,
  LSn as Ke,
  Opn as qe,
  Ppn as Je,
  Qpn as Ye,
  SMn as Xe,
  Tmn as Ze,
  UB as Qe,
  VB as $e,
  Vun as et,
  WSn as tt,
  Xpn as nt,
  YB as rt,
  Yln as it,
  _Xt as at,
  epn as ot,
  fdn as st,
  gN as ct,
  gXt as lt,
  gln as ut,
  hN as dt,
  hyn as ft,
  jAn as pt,
  jpn as mt,
  mln as ht,
  mv as gt,
  myn as _t,
  nZt as vt,
  npn as yt,
  pv as bt,
  qln as xt,
  tZt as St,
  tpn as Ct,
  vln as wt,
  wMn as Tt,
} from "./app-initial-69cd8dbddec5.js";
import {
  Dr as Et,
  Er as Dt,
  Tr as Ot,
  wr as kt,
} from "./app-primary-1a9a7a89414a.js";
import { r as At, t as jt } from "./chatgpt-project-sources-62bd00777b24.js";
import { n as Mt, r as Nt } from "./source-queries-f74ca73d934c.js";
import { n as Pt, t as Ft } from "./es-18ab6de81bda.js";
import {
  a as It,
  c as Lt,
  d as Rt,
  f as zt,
  h as Bt,
  i as Vt,
  m as Ht,
  n as Ut,
  o as Wt,
  p as Gt,
  r as Kt,
  s as qt,
  u as Jt,
} from "./source-file-selection-95a17d2506c5.js";
function Yt(e) {
  let t = (0, Xt.c)(7),
    { disabled: n, onSelect: r, icon: i, children: a } = e,
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = (0, Zt.jsx)(`span`, { children: a })), (t[0] = a), (t[1] = o));
  let s;
  return (
    t[2] !== n || t[3] !== i || t[4] !== r || t[5] !== o
      ? ((s = (0, Zt.jsxs)(`button`, {
          className: `flex min-h-11 w-full cursor-interaction flex-col items-center justify-center gap-2 rounded-xl bg-background-secondary-soft-alpha p-4 text-center text-xs font-medium text-secondary outline-none select-none focus-visible:ring-2 focus-visible:ring-ring enabled:hover:bg-primary-ghost-hover enabled:active:bg-border disabled:cursor-not-allowed disabled:text-tertiary disabled:opacity-60`,
          disabled: n,
          onClick: r,
          type: `button`,
          children: [i, o],
        })),
        (t[2] = n),
        (t[3] = i),
        (t[4] = r),
        (t[5] = o),
        (t[6] = s))
      : (s = t[6]),
    s
  );
}
var Xt, Zt;
function Qt() {
  return (Qt = e(() => {
    ((Xt = Ce()), (Zt = K()));
  }))();
}
function $t(e) {
  let t = (0, cn.c)(32),
    { projectId: n, disabled: r, onSelect: a } = e,
    o = de(ee),
    s = Me(Bt),
    c = H(Gt, n),
    u = H(Ht, n),
    f = Me(J),
    p = Me(Y),
    m = at(),
    h;
  t[0] !== f || t[1] !== n || t[2] !== p
    ? ((h = {
        mutationKey: [`chatgpt-project-create-connector-source`, n, f, p],
      }),
      (t[0] = f),
      (t[1] = n),
      (t[2] = p),
      (t[3] = h))
    : (h = t[3]);
  let g = se(h),
    _;
  t[4] !== f || t[5] !== p
    ? ((_ = Xe({ accountId: f, userId: p, productSku: `CHATGPT_PROJECTS` })),
      (t[4] = f),
      (t[5] = p),
      (t[6] = _))
    : (_ = t[6]);
  let v = c.eligible && f != null && p != null,
    y;
  t[7] !== _ || t[8] !== v
    ? ((y = { ..._, enabled: v, staleTime: I.FIVE_MINUTES }),
      (t[7] = _),
      (t[8] = v),
      (t[9] = y))
    : (y = t[9]);
  let { data: b, isError: x, isFetching: S, refetch: C } = G(y),
    w = s.flatMap(sn),
    E;
  t[10] !== c.eligible || t[11] !== f || t[12] !== p
    ? ((E = (e) => ({
        ...l(e, { productSku: `CHATGPT_PROJECTS` }),
        enabled: c.eligible && f != null && p != null,
        retry: !1,
      })),
      (t[10] = c.eligible),
      (t[11] = f),
      (t[12] = p),
      (t[13] = E))
    : (E = t[13]);
  let D = ve({ queries: w.map(E) }),
    O;
  if (t[14] !== s || t[15] !== b) {
    let e;
    (t[17] === b
      ? (e = t[18])
      : ((e = (e) => ({
          ...e,
          connected: b?.some((t) => e.connectorIds.includes(t.connector_id)),
        })),
        (t[17] = b),
        (t[18] = e)),
      (O = s.map(e)),
      (t[14] = s),
      (t[15] = b),
      (t[16] = O));
  } else O = t[16];
  let k = O,
    A;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = new Set()), (t[19] = A))
    : (A = t[19]);
  let j = (0, ln.useRef)(A),
    M,
    te;
  if (
    (t[20] !== c.eligible || t[21] !== k || t[22] !== o
      ? ((M = () => {
          let e = new Set(
            k.filter((e) => c.eligible && e.connected === !1).map(on),
          );
          for (let t of e)
            j.current.has(t) ||
              o.get(he).count(`default`, `connectors_entry_point_shown`, {
                referrer: `project_source_picker`,
              });
          j.current = e;
        }),
        (te = [c.eligible, k, o]),
        (t[20] = c.eligible),
        (t[21] = k),
        (t[22] = o),
        (t[23] = M),
        (t[24] = te))
      : ((M = t[23]), (te = t[24])),
    (0, ln.useEffect)(M, te),
    !c.eligible || s.length === 0)
  )
    return null;
  let N = u.limit != null && u.count != null && u.count + g >= u.limit,
    P = s.some((e) => e.connectorIds.every((e) => D[w.indexOf(e)]?.isError)),
    ne = x || u.isError || P,
    F =
      ne &&
      (0, un.jsx)(`div`, {
        className: `col-span-full`,
        children: (0, un.jsx)(St, {
          content: (0, un.jsx)(T, {
            id: `chatgptProjectHome.connectors.loadFailed`,
            defaultMessage: `Couldn't load connected apps`,
            description: `Error banner in the ChatGPT project Add sources dialog when app connection, availability, or project source limits cannot be loaded. The adjacent Retry button reloads this information.`,
          }),
          type: `warning`,
          isPrimaryCtaDisabled: S || D.some(an),
          onPrimaryCtaClick: () => {
            Promise.all([
              C(),
              ...D.map(rn),
              o.query.invalidate(ze, n),
              o.query.invalidate(Nt, n),
            ]);
          },
          primaryCtaText: (0, un.jsx)(T, {
            id: `chatgptProjectHome.connectors.retry`,
            defaultMessage: `Retry`,
            description: `Button in the project Add sources dialog to retry loading connected apps and project connector limits after a request fails`,
          }),
        }),
      }),
    re;
  t[25] !== N || t[26] !== u.limit
    ? ((re =
        N &&
        (0, un.jsx)(`div`, {
          className: `col-span-full`,
          children: (0, un.jsx)(St, {
            content: (0, un.jsx)(T, {
              id: `chatgptProjectHome.connectors.limitReached`,
              defaultMessage: `This project supports up to {limit, number} app sources. Remove a source to add another`,
              description: `Banner in the project Add sources dialog when its app source limit has been reached. limit is the maximum connector source count supplied by the server; website sources and uploaded files do not count toward this limit.`,
              values: { limit: u.limit },
            }),
          }),
        })),
      (t[25] = N),
      (t[26] = u.limit),
      (t[27] = re))
    : (re = t[27]);
  let R = k.map((e) => {
      let t = e.connectorIds.map((e) => D[w.indexOf(e)]),
        s = t.flatMap(nn),
        l = s.length > 0 && s.every(tn),
        f = e.connected === !0,
        ee = b == null || t.some(en) || u.isPending,
        p = x || u.isError || s.length === 0,
        h =
          e.type === `slack`
            ? (s.find(
                (t) =>
                  t.id !== e.connectorId && t.status !== `DISABLED_BY_ADMIN`,
              )?.id ?? e.connectorId)
            : e.connectorId,
        g = e.Icon;
      return (0, un.jsx)(
        L,
        {
          tooltipContent: l
            ? (0, un.jsx)(T, {
                id: `chatgptProjectHome.connectors.disabledByAdmin`,
                defaultMessage: `Disabled by workspace admin`,
                description: `Tooltip for an app source tile in the project Add sources dialog when every available version of the app is disabled by the workspace administrator`,
              })
            : void 0,
          children: (0, un.jsx)(`span`, {
            children: (0, un.jsx)(Yt, {
              disabled:
                r || !c.canWrite || m !== `allowed` || N || ee || p || l,
              icon:
                ee && !ne
                  ? (0, un.jsx)(d, { className: `size-5`, as: `span` })
                  : (0, un.jsx)(g, { "aria-hidden": !0, className: `size-5` }),
              onSelect: () => {
                (i(o, dt, {
                  projectId: n,
                  connectorType: e.type,
                  connectorState: f ? `connected` : `disconnected`,
                  entrySurface: `source_picker`,
                }),
                  a(e.type, h, f));
              },
              children: (0, un.jsx)(T, { ...dn[e.type] }),
            }),
          }),
        },
        e.type,
      );
    }),
    ie;
  return (
    t[28] !== F || t[29] !== re || t[30] !== R
      ? ((ie = (0, un.jsxs)(un.Fragment, { children: [F, re, R] })),
        (t[28] = F),
        (t[29] = re),
        (t[30] = R),
        (t[31] = ie))
      : (ie = t[31]),
    ie
  );
}
function en(e) {
  return e?.isPending;
}
function tn(e) {
  return e.status === `DISABLED_BY_ADMIN`;
}
function nn(e) {
  return e?.data == null ? [] : [e.data];
}
function rn(e) {
  return e.refetch();
}
function an(e) {
  return e.isFetching;
}
function on(e) {
  return e.type;
}
function sn(e) {
  return e.connectorIds;
}
var cn, ln, un, dn;
function fn() {
  return (fn = e(() => {
    ((cn = Ce()),
      Be(),
      n(),
      ce(),
      Ee(),
      q(),
      (ln = U()),
      E(),
      Se(),
      f(),
      Tt(),
      fe(),
      vt(),
      y(),
      j(),
      V(),
      b(),
      m(),
      qe(),
      lt(),
      Qt(),
      Mt(),
      zt(),
      (un = K()),
      (dn = u({
        google_drive: {
          id: `chatgptProjectHome.connectors.googleDrive`,
          defaultMessage: `Google Drive`,
          description: `Name of the Google Drive app on its source tile in the ChatGPT project Add sources dialog`,
        },
        linear: {
          id: `chatgptProjectHome.connectors.linear`,
          defaultMessage: `Linear`,
          description: `Name of the Linear app on its source tile in the ChatGPT project Add sources dialog`,
        },
        slack: {
          id: `chatgptProjectHome.connectors.slack`,
          defaultMessage: `Slack`,
          description: `Name of the Slack app on its source tile in the ChatGPT project Add sources dialog`,
        },
      })));
  }))();
}
function pn(e) {
  let t = (0, mn.c)(82),
    {
      connectorId: n,
      connectorType: r,
      projectId: i,
      originalUrl: a,
      onConnected: o,
      onClose: c,
    } = e,
    u = de(ee),
    d = te(),
    f = s(),
    p = pe(),
    m = Me(J),
    h = Me(Y),
    g = at(),
    {
      clearPendingAppConnect: _,
      markAppConnectOAuthPending: v,
      openPendingAppConnectPopup: y,
    } = ft(),
    [b, x] = (0, hn.useState)(!1),
    S = (0, hn.useRef)(null),
    C = (0, hn.useRef)(null),
    w = (0, hn.useRef)(!1),
    T,
    E;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = () => () => C.current?.()), (E = []), (t[0] = T), (t[1] = E))
    : ((T = t[0]), (E = t[1])),
    (0, hn.useEffect)(T, E));
  let D;
  t[2] === n
    ? (D = t[3])
    : ((D = l(n, { productSku: `CHATGPT_PROJECTS` })), (t[2] = n), (t[3] = D));
  let O = D,
    k = m != null && h != null,
    A;
  t[4] !== O || t[5] !== k
    ? ((A = { ...O, enabled: k, staleTime: O.staleTime }),
      (t[4] = O),
      (t[5] = k),
      (t[6] = A))
    : (A = t[6]);
  let { data: j, isPending: M, isFetching: N, refetch: P } = G(A),
    ne;
  t[7] !== m || t[8] !== h
    ? ((ne = Xe({ accountId: m, userId: h, productSku: `CHATGPT_PROJECTS` })),
      (t[7] = m),
      (t[8] = h),
      (t[9] = ne))
    : (ne = t[9]);
  let F = ne,
    re;
  t[10] === n
    ? (re = t[11])
    : ((re = {
        connectorId: n,
        productSku: `CHATGPT_PROJECTS`,
        oauthPresentation: `popup`,
      }),
      (t[10] = n),
      (t[11] = re));
  let I = re,
    L;
  t[12] !== _ || t[13] !== c
    ? ((L = () => {
        (C.current?.(),
          S.current != null && _({ oauthState: S.current }),
          w.current || c());
      }),
      (t[12] = _),
      (t[13] = c),
      (t[14] = L))
    : (L = t[14]);
  let R = L,
    z;
  t[15] !== m ||
  t[16] !== f ||
  t[17] !== F ||
  t[18] !== o ||
  t[19] !== u ||
  t[20] !== h
    ? ((z = async () => {
        u.get(J) === m &&
          u.get(Y) === h &&
          (await u.queryClient.invalidateQueries({
            queryKey: F.queryKey,
            refetchType: `all`,
          }),
          f() && u.get(J) === m && u.get(Y) === h && ((w.current = !0), o()));
      }),
      (t[15] = m),
      (t[16] = f),
      (t[17] = F),
      (t[18] = o),
      (t[19] = u),
      (t[20] = h),
      (t[21] = z))
    : (z = t[21]);
  let B = z;
  if (j == null) {
    let e;
    t[22] === R
      ? (e = t[23])
      : ((e = (e) => {
          e || R();
        }),
        (t[22] = R),
        (t[23] = e));
    let n;
    t[24] === P
      ? (n = t[25])
      : ((n = () => {
          P();
        }),
        (t[24] = P),
        (t[25] = n));
    let r;
    return (
      t[26] !== N || t[27] !== M || t[28] !== e || t[29] !== n
        ? ((r = (0, gn.jsx)(Qe, {
            isPending: M,
            isFetching: N,
            onOpenChange: e,
            onRetry: n,
          })),
          (t[26] = N),
          (t[27] = M),
          (t[28] = e),
          (t[29] = n),
          (t[30] = r))
        : (r = t[30]),
      r
    );
  }
  let V = j.logo_url_dark ?? null,
    ae = j.distribution_channel ?? null,
    H;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = []), (t[31] = H))
    : (H = t[31]);
  let U;
  t[32] !== j.description ||
  t[33] !== j.logo_url ||
  t[34] !== j.name ||
  t[35] !== n ||
  t[36] !== V ||
  t[37] !== ae
    ? ((U = {
        id: n,
        name: j.name,
        description: j.description,
        logoUrl: j.logo_url,
        logoUrlDark: V,
        distributionChannel: ae,
        appMetadata: null,
        branding: null,
        iconAssets: null,
        iconDarkAssets: null,
        installUrl: null,
        isAccessible: !1,
        isEnabled: !1,
        labels: null,
        pluginDisplayNames: H,
      }),
      (t[32] = j.description),
      (t[33] = j.logo_url),
      (t[34] = j.name),
      (t[35] = n),
      (t[36] = V),
      (t[37] = ae),
      (t[38] = U))
    : (U = t[38]);
  let W;
  t[39] !== m ||
  t[40] !== n ||
  t[41] !== r ||
  t[42] !== g ||
  t[43] !== i ||
  t[44] !== u ||
  t[45] !== h
    ? ((W = async () =>
        m != null &&
        h != null &&
        u.get(J) === m &&
        u.get(Y) === h &&
        Ge(u.get(Gt, i).canWrite, g) &&
        u
          .get(Bt)
          .some(
            (e) => e.type === r && e.connectorIds.some((e) => be(e) === be(n)),
          )),
      (t[39] = m),
      (t[40] = n),
      (t[41] = r),
      (t[42] = g),
      (t[43] = i),
      (t[44] = u),
      (t[45] = h),
      (t[46] = W))
    : (W = t[46]);
  let oe;
  t[47] === R
    ? (oe = t[48])
    : ((oe = (e) => {
        e || R();
      }),
      (t[47] = R),
      (t[48] = oe));
  let se;
  t[49] !== m ||
  t[50] !== n ||
  t[51] !== r ||
  t[52] !== p.hash ||
  t[53] !== p.pathname ||
  t[54] !== p.search ||
  t[55] !== a ||
  t[56] !== i ||
  t[57] !== h
    ? ((se = () => {
        let e = {
          projectId: i,
          connectorId: n,
          connectorType: r,
          accountId: m,
          userId: h,
          ...(a == null ? {} : { originalUrl: a }),
        };
        return {
          returnTo: `${p.pathname}${p.search}${p.hash}`,
          resumeTarget: {
            kind: `return-to-location-state`,
            successState: { projectConnectorSource: { ...e, connected: !0 } },
            failureState: { projectConnectorSource: { ...e, connected: !1 } },
          },
        };
      }),
      (t[49] = m),
      (t[50] = n),
      (t[51] = r),
      (t[52] = p.hash),
      (t[53] = p.pathname),
      (t[54] = p.search),
      (t[55] = a),
      (t[56] = i),
      (t[57] = h),
      (t[58] = se))
    : (se = t[58]);
  let K;
  t[59] !== m ||
  t[60] !== _ ||
  t[61] !== n ||
  t[62] !== B ||
  t[63] !== d ||
  t[64] !== p.hash ||
  t[65] !== p.pathname ||
  t[66] !== p.search ||
  t[67] !== v ||
  t[68] !== y ||
  t[69] !== I ||
  t[70] !== u ||
  t[71] !== h
    ? ((K = (e) => {
        if (m == null || h == null || u.get(J) !== m || u.get(Y) !== h) {
          e.preopenedPopup?.close();
          return;
        }
        let t = v({
          ...e,
          appConnectOptions: I,
          returnTo: `${p.pathname}${p.search}${p.hash}`,
        });
        if (t == null) {
          (e.preopenedPopup?.close(),
            u.get(ie).danger(je(d), {
              errorAnalytics: {
                toastId: `projectConnector.oauthStartFailed`,
              },
            }));
          return;
        }
        ((S.current = t), x(!0));
      }),
      (t[59] = m),
      (t[60] = _),
      (t[61] = n),
      (t[62] = B),
      (t[63] = d),
      (t[64] = p.hash),
      (t[65] = p.pathname),
      (t[66] = p.search),
      (t[67] = v),
      (t[68] = y),
      (t[69] = I),
      (t[70] = u),
      (t[71] = h),
      (t[72] = K))
    : (K = t[72]);
  let q;
  return (
    t[73] !== B ||
    t[74] !== b ||
    t[75] !== I ||
    t[76] !== U ||
    t[77] !== W ||
    t[78] !== oe ||
    t[79] !== se ||
    t[80] !== K
      ? ((q = (0, gn.jsx)(He, {
          allowBrowserFallback: !1,
          app: U,
          appConnectOptions: I,
          beforeConnect: W,
          closeOnOAuthStarted: !1,
          isCompletingConnection: b,
          postConnectSource: null,
          showConnectedToast: !1,
          waitForConnectedHandler: !0,
          onOpenChange: oe,
          onConnected: B,
          getOAuthResumeContext: se,
          onOAuthStarted: K,
        })),
        (t[73] = B),
        (t[74] = b),
        (t[75] = I),
        (t[76] = U),
        (t[77] = W),
        (t[78] = oe),
        (t[79] = se),
        (t[80] = K),
        (t[81] = q))
      : (q = t[81]),
    q
  );
}
var mn, hn, gn;
function _n() {
  return (_n = e(() => {
    ((mn = Ce()),
      Ee(),
      q(),
      (hn = U()),
      E(),
      R(),
      f(),
      $e(),
      _t(),
      Tt(),
      fe(),
      P(),
      b(),
      rt(),
      Pe(),
      lt(),
      zt(),
      (gn = K()));
  }))();
}
function vn(e) {
  let t = (0, bn.c)(123),
    {
      connectorType: n,
      disabled: r,
      initialUrl: o,
      onBack: s,
      onClose: l,
      onCloseAutoFocus: u,
      projectId: d,
    } = e,
    f = o === void 0 ? `` : o,
    m = de(ee),
    h = te(),
    g = (0, xn.useId)(),
    [_, v] = (0, xn.useState)(f),
    [y, b] = (0, xn.useState)(!1),
    S = Me(J),
    w = Me(Y),
    E = Me(Bt),
    D = H(Gt, d),
    O = H(Ht, d),
    A = at(),
    j;
  t[0] !== S || t[1] !== d || t[2] !== w
    ? ((j = [`chatgpt-project-create-connector-source`, d, S, w]),
      (t[0] = S),
      (t[1] = d),
      (t[2] = w),
      (t[3] = j))
    : (j = t[3]);
  let M = j,
    N;
  t[4] === M ? (N = t[5]) : ((N = { mutationKey: M }), (t[4] = M), (t[5] = N));
  let P = se(N),
    F = O.limit != null && O.count != null && O.count + P >= O.limit,
    I;
  t[6] !== D ||
  t[7] !== S ||
  t[8] !== n ||
  t[9] !== A ||
  t[10] !== r ||
  t[11] !== F ||
  t[12] !== O.isError ||
  t[13] !== O.isPending ||
  t[14] !== E ||
  t[15] !== w
    ? ((I =
        !r &&
        S != null &&
        w != null &&
        E.some((e) => e.type === n) &&
        !O.isPending &&
        !O.isError &&
        !F &&
        Ge(D.canWrite, A)),
      (t[6] = D),
      (t[7] = S),
      (t[8] = n),
      (t[9] = A),
      (t[10] = r),
      (t[11] = F),
      (t[12] = O.isError),
      (t[13] = O.isPending),
      (t[14] = E),
      (t[15] = w),
      (t[16] = I))
    : (I = t[16]);
  let L = I,
    R;
  t[17] !== S || t[18] !== d || t[19] !== m || t[20] !== w
    ? ((R = async (e) => {
        if (
          S == null ||
          w == null ||
          m.get(J) !== S ||
          m.get(Y) !== w ||
          m.get(ze, d).data?.gizmo.current_user_permission?.can_write !== !0
        )
          throw Error(`Project access changed before adding the source`);
        return c.safePost(`/projects/{project_id}/connector_scopes`, {
          additionalHeaders: { "ChatGPT-Account-ID": S },
          parameters: { path: { project_id: d } },
          requestBody: e,
        });
      }),
      (t[17] = S),
      (t[18] = d),
      (t[19] = m),
      (t[20] = w),
      (t[21] = R))
    : (R = t[21]);
  let z;
  t[22] === l
    ? (z = t[23])
    : ((z = () => {
        let e = performance.now();
        return (l(), { startedAtMs: e });
      }),
      (t[22] = l),
      (t[23] = z));
  let B, V;
  t[24] !== S || t[25] !== n || t[26] !== d || t[27] !== m || t[28] !== w
    ? ((B = async (e, t, r) => {
        if (S != null) {
          if (m.get(J) !== S || m.get(Y) !== w) {
            await Jt(m, d, S);
            return;
          }
          (Lt(m, {
            operation: `create`,
            result: `succeeded`,
            connectorType: n,
            scopeType: e.scope_type,
            startedAt: r.startedAtMs,
          }),
            i(m, ct, {
              projectId: d,
              connectorType: e.connector_type,
              scopeGranularity: e.scope_type,
              scopeSize: me(1),
              policyType: `FINE_GRAIN`,
            }),
            e.is_connector_syncable &&
              (await Rt(m, {
                projectId: d,
                connectorScope: e,
                accountId: S,
                trigger: `post_create`,
              }).catch((e) => {
                m.get(J) === S &&
                  m.get(Y) === w &&
                  m.get(ie).danger(
                    (0, X.jsx)(T, {
                      id: `chatgptProjectHome.connector.initialSyncFailed`,
                      defaultMessage: `Source added, but sync failed. You can retry from the source menu`,
                      description: `Error after a connector source is successfully attached to a project but its first sync request fails; the source stays attached and can be synced from its menu`,
                    }),
                    {
                      errorAnalytics: {
                        toastId: `connector_scope_sync_error`,
                      },
                      description: Fe(e),
                    },
                  );
              })),
            await Jt(m, d, S),
            m.get(J) === S &&
              m.get(Y) === w &&
              yn(m, n, `completed`, r.startedAtMs));
        }
      }),
      (V = (e, t, r) => {
        (S != null && Jt(m, d, S),
          m.get(J) === S &&
            m.get(Y) === w &&
            (r != null &&
              (Lt(m, {
                operation: `create`,
                result: `failed`,
                connectorType: n,
                startedAt: r.startedAtMs,
              }),
              yn(m, n, `failed`, r.startedAtMs)),
            m.get(ie).danger(
              (0, X.jsx)(T, {
                id: `chatgptProjectHome.connector.addFailedToast`,
                defaultMessage: `We couldn’t add that source. Check the link and your app connection, then try Add sources again`,
                description: `Error toast after attaching a Google Drive, Slack, or Linear source to a project fails. Add sources is the project button the user can reopen to try again`,
              }),
              {
                errorAnalytics: { toastId: `connector_scope_create_error` },
                description: Fe(e),
              },
            )));
      }),
      (t[24] = S),
      (t[25] = n),
      (t[26] = d),
      (t[27] = m),
      (t[28] = w),
      (t[29] = B),
      (t[30] = V))
    : ((B = t[29]), (V = t[30]));
  let U;
  t[31] !== M || t[32] !== R || t[33] !== z || t[34] !== B || t[35] !== V
    ? ((U = {
        mutationKey: M,
        mutationFn: R,
        onMutate: z,
        onSuccess: B,
        onError: V,
      }),
      (t[31] = M),
      (t[32] = R),
      (t[33] = z),
      (t[34] = B),
      (t[35] = V),
      (t[36] = U))
    : (U = t[36]);
  let { mutate: W, isPending: G } = k(U),
    K;
  t[37] === _ ? (K = t[38]) : ((K = Wt(_)), (t[37] = _), (t[38] = K));
  let q = K,
    ce = y && q == null,
    le;
  t[39] === u
    ? (le = t[40])
    : ((le = { onCloseAutoFocus: u }), (t[39] = u), (t[40] = le));
  let ue;
  t[41] === l
    ? (ue = t[42])
    : ((ue = (e) => {
        e || l();
      }),
      (t[41] = l),
      (t[42] = ue));
  let fe;
  t[43] !== L ||
  t[44] !== n ||
  t[45] !== G ||
  t[46] !== W ||
  t[47] !== _ ||
  t[48] !== q
    ? ((fe = (e) => {
        (e.preventDefault(),
          L &&
            !G &&
            (b(!0),
            q != null && W({ connector_type: n, original_url: _.trim() })));
      }),
      (t[43] = L),
      (t[44] = n),
      (t[45] = G),
      (t[46] = W),
      (t[47] = _),
      (t[48] = q),
      (t[49] = fe))
    : (fe = t[49]);
  let pe = Sn[n],
    he;
  t[50] === pe
    ? (he = t[51])
    : ((he = (0, X.jsx)(p, {
        title: (0, X.jsx)(oe, { children: (0, X.jsx)(T, { ...pe }) }),
      })),
      (t[50] = pe),
      (t[51] = he));
  let ge;
  t[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ge = (0, X.jsx)(T, {
        id: `chatgptProjectHome.connector.urlLabel`,
        defaultMessage: `Source URL`,
        description: `Accessible label for the URL of a Google Drive file or folder, Slack channel, or Linear team or project to attach as a project source`,
      })),
      (t[52] = ge))
    : (ge = t[52]);
  let _e;
  t[53] === g
    ? (_e = t[54])
    : ((_e = (0, X.jsx)(`label`, {
        className: `sr-only`,
        htmlFor: g,
        children: ge,
      })),
      (t[53] = g),
      (t[54] = _e));
  let ve = !L || G,
    ye = `${g}-description ${g}-error`,
    be;
  t[55] === h
    ? (be = t[56])
    : ((be = h.formatMessage({
        id: `chatgptProjectHome.connector.placeholder`,
        defaultMessage: `Paste link`,
        description: `Placeholder for a connector source link in a project's Add sources dialog`,
      })),
      (t[55] = h),
      (t[56] = be));
  let Se;
  t[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Se = (e) => v(e.target.value)), (t[57] = Se))
    : (Se = t[57]);
  let Ce;
  t[58] !== g ||
  t[59] !== ce ||
  t[60] !== ve ||
  t[61] !== ye ||
  t[62] !== be ||
  t[63] !== _
    ? ((Ce = (0, X.jsx)(xt, {
        id: g,
        autoFocus: !0,
        name: `project-connector-url`,
        type: `text`,
        inputMode: `url`,
        value: _,
        disabled: ve,
        "aria-invalid": ce,
        "aria-describedby": ye,
        placeholder: be,
        onChange: Se,
      })),
      (t[58] = g),
      (t[59] = ce),
      (t[60] = ve),
      (t[61] = ye),
      (t[62] = be),
      (t[63] = _),
      (t[64] = Ce))
    : (Ce = t[64]);
  let we = `${g}-description`,
    Te;
  t[65] === n
    ? (Te = t[66])
    : ((Te =
        n === `google_drive` &&
        (0, X.jsx)(T, {
          id: `chatgptProjectHome.connector.driveDescription`,
          defaultMessage: `Add a Google Drive file or folder`,
          description: `Helper text describing supported Google Drive source links`,
        })),
      (t[65] = n),
      (t[66] = Te));
  let Ee;
  t[67] === n
    ? (Ee = t[68])
    : ((Ee =
        n === `slack` &&
        (0, X.jsx)(T, {
          id: `chatgptProjectHome.connector.slackDescription`,
          defaultMessage: `Add a Slack channel`,
          description: `Helper text describing supported Slack source links`,
        })),
      (t[67] = n),
      (t[68] = Ee));
  let De;
  t[69] === n
    ? (De = t[70])
    : ((De =
        n === `linear` &&
        (0, X.jsx)(T, {
          id: `chatgptProjectHome.connector.linearDescription`,
          defaultMessage: `Add a Linear team or project`,
          description: `Helper text describing supported Linear source links`,
        })),
      (t[69] = n),
      (t[70] = De));
  let Oe;
  t[71] !== we || t[72] !== Te || t[73] !== Ee || t[74] !== De
    ? ((Oe = (0, X.jsx)(a, {
        className: `text-sm text-secondary select-none`,
        children: (0, X.jsxs)(`span`, { id: we, children: [Te, Ee, De] }),
      })),
      (t[71] = we),
      (t[72] = Te),
      (t[73] = Ee),
      (t[74] = De),
      (t[75] = Oe))
    : (Oe = t[75]);
  let ke;
  t[76] !== D || t[77] !== n
    ? ((ke =
        n === `google_drive` && D.isShared
          ? (0, X.jsx)(`p`, {
              className: `text-sm text-secondary select-none`,
              children: (0, X.jsx)(T, {
                id: `chatgptProjectHome.connector.sharedDriveWarning`,
                defaultMessage: `This will be shared with everyone in the project`,
                description: `Warning before adding a Google Drive file or folder to a shared project, explaining that project collaborators will receive access to its imported content`,
              }),
            })
          : null),
      (t[76] = D),
      (t[77] = n),
      (t[78] = ke))
    : (ke = t[78]);
  let Ae;
  t[79] !== d || t[80] !== m || t[81] !== O.isError
    ? ((Ae = O.isError
        ? (0, X.jsxs)(`div`, {
            className: `flex items-center justify-between gap-3`,
            children: [
              (0, X.jsx)(`p`, {
                className: `text-sm text-danger`,
                role: `alert`,
                children: (0, X.jsx)(T, {
                  id: `chatgptProjectHome.connector.sourcesUnavailable`,
                  defaultMessage: `Couldn’t load project sources`,
                  description: `Error when project source limits cannot be checked before attaching a connector source`,
                }),
              }),
              (0, X.jsx)(C, {
                color: `ghostSecondary`,
                type: `button`,
                onClick: () => {
                  Promise.all([
                    m.query.invalidate(Nt, d),
                    m.query.invalidate(ze, d),
                  ]);
                },
                children: (0, X.jsx)(T, {
                  id: `chatgptProjectHome.connector.retrySources`,
                  defaultMessage: `Retry`,
                  description: `Retry loading project sources before adding a connector source`,
                }),
              }),
            ],
          })
        : null),
      (t[79] = d),
      (t[80] = m),
      (t[81] = O.isError),
      (t[82] = Ae))
    : (Ae = t[82]);
  let je;
  t[83] !== F || t[84] !== G
    ? ((je =
        F && !G
          ? (0, X.jsx)(`p`, {
              className: `text-sm text-secondary`,
              role: `status`,
              children: (0, X.jsx)(T, {
                id: `chatgptProjectHome.connector.limitReached`,
                defaultMessage: `This project has reached its app source limit`,
                description: `Message when a project cannot attach another Google Drive, Slack, or Linear source because its connector scope limit is reached`,
              }),
            })
          : null),
      (t[83] = F),
      (t[84] = G),
      (t[85] = je))
    : (je = t[85]);
  let Ne = `${g}-error`,
    Pe;
  t[86] === ce
    ? (Pe = t[87])
    : ((Pe = ce
        ? (0, X.jsx)(T, {
            id: `chatgptProjectHome.connector.invalidUrl`,
            defaultMessage: `Enter a valid HTTP or HTTPS link`,
            description: `Validation error when a project connector source link is empty, malformed, or uses an unsupported URL protocol`,
          })
        : null),
      (t[86] = ce),
      (t[87] = Pe));
  let Ie;
  t[88] !== Ne || t[89] !== Pe
    ? ((Ie = (0, X.jsx)(`div`, {
        id: Ne,
        className: `text-sm text-danger`,
        role: `alert`,
        children: Pe,
      })),
      (t[88] = Ne),
      (t[89] = Pe),
      (t[90] = Ie))
    : (Ie = t[90]);
  let Le;
  t[91] !== _e ||
  t[92] !== Ce ||
  t[93] !== Oe ||
  t[94] !== ke ||
  t[95] !== Ae ||
  t[96] !== je ||
  t[97] !== Ie
    ? ((Le = (0, X.jsx)(x, {
        children: (0, X.jsxs)(xe, { children: [_e, Ce, Oe, ke, Ae, je, Ie] }),
      })),
      (t[91] = _e),
      (t[92] = Ce),
      (t[93] = Oe),
      (t[94] = ke),
      (t[95] = Ae),
      (t[96] = je),
      (t[97] = Ie),
      (t[98] = Le))
    : (Le = t[98]);
  let Re;
  t[99] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = (0, X.jsx)(T, {
        id: `chatgptProjectHome.connector.back`,
        defaultMessage: `Back`,
        description: `Button returning from the project connector URL form to the Add sources choices`,
      })),
      (t[99] = Re))
    : (Re = t[99]);
  let Be;
  t[100] !== G || t[101] !== s
    ? ((Be = (0, X.jsx)(C, {
        color: `secondary`,
        type: `button`,
        disabled: G,
        onClick: s,
        children: Re,
      })),
      (t[100] = G),
      (t[101] = s),
      (t[102] = Be))
    : (Be = t[102]);
  let Ve;
  t[103] !== L || t[104] !== G || t[105] !== _
    ? ((Ve = !L || G || _.trim() === ``),
      (t[103] = L),
      (t[104] = G),
      (t[105] = _),
      (t[106] = Ve))
    : (Ve = t[106]);
  let He;
  t[107] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((He = (0, X.jsx)(T, {
        id: `chatgptProjectHome.connector.add`,
        defaultMessage: `Add`,
        description: `Button attaching a connector source URL to a ChatGPT project and starting its initial sync when supported`,
      })),
      (t[107] = He))
    : (He = t[107]);
  let Ue;
  t[108] !== G || t[109] !== Ve
    ? ((Ue = (0, X.jsx)(C, {
        color: `primary`,
        type: `submit`,
        disabled: Ve,
        loading: G,
        children: He,
      })),
      (t[108] = G),
      (t[109] = Ve),
      (t[110] = Ue))
    : (Ue = t[110]);
  let We;
  t[111] !== Be || t[112] !== Ue
    ? ((We = (0, X.jsx)(x, {
        children: (0, X.jsxs)(re, { children: [Be, Ue] }),
      })),
      (t[111] = Be),
      (t[112] = Ue),
      (t[113] = We))
    : (We = t[113]);
  let Ke;
  t[114] !== fe || t[115] !== he || t[116] !== Le || t[117] !== We
    ? ((Ke = (0, X.jsxs)(ne, {
        as: `form`,
        noValidate: !0,
        onSubmit: fe,
        children: [he, Le, We],
      })),
      (t[114] = fe),
      (t[115] = he),
      (t[116] = Le),
      (t[117] = We),
      (t[118] = Ke))
    : (Ke = t[118]);
  let qe;
  return (
    t[119] !== le || t[120] !== ue || t[121] !== Ke
      ? ((qe = (0, X.jsx)(ae, {
          open: !0,
          size: `compact`,
          variant: `chatgpt`,
          contentProps: le,
          onOpenChange: ue,
          children: Ke,
        })),
        (t[119] = le),
        (t[120] = ue),
        (t[121] = Ke),
        (t[122] = qe))
      : (qe = t[122]),
    qe
  );
}
function yn(e, t, n, r) {
  let i = e.get(he),
    a = {
      interaction: `project_connector_source_attachment`,
      result: n,
      scope_type: t,
    };
  (i.count(`projects`, `latency_interaction`, a),
    i.hist(
      `projects`,
      `latency_interaction_duration_ms`,
      a,
      Math.max(0, Math.round(performance.now() - r)),
    ));
}
var bn, xn, X, Sn;
function Cn() {
  return (Cn = e(() => {
    ((bn = Ce()),
      Be(),
      ge(),
      n(),
      B(),
      q(),
      (xn = U()),
      E(),
      Se(),
      fe(),
      O(),
      we(),
      z(),
      it(),
      P(),
      V(),
      b(),
      pt(),
      qe(),
      h(),
      lt(),
      Mt(),
      zt(),
      qt(),
      (X = K()),
      (Sn = u({
        google_drive: {
          id: `chatgptProjectHome.connector.addDrive`,
          defaultMessage: `Add Google Drive source`,
          description: `Title of the dialog for adding a Google Drive file or folder to a project`,
        },
        slack: {
          id: `chatgptProjectHome.connector.addSlack`,
          defaultMessage: `Add Slack source`,
          description: `Title of the dialog for adding a Slack channel to a project`,
        },
        linear: {
          id: `chatgptProjectHome.connector.addLinear`,
          defaultMessage: `Add Linear source`,
          description: `Title of the dialog for adding a Linear team or project to a project`,
        },
      })));
  }))();
}
function wn(e) {
  return (
    e?.checkGate(`15851580`, { disableExposureLog: !0 }) === !0 &&
    (e.checkGate(`224248639`, { disableExposureLog: !0 }) ||
      e
        .getLayer(`3017902351`, { disableExposureLog: !0 })
        .get(`web_file_library_enabled`, !1))
  );
}
var Tn, En;
function Dn() {
  return (Dn = e(() => {
    (q(),
      fe(),
      b(),
      A(),
      qe(),
      Le(),
      W(),
      (Tn = g(
        ee,
        ({ get: e }) => wn(e(Te)),
        ({ get: e, set: t }) => {
          let n = e(Te);
          if (n == null) return;
          let r = () => t(wn(n));
          return (
            n.on(`values_updated`, r),
            () => {
              n.off(`values_updated`, r);
            }
          );
        },
      )),
      (En = D(ee, (e, { get: t }) => {
        if (t(De).status !== `allowed` || !t(Tn)) return !1;
        let { data: n, isError: r } = t(_e),
          { data: i, isError: a } = t(ze, e);
        return (
          n != null &&
          !r &&
          n.fileLibraryEnabledForRegistrationCountry !== !1 &&
          i != null &&
          !a &&
          !tt(i) &&
          Ke(i) !== `project-only` &&
          i.gizmo.current_user_permission?.can_write === !0
        );
      })));
  }))();
}
function On(e) {
  let t = (0, kn.c)(5),
    { disabled: n, onSelect: r, projectId: i } = e,
    a = H(En, i),
    o = wt(),
    s;
  return (
    t[0] !== n || t[1] !== a || t[2] !== o || t[3] !== r
      ? ((s = a
          ? (0, An.jsx)(Yt, {
              disabled: n,
              icon: o
                ? (0, An.jsx)(_, { className: `text-default` })
                : (0, An.jsx)(N, { className: `text-default` }),
              onSelect: r,
              children: o
                ? (0, An.jsx)(T, {
                    id: `chatgptProjectHome.sources.library.button.space`,
                    defaultMessage: `Space`,
                    description: `Action in the ChatGPT project Add sources dialog that selects existing Space files to add as project reference material. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                  })
                : (0, An.jsx)(T, {
                    id: `chatgptProjectHome.sources.library.button`,
                    defaultMessage: `Library`,
                    description: `Action in the ChatGPT project Add sources dialog that selects existing Library files to add as project reference material`,
                  }),
            })
          : null),
        (t[0] = n),
        (t[1] = a),
        (t[2] = o),
        (t[3] = r),
        (t[4] = s))
      : (s = t[4]),
    s
  );
}
var kn, An;
function jn() {
  return (jn = e(() => {
    ((kn = Ce()), q(), E(), ke(), ht(), Qt(), Dn(), (An = K()));
  }))();
}
function Mn(e, { interaction: t, startedAtMs: n, result: r }) {
  let i = e.get(he),
    a = { source_type: `file`, interaction: t, result: r };
  (i.count(`projects`, `latency_interaction`, a),
    i.hist(
      `projects`,
      `latency_interaction_duration_ms`,
      a,
      Math.max(0, Math.round(performance.now() - n)),
    ));
}
function Nn() {
  return (Nn = e(() => {
    Se();
  }))();
}
async function Pn(
  e,
  { accountId: t, files: n, projectId: r, startedAtMs: i, userId: a },
) {
  let s = e.get(o),
    c = () => {
      if (e.get(J) !== t || e.get(Y) !== a)
        throw Error(
          ut(e)
            ? s.formatMessage({
                id: `chatgptProjectHome.sources.library.accessChanged.space`,
                defaultMessage: `Space access changed. Close this dialog and try again`,
                description: `Recovery guidance when the account or project permissions change before selected Space files can be added to a ChatGPT project. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
              })
            : s.formatMessage({
                id: `chatgptProjectHome.sources.library.accessChanged`,
                defaultMessage: `Library access changed. Close this dialog and try again`,
                description: `Recovery guidance when the account or project permissions change before selected Library files can be added to a ChatGPT project`,
              }),
        );
    };
  c();
  let l = await Ze(r);
  if (
    (c(),
    !l.gizmo.current_user_permission?.can_write ||
      tt(l) ||
      Ke(l) === `project-only`)
  )
    throw Error(
      ut(e)
        ? s.formatMessage({
            id: `chatgptProjectHome.sources.library.unavailable.space`,
            defaultMessage: `Space files can only be added to an editable private project with default memory`,
            description: `Error when a project's sharing, memory, or edit access changes before selected Space files are attached. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          })
        : s.formatMessage({
            id: `chatgptProjectHome.sources.library.unavailable`,
            defaultMessage: `Library files can only be added to an editable private project with default memory`,
            description: `Error when a project's sharing, memory, or edit access changes before selected Library files are attached`,
          }),
    );
  let u = new Set(l.files.map((e) => e.file_id || e.id)),
    d = (0, Fn.default)(n, `file_id`).filter((e) => !u.has(e.file_id));
  if (d.length === 0) return l;
  let f = l.project_file_limits?.max_file_limit,
    ee = new Set(
      l.files.filter((e) => jt(e) == null).map((e) => e.file_id || e.id),
    ).size,
    p = f == null ? d : d.slice(0, Math.max(0, f - ee));
  if (p.length < d.length) {
    let t = s.formatMessage(
      {
        id: `chatgptProjectHome.sources.library.fileLimit`,
        defaultMessage: `This project supports up to {limit, number} files. Files beyond the limit were not added`,
        description: `Warning when only the selected Library files that fit within the ChatGPT project's server-provided file limit are added`,
      },
      { limit: f },
    );
    if (p.length === 0) throw Error(t);
    e.get(ie).danger(t, {
      errorAnalytics: { toastId: `attachFiles.attachProjectLibraryFiles` },
    });
  }
  let m = performance.now(),
    h = `failed`;
  try {
    let e = await nt({
      beforeRequest: c,
      files: p.map((e) => ({
        file_id: e.file_id,
        library_file_id: e.id,
        location: `fs`,
        name: e.file_name,
        type: e.mime_type ?? ((0, In.lookup)(e.file_name) || null),
      })),
      projectId: r,
    });
    return ((h = `completed`), c(), e);
  } finally {
    if (e.get(J) === t && e.get(Y) === a) {
      Mn(e, {
        interaction: `project_source_file_attach_request`,
        startedAtMs: m,
        result: h,
      });
      for (let t of p)
        Mn(e, {
          interaction: `project_source_attachment`,
          startedAtMs: i,
          result: h,
        });
    }
  }
}
var Fn, In;
function Ln() {
  return (Ln = e(() => {
    ((Fn = t(le(), 1)),
      (In = w()),
      fe(),
      P(),
      Ne(),
      ht(),
      Ye(),
      qe(),
      Le(),
      At(),
      Nn());
  }))();
}
function Rn(e) {
  let t = (0, Bn.c)(4),
    n = Me(J),
    r = Me(Y),
    i;
  return (
    t[0] !== n || t[1] !== e || t[2] !== r
      ? ((i =
          n != null && r != null
            ? (0, Hn.jsx)(
                zn,
                { ...e, accountId: n, userId: r },
                `${n}:${r}:${e.projectId}`,
              )
            : null),
        (t[0] = n),
        (t[1] = e),
        (t[2] = r),
        (t[3] = i))
      : (i = t[3]),
    i
  );
}
function zn(e) {
  let t = (0, Bn.c)(42),
    {
      accountId: n,
      disabled: r,
      onClose: i,
      onCloseAutoFocus: a,
      onUploadFiles: o,
      projectId: s,
      userId: c,
    } = e,
    l = de(ee),
    u = wt(),
    d = H(En, s),
    f;
  t[0] === l
    ? (f = t[1])
    : ((f = () =>
        Dt(l, {
          libraryOrigin: et.CHATGPT_FILE_LIBRARY_ORIGIN_PROJECT_SOURCES,
          entryPoint: Re.CHATGPT_FILE_LIBRARY_ENTRY_POINT_PROJECT,
        })),
      (t[0] = l),
      (t[1] = f));
  let [p] = (0, Vn.useState)(f),
    m;
  t[2] !== n || t[3] !== s || t[4] !== c
    ? ((m = mt(s, n, c)), (t[2] = n), (t[3] = s), (t[4] = c), (t[5] = m))
    : (m = t[5]);
  let h;
  t[6] === s ? (h = t[7]) : ((h = Ie(s)), (t[6] = s), (t[7] = h));
  let g, _;
  t[8] !== n || t[9] !== s || t[10] !== l || t[11] !== c
    ? ((g = (e) => Pn(l, { ...e, accountId: n, projectId: s, userId: c })),
      (_ = async (e) => {
        l.get(J) === n &&
          l.get(Y) === c &&
          (await l.query.cancel(ze, s),
          l.get(J) === n && l.get(Y) === c && Ve(l.queryClient, e));
      }),
      (t[8] = n),
      (t[9] = s),
      (t[10] = l),
      (t[11] = c),
      (t[12] = g),
      (t[13] = _))
    : ((g = t[12]), (_ = t[13]));
  let v;
  t[14] !== n || t[15] !== u || t[16] !== s || t[17] !== l || t[18] !== c
    ? ((v = (e) => {
        l.get(J) === n &&
          l.get(Y) === c &&
          (l.get(ie).danger(
            u
              ? (0, Hn.jsx)(T, {
                  id: `chatgptProjectHome.sources.library.attachFailed.space`,
                  defaultMessage: `Unable to add files`,
                  description: `Error shown after adding existing Space files to a ChatGPT project's sources fails; users can reopen the Space picker to try again`,
                })
              : (0, Hn.jsx)(T, {
                  id: `chatgptProjectHome.sources.library.attachFailed`,
                  defaultMessage: `Unable to add Library files`,
                  description: `Error shown after adding existing Library files to a ChatGPT project's sources fails; users can reopen the Library picker to try again`,
                }),
            {
              errorAnalytics: {
                toastId: `chatgptProjectHome.sources.library.attachFailed`,
              },
              description: Fe(e) ?? e.message,
            },
          ),
          l.query.invalidate(ze, s));
      }),
      (t[14] = n),
      (t[15] = u),
      (t[16] = s),
      (t[17] = l),
      (t[18] = c),
      (t[19] = v))
    : (v = t[19]);
  let y;
  t[20] !== m || t[21] !== h || t[22] !== g || t[23] !== _ || t[24] !== v
    ? ((y = {
        mutationKey: m,
        scope: h,
        mutationFn: g,
        onSuccess: _,
        onError: v,
      }),
      (t[20] = m),
      (t[21] = h),
      (t[22] = g),
      (t[23] = _),
      (t[24] = v),
      (t[25] = y))
    : (y = t[25]);
  let { mutate: b } = k(y),
    x = r || !d,
    S;
  t[26] !== r || t[27] !== d || t[28] !== b
    ? ((S = (e) => {
        !r && d && b({ files: e, startedAtMs: performance.now() });
      }),
      (t[26] = r),
      (t[27] = d),
      (t[28] = b),
      (t[29] = S))
    : (S = t[29]);
  let C;
  t[30] === i
    ? (C = t[31])
    : ((C = (e) => {
        e || i();
      }),
      (t[30] = i),
      (t[31] = C));
  let w;
  t[32] !== p || t[33] !== o
    ? ((w =
        o == null
          ? void 0
          : () => {
              let e = p.startUpload();
              e != null && o(e);
            }),
      (t[32] = p),
      (t[33] = o),
      (t[34] = w))
    : (w = t[34]);
  let E;
  return (
    t[35] !== p ||
    t[36] !== a ||
    t[37] !== C ||
    t[38] !== w ||
    t[39] !== x ||
    t[40] !== S
      ? ((E = (0, Hn.jsx)(kt, {
          open: !0,
          analytics: p,
          attachmentTarget: `project`,
          disabled: x,
          onAttachFiles: S,
          onCloseAutoFocus: a,
          onOpenChange: C,
          onUploadFiles: w,
        })),
        (t[35] = p),
        (t[36] = a),
        (t[37] = C),
        (t[38] = w),
        (t[39] = x),
        (t[40] = S),
        (t[41] = E))
      : (E = t[41]),
    E
  );
}
var Bn, Vn, Hn;
function Un() {
  return (Un = e(() => {
    ((Bn = Ce()),
      st(),
      B(),
      q(),
      (Vn = U()),
      E(),
      fe(),
      P(),
      ht(),
      Et(),
      Ot(),
      b(),
      pt(),
      Je(),
      qe(),
      Dn(),
      Ln(),
      (Hn = K()));
  }))();
}
function Wn(e) {
  let t = (0, Gn.c)(65),
    { disabled: n, onBack: r, onFilesSelected: a, projectId: o } = e,
    s = de(ee),
    c = te(),
    l = (0, Kn.useId)(),
    u = (0, Kn.useId)(),
    d = (0, Kn.useId)(),
    [f, p] = (0, Kn.useState)(``),
    m;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = { text: ``, isTooLarge: !1 }), (t[0] = m))
    : (m = t[0]);
  let [h, g] = (0, Kn.useState)(m),
    { text: _, isTooLarge: v } = h,
    y;
  t[1] !== n ||
  t[2] !== v ||
  t[3] !== a ||
  t[4] !== o ||
  t[5] !== s ||
  t[6] !== _ ||
  t[7] !== f
    ? ((y = (e) => {
        if ((e.preventDefault(), n || v || _.trim().length === 0)) return;
        let t =
            f
              .trim()
              .replace(/\p{Cc}/gu, ``)
              .replace(/[\\/:*?"<>|]+/g, `-`)
              .replace(/\s+/g, `-`)
              .replace(/-+/g, `-`)
              .replace(/^[-.]+|[-.]+$/g, ``) || `pasted`,
          r = new File([_], `${t.slice(0, 80)}.txt`, { type: `text/plain` });
        (s.get(he).count(`projects`, `snorlax_add_text_modal_save_clicked`, {
          first_party_project_type:
            s.query.getData(ze, o)?.gizmo.gizmo_snorlax_type ?? `none`,
          has_title: f.trim().length > 0 ? `true` : `false`,
        }),
          i(s, ot, {
            legacyStatsigEventName: `Upload File`,
            selectionSource: Ct.CHATGPT_FILE_SELECTION_SOURCE_TEXT,
            entrySurface: `project_sources`,
          }),
          a([r]));
      }),
      (t[1] = n),
      (t[2] = v),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = _),
      (t[7] = f),
      (t[8] = y))
    : (y = t[8]);
  let b;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Z.jsx)(`header`, {
        className: `flex min-h-14 shrink-0 items-center py-2.5 ps-4 pe-13 select-none`,
        children: (0, Z.jsx)(oe, {
          className: `text-heading-sm leading-7 font-normal text-default`,
          children: (0, Z.jsx)(T, {
            id: `chatgptConversations.projectHome.textSource.title`,
            defaultMessage: `Add text source`,
            description: `Title of the dialog for adding pasted or typed text to a ChatGPT project's sources`,
          }),
        }),
      })),
      (t[9] = b))
    : (b = t[9]);
  let x;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, Z.jsx)(`p`, {
        className: `text-sm text-secondary select-none`,
        children: (0, Z.jsx)(T, {
          id: `chatgptConversations.projectHome.textSource.description`,
          defaultMessage: `Paste or type text to add it to this project’s files`,
          description: `Instructions above the text source editor explaining that the pasted or typed text will be saved as a file in the current ChatGPT project`,
        }),
      })),
      (t[10] = x))
    : (x = t[10]);
  let S;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Z.jsx)(T, {
        id: `chatgptConversations.projectHome.textSource.titleLabel`,
        defaultMessage: `Title (optional)`,
        description: `Label for the optional title used to name a pasted text source in a ChatGPT project`,
      })),
      (t[11] = S))
    : (S = t[11]);
  let w;
  t[12] === l
    ? (w = t[13])
    : ((w = (0, Z.jsx)(`label`, {
        className: `text-sm leading-5 text-secondary select-none`,
        htmlFor: l,
        children: S,
      })),
      (t[12] = l),
      (t[13] = w));
  let E;
  t[14] === c
    ? (E = t[15])
    : ((E = c.formatMessage({
        id: `chatgptConversations.projectHome.textSource.titlePlaceholder`,
        defaultMessage: `e.g., Team onboarding notes`,
        description: `Example title in the optional name field for a pasted text source in a ChatGPT project`,
      })),
      (t[14] = c),
      (t[15] = E));
  let D;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (e) => p(e.target.value)), (t[16] = D))
    : (D = t[16]);
  let O;
  t[17] !== n || t[18] !== E || t[19] !== f || t[20] !== l
    ? ((O = (0, Z.jsx)(xt, {
        id: l,
        autoFocus: !0,
        disabled: n,
        name: `source-title`,
        placeholder: E,
        value: f,
        onChange: D,
      })),
      (t[17] = n),
      (t[18] = E),
      (t[19] = f),
      (t[20] = l),
      (t[21] = O))
    : (O = t[21]);
  let k;
  t[22] !== O || t[23] !== w
    ? ((k = (0, Z.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [w, O],
      })),
      (t[22] = O),
      (t[23] = w),
      (t[24] = k))
    : (k = t[24]);
  let A;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, Z.jsx)(T, {
        id: `chatgptConversations.projectHome.textSource.textLabel`,
        defaultMessage: `Text`,
        description: `Label for the text to save as a ChatGPT project source`,
      })),
      (t[25] = A))
    : (A = t[25]);
  let j;
  t[26] === u
    ? (j = t[27])
    : ((j = (0, Z.jsx)(`label`, {
        className: `text-sm leading-5 text-secondary select-none`,
        htmlFor: u,
        children: A,
      })),
      (t[26] = u),
      (t[27] = j));
  let M = v ? d : void 0,
    N = v || void 0,
    P;
  t[28] === c
    ? (P = t[29])
    : ((P = c.formatMessage({
        id: `chatgptConversations.projectHome.textSource.placeholder`,
        defaultMessage: `Paste or type your text here…`,
        description: `Placeholder in the editor for pasting or typing a ChatGPT project source`,
      })),
      (t[28] = c),
      (t[29] = P));
  let F;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (e) => {
        let t = e.target.value;
        g({ text: t, isTooLarge: new Blob([t]).size > We });
      }),
      (t[30] = F))
    : (F = t[30]);
  let I;
  t[31] !== n ||
  t[32] !== M ||
  t[33] !== N ||
  t[34] !== P ||
  t[35] !== _ ||
  t[36] !== u
    ? ((I = (0, Z.jsx)(Ue, {
        id: u,
        "aria-describedby": M,
        "aria-invalid": N,
        disabled: n,
        name: `source-text`,
        placeholder: P,
        rows: 10,
        value: _,
        onChange: F,
      })),
      (t[31] = n),
      (t[32] = M),
      (t[33] = N),
      (t[34] = P),
      (t[35] = _),
      (t[36] = u),
      (t[37] = I))
    : (I = t[37]);
  let L;
  t[38] !== j || t[39] !== I
    ? ((L = (0, Z.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [j, I],
      })),
      (t[38] = j),
      (t[39] = I),
      (t[40] = L))
    : (L = t[40]);
  let R;
  t[41] !== d || t[42] !== v
    ? ((R = v
        ? (0, Z.jsx)(`p`, {
            id: d,
            className: `text-sm text-danger`,
            role: `alert`,
            children: (0, Z.jsx)(T, {
              id: `chatgptConversations.projectHome.textSource.tooLarge`,
              defaultMessage: `Text must be {maxSizeMb, number} MB or smaller`,
              description: `Validation error when pasted text exceeds the ChatGPT project file upload size limit in megabytes`,
              values: { maxSizeMb: We / 1048576 },
            }),
          })
        : null),
      (t[41] = d),
      (t[42] = v),
      (t[43] = R))
    : (R = t[43]);
  let ie;
  t[44] !== k || t[45] !== L || t[46] !== R
    ? ((ie = (0, Z.jsxs)(`div`, {
        className: `flex min-h-0 flex-col gap-4 overflow-y-auto px-4 pt-2`,
        children: [x, k, L, R],
      })),
      (t[44] = k),
      (t[45] = L),
      (t[46] = R),
      (t[47] = ie))
    : (ie = t[47]);
  let z;
  t[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, Z.jsx)(T, {
        id: `chatgptConversations.projectHome.textSource.back`,
        defaultMessage: `Back`,
        description: `Button that returns from the text source editor to the ChatGPT project Add sources dialog without saving`,
      })),
      (t[48] = z))
    : (z = t[48]);
  let B;
  t[49] === r
    ? (B = t[50])
    : ((B = (0, Z.jsx)(C, {
        color: `secondary`,
        onClick: r,
        size: `dialog`,
        type: `button`,
        children: z,
      })),
      (t[49] = r),
      (t[50] = B));
  let V;
  t[51] !== n || t[52] !== v || t[53] !== _
    ? ((V = n || _.trim().length === 0 || v),
      (t[51] = n),
      (t[52] = v),
      (t[53] = _),
      (t[54] = V))
    : (V = t[54]);
  let ae;
  t[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (0, Z.jsx)(T, {
        id: `chatgptConversations.projectHome.textSource.save`,
        defaultMessage: `Save`,
        description: `Button that uploads and attaches the pasted text as a ChatGPT project source`,
      })),
      (t[55] = ae))
    : (ae = t[55]);
  let H;
  t[56] === V
    ? (H = t[57])
    : ((H = (0, Z.jsx)(C, {
        color: `primary`,
        disabled: V,
        size: `dialog`,
        type: `submit`,
        children: ae,
      })),
      (t[56] = V),
      (t[57] = H));
  let U;
  t[58] !== B || t[59] !== H
    ? ((U = (0, Z.jsx)(`footer`, {
        className: `shrink-0 p-4 select-none`,
        children: (0, Z.jsxs)(re, { children: [B, H] }),
      })),
      (t[58] = B),
      (t[59] = H),
      (t[60] = U))
    : (U = t[60]);
  let W;
  return (
    t[61] !== ie || t[62] !== U || t[63] !== y
      ? ((W = (0, Z.jsxs)(ne, {
          as: `form`,
          className: `max-h-[calc(100vh-6rem)] min-h-0 overflow-hidden`,
          variant: `chatgpt`,
          onSubmit: y,
          children: [b, ie, U],
        })),
        (t[61] = ie),
        (t[62] = U),
        (t[63] = y),
        (t[64] = W))
      : (W = t[64]),
    W
  );
}
var Gn, Kn, Z;
function qn() {
  return (qn = e(() => {
    ((Gn = Ce()),
      yt(),
      q(),
      (Kn = U()),
      E(),
      Se(),
      O(),
      we(),
      z(),
      it(),
      V(),
      b(),
      Ye(),
      qe(),
      (Z = K()));
  }))();
}
var Jn, Yn;
function Xn() {
  return (Xn = e(() => {
    (U(),
      (Jn = K()),
      (Yn = (e) =>
        (0, Jn.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, Jn.jsx)(`path`, {
            d: `M14.3352 17.5003V15.6654H12.5002C12.1331 15.6654 11.8354 15.3674 11.8352 15.0003C11.8352 14.6331 12.133 14.3353 12.5002 14.3353H14.3352V12.5003C14.3352 12.1331 14.633 11.8353 15.0002 11.8353C15.3674 11.8355 15.6653 12.1332 15.6653 12.5003V14.3353H17.5002L17.634 14.349C17.937 14.411 18.1653 14.679 18.1653 15.0003C18.1651 15.3215 17.9369 15.5897 17.634 15.6517L17.5002 15.6654H15.6653V17.5003C15.6651 17.8673 15.3673 18.1652 15.0002 18.1654C14.6331 18.1654 14.3354 17.8674 14.3352 17.5003ZM16.0012 8.33333V7.33333C16.0012 6.62229 16.0013 6.12896 15.97 5.74544C15.9469 5.46349 15.9091 5.27398 15.8577 5.1302L15.802 5.00032C15.6481 4.69821 15.4137 4.44519 15.1262 4.26888L14.9993 4.19856C14.8413 4.11811 14.6297 4.06128 14.2542 4.03059C13.8707 3.99928 13.3772 3.99837 12.6663 3.99837H9.16431C9.16438 4.04639 9.15951 4.09505 9.14868 4.14388L8.61646 4.02571H8.61548L9.14868 4.14388L8.69263 6.19954C8.5874 6.67309 8.50752 7.06283 8.33911 7.3929L8.26196 7.53059C8.12314 7.75262 7.94729 7.94837 7.74341 8.11067L7.53052 8.26204C7.26187 8.42999 6.95158 8.52024 6.58521 8.60579L6.19946 8.6927L4.1438 9.14876L4.02564 8.61556V8.61653L4.1438 9.14876C4.09497 9.15959 4.04631 9.16446 3.99829 9.16438V12.6663C3.99829 13.3772 3.9992 13.8707 4.03052 14.2542C4.0612 14.6298 4.11803 14.8413 4.19849 14.9993L4.2688 15.1263C4.44511 15.4137 4.69813 15.6481 5.00024 15.8021L5.13013 15.8577C5.2739 15.9092 5.46341 15.947 5.74536 15.97C6.12888 16.0014 6.62221 16.0013 7.33325 16.0013H8.28442C8.65158 16.0013 8.94929 16.2992 8.94946 16.6663C8.94946 17.0336 8.65169 17.3314 8.28442 17.3314H7.33325C6.64416 17.3314 6.0872 17.332 5.63696 17.2952C5.23642 17.2625 4.87552 17.1982 4.53931 17.054L4.39673 16.9866C3.87561 16.7211 3.43911 16.3174 3.13501 15.8216L3.01294 15.6038C2.82097 15.2271 2.74177 14.8206 2.70435 14.3626C2.66758 13.9124 2.66821 13.3553 2.66821 12.6663V9.00032C2.66821 7.44077 3.58925 5.86261 4.76196 4.70638C5.9331 3.55172 7.50845 2.6675 9.00024 2.66927V2.66829H12.6663C13.3553 2.66829 13.9123 2.66765 14.3625 2.70442C14.8206 2.74184 15.227 2.82105 15.6038 3.01302L15.8215 3.13509C16.3174 3.43919 16.7211 3.87569 16.9866 4.39681L17.053 4.53938C17.1973 4.8757 17.2624 5.23636 17.2952 5.63704C17.332 6.08728 17.3313 6.64424 17.3313 7.33333V8.33333C17.3313 8.7006 17.0335 8.99837 16.6663 8.99837C16.2991 8.99819 16.0012 8.70049 16.0012 8.33333ZM7.76001 4.26204C7.06176 4.53903 6.3362 5.02201 5.69556 5.65364C5.04212 6.29794 4.53764 7.03653 4.25415 7.76204L5.91138 7.39388L6.30689 7.30403C6.62563 7.22833 6.73681 7.18952 6.82544 7.13411L6.91528 7.07063C7.00136 7.00214 7.07542 6.91924 7.13403 6.82552L7.18579 6.722C7.23608 6.59782 7.28758 6.38943 7.3938 5.91145L7.76001 4.26204Z`,
          }),
        })));
  }))();
}
function Zn(e) {
  let t = (0, Qn.c)(5),
    { disabled: n, onSelect: i, projectId: a } = e,
    o = H(r, `2369306882`),
    { data: s } = H(ze, a);
  if (!o || s == null || s.gizmo.gizmo_snorlax_type != null) return null;
  let c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $n.jsx)(Ae, { className: `text-default` })), (t[0] = c))
    : (c = t[0]);
  let l;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, $n.jsx)(T, {
        id: `chatgptProjectHome.website.tile`,
        defaultMessage: `URL`,
        description: `Button in the ChatGPT project Add sources dialog that opens a form to add a website or web page URL`,
      })),
      (t[1] = l))
    : (l = t[1]);
  let u;
  return (
    t[2] !== n || t[3] !== i
      ? ((u = (0, $n.jsx)(Yt, {
          disabled: n,
          icon: c,
          onSelect: i,
          children: l,
        })),
        (t[2] = n),
        (t[3] = i),
        (t[4] = u))
      : (u = t[4]),
    u
  );
}
var Qn, $n;
function er() {
  return (er = e(() => {
    ((Qn = Ce()), q(), E(), ke(), A(), qe(), Qt(), ($n = K()));
  }))();
}
function tr(e) {
  let t = (0, sr.c)(110),
    {
      disabled: n,
      onBack: i,
      onClose: o,
      onCloseAutoFocus: l,
      projectId: u,
    } = e,
    d = de(ee),
    f = te(),
    m = s(),
    h = (0, cr.useId)(),
    [g, _] = (0, cr.useState)(!1),
    [v, y] = (0, cr.useState)(null),
    b = Me(J),
    S = H(r, `2369306882`),
    { data: w } = H(ze, u),
    E = at(),
    D;
  t[0] !== b || t[1] !== E || t[2] !== n || t[3] !== S || t[4] !== w
    ? ((D =
        !n &&
        S &&
        b != null &&
        w != null &&
        w.gizmo.gizmo_snorlax_type == null &&
        Ge(w.gizmo.current_user_permission?.can_write, E)),
      (t[0] = b),
      (t[1] = E),
      (t[2] = n),
      (t[3] = S),
      (t[4] = w),
      (t[5] = D))
    : (D = t[5]);
  let O = D,
    A;
  t[6] !== b || t[7] !== u
    ? ((A = [`chatgpt-project-connector-scopes`, u, `all`, b]),
      (t[6] = b),
      (t[7] = u),
      (t[8] = A))
    : (A = t[8]);
  let j;
  t[9] === u
    ? (j = t[10])
    : ((j = [`chatgpt-project-connector-scopes`, u]), (t[9] = u), (t[10] = j));
  let M;
  t[11] !== A || t[12] !== j
    ? ((M = [A, j]), (t[11] = A), (t[12] = j), (t[13] = M))
    : (M = t[13]);
  let N = M,
    P;
  t[14] !== b || t[15] !== u
    ? ((P = [`chatgpt-project-website-source`, b, u]),
      (t[14] = b),
      (t[15] = u),
      (t[16] = P))
    : (P = t[16]);
  let F = P,
    I;
  t[17] !== b || t[18] !== F || t[19] !== o || t[20] !== d
    ? ((I = () => {
        let e = d.queryClient.getMutationCache(),
          t = e.find({ mutationKey: F, exact: !0, status: `pending` });
        return {
          initialUrl: t?.state.variables ?? ``,
          subscribe: (n) => {
            let r = () => {
                (n(), t?.state.status === `success` && d.get(J) === b && o());
              },
              i = e.subscribe(r);
            return (r(), i);
          },
          getSnapshot: () =>
            d.queryClient.isMutating({ mutationKey: F, exact: !0 }) > 0,
        };
      }),
      (t[17] = b),
      (t[18] = F),
      (t[19] = o),
      (t[20] = d),
      (t[21] = I))
    : (I = t[21]);
  let [L] = (0, cr.useState)(I),
    [R, z] = (0, cr.useState)(L.initialUrl),
    B = (0, cr.useSyncExternalStore)(L.subscribe, L.getSnapshot, rr),
    V;
  t[22] !== b || t[23] !== u || t[24] !== d
    ? ((V = async (e) => {
        if (b == null || d.get(J) !== b)
          throw Error(`Project account changed before adding the website`);
        await c.safePost(`/projects/{project_id}/connector_scopes`, {
          additionalHeaders: { "ChatGPT-Account-ID": b },
          parameters: { path: { project_id: u } },
          requestBody: { connector_type: `website`, original_url: e },
        });
      }),
      (t[22] = b),
      (t[23] = u),
      (t[24] = d),
      (t[25] = V))
    : (V = t[25]);
  let U;
  t[26] !== b || t[27] !== m || t[28] !== o || t[29] !== N || t[30] !== d
    ? ((U = async (e, t, n) => {
        (ar(d, `succeeded`, n.startedAtMs),
          await Promise.all(
            N.map((e) =>
              d.queryClient.cancelQueries({ queryKey: e, exact: !0 }),
            ),
          ));
        let r = d.get(J) === b;
        (await Promise.all(
          N.map((e) =>
            d.queryClient.invalidateQueries({
              queryKey: e,
              exact: !0,
              refetchType: r ? `active` : `none`,
            }),
          ),
        ),
          or(d, `completed`, n.startedAtMs),
          m() && d.get(J) === b && o());
      }),
      (t[26] = b),
      (t[27] = m),
      (t[28] = o),
      (t[29] = N),
      (t[30] = d),
      (t[31] = U))
    : (U = t[31]);
  let W;
  t[32] !== b || t[33] !== f || t[34] !== m || t[35] !== N || t[36] !== d
    ? ((W = (e, t, n) => {
        let r = n?.startedAtMs ?? performance.now();
        (ar(d, `failed`, r), or(d, `failed`, r));
        let i = d.get(J) === b;
        if (
          (Promise.all(
            N.map((e) =>
              d.queryClient.invalidateQueries({
                queryKey: e,
                exact: !0,
                refetchType: i ? `active` : `none`,
              }),
            ),
          ),
          !i)
        )
          return;
        let a =
          Fe(e) ??
          f.formatMessage({
            id: `chatgptProjectHome.website.addFailed`,
            defaultMessage: `We couldn't add that link. Check the URL and try again`,
            description: `Inline error in the Add URL dialog after saving a website source to a ChatGPT project fails. The entered URL remains available for correction or retry.`,
          });
        (d.get(ie).danger(a, {
          errorAnalytics: { toastId: `connector-scope-website-error` },
        }),
          m() && y(a));
      }),
      (t[32] = b),
      (t[33] = f),
      (t[34] = m),
      (t[35] = N),
      (t[36] = d),
      (t[37] = W))
    : (W = t[37]);
  let G;
  t[38] !== F || t[39] !== V || t[40] !== U || t[41] !== W
    ? ((G = {
        mutationKey: F,
        mutationFn: V,
        onMutate: nr,
        onSuccess: U,
        onError: W,
      }),
      (t[38] = F),
      (t[39] = V),
      (t[40] = U),
      (t[41] = W),
      (t[42] = G))
    : (G = t[42]);
  let { mutate: se } = k(G),
    K;
  t[43] === R ? (K = t[44]) : ((K = ir(R)), (t[43] = R), (t[44] = K));
  let q = K,
    ce = g && q == null,
    le = !B,
    Y;
  t[45] === l
    ? (Y = t[46])
    : ((Y = { onCloseAutoFocus: l }), (t[45] = l), (t[46] = Y));
  let ue;
  t[47] !== B || t[48] !== o
    ? ((ue = (e) => {
        !e && !B && o();
      }),
      (t[47] = B),
      (t[48] = o),
      (t[49] = ue))
    : (ue = t[49]);
  let fe;
  t[50] !== b ||
  t[51] !== O ||
  t[52] !== se ||
  t[53] !== F ||
  t[54] !== u ||
  t[55] !== d ||
  t[56] !== q
    ? ((fe = (e) => {
        (e.preventDefault(),
          !(
            !O ||
            d.queryClient.isMutating({ mutationKey: F, exact: !0 }) > 0 ||
            d.get(J) !== b ||
            !d.get(r, `2369306882`) ||
            d.get(ze, u).data?.gizmo.current_user_permission?.can_write !== !0
          ) && (_(!0), y(null), q != null && se(q)));
      }),
      (t[50] = b),
      (t[51] = O),
      (t[52] = se),
      (t[53] = F),
      (t[54] = u),
      (t[55] = d),
      (t[56] = q),
      (t[57] = fe))
    : (fe = t[57]);
  let pe;
  t[58] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = (0, Q.jsx)(p, {
        title: (0, Q.jsx)(oe, {
          children: (0, Q.jsx)(T, {
            id: `chatgptProjectHome.website.title`,
            defaultMessage: `Add URL`,
            description: `Title of the dialog for adding a website or web page as a ChatGPT project source`,
          }),
        }),
      })),
      (t[58] = pe))
    : (pe = t[58]);
  let me;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = (0, Q.jsx)(T, {
        id: `chatgptProjectHome.website.urlLabel`,
        defaultMessage: `URL`,
        description: `Accessible label for the website address field in a ChatGPT project's Add URL dialog`,
      })),
      (t[59] = me))
    : (me = t[59]);
  let he;
  t[60] === h
    ? (he = t[61])
    : ((he = (0, Q.jsx)(`label`, {
        className: `sr-only`,
        htmlFor: h,
        children: me,
      })),
      (t[60] = h),
      (t[61] = he));
  let ge = !O || B,
    _e = `${h}-description ${h}-error`,
    ve;
  t[62] === f
    ? (ve = t[63])
    : ((ve = f.formatMessage({
        id: `chatgptProjectHome.website.placeholder`,
        defaultMessage: `Paste URL`,
        description: `Placeholder for the website address field in a ChatGPT project's Add URL dialog`,
      })),
      (t[62] = f),
      (t[63] = ve));
  let ye;
  t[64] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ye = (e) => {
        (z(e.target.value), y(null));
      }),
      (t[64] = ye))
    : (ye = t[64]);
  let be;
  t[65] !== h ||
  t[66] !== ce ||
  t[67] !== ge ||
  t[68] !== _e ||
  t[69] !== ve ||
  t[70] !== R
    ? ((be = (0, Q.jsx)(xt, {
        id: h,
        autoFocus: !0,
        name: `project-website-url`,
        type: `text`,
        inputMode: `url`,
        value: R,
        disabled: ge,
        "aria-invalid": ce,
        "aria-describedby": _e,
        placeholder: ve,
        onChange: ye,
      })),
      (t[65] = h),
      (t[66] = ce),
      (t[67] = ge),
      (t[68] = _e),
      (t[69] = ve),
      (t[70] = R),
      (t[71] = be))
    : (be = t[71]);
  let Se = `${h}-description`,
    Ce;
  t[72] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ce = (0, Q.jsx)(T, {
        id: `chatgptProjectHome.website.description`,
        defaultMessage: `Add a website or web page by URL`,
        description: `Helper text in a ChatGPT project's Add URL dialog explaining that users can enter an HTTP or HTTPS website or web page address`,
      })),
      (t[72] = Ce))
    : (Ce = t[72]);
  let we;
  t[73] === Se
    ? (we = t[74])
    : ((we = (0, Q.jsx)(a, {
        className: `text-sm text-secondary select-none`,
        children: (0, Q.jsx)(`span`, { id: Se, children: Ce }),
      })),
      (t[73] = Se),
      (t[74] = we));
  let Te = `${h}-error`,
    Ee;
  t[75] !== ce || t[76] !== v
    ? ((Ee = ce
        ? (0, Q.jsx)(T, {
            id: `chatgptProjectHome.website.invalid`,
            defaultMessage: `That link isn’t supported. Try again`,
            description: `Inline validation error in a ChatGPT project's Add URL dialog when the entered address is not a supported public HTTP or HTTPS website address`,
          })
        : v),
      (t[75] = ce),
      (t[76] = v),
      (t[77] = Ee))
    : (Ee = t[77]);
  let De;
  t[78] !== Te || t[79] !== Ee
    ? ((De = (0, Q.jsx)(`div`, {
        id: Te,
        className: `text-sm text-danger`,
        role: `alert`,
        children: Ee,
      })),
      (t[78] = Te),
      (t[79] = Ee),
      (t[80] = De))
    : (De = t[80]);
  let Oe;
  t[81] !== he || t[82] !== be || t[83] !== we || t[84] !== De
    ? ((Oe = (0, Q.jsx)(x, {
        children: (0, Q.jsxs)(xe, { children: [he, be, we, De] }),
      })),
      (t[81] = he),
      (t[82] = be),
      (t[83] = we),
      (t[84] = De),
      (t[85] = Oe))
    : (Oe = t[85]);
  let ke;
  t[86] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ke = (0, Q.jsx)(T, {
        id: `chatgptProjectHome.website.back`,
        defaultMessage: `Back`,
        description: `Button returning from a ChatGPT project's Add URL dialog to the Add sources choices`,
      })),
      (t[86] = ke))
    : (ke = t[86]);
  let Ae;
  t[87] !== B || t[88] !== i
    ? ((Ae = (0, Q.jsx)(C, {
        color: `secondary`,
        type: `button`,
        disabled: B,
        onClick: i,
        children: ke,
      })),
      (t[87] = B),
      (t[88] = i),
      (t[89] = Ae))
    : (Ae = t[89]);
  let je;
  t[90] !== O || t[91] !== B || t[92] !== R
    ? ((je = !O || B || R.trim() === ``),
      (t[90] = O),
      (t[91] = B),
      (t[92] = R),
      (t[93] = je))
    : (je = t[93]);
  let Ne;
  t[94] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ne = (0, Q.jsx)(T, {
        id: `chatgptProjectHome.website.add`,
        defaultMessage: `Add`,
        description: `Button saving the entered website URL as a source in a ChatGPT project`,
      })),
      (t[94] = Ne))
    : (Ne = t[94]);
  let Pe;
  t[95] !== B || t[96] !== je
    ? ((Pe = (0, Q.jsx)(C, {
        color: `primary`,
        type: `submit`,
        disabled: je,
        loading: B,
        children: Ne,
      })),
      (t[95] = B),
      (t[96] = je),
      (t[97] = Pe))
    : (Pe = t[97]);
  let Ie;
  t[98] !== Ae || t[99] !== Pe
    ? ((Ie = (0, Q.jsx)(x, {
        children: (0, Q.jsxs)(re, { children: [Ae, Pe] }),
      })),
      (t[98] = Ae),
      (t[99] = Pe),
      (t[100] = Ie))
    : (Ie = t[100]);
  let Le;
  t[101] !== fe || t[102] !== Oe || t[103] !== Ie
    ? ((Le = (0, Q.jsxs)(ne, {
        as: `form`,
        noValidate: !0,
        onSubmit: fe,
        children: [pe, Oe, Ie],
      })),
      (t[101] = fe),
      (t[102] = Oe),
      (t[103] = Ie),
      (t[104] = Le))
    : (Le = t[104]);
  let Re;
  return (
    t[105] !== le || t[106] !== Y || t[107] !== ue || t[108] !== Le
      ? ((Re = (0, Q.jsx)(ae, {
          open: !0,
          showDialogClose: le,
          size: `compact`,
          variant: `chatgpt`,
          contentProps: Y,
          onOpenChange: ue,
          children: Le,
        })),
        (t[105] = le),
        (t[106] = Y),
        (t[107] = ue),
        (t[108] = Le),
        (t[109] = Re))
      : (Re = t[109]),
    Re
  );
}
function nr() {
  return { startedAtMs: performance.now() };
}
function rr() {
  return !1;
}
function ir(e) {
  let t = e.trim();
  if (t)
    try {
      let e = new URL(t.includes(`://`) ? t : `https://${t}`),
        n = e.hostname.split(`.`);
      if (
        (e.protocol !== `http:` && e.protocol !== `https:`) ||
        ur.test(e.hostname) ||
        n.length < 2 ||
        !n.every((e) => lr.test(e))
      )
        return;
      let r = e.pathname.replace(/\/{2,}/g, `/`).replace(/\/$/, ``);
      return `${e.protocol}//${e.host}${r}`;
    } catch {
      return;
    }
}
function ar(e, t, n) {
  let r = e.get(he),
    i = { operation: `create`, result: t, connector_type: `website` };
  (r.count(`projects`, `connector_scope_operation`, i),
    r.hist(
      `projects`,
      `connector_scope_operation_duration_ms`,
      i,
      Math.max(0, Math.round(performance.now() - n)),
    ));
}
function or(e, t, n) {
  let r = e.get(he),
    i = {
      interaction: `project_source_attachment`,
      result: t,
      source_type: `url`,
    };
  (r.count(`projects`, `latency_interaction`, i),
    r.hist(
      `projects`,
      `latency_interaction_duration_ms`,
      i,
      Math.max(0, Math.round(performance.now() - n)),
    ));
}
var sr, cr, Q, lr, ur;
function dr() {
  return (dr = e(() => {
    ((sr = Ce()),
      B(),
      q(),
      (cr = U()),
      E(),
      Se(),
      fe(),
      O(),
      we(),
      z(),
      it(),
      P(),
      b(),
      A(),
      Pe(),
      pt(),
      qe(),
      h(),
      lt(),
      (Q = K()),
      (lr = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i),
      (ur =
        /^(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\.(?:25[0-5]|2[0-4]\d|1?\d?\d)){3}$/));
  }))();
}
function fr(e) {
  "use forget";
  let t = (0, hr.c)(66),
    {
      fileLimitBanner: n,
      onClose: r,
      onFilesSelected: i,
      disabled: a,
      isFileLimitReached: o,
      onCloseAutoFocus: c,
      projectId: l,
      initialConnector: u,
    } = e,
    d = a !== void 0 && a,
    f = o !== void 0 && o,
    p = de(ee),
    m = te(),
    h = s(),
    g = gt(i),
    _ = (0, gr.useRef)(void 0),
    y;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = new WeakMap()), (t[0] = y))
    : (y = t[0]);
  let b = (0, gr.useRef)(y),
    [x, C] = (0, gr.useState)(u ?? null),
    w = Me(Bt),
    E = typeof x == `object` && !!x,
    D;
  t[1] !== w || t[2] !== E || t[3] !== x
    ? ((D =
        E &&
        w.some(
          (e) =>
            e.type === x.connectorType &&
            e.connectorIds.some((e) => be(e) === be(x.connectorId)),
        )),
      (t[1] = w),
      (t[2] = E),
      (t[3] = x),
      (t[4] = D))
    : (D = t[4]);
  let O = D,
    k = d || f,
    {
      getRootProps: A,
      getInputProps: j,
      inputRef: M,
      isDragActive: N,
      open: P,
    } = Pt({
      disabled: k,
      maxSize: We,
      multiple: !0,
      noClick: !1,
      noKeyboard: !0,
      noDragEventsBubbling: !0,
      preventDropOnDocument: !0,
      onDrop: (e, t, n) => {
        let r = b.current.get(n);
        if (
          (b.current.delete(n), F.current?.isConnected && !F.current.disabled)
        ) {
          if (e.length === 0 && t.length === 0) {
            r?.canceled();
            return;
          }
          (r == null || r.fileSelected()) &&
            (t.length > 0 && (r?.filesRejected(), Kt(p)),
            e.length > 0
              ? g.current(e, r)
              : t.length > 0 && r?.completed(`failed`));
        }
      },
      onError: () => {
        F.current?.isConnected &&
          !F.current.disabled &&
          p.get(ie).danger(
            (0, $.jsx)(T, {
              id: `chatgptConversations.projectHome.addSourcesDialog.fileReadFailed`,
              defaultMessage: `Could not read the files. Try Upload instead`,
              description: `Error toast when files or a dropped folder cannot be read in the ChatGPT project Add sources dialog, suggesting the Upload button as an alternative`,
            }),
            {
              errorAnalytics: {
                toastId: `chatgptConversations.projectHome.addSourcesDialog.fileReadFailed`,
              },
            },
          );
      },
    }),
    F = M,
    re;
  t[5] === r
    ? (re = t[6])
    : ((re = () => {
        (_.current?.canceled(), (_.current = void 0), r());
      }),
      (t[5] = r),
      (t[6] = re));
  let I = (0, gr.useEffectEvent)(re),
    L;
  t[7] !== F.current || t[8] !== I
    ? ((L = () => {
        let e = F.current;
        return (
          e?.addEventListener(`cancel`, I),
          () => {
            e?.removeEventListener(`cancel`, I);
          }
        );
      }),
      (t[7] = F.current),
      (t[8] = I),
      (t[9] = L))
    : (L = t[9]);
  let R;
  (t[10] === F ? (R = t[11]) : ((R = [F]), (t[10] = F), (t[11] = R)),
    (0, gr.useEffect)(L, R));
  let z;
  t[12] !== h || t[13] !== c
    ? ((z = (e) => {
        h() ? e.preventDefault() : c?.(e);
      }),
      (t[12] = h),
      (t[13] = c),
      (t[14] = z))
    : (z = t[14]);
  let B = z,
    V = k || (x != null && x !== `library`),
    H;
  t[15] !== j || t[16] !== V
    ? ((H = j({ disabled: V, hidden: !0, name: `project-source-files` })),
      (t[15] = j),
      (t[16] = V),
      (t[17] = H))
    : (H = t[17]);
  let U = H,
    W;
  t[18] === U
    ? (W = t[19])
    : ((W = (e) => {
        let t = _.current;
        ((_.current = void 0),
          t != null && b.current.set(e, t),
          U.onChange?.(e));
      }),
      (t[18] = U),
      (t[19] = W));
  let G;
  t[20] !== U || t[21] !== W
    ? ((G = (0, $.jsx)(`input`, { ...U, onChange: W })),
      (t[20] = U),
      (t[21] = W),
      (t[22] = G))
    : (G = t[22]);
  let se;
  t[23] !== d ||
  t[24] !== B ||
  t[25] !== O ||
  t[26] !== r ||
  t[27] !== l ||
  t[28] !== x
    ? ((se =
        typeof x == `object` &&
        !!x &&
        O &&
        (x.connected
          ? (0, $.jsx)(vn, {
              connectorType: x.connectorType,
              disabled: d,
              initialUrl: x.originalUrl,
              projectId: l,
              onBack: () => C(null),
              onClose: r,
              onCloseAutoFocus: B,
            })
          : (0, $.jsx)(pn, {
              connectorId: x.connectorId,
              connectorType: x.connectorType,
              projectId: l,
              originalUrl: x.originalUrl,
              onClose: () => C(null),
              onConnected: () => C({ ...x, connected: !0 }),
            }))),
      (t[23] = d),
      (t[24] = B),
      (t[25] = O),
      (t[26] = r),
      (t[27] = l),
      (t[28] = x),
      (t[29] = se))
    : (se = t[29]);
  let K;
  t[30] !== d || t[31] !== B || t[32] !== r || t[33] !== l || t[34] !== x
    ? ((K =
        x === `website` &&
        (0, $.jsx)(tr, {
          disabled: d,
          projectId: l,
          onBack: () => C(null),
          onClose: r,
          onCloseAutoFocus: B,
        })),
      (t[30] = d),
      (t[31] = B),
      (t[32] = r),
      (t[33] = l),
      (t[34] = x),
      (t[35] = K))
    : (K = t[35]);
  let q;
  t[36] !== d ||
  t[37] !== B ||
  t[38] !== k ||
  t[39] !== r ||
  t[40] !== P ||
  t[41] !== l ||
  t[42] !== x
    ? ((q =
        x === `library` &&
        (0, $.jsx)(Rn, {
          disabled: d,
          projectId: l,
          onClose: r,
          onCloseAutoFocus: B,
          onUploadFiles: k
            ? void 0
            : (e) => {
                ((_.current = e), C(null), e.shown(), P());
              },
        })),
      (t[36] = d),
      (t[37] = B),
      (t[38] = k),
      (t[39] = r),
      (t[40] = P),
      (t[41] = l),
      (t[42] = x),
      (t[43] = q))
    : (q = t[43]);
  let ce;
  t[44] !== d ||
  t[45] !== n ||
  t[46] !== A ||
  t[47] !== B ||
  t[48] !== m ||
  t[49] !== O ||
  t[50] !== E ||
  t[51] !== N ||
  t[52] !== k ||
  t[53] !== r ||
  t[54] !== i ||
  t[55] !== P ||
  t[56] !== l ||
  t[57] !== p ||
  t[58] !== x
    ? ((ce =
        (x == null || x === `text` || (E && !O)) &&
        (0, $.jsx)(ae, {
          autoFocusCloseButton: x !== `text`,
          open: !0,
          contentProps: {
            "aria-describedby": void 0,
            onCloseAutoFocus: B,
            onDragOverCapture: k ? mr : void 0,
            onDropCapture: k ? pr : void 0,
          },
          onOpenChange: (e) => {
            e || r();
          },
          size: x === `text` ? `share` : `default`,
          variant: `chatgpt`,
          children:
            x === `text`
              ? (0, $.jsx)(Wn, {
                  disabled: k,
                  onBack: () => C(null),
                  onFilesSelected: i,
                  projectId: l,
                })
              : (0, $.jsxs)(ne, {
                  className: `max-h-[calc(100vh-6rem)] min-h-0 overflow-hidden`,
                  variant: `chatgpt`,
                  children: [
                    (0, $.jsx)(`header`, {
                      className: `flex min-h-14 shrink-0 items-center py-2.5 ps-4 pe-13 select-none`,
                      children: (0, $.jsx)(oe, {
                        className: `text-heading-sm leading-7 font-normal text-default`,
                        children: (0, $.jsx)(T, {
                          id: `chatgptConversations.projectHome.addSourcesDialog.title`,
                          defaultMessage: `Add sources`,
                          description: `Title of the dialog opened from the Add source button in the ChatGPT project home Sources tab`,
                        }),
                      }),
                    }),
                    (0, $.jsxs)(`div`, {
                      className: `min-h-0 overflow-y-auto px-4 pb-4`,
                      children: [
                        n,
                        (0, $.jsxs)(`button`, {
                          ...A({
                            className: v(
                              `relative flex min-h-68 w-full cursor-interaction flex-col items-center justify-center gap-2 rounded-2xl px-6 py-10 text-center text-sm text-secondary outline-none select-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed`,
                              N && !k && `bg-codex-drop-overlay/80`,
                            ),
                            "aria-label": m.formatMessage({
                              id: `chatgptConversations.projectHome.addSourcesDialog.uploadLabel`,
                              defaultMessage: `Drag sources here or click to upload`,
                              description: `Accessible label for the clickable file drop area in the ChatGPT project Add sources dialog. Includes the visible prompt Drag sources here and explains that activating the button opens a file picker.`,
                            }),
                            disabled: k,
                            role: `button`,
                          }),
                          type: `button`,
                          children: [
                            (0, $.jsx)(Vt, { isDragActive: N && !k }),
                            (0, $.jsx)(Yn, {
                              className: `size-6`,
                              "aria-hidden": !0,
                              focusable: `false`,
                            }),
                            (0, $.jsx)(`span`, {
                              children: (0, $.jsx)(T, {
                                id: `chatgptConversations.projectHome.addSourcesDialog.dragPrompt`,
                                defaultMessage: `Drag sources here`,
                                description: `Prompt inside the file drop area in the ChatGPT project Add sources dialog, inviting users to drag files into the project`,
                              }),
                            }),
                          ],
                        }),
                        (0, $.jsxs)(`div`, {
                          className: `mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4`,
                          children: [
                            (0, $.jsx)(Yt, {
                              disabled: k,
                              icon: (0, $.jsx)(ye, {
                                className: `text-default`,
                              }),
                              onSelect: P,
                              children: (0, $.jsx)(T, {
                                id: `chatgptConversations.projectHome.addSourcesDialog.uploadButton`,
                                defaultMessage: `Upload`,
                                description: `Button below the drop area in the ChatGPT project Add sources dialog that opens a file picker to upload project reference files`,
                              }),
                            }),
                            (0, $.jsx)(On, {
                              disabled: d,
                              onSelect: () => C(`library`),
                              projectId: l,
                            }),
                            (0, $.jsx)(Yt, {
                              disabled: k,
                              icon: (0, $.jsx)(S, {
                                asset: Oe,
                                className: `text-default`,
                              }),
                              onSelect: () => {
                                (p
                                  .get(he)
                                  .count(
                                    `projects`,
                                    `snorlax_add_text_modal_opened`,
                                    {
                                      first_party_project_type:
                                        p.query.getData(ze, l)?.gizmo
                                          .gizmo_snorlax_type ?? `none`,
                                    },
                                  ),
                                  C(`text`));
                              },
                              children: (0, $.jsx)(T, {
                                id: `chatgptConversations.projectHome.addSourcesDialog.pasteText`,
                                defaultMessage: `Paste text`,
                                description: `Button in the ChatGPT project Add sources dialog that opens an editor to paste or type text as a project source`,
                              }),
                            }),
                            (0, $.jsx)(Zn, {
                              disabled: d,
                              onSelect: () => C(`website`),
                              projectId: l,
                            }),
                            (0, $.jsx)($t, {
                              disabled: d,
                              projectId: l,
                              onSelect: (e, t, n) =>
                                C({
                                  connectorType: e,
                                  connectorId: t,
                                  connected: n,
                                }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
        })),
      (t[44] = d),
      (t[45] = n),
      (t[46] = A),
      (t[47] = B),
      (t[48] = m),
      (t[49] = O),
      (t[50] = E),
      (t[51] = N),
      (t[52] = k),
      (t[53] = r),
      (t[54] = i),
      (t[55] = P),
      (t[56] = l),
      (t[57] = p),
      (t[58] = x),
      (t[59] = ce))
    : (ce = t[59]);
  let J;
  return (
    t[60] !== G || t[61] !== se || t[62] !== K || t[63] !== q || t[64] !== ce
      ? ((J = (0, $.jsxs)($.Fragment, { children: [G, se, K, q, ce] })),
        (t[60] = G),
        (t[61] = se),
        (t[62] = K),
        (t[63] = q),
        (t[64] = ce),
        (t[65] = J))
      : (J = t[65]),
    J
  );
}
function pr(e) {
  return e.preventDefault();
}
function mr(e) {
  return e.preventDefault();
}
var hr, gr, $;
function _r() {
  return (_r = e(() => {
    ((hr = Ce()),
      ue(),
      F(),
      q(),
      (gr = U()),
      Ft(),
      E(),
      Se(),
      we(),
      z(),
      M(),
      ke(),
      P(),
      b(),
      Pe(),
      bt(),
      Ye(),
      qe(),
      zt(),
      fn(),
      _n(),
      Cn(),
      jn(),
      Un(),
      Qt(),
      It(),
      Ut(),
      qn(),
      Xn(),
      er(),
      dr(),
      ($ = K()));
  }))();
}
_r();
export { fr as ChatGptProjectAddSourcesDialog };
//# sourceMappingURL=add-sources-dialog-b8d18276cead.js.map
