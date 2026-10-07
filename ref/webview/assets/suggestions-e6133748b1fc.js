import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $7 as t,
  $Rt as n,
  $ft as r,
  BMt as i,
  Bvt as a,
  GJt as o,
  Gvt as s,
  H7 as c,
  HMt as l,
  Hcn as u,
  I1t as d,
  KJt as f,
  KNt as p,
  L5 as m,
  M2 as h,
  ME as g,
  MKt as _,
  N2 as v,
  N5t as y,
  Nin as b,
  Oin as x,
  PE as S,
  Q3 as C,
  Qpt as w,
  Rin as T,
  U7 as E,
  Ucn as D,
  V7 as O,
  VMt as k,
  WMt as A,
  Xft as j,
  YH as M,
  YV as N,
  ZRt as P,
  ZS as F,
  _tt as I,
  bE as ee,
  cfn as L,
  dUt as te,
  dYt as R,
  djt as z,
  e6 as ne,
  eC as re,
  eU as ie,
  eln as B,
  f7t as ae,
  fjt as oe,
  iOt as se,
  j2 as V,
  l6 as ce,
  m7t as le,
  mkt as ue,
  nMt as de,
  oUt as fe,
  ptt as pe,
  qG as me,
  qMt as he,
  qV as ge,
  sOt as _e,
  sfn as H,
  tC as U,
  tH as ve,
  uYt as ye,
  ukt as be,
  v7 as xe,
  vYt as Se,
  vtt as W,
  xE as Ce,
  y7t as we,
} from "./app-shared-122c56612a72.js";
import {
  ALt as Te,
  Bjn as Ee,
  Cjn as De,
  OMn as Oe,
  SMn as ke,
  Trn as G,
  Vjn as K,
  a2t as Ae,
  aMn as je,
  bxt as Me,
  eMn as q,
  jLt as Ne,
  kMn as Pe,
  o2t as Fe,
  wMn as J,
  wjn as Ie,
  yrn as Le,
  yxt as Re,
} from "./app-initial-69cd8dbddec5.js";
import {
  M as ze,
  j as Be,
  ob as Y,
  sb as X,
  ub as Ve,
} from "./app-primary-1a9a7a89414a.js";
import {
  O as He,
  _ as Ue,
  d as We,
  f as Ge,
  g as Ke,
  h as qe,
  m as Je,
  p as Ye,
} from "./chatgpt_tpp-f471c7c8ab7d.js";
import { r as Xe } from "./state-56fce5fd92b1.js";
import {
  a as Ze,
  c as Qe,
  d as $e,
  f as et,
  i as tt,
  l as nt,
  m as rt,
  n as it,
  p as at,
  r as ot,
  s as st,
  t as ct,
  u as lt,
} from "./queries-8bb75661675a.js";
var ut, dt, ft;
function pt() {
  return (pt = e(() => {
    ((ut = `_list_dm3bp_1`),
      (dt = `_image_dm3bp_5`),
      (ft = { list: ut, image: dt }));
  }))();
}
function mt(e) {
  let t = (0, gt.c)(31),
    { accountId: n, plugin: r, facepile: i } = e,
    o = i !== void 0 && i,
    s = Ce(),
    {
      logo_url: c,
      logo_url_dark: l,
      composer_icon_url: d,
    } = r.release.interface,
    f = r.release.app_ids?.[0],
    p;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = z()), (t[0] = p))
    : (p = t[0]);
  let m = p,
    g;
  t[1] !== n || t[2] !== f
    ? ((g = [`plugins`, `enterprise-onboarding-artwork`, n, m, f]),
      (t[1] = n),
      (t[2] = f),
      (t[3] = g))
    : (g = t[3]);
  let _ = f != null && c == null && d == null,
    v;
  t[4] !== n || t[5] !== f
    ? ((v = async (e) => {
        let { signal: t } = e;
        if (f == null) return null;
        let { apps: r } = await a.safePost(`/ps/apps/batch`, {
          surface: `onboarding`,
          additionalHeaders: { "ChatGPT-Account-ID": n, "X-OpenAI-Locale": m },
          requestBody: { app_ids: [f], include_tools: !1 },
          signal: t,
        });
        return (
          r.find((e) => {
            let { id: t } = e;
            return me(t) === me(f);
          }) ?? null
        );
      }),
      (t[4] = n),
      (t[5] = f),
      (t[6] = v))
    : (v = t[6]);
  let b;
  t[7] !== g || t[8] !== _ || t[9] !== v
    ? ((b = { queryKey: g, staleTime: 3e5, enabled: _, queryFn: v }),
      (t[7] = g),
      (t[8] = _),
      (t[9] = v),
      (t[10] = b))
    : (b = t[10]);
  let { data: x } = R(b),
    S = c ?? d ?? x?.icon_url,
    C = l ?? c ?? d ?? x?.icon_dark_url ?? x?.icon_url,
    w;
  if (
    t[11] !== C ||
    t[12] !== o ||
    t[13] !== s ||
    t[14] !== S ||
    t[15] !== r.id
  ) {
    let e = h(V(r.id))?.iconUrl ?? (s ? (C ?? S) : (S ?? C)),
      n = e?.startsWith(`/images/`) ? new URL(e, y).href : e,
      i = Oe(n),
      a;
    t[17] === o
      ? (a = t[18])
      : ((a = o
          ? (0, _t.jsx)(O, { className: `text-secondary` })
          : (0, _t.jsx)(E, { className: `text-secondary` })),
        (t[17] = o),
        (t[18] = a));
    let c = a;
    if (((w = c), i != null)) {
      let e;
      t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = /^link_/), (t[19] = e))
        : (e = t[19]);
      let n = { ...i, connectorId: i.connectorId.replace(e, ``) },
        r;
      (t[20] !== c || t[21] !== n
        ? ((r = (0, _t.jsx)(ht, { request: n, fallback: c })),
          (t[20] = c),
          (t[21] = n),
          (t[22] = r))
        : (r = t[22]),
        (w = r));
    } else if (n != null) {
      let e;
      (t[23] !== c || t[24] !== n
        ? ((e = (0, _t.jsx)(
            Te,
            { alt: ``, className: ft.image, src: n, fallback: c },
            n,
          )),
          (t[23] = c),
          (t[24] = n),
          (t[25] = e))
        : (e = t[25]),
        (w = e));
    }
    ((t[11] = C),
      (t[12] = o),
      (t[13] = s),
      (t[14] = S),
      (t[15] = r.id),
      (t[16] = w));
  } else w = t[16];
  let T;
  t[26] === o
    ? (T = t[27])
    : ((T = u(
        `relative flex shrink-0 items-center justify-center overflow-hidden bg-surface`,
        o
          ? `size-6 rounded-[9px] shadow-sm after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.10)]`
          : [`size-12 rounded-[13.5px]`, ft.list],
      )),
      (t[26] = o),
      (t[27] = T));
  let D;
  return (
    t[28] !== w || t[29] !== T
      ? ((D = (0, _t.jsx)(`span`, { className: T, children: w })),
        (t[28] = w),
        (t[29] = T),
        (t[30] = D))
      : (D = t[30]),
    D
  );
}
function ht(e) {
  let t = (0, gt.c)(3),
    { request: n, fallback: r } = e,
    i = je(n),
    a;
  return (
    t[0] !== r || t[1] !== i
      ? ((a =
          i == null
            ? r
            : (0, _t.jsx)(
                Te,
                { alt: ``, className: ft.image, src: i, fallback: r },
                i,
              )),
        (t[0] = r),
        (t[1] = i),
        (t[2] = a))
      : (a = t[2]),
    a
  );
}
var gt, _t;
function vt() {
  return (vt = e(() => {
    ((gt = H()),
      ye(),
      D(),
      Se(),
      Pe(),
      q(),
      s(),
      W(),
      Ne(),
      v(),
      oe(),
      ee(),
      pt(),
      (_t = B()));
  }))();
}
var yt, bt, xt;
function St() {
  return (St = e(() => {
    ((yt = `_skeleton_177a7_1`),
      (bt = `_shimmer_177a7_26`),
      (xt = { skeleton: yt, shimmer: bt }));
  }))();
}
function Ct(e) {
  let t = (0, Dt.c)(26),
    {
      roleLabel: n,
      title: r,
      isLoading: i,
      onBrowse: a,
      children: o,
      footer: s,
      additionalFooter: l,
    } = e,
    u = (0, Ot.useId)(),
    d = T(),
    f;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Z.jsx)(c, {})), (t[0] = f))
    : (f = t[0]);
  let p;
  t[1] !== d || t[2] !== n || t[3] !== r
    ? ((p =
        r ??
        (n == null
          ? (0, Z.jsx)(b, {
              id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.card.title.generic`,
              defaultMessage: `Plugins for your work`,
              description: `Heading above plugin recommendations for a user without a recognized role during Work onboarding.`,
            })
          : (0, Z.jsx)(b, {
              id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.card.title`,
              defaultMessage: `Plugins for {role} work`,
              description: `Heading above Work onboarding plugin recommendations. Role is a localized professional role label.`,
              values: { role: n.toLocaleLowerCase(d.locale) },
            }))),
      (t[1] = d),
      (t[2] = n),
      (t[3] = r),
      (t[4] = p))
    : (p = t[4]);
  let m;
  t[5] !== p || t[6] !== u
    ? ((m = (0, Z.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-1.5`,
        children: [
          f,
          (0, Z.jsx)(`h2`, {
            id: u,
            className: `m-0 truncate text-base leading-[25px] font-normal text-default`,
            children: p,
          }),
        ],
      })),
      (t[5] = p),
      (t[6] = u),
      (t[7] = m))
    : (m = t[7]);
  let h;
  t[8] !== l || t[9] !== i || t[10] !== a
    ? ((h =
        !i &&
        l == null &&
        a != null &&
        (0, Z.jsx)(`button`, {
          type: `button`,
          className: `shrink-0 cursor-interaction bg-transparent p-0 text-base leading-6 text-tertiary underline underline-offset-2 select-none focus-visible:outline-2 focus-visible:outline-offset-2`,
          onClick: a,
          children: (0, Z.jsx)(b, {
            id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.browse_all.link.label`,
            defaultMessage: `Browse all`,
            description: `Button opening the searchable plugin dialog during Work onboarding.`,
          }),
        })),
      (t[8] = l),
      (t[9] = i),
      (t[10] = a),
      (t[11] = h))
    : (h = t[11]);
  let g;
  t[12] !== m || t[13] !== h
    ? ((g = (0, Z.jsxs)(`header`, {
        className: `flex min-h-[57px] items-center justify-between gap-4 border-b border-subtle py-4 ps-4 pe-6`,
        children: [m, h],
      })),
      (t[12] = m),
      (t[13] = h),
      (t[14] = g))
    : (g = t[14]);
  let _;
  t[15] !== o || t[16] !== i
    ? ((_ = i ? (0, Z.jsx)(wt, {}) : o), (t[15] = o), (t[16] = i), (t[17] = _))
    : (_ = t[17]);
  let v;
  t[18] === s
    ? (v = t[19])
    : ((v =
        s != null &&
        (0, Z.jsx)(`footer`, {
          className: `flex justify-end border-t border-subtle p-4`,
          children: s,
        })),
      (t[18] = s),
      (t[19] = v));
  let y = !i && l,
    x;
  return (
    t[20] !== g || t[21] !== _ || t[22] !== v || t[23] !== y || t[24] !== u
      ? ((x = (0, Z.jsxs)(`section`, {
          className: `w-full overflow-hidden rounded-[28px] border border-default bg-surface shadow-[0_2px_6px_-1px_rgba(0,0,0,0.03)] [corner-shape:superellipse(1.1)]`,
          "aria-labelledby": u,
          children: [g, _, v, y],
        })),
        (t[20] = g),
        (t[21] = _),
        (t[22] = v),
        (t[23] = y),
        (t[24] = u),
        (t[25] = x))
      : (x = t[25]),
    x
  );
}
function wt(e) {
  let t = (0, Dt.c)(8),
    { browse: n } = e,
    r = n !== void 0 && n,
    i = !r && `px-2`,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = u(`flex flex-col py-2`, i)), (t[0] = i), (t[1] = a));
  let o;
  t[2] === r
    ? (o = t[3])
    : ((o = Array.from({ length: r ? 6 : 4 }, (e, t) =>
        (0, Z.jsxs)(
          `div`,
          {
            "aria-hidden": `true`,
            className: u(
              `flex h-16 items-center gap-4 px-2 py-2`,
              !r && `pe-4`,
            ),
            children: [
              (0, Z.jsx)(`div`, {
                className: u(`size-12 shrink-0`, xt.skeleton),
              }),
              (0, Z.jsxs)(`div`, {
                className: `min-w-0 flex-1`,
                children: [
                  (0, Z.jsx)(`div`, {
                    className: u(`h-4 w-32 max-w-full`, xt.skeleton),
                  }),
                  (0, Z.jsx)(`div`, {
                    className: u(`mt-1 h-3.5 w-3/4`, xt.skeleton),
                  }),
                ],
              }),
              (0, Z.jsx)(`div`, {
                className: u(`size-6 shrink-0`, xt.skeleton),
              }),
            ],
          },
          t,
        ),
      )),
      (t[2] = r),
      (t[3] = o));
  let s;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Z.jsx)(`span`, {
        className: `sr-only`,
        children: (0, Z.jsx)(b, {
          id: `chatgpt.tpp.initial_nux.apps.plugins.loading.label`,
          defaultMessage: `Loading plugins`,
          description: `Screen-reader status while available plugins load during ChatGPT Work onboarding.`,
        }),
      })),
      (t[4] = s))
    : (s = t[4]);
  let c;
  return (
    t[5] !== a || t[6] !== o
      ? ((c = (0, Z.jsxs)(`div`, {
          role: `status`,
          className: a,
          children: [o, s],
        })),
        (t[5] = a),
        (t[6] = o),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function Tt() {
  let e = (0, Dt.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(`div`, {
          className: `flex min-h-[272px] flex-1 items-center justify-center px-8 text-center text-sm text-tertiary`,
          children: (0, Z.jsx)(b, {
            id: `chatgpt.tpp.initial_nux.apps.empty_state.description`,
            defaultMessage: `No apps are available to connect`,
            description: `Centered empty-state message in ChatGPT Work onboarding when workspace controls leave no available plugin apps to connect.`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Et(e) {
  let n = (0, Dt.c)(50),
    {
      name: r,
      description: i,
      teammateCount: a,
      status: o,
      logo: s,
      onConnect: c,
      disabled: l,
      browse: d,
      showConnectedLabel: f,
    } = e,
    p = l !== void 0 && l,
    m = d !== void 0 && d,
    h = f !== void 0 && f,
    g = T(),
    _ =
      o === `disabled_by_admin` ||
      o === `plan_not_eligible` ||
      o === `unavailable`,
    v;
  if (_) {
    let e;
    n[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(b, {
          id: `chatgpt.tpp.initial_nux.apps.plugin.unavailable.label`,
          defaultMessage: `Unavailable`,
          description: `Status beside a plugin that cannot currently be connected during ChatGPT Work onboarding.`,
        })),
        (n[0] = e))
      : (e = n[0]);
    let t = e;
    if (!m && o === `disabled_by_admin`) {
      let e;
      (n[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(b, {
            id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.plugin.disabled_by_admin.label`,
            defaultMessage: `Disabled by admin`,
            description: `Status beside a Work onboarding recommendation disabled by the workspace administrator.`,
          })),
          (n[1] = e))
        : (e = n[1]),
        (t = e));
    } else if (!m && o === `plan_not_eligible`) {
      let e;
      (n[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(b, {
            id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.plugin.unavailable_for_plan.label`,
            defaultMessage: `Not available on your plan`,
            description: `Status beside a Work onboarding recommendation unavailable on the current ChatGPT plan.`,
          })),
          (n[2] = e))
        : (e = n[2]),
        (t = e));
    }
    let r;
    (n[3] === t
      ? (r = n[4])
      : ((r = (0, Z.jsx)(`span`, {
          className: `shrink-0 text-base leading-6 text-tertiary`,
          children: t,
        })),
        (n[3] = t),
        (n[4] = r)),
      (v = r));
  } else if (o === `connected` && h) {
    let e;
    (n[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsxs)(`span`, {
          className: `flex shrink-0 items-center gap-1 text-sm text-tertiary`,
          children: [
            (0, Z.jsx)(C, {}),
            (0, Z.jsx)(b, {
              id: `chatgpt.tpp.onboarding.plugins.connected.label`,
              defaultMessage: `Connected`,
              description: `Status beside a plugin when it is installed and its required apps are connected.`,
            }),
          ],
        })),
        (n[5] = e))
      : (e = n[5]),
      (v = e));
  } else if (o === `connected`) {
    let e;
    n[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(ne, {})), (n[6] = e))
      : (e = n[6]);
    let t;
    (n[7] === r
      ? (t = n[8])
      : ((t = (0, Z.jsxs)(`span`, {
          className: `flex size-9 shrink-0 items-center justify-center text-tertiary`,
          children: [
            e,
            (0, Z.jsx)(`span`, {
              className: `sr-only`,
              children: (0, Z.jsx)(b, {
                id: `chatgpt.tpp.initial_nux.apps.plugin_added.label`,
                defaultMessage: `{pluginName} added`,
                description: `Accessible status confirming the named plugin was connected during ChatGPT Work onboarding.`,
                values: { pluginName: r },
              }),
            }),
          ],
        })),
        (n[7] = r),
        (n[8] = t)),
      (v = t));
  } else {
    let e;
    n[9] !== g || n[10] !== r
      ? ((e = g.formatMessage(
          {
            id: `chatgpt.tpp.initial_nux.apps.connect_plugin.button.label`,
            defaultMessage: `Connect {pluginName}`,
            description: `Accessible label for connecting the named plugin during Enterprise Work onboarding.`,
          },
          { pluginName: r },
        )),
        (n[9] = g),
        (n[10] = r),
        (n[11] = e))
      : (e = n[11]);
    let i = p || o === `connecting`,
      a = o === `connecting`,
      s;
    n[12] !== p || n[13] !== c || n[14] !== o
      ? ((s = (e) => {
          if (p || o === `connecting`) {
            e.preventDefault();
            return;
          }
          c();
        }),
        (n[12] = p),
        (n[13] = c),
        (n[14] = o),
        (n[15] = s))
      : (s = n[15]);
    let l;
    n[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((l = (0, Z.jsx)(t, {})), (n[16] = l))
      : (l = n[16]);
    let u;
    (n[17] !== e || n[18] !== i || n[19] !== a || n[20] !== s
      ? ((u = (0, Z.jsx)(`button`, {
          type: `button`,
          className: `static inline-flex size-9 shrink-0 cursor-interaction items-center justify-center rounded-full text-default select-none after:absolute after:inset-0 after:z-10 after:rounded-2xl after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-2 aria-disabled:cursor-default`,
          "aria-label": e,
          "aria-disabled": i,
          "aria-busy": a,
          onClick: s,
          children: l,
        })),
        (n[17] = e),
        (n[18] = i),
        (n[19] = a),
        (n[20] = s),
        (n[21] = u))
      : (u = n[21]),
      (v = u));
  }
  let y = !m && `pe-4`,
    x =
      !_ &&
      o !== `connected` &&
      `cursor-interaction hover:bg-primary-ghost-hover focus-within:bg-primary-ghost-hover`,
    S;
  n[22] !== y || n[23] !== x
    ? ((S = u(
        `relative isolate flex h-16 items-center gap-4 rounded-2xl px-2 py-2`,
        y,
        x,
      )),
      (n[22] = y),
      (n[23] = x),
      (n[24] = S))
    : (S = n[24]);
  let w = _ && `opacity-50`,
    E;
  n[25] === w
    ? (E = n[26])
    : ((E = u(`shrink-0`, w)), (n[25] = w), (n[26] = E));
  let D;
  n[27] !== s || n[28] !== E
    ? ((D = (0, Z.jsx)(`div`, { className: E, children: s })),
      (n[27] = s),
      (n[28] = E),
      (n[29] = D))
    : (D = n[29]);
  let O = _ && `opacity-50`,
    k;
  n[30] === O
    ? (k = n[31])
    : ((k = u(`flex min-w-0 flex-1 flex-col gap-0.5`, O)),
      (n[30] = O),
      (n[31] = k));
  let A;
  n[32] === r
    ? (A = n[33])
    : ((A = (0, Z.jsx)(`div`, {
        className: `min-w-0 truncate text-base leading-6 font-normal text-default`,
        children: r,
      })),
      (n[32] = r),
      (n[33] = A));
  let j;
  n[34] === i
    ? (j = n[35])
    : ((j = (0, Z.jsx)(`div`, {
        className: `truncate text-sm leading-5 font-normal text-tertiary`,
        children: i,
      })),
      (n[34] = i),
      (n[35] = j));
  let M;
  n[36] !== k || n[37] !== A || n[38] !== j
    ? ((M = (0, Z.jsxs)(`div`, { className: k, children: [A, j] })),
      (n[36] = k),
      (n[37] = A),
      (n[38] = j),
      (n[39] = M))
    : (M = n[39]);
  let N;
  n[40] === a
    ? (N = n[41])
    : ((N =
        a != null &&
        (0, Z.jsxs)(`div`, {
          className: `flex max-w-[min(12rem,25cqw)] min-w-0 items-center gap-1 text-sm leading-5 font-normal text-tertiary @[32rem]:max-w-[min(16rem,40cqw)]`,
          children: [
            (0, Z.jsx)(xe, {}),
            (0, Z.jsx)(`span`, {
              className: `min-w-0 truncate @[32rem]:hidden`,
              children: (0, Z.jsx)(b, {
                id: `chatgpt.tpp.onboarding.plugins.social_proof.teammates.label`,
                defaultMessage: `{count, plural, one {# teammate} other {# teammates}}`,
                description: `Compact social proof beside a plugin connection action in a narrow Enterprise Work onboarding list. Count is the number of workspace members who connected its app, only shown at ten or more.`,
                values: { count: a },
              }),
            }),
            (0, Z.jsx)(`span`, {
              className: `hidden min-w-0 truncate @[32rem]:block`,
              children: (0, Z.jsx)(b, {
                id: `chatgpt.tpp.onboarding.plugins.social_proof.usage.label`,
                defaultMessage: `{count, plural, one {Used by # teammate} other {Used by # teammates}}`,
                description: `Social proof beside a plugin connection action in a wide Enterprise Work onboarding list. Count is the number of workspace members who connected its app, only shown at ten or more.`,
                values: { count: a },
              }),
            }),
          ],
        })),
      (n[40] = a),
      (n[41] = N));
  let P;
  n[42] !== v || n[43] !== N
    ? ((P = (0, Z.jsxs)(`div`, {
        className: `flex shrink-0 items-center gap-3`,
        children: [N, v],
      })),
      (n[42] = v),
      (n[43] = N),
      (n[44] = P))
    : (P = n[44]);
  let F;
  return (
    n[45] !== M || n[46] !== P || n[47] !== S || n[48] !== D
      ? ((F = (0, Z.jsxs)(`div`, { className: S, children: [D, M, P] })),
        (n[45] = M),
        (n[46] = P),
        (n[47] = S),
        (n[48] = D),
        (n[49] = F))
      : (F = n[49]),
    F
  );
}
var Dt, Ot, Z;
function kt() {
  return (kt = e(() => {
    ((Dt = H()), D(), (Ot = L()), x(), W(), St(), (Z = B()));
  }))();
}
function At(e) {
  let t = (0, jt.c)(36),
    {
      identity: r,
      plugin: i,
      installedIds: a,
      apps: s,
      links: c,
      suggestion: l,
      sourceAttributionId: u,
      position: d,
      teammateCount: f,
      onPendingChange: p,
      browse: m,
      showConnectedLabel: g,
    } = e,
    _ = m !== void 0 && m,
    v = g !== void 0 && g,
    y = le(o),
    { installPlugin: b, status: x } = G(),
    [S, C] = (0, Mt.useState)(!1),
    [w, T] = (0, Mt.useState)(!1),
    E;
  t[0] !== s || t[1] !== i
    ? ((E = $e(i, s)), (t[0] = s), (t[1] = i), (t[2] = E))
    : (E = t[2]);
  let D = E,
    O = D == null && (w || nt(i, a, s, c)),
    k = _
      ? Ke.CHATGPT_TPP_ONBOARDING_PLUGIN_SELECTION_SURFACE_BROWSER
      : Ke.CHATGPT_TPP_ONBOARDING_PLUGIN_SELECTION_SURFACE_RECOMMENDATION_CARD,
    A;
  t[3] !== i.id ||
  t[4] !== i.name ||
  t[5] !== i.release ||
  t[6] !== l?.name ||
  t[7] !== l?.pluginName
    ? ((A =
        h(V(i.id))?.name ||
        i.release.display_name ||
        l?.pluginName ||
        l?.name ||
        i.name),
      (t[3] = i.id),
      (t[4] = i.name),
      (t[5] = i.release),
      (t[6] = l?.name),
      (t[7] = l?.pluginName),
      (t[8] = A))
    : (A = t[8]);
  let j = A,
    M =
      l?.description ??
      i.release.interface.short_description ??
      i.release.description,
    N;
  t[9] !== _ ||
  t[10] !== r ||
  t[11] !== b ||
  t[12] !== j ||
  t[13] !== p ||
  t[14] !== S ||
  t[15] !== i ||
  t[16] !== d ||
  t[17] !== D ||
  t[18] !== y ||
  t[19] !== k ||
  t[20] !== u ||
  t[21] !== x
    ? ((N = () => {
        if (S || x != null || D != null || !X(y, r)) return;
        (C(!0),
          p(i.id, !0),
          n(y, qe, {
            pluginId: i.id,
            sourceAttributionId: u,
            selectionSurface: k,
            flow: `personalization`,
            position: _ ? void 0 : de(d + 1),
          }));
        let e = !1,
          t = Ve(y, r),
          a = (a) => {
            e ||
              ((e = !0),
              t?.(),
              C(!1),
              p(i.id, !1),
              X(y, r) &&
                (a === `success` && T(!0),
                a !== `cancelled` &&
                  n(y, Ye, {
                    pluginId: i.id,
                    sourceAttributionId: u,
                    selectionSurface: k,
                    flow: `personalization`,
                    outcome:
                      a === `success`
                        ? Je.CHATGPT_TPP_ONBOARDING_PLUGIN_INSTALL_OUTCOME_SUCCESS
                        : Je.CHATGPT_TPP_ONBOARDING_PLUGIN_INSTALL_OUTCOME_FAILED,
                  })));
          },
          o = i.canonical_app_id ?? et(i)[0];
        b(
          {
            displayName: j,
            remotePluginId: i.id,
            remoteMarketplaceName: `openai-curated-remote`,
            connectionAppId: o,
          },
          {
            hostId: `local`,
            hostedAccountId: r.accountId,
            sourceAttributionId: u,
            sourceSectionId: `work_onboarding`,
            source: te.CODEX_PLUGIN_SOURCE_CURATED,
            requiresAppSetup: !0,
            requestedConnectorId: o,
            appConnectOptions:
              o == null
                ? void 0
                : {
                    connectorId: o,
                    productSku: `CONNECTOR_SETTING`,
                    oauthPresentation: `popup`,
                  },
            marketplaceAnalytics: {
              surface: fe.CODEX_PLUGIN_MARKETPLACE_SURFACE_ONBOARDING,
              source: te.CODEX_PLUGIN_SOURCE_CURATED,
              chatgpt: {
                productExperience: De.CHATGPT_PRODUCT_EXPERIENCE_WORK,
                surface: Ee.CHATGPT_PLUGIN_MARKETPLACE_SURFACE_NUX,
              },
            },
            onSuccess: () => a(`success`),
            onError: () => a(`failed`),
            onCancel: () => a(`cancelled`),
          },
        ) || a(`cancelled`);
      }),
      (t[9] = _),
      (t[10] = r),
      (t[11] = b),
      (t[12] = j),
      (t[13] = p),
      (t[14] = S),
      (t[15] = i),
      (t[16] = d),
      (t[17] = D),
      (t[18] = y),
      (t[19] = k),
      (t[20] = u),
      (t[21] = x),
      (t[22] = N))
    : (N = t[22]);
  let P = N,
    F = S ? `connecting` : `available`,
    I = D == null ? f : void 0,
    ee = D ?? (O ? `connected` : F),
    L = x != null,
    R;
  t[23] !== r.accountId || t[24] !== i
    ? ((R = (0, Nt.jsx)(mt, { accountId: r.accountId, plugin: i })),
      (t[23] = r.accountId),
      (t[24] = i),
      (t[25] = R))
    : (R = t[25]);
  let z;
  return (
    t[26] !== _ ||
    t[27] !== P ||
    t[28] !== M ||
    t[29] !== j ||
    t[30] !== v ||
    t[31] !== I ||
    t[32] !== ee ||
    t[33] !== L ||
    t[34] !== R
      ? ((z = (0, Nt.jsx)(Et, {
          name: j,
          description: M,
          teammateCount: I,
          status: ee,
          disabled: L,
          browse: _,
          showConnectedLabel: v,
          onConnect: P,
          logo: R,
        })),
        (t[26] = _),
        (t[27] = P),
        (t[28] = M),
        (t[29] = j),
        (t[30] = v),
        (t[31] = I),
        (t[32] = ee),
        (t[33] = L),
        (t[34] = R),
        (t[35] = z))
      : (z = t[35]),
    z
  );
}
var jt, Mt, Nt;
function Pt() {
  return (Pt = e(() => {
    ((jt = H()),
      w(),
      K(),
      Ie(),
      He(),
      _(),
      ae(),
      Se(),
      (Mt = L()),
      Y(),
      v(),
      Le(),
      P(),
      f(),
      p(),
      Xe(),
      vt(),
      Qe(),
      kt(),
      (Nt = B()));
  }))();
}
var Ft, It, Lt;
function Rt() {
  return (Rt = e(() => {
    ((Ft = `_overlay_oc6m7_1`),
      (It = `_dialog_oc6m7_6`),
      (Lt = { overlay: Ft, dialog: It }));
  }))();
}
function zt(e) {
  let t = (0, Gt.c)(86),
    { identity: n, sourceAttributionId: r, onClose: i, onPendingChange: o } = e,
    s = T(),
    c = we(j),
    [l, f] = (0, Kt.useState)(``),
    p;
  t[0] === l ? (p = t[1]) : ((p = l.trim()), (t[0] = l), (t[1] = p));
  let h = p,
    g = Fe(h, 300),
    _ = h.length > 0,
    v = A(`1524951846`),
    y;
  t[2] === n
    ? (y = t[3])
    : ((y = [`plugins`, `enterprise-onboarding-directory`, n]),
      (t[2] = n),
      (t[3] = y));
  let x;
  t[4] === n
    ? (x = t[5])
    : ((x = (e) => {
        let { signal: t } = e;
        return a.safeGet(`/ps/plugins/home`, {
          surface: `onboarding`,
          additionalHeaders: { "ChatGPT-Account-ID": n.accountId },
          signal: t,
        });
      }),
      (t[4] = n),
      (t[5] = x));
  let S;
  t[6] !== y || t[7] !== x
    ? ((S = { queryKey: y, staleTime: 6e4, retry: !1, queryFn: x }),
      (t[6] = y),
      (t[7] = x),
      (t[8] = S))
    : (S = t[8]);
  let { data: C, isLoading: w, isError: E } = R(S),
    D;
  t[9] !== n || t[10] !== g || t[11] !== v
    ? ((D = [`plugins`, `enterprise-onboarding-browser`, n, g, v]),
      (t[9] = n),
      (t[10] = g),
      (t[11] = v),
      (t[12] = D))
    : (D = t[12]);
  let O = g.length > 0,
    k;
  t[13] !== n || t[14] !== g || t[15] !== v
    ? ((k = async (e) => {
        let { signal: t } = e;
        return a.safeGet(`/ps/plugins/search`, {
          surface: `onboarding`,
          additionalHeaders: { "ChatGPT-Account-ID": n.accountId },
          parameters: {
            query: {
              q: g,
              limit: 50,
              scope: `GLOBAL`,
              surface: v ? `work_onboarding` : void 0,
            },
          },
          signal: t,
        });
      }),
      (t[13] = n),
      (t[14] = g),
      (t[15] = v),
      (t[16] = k))
    : (k = t[16]);
  let M;
  t[17] !== D || t[18] !== O || t[19] !== k
    ? ((M = { queryKey: D, staleTime: 6e4, retry: !1, enabled: O, queryFn: k }),
      (t[17] = D),
      (t[18] = O),
      (t[19] = k),
      (t[20] = M))
    : (M = t[20]);
  let { data: N, isLoading: P, isError: ee } = R(M),
    L = _ ? h !== g || P : w,
    te = _ ? ee : E,
    z,
    ne,
    B;
  t[21] !== C?.sections || t[22] !== n || t[23] !== _ || t[24] !== N?.plugins
    ? ((z = [...new Set(_ ? N?.plugins.map(Wt) : C?.sections?.flatMap(Ht))]),
      (B = R),
      (ne = ot(n, z)),
      (t[21] = C?.sections),
      (t[22] = n),
      (t[23] = _),
      (t[24] = N?.plugins),
      (t[25] = z),
      (t[26] = ne),
      (t[27] = B))
    : ((z = t[25]), (ne = t[26]), (B = t[27]));
  let { data: ae, isLoading: oe, isError: se } = B(ne),
    V;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = { hostId: d, roots: void 0 }), (t[28] = V))
    : (V = t[28]);
  let { data: ce, isLoading: le } = ie(V),
    ue;
  t[29] === ce
    ? (ue = t[30])
    : ((ue = new Set(ce?.flatMap(Vt))), (t[29] = ce), (t[30] = ue));
  let de = ue,
    fe;
  t[31] !== n || t[32] !== ae
    ? ((fe = Re({
        ...n,
        appIds: [...new Set(ae?.flatMap(et))],
        enabled: ae != null,
      })),
      (t[31] = n),
      (t[32] = ae),
      (t[33] = fe))
    : (fe = t[33]);
  let { data: me, isLoading: he } = R(fe),
    ge;
  t[34] === n
    ? (ge = t[35])
    : ((ge = ke({ ...n, productSku: `CONNECTOR_SETTING` })),
      (t[34] = n),
      (t[35] = ge));
  let { data: _e, isLoading: H } = R(ge),
    U = ae?.filter((e) => $e(e, me) == null),
    ve;
  t[36] === n ? (ve = t[37]) : ((ve = Ze(n)), (t[36] = n), (t[37] = ve));
  let ye =
      _ && !L && !oe && !he && !H && (U?.length ?? 0) > 0 && c === n.accountId,
    be;
  t[38] !== ve || t[39] !== ye
    ? ((be = { ...ve, staleTime: 3e5, enabled: ye }),
      (t[38] = ve),
      (t[39] = ye),
      (t[40] = be))
    : (be = t[40]);
  let { data: xe, isError: Se } = R(be),
    W;
  if (L || oe || he || H || le) {
    let e;
    (t[41] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(wt, { browse: !0 })), (t[41] = e))
      : (e = t[41]),
      (W = e));
  } else if (te || se) {
    let e;
    (t[42] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(`div`, {
          className: `flex flex-1 items-center justify-center px-8 text-center text-sm text-tertiary`,
          children: (0, Q.jsx)(b, {
            id: `chatgpt.tpp.onboarding.plugins_nux.browse.error.description`,
            defaultMessage: `Couldn't load plugins`,
            description: `Error when the plugin browser cannot load its results during Enterprise Work onboarding.`,
          }),
        })),
        (t[42] = e))
      : (e = t[42]),
      (W = e));
  } else if (_ && z.length === 0) {
    let e;
    (t[43] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(`div`, {
          className: `flex flex-1 items-center justify-center px-8 text-center text-sm text-tertiary`,
          children: (0, Q.jsx)(b, {
            id: `chatgpt.tpp.onboarding.plugins_nux.browse.search.empty_state.description`,
            defaultMessage: `No plugins found`,
            description: `Empty search result in the Enterprise Work onboarding plugin browser.`,
          }),
        })),
        (t[43] = e))
      : (e = t[43]),
      (W = e));
  } else if (U?.length === 0) {
    let e;
    (t[44] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(Tt, {})), (t[44] = e))
      : (e = t[44]),
      (W = e));
  } else {
    let e = U?.map((e, t) =>
        (0, Q.jsx)(
          At,
          {
            identity: n,
            plugin: e,
            installedIds: de,
            apps: me,
            links: _e,
            sourceAttributionId: r,
            position: t,
            teammateCount: !_ || Se ? void 0 : lt(xe, n.accountId, e),
            onPendingChange: o,
            browse: !0,
          },
          e.id,
        ),
      ),
      i;
    (t[45] === e
      ? (i = t[46])
      : ((i = (0, Q.jsx)(`div`, {
          className: `@container flex flex-col`,
          children: e,
        })),
        (t[45] = e),
        (t[46] = i)),
      (W = i));
  }
  let Ce;
  t[47] === i
    ? (Ce = t[48])
    : ((Ce = (e) => {
        e || i();
      }),
      (t[47] = i),
      (t[48] = Ce));
  let Te, Ee;
  t[49] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = u(
        ze.surface,
        Lt.dialog,
        `flex flex-col overflow-hidden rounded-[20px] bg-surface text-default`,
      )),
      (Ee = { "aria-describedby": void 0 }),
      (t[49] = Te),
      (t[50] = Ee))
    : ((Te = t[49]), (Ee = t[50]));
  let De;
  t[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((De = (0, Q.jsx)(`div`, {
        className: `shrink-0 px-5 pe-16 pt-4 pb-5`,
        children: (0, Q.jsx)(re, {
          className: `m-0 text-xl leading-7 font-medium`,
          children: (0, Q.jsx)(b, {
            id: `chatgpt.tpp.onboarding.plugins_nux.browse.title`,
            defaultMessage: `Browse plugins`,
            description: `Title of the searchable plugin connection dialog opened during Enterprise Work onboarding.`,
          }),
        }),
      })),
      (t[51] = De))
    : (De = t[51]);
  let Oe;
  t[52] === s
    ? (Oe = t[53])
    : ((Oe = s.formatMessage({
        id: `codex.dialog.closeButton`,
        defaultMessage: `Close dialog`,
        description: `Accessible label for the button that closes a dialog`,
      })),
      (t[52] = s),
      (t[53] = Oe));
  let G;
  t[54] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, Q.jsx)(I, {})), (t[54] = G))
    : (G = t[54]);
  let K;
  t[55] !== i || t[56] !== Oe
    ? ((K = (0, Q.jsx)(`button`, {
        type: `button`,
        className: `absolute end-5 top-5 z-10 flex size-6 cursor-interaction items-center justify-center rounded-full text-tertiary select-none hover:text-default focus-visible:outline-2 focus-visible:outline-offset-2`,
        "aria-label": Oe,
        onClick: i,
        children: G,
      })),
      (t[55] = i),
      (t[56] = Oe),
      (t[57] = K))
    : (K = t[57]);
  let Ae;
  t[58] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ae = (0, Q.jsx)(`span`, {
        className: `pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-tertiary`,
        children: (0, Q.jsx)(m, {}),
      })),
      (t[58] = Ae))
    : (Ae = t[58]);
  let je;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = (e) => f(e.target.value)), (t[59] = je))
    : (je = t[59]);
  let Me;
  t[60] === s
    ? (Me = t[61])
    : ((Me = s.formatMessage({
        id: `chatgpt.tpp.onboarding.plugins_nux.browse.search.label`,
        defaultMessage: `Search plugins`,
        description: `Accessible label for the search field in the plugin browser opened from ChatGPT Work onboarding.`,
      })),
      (t[60] = s),
      (t[61] = Me));
  let q;
  t[62] === s
    ? (q = t[63])
    : ((q = s.formatMessage({
        id: `chatgpt.tpp.onboarding.plugins_nux.browse.search.placeholder`,
        defaultMessage: `Search`,
        description: `Placeholder prompting users to search in the Work onboarding plugin browser.`,
      })),
      (t[62] = s),
      (t[63] = q));
  let Ne;
  t[64] !== l || t[65] !== Me || t[66] !== q
    ? ((Ne = (0, Q.jsx)(`input`, {
        className: `h-11 w-full rounded-full border border-default bg-surface ps-[42px] pe-4 text-base leading-6 text-default outline-none placeholder:text-tertiary focus:border-primary-outline`,
        type: `text`,
        name: `onboarding-plugin-search`,
        value: l,
        onChange: je,
        "aria-label": Me,
        placeholder: q,
        autoComplete: `off`,
      })),
      (t[64] = l),
      (t[65] = Me),
      (t[66] = q),
      (t[67] = Ne))
    : (Ne = t[67]);
  let Pe;
  t[68] !== s || t[69] !== l.length
    ? ((Pe =
        l.length > 0 &&
        (0, Q.jsx)(`button`, {
          type: `button`,
          className: `absolute end-4 top-1/2 -translate-y-1/2 cursor-interaction text-tertiary select-none hover:text-default`,
          "aria-label": s.formatMessage({
            id: `chatgpt.tpp.onboarding.plugins_nux.browse.search.clear_button.label`,
            defaultMessage: `Clear search`,
            description: `Accessible label for clearing the Work onboarding plugin browser search field.`,
          }),
          onClick: () => f(``),
          children: (0, Q.jsx)(pe, {}),
        })),
      (t[68] = s),
      (t[69] = l.length),
      (t[70] = Pe))
    : (Pe = t[70]);
  let J;
  t[71] !== Ne || t[72] !== Pe
    ? ((J = (0, Q.jsx)(`form`, {
        role: `search`,
        className: `shrink-0 px-5`,
        onSubmit: Bt,
        children: (0, Q.jsxs)(`div`, {
          className: `relative`,
          children: [Ae, Ne, Pe],
        }),
      })),
      (t[71] = Ne),
      (t[72] = Pe),
      (t[73] = J))
    : (J = t[73]);
  let Ie;
  t[74] === W
    ? (Ie = t[75])
    : ((Ie = (0, Q.jsx)(`div`, {
        className: `flex h-full min-h-0 [scrollbar-width:none] flex-col overflow-y-auto px-3 [&::-webkit-scrollbar]:hidden`,
        children: W,
      })),
      (t[74] = W),
      (t[75] = Ie));
  let Le;
  t[76] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Le = (0, Q.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `pointer-events-none absolute inset-x-0 bottom-0 z-10 h-12 bg-linear-to-t from-surface via-surface/70 to-transparent`,
      })),
      (t[76] = Le))
    : (Le = t[76]);
  let Be;
  t[77] === Ie
    ? (Be = t[78])
    : ((Be = (0, Q.jsxs)(`div`, {
        className: `relative min-h-0 flex-1`,
        children: [Ie, Le],
      })),
      (t[77] = Ie),
      (t[78] = Be));
  let Y;
  t[79] !== J || t[80] !== Be
    ? ((Y = (0, Q.jsxs)(`div`, {
        className: `flex min-h-0 flex-1 flex-col gap-4 pb-3`,
        children: [J, Be],
      })),
      (t[79] = J),
      (t[80] = Be),
      (t[81] = Y))
    : (Y = t[81]);
  let X;
  return (
    t[82] !== Ce || t[83] !== K || t[84] !== Y
      ? ((X = (0, Q.jsxs)(F, {
          open: !0,
          onOpenChange: Ce,
          unstyledContent: !0,
          variant: `onboarding`,
          contentPosition: `anchored`,
          showDialogClose: !1,
          shouldIgnoreClickOutside: !0,
          overlayClassName: Lt.overlay,
          contentClassName: Te,
          contentProps: Ee,
          children: [De, K, Y],
        })),
        (t[82] = Ce),
        (t[83] = K),
        (t[84] = Y),
        (t[85] = X))
      : (X = t[85]),
    X
  );
}
function Bt(e) {
  return e.preventDefault();
}
function Vt(e) {
  let { plugin: t } = e;
  return t.remotePluginId ?? [];
}
function Ht(e) {
  return e.plugins?.map(Ut) ?? [];
}
function Ut(e) {
  let { id: t } = e;
  return t;
}
function Wt(e) {
  let { id: t } = e;
  return t;
}
var Gt, Kt, Q;
function qt() {
  return (qt = e(() => {
    ((Gt = H()),
      ye(),
      D(),
      ae(),
      Se(),
      (Kt = L()),
      x(),
      Me(),
      J(),
      r(),
      s(),
      U(),
      W(),
      M(),
      p(),
      l(),
      Ae(),
      it(),
      Pt(),
      Qe(),
      kt(),
      Rt(),
      Be(),
      (Q = B()));
  }))();
}
var Jt, Yt;
function Xt() {
  return (Xt = e(() => {
    ((Jt = `_continueButton_z2xl0_1`), (Yt = { continueButton: Jt }));
  }))();
}
function Zt(e) {
  let t = (0, Qt.c)(17),
    { isPaused: n, onContinue: r } = e,
    [i, a] = (0, $t.useState)(60),
    o = (0, $t.useRef)(60),
    s = (0, $t.useRef)(!1),
    c;
  t[0] !== n || t[1] !== r
    ? ((c = () => {
        s.current ||
          n ||
          (--o.current,
          a(o.current),
          o.current === 0 && ((s.current = !0), r(`timeout`)));
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = c))
    : (c = t[2]);
  let l = (0, $t.useEffectEvent)(c),
    u;
  t[3] !== n || t[4] !== l
    ? ((u = () => {
        if (n) return;
        let e = window.setInterval(l, 1e3);
        return () => window.clearInterval(e);
      }),
      (t[3] = n),
      (t[4] = l),
      (t[5] = u))
    : (u = t[5]);
  let d;
  (t[6] === n ? (d = t[7]) : ((d = [n]), (t[6] = n), (t[7] = d)),
    (0, $t.useEffect)(u, d));
  let f;
  t[8] !== n || t[9] !== r
    ? ((f = () => {
        n || s.current || ((s.current = !0), r(`click`));
      }),
      (t[8] = n),
      (t[9] = r),
      (t[10] = f))
    : (f = t[10]);
  let p;
  t[11] === i
    ? (p = t[12])
    : ((p = (0, en.jsx)(b, {
        id: `chatgpt.tpp.onboarding.personalize.plugins.continue.button.label`,
        defaultMessage: `Continue ({seconds}s)`,
        description: `Short button label at the bottom right of the recommended plugins card in Enterprise ChatGPT Work setup. Clicking it or reaching zero shows suggested tasks without requiring a plugin connection. The integer placeholder {seconds} is the remaining countdown from 60 to 0, and s abbreviates seconds. The countdown pauses while plugins load or the user browses or connects a plugin. No markup.`,
        values: { seconds: i },
      })),
      (t[11] = i),
      (t[12] = p));
  let m;
  return (
    t[13] !== n || t[14] !== f || t[15] !== p
      ? ((m = (0, en.jsx)(g, {
          className: Yt.continueButton,
          type: `button`,
          unstyled: !0,
          disabled: n,
          onClick: f,
          children: p,
        })),
        (t[13] = n),
        (t[14] = f),
        (t[15] = p),
        (t[16] = m))
      : (m = t[16]),
    m
  );
}
var Qt, $t, en;
function tn() {
  return (tn = e(() => {
    ((Qt = H()), ($t = L()), x(), S(), Xt(), (en = B()));
  }))();
}
function nn(e) {
  let t = (0, ln.c)(48),
    {
      identity: r,
      sourceAttributionId: a,
      roleLabel: s,
      roleId: c,
      suggestions: l,
      additionalSuggestions: u,
      title: f,
      fixedSuggestions: p,
      experienceId: m,
      isLoading: h,
      isVisible: _,
      continueAction: v,
    } = e,
    y = p !== void 0 && p,
    x = h !== void 0 && h,
    S = _ === void 0 || _,
    C = le(o),
    w = we(j),
    T = we(be),
    E = he(),
    D = A(`1524951846`),
    O = S && !x && w === r.accountId && !y && m == null,
    M =
      O &&
      T.status === `allowed` &&
      `plan` in T &&
      _e(T.plan) &&
      k(E, `752896898`).get(`prefer_unconnected_plugins`, !1),
    N;
  t[0] !== E || t[1] !== O || t[2] !== c
    ? ((N = O && c != null && i(E, `3337546492`).get(`enabled`, !1)),
      (t[0] = E),
      (t[1] = O),
      (t[2] = c),
      (t[3] = N))
    : (N = t[3]);
  let P = N,
    F = m === `work_setup_enterprise` || M,
    I;
  t[4] !== r || t[5] !== c || t[6] !== C
    ? ((I = tt(C, r, c)), (t[4] = r), (t[5] = c), (t[6] = C), (t[7] = I))
    : (I = t[7]);
  let ee;
  t[8] !== I || t[9] !== P
    ? ((ee = { ...I, staleTime: 3e5, enabled: P }),
      (t[8] = I),
      (t[9] = P),
      (t[10] = ee))
    : (ee = t[10]);
  let { data: L, isLoading: te } = R(ee),
    { primary: z, secondary: ne } = at(P ? L : void 0, l, u),
    {
      data: re,
      isLoading: B,
      isSuccess: ae,
      isError: oe,
      refetch: se,
    } = R({
      ...ot(r, z.map(cn)),
      staleTime: 3e5,
      enabled: !x && !te && z.length > 0,
    }),
    V =
      re == null
        ? void 0
        : z.flatMap((e) => {
            let { id: t } = e;
            return re.find((e) => e.id === t) ?? [];
          }),
    ue;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = { hostId: d, roots: void 0 }), (t[11] = ue))
    : (ue = t[11]);
  let { data: fe, isLoading: pe, isSuccess: me } = ie(ue),
    H = new Set(fe?.flatMap(sn)),
    [U, ye] = (0, un.useState)(null);
  U == null && fe != null && ye(H);
  let xe;
  t[12] === r
    ? (xe = t[13])
    : ((xe = ke({ ...r, productSku: `CONNECTOR_SETTING` })),
      (t[12] = r),
      (t[13] = xe));
  let { data: Se, isLoading: W } = R(xe),
    Ce = [...new Set(V?.flatMap(et))],
    {
      data: Te,
      isLoading: Ee,
      isSuccess: De,
    } = R(Re({ ...r, appIds: Ce, enabled: V != null })),
    Oe = V?.filter(
      (e) => $e(e, Te) == null && (!F || (U != null && !U.has(e.id))),
    ),
    G =
      (!y || F) && S && !x && !te && !B && !Ee && !pe && (Oe?.length ?? 0) < 4,
    K = y && F,
    Ae = ne.map(on),
    je = R({ ...ot(r, Ae), staleTime: 3e5, enabled: K && G && Ae.length > 0 }),
    Me = R({ ...ct(r, D), staleTime: 3e5, enabled: !y && G }),
    { data: q, isLoading: Ne, isSuccess: Pe, isError: Fe } = K ? je : Me,
    J = K && q != null ? Ae.flatMap((e) => q.find((t) => t.id === e) ?? []) : q,
    Ie = [...new Set(J?.flatMap(et))],
    {
      data: Le,
      isLoading: ze,
      isSuccess: Be,
    } = R(Re({ ...r, appIds: Ie, enabled: G && J != null })),
    Y = [...(Te ?? []), ...(Le ?? [])],
    X = x || te || B || pe || W || Ee || (G && (Ne || ze)),
    Ve =
      !X &&
      !oe &&
      !Fe &&
      (ae || z.length === 0) &&
      me &&
      (Pe || (K && Ae.length === 0)) &&
      (Ce.length === 0 || De) &&
      (Ie.length === 0 || Be) &&
      st([...(V ?? []), ...(J ?? [])], Y),
    He =
      y && !F
        ? (V ?? []).slice(0, 4)
        : rt({
            primary: V ?? [],
            fallback: G ? (J ?? []) : [],
            apps: Y,
            initiallyInstalledIds: U,
            preferUnconnected: M,
            hideInitiallyInstalled: F,
            complete: Ve,
          });
  !y &&
    !M &&
    v == null &&
    He.sort((e, t) => Number(nt(e, H, Y, Se)) - Number(nt(t, H, Y, Se)));
  let Ke;
  t[14] === r ? (Ke = t[15]) : ((Ke = Ze(r)), (t[14] = r), (t[15] = Ke));
  let qe = S && !X && He.length > 0 && w === r.accountId,
    Je;
  t[16] !== Ke || t[17] !== qe
    ? ((Je = { ...Ke, staleTime: 3e5, enabled: qe }),
      (t[16] = Ke),
      (t[17] = qe),
      (t[18] = Je))
    : (Je = t[18]);
  let { data: Ye, isError: Xe } = R(Je),
    [Qe, it] = (0, un.useState)(!1),
    ut = we(ve),
    dt;
  t[19] === ut ? (dt = t[20]) : ((dt = ge(ut)), (t[19] = ut), (t[20] = dt));
  let ft = dt,
    [pt, ht] = (0, un.useState)(an),
    gt = (0, un.useRef)(!1),
    _t = (0, un.useEffectEvent)(() => {
      gt.current ||
        ((gt.current = !0),
        n(C, Ue, {
          installedCount: de(
            He.filter((e) => {
              let { id: t } = e;
              return H.has(t);
            }).length,
          ),
          pluginCount: de(He.length),
          sourceAttributionId: a,
        }));
    });
  (0, un.useEffect)(() => {
    S && !X && _t();
  }, [S, X]);
  let vt;
  t[21] !== C || t[22] !== it || t[23] !== a
    ? ((vt = (e) => {
        let t =
          e === void 0
            ? We.CHATGPT_TPP_ONBOARDING_PLUGIN_BROWSER_ENTRY_POINT_BROWSE_ALL
            : e;
        (n(C, Ge, {
          entryPoint: t,
          flow: `personalization`,
          sourceAttributionId: a,
        }),
          it(!0));
      }),
      (t[21] = C),
      (t[22] = it),
      (t[23] = a),
      (t[24] = vt))
    : (vt = t[24]);
  let yt = vt,
    bt;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((bt = (e, t) =>
        ht((n) => {
          let r = new Set(n);
          return (t ? r.add(e) : r.delete(e), r);
        })),
      (t[25] = bt))
    : (bt = t[25]);
  let xt = bt,
    St = ne.flatMap((e) => {
      let t =
        e.name ??
        re?.find((t) => {
          let { id: n } = t;
          return n === e.id;
        })?.release.display_name;
      return t == null ||
        He.some((t) => {
          let { id: n } = t;
          return n === e.id;
        }) ||
        (F && U?.has(e.id)) ||
        [...(V ?? []), ...(J ?? [])].some(
          (t) => t.id === e.id && $e(t, Y) != null,
        )
        ? []
        : [{ id: e.id, name: t }];
    }),
    wt =
      v == null && (V?.some((e) => $e(e, Y) != null) ?? !1) && St.length >= 3,
    { data: Et } = R({ ...ot(r, St.map(rn)), staleTime: 3e5, enabled: wt }),
    Dt = Ct,
    Ot = wt ? void 0 : () => yt(),
    Z = wt
      ? (0, $.jsx)(`footer`, {
          className: `flex h-15 items-center border-t border-subtle px-4 pe-6`,
          children: (0, $.jsxs)(`button`, {
            type: `button`,
            className: `flex w-full min-w-0 cursor-interaction items-center gap-3 rounded-lg bg-transparent p-0 text-start select-none focus-visible:outline-2 focus-visible:outline-offset-2`,
            onClick: () =>
              yt(We.CHATGPT_TPP_ONBOARDING_PLUGIN_BROWSER_ENTRY_POINT_SEE_MORE),
            children: [
              (0, $.jsx)(`span`, {
                "aria-hidden": `true`,
                className: `flex w-14 shrink-0 items-center`,
                children: St.flatMap((e) => {
                  let { id: t } = e;
                  return Et?.find((e) => e.id === t) ?? [];
                })
                  .slice(0, 3)
                  .map((e, t) =>
                    (0, $.jsx)(
                      `span`,
                      {
                        className: [`z-30`, `z-20 -ms-2`, `z-10 -ms-2`][t],
                        children: (0, $.jsx)(mt, {
                          accountId: r.accountId,
                          plugin: e,
                          facepile: !0,
                        }),
                      },
                      e.id,
                    ),
                  ),
              }),
              (0, $.jsxs)(`span`, {
                className: `flex min-w-0 items-center text-base leading-[25px] text-secondary`,
                children: [
                  (0, $.jsx)(`span`, {
                    className: `truncate`,
                    children: (0, $.jsx)(b, {
                      id: `chatgpt.tpp.onboarding.personalize.suggested_plugins.additional_plugins.link.label`,
                      defaultMessage: `See {firstPlugin}, {secondPlugin}, {thirdPlugin}, and {additionalPluginCount, number} more`,
                      description: `Clickable footer below Work onboarding recommendations. The three placeholders are alternative plugin names; additionalPluginCount is the fixed number 92 of additional plugins to browse.`,
                      values: {
                        firstPlugin: St[0]?.name,
                        secondPlugin: St[1]?.name,
                        thirdPlugin: St[2]?.name,
                        additionalPluginCount: 92,
                      },
                    }),
                  }),
                  (0, $.jsx)(ce, {}),
                ],
              }),
            ],
          }),
        })
      : void 0,
    kt =
      v != null && !v.isComplete
        ? (0, $.jsx)(Zt, {
            isPaused: !S || X || Qe || pt.size > 0 || ft != null,
            onContinue: v.onContinue,
          })
        : void 0,
    jt =
      He.length === 0
        ? (0, $.jsx)(Tt, {})
        : (0, $.jsx)(`div`, {
            className: `@container flex flex-col px-2 py-2`,
            children: He.map((e, t) =>
              (0, $.jsx)(
                At,
                {
                  identity: r,
                  plugin: e,
                  installedIds: H,
                  apps: Y,
                  links: Se,
                  suggestion: [...z, ...ne].find((t) => {
                    let { id: n } = t;
                    return n === e.id;
                  }),
                  sourceAttributionId: a,
                  position: t,
                  teammateCount: Xe ? void 0 : lt(Ye, r.accountId, e),
                  onPendingChange: xt,
                  showConnectedLabel: F || v != null,
                },
                e.id,
              ),
            ),
          }),
    Mt;
  t[26] !== oe || t[27] !== se
    ? ((Mt =
        oe &&
        (0, $.jsx)(g, {
          type: `button`,
          size: `default`,
          color: `secondary`,
          onClick: () => void se(),
          children: (0, $.jsx)(b, {
            id: `workOnboarding.enterprise.plugins.retry`,
            defaultMessage: `Retry recommendations`,
            description: `Button retrying a failed plugin recommendation request during Enterprise Work setup.`,
          }),
        })),
      (t[26] = oe),
      (t[27] = se),
      (t[28] = Mt))
    : (Mt = t[28]);
  let Nt;
  t[29] !== Dt ||
  t[30] !== X ||
  t[31] !== s ||
  t[32] !== Ot ||
  t[33] !== Z ||
  t[34] !== kt ||
  t[35] !== jt ||
  t[36] !== Mt ||
  t[37] !== f
    ? ((Nt = (0, $.jsxs)(Dt, {
        title: f,
        roleLabel: s,
        isLoading: X,
        onBrowse: Ot,
        additionalFooter: Z,
        footer: kt,
        children: [jt, Mt],
      })),
      (t[29] = Dt),
      (t[30] = X),
      (t[31] = s),
      (t[32] = Ot),
      (t[33] = Z),
      (t[34] = kt),
      (t[35] = jt),
      (t[36] = Mt),
      (t[37] = f),
      (t[38] = Nt))
    : (Nt = t[38]);
  let Pt;
  t[39] !== Qe || t[40] !== r || t[41] !== xt || t[42] !== it || t[43] !== a
    ? ((Pt =
        Qe &&
        (0, $.jsx)(zt, {
          identity: r,
          sourceAttributionId: a,
          onClose: () => it(!1),
          onPendingChange: xt,
        })),
      (t[39] = Qe),
      (t[40] = r),
      (t[41] = xt),
      (t[42] = it),
      (t[43] = a),
      (t[44] = Pt))
    : (Pt = t[44]);
  let Ft;
  return (
    t[45] !== Nt || t[46] !== Pt
      ? ((Ft = (0, $.jsxs)($.Fragment, { children: [Nt, Pt] })),
        (t[45] = Nt),
        (t[46] = Pt),
        (t[47] = Ft))
      : (Ft = t[47]),
    Ft
  );
}
function rn(e) {
  let { id: t } = e;
  return t;
}
function an() {
  return new Set();
}
function on(e) {
  let { id: t } = e;
  return t;
}
function sn(e) {
  let { plugin: t } = e;
  return t.remotePluginId ?? [];
}
function cn(e) {
  let { id: t } = e;
  return t;
}
var ln, un, $;
function dn() {
  return (dn = e(() => {
    ((ln = H()),
      w(),
      He(),
      ye(),
      ae(),
      Se(),
      (un = L()),
      x(),
      Me(),
      J(),
      r(),
      ue(),
      S(),
      W(),
      N(),
      M(),
      P(),
      f(),
      p(),
      l(),
      se(),
      qt(),
      tn(),
      vt(),
      it(),
      Pt(),
      Qe(),
      kt(),
      ($ = B()));
  }))();
}
export { dn as n, nn as t };
//# sourceMappingURL=suggestions-e6133748b1fc.js.map
