import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Am as t,
  Ckt as n,
  Ey as r,
  Fy as i,
  GJt as a,
  Hcn as o,
  Hst as s,
  Iy as c,
  KJt as l,
  KNt as u,
  LE as d,
  Ly as f,
  ME as p,
  Mst as m,
  N as h,
  Nin as g,
  Nst as _,
  Ny as v,
  Oin as y,
  P as b,
  PE as x,
  QT as S,
  RE as C,
  Rin as w,
  Rtn as T,
  Ty as E,
  UPt as D,
  Ucn as O,
  Ust as k,
  XT as A,
  Y5t as j,
  YPt as M,
  _7t as N,
  _rt as ee,
  cC as te,
  dwt as ne,
  eW as re,
  eln as P,
  f7t as F,
  fTt as ie,
  gC as ae,
  grt as oe,
  h5t as I,
  i7t as L,
  jTt as se,
  jm as ce,
  k5 as le,
  lS as R,
  m7t as ue,
  mC as z,
  oC as de,
  pC as B,
  qNt as fe,
  sfn as V,
  uS as pe,
  v5t as H,
  vYt as U,
  vtt as W,
  y7t as me,
  yTt as G,
  ztn as K,
  zwt as q,
} from "./app-shared-122c56612a72.js";
import {
  $d as he,
  Arn as ge,
  Ayn as _e,
  D3 as ve,
  Fyn as ye,
  GD as be,
  HD as xe,
  J3 as Se,
  OLt as Ce,
  Pyn as we,
  T3 as Te,
  Trn as Ee,
  V3 as De,
  XS as J,
  Xg as Oe,
  Yg as ke,
  ZS as Ae,
  _Mn as je,
  cbn as Me,
  ef as Ne,
  gMn as Pe,
  jrn as Fe,
  kLt as Ie,
  lbn as Le,
  oyn as Re,
  syn as ze,
  yrn as Be,
} from "./app-initial-69cd8dbddec5.js";
import { n as Ve, t as He } from "./settings-loading-row-6008cab4f8c4.js";
import {
  D as Ue,
  E as We,
  S as Ge,
  T as Ke,
  f as qe,
  i as Je,
  l as Ye,
  m as Xe,
  n as Ze,
  p as Qe,
  s as $e,
  t as et,
  u as tt,
} from "./browser-use-origin-state-queries-fc6e12c3e80b.js";
import {
  a as nt,
  i as rt,
  n as it,
  r as at,
} from "./browser-use-policy-site-permissions-7517b4043753.js";
function ot(e) {
  let t = (0, ct.c)(4),
    { backend: n } = e,
    r = n === void 0 ? `iab` : n,
    { selectedHostId: i } = ve();
  if (fe(i).kind !== `local`) return null;
  let a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Y.jsx)(J.Header, {
        title: (0, Y.jsx)(g, {
          id: `settings.browserUse.developerMode.title`,
          defaultMessage: `Developer mode`,
          description: `Title for full CDP developer mode settings`,
        }),
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  return (
    t[1] !== r || t[2] !== i
      ? ((o = (0, Y.jsx)(Y.Fragment, {
          children: (0, Y.jsxs)(J, {
            children: [
              a,
              (0, Y.jsx)(J.Content, {
                children: (0, Y.jsx)(E, {
                  children: (0, Y.jsx)(st, { backend: r, hostId: i }),
                }),
              }),
            ],
          }),
        })),
        (t[1] = r),
        (t[2] = i),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
function st(e) {
  let t = (0, ct.c)(27),
    { backend: n, hostId: r } = e,
    i = w(),
    { data: a, isLoading: o } = me(et),
    s;
  t[0] === r ? (s = t[1]) : ((s = { hostId: r }), (t[0] = r), (t[1] = s));
  let { data: c, isPending: l } = N(ie, s),
    u;
  t[2] === r ? (u = t[3]) : ((u = { hostId: r }), (t[2] = r), (t[3] = u));
  let f = Ye(u),
    p = N(Ze, r),
    m = p !== `unsupported`,
    h;
  t[4] !== n || t[5] !== c || t[6] !== m
    ? ((h =
        q(c?.requirements?.featureRequirements?.browser_use_full_cdp_access) ||
        (m &&
          c != null &&
          !Ke(c.requirements, n === `iab` ? `iab` : `extension`))),
      (t[4] = n),
      (t[5] = c),
      (t[6] = m),
      (t[7] = h))
    : (h = t[7]);
  let _ = h,
    y = o || l || p === `loading` || p === `error`,
    b = a?.fullCdpAccessEnabled === !0 && !y && !_,
    x;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, Y.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [
          (0, Y.jsxs)(`span`, {
            className: `inline-flex items-center gap-1 font-medium text-warning`,
            children: [
              (0, Y.jsx)(d, {
                className: `shrink-0`,
                "aria-hidden": !1,
                asset: ee,
              }),
              (0, Y.jsx)(g, {
                id: `settings.browserUse.fullCdp.elevatedRisk.label`,
                defaultMessage: `Elevated risk`,
                description: `Label for the elevated risk warning shown for the full CDP developer mode toggle`,
              }),
            ],
          }),
          (0, Y.jsx)(`span`, {
            children: (0, Y.jsx)(g, {
              id: `settings.browserUse.fullCdp.label`,
              defaultMessage: `Enable full CDP access`,
              description: `Label for the full CDP developer mode toggle`,
            }),
          }),
        ],
      })),
      (t[8] = x))
    : (x = t[8]);
  let S;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Y.jsx)(`div`, {
        children: (0, Y.jsx)(g, {
          id: `settings.browserUse.fullCdp.description`,
          defaultMessage: `Allow ChatGPT to use full Chrome DevTools Protocol (CDP) access in connected Browser Use sessions. Full CDP access lets ChatGPT inspect and control sensitive browser internals that may put your data at risk.`,
          description: `Description for the full CDP developer mode toggle`,
        }),
      })),
      (t[9] = S))
    : (S = t[9]);
  let C;
  t[10] !== _ || t[11] !== l
    ? ((C =
        !l && _
          ? (0, Y.jsx)(`div`, {
              children: (0, Y.jsx)(g, {
                id: `settings.browserUse.fullCdp.blockedByPolicy`,
                defaultMessage: `Your organization has disabled this setting.`,
                description: `Message shown below the Full CDP access toggle in Browser Use Developer mode when enterprise managed policy explicitly disables the setting. The user cannot enable the toggle.`,
              }),
            })
          : null),
      (t[10] = _),
      (t[11] = l),
      (t[12] = C))
    : (C = t[12]);
  let T;
  t[13] === C
    ? (T = t[14])
    : ((T = (0, Y.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [S, C],
      })),
      (t[13] = C),
      (t[14] = T));
  let E;
  t[15] === i
    ? (E = t[16])
    : ((E = i.formatMessage({
        id: `settings.browserUse.fullCdp.ariaLabel`,
        defaultMessage: `Toggle full CDP access`,
        description: `Aria label for toggling full CDP access`,
      })),
      (t[15] = i),
      (t[16] = E));
  let D = y || _ || f.isPending,
    O;
  t[17] === f
    ? (O = t[18])
    : ((O = (e) => {
        f.mutate(e);
      }),
      (t[17] = f),
      (t[18] = O));
  let k;
  t[19] !== b || t[20] !== O || t[21] !== E || t[22] !== D
    ? ((k = (0, Y.jsx)(z, {
        ariaLabel: E,
        checked: b,
        disabled: D,
        onChange: O,
      })),
      (t[19] = b),
      (t[20] = O),
      (t[21] = E),
      (t[22] = D),
      (t[23] = k))
    : (k = t[23]);
  let A;
  return (
    t[24] !== k || t[25] !== T
      ? ((A = (0, Y.jsx)(v, { label: x, description: T, control: k })),
        (t[24] = k),
        (t[25] = T),
        (t[26] = A))
      : (A = t[26]),
    A
  );
}
var ct, Y;
function lt() {
  return (lt = e(() => {
    ((ct = V()),
      oe(),
      ne(),
      F(),
      Xe(),
      y(),
      C(),
      ae(),
      G(),
      Je(),
      Ae(),
      Te(),
      i(),
      r(),
      u(),
      (Y = P()));
  }))();
}
function ut() {
  let e = (0, ft.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, pt.jsx)(g, {
          id: `settings.browserUse.historyApproval.description`,
          defaultMessage: `Choose if ChatGPT asks for approval before accessing your browser's history`,
          description: `Description for browser use history approval mode setting`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function dt() {
  let e = (0, ft.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, pt.jsx)(g, {
          id: `settings.browserUse.iabHistoryApproval.description`,
          defaultMessage: `Choose whether ChatGPT can access your built-in browser history`,
          description: `Description for in-app browser history approval mode setting`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var ft, pt;
function mt() {
  return (mt = e(() => {
    ((ft = V()), y(), (pt = P()));
  }))();
}
function ht(e) {
  let t = (0, gt.c)(15),
    { backend: n } = e,
    r = w(),
    i = me(n !== `iab` || Oe),
    { data: a, isLoading: o } = me(et),
    s = qe(),
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, X.jsx)(g, {
        id: `settings.browserUse.webMcp.label`,
        defaultMessage: `Enable site tools`,
        description: `Label for the browser WebMCP setting`,
      })),
      (t[0] = c))
    : (c = t[0]);
  let l;
  t[1] === i
    ? (l = t[2])
    : ((l = i
        ? (0, X.jsx)(g, {
            id: `settings.browserUse.webMcp.description`,
            defaultMessage: `Allow ChatGPT to discover and call site tools exposed by websites, including WebMCP`,
            description: `Description for the browser WebMCP setting`,
          })
        : (0, X.jsx)(g, {
            id: `settings.browserUse.webMcp.unavailableDescription`,
            defaultMessage: `Site tools aren't available for this account`,
            description: `Explanation for a disabled WebMCP toggle when neither feature rollout nor managed policy enables site tools`,
          })),
      (t[1] = i),
      (t[2] = l));
  let u;
  t[3] === r
    ? (u = t[4])
    : ((u = r.formatMessage({
        id: `settings.browserUse.webMcp.ariaLabel`,
        defaultMessage: `Toggle WebMCP`,
        description: `Aria label for toggling browser WebMCP`,
      })),
      (t[3] = r),
      (t[4] = u));
  let d = i && (a?.webMcpEnabled ?? !0),
    f = !i || o || s.isPending,
    p;
  t[5] === s
    ? (p = t[6])
    : ((p = (e) => {
        s.mutate(e);
      }),
      (t[5] = s),
      (t[6] = p));
  let m;
  t[7] !== u || t[8] !== d || t[9] !== f || t[10] !== p
    ? ((m = (0, X.jsx)(z, {
        ariaLabel: u,
        checked: d,
        disabled: f,
        onChange: p,
      })),
      (t[7] = u),
      (t[8] = d),
      (t[9] = f),
      (t[10] = p),
      (t[11] = m))
    : (m = t[11]);
  let h;
  return (
    t[12] !== l || t[13] !== m
      ? ((h = (0, X.jsx)(v, { label: c, description: l, control: m })),
        (t[12] = l),
        (t[13] = m),
        (t[14] = h))
      : (h = t[14]),
    h
  );
}
var gt, X;
function _t() {
  return (_t = e(() => {
    ((gt = V()), F(), y(), ke(), ae(), Je(), i(), (X = P()));
  }))();
}
function vt(e) {
  let t = (0, St.c)(13),
    {
      backend: n,
      browserUseEnabled: r,
      showHistory: i,
      showWebMcp: a,
      siteSettingsRow: o,
    } = e,
    s = r === void 0 || r,
    c = i === void 0 || i,
    l = a !== void 0 && a,
    u = o != null || (s && (c || l)),
    d;
  t[0] !== n ||
  t[1] !== s ||
  t[2] !== u ||
  t[3] !== c ||
  t[4] !== l ||
  t[5] !== o
    ? ((d = u
        ? (0, Z.jsxs)(J, {
            children: [
              (0, Z.jsx)(J.Header, {
                title:
                  n === `chrome`
                    ? (0, Z.jsx)(g, {
                        id: `settings.computerUse.chrome.policy.browserPermissions.title`,
                        defaultMessage: `Browser permissions`,
                        description: `Title for Chromium browser permissions settings section`,
                      })
                    : (0, Z.jsx)(g, {
                        id: `settings.browserUse.policy.browserPermissions.title`,
                        defaultMessage: `Browser permissions`,
                        description: `Title for browser use permissions settings section`,
                      }),
              }),
              (0, Z.jsx)(J.Content, {
                children: (0, Z.jsxs)(E, {
                  children: [
                    o,
                    s
                      ? (0, Z.jsxs)(Z.Fragment, {
                          children: [
                            c && n === `chrome` ? (0, Z.jsx)(yt, {}) : null,
                            c && n === `iab` ? (0, Z.jsx)(bt, {}) : null,
                            l ? (0, Z.jsx)(ht, { backend: n }) : null,
                          ],
                        })
                      : null,
                  ],
                }),
              }),
            ],
          })
        : null),
      (t[0] = n),
      (t[1] = s),
      (t[2] = u),
      (t[3] = c),
      (t[4] = l),
      (t[5] = o),
      (t[6] = d))
    : (d = t[6]);
  let f;
  t[7] !== n || t[8] !== s
    ? ((f = s
        ? (0, Z.jsxs)(Z.Fragment, {
            children: [
              (0, Z.jsx)(it, { backend: n }),
              (0, Z.jsx)(ot, { backend: n }),
            ],
          })
        : null),
      (t[7] = n),
      (t[8] = s),
      (t[9] = f))
    : (f = t[9]);
  let p;
  return (
    t[10] !== d || t[11] !== f
      ? ((p = (0, Z.jsxs)(Z.Fragment, { children: [d, f] })),
        (t[10] = d),
        (t[11] = f),
        (t[12] = p))
      : (p = t[12]),
    p
  );
}
function yt() {
  let e = (0, St.c)(3),
    t = $e(),
    n;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, Z.jsx)(ut, {})), (e[0] = n))
    : (n = e[0]);
  let r;
  return (
    e[1] === t
      ? (r = e[2])
      : ((r = (0, Z.jsx)(xt, {
          backend: `chrome`,
          description: n,
          writeApprovalModeMutation: t,
        })),
        (e[1] = t),
        (e[2] = r)),
    r
  );
}
function bt() {
  let e = (0, St.c)(3),
    t = tt(),
    n;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, Z.jsx)(dt, {})), (e[0] = n))
    : (n = e[0]);
  let r;
  return (
    e[1] === t
      ? (r = e[2])
      : ((r = (0, Z.jsx)(xt, {
          backend: `iab`,
          description: n,
          writeApprovalModeMutation: t,
        })),
        (e[1] = t),
        (e[2] = r)),
    r
  );
}
function xt(e) {
  let t = (0, St.c)(62),
    { backend: n, description: r, writeApprovalModeMutation: i } = e,
    o = ue(a),
    { selectedHostId: s } = ve(),
    { data: c, isLoading: l } = me(et),
    { data: u, isPending: d } = N(se, s),
    f =
      (u?.configReadSucceeded === !0
        ? u.config.browser_use?.allow_history_access
        : void 0) !== !1,
    p = n === `iab` ? c?.iabHistoryApprovalMode : c?.chromeHistoryApprovalMode,
    h;
  t[0] === s
    ? (h = t[1])
    : ((h = { failClosed: !0, hostId: s }), (t[0] = s), (t[1] = h));
  let { data: _, isError: y, isPending: b } = N(ie, h),
    x = _?.requirements ?? null,
    S = n === `iab` ? `iab` : `extension`,
    C;
  t[2] !== x || t[3] !== S
    ? ((C = Ke(x, S)), (t[2] = x), (t[3] = S), (t[4] = C))
    : (C = t[4]);
  let w = C,
    T;
  t[5] !== w || t[6] !== x
    ? ((T = w && We(x, `history`)), (t[5] = w), (t[6] = x), (t[7] = T))
    : (T = t[7]);
  let E = T,
    D;
  t[8] !== x || t[9] !== E
    ? ((D = Ge(x) && !E), (t[8] = x), (t[9] = E), (t[10] = D))
    : (D = t[10]);
  let O = D,
    k;
  t[11] !== w || t[12] !== x
    ? ((k = w && Ue(x)), (t[11] = w), (t[12] = x), (t[13] = k))
    : (k = t[13]);
  let A = k,
    j;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = {
        id: `alwaysAsk`,
        label: (0, Z.jsx)(g, {
          id: `settings.browserUse.approval.alwaysAsk.label`,
          defaultMessage: `Always ask`,
          description: `Label for browser use always ask approval mode`,
        }),
        description: (0, Z.jsx)(g, {
          id: `settings.browserUse.historyApproval.alwaysAsk.description`,
          defaultMessage: `Ask before accessing history`,
          description: `Description for browser use always ask history approval mode`,
        }),
      }),
      (t[14] = j))
    : (j = t[14]);
  let ee;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = {
        id: `neverAsk`,
        label: (0, Z.jsx)(g, {
          id: `settings.browserUse.approval.neverAsk.label`,
          defaultMessage: `Always allow`,
          description: `Label for browser use never ask approval mode`,
        }),
        description: (0, Z.jsx)(g, {
          id: `settings.browserUse.historyApproval.neverAsk.description`,
          defaultMessage: `Access history without asking`,
          description: `Description for browser use never ask history approval mode`,
        }),
      }),
      (t[15] = ee))
    : (ee = t[15]);
  let ne;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = [
        j,
        ee,
        {
          id: `disabled`,
          label: (0, Z.jsx)(g, {
            id: `settings.browserUse.historyApproval.disabled.label`,
            defaultMessage: `Disable`,
            description: `Label for disabled browser history approval mode`,
          }),
          description: (0, Z.jsx)(g, {
            id: `settings.browserUse.historyApproval.disabled.description`,
            defaultMessage: `Do not allow access to history`,
            description: `Description for disabled browser history approval mode`,
          }),
        },
      ]),
      (t[16] = ne))
    : (ne = t[16]);
  let re = ne,
    P;
  t[17] !== E || t[18] !== p || t[19] !== f || t[20] !== A
    ? ((P = p),
      !E || !f ? (P = `disabled`) : p === `neverAsk` && !A && (P = `alwaysAsk`),
      (t[17] = E),
      (t[18] = p),
      (t[19] = f),
      (t[20] = A),
      (t[21] = P))
    : (P = t[21]);
  let F;
  t[22] === P
    ? (F = t[23])
    : ((F = re.find((e) => e.id === P) ?? re[0]), (t[22] = P), (t[23] = F));
  let ae = F,
    oe = l || b || d,
    I = i.isPending,
    L;
  t[24] !== E ||
  t[25] !== p ||
  t[26] !== f ||
  t[27] !== I ||
  t[28] !== A ||
  t[29] !== o ||
  t[30] !== s ||
  t[31] !== u ||
  t[32] !== i
    ? ((L = async (e) => {
        if (
          !(
            (e === p && f) ||
            I ||
            (!E && e !== `disabled`) ||
            (e === `neverAsk` && !A)
          )
        )
          try {
            if (e === `disabled`) {
              u?.configReadSucceeded === !0 &&
              Object.hasOwn(u.config, `browser_use`)
                ? await Qe(o, s, u, { capability: `history`, enabled: !1 })
                : await i.mutateAsync(e);
              return;
            }
            (e !== p && (await i.mutateAsync(e)),
              f || (await Qe(o, s, u, { capability: `history`, enabled: !0 })));
          } catch {
            o.get(M).danger(
              (0, Z.jsx)(g, {
                id: `settings.browserUse.historyApproval.saveError`,
                defaultMessage: `Unable to save history setting`,
                description: `Toast shown when saving browser use history approval mode fails`,
              }),
              {
                errorAnalytics: {
                  toastId: `settings.browserUse.historyApproval.saveError`,
                },
              },
            );
          }
      }),
      (t[24] = E),
      (t[25] = p),
      (t[26] = f),
      (t[27] = I),
      (t[28] = A),
      (t[29] = o),
      (t[30] = s),
      (t[31] = u),
      (t[32] = i),
      (t[33] = L))
    : (L = t[33]);
  let ce = L,
    R;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, Z.jsx)(`span`, {
        className: `inline-flex items-center gap-2`,
        children: (0, Z.jsx)(g, {
          id: `settings.browserUse.historyApproval.label`,
          defaultMessage: `History`,
          description: `Label for browser use history approval mode setting`,
        }),
      })),
      (t[34] = R))
    : (R = t[34]);
  let z;
  t[35] !== r || t[36] !== O
    ? ((z = O
        ? (0, Z.jsx)(g, {
            id: `settings.browserUse.historyApproval.managedDescription`,
            defaultMessage: `History access is disabled by your organization`,
            description: `Explanation that an enterprise policy disables browser history access`,
          })
        : r),
      (t[35] = r),
      (t[36] = O),
      (t[37] = z))
    : (z = t[37]);
  let B = oe || y || I || !E,
    fe = oe || y || I || !E,
    V;
  t[38] === O
    ? (V = t[39])
    : ((V = O ? (0, Z.jsx)(le, { className: `text-secondary` }) : null),
      (t[38] = O),
      (t[39] = V));
  let pe = ae?.label,
    H;
  t[40] === pe
    ? (H = t[41])
    : ((H = (0, Z.jsx)(`span`, { className: `truncate`, children: pe })),
      (t[40] = pe),
      (t[41] = H));
  let U;
  t[42] !== fe || t[43] !== V || t[44] !== H
    ? ((U = (0, Z.jsxs)(xe, {
        className: `w-[152px]`,
        disabled: fe,
        children: [V, H],
      })),
      (t[42] = fe),
      (t[43] = V),
      (t[44] = H),
      (t[45] = U))
    : (U = t[45]);
  let W;
  t[46] !== P || t[47] !== ce || t[48] !== E || t[49] !== I || t[50] !== A
    ? ((W = (0, Z.jsx)(`div`, {
        className: `flex flex-col`,
        children: re.map((e) => {
          let t = e.id === P;
          return (0, Z.jsx)(
            te.Item,
            {
              allowWrap: !0,
              disabled:
                I || (!E && e.id !== `disabled`) || (e.id === `neverAsk` && !A),
              rightIconAsset: t ? m : void 0,
              onSelect: () => {
                ce(e.id);
              },
              children: (0, Z.jsxs)(`div`, {
                className: `flex min-w-0 flex-col gap-0.5`,
                children: [
                  (0, Z.jsx)(`span`, {
                    className: `truncate`,
                    children: e.label,
                  }),
                  (0, Z.jsx)(`span`, {
                    className: `truncate text-sm text-secondary`,
                    children: e.description,
                  }),
                ],
              }),
            },
            e.id,
          );
        }),
      })),
      (t[46] = P),
      (t[47] = ce),
      (t[48] = E),
      (t[49] = I),
      (t[50] = A),
      (t[51] = W))
    : (W = t[51]);
  let G;
  t[52] !== B || t[53] !== U || t[54] !== W
    ? ((G = (0, Z.jsx)(de, {
        contentWidth: `menuWide`,
        align: `end`,
        disabled: B,
        triggerButton: U,
        children: W,
      })),
      (t[52] = B),
      (t[53] = U),
      (t[54] = W),
      (t[55] = G))
    : (G = t[55]);
  let K;
  t[56] !== O || t[57] !== G
    ? ((K = (0, Z.jsx)(rt, { managed: O, children: G })),
      (t[56] = O),
      (t[57] = G),
      (t[58] = K))
    : (K = t[58]);
  let q;
  return (
    t[59] !== z || t[60] !== K
      ? ((q = (0, Z.jsx)(v, { label: R, description: z, control: K })),
        (t[59] = z),
        (t[60] = K),
        (t[61] = q))
      : (q = t[61]),
    q
  );
}
var St, Z;
function Ct() {
  return (Ct = e(() => {
    ((St = V()),
      _(),
      F(),
      Xe(),
      y(),
      B(),
      W(),
      D(),
      G(),
      l(),
      Je(),
      lt(),
      mt(),
      nt(),
      at(),
      _t(),
      Ae(),
      Te(),
      i(),
      be(),
      r(),
      (Z = P()));
  }))();
}
function wt(e) {
  let t = (0, Tt.c)(18),
    {
      backend: n,
      browserUseEnabled: r,
      showHistory: i,
      showWebMcp: a,
      siteSettingsRow: o,
    } = e,
    s = r === void 0 || r,
    c = i === void 0 || i,
    l = a !== void 0 && a,
    { selectedHostId: u } = ve(),
    d = N(Ze, u);
  if (d === `loading`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(He, {
            children: (0, Q.jsx)(g, {
              id: `settings.browserUse.config.loading`,
              defaultMessage: `Loading browser settings…`,
              description: `Loading status while reading user browser configuration`,
            }),
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (d === `error`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(he, {
            layout: `settings-row`,
            children: (0, Q.jsx)(g, {
              id: `settings.browserUse.config.loadError`,
              defaultMessage: `Unable to load browser settings`,
              description: `Error shown instead of editable browser permissions when user configuration cannot be loaded`,
            }),
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  if (d === `supported`) {
    let e;
    return (
      t[2] !== n || t[3] !== s || t[4] !== c || t[5] !== l || t[6] !== o
        ? ((e = (0, Q.jsx)(vt, {
            backend: n,
            browserUseEnabled: s,
            showHistory: c,
            showWebMcp: l,
            siteSettingsRow: o,
          })),
          (t[2] = n),
          (t[3] = s),
          (t[4] = c),
          (t[5] = l),
          (t[6] = o),
          (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  let f;
  t[8] !== n || t[9] !== s || t[10] !== l || t[11] !== o
    ? ((f =
        o != null || (s && l)
          ? (0, Q.jsxs)(J, {
              children: [
                (0, Q.jsx)(J.Header, {
                  title:
                    n === `chrome`
                      ? (0, Q.jsx)(g, {
                          id: `settings.computerUse.chrome.permissions.title`,
                          defaultMessage: `Permissions`,
                          description: `Title for Chromium browser permissions settings section`,
                        })
                      : (0, Q.jsx)(g, {
                          id: `settings.browserUse.permissions.title`,
                          defaultMessage: `Permissions`,
                          description: `Title for browser use permissions settings section`,
                        }),
                }),
                (0, Q.jsx)(J.Content, {
                  children: (0, Q.jsxs)(E, {
                    children: [
                      o,
                      s && l ? (0, Q.jsx)(ht, { backend: n }) : null,
                    ],
                  }),
                }),
              ],
            })
          : null),
      (t[8] = n),
      (t[9] = s),
      (t[10] = l),
      (t[11] = o),
      (t[12] = f))
    : (f = t[12]);
  let p;
  t[13] === s
    ? (p = t[14])
    : ((p = s ? (0, Q.jsx)(ot, {}) : null), (t[13] = s), (t[14] = p));
  let m;
  return (
    t[15] !== f || t[16] !== p
      ? ((m = (0, Q.jsxs)(Q.Fragment, { children: [f, p] })),
        (t[15] = f),
        (t[16] = p),
        (t[17] = m))
      : (m = t[17]),
    m
  );
}
var Tt, Q;
function Et() {
  return (Et = e(() => {
    ((Tt = V()),
      F(),
      y(),
      Ne(),
      Je(),
      lt(),
      Ct(),
      _t(),
      Ae(),
      Te(),
      Ve(),
      r(),
      (Q = P()));
  }))();
}
function Dt(e) {
  let t = (0, Nt.c)(35),
    {
      emptyStateTitle: n,
      installButtonLabel: r,
      items: i,
      pluginsQuery: a,
      selectedHostId: s,
      unavailableItems: c,
    } = e,
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = c === void 0 ? [] : c), (t[0] = c), (t[1] = l));
  let u = l,
    m = L(),
    { installPlugin: _, status: y } = Ee(),
    b;
  t[2] === s ? (b = t[3]) : ((b = { hostId: s }), (t[2] = s), (t[3] = b));
  let { pendingPluginId: x, setPluginEnabled: S } = ye(b),
    C;
  t[4] === s ? (C = t[5]) : ((C = { hostId: s }), (t[4] = s), (t[5] = C));
  let { pendingUninstallPluginId: w, uninstallPlugin: T } = we(C),
    D = y?.hostId === s ? y.pluginId : null,
    O = x ?? D ?? w,
    k = i.length + u.length;
  if (a.isLoading && k === 0) {
    let e;
    return (
      t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(E, {
            children: (0, $.jsx)(He, {
              children: (0, $.jsx)(g, {
                id: `settings.plugins.controls.loading`,
                defaultMessage: `Loading plugins…`,
                description: `Loading state for plugin controls in settings`,
              }),
            }),
          })),
          (t[6] = e))
        : (e = t[6]),
      e
    );
  }
  if (a.errorMessage != null) {
    let e;
    return (
      t[7] === a
        ? (e = t[8])
        : ((e = (0, $.jsx)(E, {
            children:
              a.retry == null
                ? (0, $.jsx)(he, {
                    layout: `settings-row`,
                    children: a.errorMessage,
                  })
                : (0, $.jsx)(v, {
                    control: (0, $.jsx)(p, {
                      color: `secondary`,
                      size: `toolbar`,
                      onClick: () => void a.retry?.(),
                      children: (0, $.jsx)(g, {
                        id: `settings.plugins.controls.retry`,
                        defaultMessage: `Retry`,
                        description: `Button to retry loading plugin settings after a request fails`,
                      }),
                    }),
                    label: (0, $.jsx)(`span`, {
                      role: `alert`,
                      children: a.errorMessage,
                    }),
                  }),
          })),
          (t[7] = a),
          (t[8] = e)),
      e
    );
  }
  if (k === 0) {
    let e;
    return (
      t[9] === n
        ? (e = t[10])
        : ((e = (0, $.jsx)(E, {
            children: (0, $.jsx)(he, { layout: `settings-row`, children: n }),
          })),
          (t[9] = n),
          (t[10] = e)),
      e
    );
  }
  let j;
  if (
    t[11] !== r ||
    t[12] !== _ ||
    t[13] !== i ||
    t[14] !== m ||
    t[15] !== O ||
    t[16] !== a.reload ||
    t[17] !== s ||
    t[18] !== S ||
    t[19] !== T
  ) {
    let e;
    (t[21] !== r ||
    t[22] !== _ ||
    t[23] !== m ||
    t[24] !== O ||
    t[25] !== a.reload ||
    t[26] !== s ||
    t[27] !== S ||
    t[28] !== T
      ? ((e = (e) =>
          e.kind === `disclosure`
            ? (0, $.jsx)(
                `button`,
                {
                  "aria-expanded": e.expanded,
                  className: `group w-full cursor-interaction text-start focus-within:bg-primary-ghost-hover hover:bg-primary-ghost-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring`,
                  onClick: e.onToggleExpanded,
                  type: `button`,
                  children: (0, $.jsx)(v, {
                    className: `min-h-[60px]`,
                    control: (0, $.jsx)(d, {
                      className: o(
                        `text-secondary`,
                        e.expanded && `rotate-180`,
                      ),
                      asset: h,
                      "aria-hidden": !1,
                    }),
                    description: e.description,
                    icon: (0, $.jsx)(`span`, {
                      className: `flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-default bg-transparent`,
                      children:
                        e.icon ??
                        (0, $.jsx)(d, {
                          className: `text-secondary`,
                          "aria-hidden": !1,
                          asset: f,
                        }),
                    }),
                    label: e.title,
                  }),
                },
                e.id,
              )
            : e.kind === `unavailable`
              ? (0, $.jsx)(kt, { item: e }, e.id)
              : e.kind === `app`
                ? (0, $.jsx)(
                    v,
                    {
                      className: `min-h-[60px]`,
                      control:
                        e.action == null && e.showEnableToggle === !1
                          ? null
                          : (0, $.jsxs)(`div`, {
                              className: `flex shrink-0 items-center gap-2`,
                              children: [
                                e.action,
                                e.showEnableToggle === !1
                                  ? null
                                  : (0, $.jsx)(A, {
                                      tooltipContent: e.toggleTooltip,
                                      children: (0, $.jsx)(z, {
                                        ariaLabel: e.toggleAriaLabel,
                                        checked: e.enabled,
                                        disabled: e.isPending === !0,
                                        onChange: e.onToggleEnabled,
                                      }),
                                    }),
                              ],
                            }),
                      description: e.description,
                      icon: (0, $.jsx)(`span`, {
                        className: `flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-default bg-transparent`,
                        children:
                          e.icon ??
                          (0, $.jsx)(d, {
                            className: `text-secondary`,
                            "aria-hidden": !1,
                            asset: f,
                          }),
                      }),
                      label: e.title,
                    },
                    e.id,
                  )
                : (0, $.jsx)(
                    Mt,
                    {
                      installButtonLabel: r,
                      isPending: O === e.plugin.plugin.id,
                      item: e,
                      onInstallPlugin: (t) => {
                        _(t, {
                          browserFamily: e.browserFamily,
                          hostId: s,
                          marketplaceAnalytics: ze.settings,
                          onSuccess: a.reload,
                        });
                      },
                      onOpenPluginDetails: (e) => {
                        m(De(e, { hostId: s, breadcrumb: `settings` }));
                      },
                      onToggleInstalledPluginEnabled: (t, n) => {
                        S({
                          pluginId: t.plugin.id,
                          pluginDisplayName: e.displayName ?? ge(t),
                          enabled: n,
                        });
                      },
                      onUninstallPlugin: (e) => {
                        T({
                          marketplaceName: e.marketplaceName,
                          pluginDisplayName: ge(e),
                          pluginId: e.plugin.id,
                          pluginName: e.plugin.name,
                          requestPluginId: re(e),
                        });
                      },
                    },
                    e.id ?? e.plugin.plugin.id,
                  )),
        (t[21] = r),
        (t[22] = _),
        (t[23] = m),
        (t[24] = O),
        (t[25] = a.reload),
        (t[26] = s),
        (t[27] = S),
        (t[28] = T),
        (t[29] = e))
      : (e = t[29]),
      (j = i.map(e)),
      (t[11] = r),
      (t[12] = _),
      (t[13] = i),
      (t[14] = m),
      (t[15] = O),
      (t[16] = a.reload),
      (t[17] = s),
      (t[18] = S),
      (t[19] = T),
      (t[20] = j));
  } else j = t[20];
  let M;
  t[30] === u ? (M = t[31]) : ((M = u.map(Ot)), (t[30] = u), (t[31] = M));
  let N;
  return (
    t[32] !== j || t[33] !== M
      ? ((N = (0, $.jsx)($.Fragment, {
          children: (0, $.jsxs)(E, { children: [j, M] }),
        })),
        (t[32] = j),
        (t[33] = M),
        (t[34] = N))
      : (N = t[34]),
    N
  );
}
function Ot(e) {
  return (0, $.jsx)(kt, { item: e }, e.id);
}
function kt(e) {
  let t = (0, Nt.c)(8),
    { item: n } = e,
    r;
  t[0] === n.icon
    ? (r = t[1])
    : ((r =
        n.icon ??
        (0, $.jsx)(d, {
          className: `text-secondary`,
          "aria-hidden": !1,
          asset: f,
        })),
      (t[0] = n.icon),
      (t[1] = r));
  let i;
  t[2] === r
    ? (i = t[3])
    : ((i = (0, $.jsx)(`span`, {
        className: `flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-default bg-transparent`,
        children: r,
      })),
      (t[2] = r),
      (t[3] = i));
  let a;
  return (
    t[4] !== n.description || t[5] !== n.title || t[6] !== i
      ? ((a = (0, $.jsx)(v, {
          className: `min-h-[60px] opacity-60`,
          label: n.title,
          description: n.description,
          icon: i,
          control: At,
        })),
        (t[4] = n.description),
        (t[5] = n.title),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function At(e) {
  return (0, $.jsx)(z, { ...e, checked: !1, disabled: !0, onChange: jt });
}
function jt() {}
function Mt(e) {
  let n = (0, Nt.c)(41),
    {
      installButtonLabel: r,
      isPending: i,
      item: a,
      onInstallPlugin: c,
      onOpenPluginDetails: l,
      onToggleInstalledPluginEnabled: u,
      onUninstallPlugin: d,
    } = e,
    f = w(),
    m,
    h,
    _,
    v,
    y;
  if (
    n[0] !== r ||
    n[1] !== f ||
    n[2] !== i ||
    n[3] !== a ||
    n[4] !== c ||
    n[5] !== l ||
    n[6] !== u ||
    n[7] !== d
  ) {
    let e = a.displayName ?? ge(a.plugin),
      b = a.plugin.plugin.installed,
      x = !Le(a.plugin.plugin.id);
    v = `group flex min-h-[60px] items-center gap-3 px-4 py-3 text-sm hover:bg-text/5 max-sm:flex-wrap`;
    let S;
    n[13] !== a.plugin || n[14] !== l
      ? ((S = () => {
          l(a.plugin);
        }),
        (n[13] = a.plugin),
        (n[14] = l),
        (n[15] = S))
      : (S = n[15]);
    let C = a.showIconBorder === !1 ? `border-0` : `border border-default`,
      w;
    n[16] === C
      ? (w = n[17])
      : ((w = o(
          `flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-transparent`,
          C,
        )),
        (n[16] = C),
        (n[17] = w));
    let T =
        a.icon ??
        (0, $.jsx)(Ce, {
          alt: e,
          className: `h-full w-full object-contain`,
          logoDarkUrl: a.plugin.logoDarkPath,
          logoUrl: a.plugin.logoPath,
          fallback: (0, $.jsx)(R, { className: `icon-md text-secondary` }),
        }),
      E;
    n[18] !== w || n[19] !== T
      ? ((E = (0, $.jsx)(`span`, { className: w, children: T })),
        (n[18] = w),
        (n[19] = T),
        (n[20] = E))
      : (E = n[20]);
    let D;
    n[21] === a.title
      ? (D = n[22])
      : ((D = (0, $.jsx)(`div`, {
          className: `min-w-0 truncate text-sm font-medium text-default`,
          children: a.title,
        })),
        (n[21] = a.title),
        (n[22] = D));
    let O;
    n[23] !== a.description || n[24] !== a.descriptionIndicator
      ? ((O =
          a.description == null
            ? null
            : (0, $.jsx)(`div`, {
                className: `min-w-0 truncate text-xs leading-4 text-secondary`,
                children:
                  a.descriptionIndicator == null
                    ? a.description
                    : (0, $.jsxs)(`span`, {
                        className: `inline-flex max-w-full items-center gap-2`,
                        children: [
                          (0, $.jsx)(`span`, {
                            className: o(
                              `h-2 w-2 shrink-0 rounded-full`,
                              a.descriptionIndicator === `success`
                                ? `bg-[var(--app-color-icon-success)]`
                                : `bg-[var(--app-color-icon-error)]`,
                            ),
                          }),
                          (0, $.jsx)(`span`, {
                            className: `min-w-0 truncate`,
                            children: a.description,
                          }),
                        ],
                      }),
              })),
        (n[23] = a.description),
        (n[24] = a.descriptionIndicator),
        (n[25] = O))
      : (O = n[25]);
    let k;
    (n[26] !== D || n[27] !== O
      ? ((k = (0, $.jsxs)(`div`, {
          className: `flex min-w-0 flex-1 flex-col gap-0.5`,
          children: [D, O],
        })),
        (n[26] = D),
        (n[27] = O),
        (n[28] = k))
      : (k = n[28]),
      n[29] !== E || n[30] !== k || n[31] !== S
        ? ((y = (0, $.jsxs)(`button`, {
            className: `flex min-w-0 flex-1 cursor-interaction appearance-none items-center gap-3 border-0 bg-transparent p-0 text-start text-inherit [font:inherit] focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
            type: `button`,
            onClick: S,
            children: [E, k],
          })),
          (n[29] = E),
          (n[30] = k),
          (n[31] = S),
          (n[32] = y))
        : (y = n[32]),
      (m = `flex shrink-0 items-center gap-2`),
      (h = a.action),
      (_ = b
        ? (0, $.jsxs)($.Fragment, {
            children: [
              a.showManageActions === !0 && (x || a.onTryInChat != null)
                ? (0, $.jsx)(`div`, {
                    className: `invisible opacity-0 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100`,
                    children: (0, $.jsxs)(de, {
                      align: `end`,
                      contentWidth: `sm`,
                      triggerButton: (0, $.jsx)(t, {
                        label: f.formatMessage({
                          id: `settings.pluginControls.moreActions`,
                          defaultMessage: `More actions`,
                          description: `Aria label for the more actions menu in settings plugin controls`,
                        }),
                      }),
                      children: [
                        a.onTryInChat == null
                          ? null
                          : (0, $.jsx)(te.Item, {
                              leftIconAsset: s,
                              onSelect: () => {
                                a.onTryInChat?.(a.plugin);
                              },
                              children: (0, $.jsx)(g, {
                                id: `settings.pluginControls.tryItNow`,
                                defaultMessage: `Try now`,
                                description: `Menu item label for trying a plugin in task from settings`,
                              }),
                            }),
                        x
                          ? (0, $.jsx)(te.Item, {
                              leftIconAsset: K,
                              className: `!text-danger`,
                              leftIconClassName: `text-danger`,
                              disabled: i,
                              onSelect: () => {
                                d(a.plugin);
                              },
                              children: (0, $.jsx)(g, {
                                id: `settings.pluginControls.delete`,
                                defaultMessage: `Delete`,
                                description: `Menu item label for deleting a plugin from settings`,
                              }),
                            })
                          : null,
                      ],
                    }),
                  })
                : null,
              a.showEnableToggle === !1
                ? null
                : (0, $.jsx)(A, {
                    tooltipContent: a.plugin.plugin.enabled
                      ? (0, $.jsx)(g, {
                          id: `settings.pluginControls.disableToggleTooltip`,
                          defaultMessage: `Disable {pluginName}`,
                          description: `Tooltip label for disabling a plugin from settings`,
                          values: { pluginName: e },
                        })
                      : (0, $.jsx)(g, {
                          id: `settings.pluginControls.enableToggleTooltip`,
                          defaultMessage: `Enable {pluginName}`,
                          description: `Tooltip label for enabling a plugin from settings`,
                          values: { pluginName: e },
                        }),
                    children: (0, $.jsx)(z, {
                      checked: a.plugin.plugin.enabled,
                      disabled: i,
                      ariaLabel: f.formatMessage(
                        {
                          id: `settings.pluginControls.toggleAria`,
                          defaultMessage: `Toggle {pluginName}`,
                          description: `Accessible label for toggling a plugin from settings`,
                        },
                        { pluginName: e },
                      ),
                      onChange: (e) => {
                        u(a.plugin, e);
                      },
                    }),
                  }),
            ],
          })
        : (0, $.jsx)(A, {
            tooltipContent: (0, $.jsx)(g, {
              id: `settings.pluginControls.installTooltip`,
              defaultMessage: `Install {pluginName}`,
              description: `Tooltip label for installing a plugin from settings`,
              values: { pluginName: e },
            }),
            children: (0, $.jsx)(`div`, {
              children: (0, $.jsx)(p, {
                "aria-label": f.formatMessage(
                  {
                    id: `settings.pluginControls.installTooltip`,
                    defaultMessage: `Install {pluginName}`,
                    description: `Tooltip label for installing a plugin from settings`,
                  },
                  { pluginName: e },
                ),
                color: `secondary`,
                disabled: i,
                loading: i,
                onClick: () => {
                  c(a.plugin);
                },
                size: `toolbar`,
                children: r,
              }),
            }),
          })),
      (n[0] = r),
      (n[1] = f),
      (n[2] = i),
      (n[3] = a),
      (n[4] = c),
      (n[5] = l),
      (n[6] = u),
      (n[7] = d),
      (n[8] = m),
      (n[9] = h),
      (n[10] = _),
      (n[11] = v),
      (n[12] = y));
  } else ((m = n[8]), (h = n[9]), (_ = n[10]), (v = n[11]), (y = n[12]));
  let b;
  n[33] !== m || n[34] !== h || n[35] !== _
    ? ((b = (0, $.jsxs)(`div`, { className: m, children: [h, _] })),
      (n[33] = m),
      (n[34] = h),
      (n[35] = _),
      (n[36] = b))
    : (b = n[36]);
  let x;
  return (
    n[37] !== v || n[38] !== y || n[39] !== b
      ? ((x = (0, $.jsxs)(`div`, { className: v, children: [y, b] })),
        (n[37] = v),
        (n[38] = y),
        (n[39] = b),
        (n[40] = x))
      : (x = n[40]),
    x
  );
}
var Nt, $;
function Pt() {
  return (Pt = e(() => {
    ((Nt = V()),
      k(),
      b(),
      c(),
      T(),
      O(),
      Fe(),
      y(),
      j(),
      Ie(),
      x(),
      B(),
      C(),
      Ne(),
      ce(),
      ae(),
      S(),
      pe(),
      Re(),
      Be(),
      Se(),
      Me(),
      _e(),
      Ve(),
      i(),
      r(),
      ($ = P()));
  }))();
}
function Ft(e, t, r) {
  let i = e.filter(
      (e) => e.plugin.name === t || e.plugin.id.split(`@`)[0] === t,
    ),
    a = I(n());
  return (
    (a == null ? void 0 : i.find((e) => e.marketplaceName === a)) ??
    i.find((e) => H(e.marketplaceName)) ??
    i.find((e) => e.marketplaceName === `openai-curated`) ??
    i.find((e) => je(r, e.marketplacePath)) ??
    null
  );
}
function It() {
  return (It = e(() => {
    (U(), Pe());
  }))();
}
export { wt as a, Pt as i, Ft as n, Et as o, Dt as r, It as t };
//# sourceMappingURL=settings-plugin-selection-d8761f631a53.js.map
