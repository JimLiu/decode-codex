import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ay as t,
  Cst as n,
  Ey as r,
  Fc as i,
  Fct as a,
  Fy as o,
  GJt as s,
  GS as c,
  Hcn as l,
  Ic as u,
  KJt as d,
  KNt as f,
  KS as p,
  KTt as m,
  LE as h,
  ME as g,
  MS as _,
  NS as v,
  Nin as y,
  Ny as b,
  Oin as x,
  PE as S,
  Pct as ee,
  QT as C,
  R5t as w,
  RE as T,
  Rin as E,
  Sst as D,
  Ty as O,
  UPt as k,
  US as A,
  UTt as j,
  Ucn as M,
  WTt as N,
  XC as P,
  XT as F,
  Y5t as I,
  YH as L,
  YPt as R,
  YS as z,
  ZC as B,
  ZS as V,
  ZTt as H,
  _7t as U,
  _E as te,
  _Yt as ne,
  aw as W,
  cfn as G,
  d7t as re,
  eC as K,
  eEt as ie,
  eU as ae,
  eln as q,
  f7t as oe,
  gYt as J,
  iw as Y,
  lS as se,
  m7t as ce,
  mE as le,
  n7t as ue,
  qNt as de,
  sfn as fe,
  tC as pe,
  uS as me,
  y7t as he,
} from "./app-shared-122c56612a72.js";
import {
  $3 as ge,
  Arn as _e,
  D3 as ve,
  GD as ye,
  OLt as be,
  Q3 as xe,
  T3 as Se,
  WD as Ce,
  XS as X,
  XWt as we,
  ZS as Te,
  aGt as Ee,
  aO as De,
  cjn as Oe,
  iO as ke,
  jrn as Ae,
  kLt as je,
  ljn as Me,
  nW as Ne,
  nZt as Pe,
  ojn as Fe,
  rO as Ie,
  sO as Le,
  sjn as Re,
  tZt as ze,
  ujn as Be,
} from "./app-initial-69cd8dbddec5.js";
import { _y as Ve, gy as He } from "./app-primary-1a9a7a89414a.js";
import { n as Ue, t as We } from "./building-1a66fe9c77bb.js";
import { n as Ge, t as Ke } from "./settings-loading-row-6008cab4f8c4.js";
import { n as qe, t as Je } from "./hooks-7ed0bccbe96e.js";
import {
  a as Ye,
  d as Xe,
  m as Ze,
  n as Qe,
  p as $e,
  r as et,
  s as tt,
  u as nt,
} from "./hooks-settings-model-f200bbc1bcb6.js";
import { i as rt, r as it } from "./hooks-settings-route-8191acda142e.js";
import {
  a as at,
  i as ot,
  n as st,
  t as ct,
} from "./hooks-settings-copy-8f7f0c0e45ad.js";
import {
  a as lt,
  i as ut,
  n as dt,
  t as ft,
} from "./hooks-settings-source-label-9a3af527e780.js";
function pt(e, t) {
  let n =
      e.issueCount > 0
        ? t.formatMessage(
            {
              id: `settings.hooks.summary.issueCounts`,
              defaultMessage: `{issueCount, plural, one {# issue} other {# issues}}`,
              description: `Hook load issue count for a project row`,
            },
            { issueCount: e.issueCount },
          )
        : ``,
    r =
      e.needsReview > 0
        ? t.formatMessage(
            {
              id: `settings.hooks.summary.reviewCounts`,
              defaultMessage: `{needsReview, plural, one {# needs review} other {# need review}}`,
              description: `Review-needed hook count for a project row`,
            },
            { needsReview: e.needsReview },
          )
        : ``;
  return (0, mt.jsx)(y, {
    id: `settings.hooks.summary.attentionCounts`,
    defaultMessage: `{issueCount}{separator}{needsReview}`,
    description: `Combined hook load issue and review-needed counts for a project row`,
    values: {
      issueCount: n,
      separator: n !== `` && r !== `` ? ` · ` : ``,
      needsReview: r,
    },
  });
}
var mt;
function ht() {
  return (ht = e(() => {
    (x(), (mt = q()));
  }))();
}
function gt(e) {
  let t = (0, Tt.c)(39),
    {
      entry: n,
      hostId: r,
      isOpen: i,
      isLoading: a,
      isRemoteHost: o,
      loadError: s,
      title: l,
      titleHref: u,
      titleIcon: d,
      subtitle: f,
      onClose: m,
      onToggleHookEnabled: h,
      onTrustHook: v,
    } = e,
    { mutate: x, isPending: S, error: ee } = U(Be, r),
    C;
  t[0] === n?.hooks
    ? (C = t[1])
    : ((C = n?.hooks.filter(vt)), (t[0] = n?.hooks), (t[1] = C));
  let T = C,
    E = i && !a && s == null && T != null && T.length > 0,
    D;
  t[2] !== l || t[3] !== u || t[4] !== d
    ? ((D = (0, Z.jsx)(K, {
        asChild: !0,
        children: (0, Z.jsx)(`h2`, {
          className: `flex min-w-0`,
          children:
            u == null
              ? (0, Z.jsxs)(`span`, {
                  className: `flex min-w-0 items-center gap-2`,
                  children: [
                    d == null
                      ? null
                      : (0, Z.jsx)(`span`, {
                          className: `flex shrink-0 items-center justify-center`,
                          children: d,
                        }),
                    (0, Z.jsx)(`span`, { className: `min-w-0`, children: l }),
                  ],
                })
              : (0, Z.jsxs)(w, {
                  className: `group -m-1 inline-flex min-w-0 cursor-interaction items-center gap-2 rounded-md p-1 hover:bg-primary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.98]`,
                  to: u,
                  children: [
                    d == null
                      ? null
                      : (0, Z.jsx)(`span`, {
                          className: `flex shrink-0 items-center justify-center`,
                          children: d,
                        }),
                    (0, Z.jsx)(`span`, { className: `min-w-0`, children: l }),
                    (0, Z.jsx)(_, {
                      className: `icon-2xs shrink-0 -rotate-90 opacity-0 transition-transform duration-basic group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:translate-x-0.5 group-focus-visible:opacity-100`,
                      "aria-hidden": !0,
                    }),
                  ],
                }),
        }),
      })),
      (t[2] = l),
      (t[3] = u),
      (t[4] = d),
      (t[5] = D))
    : (D = t[5]);
  let k = D,
    j;
  t[6] === m
    ? (j = t[7])
    : ((j = (e) => {
        e || m();
      }),
      (t[6] = m),
      (t[7] = j));
  let M;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = { "aria-describedby": void 0 }), (t[8] = M))
    : (M = t[8]);
  let N;
  t[9] !== k || t[10] !== f
    ? ((N = (0, Z.jsx)(p, {
        children: (0, Z.jsx)(c, {
          title: k,
          subtitle: f,
          subtitleClassName: `break-all`,
        }),
      })),
      (t[9] = k),
      (t[10] = f),
      (t[11] = N))
    : (N = t[11]);
  let P;
  t[12] !== E || t[13] !== T || t[14] !== S || t[15] !== x
    ? ((P = E
        ? (0, Z.jsx)(p, {
            children: (0, Z.jsx)(xt, {
              action: (0, Z.jsx)(g, {
                color: `outline`,
                disabled: S,
                loading: S,
                onClick: () => {
                  x(T.map(_t));
                },
                children: (0, Z.jsx)(y, {
                  id: `settings.hooks.trustAll`,
                  defaultMessage: `Trust all`,
                  description: `Trust all new or modified hook definitions in the currently open source`,
                }),
              }),
            }),
          })
        : null),
      (t[12] = E),
      (t[13] = T),
      (t[14] = S),
      (t[15] = x),
      (t[16] = P))
    : (P = t[16]);
  let F;
  t[17] === ee
    ? (F = t[18])
    : ((F =
        ee == null
          ? null
          : (0, Z.jsx)(p, {
              children: (0, Z.jsx)(`p`, {
                role: `alert`,
                className: `text-sm text-danger`,
                children:
                  ee instanceof Fe
                    ? (0, Z.jsx)(y, {
                        id: `settings.hooks.trust.overridden`,
                        defaultMessage: `Another config layer overrides these hook settings and must be changed before approval can take effect`,
                        description: `Explains why saved hook trust did not take effect`,
                      })
                    : (0, Z.jsx)(y, {
                        id: `settings.hooks.trust.error`,
                        defaultMessage: `Could not trust hooks`,
                        description: `Error shown when saving hook trust fails`,
                      }),
              }),
            })),
      (t[17] = ee),
      (t[18] = F));
  let I;
  t[19] !== n ||
  t[20] !== r ||
  t[21] !== a ||
  t[22] !== i ||
  t[23] !== o ||
  t[24] !== s ||
  t[25] !== h ||
  t[26] !== v
    ? ((I = i
        ? a
          ? (0, Z.jsx)(O, {
              children: (0, Z.jsx)(Ke, {
                children: (0, Z.jsx)(y, {
                  id: `settings.hooks.loading.label`,
                  defaultMessage: `Loading hooks…`,
                  description: `Label while hooks are loading`,
                }),
              }),
            })
          : s == null
            ? (0, Z.jsx)(yt, {
                entry: n,
                hostId: r,
                isRemoteHost: o,
                onToggleHookEnabled: h,
                onTrustHook: v,
              })
            : (0, Z.jsx)(O, {
                children: (0, Z.jsx)(b, {
                  label: (0, Z.jsx)(y, {
                    id: `settings.hooks.loadError.label`,
                    defaultMessage: `Could not load hooks`,
                    description: `Label when hooks settings fails to load hooks`,
                  }),
                  description: (0, Z.jsx)(`span`, {
                    className: `[text-wrap:wrap] break-words`,
                    children: s.message,
                  }),
                  control: null,
                }),
              })
        : null),
      (t[19] = n),
      (t[20] = r),
      (t[21] = a),
      (t[22] = i),
      (t[23] = o),
      (t[24] = s),
      (t[25] = h),
      (t[26] = v),
      (t[27] = I))
    : (I = t[27]);
  let L;
  t[28] === I
    ? (L = t[29])
    : ((L = (0, Z.jsx)(p, {
        className: `vertical-scroll-fade-mask min-h-0 flex-1 gap-3 overflow-y-auto pe-1 [&>*]:shrink-0`,
        children: I,
      })),
      (t[28] = I),
      (t[29] = L));
  let R;
  t[30] !== N || t[31] !== P || t[32] !== F || t[33] !== L
    ? ((R = (0, Z.jsxs)(A, {
        className: `max-h-[min(680px,calc(100dvh/var(--codex-window-zoom)-4rem))] min-h-0 overflow-hidden`,
        children: [N, P, F, L],
      })),
      (t[30] = N),
      (t[31] = P),
      (t[32] = F),
      (t[33] = L),
      (t[34] = R))
    : (R = t[34]);
  let z;
  return (
    t[35] !== i || t[36] !== R || t[37] !== j
      ? ((z = (0, Z.jsx)(V, {
          open: i,
          onOpenChange: j,
          contentProps: M,
          size: `xwide`,
          children: R,
        })),
        (t[35] = i),
        (t[36] = R),
        (t[37] = j),
        (t[38] = z))
      : (z = t[38]),
    z
  );
}
function _t(e) {
  return { key: e.key, trustedHash: e.currentHash };
}
function vt(e) {
  return !e.isManaged && Ze(e);
}
function yt(e) {
  let t = (0, Tt.c)(20),
    {
      entry: n,
      hostId: r,
      isRemoteHost: a,
      onToggleHookEnabled: o,
      onTrustHook: s,
    } = e,
    c = E(),
    [l, u] = (0, Et.useState)(!1);
  if (n == null) return null;
  let d = n.hooks,
    f,
    p;
  if (
    t[0] !== n.cwd ||
    t[1] !== n.errors ||
    t[2] !== n.warnings ||
    t[3] !== d ||
    t[4] !== r ||
    t[5] !== c ||
    t[6] !== a ||
    t[7] !== l ||
    t[8] !== o ||
    t[9] !== s
  ) {
    let e = et(d).filter(bt),
      m = n.warnings,
      g = n.errors,
      _ = m.length + g.length;
    (t[12] !== g || t[13] !== _ || t[14] !== l || t[15] !== m
      ? ((f =
          _ > 0
            ? (0, Z.jsx)(St, {
                errors: g,
                expanded: l,
                issueCount: _,
                warnings: m,
                onToggleExpanded: () => {
                  u(!l);
                },
              })
            : null),
        (t[12] = g),
        (t[13] = _),
        (t[14] = l),
        (t[15] = m),
        (t[16] = f))
      : (f = t[16]),
      (p =
        e.length > 0
          ? (0, Z.jsx)(O, {
              children: e.map((e) =>
                (0, Z.jsxs)(
                  `div`,
                  {
                    children: [
                      (0, Z.jsx)(b, {
                        icon: (0, Z.jsx)(h, { "aria-hidden": !1, asset: i }),
                        label: (0, Z.jsx)(`span`, {
                          className: `font-medium`,
                          children: st(e.eventName, c),
                        }),
                        description: ct(e.eventName, c),
                        control:
                          e.needsReview > 0
                            ? (0, Z.jsx)(He, {
                                className: `icon-2xs shrink-0 text-warning`,
                              })
                            : null,
                      }),
                      (0, Z.jsx)(ut, {
                        eventName: e.eventName,
                        hostId: r,
                        isRemoteHost: a,
                        hooks: d,
                        projectRoot: n.cwd,
                        onTrustHook: s,
                        onToggleHookEnabled: o,
                      }),
                    ],
                  },
                  e.eventName,
                ),
              ),
            })
          : null),
      (t[0] = n.cwd),
      (t[1] = n.errors),
      (t[2] = n.warnings),
      (t[3] = d),
      (t[4] = r),
      (t[5] = c),
      (t[6] = a),
      (t[7] = l),
      (t[8] = o),
      (t[9] = s),
      (t[10] = f),
      (t[11] = p));
  } else ((f = t[10]), (p = t[11]));
  let m;
  return (
    t[17] !== f || t[18] !== p
      ? ((m = (0, Z.jsxs)(Z.Fragment, { children: [f, p] })),
        (t[17] = f),
        (t[18] = p),
        (t[19] = m))
      : (m = t[19]),
    m
  );
}
function bt(e) {
  return e.installed > 0;
}
function xt(e) {
  let t = (0, Tt.c)(3),
    { action: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, Z.jsx)(y, {
        id: `settings.hooks.review.summary`,
        defaultMessage: `Hooks run outside of the sandbox and may be unsafe`,
        description: `Banner shown when hooks require trust review`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  return (
    t[1] === n
      ? (i = t[2])
      : ((i = (0, Z.jsx)(ze, {
          Icon: He,
          type: `warning`,
          stackOnNarrow: !0,
          customCtas: n,
          content: r,
        })),
        (t[1] = n),
        (t[2] = i)),
    i
  );
}
function St(e) {
  let t = (0, Tt.c)(18),
    {
      errors: n,
      expanded: r,
      issueCount: i,
      warnings: a,
      onToggleExpanded: o,
    } = e,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Z.jsx)(He, { className: `icon-xs shrink-0 text-warning` })),
      (t[0] = s))
    : (s = t[0]);
  let c;
  t[1] === i
    ? (c = t[2])
    : ((c = (0, Z.jsxs)(`span`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [
          s,
          (0, Z.jsx)(`span`, {
            className: `truncate text-sm text-default`,
            children: (0, Z.jsx)(y, {
              id: `settings.hooks.issues.summary`,
              defaultMessage: `{count, plural, one {# issue loading hooks for this source} other {# issues loading hooks for this source}}`,
              description: `Summary text for hook warnings and errors`,
              values: { count: i },
            }),
          }),
        ],
      })),
      (t[1] = i),
      (t[2] = c));
  let u = r && `rotate-180`,
    d;
  t[3] === u
    ? (d = t[4])
    : ((d = l(`icon-2xs shrink-0 transition-transform`, u)),
      (t[3] = u),
      (t[4] = d));
  let f;
  t[5] === d
    ? (f = t[6])
    : ((f = (0, Z.jsx)(_, { className: d })), (t[5] = d), (t[6] = f));
  let p;
  t[7] !== o || t[8] !== c || t[9] !== f
    ? ((p = (0, Z.jsxs)(`button`, {
        type: `button`,
        className: `flex w-full cursor-interaction items-center justify-between gap-3 px-3 py-2 text-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring`,
        onClick: o,
        children: [c, f],
      })),
      (t[7] = o),
      (t[8] = c),
      (t[9] = f),
      (t[10] = p))
    : (p = t[10]);
  let m;
  t[11] !== n || t[12] !== r || t[13] !== a
    ? ((m = r
        ? (0, Z.jsxs)(`div`, {
            className: `space-y-2 border-t border-text-warning/20 px-3 py-2 text-sm text-secondary`,
            children: [a.map(wt), n.map(Ct)],
          })
        : null),
      (t[11] = n),
      (t[12] = r),
      (t[13] = a),
      (t[14] = m))
    : (m = t[14]);
  let h;
  return (
    t[15] !== p || t[16] !== m
      ? ((h = (0, Z.jsxs)(`div`, {
          className: `overflow-hidden rounded-lg border border-text-warning/30`,
          children: [p, m],
        })),
        (t[15] = p),
        (t[16] = m),
        (t[17] = h))
      : (h = t[17]),
    h
  );
}
function Ct(e) {
  return (0, Z.jsx)(
    `div`,
    {
      children: (0, Z.jsx)(y, {
        id: `settings.hooks.issues.error`,
        defaultMessage: `{path}: {message}`,
        description: `Expanded hook error detail`,
        values: { path: e.path, message: e.message },
      }),
    },
    `${e.path}:${e.message}`,
  );
}
function wt(e) {
  return (0, Z.jsx)(`div`, { children: e }, e);
}
var Tt, Et, Z;
function Dt() {
  return (Dt = e(() => {
    ((Tt = fe()),
      u(),
      M(),
      oe(),
      (Et = G()),
      x(),
      I(),
      Pe(),
      S(),
      pe(),
      z(),
      T(),
      v(),
      Ve(),
      Ge(),
      o(),
      r(),
      at(),
      lt(),
      $e(),
      Oe(),
      (Z = q()));
  }))();
}
function Ot(e) {
  let t = (0, Q.c)(72),
    {
      entries: n,
      hostId: r,
      isRemoteHost: i,
      isLoadingProjectRoots: a,
      loadError: o,
      isLoading: s,
      isRefreshing: c,
      projectRootLabels: l,
      projectRoots: u,
      selectedSourceSection: d,
      onSelectSourceSection: f,
      onRefreshHooks: p,
      onToggleHookEnabled: m,
      onTrustHook: _,
    } = e,
    v = E(),
    x;
  t[0] !== r || t[1] !== u
    ? ((x = { hostId: r, roots: u }), (t[0] = r), (t[1] = u), (t[2] = x))
    : (x = t[2]);
  let { data: S } = ae(x),
    C;
  t[3] === v
    ? (C = t[4])
    : ((C = v.formatMessage({
        id: `settings.hooks.refresh`,
        defaultMessage: `Reload hooks`,
        description: `Button label to reload hooks for the visible projects`,
      })),
      (t[3] = v),
      (t[4] = C));
  let w = C,
    T,
    D,
    k,
    A,
    j,
    M,
    N,
    P,
    I;
  if (t[5] !== n || t[6] !== S || t[7] !== s || t[8] !== l || t[9] !== d) {
    ((P = n == null || s ? [] : Ye(n)),
      (D = new Map(S?.map(At))),
      (T = []),
      (k = []),
      (A = null),
      (j = null));
    for (let e of P)
      bb0: switch (e.id) {
        case `plugin`:
          A = e;
          break bb0;
        case `project`:
          j = e;
          break bb0;
        case `user`:
        case `admin`:
          T.push(e);
          break bb0;
        case `sessionFlags`:
        case `unknown`:
          k.push(e);
      }
    ((M = Xe(P, d)),
      (N =
        d?.source === `plugin` && d.pluginId != null
          ? D.get(d.pluginId)
          : void 0),
      (I = Wt({ entry: M, plugin: N, projectRootLabels: l, selection: d })),
      (t[5] = n),
      (t[6] = S),
      (t[7] = s),
      (t[8] = l),
      (t[9] = d),
      (t[10] = T),
      (t[11] = D),
      (t[12] = k),
      (t[13] = A),
      (t[14] = j),
      (t[15] = M),
      (t[16] = N),
      (t[17] = P),
      (t[18] = I));
  } else
    ((T = t[10]),
      (D = t[11]),
      (k = t[12]),
      (A = t[13]),
      (j = t[14]),
      (M = t[15]),
      (N = t[16]),
      (P = t[17]),
      (I = t[18]));
  let L = I,
    R;
  t[19] !== r || t[20] !== d
    ? ((R =
        d?.source === `plugin` && d.pluginId != null
          ? xe({ hostId: r, pluginId: d.pluginId, breadcrumb: `settings` })
          : void 0),
      (t[19] = r),
      (t[20] = d),
      (t[21] = R))
    : (R = t[21]);
  let z = R,
    B = null;
  if (d?.source === `plugin`) {
    let e;
    (t[22] === N
      ? (e = t[23])
      : ((e = (0, $.jsx)(Ft, { plugin: N })), (t[22] = N), (t[23] = e)),
      (B = e));
  } else if (d != null) {
    let e;
    (t[24] === d.source
      ? (e = t[25])
      : ((e = Rt(d.source)), (t[24] = d.source), (t[25] = e)),
      (B = e));
  }
  let V = null;
  if (d?.source === `project`) V = d.projectRoot;
  else if (d != null) {
    let e;
    (t[26] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(y, {
          id: `settings.hooks.source.sharedProjects`,
          defaultMessage: `All projects`,
          description: `Label for hook sources that apply across every project`,
        })),
        (t[26] = e))
      : (e = t[26]),
      (V = e));
  }
  let H = `none`;
  if (d?.source === `project`) H = d.projectRoot;
  else if (d?.source === `plugin`) {
    H = `plugin`;
    let e = d.pluginId;
    e !== void 0 && (H = `plugin:${e ?? `unknown`}`);
  } else d != null && (H = d.source);
  let U;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, $.jsx)(Ie, {
        children: (0, $.jsx)(y, {
          id: `settings.hooks.loading.label`,
          defaultMessage: `Loading hooks…`,
          description: `Label while hooks are loading`,
        }),
      })),
      (t[27] = U))
    : (U = t[27]);
  let te = U,
    ne;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = (0, $.jsx)(Ce, { slug: Kt })), (t[28] = ne))
    : (ne = t[28]);
  let W;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, $.jsx)(y, {
        id: `settings.hooks.subtitle`,
        defaultMessage: `Manage lifecycle hooks from config and enabled plugins. <a>Learn more</a>`,
        description: `Subtitle for hooks settings`,
        values: { a: kt },
      })),
      (t[29] = W))
    : (W = t[29]);
  let G = u == null || u.length === 0 || s || c,
    re;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = (0, $.jsx)(h, { "aria-hidden": !1, asset: ee })), (t[30] = re))
    : (re = t[30]);
  let K;
  t[31] !== p || t[32] !== w || t[33] !== G
    ? ((K = (0, $.jsx)(g, {
        "aria-label": w,
        color: `ghost`,
        disabled: G,
        onClick: p,
        size: `icon`,
        children: re,
      })),
      (t[31] = p),
      (t[32] = w),
      (t[33] = G),
      (t[34] = K))
    : (K = t[34]);
  let ie;
  t[35] !== w || t[36] !== K
    ? ((ie = (0, $.jsx)(F, { tooltipContent: w, children: K })),
      (t[35] = w),
      (t[36] = K),
      (t[37] = ie))
    : (ie = t[37]);
  let q;
  t[38] !== T ||
  t[39] !== D ||
  t[40] !== s ||
  t[41] !== a ||
  t[42] !== o ||
  t[43] !== f ||
  t[44] !== k ||
  t[45] !== A ||
  t[46] !== l ||
  t[47] !== u ||
  t[48] !== j ||
  t[49] !== P
    ? ((q =
        u == null && a
          ? te
          : u == null || u.length === 0
            ? (0, $.jsx)(jt, {})
            : o == null
              ? s
                ? te
                : P.length === 0
                  ? (0, $.jsx)(jt, {})
                  : (0, $.jsxs)($.Fragment, {
                      children: [
                        T.length > 0
                          ? (0, $.jsx)(Mt, {
                              title: (0, $.jsx)(y, {
                                id: `settings.hooks.source.globalConfig`,
                                defaultMessage: `From Config`,
                                description: `Group heading for hooks from global user and admin config`,
                              }),
                              sections: T,
                              onSelectSourceSection: f,
                            })
                          : null,
                        A == null
                          ? null
                          : (0, $.jsx)(Nt, {
                              installedPluginsById: D,
                              section: A,
                              onSelectSourceSection: f,
                            }),
                        j == null
                          ? null
                          : (0, $.jsx)(It, {
                              section: j,
                              projectRootLabels: l,
                              onSelectSourceSection: f,
                            }),
                        k.length > 0
                          ? (0, $.jsx)(Mt, {
                              title: (0, $.jsx)(y, {
                                id: `settings.hooks.source.otherSources`,
                                defaultMessage: `Other sources`,
                                description: `Group heading for hooks from uncommon sources`,
                              }),
                              sections: k,
                              onSelectSourceSection: f,
                            })
                          : null,
                      ],
                    })
              : (0, $.jsx)(O, {
                  children: (0, $.jsx)(b, {
                    label: (0, $.jsx)(y, {
                      id: `settings.hooks.loadError.label`,
                      defaultMessage: `Could not load hooks`,
                      description: `Label when hooks settings fails to load hooks`,
                    }),
                    description: (0, $.jsx)(`span`, {
                      className: `[text-wrap:wrap] break-words`,
                      children: o.message,
                    }),
                    control: null,
                  }),
                })),
      (t[38] = T),
      (t[39] = D),
      (t[40] = s),
      (t[41] = a),
      (t[42] = o),
      (t[43] = f),
      (t[44] = k),
      (t[45] = A),
      (t[46] = l),
      (t[47] = u),
      (t[48] = j),
      (t[49] = P),
      (t[50] = q))
    : (q = t[50]);
  let oe = d != null && (s || M != null),
    J;
  t[51] === f
    ? (J = t[52])
    : ((J = () => {
        f(null);
      }),
      (t[51] = f),
      (t[52] = J));
  let Y;
  t[53] !== r ||
  t[54] !== s ||
  t[55] !== i ||
  t[56] !== o ||
  t[57] !== m ||
  t[58] !== _ ||
  t[59] !== M ||
  t[60] !== H ||
  t[61] !== V ||
  t[62] !== L ||
  t[63] !== z ||
  t[64] !== B ||
  t[65] !== oe ||
  t[66] !== J
    ? ((Y = (0, $.jsx)(
        gt,
        {
          entry: M,
          hostId: r,
          isOpen: oe,
          isLoading: s,
          isRemoteHost: i,
          loadError: o,
          title: L,
          titleHref: z,
          titleIcon: B,
          subtitle: V,
          onClose: J,
          onToggleHookEnabled: m,
          onTrustHook: _,
        },
        H,
      )),
      (t[53] = r),
      (t[54] = s),
      (t[55] = i),
      (t[56] = o),
      (t[57] = m),
      (t[58] = _),
      (t[59] = M),
      (t[60] = H),
      (t[61] = V),
      (t[62] = L),
      (t[63] = z),
      (t[64] = B),
      (t[65] = oe),
      (t[66] = J),
      (t[67] = Y))
    : (Y = t[67]);
  let se;
  return (
    t[68] !== ie || t[69] !== q || t[70] !== Y
      ? ((se = (0, $.jsxs)(De, {
          title: ne,
          subtitleClassName: `whitespace-normal`,
          subtitle: W,
          action: ie,
          children: [q, Y],
        })),
        (t[68] = ie),
        (t[69] = q),
        (t[70] = Y),
        (t[71] = se))
      : (se = t[71]),
    se
  );
}
function kt(e) {
  return (0, $.jsx)(
    `a`,
    {
      className: `inline-flex text-info`,
      href: we,
      target: `_blank`,
      rel: `noreferrer`,
      children: e,
    },
    `learn-more`,
  );
}
function At(e) {
  return [e.plugin.id, e];
}
function jt() {
  let e = (0, Q.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(O, {
          children: (0, $.jsx)(b, {
            label: (0, $.jsx)(y, {
              id: `settings.hooks.emptyHooks.label`,
              defaultMessage: `No hooks found`,
              description: `Label when known projects do not have hooks or hook load issues`,
            }),
            description: (0, $.jsx)(y, {
              id: `settings.hooks.emptyHooks.description`,
              defaultMessage: `Configured hooks will appear here`,
              description: `Description when no hooks are configured`,
            }),
            control: null,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Mt(e) {
  let t = (0, Q.c)(12),
    { sections: n, title: r, onSelectSourceSection: i } = e,
    a;
  t[0] === r
    ? (a = t[1])
    : ((a = (0, $.jsx)(X.Header, { title: r })), (t[0] = r), (t[1] = a));
  let o;
  if (t[2] !== i || t[3] !== n) {
    let e;
    (t[5] === i
      ? (e = t[6])
      : ((e = (e) =>
          (0, $.jsx)(Lt, { section: e, onSelectSourceSection: i }, e.id)),
        (t[5] = i),
        (t[6] = e)),
      (o = n.map(e)),
      (t[2] = i),
      (t[3] = n),
      (t[4] = o));
  } else o = t[4];
  let s;
  t[7] === o
    ? (s = t[8])
    : ((s = (0, $.jsx)(X.Content, {
        children: (0, $.jsx)(O, { children: o }),
      })),
      (t[7] = o),
      (t[8] = s));
  let c;
  return (
    t[9] !== a || t[10] !== s
      ? ((c = (0, $.jsxs)(X, { children: [a, s] })),
        (t[9] = a),
        (t[10] = s),
        (t[11] = c))
      : (c = t[11]),
    c
  );
}
function Nt(e) {
  let t = (0, Q.c)(10),
    { installedPluginsById: n, section: r, onSelectSourceSection: i } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(X.Header, {
        title: (0, $.jsx)(y, {
          id: `settings.hooks.source.plugins`,
          defaultMessage: `From Plugins`,
          description: `Group heading for hooks installed by plugins`,
        }),
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  if (t[1] !== n || t[2] !== i || t[3] !== r.pluginEntries) {
    let e;
    (t[5] !== n || t[6] !== i
      ? ((e = (e) =>
          (0, $.jsx)(
            Pt,
            {
              plugin: e.pluginId == null ? void 0 : n.get(e.pluginId),
              pluginEntry: e,
              onSelectSourceSection: i,
            },
            e.pluginId ?? `unknown-plugin`,
          )),
        (t[5] = n),
        (t[6] = i),
        (t[7] = e))
      : (e = t[7]),
      (o = r.pluginEntries.map(e)),
      (t[1] = n),
      (t[2] = i),
      (t[3] = r.pluginEntries),
      (t[4] = o));
  } else o = t[4];
  let s;
  return (
    t[8] === o
      ? (s = t[9])
      : ((s = (0, $.jsxs)(X, {
          children: [
            a,
            (0, $.jsx)(X.Content, { children: (0, $.jsx)(O, { children: o }) }),
          ],
        })),
        (t[8] = o),
        (t[9] = s)),
    s
  );
}
function Pt(e) {
  let n = (0, Q.c)(23),
    { plugin: r, pluginEntry: i, onSelectSourceSection: a } = e,
    o = E(),
    s;
  n[0] !== o || n[1] !== r || n[2] !== i.pluginId
    ? ((s =
        (r == null ? void 0 : _e(r)) ??
        ot(i.pluginId) ??
        o.formatMessage({
          id: `settings.hooks.source.unknownPlugin`,
          defaultMessage: `Unknown plugin`,
          description: `Fallback label for plugin hooks without a plugin id`,
        })),
      (n[0] = o),
      (n[1] = r),
      (n[2] = i.pluginId),
      (n[3] = s))
    : (s = n[3]);
  let c = s,
    l;
  n[4] === i.entry
    ? (l = n[5])
    : ((l = Qe(i.entry)), (n[4] = i.entry), (n[5] = l));
  let u = l,
    d;
  n[6] === r
    ? (d = n[7])
    : ((d = (0, $.jsx)(Ft, { plugin: r })), (n[6] = r), (n[7] = d));
  let f;
  n[8] === c
    ? (f = n[9])
    : ((f = (0, $.jsx)(`span`, { className: `block truncate`, children: c })),
      (n[8] = c),
      (n[9] = f));
  let p;
  n[10] === i.entry.hooks.length
    ? (p = n[11])
    : ((p = (0, $.jsx)(Bt, { count: i.entry.hooks.length })),
      (n[10] = i.entry.hooks.length),
      (n[11] = p));
  let m;
  n[12] === u
    ? (m = n[13])
    : ((m = (0, $.jsx)(Vt, { summary: u })), (n[12] = u), (n[13] = m));
  let h;
  n[14] !== a || n[15] !== i.pluginId
    ? ((h = () => {
        a({ source: `plugin`, pluginId: i.pluginId });
      }),
      (n[14] = a),
      (n[15] = i.pluginId),
      (n[16] = h))
    : (h = n[16]);
  let g;
  return (
    n[17] !== d || n[18] !== f || n[19] !== p || n[20] !== m || n[21] !== h
      ? ((g = (0, $.jsx)(t, {
          edgeRounding: `surface`,
          icon: d,
          label: f,
          description: p,
          trailing: m,
          onClick: h,
        })),
        (n[17] = d),
        (n[18] = f),
        (n[19] = p),
        (n[20] = m),
        (n[21] = h),
        (n[22] = g))
      : (g = n[22]),
    g
  );
}
function Ft(e) {
  let t = (0, Q.c)(5),
    { plugin: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, $.jsx)(se, { className: `icon-sm text-secondary` })),
      (t[0] = r))
    : (r = t[0]);
  let i = n?.plugin.name,
    a = n?.logoDarkPath,
    o = n?.logoPath,
    s;
  return (
    t[1] !== i || t[2] !== a || t[3] !== o
      ? ((s = (0, $.jsx)(be, {
          alt: ``,
          className: `icon-sm`,
          fallback: r,
          knownAppId: i,
          logoDarkUrl: a,
          logoUrl: o,
        })),
        (t[1] = i),
        (t[2] = a),
        (t[3] = o),
        (t[4] = s))
      : (s = t[4]),
    s
  );
}
function It(e) {
  let t = (0, Q.c)(10),
    { section: n, projectRootLabels: r, onSelectSourceSection: i } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(X.Header, {
        title: (0, $.jsx)(y, {
          id: `settings.hooks.source.projects`,
          defaultMessage: `From Projects`,
          description: `Group heading for hooks from project config files`,
        }),
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  if (t[1] !== i || t[2] !== r || t[3] !== n.projectEntries) {
    let e;
    (t[5] !== i || t[6] !== r
      ? ((e = (e) =>
          (0, $.jsx)(
            zt,
            { entry: e, projectRootLabels: r, onSelectSourceSection: i },
            e.cwd,
          )),
        (t[5] = i),
        (t[6] = r),
        (t[7] = e))
      : (e = t[7]),
      (o = n.projectEntries.map(e)),
      (t[1] = i),
      (t[2] = r),
      (t[3] = n.projectEntries),
      (t[4] = o));
  } else o = t[4];
  let s;
  return (
    t[8] === o
      ? (s = t[9])
      : ((s = (0, $.jsxs)(X, {
          children: [
            a,
            (0, $.jsx)(X.Content, { children: (0, $.jsx)(O, { children: o }) }),
          ],
        })),
        (t[8] = o),
        (t[9] = s)),
    s
  );
}
function Lt(e) {
  let n = (0, Q.c)(19),
    { section: r, onSelectSourceSection: i } = e,
    a = r.id,
    o = r.entry,
    s;
  n[0] === o ? (s = n[1]) : ((s = Qe(o)), (n[0] = o), (n[1] = s));
  let c = s,
    l;
  n[2] === a ? (l = n[3]) : ((l = Rt(a)), (n[2] = a), (n[3] = l));
  let u;
  n[4] === a
    ? (u = n[5])
    : ((u = (0, $.jsx)(ft, { source: a })), (n[4] = a), (n[5] = u));
  let d;
  n[6] === o.hooks.length
    ? (d = n[7])
    : ((d = (0, $.jsx)(Bt, { count: o.hooks.length })),
      (n[6] = o.hooks.length),
      (n[7] = d));
  let f;
  n[8] === c
    ? (f = n[9])
    : ((f = (0, $.jsx)(Vt, { summary: c })), (n[8] = c), (n[9] = f));
  let p;
  n[10] !== i || n[11] !== a
    ? ((p = () => {
        i({ source: a });
      }),
      (n[10] = i),
      (n[11] = a),
      (n[12] = p))
    : (p = n[12]);
  let m;
  return (
    n[13] !== l || n[14] !== u || n[15] !== d || n[16] !== f || n[17] !== p
      ? ((m = (0, $.jsx)(t, {
          edgeRounding: `surface`,
          icon: l,
          label: u,
          description: d,
          trailing: f,
          onClick: p,
        })),
        (n[13] = l),
        (n[14] = u),
        (n[15] = d),
        (n[16] = f),
        (n[17] = p),
        (n[18] = m))
      : (m = n[18]),
    m
  );
}
function Rt(e) {
  let t = `icon-sm text-secondary`;
  switch (e) {
    case `plugin`:
      return (0, $.jsx)(se, { className: t });
    case `user`:
      return (0, $.jsx)(P, { className: t });
    case `admin`:
      return (0, $.jsx)(We, { className: t });
    case `project`:
      return (0, $.jsx)(Y, { className: t });
    case `sessionFlags`:
    case `unknown`:
      return (0, $.jsx)(Je, { className: t });
  }
}
function zt(e) {
  let n = (0, Q.c)(20),
    { entry: r, projectRootLabels: i, onSelectSourceSection: a } = e,
    o;
  n[0] === r ? (o = n[1]) : ((o = Qe(r)), (n[0] = r), (n[1] = o));
  let s = o,
    c;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $.jsx)(Y, { className: `icon-sm text-secondary` })), (n[2] = c))
    : (c = n[2]);
  let l;
  n[3] !== r.cwd || n[4] !== i
    ? ((l = Ut(r.cwd, i)), (n[3] = r.cwd), (n[4] = i), (n[5] = l))
    : (l = n[5]);
  let u;
  n[6] === l
    ? (u = n[7])
    : ((u = (0, $.jsx)(`span`, { className: `block truncate`, children: l })),
      (n[6] = l),
      (n[7] = u));
  let d;
  n[8] === r.hooks.length
    ? (d = n[9])
    : ((d = (0, $.jsx)(Bt, { count: r.hooks.length })),
      (n[8] = r.hooks.length),
      (n[9] = d));
  let f;
  n[10] === s
    ? (f = n[11])
    : ((f = (0, $.jsx)(Vt, { summary: s })), (n[10] = s), (n[11] = f));
  let p;
  n[12] !== r.cwd || n[13] !== a
    ? ((p = () => {
        a({ source: `project`, projectRoot: r.cwd });
      }),
      (n[12] = r.cwd),
      (n[13] = a),
      (n[14] = p))
    : (p = n[14]);
  let m;
  return (
    n[15] !== u || n[16] !== d || n[17] !== f || n[18] !== p
      ? ((m = (0, $.jsx)(t, {
          edgeRounding: `surface`,
          icon: c,
          label: u,
          description: d,
          trailing: f,
          onClick: p,
        })),
        (n[15] = u),
        (n[16] = d),
        (n[17] = f),
        (n[18] = p),
        (n[19] = m))
      : (m = n[19]),
    m
  );
}
function Bt(e) {
  let t = (0, Q.c)(2),
    { count: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, $.jsx)(y, {
          id: `settings.hooks.source.hookCount`,
          defaultMessage: `{count, plural, one {# hook} other {# hooks}}`,
          description: `Short hook count shown under a hook source row`,
          values: { count: n },
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Vt(e) {
  let t = (0, Q.c)(5),
    { summary: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = (0, $.jsx)(Ht, { summary: n })), (t[0] = n), (t[1] = r));
  let i;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(le, {
        className: `shrink-0 -rotate-90`,
        "aria-hidden": !1,
        legacyIcon: _,
        asset16: D,
        legacyClassName: `icon-2xs`,
      })),
      (t[2] = i))
    : (i = t[2]);
  let a;
  return (
    t[3] === r
      ? (a = t[4])
      : ((a = (0, $.jsxs)(`div`, {
          className: `flex items-center gap-3`,
          children: [r, i],
        })),
        (t[3] = r),
        (t[4] = a)),
    a
  );
}
function Ht(e) {
  let t = (0, Q.c)(6),
    { summary: n } = e,
    r = E();
  if (n == null || (n.issueCount === 0 && n.needsReview === 0)) return null;
  let i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(He, { className: `icon-2xs shrink-0 text-warning` })),
      (t[0] = i))
    : (i = t[0]);
  let a;
  t[1] !== r || t[2] !== n
    ? ((a = pt(n, r)), (t[1] = r), (t[2] = n), (t[3] = a))
    : (a = t[3]);
  let o;
  return (
    t[4] === a
      ? (o = t[5])
      : ((o = (0, $.jsxs)(`div`, {
          className: `flex shrink-0 items-center gap-3 text-sm whitespace-nowrap text-default`,
          children: [
            i,
            (0, $.jsx)(`span`, {
              className: `max-[30rem]:hidden`,
              children: a,
            }),
          ],
        })),
        (t[4] = a),
        (t[5] = o)),
    o
  );
}
function Ut(e, t) {
  return t?.[e] ?? Ne(e) ?? e;
}
function Wt({ entry: e, plugin: t, projectRootLabels: n, selection: r }) {
  if (r == null) return null;
  if (r.source === `project`) return Ut(r.projectRoot, n);
  if (r.source === `plugin`) {
    if (t != null) return _e(t);
    let n = r.pluginId === void 0 ? null : ot(r.pluginId);
    if ((n == null && e != null && (n = Gt(e.hooks)), n != null)) return n;
  }
  return (0, $.jsx)(ft, { source: r.source });
}
function Gt(e) {
  let t = null;
  for (let n of e) {
    let e = ot(n.pluginId);
    if (e == null || (t != null && t !== e)) return null;
    t = e;
  }
  return t;
}
var Q, $, Kt;
function qt() {
  return (qt = e(() => {
    ((Q = fe()),
      a(),
      n(),
      Ae(),
      x(),
      je(),
      Ee(),
      S(),
      T(),
      te(),
      C(),
      me(),
      Ue(),
      v(),
      W(),
      qe(),
      B(),
      Ve(),
      ge(),
      L(),
      Le(),
      Te(),
      ke(),
      o(),
      ye(),
      r(),
      at(),
      ht(),
      $e(),
      Dt(),
      dt(),
      ($ = q()),
      (Kt = `hooks-settings`));
  }))();
}
function Jt() {
  let e = (0, Yt.c)(47),
    t = ce(s),
    n = E(),
    r = ue(),
    [i, a] = re(),
    o = ne(),
    { selectedHostId: c, setSelectedHostId: l } = ve(),
    u = de(c),
    d = he(H),
    f = he(N),
    p = d?.type === `local` ? (f[d.projectId]?.rootPaths ?? []) : [],
    h = he(ie),
    g;
  e[0] === c ? (g = e[1]) : ((g = { hostId: c }), (e[0] = c), (e[1] = g));
  let { data: _, isPending: v } = U(m, g),
    y;
  e[2] === i ? (y = e[3]) : ((y = i.get(`hostId`)), (e[2] = i), (e[3] = y));
  let b = y,
    x = b == null || b === c,
    S = x ? i.get(`projectRoot`) : null,
    ee = x ? i.get(`pluginId`) : null,
    C = [];
  c === `local` ? (C = p) : h?.hostId === c && (C = [h.remotePath]);
  let w = _ == null ? void 0 : tt(_.roots, C, S),
    T = x
      ? nt({
          pluginId: ee,
          source: i.get(`source`),
          projectRoot: S,
          projectRoots: w,
        })
      : null,
    D;
  e[4] !== w || e[5] !== c
    ? ((D = { hostId: c, cwds: w }), (e[4] = w), (e[5] = c), (e[6] = D))
    : (D = e[6]);
  let O = U(Re, D),
    k;
  e[7] === l
    ? (k = e[8])
    : ((k = (e) => {
        l(e);
      }),
      (e[7] = l),
      (e[8] = k));
  let A = (0, Xt.useEffectEvent)(k),
    j;
  e[9] !== o || e[10] !== c || e[11] !== b || e[12] !== A
    ? ((j = () => {
        if (b != null && b !== c) {
          A(b);
          return;
        }
        Me(o, c, { refetchType: `active` });
      }),
      (e[9] = o),
      (e[10] = c),
      (e[11] = b),
      (e[12] = A),
      (e[13] = j))
    : (j = e[13]);
  let M;
  (e[14] !== r.key || e[15] !== o || e[16] !== c || e[17] !== b
    ? ((M = [r.key, o, c, b]),
      (e[14] = r.key),
      (e[15] = o),
      (e[16] = c),
      (e[17] = b),
      (e[18] = M))
    : (M = e[18]),
    (0, Xt.useEffect)(j, M));
  let P = U(Be, c),
    F;
  e[19] !== O || e[20] !== n || e[21] !== o || e[22] !== t || e[23] !== c
    ? ((F = () => {
        O.refetch().then(async (e) => {
          e.isSuccess &&
            (await Me(o, c, { broadcast: !0, refetchType: `none` }),
            t.get(R).success(
              n.formatMessage({
                id: `settings.hooks.refresh.success`,
                defaultMessage: `Refreshed hooks`,
                description: `Success toast shown after manually refreshing hooks`,
              }),
            ));
        });
      }),
      (e[19] = O),
      (e[20] = n),
      (e[21] = o),
      (e[22] = t),
      (e[23] = c),
      (e[24] = F))
    : (F = e[24]);
  let I = F,
    L;
  e[25] !== i || e[26] !== c || e[27] !== a
    ? ((L = (e) => {
        let t = new URLSearchParams(i);
        (rt(t, c, e), a(t, { replace: !0 }));
      }),
      (e[25] = i),
      (e[26] = c),
      (e[27] = a),
      (e[28] = L))
    : (L = e[28]);
  let z = L,
    B = O.data?.data,
    V = u.kind !== `local`,
    te = O.isFetching && !O.isPending,
    W = _?.labels,
    G,
    K;
  e[29] === P
    ? ((G = e[30]), (K = e[31]))
    : ((G = (e, t) => {
        P.mutate([{ key: e.key, enabled: t }]);
      }),
      (K = (e) => {
        P.mutate([{ key: e.key, trustedHash: e.currentHash }]);
      }),
      (e[29] = P),
      (e[30] = G),
      (e[31] = K));
  let ae;
  return (
    e[32] !== I ||
    e[33] !== z ||
    e[34] !== O.error ||
    e[35] !== O.isPending ||
    e[36] !== v ||
    e[37] !== w ||
    e[38] !== c ||
    e[39] !== T ||
    e[40] !== te ||
    e[41] !== W ||
    e[42] !== G ||
    e[43] !== K ||
    e[44] !== B ||
    e[45] !== V
      ? ((ae = (0, Zt.jsx)(Ot, {
          entries: B,
          hostId: c,
          isRemoteHost: V,
          isLoadingProjectRoots: v,
          loadError: O.error,
          isLoading: O.isPending,
          isRefreshing: te,
          projectRootLabels: W,
          projectRoots: w,
          selectedSourceSection: T,
          onSelectSourceSection: z,
          onRefreshHooks: I,
          onToggleHookEnabled: G,
          onTrustHook: K,
        })),
        (e[32] = I),
        (e[33] = z),
        (e[34] = O.error),
        (e[35] = O.isPending),
        (e[36] = v),
        (e[37] = w),
        (e[38] = c),
        (e[39] = T),
        (e[40] = te),
        (e[41] = W),
        (e[42] = G),
        (e[43] = K),
        (e[44] = B),
        (e[45] = V),
        (e[46] = ae))
      : (ae = e[46]),
    ae
  );
}
var Yt, Xt, Zt;
function Qt() {
  return (Qt = e(() => {
    ((Yt = fe()),
      J(),
      oe(),
      (Xt = G()),
      x(),
      I(),
      k(),
      d(),
      j(),
      Se(),
      f(),
      $e(),
      Oe(),
      it(),
      qt(),
      (Zt = q()));
  }))();
}
Qt();
export { Jt as HooksSettings };
//# sourceMappingURL=hooks-settings-bd3c314deb59.js.map
