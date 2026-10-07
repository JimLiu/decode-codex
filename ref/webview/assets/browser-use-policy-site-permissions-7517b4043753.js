import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Awt as n,
  BT as r,
  Bdn as i,
  ET as a,
  Ein as o,
  Ey as s,
  GJt as c,
  GS as l,
  Hcn as u,
  Hdn as d,
  KJt as f,
  KS as p,
  Kx as m,
  LE as h,
  ME as g,
  Mst as _,
  Mwt as v,
  Nin as y,
  Nst as b,
  Nwt as x,
  Oin as S,
  PE as C,
  Q3 as w,
  QT as T,
  RE as E,
  Rdn as D,
  Rin as O,
  Rrt as k,
  TT as A,
  Ty as j,
  UPt as M,
  US as N,
  Ucn as P,
  Ux as F,
  WS as I,
  XT as L,
  YPt as R,
  YS as z,
  ZS as B,
  _7t as V,
  c6 as H,
  cC as U,
  cfn as W,
  d6 as G,
  dwt as K,
  eC as q,
  eln as J,
  f7t as ee,
  fTt as te,
  jTt as ne,
  jdn as re,
  k5 as ie,
  kwt as ae,
  m7t as oe,
  oC as se,
  pC as ce,
  sfn as Y,
  tC as le,
  udn as ue,
  vtt as X,
  vwt as de,
  y7t as fe,
  yTt as pe,
  zT as me,
  zrt as he,
  zwt as ge,
} from "./app-shared-122c56612a72.js";
import {
  $d as _e,
  D3 as ve,
  GD as ye,
  HD as be,
  T3 as xe,
  XS as Se,
  Yln as Ce,
  ZS as we,
  ef as Te,
  qln as Ee,
} from "./app-initial-69cd8dbddec5.js";
import { Jm as De, qm as Oe } from "./app-primary-1a9a7a89414a.js";
import { n as ke, t as Ae } from "./settings-loading-row-6008cab4f8c4.js";
import {
  D as je,
  E as Me,
  S as Ne,
  T as Pe,
  b as Fe,
  c as Ie,
  d as Le,
  g as Re,
  h as ze,
  i as Be,
  m as Ve,
  o as He,
  p as Ue,
  t as We,
  v as Ge,
  w as Ke,
  x as qe,
  y as Je,
} from "./browser-use-origin-state-queries-fc6e12c3e80b.js";
import { t as Ye } from "./assert-never-a6e685100dc6.js";
function Xe(e) {
  let t = (0, Qe.c)(8),
    { children: n, managed: r } = e,
    i = O();
  if (!r) {
    let e;
    return (
      t[0] === n
        ? (e = t[1])
        : ((e = (0, $e.jsx)($e.Fragment, { children: n })),
          (t[0] = n),
          (t[1] = e)),
      e
    );
  }
  let a;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $e.jsx)(Ze, {})), (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === i ? (o = t[4]) : ((o = i.formatMessage(et)), (t[3] = i), (t[4] = o));
  let s;
  return (
    t[5] !== n || t[6] !== o
      ? ((s = (0, $e.jsx)(L, {
          tooltipContent: a,
          children: (0, $e.jsx)(`span`, {
            "aria-disabled": `true`,
            "aria-label": o,
            className: `inline-flex`,
            role: `button`,
            tabIndex: 0,
            children: n,
          }),
        })),
        (t[5] = n),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function Ze(e) {
  let t = (0, Qe.c)(1),
    n;
  return (
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $e.jsx)(y, { ...et })), (t[0] = n))
      : (n = t[0]),
    n
  );
}
var Qe, $e, et;
function tt() {
  return (tt = e(() => {
    ((Qe = Y()),
      S(),
      T(),
      ($e = J()),
      (et = o({
        id: `settings.browserUse.managed.explanation`,
        defaultMessage: `Managed by your enterprise admin`,
        description: `Tooltip explaining that a Browser Use setting is controlled by an enterprise administrator`,
      })));
  }))();
}
var nt, rt, it;
function at() {
  return (at = e(() => {
    ((nt = `_table_1ijnk_2`),
      (rt = `_cellContent_1ijnk_2`),
      (it = { table: nt, cellContent: rt }));
  }))();
}
function ot(e) {
  let t = (0, ut.c)(44),
    { children: n, defaultRow: i, resources: o } = e,
    s = O(),
    [c, l] = m(),
    u = (0, dt.useRef)(null),
    d = (0, dt.useRef)(null),
    f = (0, dt.useRef)(0),
    p = r(),
    [h, _] = (0, dt.useState)(0),
    v = l == null ? 3 : Math.max(1, Math.min(3, Math.floor((l - 248) / 168))),
    b = Math.max(0, o.length - v),
    x = Math.min(h, b),
    S = Math.min(v, o.length),
    C = `calc(var(--spacing) * ${v === 1 ? 24 : 48})`,
    w;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = function (e) {
        d.current !== e &&
          (d.current != null && (d.current.style.scrollSnapType = `none`),
          (e.style.scrollSnapType = `x mandatory`),
          (d.current = e));
      }),
      (t[0] = w))
    : (w = t[0]);
  let T = w,
    E;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = function (e) {
        if (!(e.target instanceof Element)) return;
        let t = e.target.closest(`thead > tr, tbody`);
        t instanceof HTMLElement && e.currentTarget.contains(t) && T(t);
      }),
      (t[1] = E))
    : (E = t[1]);
  let D = E,
    k;
  t[2] === b
    ? (k = t[3])
    : ((k = function (e) {
        let t = e.target;
        if (
          !(t instanceof HTMLElement) ||
          !t.matches(`thead > tr, tbody`) ||
          t.scrollLeft === f.current
        )
          return;
        (T(t), (f.current = t.scrollLeft));
        for (let n of e.currentTarget.querySelectorAll(`thead > tr, tbody`))
          n !== t && (n.scrollLeft = t.scrollLeft);
        let n = t.scrollWidth - t.clientWidth;
        _(n === 0 ? 0 : Math.round((Math.abs(t.scrollLeft) / n) * b));
      }),
      (t[2] = b),
      (t[3] = k));
  let A = k,
    j;
  t[4] !== b || t[5] !== x || t[6] !== v || t[7] !== p
    ? ((j = function (e) {
        let t = u.current,
          n = t?.tHead?.rows[0];
        if (t == null || n == null) return;
        T(n);
        let r = Math.max(
          0,
          Math.min(
            b,
            (e === 1 ? Math.floor(x / v) + 1 : Math.ceil(x / v) - 1) * v,
          ),
        );
        n.scrollTo({
          left:
            ((n.scrollWidth - n.clientWidth) / b) *
            r *
            (getComputedStyle(n).direction === `rtl` ? -1 : 1),
          behavior: p ? `instant` : `smooth`,
        });
      }),
      (t[4] = b),
      (t[5] = x),
      (t[6] = v),
      (t[7] = p),
      (t[8] = j))
    : (j = t[8]);
  let M = j,
    N;
  t[9] === c ? (N = t[10]) : ((N = a(c, u)), (t[9] = c), (t[10] = N));
  let P = `${C} repeat(${o.length}, calc((100% - ${C} - calc(var(--spacing) * 14)) / ${S})) calc(var(--spacing) * 14)`,
    F = `${C} calc(var(--spacing) * 14)`,
    I;
  t[11] !== P || t[12] !== F
    ? ((I = { gridTemplateColumns: P, scrollPaddingInline: F }),
      (t[11] = P),
      (t[12] = F),
      (t[13] = I))
    : (I = t[13]);
  let L;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, Z.jsx)(`th`, {
        className: `px-3 py-3 text-start font-medium`,
        children: (0, Z.jsx)(y, {
          id: `settings.browserUse.sitePermissions.matrix.siteColumn`,
          defaultMessage: `Site or pattern`,
          description: `Column heading for a website origin or origin pattern in the browser permissions matrix`,
        }),
      })),
      (t[14] = L))
    : (L = t[14]);
  let R;
  t[15] === o ? (R = t[16]) : ((R = o.map(st)), (t[15] = o), (t[16] = R));
  let z;
  t[17] !== M || t[18] !== s || t[19] !== b || t[20] !== x
    ? ((z =
        b > 0
          ? (0, Z.jsxs)(`div`, {
              className: `flex items-center justify-end`,
              children: [
                (0, Z.jsx)(g, {
                  "aria-label": s.formatMessage({
                    id: `settings.browserUse.sitePermissions.previousColumns`,
                    defaultMessage: `Previous permissions`,
                    description: `Show the previous columns in the site permissions table`,
                  }),
                  color: `ghost`,
                  size: `iconCircleSm`,
                  disabled: x === 0,
                  onClick: () => M(-1),
                  children: (0, Z.jsx)(H, { className: `rtl:rotate-180` }),
                }),
                (0, Z.jsx)(g, {
                  "aria-label": s.formatMessage({
                    id: `settings.browserUse.sitePermissions.nextColumns`,
                    defaultMessage: `Next permissions`,
                    description: `Show the next columns in the site permissions table`,
                  }),
                  color: `ghost`,
                  size: `iconCircleSm`,
                  disabled: x === b,
                  onClick: () => M(1),
                  children: (0, Z.jsx)(G, { className: `rtl:rotate-180` }),
                }),
              ],
            })
          : null),
      (t[17] = M),
      (t[18] = s),
      (t[19] = b),
      (t[20] = x),
      (t[21] = z))
    : (z = t[21]);
  let B;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, Z.jsx)(`span`, {
        className: `sr-only`,
        children: (0, Z.jsx)(y, {
          id: `settings.browserUse.sitePermissions.matrix.actionsColumn`,
          defaultMessage: `Actions`,
          description: `Accessible heading for site permission row actions`,
        }),
      })),
      (t[22] = B))
    : (B = t[22]);
  let V;
  t[23] === z
    ? (V = t[24])
    : ((V = (0, Z.jsxs)(`th`, { className: `px-2 py-3`, children: [z, B] })),
      (t[23] = z),
      (t[24] = V));
  let U;
  t[25] !== R || t[26] !== V
    ? ((U = (0, Z.jsxs)(`tr`, {
        className: `text-secondary`,
        children: [L, R, V],
      })),
      (t[25] = R),
      (t[26] = V),
      (t[27] = U))
    : (U = t[27]);
  let W;
  t[28] !== i || t[29] !== o
    ? ((W = i(o)), (t[28] = i), (t[29] = o), (t[30] = W))
    : (W = t[30]);
  let K;
  t[31] !== U || t[32] !== W
    ? ((K = (0, Z.jsxs)(`thead`, {
        className: `sticky top-[calc(-1*var(--padding-panel))] z-10 bg-surface select-none`,
        children: [U, W],
      })),
      (t[31] = U),
      (t[32] = W),
      (t[33] = K))
    : (K = t[33]);
  let q;
  t[34] !== n || t[35] !== o
    ? ((q = n(o)), (t[34] = n), (t[35] = o), (t[36] = q))
    : (q = t[36]);
  let J;
  return (
    t[37] !== v ||
    t[38] !== A ||
    t[39] !== K ||
    t[40] !== q ||
    t[41] !== N ||
    t[42] !== I
      ? ((J = (0, Z.jsxs)(`table`, {
          ref: N,
          className: it.table,
          "data-page-size": v,
          onWheelCapture: D,
          onPointerDownCapture: D,
          onFocusCapture: D,
          onScrollCapture: A,
          style: I,
          children: [K, q],
        })),
        (t[37] = v),
        (t[38] = A),
        (t[39] = K),
        (t[40] = q),
        (t[41] = N),
        (t[42] = I),
        (t[43] = J))
      : (J = t[43]),
    J
  );
}
function st(e) {
  return (0, Z.jsx)(
    `th`,
    {
      id: `browser-use-site-permissions-column-${e}`,
      className: `px-2 py-3 text-start font-medium`,
      children: (0, Z.jsx)(ct, { children: (0, Z.jsx)(lt, { resource: e }) }),
    },
    e,
  );
}
function ct(e) {
  let t = (0, ut.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Z.jsx)(`div`, { className: it.cellContent, children: n })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function lt(e) {
  let t = (0, ut.c)(6),
    { resource: n } = e;
  if (n === `origin`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(y, {
            id: `settings.browserUse.sitePermissions.matrix.browsingColumn`,
            defaultMessage: `Browsing`,
            description: `Browsing column heading in the browser site permissions matrix`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n === `download`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(y, {
            id: `settings.browserUse.sitePermissions.matrix.downloadsColumn`,
            defaultMessage: `Downloads`,
            description: `Downloads column heading in the browser site permissions matrix`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  if (n === `upload`) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(y, {
            id: `settings.browserUse.sitePermissions.matrix.uploadsColumn`,
            defaultMessage: `Uploads`,
            description: `Uploads column heading in the browser site permissions matrix`,
          })),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  if (n === `fullCdp`) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(y, {
            id: `settings.browserUse.sitePermissions.cdpAccess`,
            defaultMessage: `Debug / CDP`,
            description: `Chrome DevTools Protocol column heading in the browser site permissions matrix`,
          })),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  let r;
  return (t[4] === n ? (r = t[5]) : ((r = Ye(n)), (t[4] = n), (t[5] = r)), r);
}
var ut, dt, Z;
function ft() {
  return (ft = e(() => {
    ((ut = Y()), (dt = W()), S(), C(), X(), me(), F(), A(), at(), (Z = J()));
  }))();
}
function pt(e) {
  let t = (0, ht.c)(32),
    {
      browserClientAllowed: n,
      disabled: r,
      enterprisePolicy: i,
      onChange: a,
      onApprovalModeChange: o,
      originsConfig: s,
      userConfig: l,
      visibleResources: u,
    } = e,
    d = r !== void 0 && r,
    f = oe(c),
    p;
  t[0] !== s.approvalMode ||
  t[1] !== s.downloadApprovalMode ||
  t[2] !== s.uploadApprovalMode
    ? ((p = {
        origin: s.approvalMode,
        download: s.downloadApprovalMode,
        upload: s.uploadApprovalMode,
      }),
      (t[0] = s.approvalMode),
      (t[1] = s.downloadApprovalMode),
      (t[2] = s.uploadApprovalMode),
      (t[3] = p))
    : (p = t[3]);
  let m = p,
    h;
  t[4] === i
    ? (h = t[5])
    : ((h = je(i) && Me(i, `persistentApproval`)), (t[4] = i), (t[5] = h));
  let g = h,
    _;
  t[6] !== m || t[7] !== o || t[8] !== a || t[9] !== f
    ? ((_ = (e, t, n) => {
        if (t === m[e]) {
          n || a?.({ capability: e, enabled: !0 });
          return;
        }
        let r = !n && a != null;
        (async () => {
          try {
            (await o(e, t), r && a({ capability: e, enabled: !0 }));
          } catch {
            f.get(R).danger(
              (0, Q.jsx)(y, {
                id: `settings.browserUse.approval.saveError`,
                defaultMessage: `Unable to save approval setting`,
                description: `Toast shown when saving a browser use approval mode fails`,
              }),
              {
                errorAnalytics: {
                  toastId: `settings.browserUse.approval.saveError`,
                },
              },
            );
          }
        })();
      }),
      (t[6] = m),
      (t[7] = o),
      (t[8] = a),
      (t[9] = f),
      (t[10] = _))
    : (_ = t[10]);
  let v = _,
    b;
  if (
    t[11] !== m ||
    t[12] !== n ||
    t[13] !== d ||
    t[14] !== i ||
    t[15] !== v ||
    t[16] !== a ||
    t[17] !== g ||
    t[18] !== l?.default_origin_policy ||
    t[19] !== u
  ) {
    let e;
    (t[21] !== m ||
    t[22] !== n ||
    t[23] !== d ||
    t[24] !== i ||
    t[25] !== v ||
    t[26] !== a ||
    t[27] !== g ||
    t[28] !== l?.default_origin_policy
      ? ((e = (e) => {
          let t = n && Me(i, e),
            r = Re(l?.default_origin_policy, e) !== `deny`,
            o = t && r,
            s = e !== `fullCdp`,
            c =
              (e === `fullCdp` ? void 0 : m[e]) === `neverAsk` && g
                ? `neverAsk`
                : `alwaysAsk`;
          return (0, Q.jsx)(
            `td`,
            {
              "aria-labelledby": `browser-use-site-permissions-default browser-use-site-permissions-column-${e}`,
              className: `px-2 py-3`,
              children: (0, Q.jsx)(ct, {
                children: (0, Q.jsx)(Xe, {
                  managed: !t,
                  children: (0, Q.jsxs)(se, {
                    align: `end`,
                    disabled: d || !t,
                    triggerButton: (0, Q.jsxs)(be, {
                      "aria-labelledby": `browser-use-site-permissions-default browser-use-site-permissions-column-${e}`,
                      disabled: d || !t,
                      children: [
                        t
                          ? null
                          : (0, Q.jsx)(ie, { className: `text-secondary` }),
                        (0, Q.jsx)(`span`, {
                          className: `truncate`,
                          children: (0, Q.jsx)(mt, {
                            allowed: o,
                            approvalMode: s ? c : void 0,
                          }),
                        }),
                      ],
                    }),
                    children: [
                      (0, Q.jsx)(U.Item, {
                        RightIcon: o && (!s || c === `alwaysAsk`) ? w : void 0,
                        onSelect: () => {
                          if (e === `fullCdp`) {
                            a?.({ capability: e, enabled: !0 });
                            return;
                          }
                          v(e, `alwaysAsk`, r);
                        },
                        children: (0, Q.jsx)(mt, {
                          allowed: !0,
                          approvalMode: s ? `alwaysAsk` : void 0,
                        }),
                      }),
                      s
                        ? (0, Q.jsx)(U.Item, {
                            RightIcon: o && c === `neverAsk` ? w : void 0,
                            disabled: !g,
                            tooltipText: g ? void 0 : (0, Q.jsx)(Ze, {}),
                            onSelect: () => {
                              g && v(e, `neverAsk`, r);
                            },
                            children: (0, Q.jsx)(mt, {
                              allowed: !0,
                              approvalMode: `neverAsk`,
                            }),
                          })
                        : null,
                      a == null
                        ? null
                        : (0, Q.jsx)(U.Item, {
                            RightIcon: o ? void 0 : w,
                            onSelect: () => {
                              a({ capability: e, enabled: !1 });
                            },
                            children: (0, Q.jsx)(mt, { allowed: !1 }),
                          }),
                    ],
                  }),
                }),
              }),
            },
            e,
          );
        }),
        (t[21] = m),
        (t[22] = n),
        (t[23] = d),
        (t[24] = i),
        (t[25] = v),
        (t[26] = a),
        (t[27] = g),
        (t[28] = l?.default_origin_policy),
        (t[29] = e))
      : (e = t[29]),
      (b = u.map(e)),
      (t[11] = m),
      (t[12] = n),
      (t[13] = d),
      (t[14] = i),
      (t[15] = v),
      (t[16] = a),
      (t[17] = g),
      (t[18] = l?.default_origin_policy),
      (t[19] = u),
      (t[20] = b));
  } else b = t[20];
  let x;
  return (
    t[30] === b
      ? (x = t[31])
      : ((x = (0, Q.jsx)(Q.Fragment, { children: b })),
        (t[30] = b),
        (t[31] = x)),
    x
  );
}
function mt(e) {
  let t = (0, ht.c)(4),
    { allowed: n, approvalMode: r } = e;
  if (!n) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(y, {
            id: `settings.browserUse.sitePermissions.defaultValue.denied`,
            defaultMessage: `Block`,
            description: `Blocked default value for a browser site permission`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (r === `alwaysAsk`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(y, {
            id: `settings.browserUse.sitePermissions.defaultValue.approvalRequired`,
            defaultMessage: `Requires approval`,
            description: `Default browser permission that requires individual user approval`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  if (r === `neverAsk`) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(y, {
            id: `settings.browserUse.sitePermissions.defaultValue.alwaysAllowed`,
            defaultMessage: `Always allow`,
            description: `Default browser permission that allows actions without requiring individual user approval`,
          })),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  let i;
  return (
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, Q.jsx)(y, {
          id: `settings.browserUse.sitePermissions.defaultValue.allowed`,
          defaultMessage: `Allow`,
          description: `Allowed default value for a browser site capability`,
        })),
        (t[3] = i))
      : (i = t[3]),
    i
  );
}
var ht, Q;
function gt() {
  return (gt = e(() => {
    ((ht = Y()),
      ee(),
      Ve(),
      S(),
      ce(),
      X(),
      M(),
      f(),
      ye(),
      tt(),
      ft(),
      (Q = J()));
  }))();
}
function _t(e, t, r) {
  let i = n(r),
    a =
      i == null
        ? null
        : vt(Object.entries(e?.origins ?? {}), e?.defaultOriginPolicy, i),
    o =
      i == null
        ? null
        : vt(
            Object.entries(t?.origins ?? {}).map(([e, t]) => [e, yt(t)]),
            yt(t?.default_origin_policy),
            i,
          ),
    s = {
      access: bt(a?.access, o?.access, `deny`) ?? `allow`,
      uploads: bt(a?.uploads, o?.uploads, `deny`) ?? `allow`,
      downloads: bt(a?.downloads, o?.downloads, `deny`) ?? `allow`,
      fullCdpAccess: bt(a?.fullCdpAccess, o?.fullCdpAccess, `deny`) ?? `allow`,
      autoReview: bt(a?.autoReview, o?.autoReview, `deny`) ?? `allow`,
      persistentApproval:
        bt(a?.persistentApproval, o?.persistentApproval, !1) ?? !0,
      accessApprovalLifetime:
        bt(a?.accessApprovalLifetime, o?.accessApprovalLifetime, `turn`) ??
        `thread`,
    };
  return s.access === `deny`
    ? {
        ...s,
        uploads: `deny`,
        downloads: `deny`,
        fullCdpAccess: `deny`,
        autoReview: `deny`,
      }
    : s;
}
function vt(e, t, n) {
  let r = e.map(([e, t]) => ({ pattern: x(e), policy: t })),
    i = new Map();
  for (let { pattern: e } of r)
    e != null && i.set(e.canonicalKey, (i.get(e.canonicalKey) ?? 0) + 1);
  let a = r.flatMap(({ pattern: e, policy: t }) =>
    e == null || t == null || !ae(e, n)
      ? []
      : [{ policy: t, acceptsPermissiveValues: i.get(e.canonicalKey) === 1 }],
  );
  function o(e, n) {
    let r = null;
    for (let { policy: t, acceptsPermissiveValues: i } of a) {
      let a = t[e];
      if (a === n) return a;
      i && a != null && (r = a);
    }
    return r ?? t?.[e] ?? null;
  }
  return {
    access: o(`access`, `deny`),
    uploads: o(`uploads`, `deny`),
    downloads: o(`downloads`, `deny`),
    fullCdpAccess: o(`fullCdpAccess`, `deny`),
    autoReview: o(`autoReview`, `deny`),
    persistentApproval: o(`persistentApproval`, !1),
    accessApprovalLifetime: o(`accessApprovalLifetime`, `turn`),
  };
}
function yt(e) {
  if (e != null)
    return {
      access: e.access,
      uploads: e.uploads,
      downloads: e.downloads,
      fullCdpAccess: e.full_cdp_access,
    };
}
function bt(e, t, n) {
  return e === n || t === n ? n : (e ?? t ?? null);
}
function xt() {
  return (xt = e(() => {
    v();
  }))();
}
function St(e) {
  return [`origin`, `download`, `upload`, ...(e ? [`fullCdp`] : [])];
}
function Ct(e, t, n = null, r, i, a) {
  let o = new Set();
  for (let n of t) {
    for (let t of It(e, n, `allowed`)) o.add(t);
    for (let t of It(e, n, `denied`)) o.add(t);
  }
  let s = Lt.safeParse(a?.config);
  if (a?.name.type === `user` && s.success)
    for (let [e, t] of Object.entries(s.data.browser_use?.origins ?? {})) {
      let n = x(e);
      n != null &&
        t != null &&
        [`access`, `downloads`, `uploads`, `full_cdp_access`].some(
          (e) => t[e] === `allow` || t[e] === `deny`,
        ) &&
        o.add(n.canonicalPattern);
    }
  let c = new Set(o);
  for (let [e, t] of Object.entries(r?.origins ?? {})) {
    let n = x(e);
    t != null &&
      n != null &&
      Object.values(t).some((e) => e != null) &&
      c.add(n.canonicalPattern);
  }
  if (n != null) {
    let e = n.browserUse?.defaultOriginPolicy;
    for (let t of qe(n))
      (e?.access === `deny` ? t.policy.access === `allow` : Mt(t, e)) &&
        c.add(t.pattern);
    for (let e of Fe(n)) {
      if (e.decision !== `deny` && n.network?.managedAllowedDomainsOnly !== !0)
        continue;
      let t = e.pattern.canonicalPattern.includes(`:`)
          ? `[${e.pattern.canonicalPattern}]`
          : e.pattern.canonicalPattern,
        r = x(`https://${t}`);
      r != null && c.add(r.canonicalPattern);
    }
  }
  return [...c]
    .filter((e) => {
      if (o.has(e) || n == null) return !0;
      let t = Dt(n, e);
      return n.network?.managedAllowedDomainsOnly === !0 && t.length === 0
        ? !1
        : n.browserUse?.defaultOriginPolicy?.access !== `deny` ||
            Pt(e) ||
            Et(n, e).some((e) => e.policy.access === `allow`) ||
            kt(n, e, `origin`);
    })
    .sort((e, t) => Number(o.has(t)) - Number(o.has(e)) || e.localeCompare(t))
    .map((a) => {
      let s = _t(null, r, a),
        c = kt(n, a, `persistentApproval`),
        l = i != null && de(a, i) === `deny`,
        u = {},
        d = Et(n, a),
        f = Dt(n, a),
        p = {};
      for (let e of t) d.some((t) => Nt(n, t, e)) && (p[e] = !0);
      n != null &&
        (f.some(({ decision: e }) => e === `deny`) ||
          (n.network?.managedAllowedDomainsOnly === !0 &&
            f.some(({ decision: e }) => e === `allow`))) &&
        (p.origin = !0);
      let m = (t) => {
        let o = Ft(e, t, a);
        return n == null && r == null && i == null
          ? o
          : At(n, d, a, t)
            ? l || s[jt(t)] === `deny`
              ? ((u[t] = `user`), `denied`)
              : o === `allowed` && !c
                ? `default`
                : o
            : (Me(n, t) || (u[t] = `organization`), `denied`);
      };
      return {
        origin: a,
        values: {
          origin: m(`origin`),
          download: m(`download`),
          upload: m(`upload`),
          fullCdp: m(`fullCdp`),
        },
        ...(Object.keys(u).length === 0 ? {} : { inheritedRestrictions: u }),
        ...(Object.keys(p).length === 0 ? {} : { managedResources: p }),
        hasUserPermissions: o.has(a),
        ...(l ? { networkBlocked: !0 } : {}),
      };
    });
}
function wt(e, t, n) {
  let r = {};
  for (let e of n) {
    let n = {
        origin: `access`,
        download: `downloads`,
        upload: `uploads`,
        fullCdp: `full_cdp_access`,
      },
      i = t[e];
    i === `denied`
      ? (r[n[e]] = `deny`)
      : i === `allowed` || i === `ask`
        ? (r[n[e]] = `allow`)
        : (r[n[e]] = null);
  }
  return { origin: e, policy: r };
}
function Tt({ nextValues: e, origin: t, resources: n, values: r }) {
  return n.flatMap((n) => {
    let i = r[n],
      a = e[n];
    if (a === i) return [];
    switch (a) {
      case `ask`:
      case `default`:
        return [
          { action: `remove`, kind: `allowed`, origin: t, resource: n },
          { action: `remove`, kind: `denied`, origin: t, resource: n },
        ];
      case `allowed`:
      case `denied`:
        return [{ action: `add`, kind: a, origin: t, resource: n }];
    }
  });
}
function Et(e, t) {
  if (e == null) return [];
  let n = Ot(t);
  return qe(e).filter((e) =>
    n.some((t) => (Pt(t) ? e.pattern === t : Je(e, t))),
  );
}
function Dt(e, t) {
  if (e == null) return [];
  let n = Ot(t);
  return Fe(e).filter((e) => n.some((t) => Ge(e, t)));
}
function Ot(e) {
  if (e.includes(`://`)) return [e];
  let t = x(`http://${e}`),
    n = x(`https://${e}`);
  return t != null && n != null ? [t.canonicalPattern, n.canonicalPattern] : [];
}
function kt(e, t, n) {
  if (e == null) return !0;
  let r = Ot(t);
  return r.length > 0 && r.every((t) => Ke(e, t, n));
}
function At(e, t, n, r) {
  if (!n.includes(`://`)) {
    let t = Ot(n);
    return t.length > 0 && t.every((t) => At(e, Et(e, t), t, r));
  }
  if (!Pt(n)) return Ke(e, n, r);
  if (e == null) return !0;
  if (
    e.allowBrowserAndComputerUse === !1 ||
    e.network?.enabled === !1 ||
    (e.featureRequirements?.browser_use === !1 &&
      e.featureRequirements.browser_use_external === !1)
  )
    return !1;
  let i = Dt(e, n);
  if (
    i.some(({ decision: e }) => e === `deny`) ||
    (e.network?.managedAllowedDomainsOnly === !0 &&
      !i.some(({ decision: e }) => e === `allow`))
  )
    return !1;
  let a = jt(r),
    o = t.flatMap((e) => {
      let t = e.policy[a];
      return t == null ? [] : [t];
    });
  if (o.includes(`deny`) || o.includes(!1)) return !1;
  if (o.includes(`allow`) || o.includes(!0)) return !0;
  let s = e.browserUse?.defaultOriginPolicy?.[a];
  return s !== `deny` && s !== !1;
}
function jt(e) {
  switch (e) {
    case `origin`:
      return `access`;
    case `download`:
      return `downloads`;
    case `upload`:
      return `uploads`;
    case `fullCdp`:
      return `fullCdpAccess`;
  }
}
function Mt(e, t) {
  let { policy: n } = e;
  return (
    n.access === `deny` ||
    n.downloads === `deny` ||
    n.uploads === `deny` ||
    n.fullCdpAccess === `deny` ||
    n.persistentApproval === !1 ||
    (n.downloads === `allow` && t?.downloads === `deny`) ||
    (n.uploads === `allow` && t?.uploads === `deny`) ||
    (n.fullCdpAccess === `allow` && t?.fullCdpAccess === `deny`) ||
    (n.persistentApproval === !0 && t?.persistentApproval === !1)
  );
}
function Nt(e, t, n) {
  let r = t.policy[jt(n)];
  if (r === `deny` || r === !1) return !0;
  if (e == null) return !1;
  let i = e.browserUse?.defaultOriginPolicy?.[jt(n)];
  return (r === `allow` && i === `deny`) || (r === !0 && i === !1);
}
function Pt(e) {
  return e.includes(`*`);
}
function Ft(e, t, n) {
  return It(e, t, `denied`).includes(n)
    ? `denied`
    : It(e, t, `allowed`).includes(n)
      ? `allowed`
      : `default`;
}
function It(e, t, n) {
  switch (t) {
    case `origin`:
      return n === `allowed` ? e.allowedOrigins : e.deniedOrigins;
    case `download`:
      return n === `allowed`
        ? e.allowedDownloadOrigins
        : e.deniedDownloadOrigins;
    case `upload`:
      return n === `allowed` ? e.allowedUploadOrigins : e.deniedUploadOrigins;
    case `fullCdp`:
      return n === `allowed` ? e.allowedFullCdpOrigins : e.deniedFullCdpOrigins;
  }
}
var Lt;
function Rt() {
  return (Rt = e(() => {
    (K(),
      xt(),
      Ve(),
      ue(),
      (Lt = D({
        browser_use: D({
          origins: i(d(), i(d(), re()).nullable()).nullish(),
        }).nullish(),
      })));
  }))();
}
function zt(e) {
  let t = (0, an.c)(24),
    { backend: n } = e,
    r = oe(c),
    { selectedHostId: i } = ve(),
    { data: a, isError: o, isLoading: s } = fe(We),
    { data: l, isPending: u, isError: d } = V(ne, i),
    f;
  t[0] === i
    ? (f = t[1])
    : ((f = { failClosed: !0, hostId: i }), (t[0] = i), (t[1] = f));
  let { data: p, isError: m, isPending: h } = V(te, f),
    g = p?.requirements ?? null,
    _ = l?.configReadSucceeded === !0 ? l.config.browser_use : null,
    v = a?.fullCdpAccessEnabled === !0,
    y = o || m || d || l?.configReadSucceeded === !1,
    b = s || h || u,
    x;
  t[2] !== p?.requirements?.featureRequirements ||
  t[3] !== m ||
  t[4] !== h ||
  t[5] !== v
    ? ((x =
        v &&
        !m &&
        !h &&
        !ge(p?.requirements?.featureRequirements?.browser_use_full_cdp_access)),
      (t[2] = p?.requirements?.featureRequirements),
      (t[3] = m),
      (t[4] = h),
      (t[5] = v),
      (t[6] = x))
    : (x = t[6]);
  let S = x,
    C = l?.userConfigLayer,
    w = l?.config,
    T;
  t[7] === w ? (T = t[8]) : ((T = ze(w)), (t[7] = w), (t[8] = T));
  let E;
  t[9] !== r || t[10] !== i || t[11] !== l
    ? ((E = (e) => {
        Ue(r, i, l, e).catch(() => {
          r.get(R).danger(rn(), {
            errorAnalytics: {
              toastId: `browserUsePolicySitePermissions.BrowserUseSitePermissionsGroup`,
            },
          });
        });
      }),
      (t[9] = r),
      (t[10] = i),
      (t[11] = l),
      (t[12] = E))
    : (E = t[12]);
  let D;
  return (
    t[13] !== n ||
    t[14] !== g ||
    t[15] !== y ||
    t[16] !== S ||
    t[17] !== b ||
    t[18] !== a ||
    t[19] !== C ||
    t[20] !== T ||
    t[21] !== E ||
    t[22] !== _
      ? ((D = (0, $.jsx)(Bt, {
          backend: n,
          enterprisePolicy: g,
          originsConfig: a,
          isError: y,
          isFullCdpAccessEnabled: S,
          isLoading: b,
          userConfig: _,
          userConfigLayer: C,
          userNetworkPolicy: T,
          onDefaultPermissionChange: E,
        })),
        (t[13] = n),
        (t[14] = g),
        (t[15] = y),
        (t[16] = S),
        (t[17] = b),
        (t[18] = a),
        (t[19] = C),
        (t[20] = T),
        (t[21] = E),
        (t[22] = _),
        (t[23] = D))
      : (D = t[23]),
    D
  );
}
function Bt(e) {
  let t = (0, an.c)(9),
    { selectedHostId: n } = ve(),
    r = Le(n),
    i = He(),
    a = Ie(),
    o;
  t[0] !== i || t[1] !== a
    ? ((o = async (e, t) => {
        e === `origin`
          ? await i.mutateAsync(t)
          : await a.mutateAsync({ kind: e, approvalMode: t });
      }),
      (t[0] = i),
      (t[1] = a),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] === r
    ? (s = t[4])
    : ((s = async (e) => {
        let {
          operation: t,
          origin: n,
          nextValues: i,
          resources: a,
          values: o,
        } = e;
        if (t === `remove`) {
          await r.mutateAsync({
            updates: Object.values(cn).flatMap((e) =>
              [`allowed`, `denied`].map((t) => ({
                action: `remove`,
                kind: t,
                origin: n,
                resource: e,
              })),
            ),
            configUpdate: x(n) == null ? void 0 : { origin: n, policy: null },
          });
          return;
        }
        await r.mutateAsync({
          updates: Tt({ nextValues: i, origin: n, resources: a, values: o }),
          configUpdate: wt(
            n,
            i,
            t === `add`
              ? a.filter((e) => e === `origin` || i[e] !== "default")
              : a,
          ),
        });
      }),
      (t[3] = r),
      (t[4] = s));
  let c;
  return (
    t[5] !== e || t[6] !== o || t[7] !== s
      ? ((c = (0, $.jsx)(Vt, {
          ...e,
          onApprovalModeChange: o,
          onSitePermissionsChange: s,
        })),
        (t[5] = e),
        (t[6] = o),
        (t[7] = s),
        (t[8] = c))
      : (c = t[8]),
    c
  );
}
function Vt(e) {
  let t = (0, an.c)(69),
    {
      backend: n,
      disabled: r,
      enterprisePolicy: i,
      isError: a,
      isFullCdpAccessEnabled: o,
      isLoading: s,
      onDefaultPermissionChange: c,
      onApprovalModeChange: l,
      onSitePermissionsChange: u,
      parseOrigin: d,
      originsConfig: f,
      userConfig: p,
      userConfigLayer: m,
      userNetworkPolicy: _,
      supportsRequiresApproval: v,
      supportsClearingDefaultsOnAdd: b,
    } = e,
    x = n === void 0 ? `iab` : n,
    S = r !== void 0 && r,
    C = i === void 0 ? null : i,
    w = v === void 0 || v,
    T = b !== void 0 && b,
    [E, D] = (0, on.useState)(!1),
    O = x === `iab` ? `iab` : `extension`,
    k;
  t[0] !== C || t[1] !== O
    ? ((k = Pe(C, O)), (t[0] = C), (t[1] = O), (t[2] = k))
    : (k = t[2]);
  let A = k,
    M,
    N,
    P,
    F;
  if (
    t[3] !== A ||
    t[4] !== C ||
    t[5] !== o ||
    t[6] !== f ||
    t[7] !== p ||
    t[8] !== m ||
    t[9] !== _
  ) {
    ((F = St(o)), (N = f == null ? null : Ct(f, F, C, p, _, m)));
    let e =
        C?.browserUse?.defaultOriginPolicy?.access === `deny` ||
        C?.network?.managedAllowedDomainsOnly === !0,
      n =
        !A ||
        C?.allowBrowserAndComputerUse === !1 ||
        C?.network?.enabled === !1,
      r;
    (t[14] === C
      ? (r = t[15])
      : ((r = C != null && (qe(C).some(Ut) || Fe(C).some(Ht))),
        (t[14] = C),
        (t[15] = r)),
      (M = n || (e && !r)),
      (P = Ne(C) && (M || F.some((e) => !Me(C, e)) || Wt(C))),
      (t[3] = A),
      (t[4] = C),
      (t[5] = o),
      (t[6] = f),
      (t[7] = p),
      (t[8] = m),
      (t[9] = _),
      (t[10] = M),
      (t[11] = N),
      (t[12] = P),
      (t[13] = F));
  } else ((M = t[10]), (N = t[11]), (P = t[12]), (F = t[13]));
  let I = P,
    L = S || a || s || N == null || M,
    R;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = () => {
        D(!0);
      }),
      (t[16] = R))
    : (R = t[16]);
  let z;
  t[17] === M
    ? (z = t[18])
    : ((z = M
        ? (0, $.jsx)(ie, {})
        : (0, $.jsx)(h, { "aria-hidden": !1, asset: he })),
      (t[17] = M),
      (t[18] = z));
  let B;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, $.jsx)(y, {
        id: `settings.browserUse.domains.add`,
        defaultMessage: `Add`,
        description: `Button label to add a browser use domain`,
      })),
      (t[19] = B))
    : (B = t[19]);
  let V;
  t[20] !== z || t[21] !== L
    ? ((V = (0, $.jsxs)(g, {
        color: `secondary`,
        disabled: L,
        size: `toolbar`,
        onClick: R,
        children: [z, B],
      })),
      (t[20] = z),
      (t[21] = L),
      (t[22] = V))
    : (V = t[22]);
  let H;
  t[23] !== M || t[24] !== V
    ? ((H = (0, $.jsx)(Xe, { managed: M, children: V })),
      (t[23] = M),
      (t[24] = V),
      (t[25] = H))
    : (H = t[25]);
  let U, W;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, $.jsx)(y, {
        id: `settings.browserUse.policy.agentPermissions.title`,
        defaultMessage: `Agent permissions`,
        description: `Title for browser use site permissions table`,
      })),
      (W = (0, $.jsx)(y, {
        id: `settings.browserUse.sitePermissions.matrixSubtitle`,
        defaultMessage: `Choose default permissions and add exceptions for specific sites`,
        description: `Subtitle for the browser site permissions matrix with defaults and site-specific overrides`,
      })),
      (t[26] = U),
      (t[27] = W))
    : ((U = t[26]), (W = t[27]));
  let G;
  t[28] === H
    ? (G = t[29])
    : ((G = (0, $.jsx)(Se.Header, {
        size: `base`,
        actions: H,
        title: U,
        subtitle: W,
      })),
      (t[28] = H),
      (t[29] = G));
  let K;
  t[30] !== A ||
  t[31] !== S ||
  t[32] !== C ||
  t[33] !== a ||
  t[34] !== s ||
  t[35] !== l ||
  t[36] !== c ||
  t[37] !== u ||
  t[38] !== f ||
  t[39] !== N ||
  t[40] !== w ||
  t[41] !== p ||
  t[42] !== F
    ? ((K = (0, $.jsx)(Se.Content, {
        children: a
          ? (0, $.jsx)(j, {
              children: (0, $.jsx)(_e, {
                layout: `settings-row`,
                children: (0, $.jsx)(y, {
                  id: `settings.browserUse.sitePermissions.loadError`,
                  defaultMessage: `Unable to load site permissions`,
                  description: `Message shown when browser site permissions fail to load`,
                }),
              }),
            })
          : s || N == null || f == null
            ? (0, $.jsx)(j, {
                children: (0, $.jsx)(Ae, {
                  children: (0, $.jsx)(y, {
                    id: `settings.browserUse.sitePermissions.loading`,
                    defaultMessage: `Loading websites…`,
                    description: `Message shown while loading browser site permissions`,
                  }),
                }),
              })
            : (0, $.jsx)(Gt, {
                browserClientAllowed: A,
                disabled: S,
                enterprisePolicy: C,
                onDefaultPermissionChange: c,
                onApprovalModeChange: l,
                onSitePermissionsChange: u,
                supportsRequiresApproval: w,
                originsConfig: f,
                rows: N,
                userConfig: p,
                visibleResources: F,
              }),
      })),
      (t[30] = A),
      (t[31] = S),
      (t[32] = C),
      (t[33] = a),
      (t[34] = s),
      (t[35] = l),
      (t[36] = c),
      (t[37] = u),
      (t[38] = f),
      (t[39] = N),
      (t[40] = w),
      (t[41] = p),
      (t[42] = F),
      (t[43] = K))
    : (K = t[43]);
  let q;
  t[44] !== a || t[45] !== s || t[46] !== N
    ? ((q =
        !a && !s && N != null
          ? (0, $.jsx)(Se.Footer, {
              children: (0, $.jsx)(y, {
                id: `settings.browserUse.sitePermissions.customPermissionsFooter`,
                defaultMessage: `Only sites with custom permissions appear here`,
                description: `Explains why sites without permission exceptions are absent from the table`,
              }),
            })
          : null),
      (t[44] = a),
      (t[45] = s),
      (t[46] = N),
      (t[47] = q))
    : (q = t[47]);
  let J;
  t[48] !== I || t[49] !== a || t[50] !== s || t[51] !== N
    ? ((J =
        !a && !s && N != null && I
          ? (0, $.jsx)(Se.Footer, {
              children: (0, $.jsxs)(`span`, {
                className: `inline-flex items-center gap-1.5`,
                children: [
                  (0, $.jsx)(ie, {}),
                  (0, $.jsx)(y, {
                    id: `settings.browserUse.sitePermissions.managedLegend`,
                    defaultMessage: `Managed by your organization`,
                    description: `Legend explaining the lock icons shown on browser permissions controlled by an enterprise organization`,
                  }),
                ],
              }),
            })
          : null),
      (t[48] = I),
      (t[49] = a),
      (t[50] = s),
      (t[51] = N),
      (t[52] = J))
    : (J = t[52]);
  let ee;
  t[53] !== S ||
  t[54] !== C ||
  t[55] !== E ||
  t[56] !== u ||
  t[57] !== f ||
  t[58] !== d ||
  t[59] !== T ||
  t[60] !== w ||
  t[61] !== F
    ? ((ee =
        f == null
          ? null
          : (0, $.jsx)(Qt, {
              disabled: S,
              enterprisePolicy: C,
              open: E,
              originsConfig: f,
              onSitePermissionsChange: u,
              parseOrigin: d,
              supportsRequiresApproval: w,
              supportsClearingDefaultsOnAdd: T,
              visibleResources: F,
              onOpenChange: D,
            })),
      (t[53] = S),
      (t[54] = C),
      (t[55] = E),
      (t[56] = u),
      (t[57] = f),
      (t[58] = d),
      (t[59] = T),
      (t[60] = w),
      (t[61] = F),
      (t[62] = ee))
    : (ee = t[62]);
  let te;
  return (
    t[63] !== G || t[64] !== K || t[65] !== q || t[66] !== J || t[67] !== ee
      ? ((te = (0, $.jsxs)(Se, { children: [G, K, q, J, ee] })),
        (t[63] = G),
        (t[64] = K),
        (t[65] = q),
        (t[66] = J),
        (t[67] = ee),
        (t[68] = te))
      : (te = t[68]),
    te
  );
}
function Ht(e) {
  let { decision: t, pattern: n } = e;
  return t === `allow` && n.canonicalPattern.includes(`*`);
}
function Ut(e) {
  let { pattern: t, policy: n } = e;
  return n.access === `allow` && t.includes(`*`);
}
function Wt(e) {
  let t = e?.browserUse?.defaultOriginPolicy,
    n = e?.featureRequirements;
  return (
    (n?.browser_use === !1 && n.browser_use_external === !1) ||
    t?.downloads === `deny` ||
    t?.uploads === `deny` ||
    n?.browser_use_full_cdp_access === !1 ||
    t?.fullCdpAccess === `deny` ||
    t?.persistentApproval === !1 ||
    e?.network?.enabled === !1 ||
    Fe(e).some(({ decision: e }) => e === `deny`) ||
    qe(e).some((e) => Mt(e, t))
  );
}
function Gt(e) {
  let t = (0, an.c)(22),
    {
      browserClientAllowed: n,
      disabled: r,
      enterprisePolicy: i,
      onDefaultPermissionChange: a,
      onApprovalModeChange: o,
      onSitePermissionsChange: s,
      originsConfig: c,
      rows: l,
      userConfig: u,
      visibleResources: d,
      supportsRequiresApproval: f,
    } = e,
    p;
  t[0] !== n ||
  t[1] !== r ||
  t[2] !== i ||
  t[3] !== o ||
  t[4] !== a ||
  t[5] !== c ||
  t[6] !== u
    ? ((p = (e) =>
        (0, $.jsxs)(`tr`, {
          children: [
            (0, $.jsx)(`td`, {
              className: `px-3 py-3 font-medium`,
              children: (0, $.jsx)(`span`, {
                id: `browser-use-site-permissions-default`,
                children: (0, $.jsx)(y, {
                  id: `settings.browserUse.sitePermissions.matrix.defaultRow`,
                  defaultMessage: `Default`,
                  description: `Label for the default browser site permissions matrix row`,
                }),
              }),
            }),
            (0, $.jsx)(pt, {
              browserClientAllowed: n,
              disabled: r,
              enterprisePolicy: i,
              originsConfig: c,
              userConfig: u,
              visibleResources: e,
              onChange: a,
              onApprovalModeChange: o,
            }),
            (0, $.jsx)(`td`, { "aria-hidden": !0 }),
          ],
        })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = o),
      (t[4] = a),
      (t[5] = c),
      (t[6] = u),
      (t[7] = p))
    : (p = t[7]);
  let m;
  t[8] !== n ||
  t[9] !== r ||
  t[10] !== i ||
  t[11] !== s ||
  t[12] !== c ||
  t[13] !== l ||
  t[14] !== f ||
  t[15] !== u ||
  t[16] !== d
    ? ((m = (e) =>
        (0, $.jsx)(`tbody`, {
          children: l.map((t, a) =>
            (0, $.jsx)(
              Kt,
              {
                allResources: d,
                browserClientAllowed: n,
                disabled: r,
                enterprisePolicy: i,
                originsConfig: c,
                onSitePermissionsChange: s,
                row: t,
                rowIndex: a,
                userConfig: u,
                visibleResources: e,
                supportsRequiresApproval: f,
              },
              t.origin,
            ),
          ),
        })),
      (t[8] = n),
      (t[9] = r),
      (t[10] = i),
      (t[11] = s),
      (t[12] = c),
      (t[13] = l),
      (t[14] = f),
      (t[15] = u),
      (t[16] = d),
      (t[17] = m))
    : (m = t[17]);
  let h;
  return (
    t[18] !== p || t[19] !== m || t[20] !== d
      ? ((h = (0, $.jsx)(ot, { resources: d, defaultRow: p, children: m })),
        (t[18] = p),
        (t[19] = m),
        (t[20] = d),
        (t[21] = h))
      : (h = t[21]),
    h
  );
}
function Kt(e) {
  let t = (0, an.c)(44),
    {
      allResources: n,
      browserClientAllowed: r,
      disabled: i,
      enterprisePolicy: a,
      originsConfig: o,
      onSitePermissionsChange: s,
      row: c,
      rowIndex: l,
      userConfig: u,
      visibleResources: d,
      supportsRequiresApproval: f,
    } = e,
    p = `browser-use-site-permissions-origin-${l}`,
    m;
  t[0] !== c.origin || t[1] !== p
    ? ((m = (0, $.jsx)(`span`, {
        className: `flex min-w-0 items-center gap-2`,
        children: (0, $.jsx)(`span`, {
          "data-tooltip-overflow-target": !0,
          className: `block min-w-0 truncate text-sm font-medium`,
          id: p,
          children: c.origin,
        }),
      })),
      (t[0] = c.origin),
      (t[1] = p),
      (t[2] = m))
    : (m = t[2]);
  let h;
  t[3] !== c.origin || t[4] !== m
    ? ((h = (0, $.jsx)(L, {
        tooltipContent: c.origin,
        openWhen: `trigger-overflows`,
        children: m,
      })),
      (t[3] = c.origin),
      (t[4] = m),
      (t[5] = h))
    : (h = t[5]);
  let g;
  t[6] === c.networkBlocked
    ? (g = t[7])
    : ((g = c.networkBlocked
        ? (0, $.jsx)(`span`, {
            className: `text-xs text-secondary`,
            children: (0, $.jsx)(y, {
              id: `settings.browserUse.sitePermissions.networkBlocked`,
              defaultMessage: `Blocked by your network configuration`,
              description: `Explains why a site permission is unavailable due to the selected user network permission profile`,
            }),
          })
        : null),
      (t[6] = c.networkBlocked),
      (t[7] = g));
  let _;
  t[8] !== p || t[9] !== h || t[10] !== g
    ? ((_ = (0, $.jsxs)(`td`, {
        "aria-labelledby": p,
        className: `px-3 py-3`,
        children: [h, g],
      })),
      (t[8] = p),
      (t[9] = h),
      (t[10] = g),
      (t[11] = _))
    : (_ = t[11]);
  let v;
  if (
    t[12] !== r ||
    t[13] !== i ||
    t[14] !== a ||
    t[15] !== s ||
    t[16] !== o ||
    t[17] !== c ||
    t[18] !== l ||
    t[19] !== p ||
    t[20] !== f ||
    t[21] !== u ||
    t[22] !== d
  ) {
    let e;
    (t[24] !== r ||
    t[25] !== i ||
    t[26] !== a ||
    t[27] !== s ||
    t[28] !== o ||
    t[29] !== c ||
    t[30] !== l ||
    t[31] !== p ||
    t[32] !== f ||
    t[33] !== u
      ? ((e = (e) =>
          (0, $.jsx)(
            `td`,
            {
              className: `px-2 py-3`,
              children: (0, $.jsx)(ct, {
                children:
                  e !== `origin` && (!r || c.values.origin === `denied`)
                    ? (0, $.jsx)(`span`, {
                        "aria-hidden": !0,
                        className: `inline-flex h-token-button-composer items-center text-secondary`,
                        children: (0, $.jsx)(y, {
                          id: `settings.browserUse.sitePermissions.matrix.unavailableValue`,
                          defaultMessage: `—`,
                          description: `Visual placeholder for a site capability that does not apply because browsing is blocked`,
                        }),
                      })
                    : (0, $.jsx)(qt, {
                        browserClientAllowed: r,
                        disabled: i,
                        enterprisePolicy: a,
                        originsConfig: o,
                        onSitePermissionsChange: s,
                        resource: e,
                        row: c,
                        rowIndex: l,
                        rowLabelId: p,
                        userConfig: u,
                        supportsRequiresApproval: f,
                      }),
              }),
            },
            e,
          )),
        (t[24] = r),
        (t[25] = i),
        (t[26] = a),
        (t[27] = s),
        (t[28] = o),
        (t[29] = c),
        (t[30] = l),
        (t[31] = p),
        (t[32] = f),
        (t[33] = u),
        (t[34] = e))
      : (e = t[34]),
      (v = d.map(e)),
      (t[12] = r),
      (t[13] = i),
      (t[14] = a),
      (t[15] = s),
      (t[16] = o),
      (t[17] = c),
      (t[18] = l),
      (t[19] = p),
      (t[20] = f),
      (t[21] = u),
      (t[22] = d),
      (t[23] = v));
  } else v = t[23];
  let b;
  t[35] !== n || t[36] !== i || t[37] !== s || t[38] !== c
    ? ((b = (0, $.jsx)(`td`, {
        className: `px-2 py-3`,
        children: (0, $.jsx)(Zt, {
          disabled: i,
          onSitePermissionsChange: s,
          row: c,
          resources: n,
        }),
      })),
      (t[35] = n),
      (t[36] = i),
      (t[37] = s),
      (t[38] = c),
      (t[39] = b))
    : (b = t[39]);
  let x;
  return (
    t[40] !== _ || t[41] !== v || t[42] !== b
      ? ((x = (0, $.jsxs)(`tr`, { children: [_, v, b] })),
        (t[40] = _),
        (t[41] = v),
        (t[42] = b),
        (t[43] = x))
      : (x = t[43]),
    x
  );
}
function qt(e) {
  let t = (0, an.c)(63),
    {
      browserClientAllowed: n,
      disabled: r,
      enterprisePolicy: i,
      originsConfig: a,
      onSitePermissionsChange: o,
      resource: s,
      row: l,
      rowIndex: u,
      rowLabelId: d,
      userConfig: f,
      supportsRequiresApproval: p,
    } = e,
    m = oe(c),
    [h, g] = (0, on.useState)(!1),
    _;
  t[0] !== s || t[1] !== l.managedResources || t[2] !== l.origin
    ? ((_ = l.origin.includes(`*`) && l.managedResources?.[s] === !0),
      (t[0] = s),
      (t[1] = l.managedResources),
      (t[2] = l.origin),
      (t[3] = _))
    : (_ = t[3]);
  let v = _,
    y;
  t[4] !== n || t[5] !== i || t[6] !== v || t[7] !== s || t[8] !== l.origin
    ? ((y = n && !v && kt(i, l.origin, s)),
      (t[4] = n),
      (t[5] = i),
      (t[6] = v),
      (t[7] = s),
      (t[8] = l.origin),
      (t[9] = y))
    : (y = t[9]);
  let b = y,
    S = v || l.inheritedRestrictions?.[s] === `organization` || !b,
    C;
  t[10] !== b || t[11] !== i || t[12] !== l.origin
    ? ((C = b && kt(i, l.origin, `persistentApproval`)),
      (t[10] = b),
      (t[11] = i),
      (t[12] = l.origin),
      (t[13] = C))
    : (C = t[13]);
  let w = C,
    T;
  t[14] !== i || t[15] !== a || t[16] !== s || t[17] !== l.origin
    ? ((T = tn(a, s, i, l.origin)),
      (t[14] = i),
      (t[15] = a),
      (t[16] = s),
      (t[17] = l.origin),
      (t[18] = T))
    : (T = t[18]);
  let E = T,
    D;
  t[19] !== s || t[20] !== l.origin || t[21] !== f?.origins
    ? ((D = Object.entries(f?.origins ?? {}).some((e) => {
        let [t, n] = e;
        return x(t)?.canonicalPattern === l.origin && Re(n, s) != null;
      })),
      (t[19] = s),
      (t[20] = l.origin),
      (t[21] = f?.origins),
      (t[22] = D))
    : (D = t[22]);
  let O = D,
    k;
  t[23] !== a || t[24] !== s || t[25] !== l.origin
    ? ((k = Ft(a, s, l.origin)),
      (t[23] = a),
      (t[24] = s),
      (t[25] = l.origin),
      (t[26] = k))
    : (k = t[26]);
  let A = k,
    j =
      !S &&
      !l.networkBlocked &&
      !O &&
      (l.values[s] === "default" ||
        (l.inheritedRestrictions?.[s] === `user` && A !== `denied`)),
    M;
  t[27] !== E || t[28] !== O || t[29] !== j || t[30] !== s || t[31] !== l.values
    ? ((M = l.values[s]),
      j
        ? (M = `default`)
        : M === "default" && O && (M = E === `neverAsk` ? `allowed` : `ask`),
      (t[27] = E),
      (t[28] = O),
      (t[29] = j),
      (t[30] = s),
      (t[31] = l.values),
      (t[32] = M))
    : (M = t[32]);
  let N = j ? l.values[s] : M,
    P;
  t[33] !== w ||
  t[34] !== E ||
  t[35] !== r ||
  t[36] !== S ||
  t[37] !== h ||
  t[38] !== o ||
  t[39] !== s ||
  t[40] !== l.networkBlocked ||
  t[41] !== l.origin ||
  t[42] !== l.values ||
  t[43] !== A ||
  t[44] !== m ||
  t[45] !== M
    ? ((P = async (e) => {
        (e === M && (e !== `allowed` || A === `allowed`)) ||
          r ||
          h ||
          S ||
          l.networkBlocked ||
          (e === `ask` && E === `neverAsk`) ||
          (e === `allowed` && !w) ||
          (g(!0),
          await (async () => {
            try {
              await o({
                operation: `update`,
                nextValues: { ...l.values, [s]: e },
                origin: l.origin,
                resources: [s],
                values: { ...l.values, [s]: A },
              });
            } catch {
              m.get(R).danger(rn(), {
                errorAnalytics: {
                  toastId: `browserUsePolicySitePermissions.handleSelect`,
                },
              });
            }
          })().finally(() => {
            g(!1);
          }));
      }),
      (t[33] = w),
      (t[34] = E),
      (t[35] = r),
      (t[36] = S),
      (t[37] = h),
      (t[38] = o),
      (t[39] = s),
      (t[40] = l.networkBlocked),
      (t[41] = l.origin),
      (t[42] = l.values),
      (t[43] = A),
      (t[44] = m),
      (t[45] = M),
      (t[46] = P))
    : (P = t[46]);
  let F = P,
    I = r || h || S || l.networkBlocked,
    L = `browser-use-site-permissions-column-${s}`,
    z = n ? N : `denied`,
    B = `browser-use-site-permissions-${u}-${s}-value`,
    V;
  t[47] === F
    ? (V = t[48])
    : ((V = (e) => {
        F(e);
      }),
      (t[47] = F),
      (t[48] = V));
  let H;
  return (
    t[49] !== w ||
    t[50] !== E ||
    t[51] !== j ||
    t[52] !== S ||
    t[53] !== h ||
    t[54] !== s ||
    t[55] !== d ||
    t[56] !== p ||
    t[57] !== z ||
    t[58] !== B ||
    t[59] !== V ||
    t[60] !== I ||
    t[61] !== L
      ? ((H = (0, $.jsx)(Yt, {
          allowAllowed: w,
          contextId: d,
          defaultApprovalMode: E,
          disabled: I,
          loading: h,
          inherited: j,
          labelId: L,
          managed: S,
          resource: s,
          supportsRequiresApproval: p,
          value: z,
          valueId: B,
          onSelect: V,
        })),
        (t[49] = w),
        (t[50] = E),
        (t[51] = j),
        (t[52] = S),
        (t[53] = h),
        (t[54] = s),
        (t[55] = d),
        (t[56] = p),
        (t[57] = z),
        (t[58] = B),
        (t[59] = V),
        (t[60] = I),
        (t[61] = L),
        (t[62] = H))
      : (H = t[62]),
    H
  );
}
function Jt(e) {
  let t = (0, an.c)(6),
    { value: n } = e,
    r = n === `allowed` && `bg-chart-green`,
    i = n === `denied` && `bg-text-danger`,
    a = (n === "default" || n === `ask`) && `bg-text-tertiary`,
    o;
  t[0] !== r || t[1] !== i || t[2] !== a
    ? ((o = u(`size-2 shrink-0 rounded-full`, r, i, a)),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a),
      (t[3] = o))
    : (o = t[3]);
  let s;
  return (
    t[4] === o
      ? (s = t[5])
      : ((s = (0, $.jsx)(`span`, { className: o })), (t[4] = o), (t[5] = s)),
    s
  );
}
function Yt(e) {
  let t = (0, an.c)(49),
    {
      allowAllowed: n,
      allowRequiresApproval: r,
      contextId: i,
      defaultApprovalMode: a,
      disabled: o,
      inherited: s,
      labelId: c,
      loading: l,
      managed: d,
      onSelect: f,
      resource: p,
      supportsRequiresApproval: m,
      value: h,
      valueId: g,
      variant: v,
    } = e,
    b = n === void 0 || n,
    x = r === void 0 || r,
    S = d !== void 0 && d,
    C = m === void 0 || m,
    w = v === void 0 ? `default` : v,
    T = O(),
    E = !S && (s ?? h === "default"),
    D;
  t[0] !== T || t[1] !== E
    ? ((D = E
        ? T.formatMessage({
            id: `settings.browserUse.sitePermissions.inheritedDescription`,
            defaultMessage: `Uses the default permission`,
            description: `Accessible description and tooltip for an editable browser site permission inherited from its defaults`,
          })
        : void 0),
      (t[0] = T),
      (t[1] = E),
      (t[2] = D))
    : (D = t[2]);
  let k = D,
    A = w === `form` ? `h-9! w-full px-2.5!` : void 0,
    j;
  t[3] !== i || t[4] !== c || t[5] !== g
    ? ((j = [c, i, g].filter(Xt)),
      (t[3] = i),
      (t[4] = c),
      (t[5] = g),
      (t[6] = j))
    : (j = t[6]);
  let M = j.join(` `),
    N = w === `form` ? `small` : void 0,
    P;
  t[7] === S
    ? (P = t[8])
    : ((P = S ? (0, $.jsx)(ie, { className: `text-secondary` }) : null),
      (t[7] = S),
      (t[8] = P));
  let F = E && `text-secondary`,
    I;
  t[9] === F ? (I = t[10]) : ((I = u(`truncate`, F)), (t[9] = F), (t[10] = I));
  let R = s ? a : void 0,
    z;
  t[11] !== p || t[12] !== R || t[13] !== h
    ? ((z = nn(h, p, R)), (t[11] = p), (t[12] = R), (t[13] = h), (t[14] = z))
    : (z = t[14]);
  let B;
  t[15] !== I || t[16] !== z || t[17] !== g
    ? ((B = (0, $.jsx)(`span`, { id: g, className: I, children: z })),
      (t[15] = I),
      (t[16] = z),
      (t[17] = g),
      (t[18] = B))
    : (B = t[18]);
  let V;
  t[19] !== o ||
  t[20] !== k ||
  t[21] !== l ||
  t[22] !== N ||
  t[23] !== P ||
  t[24] !== B ||
  t[25] !== A ||
  t[26] !== M
    ? ((V = (0, $.jsxs)(be, {
        className: A,
        "aria-description": k,
        "aria-labelledby": M,
        disabled: o,
        loading: l,
        radius: N,
        children: [P, B],
      })),
      (t[19] = o),
      (t[20] = k),
      (t[21] = l),
      (t[22] = N),
      (t[23] = P),
      (t[24] = B),
      (t[25] = A),
      (t[26] = M),
      (t[27] = V))
    : (V = t[27]);
  let H = V,
    W;
  t[28] !== k || t[29] !== H
    ? ((W =
        k == null
          ? H
          : (0, $.jsx)(L, {
              cloneCustomTrigger: !0,
              tooltipContent: k,
              children: H,
            })),
      (t[28] = k),
      (t[29] = H),
      (t[30] = W))
    : (W = t[30]);
  let G;
  t[31] !== b ||
  t[32] !== x ||
  t[33] !== a ||
  t[34] !== f ||
  t[35] !== p ||
  t[36] !== C ||
  t[37] !== E ||
  t[38] !== h
    ? ((G = sn.map((e) => {
        if (e === `ask` && !C) return null;
        let t = (e === `allowed` && !b) || (e === `ask` && !x),
          n = e === `ask` && a === `neverAsk`,
          r;
        return (
          t
            ? (r = (0, $.jsx)(Ze, {}))
            : n &&
              (r = (0, $.jsx)(y, {
                id: `settings.browserUse.sitePermissions.requiresApprovalUnavailable`,
                defaultMessage: `Change the default from Always allow before requiring approval for individual sites`,
                description: `Explains that the current browser approval storage cannot override a global Always allow setting for one site`,
              })),
          (0, $.jsx)(
            U.Item,
            {
              rightIconAsset:
                e === (E ? `default` : h) && (E || h !== "default")
                  ? _
                  : void 0,
              disabled: t || n,
              tooltipText: r,
              onSelect: () => {
                f(e);
              },
              children: (0, $.jsxs)(`div`, {
                className: `flex min-w-0 items-center gap-2`,
                children: [
                  (0, $.jsx)(Jt, { value: e }),
                  (0, $.jsx)(`span`, {
                    className: `truncate`,
                    children: nn(e, p),
                  }),
                ],
              }),
            },
            e,
          )
        );
      })),
      (t[31] = b),
      (t[32] = x),
      (t[33] = a),
      (t[34] = f),
      (t[35] = p),
      (t[36] = C),
      (t[37] = E),
      (t[38] = h),
      (t[39] = G))
    : (G = t[39]);
  let K;
  t[40] === G
    ? (K = t[41])
    : ((K = (0, $.jsx)(`div`, { className: `flex flex-col`, children: G })),
      (t[40] = G),
      (t[41] = K));
  let q;
  t[42] !== o || t[43] !== W || t[44] !== K
    ? ((q = (0, $.jsx)(se, {
        align: `end`,
        contentWidth: `sm`,
        disabled: o,
        triggerButton: W,
        children: K,
      })),
      (t[42] = o),
      (t[43] = W),
      (t[44] = K),
      (t[45] = q))
    : (q = t[45]);
  let J;
  return (
    t[46] !== S || t[47] !== q
      ? ((J = (0, $.jsx)(Xe, { managed: S, children: q })),
        (t[46] = S),
        (t[47] = q),
        (t[48] = J))
      : (J = t[48]),
    J
  );
}
function Xt(e) {
  return e != null;
}
function Zt(e) {
  let n = (0, an.c)(52),
    { disabled: r, onSitePermissionsChange: i, resources: a, row: o } = e,
    s = oe(c),
    u = O(),
    [d, f] = (0, on.useState)(!1),
    [m, h] = (0, on.useState)(!1),
    _;
  n[0] !== r ||
  n[1] !== m ||
  n[2] !== i ||
  n[3] !== a ||
  n[4] !== o.hasUserPermissions ||
  n[5] !== o.origin ||
  n[6] !== o.values ||
  n[7] !== s
    ? ((_ = async () => {
        r ||
          m ||
          !o.hasUserPermissions ||
          (h(!0),
          await (async () => {
            try {
              (await i({
                operation: `remove`,
                origin: o.origin,
                nextValues: un,
                resources: a,
                values: o.values,
              }),
                f(!1));
            } catch {
              s.get(R).danger(rn(), {
                errorAnalytics: {
                  toastId: `browserUsePolicySitePermissions.handleClear`,
                },
              });
            }
          })().finally(() => {
            h(!1);
          }));
      }),
      (n[0] = r),
      (n[1] = m),
      (n[2] = i),
      (n[3] = a),
      (n[4] = o.hasUserPermissions),
      (n[5] = o.origin),
      (n[6] = o.values),
      (n[7] = s),
      (n[8] = _))
    : (_ = n[8]);
  let v = _,
    b;
  n[9] !== o.hasUserPermissions ||
  n[10] !== o.inheritedRestrictions ||
  n[11] !== o.managedResources
    ? ((b =
        !o.hasUserPermissions &&
        (o.managedResources != null ||
          Object.values(o.inheritedRestrictions ?? {}).includes(
            `organization`,
          ))),
      (n[9] = o.hasUserPermissions),
      (n[10] = o.inheritedRestrictions),
      (n[11] = o.managedResources),
      (n[12] = b))
    : (b = n[12]);
  let x;
  n[13] !== u || n[14] !== o.origin
    ? ((x = u.formatMessage(
        {
          id: `settings.browserUse.sitePermissions.clearAriaLabel`,
          defaultMessage: `Remove custom permissions for {origin}`,
          description: `Aria label for button that removes all custom browser site permissions`,
        },
        { origin: o.origin },
      )),
      (n[13] = u),
      (n[14] = o.origin),
      (n[15] = x))
    : (x = n[15]);
  let S = r || m || !o.hasUserPermissions,
    C;
  n[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = () => {
        f(!0);
      }),
      (n[16] = C))
    : (C = n[16]);
  let w;
  n[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, $.jsx)(Oe, { className: `icon-2xs` })), (n[17] = w))
    : (w = n[17]);
  let T;
  n[18] !== x || n[19] !== S
    ? ((T = (0, $.jsx)(g, {
        "aria-label": x,
        color: `ghost`,
        disabled: S,
        onClick: C,
        size: `icon`,
        children: w,
      })),
      (n[18] = x),
      (n[19] = S),
      (n[20] = T))
    : (T = n[20]);
  let E;
  n[21] !== b || n[22] !== T
    ? ((E = (0, $.jsx)(Xe, { managed: b, children: T })),
      (n[21] = b),
      (n[22] = T),
      (n[23] = E))
    : (E = n[23]);
  let D;
  n[24] === v
    ? (D = n[25])
    : ((D = (e) => {
        (e.preventDefault(), v());
      }),
      (n[24] = v),
      (n[25] = D));
  let k;
  n[26] === o.origin
    ? (k = n[27])
    : ((k = (0, $.jsx)(q, {
        asChild: !0,
        children: (0, $.jsx)(`span`, {
          children: (0, $.jsx)(y, {
            id: `settings.browserUse.sitePermissions.removeDialog.title`,
            defaultMessage: `Remove custom permissions for {origin}?`,
            description: `Confirmation dialog title for removing custom browser site permissions`,
            values: { origin: o.origin },
          }),
        }),
      })),
      (n[26] = o.origin),
      (n[27] = k));
  let A;
  n[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, $.jsx)(t, {
        asChild: !0,
        children: (0, $.jsx)(`span`, {
          children: (0, $.jsx)(y, {
            id: `settings.browserUse.sitePermissions.removeDialog.subtitle`,
            defaultMessage: `This resets this site's custom permissions to their defaults`,
            description: `Confirmation dialog subtitle for removing custom browser site permissions`,
          }),
        }),
      })),
      (n[28] = A))
    : (A = n[28]);
  let j;
  n[29] === k
    ? (j = n[30])
    : ((j = (0, $.jsx)(p, {
        children: (0, $.jsx)(l, { title: k, subtitle: A }),
      })),
      (n[29] = k),
      (n[30] = j));
  let M;
  n[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = () => {
        f(!1);
      }),
      (n[31] = M))
    : (M = n[31]);
  let P;
  n[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, $.jsx)(y, {
        id: `settings.browserUse.sitePermissions.removeDialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button label for removing custom browser site permissions`,
      })),
      (n[32] = P))
    : (P = n[32]);
  let F;
  n[33] === m
    ? (F = n[34])
    : ((F = (0, $.jsx)(g, {
        color: `ghost`,
        disabled: m,
        onClick: M,
        type: `button`,
        children: P,
      })),
      (n[33] = m),
      (n[34] = F));
  let L;
  n[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, $.jsx)(y, {
        id: `settings.browserUse.sitePermissions.removeDialog.confirm`,
        defaultMessage: `Remove`,
        description: `Confirm button label for removing custom browser site permissions`,
      })),
      (n[35] = L))
    : (L = n[35]);
  let z;
  n[36] !== r || n[37] !== m
    ? ((z = (0, $.jsx)(g, {
        color: `danger`,
        disabled: r,
        loading: m,
        type: `submit`,
        children: L,
      })),
      (n[36] = r),
      (n[37] = m),
      (n[38] = z))
    : (z = n[38]);
  let V;
  n[39] !== F || n[40] !== z
    ? ((V = (0, $.jsx)(p, { children: (0, $.jsxs)(I, { children: [F, z] }) })),
      (n[39] = F),
      (n[40] = z),
      (n[41] = V))
    : (V = n[41]);
  let H;
  n[42] !== j || n[43] !== V || n[44] !== D
    ? ((H = (0, $.jsxs)(N, { as: `form`, onSubmit: D, children: [j, V] })),
      (n[42] = j),
      (n[43] = V),
      (n[44] = D),
      (n[45] = H))
    : (H = n[45]);
  let U;
  n[46] !== d || n[47] !== H
    ? ((U = (0, $.jsx)(B, {
        open: d,
        onOpenChange: f,
        size: `compact`,
        children: H,
      })),
      (n[46] = d),
      (n[47] = H),
      (n[48] = U))
    : (U = n[48]);
  let W;
  return (
    n[49] !== U || n[50] !== E
      ? ((W = (0, $.jsxs)($.Fragment, { children: [E, U] })),
        (n[49] = U),
        (n[50] = E),
        (n[51] = W))
      : (W = n[51]),
    W
  );
}
function Qt(e) {
  let n = (0, an.c)(104),
    {
      disabled: r,
      enterprisePolicy: i,
      onOpenChange: a,
      open: o,
      originsConfig: s,
      onSitePermissionsChange: u,
      parseOrigin: d,
      supportsRequiresApproval: f,
      supportsClearingDefaultsOnAdd: m,
      visibleResources: h,
    } = e,
    _ = oe(c),
    v = O(),
    [b, S] = (0, on.useState)(``),
    [C, w] = (0, on.useState)(`default`),
    [T, E] = (0, on.useState)(ln),
    [D, k] = (0, on.useState)(!1),
    [A, j] = (0, on.useState)(!1),
    M,
    P,
    F,
    L,
    z,
    V,
    H,
    U,
    W,
    G,
    K,
    J,
    ee,
    te,
    ne,
    re,
    ie,
    ae;
  if (
    n[0] !== T ||
    n[1] !== r ||
    n[2] !== i ||
    n[3] !== v ||
    n[4] !== A ||
    n[5] !== a ||
    n[6] !== u ||
    n[7] !== o ||
    n[8] !== b ||
    n[9] !== s ||
    n[10] !== d ||
    n[11] !== _ ||
    n[12] !== D ||
    n[13] !== m ||
    n[14] !== f ||
    n[15] !== C ||
    n[16] !== h
  ) {
    H = d == null ? (x(b)?.canonicalPattern ?? null) : d(b);
    let e = b.length > 0 && H == null,
      c = H == null || kt(i, H, `origin`),
      g = H == null || kt(i, H, `persistentApproval`);
    ((z =
      C !== "default" ||
      Object.values(T).some($t) ||
      (m && H != null && h.some((e) => Ft(s, e, H) !== "default"))),
      (L =
        H != null &&
        h.some((e) => {
          let t = e === `origin` ? C : T[e];
          return (
            (t === `allowed` && !g) ||
            ((t === `allowed` || t === `ask`) && !kt(i, H, e))
          );
        })),
      (V = h.some(
        (e) =>
          (e === `origin` ? C : T[e]) === `ask` &&
          tn(s, e, i, H ?? ``) === `neverAsk`,
      )));
    let O;
    (n[35] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((O = () => {
          (S(``), w(`default`), E(ln), k(!1));
        }),
        (n[35] = O))
      : (O = n[35]),
      (U = O));
    let I = async () => {
      H == null ||
        r ||
        A ||
        !z ||
        L ||
        V ||
        (j(!0),
        await (async () => {
          try {
            (await u({
              operation: `add`,
              nextValues: { ...T, origin: C },
              origin: H,
              resources: h,
              values: un,
            }),
              U(),
              a(!1));
          } catch {
            _.get(R).danger(rn(), {
              errorAnalytics: {
                toastId: `browserUsePolicySitePermissions.handleSubmit`,
              },
            });
          }
        })().finally(() => {
          j(!1);
        }));
    };
    ((F = B),
      (ie = o),
      n[36] === a
        ? (ae = n[37])
        : ((ae = (e) => {
            (e || U(), a(e));
          }),
          (n[36] = a),
          (n[37] = ae)),
      (G = `compact`),
      (P = N),
      (te = `form`),
      (ne = (e) => {
        (e.preventDefault(), I());
      }));
    let oe;
    (n[38] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((oe = (0, $.jsx)(q, {
          asChild: !0,
          children: (0, $.jsx)(`span`, {
            children: (0, $.jsx)(y, {
              id: `settings.browserUse.sitePermissions.addDialog.title`,
              defaultMessage: `Add site permission`,
              description: `Title for add browser site permission dialog`,
            }),
          }),
        })),
        (n[38] = oe))
      : (oe = n[38]),
      n[39] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((re = (0, $.jsx)(p, {
            children: (0, $.jsx)(l, {
              title: oe,
              subtitle: (0, $.jsx)(t, {
                asChild: !0,
                children: (0, $.jsx)(`span`, {
                  children: (0, $.jsx)(y, {
                    id: `settings.browserUse.sitePermissions.addDialog.subtitle`,
                    defaultMessage: `Choose what access ChatGPT has on a site`,
                    description: `Subtitle for add browser site permission dialog`,
                  }),
                }),
              }),
            }),
          })),
          (n[39] = re))
        : (re = n[39]),
      (M = p),
      (W = `gap-3`));
    let se;
    n[40] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((se = (0, $.jsx)(`span`, {
          className: `text-sm font-medium`,
          children: (0, $.jsx)(y, {
            id: `settings.browserUse.sitePermissions.addDialog.siteLabel`,
            defaultMessage: `Site`,
            description: `Site label for add browser site permission dialog`,
          }),
        })),
        (n[40] = se))
      : (se = n[40]);
    let ce = e ? `browser-use-add-origin-error` : void 0,
      Y;
    n[41] === v
      ? (Y = n[42])
      : ((Y = v.formatMessage({
          id: `settings.browserUse.sitePermissions.addDialog.siteAriaLabel`,
          defaultMessage: `Site`,
          description: `Aria label for site input in add browser site permission dialog`,
        })),
        (n[41] = v),
        (n[42] = Y));
    let le = r || A,
      ue;
    n[43] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ue = (e) => {
          S(e.currentTarget.value);
        }),
        (n[43] = ue))
      : (ue = n[43]);
    let X;
    n[44] === v
      ? (X = n[45])
      : ((X = v.formatMessage({
          id: `settings.browserUse.policyDomains.addDialogPlaceholder`,
          defaultMessage: `https://example.com`,
          description: `Placeholder showing that browser site patterns require an HTTP or HTTPS scheme`,
        })),
        (n[44] = v),
        (n[45] = X));
    let de;
    n[46] !== e ||
    n[47] !== b ||
    n[48] !== ce ||
    n[49] !== Y ||
    n[50] !== le ||
    n[51] !== X
      ? ((de = (0, $.jsx)(Ee, {
          autoFocus: !0,
          "aria-describedby": ce,
          "aria-invalid": e,
          "aria-label": Y,
          disabled: le,
          onChange: ue,
          placeholder: X,
          value: b,
        })),
        (n[46] = e),
        (n[47] = b),
        (n[48] = ce),
        (n[49] = Y),
        (n[50] = le),
        (n[51] = X),
        (n[52] = de))
      : (de = n[52]);
    let fe;
    (n[53] === e
      ? (fe = n[54])
      : ((fe = e
          ? (0, $.jsx)(`span`, {
              className: `text-xs text-danger`,
              id: `browser-use-add-origin-error`,
              role: `alert`,
              children: (0, $.jsx)(y, {
                id: `settings.browserUse.sitePermissions.addDialog.invalidOrigin`,
                defaultMessage: `Enter a valid origin, such as https://example.com or https://*.example.com`,
                description: `Validation error explaining the required URL scheme and supported wildcard syntax for a browser site permission`,
              }),
            })
          : null),
        (n[53] = e),
        (n[54] = fe)),
      n[55] !== de || n[56] !== fe
        ? ((K = (0, $.jsxs)(`label`, {
            className: `flex flex-col gap-1.5`,
            children: [se, de, fe],
          })),
          (n[55] = de),
          (n[56] = fe),
          (n[57] = K))
        : (K = n[57]));
    let pe;
    (n[58] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((pe = (0, $.jsx)(`span`, {
          id: `browser-use-add-browsing-label`,
          className: `text-sm font-medium`,
          children: (0, $.jsx)(y, {
            id: `settings.browserUse.sitePermissions.addDialog.behaviorLabel`,
            defaultMessage: `Browse`,
            description: `Behavior label for add browser site permission dialog`,
          }),
        })),
        (n[58] = pe))
      : (pe = n[58]),
      (J = (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-1.5`,
        children: [
          pe,
          (0, $.jsx)(Yt, {
            allowAllowed: c && g,
            allowRequiresApproval: c,
            defaultApprovalMode: tn(s, `origin`, i, H ?? ``),
            disabled: r || A,
            labelId: `browser-use-add-browsing-label`,
            resource: `origin`,
            supportsRequiresApproval: f,
            value: C,
            valueId: `browser-use-add-browsing-value`,
            variant: `form`,
            onSelect: w,
          }),
        ],
      })),
      (ee = D
        ? h.map((e) => {
            if (e === `origin`) return null;
            let t = `browser-use-add-${e}-label`,
              n = `browser-use-add-${e}-value`;
            return (0, $.jsxs)(
              `div`,
              {
                className: `flex flex-col gap-1.5`,
                children: [
                  (0, $.jsx)(`span`, {
                    id: t,
                    className: `text-sm font-medium`,
                    children: en(e),
                  }),
                  (0, $.jsx)(Yt, {
                    allowAllowed: g && kt(i, H ?? ``, e),
                    allowRequiresApproval: kt(i, H ?? ``, e),
                    defaultApprovalMode: tn(s, e, i, H ?? ``),
                    disabled: r || A,
                    labelId: t,
                    resource: e,
                    supportsRequiresApproval: f,
                    value: T[e],
                    valueId: n,
                    variant: `form`,
                    onSelect: (t) => {
                      E({ ...T, [e]: t });
                    },
                  }),
                ],
              },
              e,
            );
          })
        : null),
      (n[0] = T),
      (n[1] = r),
      (n[2] = i),
      (n[3] = v),
      (n[4] = A),
      (n[5] = a),
      (n[6] = u),
      (n[7] = o),
      (n[8] = b),
      (n[9] = s),
      (n[10] = d),
      (n[11] = _),
      (n[12] = D),
      (n[13] = m),
      (n[14] = f),
      (n[15] = C),
      (n[16] = h),
      (n[17] = M),
      (n[18] = P),
      (n[19] = F),
      (n[20] = L),
      (n[21] = z),
      (n[22] = V),
      (n[23] = H),
      (n[24] = U),
      (n[25] = W),
      (n[26] = G),
      (n[27] = K),
      (n[28] = J),
      (n[29] = ee),
      (n[30] = te),
      (n[31] = ne),
      (n[32] = re),
      (n[33] = ie),
      (n[34] = ae));
  } else
    ((M = n[17]),
      (P = n[18]),
      (F = n[19]),
      (L = n[20]),
      (z = n[21]),
      (V = n[22]),
      (H = n[23]),
      (U = n[24]),
      (W = n[25]),
      (G = n[26]),
      (K = n[27]),
      (J = n[28]),
      (ee = n[29]),
      (te = n[30]),
      (ne = n[31]),
      (re = n[32]),
      (ie = n[33]),
      (ae = n[34]));
  let se;
  n[59] !== z || n[60] !== H
    ? ((se =
        H != null && !z
          ? (0, $.jsx)(`span`, {
              className: `text-xs text-secondary`,
              role: `status`,
              children: (0, $.jsx)(y, {
                id: `settings.browserUse.sitePermissions.addDialog.matchesDefaults`,
                defaultMessage: `These permissions match the defaults, so adding this site would not change anything`,
                description: `Explanation shown when the add site permission button is disabled because every permission inherits the current default`,
              }),
            })
          : null),
      (n[59] = z),
      (n[60] = H),
      (n[61] = se))
    : (se = n[61]);
  let ce;
  n[62] !== M ||
  n[63] !== W ||
  n[64] !== se ||
  n[65] !== K ||
  n[66] !== J ||
  n[67] !== ee
    ? ((ce = (0, $.jsxs)(M, { className: W, children: [K, J, ee, se] })),
      (n[62] = M),
      (n[63] = W),
      (n[64] = se),
      (n[65] = K),
      (n[66] = J),
      (n[67] = ee),
      (n[68] = ce))
    : (ce = n[68]);
  let Y;
  n[69] !== A || n[70] !== D || n[71] !== h.length
    ? ((Y =
        !D && h.length > 1
          ? (0, $.jsx)(g, {
              className: `me-auto`,
              color: `ghost`,
              disabled: A,
              onClick: () => {
                k(!0);
              },
              type: `button`,
              children: (0, $.jsx)(y, {
                id: `settings.browserUse.sitePermissions.addDialog.moreOptions`,
                defaultMessage: `More options`,
                description: `Button label to reveal advanced options when adding browser site permissions`,
              }),
            })
          : null),
      (n[69] = A),
      (n[70] = D),
      (n[71] = h.length),
      (n[72] = Y))
    : (Y = n[72]);
  let le;
  n[73] !== a || n[74] !== U
    ? ((le = () => {
        (U(), a(!1));
      }),
      (n[73] = a),
      (n[74] = U),
      (n[75] = le))
    : (le = n[75]);
  let ue;
  n[76] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (0, $.jsx)(y, {
        id: `settings.browserUse.domains.addDialogCancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button label for add browser domain dialog`,
      })),
      (n[76] = ue))
    : (ue = n[76]);
  let X;
  n[77] !== A || n[78] !== le
    ? ((X = (0, $.jsx)(g, {
        color: `outline`,
        disabled: A,
        onClick: le,
        type: `button`,
        children: ue,
      })),
      (n[77] = A),
      (n[78] = le),
      (n[79] = X))
    : (X = n[79]);
  let de = H == null || r || !z || A || L || V,
    fe;
  n[80] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fe = (0, $.jsx)(y, {
        id: `settings.browserUse.domains.addDialogConfirm`,
        defaultMessage: `Add`,
        description: `Confirm button label for add browser domain dialog`,
      })),
      (n[80] = fe))
    : (fe = n[80]);
  let pe;
  n[81] !== A || n[82] !== de
    ? ((pe = (0, $.jsx)(g, {
        color: `primary`,
        disabled: de,
        loading: A,
        type: `submit`,
        children: fe,
      })),
      (n[81] = A),
      (n[82] = de),
      (n[83] = pe))
    : (pe = n[83]);
  let me;
  n[84] !== L || n[85] !== pe
    ? ((me = (0, $.jsx)(Xe, { managed: L, children: pe })),
      (n[84] = L),
      (n[85] = pe),
      (n[86] = me))
    : (me = n[86]);
  let he;
  n[87] !== Y || n[88] !== X || n[89] !== me
    ? ((he = (0, $.jsx)(p, {
        children: (0, $.jsxs)(I, { children: [Y, X, me] }),
      })),
      (n[87] = Y),
      (n[88] = X),
      (n[89] = me),
      (n[90] = he))
    : (he = n[90]);
  let ge;
  n[91] !== P ||
  n[92] !== ce ||
  n[93] !== he ||
  n[94] !== te ||
  n[95] !== ne ||
  n[96] !== re
    ? ((ge = (0, $.jsxs)(P, { as: te, onSubmit: ne, children: [re, ce, he] })),
      (n[91] = P),
      (n[92] = ce),
      (n[93] = he),
      (n[94] = te),
      (n[95] = ne),
      (n[96] = re),
      (n[97] = ge))
    : (ge = n[97]);
  let _e;
  return (
    n[98] !== F ||
    n[99] !== G ||
    n[100] !== ge ||
    n[101] !== ie ||
    n[102] !== ae
      ? ((_e = (0, $.jsx)(F, {
          open: ie,
          onOpenChange: ae,
          size: G,
          children: ge,
        })),
        (n[98] = F),
        (n[99] = G),
        (n[100] = ge),
        (n[101] = ie),
        (n[102] = ae),
        (n[103] = _e))
      : (_e = n[103]),
    _e
  );
}
function $t(e) {
  return e !== "default";
}
function en(e) {
  switch (e) {
    case `origin`:
      return (0, $.jsx)(y, {
        id: `settings.browserUse.sitePermissions.websiteAccess`,
        defaultMessage: `Browse`,
        description: `Browse label for custom browser site permissions`,
      });
    case `download`:
      return (0, $.jsx)(y, {
        id: `settings.browserUse.sitePermissions.downloads`,
        defaultMessage: `Download`,
        description: `Download label for custom browser site permissions`,
      });
    case `upload`:
      return (0, $.jsx)(y, {
        id: `settings.browserUse.sitePermissions.uploads`,
        defaultMessage: `Upload`,
        description: `Upload label for custom browser site permissions`,
      });
    case `fullCdp`:
      return (0, $.jsx)(y, {
        id: `settings.browserUse.sitePermissions.cdpAccess`,
        defaultMessage: `Debug / CDP`,
        description: `Debug label for custom browser site permissions`,
      });
  }
}
function tn(e, t, n, r) {
  let i = {
    origin: e.approvalMode,
    download: e.downloadApprovalMode,
    upload: e.uploadApprovalMode,
    fullCdp: void 0,
  }[t];
  return i === `neverAsk` && (!je(n) || !kt(n, r, `persistentApproval`))
    ? `alwaysAsk`
    : i;
}
function nn(e, t, n) {
  if (e === `ask` || (e === "default" && n === `alwaysAsk`))
    return (0, $.jsx)(y, {
      id: `settings.browserUse.sitePermissions.approvalValue.requiresApproval`,
      defaultMessage: `Requires approval`,
      description: `Browser site permission that has no persistent approval and uses the default approval flow`,
    });
  if (
    t !== `fullCdp` &&
    (e === `allowed` || (e === "default" && n === `neverAsk`))
  )
    return (0, $.jsx)(y, {
      id: `settings.browserUse.sitePermissions.approvalValue.alwaysAllow`,
      defaultMessage: `Always allow`,
      description: `Browser site permission with persistent approval for browsing, downloads, or uploads`,
    });
  switch (e) {
    case `default`:
      return (0, $.jsx)(y, {
        id: `settings.browserUse.sitePermissions.value.useDefault`,
        defaultMessage: `Use default`,
        description: `Option that removes a custom browser site permission so it inherits its defaults`,
      });
    case `allowed`:
      return (0, $.jsx)(y, {
        id: `settings.browserUse.sitePermissions.value.allowed`,
        defaultMessage: `Allow`,
        description: `Allowed value label for browser use site capabilities`,
      });
    case `denied`:
      return (0, $.jsx)(y, {
        id: `settings.browserUse.sitePermissions.value.denied`,
        defaultMessage: `Block`,
        description: `Denied value label for browser use site permissions table`,
      });
  }
}
function rn() {
  return (0, $.jsx)(y, {
    id: `settings.browserUse.sitePermissions.saveError`,
    defaultMessage: `Unable to save site permissions`,
    description: `Toast shown when saving browser site permissions fails`,
  });
}
var an, on, $, sn, cn, ln, un;
function dn() {
  return (dn = e(() => {
    ((an = Y()),
      b(),
      k(),
      K(),
      P(),
      ee(),
      Ve(),
      (on = W()),
      S(),
      C(),
      le(),
      z(),
      ce(),
      E(),
      X(),
      Te(),
      Ce(),
      M(),
      T(),
      De(),
      pe(),
      f(),
      Be(),
      we(),
      xe(),
      ke(),
      ye(),
      s(),
      tt(),
      gt(),
      Rt(),
      ft(),
      ($ = J()),
      (sn = [`default`, `ask`, `allowed`, `denied`]),
      (cn = {
        origin: `origin`,
        download: `download`,
        upload: `upload`,
        fullCdp: `fullCdp`,
      }),
      (ln = { download: `default`, upload: `default`, fullCdp: `default` }),
      (un = { origin: `default`, ...ln }));
  }))();
}
export { tt as a, Xe as i, zt as n, dn as r, Vt as t };
//# sourceMappingURL=browser-use-policy-site-permissions-7517b4043753.js.map
