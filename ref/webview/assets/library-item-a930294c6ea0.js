import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $en as t,
  C1t as n,
  Din as r,
  Dqt as i,
  E8 as a,
  GJt as o,
  Hcn as s,
  KJt as c,
  KNt as l,
  Kw as u,
  L8 as d,
  LE as f,
  Nin as p,
  Oin as m,
  Q4 as h,
  R5t as g,
  RE as _,
  Rin as v,
  T8 as y,
  Ucn as b,
  Y5t as x,
  Yw as S,
  _Q as C,
  _s as w,
  _w as T,
  ai as E,
  cC as D,
  cfn as O,
  ci as k,
  cs as A,
  di as j,
  eln as M,
  etn as N,
  f7t as P,
  fi as F,
  gQ as I,
  gf as L,
  gw as R,
  hf as z,
  ii as B,
  li as V,
  m7t as ee,
  mi as H,
  oC as te,
  oi as U,
  pC as W,
  pi as G,
  ri as K,
  sfn as q,
  si as J,
  ss as ne,
  ui as re,
  vYt as ie,
  vs as ae,
  vtt as oe,
  win as se,
  y7t as ce,
} from "./app-shared-122c56612a72.js";
import {
  E3 as le,
  F7t as ue,
  G2t as de,
  GTn as fe,
  H7t as Y,
  HTn as pe,
  STn as me,
  T3 as he,
  UTn as ge,
  WTn as _e,
  XL as ve,
  ZL as ye,
  aTn as be,
  bTn as xe,
  cTn as Se,
  fX as Ce,
  gTn as we,
  j7t as Te,
  lTn as Ee,
  lot as De,
  nTn as Oe,
  q2t as ke,
  rTn as Ae,
  tot as je,
  uTn as Me,
  uX as Ne,
  uot as Pe,
  vTn as Fe,
  yTn as Ie,
} from "./app-initial-69cd8dbddec5.js";
import { n as Le, t as Re } from "./profile-avatar-b44e1907dc25.js";
import { a as ze, t as Be } from "./timestamps-85bd12c0e1b2.js";
import { t as Ve } from "./library-file-display-title-92397dfb60f6.js";
import { n as He, t as Ue } from "./library-provider-badge-51f2f1953df5.js";
import {
  a as We,
  c as Ge,
  l as Ke,
  n as qe,
  r as Je,
  s as Ye,
  t as Xe,
} from "./library-item-layout-4b6fd15870ae.js";
function Ze(e) {
  let t = (0, tt.c)(36),
    { node: n } = e,
    r = ee(o),
    a = v(),
    s,
    c,
    l,
    u,
    d,
    f,
    m,
    _,
    y,
    b,
    x,
    S;
  if (
    t[0] !== a ||
    t[1] !== n.shared_by?.name ||
    t[2] !== n.shared_via ||
    t[3] !== r
  ) {
    u = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let [e, ...o] = n.shared_via ?? [];
      if (e == null) {
        u = null;
        break bb0;
      }
      let v;
      t[16] === r
        ? (v = t[17])
        : ((v = function (e) {
            (e.stopPropagation(),
              !e.defaultPrevented &&
                e.button === 0 &&
                !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) &&
                le(r, i));
          }),
          (t[16] = r),
          (t[17] = v));
      let C = v;
      ((l = `flex min-w-0 items-center gap-1`),
        (s = p),
        (b = `libraryNext.items.sharedByTeamsWithOverflow`),
        (x = `{hasSharer, select, true {<sharer>{name}</sharer> via <teams>{teamLink}</teams>} other {via <teams>{teamLink}</teams>}}`),
        (S = `Single-line attribution in the Shared by column. hasSharer indicates whether name identifies the person who shared the item. teamLink contains the first linked team name and a button showing the count of additional teams granting access. The sharer and teams tags preserve truncation around those names.`),
        (f = !!n.shared_by?.name),
        (m = n.shared_by?.name),
        (_ = et),
        (y = $e),
        (c = (0, X.jsxs)(g, {
          className: `group/team inline-flex max-w-full min-w-0 cursor-interaction items-center gap-1 align-bottom hover:text-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring`,
          title: ``,
          to: `/settings/teams/${encodeURIComponent(e.id)}`,
          onClick: C,
          children: [
            (0, X.jsx)(`span`, {
              className: `truncate underline decoration-dotted underline-offset-4`,
              children: e.name,
            }),
            o.length === 0
              ? (0, X.jsx)(h, {
                  className: `opacity-0 group-hover/team:opacity-100 group-focus-visible/team:opacity-100 pointer-coarse:opacity-100`,
                })
              : null,
          ],
        })),
        (d =
          o.length > 0
            ? (0, X.jsx)(te, {
                align: `end`,
                contentWidth: `menu`,
                triggerButton: (0, X.jsx)(`button`, {
                  className: `shrink-0 cursor-interaction hover:text-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring`,
                  type: `button`,
                  title: ``,
                  "aria-label": a.formatMessage(
                    {
                      id: `libraryNext.items.sharedByTeamsMoreLabel`,
                      defaultMessage: `Show {count, plural, one {# more team} other {# more teams}}`,
                      description: `Accessible label for the button that opens a menu of additional teams granting access to a shared Library item`,
                    },
                    { count: o.length },
                  ),
                  onClick: Qe,
                  children: (0, X.jsx)(p, {
                    id: `libraryNext.items.sharedByTeamsMoreCount`,
                    defaultMessage: `+{count, number}`,
                    description: `Compact button showing how many additional teams grant access to a shared Library item`,
                    values: { count: o.length },
                  }),
                }),
                children: o.map((e) =>
                  (0, X.jsx)(
                    D.Item,
                    {
                      asChild: !0,
                      onClick: C,
                      children: (0, X.jsx)(g, {
                        to: `/settings/teams/${encodeURIComponent(e.id)}`,
                        children: e.name,
                      }),
                    },
                    e.id,
                  ),
                ),
              })
            : null));
    }
    ((t[0] = a),
      (t[1] = n.shared_by?.name),
      (t[2] = n.shared_via),
      (t[3] = r),
      (t[4] = s),
      (t[5] = c),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d),
      (t[9] = f),
      (t[10] = m),
      (t[11] = _),
      (t[12] = y),
      (t[13] = b),
      (t[14] = x),
      (t[15] = S));
  } else
    ((s = t[4]),
      (c = t[5]),
      (l = t[6]),
      (u = t[7]),
      (d = t[8]),
      (f = t[9]),
      (m = t[10]),
      (_ = t[11]),
      (y = t[12]),
      (b = t[13]),
      (x = t[14]),
      (S = t[15]));
  if (u !== Symbol.for(`react.early_return_sentinel`)) return u;
  let C;
  t[18] !== c || t[19] !== d
    ? ((C = (0, X.jsxs)(X.Fragment, { children: [c, d] })),
      (t[18] = c),
      (t[19] = d),
      (t[20] = C))
    : (C = t[20]);
  let w;
  t[21] !== C || t[22] !== f || t[23] !== m || t[24] !== _ || t[25] !== y
    ? ((w = { hasSharer: f, name: m, sharer: _, teams: y, teamLink: C }),
      (t[21] = C),
      (t[22] = f),
      (t[23] = m),
      (t[24] = _),
      (t[25] = y),
      (t[26] = w))
    : (w = t[26]);
  let T;
  t[27] !== s || t[28] !== w || t[29] !== b || t[30] !== x || t[31] !== S
    ? ((T = (0, X.jsx)(s, {
        id: b,
        defaultMessage: x,
        description: S,
        values: w,
      })),
      (t[27] = s),
      (t[28] = w),
      (t[29] = b),
      (t[30] = x),
      (t[31] = S),
      (t[32] = T))
    : (T = t[32]);
  let E;
  return (
    t[33] !== l || t[34] !== T
      ? ((E = (0, X.jsx)(`span`, { className: l, children: T })),
        (t[33] = l),
        (t[34] = T),
        (t[35] = E))
      : (E = t[35]),
    E
  );
}
function Qe(e) {
  return e.stopPropagation();
}
function $e(e) {
  return (0, X.jsx)(`span`, {
    className: `flex min-w-0 items-center gap-1`,
    children: e,
  });
}
function et(e) {
  return (0, X.jsx)(`span`, { className: `min-w-0 truncate`, children: e });
}
var tt, X;
function nt() {
  return (nt = e(() => {
    ((tt = q()), P(), m(), x(), W(), oe(), c(), he(), l(), (X = M()));
  }))();
}
function rt(e, t, n) {
  if (ue(e)) return null;
  let r = pe(e.node.id),
    i = n?.filter((e) => e.provider === r);
  if (i == null || i.length < 2) return null;
  if (e.search != null) {
    let t = _e(e.node.external_account, r);
    return t == null ? null : { name: t };
  }
  if (t !== `suggested`) return null;
  let a = e.node.external_account?.key ?? u(e.node.id);
  if (a == null) return null;
  let o = i.find((e) => e.accountKey === a);
  if (o == null) return null;
  let s = o.accountLabel ?? _e(e.node.external_account, r);
  return s == null
    ? o.accountNumber == null
      ? null
      : { number: o.accountNumber }
    : { name: s };
}
function it() {
  return (it = e(() => {
    (S(), fe(), Te());
  }))();
}
function at(e) {
  let t = (0, ot.c)(16),
    { timestamp: n, opened: r, relative: i, dateKind: a } = e,
    o = r !== void 0 && r,
    s = i !== void 0 && i,
    c = v(),
    l = ke();
  if (n == null) return `—`;
  if (a === `activity`) {
    let e;
    return (
      t[0] === n
        ? (e = t[1])
        : ((e = (0, Z.jsx)(Ne, { dateString: n, dayBasis: `elapsed` })),
          (t[0] = n),
          (t[1] = e)),
      e
    );
  }
  if (s || a === `modified-relative`) {
    let e;
    t[2] === n
      ? (e = t[3])
      : ((e = (0, Z.jsx)(Ne, { dateString: n, dayBasis: `elapsed` })),
        (t[2] = n),
        (t[3] = e));
    let r;
    return (
      t[4] !== o || t[5] !== e
        ? ((r = (0, Z.jsx)(p, {
            id: `libraryNext.items.relativeActivity`,
            defaultMessage: `{opened, select, true {Opened {time} ago} other {Modified {time} ago}}`,
            description: `Suggested Library list activity. opened distinguishes last opening from modification; time is an abbreviated elapsed duration such as 2h.`,
            values: { opened: o, time: e },
          })),
          (t[4] = o),
          (t[5] = e),
          (t[6] = r))
        : (r = t[6]),
      r
    );
  }
  let u;
  if (t[7] !== c || t[8] !== l || t[9] !== n) {
    let e = new Date(n),
      r = Be(l, e);
    (r === 0
      ? (u = c.formatTime(e, { hour: `numeric`, minute: `2-digit` }))
      : r === 1
        ? t[11] === c
          ? (u = t[12])
          : ((u = c.formatRelativeTime(-1, `day`, { numeric: `auto` })),
            c.locale.startsWith(`en`) &&
              (u = u.charAt(0).toUpperCase() + u.slice(1)),
            (t[11] = c),
            (t[12] = u))
        : (u =
            r > 0 && r <= l.getDay()
              ? c.formatDate(e, { weekday: `long` })
              : c.formatDate(e, {
                  month: `short`,
                  day: `numeric`,
                  year:
                    e.getFullYear() === l.getFullYear() ? void 0 : `numeric`,
                })),
      (t[7] = c),
      (t[8] = l),
      (t[9] = n),
      (t[10] = u));
  } else u = t[10];
  if (a !== `suggested`) return u;
  let d;
  return (
    t[13] !== o || t[14] !== u
      ? ((d = (0, Z.jsx)(p, {
          id: `libraryNext.items.calendarActivity`,
          defaultMessage: `{opened, select, true {Opened {time}} other {Modified {time}}}`,
          description: `Suggested Library grid activity. opened distinguishes last opening from modification; time is a localized calendar label such as Aug 28 or Yesterday.`,
          values: { opened: o, time: u },
        })),
        (t[13] = o),
        (t[14] = u),
        (t[15] = d))
      : (d = t[15]),
    d
  );
}
var ot, Z;
function st() {
  return (st = e(() => {
    ((ot = q()), m(), ze(), Ce(), de(), (Z = M()));
  }))();
}
var ct, lt;
function ut() {
  return (ut = e(() => {
    (O(),
      (ct = M()),
      (lt = (e) =>
        (0, ct.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, ct.jsx)(`path`, {
            d: `M17.46 16.1903C17.4599 14.8232 16.954 13.8464 16.2324 13.205C15.4986 12.5527 14.5013 12.2128 13.4824 12.2128C12.4634 12.2128 11.4653 12.5526 10.7314 13.205C10.0099 13.8464 9.50396 14.8232 9.50391 16.1903C9.50391 16.5576 9.20614 16.8553 8.83887 16.8553C8.47175 16.8552 8.17383 16.5575 8.17383 16.1903C8.17389 14.4623 8.82922 13.117 9.84863 12.2108C10.8558 11.3157 12.1802 10.8827 13.4824 10.8827C14.7847 10.8828 16.1091 11.3156 17.1162 12.2108C18.1356 13.117 18.79 14.4623 18.79 16.1903C18.79 16.5576 18.4923 16.8553 18.125 16.8553C17.7577 16.8553 17.46 16.5576 17.46 16.1903ZM1.20996 15.4169C1.20996 13.6399 2.02488 12.3419 3.19824 11.6005C4.34687 10.8747 5.80059 10.7042 7.08496 11.0663C7.43844 11.166 7.6446 11.5341 7.54492 11.8876C7.44517 12.2408 7.0779 12.446 6.72461 12.3466C5.77802 12.0796 4.71654 12.2137 3.9082 12.7245C3.12457 13.2197 2.54004 14.0915 2.54004 15.4169C2.53995 15.7841 2.24222 16.0819 1.875 16.0819C1.50778 16.0819 1.21005 15.7841 1.20996 15.4169ZM7.78711 6.90515C7.78711 5.99033 7.04568 5.24794 6.13086 5.24792C5.21603 5.24792 4.47461 5.99032 4.47461 6.90515C4.47484 7.81979 5.21617 8.5614 6.13086 8.5614C7.04553 8.56138 7.78688 7.81978 7.78711 6.90515ZM15.5254 6.51746C15.5252 5.38921 14.6107 4.47466 13.4824 4.47449C12.354 4.47449 11.4387 5.3891 11.4385 6.51746C11.4385 7.64597 12.3539 8.5614 13.4824 8.5614C14.6108 8.56122 15.5254 7.64586 15.5254 6.51746ZM9.11719 6.90515C9.11695 8.55431 7.78007 9.89146 6.13086 9.89148C4.48163 9.89148 3.14477 8.55433 3.14453 6.90515C3.14453 5.25578 4.48149 3.91785 6.13086 3.91785C7.78022 3.91786 9.11719 5.25579 9.11719 6.90515ZM16.8555 6.51746C16.8555 8.3804 15.3453 9.8913 13.4824 9.89148C11.6194 9.89148 10.1084 8.38051 10.1084 6.51746C10.1086 4.65456 11.6195 3.14441 13.4824 3.14441C15.3452 3.14459 16.8553 4.65467 16.8555 6.51746Z`,
          }),
        })));
  }))();
}
function dt(e) {
  let t = (0, Q.c)(58),
    {
      entry: n,
      onOpen: r,
      actions: i,
      favoriteMarker: a,
      source: o,
      selection: c,
      selected: l,
      isDropTarget: u,
      titleAccessory: d,
      showSize: m,
      dateKind: h,
      reserveDisclosureSpace: g,
    } = e,
    _ = u !== void 0 && u,
    y = m !== void 0 && m,
    b = h === void 0 ? `modified` : h,
    x = v(),
    S = ce(Pe),
    C,
    w,
    T,
    E,
    D,
    O,
    k,
    A,
    j;
  if (
    t[0] !== S ||
    t[1] !== b ||
    t[2] !== n ||
    t[3] !== x ||
    t[4] !== g ||
    t[5] !== o
  ) {
    let e = rt(n, b, S),
      r = ht(n, e, x),
      i;
    (t[15] !== n.node.file_size_bytes || t[16] !== n.node.kind
      ? ((i =
          n.node.kind === `file`
            ? (0, $.jsx)(pt, { bytes: n.node.file_size_bytes })
            : `—`),
        (t[15] = n.node.file_size_bytes),
        (t[16] = n.node.kind),
        (t[17] = i))
      : (i = t[17]),
      (w = i),
      (C = We),
      (D = r),
      (O = g),
      (k = o),
      t[18] !== n.node.library_artifact_type ||
      t[19] !== n.node.name ||
      t[20] !== x
        ? ((A = Ve(n.node.name, n.node.library_artifact_type, x)),
          (t[18] = n.node.library_artifact_type),
          (t[19] = n.node.name),
          (t[20] = x),
          (t[21] = A))
        : (A = t[21]),
      t[22] === n
        ? ((T = t[23]), (j = t[24]))
        : ((j = (0, $.jsx)(vt, { entry: n, size: `row` })),
          (T = ue(n) ? void 0 : (0, $.jsx)(Ue, { provider: Y(n) })),
          (t[22] = n),
          (t[23] = T),
          (t[24] = j)),
      (E =
        e == null
          ? null
          : (0, $.jsx)(`span`, {
              className: s(
                `min-w-0 truncate text-secondary`,
                n.search == null &&
                  `opacity-0 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100`,
              ),
              title: gt(e, x),
              children: (0, $.jsx)(p, {
                id: `libraryNext.items.accountAttribution`,
                defaultMessage: `· {named, select, true {{account}} other {Account {number}}}`,
                description: `Connected account attribution beside a Library item's name. named is true when account is its nickname or email; otherwise number distinguishes unnamed accounts. Keep the leading separator.`,
                values: {
                  named: e.name != null,
                  account: e.name,
                  number: e.number,
                },
              }),
            })),
      (t[0] = S),
      (t[1] = b),
      (t[2] = n),
      (t[3] = x),
      (t[4] = g),
      (t[5] = o),
      (t[6] = C),
      (t[7] = w),
      (t[8] = T),
      (t[9] = E),
      (t[10] = D),
      (t[11] = O),
      (t[12] = k),
      (t[13] = A),
      (t[14] = j));
  } else
    ((C = t[6]),
      (w = t[7]),
      (T = t[8]),
      (E = t[9]),
      (D = t[10]),
      (O = t[11]),
      (k = t[12]),
      (A = t[13]),
      (j = t[14]));
  let M;
  t[25] !== n.node.is_shared || t[26] !== n.node.kind
    ? ((M =
        n.node.kind === `file` && n.node.is_shared
          ? (0, $.jsx)(f, { asset: re, className: `shrink-0 text-secondary` })
          : null),
      (t[25] = n.node.is_shared),
      (t[26] = n.node.kind),
      (t[27] = M))
    : (M = t[27]);
  let N;
  t[28] !== a || t[29] !== M || t[30] !== E || t[31] !== d
    ? ((N = (0, $.jsxs)($.Fragment, { children: [E, a, M, d] })),
      (t[28] = a),
      (t[29] = M),
      (t[30] = E),
      (t[31] = d),
      (t[32] = N))
    : (N = t[32]);
  let P = b === `suggested`,
    F;
  t[33] !== b || t[34] !== n || t[35] !== P
    ? ((F = (0, $.jsx)(yt, { entry: n, dateKind: b, relative: P })),
      (t[33] = b),
      (t[34] = n),
      (t[35] = P),
      (t[36] = F))
    : (F = t[36]);
  let I;
  t[37] !== b || t[38] !== n
    ? ((I = b === `shared` ? (0, $.jsx)(ft, { entry: n }) : void 0),
      (t[37] = b),
      (t[38] = n),
      (t[39] = I))
    : (I = t[39]);
  let L = y ? w : void 0,
    R = b === `deleted`,
    z;
  return (
    t[40] !== C ||
    t[41] !== i ||
    t[42] !== _ ||
    t[43] !== r ||
    t[44] !== l ||
    t[45] !== c ||
    t[46] !== T ||
    t[47] !== N ||
    t[48] !== F ||
    t[49] !== I ||
    t[50] !== L ||
    t[51] !== R ||
    t[52] !== D ||
    t[53] !== O ||
    t[54] !== k ||
    t[55] !== A ||
    t[56] !== j
      ? ((z = (0, $.jsx)(C, {
          name: D,
          reserveDisclosureSpace: O,
          source: k,
          displayName: A,
          artwork: j,
          badge: T,
          favoriteMarker: N,
          activity: F,
          sharedBy: I,
          detail: L,
          sizeBeforeDate: R,
          onOpen: r,
          actions: i,
          selection: c,
          selected: l,
          isDropTarget: _,
        })),
        (t[40] = C),
        (t[41] = i),
        (t[42] = _),
        (t[43] = r),
        (t[44] = l),
        (t[45] = c),
        (t[46] = T),
        (t[47] = N),
        (t[48] = F),
        (t[49] = I),
        (t[50] = L),
        (t[51] = R),
        (t[52] = D),
        (t[53] = O),
        (t[54] = k),
        (t[55] = A),
        (t[56] = j),
        (t[57] = z))
      : (z = t[57]),
    z
  );
}
function ft(e) {
  let t = (0, Q.c)(11),
    { entry: n } = e,
    r = n.node.shared_by,
    i;
  t[0] === r?.name
    ? (i = t[1])
    : ((i =
        r?.name ||
        (0, $.jsx)(p, {
          id: `libraryNext.items.unknownSharedBy`,
          defaultMessage: `—`,
          description: `Fallback in the Library Shared by column when the name of the person who shared the file or folder is unavailable`,
        })),
      (t[0] = r?.name),
      (t[1] = i));
  let a = i;
  if (n.node.shared_via?.length) {
    let e;
    (t[2] === n.node
      ? (e = t[3])
      : ((e = (0, $.jsx)(Ze, { node: n.node })), (t[2] = n.node), (t[3] = e)),
      (a = e));
  }
  let o;
  t[4] === r
    ? (o = t[5])
    : ((o = r?.name
        ? (0, $.jsx)(Re, {
            avatarUrl: r.avatar_url,
            colorKey: r.user_id,
            name: r.name,
            size: `response`,
          })
        : null),
      (t[4] = r),
      (t[5] = o));
  let s;
  t[6] === a
    ? (s = t[7])
    : ((s = (0, $.jsx)(`span`, { className: `min-w-0 truncate`, children: a })),
      (t[6] = a),
      (t[7] = s));
  let c;
  return (
    t[8] !== o || t[9] !== s
      ? ((c = (0, $.jsxs)($.Fragment, { children: [o, s] })),
        (t[8] = o),
        (t[9] = s),
        (t[10] = c))
      : (c = t[10]),
    c
  );
}
function pt(e) {
  let t = (0, Q.c)(4),
    { bytes: n } = e,
    r = v();
  if (n == null || !Number.isFinite(n) || n < 0) return `-`;
  let i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = [`B`, `KB`, `MB`, `GB`, `TB`]), (t[0] = i))
    : (i = t[0]);
  let a = i,
    o = n,
    s = 0;
  for (; o >= 1024 && s < a.length - 1; ) ((o /= 1024), (s += 1));
  let c;
  return (
    t[1] !== r || t[2] !== o
      ? ((c = r.formatNumber(
          o,
          Number.isInteger(o)
            ? { maximumFractionDigits: 0 }
            : { minimumSignificantDigits: 3, maximumSignificantDigits: 3 },
        )),
        (t[1] = r),
        (t[2] = o),
        (t[3] = c))
      : (c = t[3]),
    `${c} ${a[s]}`
  );
}
function mt(e) {
  let t = (0, Q.c)(68),
    {
      entry: n,
      onOpen: r,
      actions: i,
      selection: o,
      selected: c,
      isDropTarget: l,
      titleAccessory: u,
      selectionActive: d,
      dateKind: m,
    } = e,
    h = l !== void 0 && l,
    g = d !== void 0 && d,
    _ = m === void 0 ? `modified` : m,
    y = v(),
    { node: b } = n,
    x = ce(Pe),
    S,
    C,
    w,
    T,
    E,
    D,
    O,
    k,
    A,
    j,
    M,
    N,
    P,
    F,
    I;
  if (
    t[0] !== x ||
    t[1] !== i ||
    t[2] !== _ ||
    t[3] !== n ||
    t[4] !== y ||
    t[5] !== h ||
    t[6] !== b.kind ||
    t[7] !== b.library_artifact_type ||
    t[8] !== b.name ||
    t[9] !== b.saved_entity ||
    t[10] !== r ||
    t[11] !== c ||
    t[12] !== o ||
    t[13] !== g ||
    t[14] !== u
  ) {
    let e = rt(n, _, x),
      a = ht(n, e, y),
      l;
    (t[30] !== n || t[31] !== b.library_artifact_type
      ? ((l = b.library_artifact_type !== `flashcards` && Ct(n)),
        (t[30] = n),
        (t[31] = b.library_artifact_type),
        (t[32] = l))
      : (l = t[32]),
      (C = l),
      (w = b.kind === `directory`),
      (S = Xe),
      (N = a),
      (P = !C || w),
      t[33] !== n || t[34] !== w || t[35] !== b.name || t[36] !== u
        ? ((F = w
            ? (0, $.jsxs)($.Fragment, {
                children: [
                  (0, $.jsx)(vt, { entry: n, size: `row` }),
                  (0, $.jsx)(`span`, {
                    className: `min-w-0 truncate`,
                    children: b.name,
                  }),
                  u,
                ],
              })
            : void 0),
          (t[33] = n),
          (t[34] = w),
          (t[35] = b.name),
          (t[36] = u),
          (t[37] = F))
        : (F = t[37]),
      (I = r),
      (T = i),
      (E = o),
      (D = c),
      (O = h),
      (k = g),
      t[38] === n
        ? (A = t[39])
        : ((A = ue(n)
            ? void 0
            : (0, $.jsx)(Ue, { provider: Y(n), thumbnail: !0 })),
          (t[38] = n),
          (t[39] = A)),
      (j =
        !w && b.saved_entity != null
          ? (0, $.jsxs)(`div`, {
              className: `min-w-0 ps-1 pt-2 text-sm text-default`,
              children: [
                (0, $.jsxs)(`div`, {
                  className: `flex min-w-0 items-center gap-2`,
                  children: [
                    (0, $.jsx)(`button`, {
                      type: `button`,
                      "aria-label": a,
                      className: `line-clamp-2 cursor-interaction text-start font-medium`,
                      disabled: r == null,
                      onClick: r,
                      children: b.name,
                    }),
                    u,
                  ],
                }),
                (0, $.jsx)(bt, { entry: n }),
              ],
            })
          : null),
      (M =
        e == null
          ? null
          : (0, $.jsx)(`div`, {
              className: s(
                `truncate ps-1 pt-2 text-xs text-secondary`,
                n.search == null &&
                  `opacity-0 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100`,
              ),
              title: gt(e, y),
              children:
                e.name ??
                (0, $.jsx)(p, {
                  ...Dt.numberedAccount,
                  values: { number: e.number },
                }),
            })),
      (t[0] = x),
      (t[1] = i),
      (t[2] = _),
      (t[3] = n),
      (t[4] = y),
      (t[5] = h),
      (t[6] = b.kind),
      (t[7] = b.library_artifact_type),
      (t[8] = b.name),
      (t[9] = b.saved_entity),
      (t[10] = r),
      (t[11] = c),
      (t[12] = o),
      (t[13] = g),
      (t[14] = u),
      (t[15] = S),
      (t[16] = C),
      (t[17] = w),
      (t[18] = T),
      (t[19] = E),
      (t[20] = D),
      (t[21] = O),
      (t[22] = k),
      (t[23] = A),
      (t[24] = j),
      (t[25] = M),
      (t[26] = N),
      (t[27] = P),
      (t[28] = F),
      (t[29] = I));
  } else
    ((S = t[15]),
      (C = t[16]),
      (w = t[17]),
      (T = t[18]),
      (E = t[19]),
      (D = t[20]),
      (O = t[21]),
      (k = t[22]),
      (A = t[23]),
      (j = t[24]),
      (M = t[25]),
      (N = t[26]),
      (P = t[27]),
      (F = t[28]),
      (I = t[29]));
  let L;
  t[40] !== j || t[41] !== M
    ? ((L = (0, $.jsxs)($.Fragment, { children: [j, M] })),
      (t[40] = j),
      (t[41] = M),
      (t[42] = L))
    : (L = t[42]);
  let R;
  t[43] !== n ||
  t[44] !== w ||
  t[45] !== b.is_shared ||
  t[46] !== b.thumbnail_url
    ? ((R =
        w &&
        (0, $.jsx)(`span`, {
          className: `relative flex min-h-0 w-full flex-1 items-center justify-center`,
          children: b.thumbnail_url
            ? (0, $.jsx)(xt, {
                entry: n,
                size: `card`,
                fallback: (0, $.jsx)(qe, {
                  artwork: b.is_shared
                    ? (0, $.jsx)(f, { asset: ne })
                    : (0, $.jsx)(a, {}),
                }),
              })
            : (0, $.jsx)(qe, {
                artwork: (0, $.jsx)(vt, { entry: n, size: `card` }),
              }),
        })),
      (t[43] = n),
      (t[44] = w),
      (t[45] = b.is_shared),
      (t[46] = b.thumbnail_url),
      (t[47] = R))
    : (R = t[47]);
  let z;
  t[48] !== _ || t[49] !== n || t[50] !== C || t[51] !== w
    ? ((z =
        !w &&
        (C
          ? (0, $.jsx)(`span`, {
              className: `relative flex min-h-0 w-full flex-1 items-center justify-center`,
              children: (0, $.jsx)(vt, {
                entry: n,
                size: `card`,
                fallback: (0, $.jsx)(_t, { entry: n, dateKind: _ }),
              }),
            })
          : (0, $.jsx)(_t, { entry: n, dateKind: _ }))),
      (t[48] = _),
      (t[49] = n),
      (t[50] = C),
      (t[51] = w),
      (t[52] = z))
    : (z = t[52]);
  let B;
  return (
    t[53] !== S ||
    t[54] !== T ||
    t[55] !== E ||
    t[56] !== D ||
    t[57] !== O ||
    t[58] !== k ||
    t[59] !== A ||
    t[60] !== L ||
    t[61] !== R ||
    t[62] !== z ||
    t[63] !== N ||
    t[64] !== P ||
    t[65] !== F ||
    t[66] !== I
      ? ((B = (0, $.jsxs)(S, {
          name: N,
          square: P,
          header: F,
          onOpen: I,
          actions: T,
          selection: E,
          selected: D,
          isDropTarget: O,
          selectionActive: k,
          badge: A,
          caption: L,
          children: [R, z],
        })),
        (t[53] = S),
        (t[54] = T),
        (t[55] = E),
        (t[56] = D),
        (t[57] = O),
        (t[58] = k),
        (t[59] = A),
        (t[60] = L),
        (t[61] = R),
        (t[62] = z),
        (t[63] = N),
        (t[64] = P),
        (t[65] = F),
        (t[66] = I),
        (t[67] = B))
      : (B = t[67]),
    B
  );
}
function ht(e, t, n) {
  let r = ge(pe(e.node.id));
  return t != null && r != null
    ? n.formatMessage(
        {
          id: `libraryNext.items.accountAccessibleName`,
          defaultMessage: `{name} · {provider} · {named, select, true {{account}} other {Account {number}}}`,
          description: `Accessible name for a connected Library item. name is the file or folder title and provider is a cloud storage brand. named is true when account is its nickname or email; otherwise number distinguishes unnamed accounts.`,
        },
        {
          name: e.node.name,
          provider: r,
          named: t.name != null,
          account: t.name,
          number: t.number,
        },
      )
    : e.search != null && r != null
      ? n.formatMessage(
          {
            id: `libraryNext.items.sourceAccessibleName`,
            defaultMessage: `{name} · {provider}`,
            description: `Accessible name for a connected file or folder in Library search when no account label is shown. name is the file or folder title and provider is the cloud storage brand, such as Google Drive or Dropbox.`,
          },
          { name: e.node.name, provider: r },
        )
      : e.node.name;
}
function gt(e, t) {
  return e.name ?? t.formatMessage(Dt.numberedAccount, { number: e.number });
}
function _t(e) {
  let t = (0, Q.c)(20),
    { entry: n, dateKind: r } = e,
    i = v(),
    a;
  t[0] !== n.node.library_artifact_type || t[1] !== n.node.name || t[2] !== i
    ? ((a = Ve(n.node.name, n.node.library_artifact_type, i)),
      (t[0] = n.node.library_artifact_type),
      (t[1] = n.node.name),
      (t[2] = i),
      (t[3] = a))
    : (a = t[3]);
  let o;
  t[4] === n
    ? (o = t[5])
    : ((o =
        n.node.library_artifact_type === `flashcards`
          ? (0, $.jsx)(f, { asset: G })
          : (0, $.jsx)(St, { entry: n, style: `card` })),
      (t[4] = n),
      (t[5] = o));
  let s;
  t[6] !== r || t[7] !== n
    ? ((s =
        r === `deleted`
          ? (n.node.file_extension ?? I(n.node.name))?.toUpperCase()
          : (0, $.jsx)(yt, { entry: n, dateKind: r })),
      (t[6] = r),
      (t[7] = n),
      (t[8] = s))
    : (s = t[8]);
  let c;
  t[9] === s
    ? (c = t[10])
    : ((c = (0, $.jsx)(`span`, { className: `min-w-0 truncate`, children: s })),
      (t[9] = s),
      (t[10] = c));
  let l;
  t[11] === n.node.is_shared
    ? (l = t[12])
    : ((l = n.node.is_shared
        ? (0, $.jsx)(f, { asset: re, className: `shrink-0` })
        : null),
      (t[11] = n.node.is_shared),
      (t[12] = l));
  let u;
  t[13] !== c || t[14] !== l
    ? ((u = (0, $.jsxs)($.Fragment, { children: [c, l] })),
      (t[13] = c),
      (t[14] = l),
      (t[15] = u))
    : (u = t[15]);
  let d;
  return (
    t[16] !== a || t[17] !== o || t[18] !== u
      ? ((d = (0, $.jsx)(Je, { heading: a, artwork: o, footer: u })),
        (t[16] = a),
        (t[17] = o),
        (t[18] = u),
        (t[19] = d))
      : (d = t[19]),
    d
  );
}
function vt(e) {
  let t = (0, Q.c)(23),
    { entry: n, size: r, fallback: i } = e,
    { node: o } = n;
  if (o.library_artifact_type === `flashcards`) {
    let e = r === `row` ? w : G,
      n;
    return (
      t[0] === e
        ? (n = t[1])
        : ((n = (0, $.jsx)(f, { asset: e })), (t[0] = e), (t[1] = n)),
      n
    );
  }
  if (o.kind !== `directory` && !Ct(n)) {
    let e = r === `row` ? `row` : `artwork`,
      i;
    return (
      t[2] !== n || t[3] !== e
        ? ((i = (0, $.jsx)(St, { entry: n, style: e })),
          (t[2] = n),
          (t[3] = e),
          (t[4] = i))
        : (i = t[4]),
      i
    );
  }
  if (
    (r === `card` || o.kind !== `directory`) &&
    (o.thumbnail_url ||
      o.saved_entity?.display_data.image_url ||
      o.library_file_category === `image`)
  ) {
    let e;
    return (
      t[5] !== n || t[6] !== i || t[7] !== r
        ? ((e = (0, $.jsx)(xt, { entry: n, size: r, fallback: i })),
          (t[5] = n),
          (t[6] = i),
          (t[7] = r),
          (t[8] = e))
        : (e = t[8]),
      e
    );
  }
  if (o.kind === `directory`) {
    if (
      o.id === `library:collection:shared-with-me` ||
      /^external-gdrive:(?:account:[A-Za-z0-9_-]+:)?collection:shared-with-me$/u.test(
        o.id,
      )
    ) {
      let e;
      return (
        t[9] === r
          ? (e = t[10])
          : ((e =
              r === `row`
                ? (0, $.jsx)(f, { asset: k })
                : (0, $.jsx)(lt, {
                    "aria-hidden": `true`,
                    className: `size-12 shrink-0`,
                  })),
            (t[9] = r),
            (t[10] = e)),
        e
      );
    }
    if (ue(n)) {
      let e;
      t[11] === n ? (e = t[12]) : ((e = Y(n)), (t[11] = n), (t[12] = e));
      let i;
      return (
        t[13] !== r || t[14] !== e
          ? ((i = (0, $.jsx)(Ue, { provider: e, standalone: r })),
            (t[13] = r),
            (t[14] = e),
            (t[15] = i))
          : (i = t[15]),
        i
      );
    }
    if (o.is_shared) {
      let e;
      return (
        t[16] === r
          ? (e = t[17])
          : ((e =
              r === `row` ? (0, $.jsx)(d, {}) : (0, $.jsx)(f, { asset: ne })),
            (t[16] = r),
            (t[17] = e)),
        e
      );
    }
    let e;
    return (
      t[18] === r
        ? (e = t[19])
        : ((e = r === `row` ? (0, $.jsx)(y, {}) : (0, $.jsx)(a, {})),
          (t[18] = r),
          (t[19] = e)),
      e
    );
  }
  let s = r === `row` ? `row` : `artwork`,
    c;
  return (
    t[20] !== n || t[21] !== s
      ? ((c = (0, $.jsx)(St, { entry: n, style: s })),
        (t[20] = n),
        (t[21] = s),
        (t[22] = c))
      : (c = t[22]),
    c
  );
}
function yt(e) {
  let t = (0, Q.c)(7),
    { entry: n, relative: r, dateKind: i } = e,
    a = r !== void 0 && r,
    o = n.node.updated_at ?? n.node.file_upload_time,
    s;
  t[0] === n ? (s = t[1]) : ((s = Y(n)), (t[0] = n), (t[1] = s));
  let c = s,
    l =
      i === `suggested` &&
      n.lastUsedAt != null &&
      ((c !== `native` && c !== `native_shared`) ||
        o == null ||
        n.lastUsedAt > o),
    u = l ? n.lastUsedAt : o;
  i === `activity` &&
  n.node.library_artifact_type === `page` &&
  n.lastUsedAt !== void 0
    ? (u = n.lastUsedAt)
    : i === `shared`
      ? (u = n.node.shared_at)
      : i === `deleted`
        ? (u = n.node.trashed_at)
        : i === `saved` && (u = n.favorite?.created_at);
  let d;
  return (
    t[2] !== i || t[3] !== l || t[4] !== a || t[5] !== u
      ? ((d = (0, $.jsx)(at, {
          timestamp: u,
          opened: l,
          relative: a,
          dateKind: i,
        })),
        (t[2] = i),
        (t[3] = l),
        (t[4] = a),
        (t[5] = u),
        (t[6] = d))
      : (d = t[6]),
    d
  );
}
function bt(e) {
  let t = (0, Q.c)(13),
    { entry: n } = e,
    r = n.node.saved_entity?.entity_data;
  if (r == null) return null;
  if (r.type === `place`) {
    let e;
    t[0] === r.rating
      ? (e = t[1])
      : ((e =
          r.rating == null
            ? null
            : (0, $.jsxs)(`span`, {
                className: `inline-flex shrink-0 items-center gap-1`,
                children: [
                  (0, $.jsx)(f, { asset: L, className: `shrink-0` }),
                  (0, $.jsx)(se, {
                    value: r.rating,
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  }),
                ],
              })),
        (t[0] = r.rating),
        (t[1] = e));
    let n;
    t[2] !== r.category || t[3] !== r.rating
      ? ((n =
          r.rating != null && r.category != null
            ? (0, $.jsx)(`span`, { "aria-hidden": `true`, children: Et })
            : null),
        (t[2] = r.category),
        (t[3] = r.rating),
        (t[4] = n))
      : (n = t[4]);
    let i;
    t[5] === r.category
      ? (i = t[6])
      : ((i =
          r.category == null
            ? null
            : (0, $.jsx)(`span`, {
                className: `truncate`,
                children: r.category,
              })),
        (t[5] = r.category),
        (t[6] = i));
    let a;
    return (
      t[7] !== e || t[8] !== n || t[9] !== i
        ? ((a = (0, $.jsxs)(`div`, {
            className: `flex min-w-0 items-center gap-1 text-sm text-secondary`,
            children: [e, n, i],
          })),
          (t[7] = e),
          (t[8] = n),
          (t[9] = i),
          (t[10] = a))
        : (a = t[10]),
      a
    );
  }
  let i;
  return (
    t[11] === r.price
      ? (i = t[12])
      : ((i = (0, $.jsx)(`div`, {
          className: `truncate text-sm text-secondary`,
          children: r.price,
        })),
        (t[11] = r.price),
        (t[12] = i)),
    i
  );
}
function xt(e) {
  let t = (0, Q.c)(63),
    { entry: r, size: i, fallback: a, iconStyle: o } = e,
    c = ee(je),
    l = (0, Tt.useRef)(null),
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { once: !0, margin: `200px` }), (t[0] = u))
    : (u = t[0]);
  let d = N(l, u),
    f = r.node.thumbnail_url ?? r.node.saved_entity?.display_data.image_url,
    p;
  t[1] === r ? (p = t[2]) : ((p = Y(r)), (t[1] = r), (t[2] = p));
  let m = p,
    h =
      i === `card` &&
      r.node.kind === `file` &&
      r.node.library_file_category === `image` &&
      r.node.saved_entity == null &&
      (m === `native` || m === `native_shared`),
    [g, _] = (0, Tt.useState)(),
    [v, y] = (0, Tt.useState)(),
    b =
      !h &&
      f != null &&
      /^data:image\/(?:avif|bmp|gif|jpeg|png|svg\+xml|webp|x-icon|vnd\.microsoft\.icon)(?:;[^,]*)?,/iu.test(
        f,
      )
        ? f
        : null,
    x = h ? `library-grid-image` : `library-api`,
    S = c.value.accountId,
    C;
  t[3] === c.value.userId
    ? (C = t[4])
    : ((C = JSON.stringify(c.value.userId ?? null)),
      (t[3] = c.value.userId),
      (t[4] = C));
  let w;
  t[5] !== r.node.id || t[6] !== h
    ? ((w = h ? [r.node.id] : []), (t[5] = r.node.id), (t[6] = h), (t[7] = w))
    : (w = t[7]);
  let T;
  t[8] !== c.value.accountId || t[9] !== x || t[10] !== C || t[11] !== w
    ? ((T = [x, S, C, ...w]),
      (t[8] = c.value.accountId),
      (t[9] = x),
      (t[10] = C),
      (t[11] = w),
      (t[12] = T))
    : (T = t[12]);
  let E;
  t[13] !== r.node.file_id ||
  t[14] !== r.node.gizmo_id ||
  t[15] !== r.node.id ||
  t[16] !== r.node.kind ||
  t[17] !== r.node.mime_type ||
  t[18] !== r.node.name ||
  t[19] !== r.node.saved_entity ||
  t[20] !== r.node.thumbnail_preview_url ||
  t[21] !== h ||
  t[22] !== f
    ? ((E = async (e) =>
        h
          ? {
              kind: `available`,
              ...(await Se(
                {
                  file_id: n(r.node.id)
                    ? r.node.id
                    : (r.node.file_id ?? r.node.id),
                  file_name: r.node.name,
                  gizmo_id: r.node.gizmo_id,
                  mime_type: r.node.mime_type,
                },
                { showInline: !0 },
              )),
            }
          : f != null && Ae(f)
            ? { kind: `available`, ...(await Fe(e)) }
            : f == null ||
                (r.node.kind === `file` &&
                  r.node.saved_entity == null &&
                  xe(f) == null)
              ? {
                  kind: `available`,
                  ...(await Ee(r.node.id, {
                    fileId: r.node.file_id,
                    fileName: r.node.name,
                    mimeType: r.node.mime_type,
                    thumbnailUrl: f ?? null,
                    thumbnailPreviewUrl: r.node.thumbnail_preview_url ?? null,
                  })),
                }
              : { kind: `available`, ...Ie({ download_url: f }) }),
      (t[13] = r.node.file_id),
      (t[14] = r.node.gizmo_id),
      (t[15] = r.node.id),
      (t[16] = r.node.kind),
      (t[17] = r.node.mime_type),
      (t[18] = r.node.name),
      (t[19] = r.node.saved_entity),
      (t[20] = r.node.thumbnail_preview_url),
      (t[21] = h),
      (t[22] = f),
      (t[23] = E))
    : (E = t[23]);
  let D;
  t[24] !== T || t[25] !== E
    ? ((D = { cacheKey: T, resolveAsset: E, useDownloadUrlAsImageSrc: !0 }),
      (t[24] = T),
      (t[25] = E),
      (t[26] = D))
    : (D = t[26]);
  let O = o != null || d,
    k;
  t[27] === O ? (k = t[28]) : ((k = { enabled: O }), (t[27] = O), (t[28] = k));
  let { src: A, isError: j } = be(b == null ? (f ?? r.node.id) : ``, D, k),
    M = b ?? A,
    P = M == null ? j : M === g,
    F = M != null && v?.src === M;
  if (o != null) {
    let e;
    return (
      t[29] !== P || t[30] !== a || t[31] !== o || t[32] !== M
        ? ((e =
            M != null && !P
              ? (0, $.jsx)(`img`, {
                  className: s(
                    {
                      artwork: `size-8`,
                      card: `size-10`,
                      row: `size-5`,
                      "thumbnail-row": `size-4`,
                    }[o],
                    `shrink-0 object-contain`,
                    /^data:image\/svg\+xml[;,]/iu.test(M) && `dark:invert`,
                  ),
                  alt: ``,
                  draggable: !1,
                  src: M,
                  onError: () => _(M),
                })
              : (0, $.jsx)($.Fragment, { children: a })),
          (t[29] = P),
          (t[30] = a),
          (t[31] = o),
          (t[32] = M),
          (t[33] = e))
        : (e = t[33]),
      e
    );
  }
  let I = r.node.saved_entity?.entity_data?.type,
    L = i === `row` || r.node.kind === `directory`,
    R = i === `card` && r.node.kind === `directory` && !P,
    z;
  t[34] !== r.node.height || t[35] !== r.node.width
    ? ((z = wt(r.node.width, r.node.height)),
      (t[34] = r.node.height),
      (t[35] = r.node.width),
      (t[36] = z))
    : (z = t[36]);
  let B = z;
  P || I === `place`
    ? (B = 1)
    : F &&
      (r.node.library_file_category === `image` ||
        r.node.saved_entity != null) &&
      (B = v.aspectRatio);
  let V = R ? Ke.folderStack : `w-full`,
    H = L && !R && `h-full`,
    te = !R && !P && (!F || I === `product`) && `bg-surface-tertiary`,
    U;
  t[37] !== V || t[38] !== H || t[39] !== te
    ? ((U = s(`relative flex items-center justify-center`, V, H, te)),
      (t[37] = V),
      (t[38] = H),
      (t[39] = te),
      (t[40] = U))
    : (U = t[40]);
  let W;
  t[41] !== B || t[42] !== L
    ? ((W = L ? void 0 : { aspectRatio: B }),
      (t[41] = B),
      (t[42] = L),
      (t[43] = W))
    : (W = t[43]);
  let G;
  t[44] === R
    ? (G = t[45])
    : ((G =
        R &&
        (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsx)(`span`, {
              "aria-hidden": !0,
              className: Ke.folderStackBack,
            }),
            (0, $.jsx)(`span`, {
              "aria-hidden": !0,
              className: Ke.folderStackMiddle,
            }),
          ],
        })),
      (t[44] = R),
      (t[45] = G));
  let K;
  t[46] !== r || t[47] !== P || t[48] !== a || t[49] !== i
    ? ((K = P
        ? (a ??
          (0, $.jsx)(St, {
            entry: r,
            style: i === `row` ? `thumbnail-row` : `artwork`,
          }))
        : null),
      (t[46] = r),
      (t[47] = P),
      (t[48] = a),
      (t[49] = i),
      (t[50] = K))
    : (K = t[50]);
  let q;
  t[51] !== I || t[52] !== P || t[53] !== R || t[54] !== F || t[55] !== M
    ? ((q =
        M != null && !P
          ? (0, $.jsx)(`img`, {
              alt: ``,
              draggable: !1,
              src: M,
              onLoad: (e) => {
                y({
                  src: M,
                  aspectRatio: wt(
                    e.currentTarget.naturalWidth,
                    e.currentTarget.naturalHeight,
                  ),
                });
              },
              onError: () => _(M),
              className: s(
                `absolute inset-0 size-full`,
                R && Ke.folderStackFront,
                I === `product` ? `object-contain` : `object-cover`,
                !F && `opacity-0`,
              ),
              loading: `lazy`,
            })
          : null),
      (t[51] = I),
      (t[52] = P),
      (t[53] = R),
      (t[54] = F),
      (t[55] = M),
      (t[56] = q))
    : (q = t[56]);
  let J;
  return (
    t[57] !== U || t[58] !== W || t[59] !== G || t[60] !== K || t[61] !== q
      ? ((J = (0, $.jsxs)(`span`, {
          ref: l,
          className: U,
          style: W,
          children: [G, K, q],
        })),
        (t[57] = U),
        (t[58] = W),
        (t[59] = G),
        (t[60] = K),
        (t[61] = q),
        (t[62] = J))
      : (J = t[62]),
    J
  );
}
function St(e) {
  let t = (0, Q.c)(20),
    { entry: n, style: r } = e,
    i = n.node.file_extension,
    a = n.node.name,
    o = n.node.library_artifact_type,
    s = n.node.mime_type ?? void 0,
    c;
  t[0] === n ? (c = t[1]) : ((c = Y(n)), (t[0] = n), (t[1] = c));
  let l = n.node.kind === `file` ? (n.node.cloud_doc_url ?? void 0) : void 0,
    u;
  t[2] !== n.node.file_extension ||
  t[3] !== n.node.id ||
  t[4] !== n.node.library_artifact_type ||
  t[5] !== n.node.name ||
  t[6] !== r ||
  t[7] !== s ||
  t[8] !== c ||
  t[9] !== l
    ? ((u = (0, $.jsx)(ve, {
        fileExtension: i,
        fileName: a,
        libraryArtifactType: o,
        mimeType: s,
        provider: c,
        mountedLibraryFileId: n.node.id,
        sourceUrl: l,
        style: r,
      })),
      (t[2] = n.node.file_extension),
      (t[3] = n.node.id),
      (t[4] = n.node.library_artifact_type),
      (t[5] = n.node.name),
      (t[6] = r),
      (t[7] = s),
      (t[8] = c),
      (t[9] = l),
      (t[10] = u))
    : (u = t[10]);
  let d = u;
  if (r === `card` || r === `artwork`) {
    let e =
      n.node.saved_entity?.entity_data?.type ??
      n.node.saved_entity?.saved_target.sidebar_params.category;
    if (e === `product`) {
      let e;
      (t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(f, { asset: U })), (t[11] = e))
        : (e = t[11]),
        (d = e));
    } else if (e === `place`) {
      let e;
      (t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(f, { asset: F })), (t[12] = e))
        : (e = t[12]),
        (d = e));
    } else if (n.node.library_file_category === `video`) {
      let e;
      (t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(f, { asset: B, className: `text-file-video` })),
          (t[13] = e))
        : (e = t[13]),
        (d = e));
    } else if (n.node.library_artifact_type === `site_preview`) {
      let e;
      (t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(f, { asset: T, className: `text-purple` })),
          (t[14] = e))
        : (e = t[14]),
        (d = e));
    }
  }
  if (n.node.kind === `file` && !Ct(n) && n.node.thumbnail_url) {
    let e = r === `card` || r === `artwork` ? `card` : `row`,
      i;
    return (
      t[15] !== n || t[16] !== d || t[17] !== r || t[18] !== e
        ? ((i = (0, $.jsx)(xt, {
            entry: n,
            size: e,
            fallback: d,
            iconStyle: r,
          })),
          (t[15] = n),
          (t[16] = d),
          (t[17] = r),
          (t[18] = e),
          (t[19] = i))
        : (i = t[19]),
      i
    );
  }
  return d;
}
function Ct({ node: e }) {
  return (
    e.library_file_category === `image` ||
    (e.saved_entity != null &&
      !!(e.thumbnail_url ?? e.saved_entity.display_data.image_url))
  );
}
function wt(e, t) {
  return e == null || t == null || e <= 0 || t <= 0
    ? 1
    : Math.min(20 / 13, Math.max(1 / 2, e / t));
}
var Q, Tt, $, Et, Dt;
function Ot() {
  return (Ot = e(() => {
    ((Q = q()),
      ae(),
      H(),
      A(),
      j(),
      V(),
      J(),
      E(),
      R(),
      z(),
      K(),
      b(),
      t(),
      P(),
      ie(),
      (Tt = O()),
      m(),
      Le(),
      we(),
      me(),
      _(),
      oe(),
      C(),
      fe(),
      ye(),
      Me(),
      He(),
      nt(),
      Oe(),
      Te(),
      De(),
      it(),
      st(),
      Ye(),
      ut(),
      Ge(),
      ($ = M()),
      (Et = `·`),
      (Dt = r({
        numberedAccount: {
          id: `libraryNext.items.numberedAccount`,
          defaultMessage: `Account {number}`,
          description: `Fallback label for a connected Library account without a nickname or email. number distinguishes accounts from the same cloud storage provider.`,
        },
      })));
  }))();
}
export {
  pt as a,
  st as c,
  ft as i,
  rt as l,
  mt as n,
  Ot as o,
  dt as r,
  at as s,
  yt as t,
  it as u,
};
//# sourceMappingURL=library-item-a930294c6ea0.js.map
