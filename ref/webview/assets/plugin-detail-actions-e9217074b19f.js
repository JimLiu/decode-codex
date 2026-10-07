const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialogs-1ddb37a31072.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./es-18ab6de81bda.js",
      "./prop-types-1ebacf647ac7.js",
      "./permissions-715408f13d25.js",
      "./api-103eba178bf8.js",
      "./plugin-enterprise-upgrade-dialog-58ad6a5158b1.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  $un as r,
  Am as i,
  Ax as a,
  B8 as o,
  BH as s,
  BT as c,
  Ejt as l,
  FG as u,
  GJt as d,
  GS as f,
  Gjt as p,
  HMt as m,
  IKt as h,
  KJt as g,
  KMt as _,
  KS as v,
  Kx as y,
  LE as b,
  Lg as x,
  ME as S,
  NE as C,
  Nin as w,
  OS as ee,
  Oin as te,
  P3 as ne,
  PE as T,
  PG as E,
  PH as re,
  QJt as ie,
  QT as ae,
  Qun as D,
  RE as O,
  RKt as oe,
  Rg as k,
  Rin as se,
  Rrt as ce,
  Stn as le,
  TE as A,
  U3 as ue,
  U4 as de,
  UPt as fe,
  US as pe,
  Ux as j,
  WMt as M,
  WS as N,
  Wjt as me,
  XT as he,
  Y5t as ge,
  YPt as _e,
  YS as ve,
  ZJt as ye,
  ZRt as P,
  ZS as be,
  ajt as xe,
  cC as F,
  cfn as I,
  cjt as Se,
  dYt as Ce,
  eC as L,
  eln as R,
  f7t as we,
  g7 as Te,
  iOt as z,
  jm as Ee,
  jx as De,
  k4 as Oe,
  kS as ke,
  kjt as Ae,
  lH as je,
  m7t as Me,
  oC as Ne,
  pC as Pe,
  q4 as Fe,
  qMt as Ie,
  rtt as Le,
  sMt as B,
  sfn as Re,
  t7t as ze,
  tC as V,
  uYt as Be,
  vtt as H,
  wE as U,
  xtn as Ve,
  zT as W,
  zrt as He,
} from "./app-shared-122c56612a72.js";
import {
  $_t as G,
  B0t as K,
  CMn as Ue,
  DLt as q,
  ELt as We,
  FWt as J,
  J3 as Y,
  JUt as X,
  PWt as Ge,
  R3 as Ke,
  Xln as qe,
  YUt as Je,
  Zln as Ye,
  _6t as Xe,
  c6t as Ze,
  evt as Qe,
  eyn as $e,
  g6t as et,
  h6t as tt,
  p8t as nt,
  ps as rt,
  q0t as it,
  tyn as at,
  v6t as ot,
  wMn as st,
} from "./app-initial-69cd8dbddec5.js";
import { r as ct, t as lt } from "./queries-37393a35efa7.js";
import { a as ut, r as dt, t as ft } from "./permissions-715408f13d25.js";
import { T as pt, w as mt } from "./plugin-origin-badge-d20a5758e732.js";
import { n as ht, t as gt } from "./profile-lock-e43af253379a.js";
import { o as _t, r as vt, t as yt } from "./api-103eba178bf8.js";
import { r as bt, t as xt } from "./messages-f72e9fa3ca82.js";
function St(e) {
  let t = (0, Et.c)(109),
    {
      pluginId: n,
      children: r,
      renderMenu: i,
      isOpen: a,
      deleteOnly: o,
      onDeleted: s,
    } = e,
    c = a === void 0 || a,
    l = o !== void 0 && o,
    f = Me(d),
    p = se(),
    { accountId: m, userId: h } = u(),
    g;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = { preview: !1 }), (t[0] = g))
    : (g = t[0]);
  let { data: v, isLoading: y, isError: b } = it(void 0, g),
    x = M(`2911503418`),
    { client: S } = _(),
    C;
  t[1] !== v || t[2] !== x || t[3] !== S
    ? ((C = ut({
        account: v,
        statsigWorkspaceId: S.getContext().user.customIDs?.workspace_id,
        authoringDisabled: x,
      })),
      (t[1] = v),
      (t[2] = x),
      (t[3] = S),
      (t[4] = C))
    : (C = t[4]);
  let ee = C,
    te = M(`521320455`),
    T = M(`2712711964`),
    E = M(`973546965`),
    ae;
  t[5] === n ? (ae = t[6]) : ((ae = Tt(n)), (t[5] = n), (t[6] = ae));
  let D = ae,
    O = !l,
    k;
  t[7] !== m || t[8] !== n
    ? ((k = re(m, n)), (t[7] = m), (t[8] = n), (t[9] = k))
    : (k = t[9]);
  let ce = m != null && O,
    le;
  t[10] !== k || t[11] !== ce
    ? ((le = { ...k, enabled: ce, select: Ct, staleTime: me.ONE_MINUTE }),
      (t[10] = k),
      (t[11] = ce),
      (t[12] = le))
    : (le = t[12]);
  let { data: A, isLoading: ue, isError: fe, refetch: pe } = Ce(le),
    j;
  t[13] !== v ||
  t[14] !== m ||
  t[15] !== te ||
  t[16] !== E ||
  t[17] !== T ||
  t[18] !== A ||
  t[19] !== h
    ? ((j =
        A != null && v?.id === m
          ? dt({
              plugin: A,
              account: v,
              userId: h,
              canCreate: te,
              canReupload: T,
              canDeletePersonal: E,
            })
          : null),
      (t[13] = v),
      (t[14] = m),
      (t[15] = te),
      (t[16] = E),
      (t[17] = T),
      (t[18] = A),
      (t[19] = h),
      (t[20] = j))
    : (j = t[20]);
  let N = j,
    he;
  t[21] !== m || t[22] !== D
    ? ((he = [`plugins`, `delete-app`, m, D]),
      (t[21] = m),
      (t[22] = D),
      (t[23] = he))
    : (he = t[23]);
  let ge = m != null && !b && v?.id === m && D != null,
    ve;
  t[24] !== m || t[25] !== D
    ? ((ve = async (e) => {
        let { signal: t } = e;
        if (m == null || D == null)
          throw Error(`Plugin deletion requires an account and app`);
        try {
          return await xe.safeGet(`/aip/connectors/{connector_id}`, {
            surface: `plugin_management`,
            parameters: {
              path: { connector_id: D },
              query: { include_actions: !1 },
            },
            additionalHeaders: { ...Ue(), "ChatGPT-Account-Id": m },
            expectedErrorStatuses: [403, 404],
            signal: t,
          });
        } catch (e) {
          let t = e;
          if (t instanceof Ae && (t.status === 403 || t.status === 404))
            return null;
          throw t;
        }
      }),
      (t[24] = m),
      (t[25] = D),
      (t[26] = ve))
    : (ve = t[26]);
  let ye;
  t[27] !== he || t[28] !== ge || t[29] !== ve
    ? ((ye = {
        queryKey: he,
        enabled: ge,
        queryFn: ve,
        staleTime: me.ONE_MINUTE,
        retry: !1,
      }),
      (t[27] = he),
      (t[28] = ge),
      (t[29] = ve),
      (t[30] = ye))
    : (ye = t[30]);
  let { data: P, isPending: be, isError: I, refetch: Se } = Ce(ye),
    L;
  t[31] !== v ||
  t[32] !== m ||
  t[33] !== P ||
  t[34] !== b ||
  t[35] !== I ||
  t[36] !== h
    ? ((L =
        P != null &&
        !b &&
        !I &&
        v?.id === m &&
        ft({ connector: P, account: v, userId: h })),
      (t[31] = v),
      (t[32] = m),
      (t[33] = P),
      (t[34] = b),
      (t[35] = I),
      (t[36] = h),
      (t[37] = L))
    : (L = t[37]);
  let R = L,
    we;
  t[38] !== m || t[39] !== n
    ? ((we = [`plugins`, `archive-upload`, m, n]),
      (t[38] = m),
      (t[39] = n),
      (t[40] = we))
    : (we = t[40]);
  let Te = !l && N?.shouldCheckWorkspaceUpload === !0,
    z;
  t[41] !== m || t[42] !== n
    ? ((z = (e) => {
        let { signal: t } = e;
        if (m == null) throw Error(`Plugin management requires an account`);
        return yt(n, m, t);
      }),
      (t[41] = m),
      (t[42] = n),
      (t[43] = z))
    : (z = t[43]);
  let Ee;
  t[44] !== we || t[45] !== Te || t[46] !== z
    ? ((Ee = {
        queryKey: we,
        enabled: Te,
        queryFn: z,
        staleTime: me.ONE_MINUTE,
      }),
      (t[44] = we),
      (t[45] = Te),
      (t[46] = z),
      (t[47] = Ee))
    : (Ee = t[47]);
  let { data: De, isError: ke, refetch: je } = Ce(Ee),
    Ne;
  t[48] !== m || t[49] !== n
    ? ((Ne = () => {
        if (m == null) throw Error(`Plugin management requires an account`);
        return vt(n, m);
      }),
      (t[48] = m),
      (t[49] = n),
      (t[50] = Ne))
    : (Ne = t[50]);
  let Pe;
  t[51] !== p || t[52] !== f
    ? ((Pe = () =>
        f.get(_e).danger(
          p.formatMessage({
            id: `plugins.management.downloadFailed`,
            defaultMessage: `Couldn't download plugin. Try again`,
            description: `Error when downloading a plugin archive fails`,
          }),
          {
            errorAnalytics: { toastId: `plugins.management.downloadFailed` },
          },
        )),
      (t[51] = p),
      (t[52] = f),
      (t[53] = Pe))
    : (Pe = t[53]);
  let Fe;
  t[54] !== Ne || t[55] !== Pe
    ? ((Fe = { mutationFn: Ne, onError: Pe }),
      (t[54] = Ne),
      (t[55] = Pe),
      (t[56] = Fe))
    : (Fe = t[56]);
  let { mutate: Ie, isPending: B } = ie(Fe),
    Re = !l && D == null && N?.canDelete,
    ze =
      !l &&
      ee &&
      (N?.canUploadPersonal || (N?.shouldCheckWorkspaceUpload && De)),
    V = !l && N?.canDownload,
    Be = !l && N?.canManageForWorkspace,
    H =
      (O && ue) || (m != null && D != null && !b && (y || (v?.id === m && be))),
    U = (O && fe) || (m != null && (O || D != null) && b) || I || (!l && ke),
    Ve = V || ze || Re || R || Be || (c && H) || U,
    W;
  t[57] === r
    ? (W = t[58])
    : ((W = (0, Z.jsx)(F.Group, { children: r })), (t[57] = r), (t[58] = W));
  let He;
  t[59] !== V || t[60] !== Ie || t[61] !== B
    ? ((He = V
        ? (0, Z.jsx)(F.Item, {
            leftIcon: (0, Z.jsx)(Oe, {}),
            disabled: B,
            onSelect: () => Ie(),
            children: (0, Z.jsx)(w, {
              id: `plugins.management.download`,
              defaultMessage: `Download plugin ZIP`,
              description: `Download a hosted plugin archive`,
            }),
          })
        : null),
      (t[59] = V),
      (t[60] = Ie),
      (t[61] = B),
      (t[62] = He))
    : (He = t[62]);
  let G;
  t[63] !== m || t[64] !== ze || t[65] !== n || t[66] !== A || t[67] !== f
    ? ((G = ze
        ? (0, Z.jsx)(F.Item, {
            leftIcon: (0, Z.jsx)(de, {}),
            onSelect: () => {
              m != null &&
                A != null &&
                wt().then((e) => {
                  let { PluginUploadDialog: t } = e;
                  return oe(f, t, {
                    pluginId: n,
                    accountId: m,
                    onUpdated: () => ct(f.queryClient),
                  });
                });
            },
            children: (0, Z.jsx)(w, {
              id: `plugins.management.upload`,
              defaultMessage: `Upload new version`,
              description: `Upload a new archive to an existing plugin`,
            }),
          })
        : null),
      (t[63] = m),
      (t[64] = ze),
      (t[65] = n),
      (t[66] = A),
      (t[67] = f),
      (t[68] = G))
    : (G = t[68]);
  let K;
  t[69] !== m ||
  t[70] !== R ||
  t[71] !== Re ||
  t[72] !== P ||
  t[73] !== s ||
  t[74] !== A ||
  t[75] !== f
    ? ((K =
        Re || R
          ? (0, Z.jsx)(F.Item, {
              leftIcon: (0, Z.jsx)(Le, {}),
              tone: `danger`,
              onSelect: () => {
                let e =
                  R && P != null
                    ? { connector: P }
                    : A != null && { plugin: A };
                m != null &&
                  e &&
                  wt().then((t) => {
                    let { PluginDeleteDialog: n } = t;
                    return oe(f, n, {
                      ...e,
                      accountId: m,
                      onDeleted: async () => {
                        (await s?.(), await ct(f.queryClient));
                      },
                    });
                  });
              },
              children: (0, Z.jsx)(w, {
                id: `plugins.management.delete`,
                defaultMessage: `Delete plugin`,
                description: `Permanently delete a hosted plugin`,
              }),
            })
          : null),
      (t[69] = m),
      (t[70] = R),
      (t[71] = Re),
      (t[72] = P),
      (t[73] = s),
      (t[74] = A),
      (t[75] = f),
      (t[76] = K))
    : (K = t[76]);
  let q;
  t[77] !== He || t[78] !== G || t[79] !== K
    ? ((q = (0, Z.jsxs)(F.Group, { children: [He, G, K] })),
      (t[77] = He),
      (t[78] = G),
      (t[79] = K),
      (t[80] = q))
    : (q = t[80]);
  let We;
  t[81] !== Be || t[82] !== n
    ? ((We = Be
        ? (0, Z.jsx)(F.Item, {
            leftIcon: (0, Z.jsx)(ne, {}),
            href: `/admin/plugins/${encodeURIComponent(n)}`,
            children: (0, Z.jsx)(w, {
              id: `plugins.management.manageForWorkspace`,
              defaultMessage: `Manage for workspace`,
              description: `Open the workspace admin page for this plugin`,
            }),
          })
        : null),
      (t[81] = Be),
      (t[82] = n),
      (t[83] = We))
    : (We = t[83]);
  let J;
  t[84] === We
    ? (J = t[85])
    : ((J = (0, Z.jsx)(F.Group, { children: We })), (t[84] = We), (t[85] = J));
  let Y;
  t[86] === H
    ? (Y = t[87])
    : ((Y = H
        ? (0, Z.jsx)(F.Item, {
            disabled: !0,
            children: (0, Z.jsx)(w, {
              id: `plugins.management.loading`,
              defaultMessage: `Loading controls…`,
              description: `Management permissions are loading in a plugin menu`,
            }),
          })
        : null),
      (t[86] = H),
      (t[87] = Y));
  let X;
  t[88] !== b ||
  t[89] !== I ||
  t[90] !== U ||
  t[91] !== fe ||
  t[92] !== ke ||
  t[93] !== O ||
  t[94] !== pe ||
  t[95] !== Se ||
  t[96] !== je ||
  t[97] !== f
    ? ((X = U
        ? (0, Z.jsx)(F.Item, {
            onSelect: (e) => {
              (e.preventDefault(),
                O && fe && pe(),
                b &&
                  f.queryClient.invalidateQueries({
                    queryKey: [`accounts`, `check`],
                  }),
                ke && je(),
                I && Se());
            },
            children: (0, Z.jsx)(w, {
              id: `plugins.management.retry`,
              defaultMessage: `Couldn't load controls. Retry`,
              description: `Retry loading the plugin management permissions`,
            }),
          })
        : null),
      (t[88] = b),
      (t[89] = I),
      (t[90] = U),
      (t[91] = fe),
      (t[92] = ke),
      (t[93] = O),
      (t[94] = pe),
      (t[95] = Se),
      (t[96] = je),
      (t[97] = f),
      (t[98] = X))
    : (X = t[98]);
  let Ge;
  t[99] !== W || t[100] !== q || t[101] !== J || t[102] !== Y || t[103] !== X
    ? ((Ge = (0, Z.jsxs)(Z.Fragment, { children: [W, q, J, Y, X] })),
      (t[99] = W),
      (t[100] = q),
      (t[101] = J),
      (t[102] = Y),
      (t[103] = X),
      (t[104] = Ge))
    : (Ge = t[104]);
  let Ke = Ge,
    qe;
  return (
    t[105] !== Ve || t[106] !== Ke || t[107] !== i
      ? ((qe = i ? i(Ke, Ve) : Ke),
        (t[105] = Ve),
        (t[106] = Ke),
        (t[107] = i),
        (t[108] = qe))
      : (qe = t[108]),
    qe
  );
}
function Ct(e) {
  let { plugin: t } = e;
  return t;
}
function wt() {
  return D(
    () => import(`./dialogs-1ddb37a31072.js`),
    __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]),
    import.meta.url,
  );
}
function Tt(e) {
  let t = /^plugin_(asdk_app_[A-Za-z0-9][A-Za-z0-9_-]*)$/.exec(e);
  return e.length <= 255 && t?.[0] === e ? t[1] : null;
}
var Et, Z;
function Dt() {
  return (Dt = e(() => {
    ((Et = Re()),
      ye(),
      Be(),
      we(),
      te(),
      st(),
      E(),
      K(),
      Pe(),
      H(),
      h(),
      fe(),
      s(),
      g(),
      lt(),
      m(),
      p(),
      Se(),
      l(),
      _t(),
      (Z = R()),
      r());
  }))();
}
function Ot(e) {
  let t = (0, At.c)(25),
    { onCopyLink: r, onOpenChange: i, open: a, pluginName: o } = e,
    s = se(),
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = s.formatMessage({
        id: `plugins.detail.shareLink`,
        defaultMessage: `Copy link`,
        description: `Button label for copying a plugin detail share link`,
      })),
      (t[0] = s),
      (t[1] = c));
  let l = c,
    u;
  t[2] === o
    ? (u = t[3])
    : ((u = (0, Q.jsx)(L, {
        children: (0, Q.jsx)(w, {
          id: `plugins.detail.desktopHandoff.title`,
          defaultMessage: `Use {pluginName} on desktop`,
          description: `Title of an informational dialog shown on mobile web for a desktop-only plugin. pluginName is the plugin's display name.`,
          values: { pluginName: o },
        }),
      })),
      (t[2] = o),
      (t[3] = u));
  let d;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Q.jsx)(n, {
        children: (0, Q.jsx)(w, {
          id: `plugins.detail.desktopHandoff.description`,
          defaultMessage: `Open this link on your computer to get started in the desktop app`,
          description: `Instructions in a mobile-web dialog for opening a desktop-only plugin link on a computer`,
        }),
      })),
      (t[4] = d))
    : (d = t[4]);
  let p;
  t[5] === u
    ? (p = t[6])
    : ((p = (0, Q.jsx)(v, {
        children: (0, Q.jsx)(f, {
          className: `select-none`,
          title: u,
          subtitle: d,
        }),
      })),
      (t[5] = u),
      (t[6] = p));
  let m;
  t[7] === i ? (m = t[8]) : ((m = () => i(!1)), (t[7] = i), (t[8] = m));
  let h;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Q.jsx)(w, {
        id: `plugins.detail.desktopHandoff.dismiss`,
        defaultMessage: `Got it`,
        description: `Button that dismisses the informational mobile-web dialog for a desktop-only plugin`,
      })),
      (t[9] = h))
    : (h = t[9]);
  let g;
  t[10] === m
    ? (g = t[11])
    : ((g = (0, Q.jsx)(S, {
        color: `secondary`,
        onClick: m,
        size: `medium`,
        children: h,
      })),
      (t[10] = m),
      (t[11] = g));
  let _;
  t[12] !== l || t[13] !== r
    ? ((_ = (0, Q.jsx)(x, {
        ariaLabel: l,
        buttonText: l,
        onCopy: r,
        variant: `secondaryAction`,
        renderButton: kt,
      })),
      (t[12] = l),
      (t[13] = r),
      (t[14] = _))
    : (_ = t[14]);
  let y;
  t[15] !== g || t[16] !== _
    ? ((y = (0, Q.jsx)(v, {
        children: (0, Q.jsxs)(N, { expandSingleButton: !1, children: [g, _] }),
      })),
      (t[15] = g),
      (t[16] = _),
      (t[17] = y))
    : (y = t[17]);
  let b;
  t[18] !== p || t[19] !== y
    ? ((b = (0, Q.jsxs)(pe, { children: [p, y] })),
      (t[18] = p),
      (t[19] = y),
      (t[20] = b))
    : (b = t[20]);
  let C;
  return (
    t[21] !== i || t[22] !== a || t[23] !== b
      ? ((C = (0, Q.jsx)(be, {
          open: a,
          onOpenChange: i,
          size: `narrow`,
          children: b,
        })),
        (t[21] = i),
        (t[22] = a),
        (t[23] = b),
        (t[24] = C))
      : (C = t[24]),
    C
  );
}
function kt(e) {
  return (0, Q.jsx)(S, { ...e, color: `primary`, size: `medium` });
}
var At, Q;
function jt() {
  return (jt = e(() => {
    ((At = Re()), te(), T(), k(), V(), ve(), (Q = R()));
  }))();
}
function Mt(e, t) {
  if (e == null || t == null) return null;
  if (!Pt.has(e) && t.some((e) => Nt.has(e)) && t.every((e) => Pt.has(e)))
    return `enterprise`;
  if (e === `free` || e === `go`) {
    if (t.includes(`plus`)) return `plus`;
    if (t.includes(`pro`)) return `pro`;
  }
  return null;
}
var Nt, Pt;
function Ft() {
  return (Ft = e(() => {
    ((Nt = new Set([
      `business`,
      `enterprise_cbp_usage_based`,
      `enterprise_cbp_automation`,
      `enterprise_cbp_trial`,
      `enterprise_cbp_view_only`,
      `hc`,
      `finserv`,
      `law`,
      `ent26`,
      `enterprise`,
      `deprecated_enterprise`,
    ])),
      (Pt = new Set([
        ...Nt,
        `education`,
        `edu_plus`,
        `edu_pro`,
        `edu`,
        `deprecated_edu`,
        `k12`,
        `quorum`,
      ])));
  }))();
}
function It(e) {
  let n = (0, Lt.c)(20),
    { plugin: r, fallback: i } = e,
    a = Me(d),
    { accountId: o, userId: s } = u(),
    c;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { preview: !1 }), (n[0] = c))
    : (c = n[0]);
  let { data: l, isLoading: f, isError: p } = it(void 0, c),
    m = Ie(),
    h = Je(),
    [g, _] = (0, Rt.useState)(!1);
  if (s == null || l == null || l.id !== o || f || p) return i;
  let v;
  n[1] !== l.plan_type || n[2] !== r.eligiblePlanTypes
    ? ((v = Mt(l.plan_type, r.eligiblePlanTypes)),
      (n[1] = l.plan_type),
      (n[2] = r.eligiblePlanTypes),
      (n[3] = v))
    : (v = n[3]);
  let y = v;
  if (y == null) return i;
  if (y === `enterprise`) {
    let e;
    n[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, zt.jsx)(S, {
          color: `primary`,
          size: `toolbar`,
          onClick: () => _(!0),
          children: (0, zt.jsx)(w, {
            id: `plugins.detail.upgradeToInstall`,
            defaultMessage: `Upgrade to install`,
            description: `Primary action for a plugin available with an Enterprise plan. Opens the plugin-specific contact-sales dialog. Keep the button label short.`,
          }),
        })),
        (n[4] = e))
      : (e = n[4]);
    let t;
    n[5] !== g || n[6] !== r
      ? ((t = g
          ? (0, zt.jsx)(Vt, { open: g, onOpenChange: _, plugin: r })
          : null),
        (n[5] = g),
        (n[6] = r),
        (n[7] = t))
      : (t = n[7]);
    let i;
    return (
      n[8] === t
        ? (i = n[9])
        : ((i = (0, zt.jsxs)(zt.Fragment, { children: [e, t] })),
          (n[8] = t),
          (n[9] = i)),
      i
    );
  }
  if (!J(m, Bt)) return i;
  let b;
  n[10] !== l.plan_type || n[11] !== h || n[12] !== a || n[13] !== y
    ? ((b = (e) => {
        (t(a, ot, {
          action: tt.CHATGPT_SUBSCRIPTION_UPSELL_ACTION_ACTIVATED,
          entryPoint: Xe.CHATGPT_SUBSCRIPTION_UPSELL_ENTRY_POINT_PLUGIN_DETAILS,
          ctaTargetPlan:
            y === `plus`
              ? et.CHATGPT_SUBSCRIPTION_UPSELL_CTA_TARGET_PLAN_PLUS
              : et.CHATGPT_SUBSCRIPTION_UPSELL_CTA_TARGET_PLAN_PRO,
          productExperience:
            Ze.CHATGPT_RATE_LIMIT_BANNER_PRODUCT_EXPERIENCE_CHAT,
        }),
          h({
            scope: a,
            currentPlan: l.plan_type === `free` ? B.FREE : B.GO,
            event: e,
            source: `plugin_details`,
            chatGptContext: {
              openModalLocation: Bt,
              targetPlan: y,
              highlightPlan: !0,
            },
          }));
      }),
      (n[10] = l.plan_type),
      (n[11] = h),
      (n[12] = a),
      (n[13] = y),
      (n[14] = b))
    : (b = n[14]);
  let x;
  n[15] === y
    ? (x = n[16])
    : ((x =
        y === `plus`
          ? (0, zt.jsx)(w, {
              id: `plugins.detail.upgradeToPlus`,
              defaultMessage: `Upgrade to Plus`,
              description: `Primary action on a plan-restricted plugin detail page for a Free or Go subscriber. Opens pricing for the Plus subscription, which can install this plugin. Plus is the plan name. Keep this button label short.`,
            })
          : (0, zt.jsx)(w, {
              id: `plugins.detail.upgradeToPro`,
              defaultMessage: `Upgrade to Pro`,
              description: `Primary action on a plan-restricted plugin detail page for a Free or Go subscriber. Opens pricing for the Pro subscription when Plus cannot install this plugin. Pro is the plan name. Keep this button label short.`,
            })),
      (n[15] = y),
      (n[16] = x));
  let C;
  return (
    n[17] !== b || n[18] !== x
      ? ((C = (0, zt.jsx)(S, {
          color: `upgrade`,
          size: `toolbar`,
          onClick: b,
          children: x,
        })),
        (n[17] = b),
        (n[18] = x),
        (n[19] = C))
      : (C = n[19]),
    C
  );
}
var Lt, Rt, zt, Bt, Vt;
function Ht() {
  return (Ht = e(() => {
    ((Lt = Re()),
      nt(),
      we(),
      (Rt = I()),
      te(),
      E(),
      K(),
      T(),
      U(),
      Ge(),
      X(),
      P(),
      g(),
      m(),
      z(),
      Ft(),
      (zt = R()),
      r(),
      (Bt = `plugin_directory_paid_home`),
      (Vt = A(
        async () =>
          (
            await D(
              async () => {
                let { PluginEnterpriseUpgradeDialog: e } = await import(
                  `./plugin-enterprise-upgrade-dialog-58ad6a5158b1.js`
                );
                return { PluginEnterpriseUpgradeDialog: e };
              },
              __vite__mapDeps([10, 1, 2, 3, 4, 5]),
              import.meta.url,
            )
          ).PluginEnterpriseUpgradeDialog,
      )));
  }))();
}
function Ut(e) {
  let t = (0, Kt.c)(158),
    {
      blockedReason: n,
      desktopHandoff: r,
      disabledReason: s,
      desktopOpenPluginId: l,
      editDisabledTooltip: u,
      planUpgradePlugin: d,
      hasMultipleConnectedAccounts: f,
      hasWorkspace: p,
      hostedPluginId: m,
      hostedManagementDeleteOnly: h,
      onHostedPluginDeleted: g,
      installPhase: _,
      incentiveTarget: v,
      installProgressPercent: y,
      isInstallBlockedLoading: x,
      isInstallLocked: te,
      isDesktopOnly: ne,
      isEnabled: T,
      isInstalled: E,
      isInstalledByDefault: re,
      isSharing: ie,
      isPreparingEdit: ae,
      isUninstalling: D,
      isUpdatingEnabled: O,
      manageTo: oe,
      openPluginTo: k,
      setUpOnWebHref: ce,
      onEdit: le,
      onEnable: A,
      onInstall: de,
      onInstallIntent: fe,
      onSetUpOnWeb: pe,
      onManage: j,
      onOpenPlugin: M,
      onSettings: N,
      onShare: me,
      onTryInChat: ge,
      onUninstall: _e,
      pluginIcon: ve,
      shareActions: ye,
      shareMenuItem: P,
    } = e,
    be = f !== void 0 && f,
    xe = p !== void 0 && p,
    I = ne !== void 0 && ne,
    Se = ie !== void 0 && ie,
    Ce = ae !== void 0 && ae,
    L = se(),
    R = ze(oe ?? `/plugins`),
    we = ze(k ?? `/plugins`),
    z;
  t[0] === l
    ? (z = t[1])
    : ((z = l == null ? `/codex/open-app` : Ke(l)), (t[0] = l), (t[1] = z));
  let Ee = ze(z),
    De = c(),
    Oe = (0, qt.useSyncExternalStore)(Jt, Qe, Yt),
    [ke, Ae] = (0, qt.useState)(!1),
    [je, Me] = (0, qt.useState)(!1),
    Pe = n === `disabled-by-admin`,
    Ie = y != null,
    Le = E && !Ie,
    B = Le && _e != null,
    Re = !Le && n === `connector-unavailable`,
    V;
  if (D) {
    let e;
    (t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(S, {
          "aria-busy": !0,
          color: `primary`,
          loading: !0,
          size: `toolbar`,
          children: (0, $.jsx)(w, {
            id: `plugins.detail.uninstalling`,
            defaultMessage: `Uninstalling`,
            description: `Primary action on the plugin detail page while uninstall is in progress`,
          }),
        })),
        (t[2] = e))
      : (e = t[2]),
      (V = e));
  } else if (Ie) {
    let e;
    t[3] !== y || t[4] !== De
      ? ((e = (0, $.jsx)(ee, {
          percent: y,
          reducedMotion: De,
          size: 16,
          transitionDurationMs: 500,
        })),
        (t[3] = y),
        (t[4] = De),
        (t[5] = e))
      : (e = t[5]);
    let n;
    t[6] === _
      ? (n = t[7])
      : ((n =
          _ === `installing`
            ? (0, $.jsx)(w, {
                id: `plugins.detail.addingToCodex`,
                defaultMessage: `Installing`,
                description: `Primary install action on the plugin detail page while installation is in progress`,
              })
            : (0, $.jsx)(w, {
                id: `plugins.detail.loading`,
                defaultMessage: `Loading`,
                description: `Primary install action on the plugin detail page while plugin setup is loading`,
              })),
        (t[6] = _),
        (t[7] = n));
    let r;
    (t[8] !== e || t[9] !== n
      ? ((r = (0, $.jsxs)(S, {
          className: `disabled:opacity-100`,
          color: `primary`,
          disabled: !0,
          size: `toolbar`,
          children: [e, n],
        })),
        (t[8] = e),
        (t[9] = n),
        (t[10] = r))
      : (r = t[10]),
      (V = r));
  } else if (s === `required_app_unavailable` && pe != null) {
    let e;
    t[11] === pe
      ? (e = t[12])
      : ((e = (e) => rt(e, pe)), (t[11] = pe), (t[12] = e));
    let n, r;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsx)(w, {
          id: `plugins.detail.template.setUpOnWeb`,
          defaultMessage: `Connect`,
          description: `Open ChatGPT web to configure a missing app connection required by this plugin`,
        })),
        (r = (0, $.jsx)(qe, {
          className: `icon-xs`,
          href: `https://chatgpt.com`,
          openTarget: `external-browser`,
        })),
        (t[13] = n),
        (t[14] = r))
      : ((n = t[13]), (r = t[14]));
    let i;
    (t[15] !== ce || t[16] !== e
      ? ((i = (0, $.jsxs)(C, {
          href: ce,
          color: `primary`,
          size: `toolbar`,
          onClick: e,
          children: [n, r],
        })),
        (t[15] = ce),
        (t[16] = e),
        (t[17] = i))
      : (i = t[17]),
      (V = i));
  } else if (Pe) {
    let e;
    t[18] !== s || t[19] !== L
      ? ((e = xt({
          disabledReason: s,
          fallback: L.formatMessage({
            id: `plugins.detail.disabledByAdminButton`,
            defaultMessage: `Disabled by admin`,
            description: `Disabled install action on a plugin's details page when workspace policy blocks the plugin or a required app. This short label does not imply an administrator explicitly disabled the plugin.`,
          }),
          intl: L,
        })),
        (t[18] = s),
        (t[19] = L),
        (t[20] = e))
      : (e = t[20]);
    let n = e,
      r = n;
    if (s === `required_app_unavailable`) {
      let e;
      (t[21] === xe
        ? (e = t[22])
        : ((e = xe
            ? (0, $.jsx)(w, {
                id: `plugins.detail.requiredAppUnavailableExplanation`,
                defaultMessage: `This plugin can’t be used because a required app is unavailable. Contact your workspace admin for access`,
                description: `Tooltip on the disabled action on a plugin's details page. Explains to an end user that a required app is unavailable and their workspace administrator can help with access. The reason does not prove an admin explicitly disabled the app. Plain text; no placeholders.`,
              })
            : (0, $.jsx)(w, {
                id: `plugins.detail.requiredAppUnavailablePersonalExplanation`,
                defaultMessage: `This plugin can’t be used because a required app is unavailable`,
                description: `Tooltip on a disabled plugin action for a personal account or while account information is loading. A required app is unavailable, but there is no confirmed workspace administrator to contact. Plain text; no placeholders.`,
              })),
          (t[21] = xe),
          (t[22] = e)),
        (r = e));
    } else if (s === `disabled_by_admin` || s == null) {
      let e;
      (t[23] === xe
        ? (e = t[24])
        : ((e = xe
            ? (0, $.jsx)(w, {
                id: `plugins.detail.workspaceApprovalExplanation`,
                defaultMessage: `This plugin or a required app isn’t enabled for your workspace. Contact your admin to enable or approve it`,
                description: `Tooltip on the disabled action on a plugin's details page. Explains to an end user that workspace policy blocks the plugin or a required app, and asks them to contact their administrator. The service does not distinguish an explicit block from a plugin awaiting approval, so do not imply either specific cause. Plain text; no placeholders.`,
              })
            : (0, $.jsx)(w, {
                id: `plugins.detail.unavailableExplanation`,
                defaultMessage: `This plugin isn’t available to you`,
                description: `Tooltip on a disabled plugin action when the service provides no specific explanation and there is no confirmed workspace administrator to contact. Plain text for an end user; no placeholders.`,
              })),
          (t[23] = xe),
          (t[24] = e)),
        (r = e));
    }
    let i;
    t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, $.jsx)(gt, { className: `icon-sm` })), (t[25] = i))
      : (i = t[25]);
    let a;
    t[26] === n
      ? (a = t[27])
      : ((a = (0, $.jsxs)(S, {
          "aria-hidden": `true`,
          color: `primary`,
          disabled: !0,
          size: `toolbar`,
          children: [i, n],
        })),
        (t[26] = n),
        (t[27] = a));
    let o;
    t[28] !== n || t[29] !== a
      ? ((o = (0, $.jsx)(`span`, {
          "aria-disabled": `true`,
          "aria-label": n,
          className: `inline-flex`,
          role: `button`,
          tabIndex: 0,
          children: a,
        })),
        (t[28] = n),
        (t[29] = a),
        (t[30] = o))
      : (o = t[30]);
    let c;
    (t[31] !== r || t[32] !== o
      ? ((c = (0, $.jsx)(he, { tooltipContent: r, children: o })),
        (t[31] = r),
        (t[32] = o),
        (t[33] = c))
      : (c = t[33]),
      (V = c));
  } else if (I) {
    let e;
    if (Oe) {
      let n;
      (t[34] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(w, {
            id: `plugins.detail.useOnDesktop`,
            defaultMessage: `Use on desktop`,
            description: `Primary action for a desktop-only plugin on mobile web. Opens instructions for using the plugin on a computer.`,
          })),
          (t[34] = n))
        : (n = t[34]),
        (e = n));
    } else if (l == null) {
      let n;
      (t[35] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(w, {
            id: `plugins.detail.desktopOnly`,
            defaultMessage: `Desktop only`,
            description: `Disabled primary action on a plugin detail page in the web browser. This plugin requires the desktop app, even if already installed there. Short informational label for end users.`,
          })),
          (t[35] = n))
        : (n = t[35]),
        (e = n));
    } else {
      let n;
      (t[36] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(w, {
            id: `plugins.detail.openInDesktopApp`,
            defaultMessage: `Open in desktop app`,
            description: `Primary action on a plugin detail page in a web browser. Opens this desktop-only plugin in the desktop app, or offers a download if the app is not installed.`,
          })),
          (t[36] = n))
        : (n = t[36]),
        (e = n));
    }
    let n;
    (t[37] !== r || t[38] !== e || t[39] !== Ee || t[40] !== l || t[41] !== Oe
      ? ((n = Oe
          ? (0, $.jsx)(S, {
              color: `secondary`,
              disabled: r == null,
              size: `toolbar`,
              onClick: () => Ae(!0),
              children: e,
            })
          : (0, $.jsx)(C, {
              color: `secondary`,
              disabled: l == null,
              href: l == null ? void 0 : Ee,
              size: `toolbar`,
              onClick: (e) => {
                l != null &&
                  at({
                    disposition: `current-tab`,
                    event: e,
                    href: new URL(Ee, window.location.origin).href,
                    initiator: `open_in_browser_bridge`,
                  });
              },
              children: e,
            })),
        (t[37] = r),
        (t[38] = e),
        (t[39] = Ee),
        (t[40] = l),
        (t[41] = Oe),
        (t[42] = n))
      : (n = t[42]),
      (V = n));
  } else if (!E) {
    let e = n != null || x || te,
      r,
      i;
    t[43] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, $.jsx)(b, { "aria-hidden": !1, asset: He })),
        (i = (0, $.jsx)(w, {
          id: `plugins.detail.install`,
          defaultMessage: `Install plugin`,
          description: `Primary install action on the plugin detail page`,
        })),
        (t[43] = r),
        (t[44] = i))
      : ((r = t[43]), (i = t[44]));
    let a;
    (t[45] !== de || t[46] !== fe || t[47] !== e
      ? ((a = (0, $.jsxs)(S, {
          color: `primary`,
          disabled: e,
          focusRing: `inset`,
          onFocus: fe,
          onPointerEnter: fe,
          onClick: de,
          size: `toolbar`,
          children: [r, i],
        })),
        (t[45] = de),
        (t[46] = fe),
        (t[47] = e),
        (t[48] = a))
      : (a = t[48]),
      (V = a));
  } else if (T && M != null) {
    let e;
    t[49] === L
      ? (e = t[50])
      : ((e = L.formatMessage({
          id: `plugins.detail.tryPluginOptions`,
          defaultMessage: `More ways to try this plugin`,
          description: `Accessible label for the dropdown of ways to open or chat with an installed plugin`,
        })),
        (t[49] = L),
        (t[50] = e));
    let n = k == null ? void 0 : we,
      r;
    t[51] !== M || t[52] !== k
      ? ((r = k == null ? void 0 : (e) => rt(e, M)),
        (t[51] = M),
        (t[52] = k),
        (t[53] = r))
      : (r = t[53]);
    let i = k == null ? M : void 0,
      o;
    t[54] === ve
      ? (o = t[55])
      : ((o = (0, $.jsx)(F.ItemIcon, { size: `base`, children: ve })),
        (t[54] = ve),
        (t[55] = o));
    let s;
    t[56] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, $.jsx)(w, {
          id: `plugins.detail.openPlugin`,
          defaultMessage: `Open plugin`,
          description: `Action that opens an installed plugin's sidebar page`,
        })),
        (t[56] = s))
      : (s = t[56]);
    let c;
    t[57] !== i || t[58] !== o || t[59] !== n || t[60] !== r
      ? ((c = (0, $.jsxs)(F.Item, {
          href: n,
          onClick: r,
          onSelect: i,
          children: [o, s],
        })),
        (t[57] = i),
        (t[58] = o),
        (t[59] = n),
        (t[60] = r),
        (t[61] = c))
      : (c = t[61]);
    let l;
    t[62] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((l = (0, $.jsx)(ue, {})), (t[62] = l))
      : (l = t[62]);
    let u;
    t[63] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((u = (0, $.jsx)(w, {
          id: `plugins.detail.tryInChat`,
          defaultMessage: `Try in chat`,
          description: `Secondary action that starts a chat using an installed plugin`,
        })),
        (t[63] = u))
      : (u = t[63]);
    let d;
    t[64] === ge
      ? (d = t[65])
      : ((d = (0, $.jsx)(F.Item, { leftIcon: l, onSelect: ge, children: u })),
        (t[64] = ge),
        (t[65] = d));
    let f;
    t[66] !== c || t[67] !== d
      ? ((f = (0, $.jsxs)($.Fragment, { children: [c, d] })),
        (t[66] = c),
        (t[67] = d),
        (t[68] = f))
      : (f = t[68]);
    let p;
    t[69] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((p = (0, $.jsx)(w, {
          id: `plugins.detail.openPlugin`,
          defaultMessage: `Open plugin`,
          description: `Action that opens an installed plugin's sidebar page`,
        })),
        (t[69] = p))
      : (p = t[69]);
    let m;
    (t[70] !== D || t[71] !== O || t[72] !== M || t[73] !== f || t[74] !== e
      ? ((m = (0, $.jsx)(a, {
          color: `primary`,
          disabled: D,
          dropdownAlign: `end`,
          dropdownContentWidth: `sm`,
          loading: O,
          onClick: M,
          secondaryAriaLabel: e,
          size: `toolbar`,
          dropdownContent: f,
          children: p,
        })),
        (t[70] = D),
        (t[71] = O),
        (t[72] = M),
        (t[73] = f),
        (t[74] = e),
        (t[75] = m))
      : (m = t[75]),
      (V = m));
  } else {
    let e = T ? ge : A,
      n;
    t[76] !== T || t[77] !== O
      ? ((n = !O && T ? (0, $.jsx)(We, { className: `icon-xs` }) : null),
        (t[76] = T),
        (t[77] = O),
        (t[78] = n))
      : (n = t[78]);
    let r;
    t[79] === T
      ? (r = t[80])
      : ((r = T
          ? (0, $.jsxs)($.Fragment, {
              children: [
                null,
                (0, $.jsx)($.Fragment, {
                  children: (0, $.jsx)(w, {
                    id: `plugins.detail.tryInCodex`,
                    defaultMessage: `Try now`,
                    description: `Try action on the plugin detail page`,
                  }),
                }),
              ],
            })
          : (0, $.jsx)(w, {
              id: `plugins.detail.enableInCodex`,
              defaultMessage: `Enable`,
              description: `Enable action on the plugin detail page`,
            })),
        (t[79] = T),
        (t[80] = r));
    let i;
    (t[81] !== D || t[82] !== O || t[83] !== e || t[84] !== n || t[85] !== r
      ? ((i = (0, $.jsxs)(S, {
          color: `primary`,
          disabled: D,
          focusRing: `inset`,
          loading: O,
          onClick: e,
          size: `toolbar`,
          children: [n, r],
        })),
        (t[81] = D),
        (t[82] = O),
        (t[83] = e),
        (t[84] = n),
        (t[85] = r),
        (t[86] = i))
      : (i = t[86]),
      (V = i));
  }
  if (
    m != null &&
    d != null &&
    Pe &&
    s === `plan_not_eligible` &&
    !E &&
    !Ie &&
    !D &&
    !I &&
    !x &&
    !te
  ) {
    let e;
    (t[87] !== d || t[88] !== V
      ? ((e = (0, $.jsx)(It, { plugin: d, fallback: V })),
        (t[87] = d),
        (t[88] = V),
        (t[89] = e))
      : (e = t[89]),
      (V = e));
  }
  let Be = V;
  if (Re) {
    let e;
    t[90] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(w, {
          id: `plugins.install.connectorUnavailable`,
          defaultMessage: `App unavailable`,
          description: `Tooltip shown when plugin install is unavailable because the plugin's apps are not available in the current app directory`,
        })),
        (t[90] = e))
      : (e = t[90]);
    let n;
    (t[91] === V
      ? (n = t[92])
      : ((n = (0, $.jsx)(he, { tooltipContent: e, children: V })),
        (t[91] = V),
        (t[92] = n)),
      (Be = n));
  } else if (v != null && Le && T) {
    let e = v.isConnectionReady && !D && !O,
      n;
    (t[93] !== v || t[94] !== V || t[95] !== e
      ? ((n = (0, $.jsx)(mt, {
          ...v,
          isConnectionReady: e,
          surface: `detail`,
          children: V,
        })),
        (t[93] = v),
        (t[94] = V),
        (t[95] = e),
        (t[96] = n))
      : (n = t[96]),
      (Be = n));
  }
  let H;
  t[97] !== u || t[98] !== Ce || t[99] !== le
    ? ((H =
        le == null
          ? null
          : (0, $.jsx)(F.Item, {
              disabled: Ce || u != null,
              focusableWhenDisabled: u != null,
              leftIcon: (0, $.jsx)(Te, {}),
              tooltipText: u,
              onSelect: le,
              children: (0, $.jsx)(w, {
                id: `plugins.detail.edit`,
                defaultMessage: `Edit plugin`,
                description: `Open a Work or Chat draft to edit the selected migrated plugin`,
              }),
            })),
      (t[97] = u),
      (t[98] = Ce),
      (t[99] = le),
      (t[100] = H))
    : (H = t[100]);
  let U;
  t[101] !== Se || t[102] !== me
    ? ((U =
        me == null
          ? null
          : (0, $.jsx)(F.Item, {
              disabled: Se,
              leftIcon: (0, $.jsx)(Fe, {}),
              onSelect: me,
              children: (0, $.jsx)(w, {
                id: `plugins.detail.shareMenuItem`,
                defaultMessage: `Share`,
                description: `Share action on the plugin detail page`,
              }),
            })),
      (t[101] = Se),
      (t[102] = me),
      (t[103] = U))
    : (U = t[103]);
  let Ve;
  t[104] !== E || t[105] !== R || t[106] !== oe || t[107] !== j
    ? ((Ve =
        !E || j == null
          ? null
          : (0, $.jsx)(F.Item, {
              leftIcon: (0, $.jsx)(o, {}),
              href: oe == null ? void 0 : R,
              onClick: oe == null ? void 0 : (e) => rt(e, j),
              onSelect: oe == null ? j : void 0,
              children: (0, $.jsx)(w, {
                id: `plugins.detail.manage`,
                defaultMessage: `Manage`,
                description: `Open this plugin in plugin settings`,
              }),
            })),
      (t[104] = E),
      (t[105] = R),
      (t[106] = oe),
      (t[107] = j),
      (t[108] = Ve))
    : (Ve = t[108]);
  let W;
  t[109] === N
    ? (W = t[110])
    : ((W =
        N == null
          ? null
          : (0, $.jsx)(F.Item, {
              leftIcon: (0, $.jsx)(o, {}),
              onSelect: N,
              children: (0, $.jsx)(w, {
                id: `plugins.detail.settings`,
                defaultMessage: `Settings`,
                description: `Open the plugin's dedicated settings page`,
              }),
            })),
      (t[109] = N),
      (t[110] = W));
  let G;
  t[111] !== me || t[112] !== B
    ? ((G = me != null && B ? (0, $.jsx)(F.Separator, {}) : null),
      (t[111] = me),
      (t[112] = B),
      (t[113] = G))
    : (G = t[113]);
  let K;
  t[114] !== be ||
  t[115] !== re ||
  t[116] !== D ||
  t[117] !== O ||
  t[118] !== _e ||
  t[119] !== B
    ? ((K =
        B &&
        (0, $.jsx)(Wt, {
          disconnectsAllAccounts: be,
          isInstalledByDefault: re,
          isUninstalling: D,
          isUpdatingEnabled: O,
          onUninstall: () => {
            (Me(!1), _e());
          },
        })),
      (t[114] = be),
      (t[115] = re),
      (t[116] = D),
      (t[117] = O),
      (t[118] = _e),
      (t[119] = B),
      (t[120] = K))
    : (K = t[120]);
  let Ue;
  t[121] !== P ||
  t[122] !== W ||
  t[123] !== G ||
  t[124] !== K ||
  t[125] !== H ||
  t[126] !== U ||
  t[127] !== Ve
    ? ((Ue = (0, $.jsxs)($.Fragment, { children: [H, P, U, Ve, W, G, K] })),
      (t[121] = P),
      (t[122] = W),
      (t[123] = G),
      (t[124] = K),
      (t[125] = H),
      (t[126] = U),
      (t[127] = Ve),
      (t[128] = Ue))
    : (Ue = t[128]);
  let q = Ue,
    J =
      B ||
      le != null ||
      me != null ||
      P != null ||
      N != null ||
      (E && j != null),
    Y;
  t[129] !== J || t[130] !== L || t[131] !== je || t[132] !== Ce
    ? ((Y = (e, t) =>
        J || (t !== void 0 && t)
          ? (0, $.jsx)(Ne, {
              align: `end`,
              contentWidth: `sm`,
              open: je,
              onOpenChange: Me,
              onCloseAutoFocus: () => Me(!1),
              triggerButton: (0, $.jsx)(i, {
                pill: !0,
                size: `toolbar`,
                "aria-busy": Ce,
                loading: Ce,
                label: L.formatMessage({
                  id: `plugins.detail.moreActions`,
                  defaultMessage: `More actions`,
                  description: `Aria label for the plugin detail page overflow menu`,
                }),
              }),
              children: (0, $.jsxs)(`div`, {
                className: `group/plugin-menu`,
                children: [
                  e,
                  (0, $.jsxs)(F.Message, {
                    compact: !0,
                    className: `group-has-[[role=menuitem]]/plugin-menu:hidden`,
                    children: [
                      (0, $.jsx)(`span`, {
                        className: `group-has-[[data-plugin-share-loading]]/plugin-menu:hidden`,
                        children: (0, $.jsx)(w, {
                          id: `plugins.detail.noAvailableActions`,
                          defaultMessage: `No available actions`,
                          description: `Empty state in a plugin's More actions menu when the current user has no available actions`,
                        }),
                      }),
                      (0, $.jsx)(`span`, {
                        className: `hidden group-has-[[data-plugin-share-loading]]/plugin-menu:inline`,
                        children: (0, $.jsx)(w, {
                          id: `plugins.management.loading`,
                          defaultMessage: `Loading controls…`,
                          description: `Management permissions are loading in a plugin menu`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            })
          : null),
      (t[129] = J),
      (t[130] = L),
      (t[131] = je),
      (t[132] = Ce),
      (t[133] = Y))
    : (Y = t[133]);
  let X = Y,
    Ge;
  t[134] !== J ||
  t[135] !== h ||
  t[136] !== m ||
  t[137] !== I ||
  t[138] !== Ie ||
  t[139] !== je ||
  t[140] !== q ||
  t[141] !== g ||
  t[142] !== X
    ? ((Ge =
        !I &&
        (m != null && (J || !Ie)
          ? (0, $.jsx)(St, {
              pluginId: m,
              renderMenu: X,
              isOpen: je,
              deleteOnly: h,
              onDeleted: g,
              children: q,
            })
          : X(q))),
      (t[134] = J),
      (t[135] = h),
      (t[136] = m),
      (t[137] = I),
      (t[138] = Ie),
      (t[139] = je),
      (t[140] = q),
      (t[141] = g),
      (t[142] = X),
      (t[143] = Ge))
    : (Ge = t[143]);
  let Je;
  t[144] !== V || t[145] !== De || t[146] !== Be
    ? ((Je = (0, $.jsx)(Gt, {
        measurement: V,
        reducedMotion: De,
        children: Be,
      })),
      (t[144] = V),
      (t[145] = De),
      (t[146] = Be),
      (t[147] = Je))
    : (Je = t[147]);
  let Ye;
  t[148] !== ye || t[149] !== Ge || t[150] !== Je
    ? ((Ye = (0, $.jsxs)(`div`, {
        className: `flex flex-wrap items-center justify-end gap-2`,
        children: [Ge, ye, Je],
      })),
      (t[148] = ye),
      (t[149] = Ge),
      (t[150] = Je),
      (t[151] = Ye))
    : (Ye = t[151]);
  let Xe;
  t[152] !== r || t[153] !== ke
    ? ((Xe =
        r == null
          ? null
          : (0, $.jsx)(Ot, {
              onCopyLink: r.onCopyLink,
              onOpenChange: Ae,
              open: ke,
              pluginName: r.pluginName,
            })),
      (t[152] = r),
      (t[153] = ke),
      (t[154] = Xe))
    : (Xe = t[154]);
  let Ze;
  return (
    t[155] !== Ye || t[156] !== Xe
      ? ((Ze = (0, $.jsxs)($.Fragment, { children: [Ye, Xe] })),
        (t[155] = Ye),
        (t[156] = Xe),
        (t[157] = Ze))
      : (Ze = t[157]),
    Ze
  );
}
function Wt(e) {
  let t = (0, Kt.c)(11),
    {
      disconnectsAllAccounts: n,
      isInstalledByDefault: r,
      isUninstalling: i,
      isUpdatingEnabled: a,
      onUninstall: o,
    } = e,
    s = n !== void 0 && n,
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $.jsx)(Le, {})), (t[0] = c))
    : (c = t[0]);
  let l = a || i || r,
    u;
  t[1] !== s || t[2] !== r
    ? ((u =
        s && !r
          ? (0, $.jsx)(`span`, {
              className: `text-xs`,
              children: (0, $.jsx)(w, {
                id: `plugins.detail.uninstall.disconnectsAllAccounts`,
                defaultMessage: `Disconnects all accounts`,
                description: `Warning beneath the Uninstall action when a plugin app has multiple connected accounts: uninstalling disconnects every account connected to those apps`,
              }),
            })
          : void 0),
      (t[1] = s),
      (t[2] = r),
      (t[3] = u))
    : (u = t[3]);
  let d;
  t[4] === r
    ? (d = t[5])
    : ((d = r
        ? (0, $.jsx)(w, {
            id: `plugins.installedByDefault.actionLabel`,
            defaultMessage: `Installed by admin`,
            description: `Disabled action label shown for a plugin installed by an admin`,
          })
        : (0, $.jsx)(w, {
            id: `plugins.detail.uninstall`,
            defaultMessage: `Uninstall`,
            description: `Uninstall action on the plugin detail page`,
          })),
      (t[4] = r),
      (t[5] = d));
  let f;
  return (
    t[6] !== o || t[7] !== l || t[8] !== u || t[9] !== d
      ? ((f = (0, $.jsx)(F.Item, {
          leftIcon: c,
          disabled: l,
          onSelect: o,
          SubText: u,
          tone: `danger`,
          children: d,
        })),
        (t[6] = o),
        (t[7] = l),
        (t[8] = u),
        (t[9] = d),
        (t[10] = f))
      : (f = t[10]),
    f
  );
}
function Gt(e) {
  let t = (0, Kt.c)(18),
    { children: n, measurement: r, reducedMotion: i } = e,
    [a, o] = y(),
    [s, c] = (0, qt.useState)(!1),
    l;
  t[0] !== r || t[1] !== a
    ? ((l = (0, $.jsx)(`div`, {
        ref: a,
        className: `pointer-events-none invisible fixed top-0 left-0 min-w-max`,
        "aria-hidden": !0,
        inert: !0,
        children: r,
      })),
      (t[0] = r),
      (t[1] = a),
      (t[2] = l))
    : (l = t[2]);
  let u = o ?? `auto`,
    d;
  t[3] === u ? (d = t[4]) : ((d = { width: u }), (t[3] = u), (t[4] = d));
  let f = i || !s ? 0 : 0.18,
    p;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = [0.77, 0, 0.175, 1]), (t[5] = p))
    : (p = t[5]);
  let m;
  t[6] === f
    ? (m = t[7])
    : ((m = { duration: f, ease: p }), (t[6] = f), (t[7] = m));
  let h;
  t[8] === o
    ? (h = t[9])
    : ((h = () => {
        o != null && c(!0);
      }),
      (t[8] = o),
      (t[9] = h));
  let g;
  t[10] !== n || t[11] !== d || t[12] !== m || t[13] !== h
    ? ((g = (0, $.jsx)(le.div, {
        animate: d,
        className: `inline-flex shrink-0 justify-end overflow-hidden [&>button]:w-full [&>button]:min-w-0 [&>button]:shrink-0 [&>button]:justify-center [&>button]:overflow-hidden`,
        initial: !1,
        transition: m,
        onAnimationComplete: h,
        children: n,
      })),
      (t[10] = n),
      (t[11] = d),
      (t[12] = m),
      (t[13] = h),
      (t[14] = g))
    : (g = t[14]);
  let _;
  return (
    t[15] !== l || t[16] !== g
      ? ((_ = (0, $.jsxs)($.Fragment, { children: [l, g] })),
        (t[15] = l),
        (t[16] = g),
        (t[17] = _))
      : (_ = t[17]),
    _
  );
}
var Kt, qt, $, Jt, Yt;
function Xt() {
  return (Xt = e(() => {
    ((Kt = Re()),
      ce(),
      G(),
      Ve(),
      (qt = I()),
      te(),
      ge(),
      T(),
      De(),
      Pe(),
      $e(),
      Ye(),
      O(),
      H(),
      Ee(),
      ke(),
      ae(),
      W(),
      q(),
      ht(),
      j(),
      pt(),
      je(),
      Dt(),
      jt(),
      Y(),
      bt(),
      Ht(),
      ($ = R()),
      (Jt = () => () => {}),
      (Yt = () => !1));
  }))();
}
export { jt as a, Ot as i, Gt as n, Xt as r, Ut as t };
//# sourceMappingURL=plugin-detail-actions-e9217074b19f.js.map
