import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  DG as n,
  FG as r,
  GJt as i,
  HMt as a,
  KJt as o,
  LE as s,
  MKt as c,
  Nin as l,
  OG as u,
  Oin as d,
  PG as f,
  PUt as p,
  RE as m,
  Rin as h,
  WMt as g,
  ZRt as _,
  eln as v,
  f7t as y,
  iFt as b,
  m7t as x,
  ndn as S,
  rFt as C,
  sfn as w,
  tdn as T,
} from "./app-shared-122c56612a72.js";
import {
  KD as E,
  QQ as D,
  ZQ as O,
  dl as k,
  eyn as A,
  n$ as j,
  nyn as M,
  qD as N,
  r$ as P,
  ul as F,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as I,
  i as L,
  n as R,
  o as z,
  r as B,
  s as V,
  t as H,
} from "./use-visible-settings-sections-7c65b9f5d91e.js";
function U(e) {
  let t = (0, q.c)(14),
    { close: n, isSelectedHostLocal: i, selectedHostId: a } = e,
    { openAIAuth: o, isLoading: s } = r(),
    c = g(I),
    { visibleSettingsSections: l } = R(null, i, a),
    u;
  t[0] === l ? (u = t[1]) : ((u = l.filter(W)), (t[0] = l), (t[1] = u));
  let d = u;
  if (d.length === 0) return null;
  let f;
  t[2] !== s || t[3] !== o
    ? ((f = !s && o === `chatgpt` ? [z.account] : []),
      (t[2] = s),
      (t[3] = o),
      (t[4] = f))
    : (f = t[4]);
  let p;
  t[5] === c
    ? (p = t[6])
    : ((p = c ? [z.securitySettings] : []), (t[5] = c), (t[6] = p));
  let m;
  t[7] !== f || t[8] !== p
    ? ((m = [...f, ...p]), (t[7] = f), (t[8] = p), (t[9] = m))
    : (m = t[9]);
  let h;
  return (
    t[10] !== n || t[11] !== d || t[12] !== m
      ? ((h = (0, J.jsx)(G, {
          close: n,
          externalItems: m,
          settingsSections: d,
        })),
        (t[10] = n),
        (t[11] = d),
        (t[12] = m),
        (t[13] = h))
      : (h = t[13]),
    h
  );
}
function W(e) {
  return !e.disabled;
}
function G(e) {
  let t = (0, q.c)(17),
    { close: n, externalItems: r, settingsSections: i } = e,
    a = h(),
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, J.jsx)(`span`, {
        className: `block px-2 pt-2 text-sm text-codex-description`,
        children: (0, J.jsx)(l, {
          id: `codex.commandMenu.settingsGroup`,
          defaultMessage: `Settings`,
          description: `Command group label for settings sections in the command menu`,
        }),
      })),
      (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = { gap: `var(--spacing)` }), (t[1] = s))
    : (s = t[1]);
  let c;
  if (t[2] !== n || t[3] !== i) {
    let e;
    (t[5] === n
      ? (e = t[6])
      : ((e = (e) => (0, J.jsx)(K, { close: n, section: e }, e.slug)),
        (t[5] = n),
        (t[6] = e)),
      (c = i.map(e)),
      (t[2] = n),
      (t[3] = i),
      (t[4] = c));
  } else c = t[4];
  let u;
  if (t[7] !== n || t[8] !== r || t[9] !== a) {
    let e;
    (t[11] !== n || t[12] !== a
      ? ((e = (e) => {
          let t = a.formatMessage(e.message);
          return (0, J.jsx)(
            O,
            {
              value: `settings ${t}`,
              title: t,
              LeftIcon: e.icon,
              RightIcon: F,
              onSelect: () => {
                (M({
                  href: e.href,
                  initiator: `open_in_browser_bridge`,
                  openTarget: `external-browser`,
                }),
                  n());
              },
            },
            e.href,
          );
        }),
        (t[11] = n),
        (t[12] = a),
        (t[13] = e))
      : (e = t[13]),
      (u = r.map(e)),
      (t[7] = n),
      (t[8] = r),
      (t[9] = a),
      (t[10] = u));
  } else u = t[10];
  let d;
  return (
    t[14] !== c || t[15] !== u
      ? ((d = (0, J.jsxs)(j.Group, {
          heading: o,
          className: `flex flex-col`,
          style: s,
          children: [c, u],
        })),
        (t[14] = c),
        (t[15] = u),
        (t[16] = d))
      : (d = t[16]),
    d
  );
}
function K(e) {
  let n = (0, q.c)(23),
    { close: r, section: a } = e,
    o = x(i),
    c = h(),
    { platform: l } = u(),
    d;
  if (n[0] !== c || n[1] !== a.slug) {
    let e = E(a.slug);
    ((d = c.formatMessage(e, e.values)),
      (n[0] = c),
      (n[1] = a.slug),
      (n[2] = d));
  } else d = n[2];
  let f = d,
    m;
  n[3] !== l || n[4] !== a.slug
    ? ((m = B(a.slug, l)), (n[3] = l), (n[4] = a.slug), (n[5] = m))
    : (m = n[5]);
  let g = m,
    _ = `settings ${f}${a.slug === `mcp-settings` ? ` mcp settings` : ``}`,
    v;
  n[6] === a.slug
    ? (v = n[7])
    : ((v = a.slug === `connections` ? [`remote`, `ssh`] : void 0),
      (n[6] = a.slug),
      (n[7] = v));
  let y = g.commandAsset == null ? g.component : void 0,
    C;
  n[8] === g.commandAsset
    ? (C = n[9])
    : ((C =
        g.commandAsset == null
          ? void 0
          : (0, J.jsx)(s, {
              className: `shrink-0`,
              asset: g.commandAsset,
              "aria-hidden": !1,
            })),
      (n[8] = g.commandAsset),
      (n[9] = C));
  let w = a.appRoute == null ? void 0 : F,
    T;
  n[10] !== r || n[11] !== o || n[12] !== a.appRoute || n[13] !== a.slug
    ? ((T = () => {
        if (a.appRoute != null) {
          if (!b(o, a.appRoute)) return;
        } else
          S.dispatchHostMessage({
            type: `navigate-to-route`,
            path: `/settings/${a.slug}`,
          });
        (a.slug === `profile` && t(o, p, { source: `command_menu` }), r());
      }),
      (n[10] = r),
      (n[11] = o),
      (n[12] = a.appRoute),
      (n[13] = a.slug),
      (n[14] = T))
    : (T = n[14]);
  let D;
  return (
    n[15] !== _ ||
    n[16] !== v ||
    n[17] !== y ||
    n[18] !== C ||
    n[19] !== w ||
    n[20] !== T ||
    n[21] !== f
      ? ((D = (0, J.jsx)(O, {
          value: _,
          title: f,
          keywords: v,
          LeftIcon: y,
          leftAccessory: C,
          RightIcon: w,
          onSelect: T,
        })),
        (n[15] = _),
        (n[16] = v),
        (n[17] = y),
        (n[18] = C),
        (n[19] = w),
        (n[20] = T),
        (n[21] = f),
        (n[22] = D))
      : (D = n[22]),
    D
  );
}
var q, J;
function Y() {
  return (Y = e(() => {
    ((q = w()),
      c(),
      P(),
      y(),
      d(),
      C(),
      f(),
      D(),
      A(),
      m(),
      n(),
      k(),
      T(),
      _(),
      o(),
      V(),
      L(),
      N(),
      H(),
      a(),
      (J = v()));
  }))();
}
Y();
export { U as VisibleSettingsCommandMenuSectionItems };
//# sourceMappingURL=settings-command-menu-section-items-2e5c03b4cc25.js.map
