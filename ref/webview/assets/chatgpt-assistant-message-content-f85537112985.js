const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./analysis-dialog-43f868e44a81.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./details-84aae010e731.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $un as n,
  ADt as r,
  Bvt as i,
  D$ as a,
  E6 as o,
  GJt as s,
  Gvt as c,
  HE as l,
  K0 as u,
  KJt as d,
  M0 as f,
  ME as p,
  Nin as m,
  O0 as h,
  Oin as g,
  P$ as _,
  PE as v,
  QT as y,
  Qpt as b,
  Qun as ee,
  RC as te,
  Rin as x,
  SDt as S,
  TE as C,
  VE as w,
  W0 as ne,
  XT as re,
  Y5t as ie,
  ZRt as ae,
  _7t as oe,
  cfn as T,
  d6 as E,
  eln as D,
  f7t as O,
  i6 as se,
  k0 as ce,
  m7t as le,
  nMt as ue,
  s7t as de,
  sfn as k,
  vtt as fe,
  wE as A,
  y7t as pe,
  zC as j,
} from "./app-shared-122c56612a72.js";
import {
  $On as me,
  $_t as M,
  Akn as he,
  Ckn as ge,
  Hd as _e,
  ICn as N,
  Is as ve,
  Kwn as P,
  LCn as F,
  Lkn as ye,
  Ls as I,
  M as L,
  MO as R,
  NO as z,
  Os as be,
  QOn as xe,
  Ukn as B,
  Uln as Se,
  Vd as Ce,
  Vln as V,
  Wxn as H,
  Zi as we,
  _wn as Te,
  avn as Ee,
  bDt as De,
  do as Oe,
  gDt as ke,
  gwn as Ae,
  hDt as je,
  ivn as Me,
  j as Ne,
  kOt as Pe,
  ks as Fe,
  mo as U,
  nc as Ie,
  pDt as W,
  po as G,
  tc as Le,
  tvt as K,
  vDt as Re,
} from "./app-initial-69cd8dbddec5.js";
import { Jo as ze, qo as Be } from "./app-primary-1a9a7a89414a.js";
import {
  a as Ve,
  i as q,
  n as J,
  o as He,
  r as Y,
  t as X,
} from "./resource-card-list-b7c5fce304cd.js";
import {
  D as Ue,
  E as We,
  i as Ge,
  n as Ke,
  r as qe,
  t as Je,
} from "./chatgpt-markdown-view-fb5dea5e8060.js";
import {
  c as Ye,
  f as Xe,
  l as Ze,
  n as Qe,
  s as $e,
  t as et,
} from "./chatgpt_engagement-c4bdc2e975a1.js";
import {
  g as tt,
  h as nt,
  i as rt,
  n as it,
  r as at,
  t as ot,
} from "./file-d8670f11d150.js";
import {
  n as st,
  t as ct,
} from "./chatgpt-moderation-disclaimers-d81167dadd1d.js";
function lt(e, t, n, r, i) {
  try {
    if (t?.messageId == null || t.messageId.startsWith(`WEB:`)) return;
    dt(
      e,
      t,
      r,
      r === `click` ? n[0]?.url : void 0,
      Ze.CHATGPT_LINK_TYPE_SEARCH_CITATION,
      i,
      n.map((e) => ue(e.number)).filter((e) => e != null),
    );
  } catch {}
}
function ut(e, t, n, r, i) {
  try {
    if (t == null || (n === `show` && t.trackShownImpressions === !1)) return;
    dt(e, t, n, r, Ze.CHATGPT_LINK_TYPE_SEARCH_SOURCE, i);
  } catch {}
}
function dt(e, n, r, i, a, o, s) {
  let c;
  if (r === `show` || r === `click`) {
    if (
      i == null ||
      !URL.canParse(i) ||
      ((c = new URL(i)),
      (c.protocol !== `https:` && c.protocol !== `http:`) ||
        (typeof window < `u` &&
          c.origin === window.location.origin &&
          !c.pathname.endsWith(`/bing/redirect`)))
    )
      return;
    ((c.username = ``), (c.password = ``), (c.search = ``), (c.hash = ``));
  }
  let l = n.messageId?.startsWith(`WEB:`) ? void 0 : n.messageId;
  t(e, $e, {
    actionType: {
      click: et.CHATGPT_ENGAGEMENT_ACTION_TYPE_CLICKED,
      show: et.CHATGPT_ENGAGEMENT_ACTION_TYPE_SHOWN,
      hover: et.CHATGPT_ENGAGEMENT_ACTION_TYPE_HOVERED,
      unhover: et.CHATGPT_ENGAGEMENT_ACTION_TYPE_UNHOVERED,
    }[r],
    surfaceLocation: Qe.CHATGPT_ENGAGEMENT_SURFACE_LOCATION_RESPONSE,
    linkAffordance: Ye.CHATGPT_LINK_AFFORDANCE_PILL,
    linkType: a,
    contentReferenceType:
      a === Ze.CHATGPT_LINK_TYPE_SEARCH_CITATION ? `grouped_webpages` : void 0,
    conversationId: e.get(he, n.conversationId) ?? void 0,
    messageId: l,
    assistantMessageId: l,
    url: o ? void 0 : c?.toString(),
    citationNumbers: s,
  });
}
function ft() {
  return (ft = e(() => {
    (b(), Xe(), H(), ae());
  }))();
}
var pt, mt;
function ht() {
  return (ht = e(() => {
    ((pt = T()), (mt = (0, pt.createContext)(void 0)));
  }))();
}
function gt(e) {
  let t = (0, Ot.c)(42),
    { analyticsContext: n, sources: r } = e,
    i = le(s),
    a = x(),
    o = (0, Z.useContext)(ve) === `restricted`,
    [c, l] = (0, Z.useState)(!1),
    u = (0, Z.useRef)(!1),
    d;
  t[0] !== n || t[1] !== o || t[2] !== i || t[3] !== r
    ? ((d = (e) => {
        u.current !== e &&
          ((u.current = e), l(e), lt(i, n, r, e ? `hover` : `unhover`, o));
      }),
      (t[0] = n),
      (t[1] = o),
      (t[2] = i),
      (t[3] = r),
      (t[4] = d))
    : (d = t[4]);
  let f = d,
    p = r[0];
  if (p == null) return null;
  let m;
  t[5] === r
    ? (m = t[6])
    : ((m = (e) => {
        if (e != null)
          return Ie(e, {
            text: r.flatMap(_t).join(` `),
            highlight: K() ? `block` : `auto`,
          });
      }),
      (t[5] = r),
      (t[6] = m));
  let h;
  t[7] !== a || t[8] !== p.displayLabel || t[9] !== r.length
    ? ((h = a.formatMessage(
        {
          id: `quorum.citations.pill.label`,
          defaultMessage: `Citation: {sourceName}, {sourceCount, plural, one {# source} other {# sources}}`,
          description: `Accessible label for a clinical citation pill. The count includes all sources grouped into the pill.`,
        },
        { sourceName: p.displayLabel, sourceCount: r.length },
      )),
      (t[7] = a),
      (t[8] = p.displayLabel),
      (t[9] = r.length),
      (t[10] = h))
    : (h = t[10]);
  let g;
  t[11] !== m || t[12] !== h
    ? ((g = {
        ref: m,
        "aria-label": h,
        className: `group inline-flex h-6 max-w-[28ch] cursor-interaction items-center justify-center gap-1.5 rounded-full border border-default bg-surface ps-1 pe-2 text-xs leading-5 font-normal text-default! no-underline! select-none hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`,
        "data-testid": `clinical-citation`,
      }),
      (t[11] = m),
      (t[12] = h),
      (t[13] = g))
    : (g = t[13]);
  let _ = g,
    v;
  t[14] === p
    ? (v = t[15])
    : ((v = (0, Q.jsx)(Et, { source: p })), (t[14] = p), (t[15] = v));
  let y;
  t[16] === p.displayLabel
    ? (y = t[17])
    : ((y = (0, Q.jsx)(`span`, {
        className: `max-w-[18ch] min-w-0 flex-auto truncate`,
        children: p.displayLabel,
      })),
      (t[16] = p.displayLabel),
      (t[17] = y));
  let b;
  t[18] === r.length
    ? (b = t[19])
    : ((b =
        r.length > 1 &&
        (0, Q.jsx)(`span`, {
          className: `shrink-0 text-secondary`,
          "aria-hidden": `true`,
          children: `+${r.length - 1}`,
        })),
      (t[18] = r.length),
      (t[19] = b));
  let ee;
  t[20] !== v || t[21] !== y || t[22] !== b
    ? ((ee = (0, Q.jsxs)(Q.Fragment, { children: [v, y, b] })),
      (t[20] = v),
      (t[21] = y),
      (t[22] = b),
      (t[23] = ee))
    : (ee = t[23]);
  let te = ee,
    S;
  t[24] === f
    ? (S = t[25])
    : ((S = (e) => {
        e.target instanceof HTMLElement &&
          e.target.matches(`:focus-visible`) &&
          f(!0);
      }),
      (t[24] = f),
      (t[25] = S));
  let C;
  t[26] === r
    ? (C = t[27])
    : ((C = (0, Q.jsx)(vt, { sources: r })), (t[26] = r), (t[27] = C));
  let w;
  t[28] !== n ||
  t[29] !== o ||
  t[30] !== te ||
  t[31] !== _ ||
  t[32] !== p.url ||
  t[33] !== i ||
  t[34] !== r
    ? ((w = (0, Q.jsx)(`span`, {
        className: `ms-1 inline-flex max-w-full items-center align-middle font-sans select-none`,
        children:
          p.url == null
            ? (0, Q.jsx)(`button`, { ..._, type: `button`, children: te })
            : (0, Q.jsx)(V, {
                ..._,
                href: p.url,
                initiator: `markdown_link_click`,
                isBrowserEnabled: !1,
                onClick: () => lt(i, n, r, `click`, o),
                requiresConfirmation: o,
                children: te,
              }),
      })),
      (t[28] = n),
      (t[29] = o),
      (t[30] = te),
      (t[31] = _),
      (t[32] = p.url),
      (t[33] = i),
      (t[34] = r),
      (t[35] = w))
    : (w = t[35]);
  let ne;
  return (
    t[36] !== f || t[37] !== c || t[38] !== C || t[39] !== w || t[40] !== S
      ? ((ne = (0, Q.jsx)(re, {
          align: `start`,
          delayDuration: 150,
          interactive: !0,
          onFocus: S,
          onOpenChange: f,
          open: c,
          side: `bottom`,
          tooltipContent: C,
          tooltipMaxWidth: `min(30rem, var(--radix-tooltip-content-available-width), calc(100vw - 16px))`,
          variant: `rich`,
          children: w,
        })),
        (t[36] = f),
        (t[37] = c),
        (t[38] = C),
        (t[39] = w),
        (t[40] = S),
        (t[41] = ne))
      : (ne = t[41]),
    ne
  );
}
function _t(e) {
  return [
    e.displayLabel,
    e.title,
    e.sourceName,
    e.authors,
    e.dateDisplay,
    e.doi,
    e.url,
    e.snippet,
  ];
}
function vt(e) {
  let t = (0, Ot.c)(4),
    { sources: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = [...n].sort(bt).map(yt)), (t[0] = n), (t[1] = r));
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i = (0, Q.jsx)(`ol`, {
          className: `flex max-h-105 w-120 max-w-full flex-col gap-3 overflow-y-auto p-3 text-start text-sm font-normal`,
          children: r,
        })),
        (t[2] = r),
        (t[3] = i)),
    i
  );
}
function yt(e) {
  return (0, Q.jsx)(
    `li`,
    { children: (0, Q.jsx)(Ct, { source: e, variant: `tooltip` }) },
    e.sourceKey,
  );
}
function bt(e, t) {
  return e.number - t.number;
}
function xt(e) {
  let t = (0, Ot.c)(27),
    { isStreaming: n, sources: r } = e,
    i = n !== void 0 && n,
    a = x(),
    [o, s] = (0, Z.useState)(!0),
    c = (0, Z.useId)();
  if (r.length === 0) return null;
  let l = i ? `` : void 0,
    u;
  t[0] !== o || t[1] !== a || t[2] !== r.length
    ? ((u = a.formatMessage(
        {
          id: `quorum.citations.panel.toggle`,
          defaultMessage: `{expanded, select, true {Collapse} other {Expand}} {count, plural, one {# citation} other {# citations}}`,
          description: `Accessible label for expanding or collapsing the clinical citation bibliography below an answer.`,
        },
        { expanded: String(o), count: r.length },
      )),
      (t[0] = o),
      (t[1] = a),
      (t[2] = r.length),
      (t[3] = u))
    : (u = t[3]);
  let d;
  t[4] === o ? (d = t[5]) : ((d = () => s(!o)), (t[4] = o), (t[5] = d));
  let f;
  t[6] === o
    ? (f = t[7])
    : ((f = (0, Q.jsx)(`span`, {
        className: `flex size-6 shrink-0 items-center justify-center`,
        children: o ? (0, Q.jsx)(se, {}) : (0, Q.jsx)(E, {}),
      })),
      (t[6] = o),
      (t[7] = f));
  let p, h;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Q.jsx)(`span`, {
        className: `font-semibold`,
        children: (0, Q.jsx)(m, {
          id: `quorum.citations.panel.title`,
          defaultMessage: `Citations`,
          description: `Heading for the list of clinical sources cited in an answer.`,
        }),
      })),
      (h = (0, Q.jsx)(`span`, {
        "aria-hidden": `true`,
        className: `text-secondary`,
        children: `·`,
      })),
      (t[8] = p),
      (t[9] = h))
    : ((p = t[8]), (h = t[9]));
  let g;
  t[10] === r.length
    ? (g = t[11])
    : ((g = (0, Q.jsx)(`span`, {
        className: `text-secondary`,
        children: r.length,
      })),
      (t[10] = r.length),
      (t[11] = g));
  let _;
  t[12] !== o ||
  t[13] !== c ||
  t[14] !== u ||
  t[15] !== d ||
  t[16] !== f ||
  t[17] !== g
    ? ((_ = (0, Q.jsxs)(`button`, {
        "aria-controls": c,
        "aria-expanded": o,
        "aria-label": u,
        className: `flex w-full cursor-interaction items-center gap-1.5 rounded-lg py-1.5 text-start text-base leading-6 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`,
        onClick: d,
        type: `button`,
        children: [f, p, h, g],
      })),
      (t[12] = o),
      (t[13] = c),
      (t[14] = u),
      (t[15] = d),
      (t[16] = f),
      (t[17] = g),
      (t[18] = _))
    : (_ = t[18]);
  let v;
  t[19] !== o || t[20] !== c || t[21] !== r
    ? ((v =
        o &&
        (0, Q.jsx)(`ol`, {
          className: `flex flex-col py-1`,
          id: c,
          children: r.map(St),
        })),
      (t[19] = o),
      (t[20] = c),
      (t[21] = r),
      (t[22] = v))
    : (v = t[22]);
  let y;
  return (
    t[23] !== v || t[24] !== l || t[25] !== _
      ? ((y = (0, Q.jsxs)(`section`, {
          className: `mt-6 flex w-full min-w-0 flex-col`,
          "data-preserve-turn-viewport": l,
          children: [_, v],
        })),
        (t[23] = v),
        (t[24] = l),
        (t[25] = _),
        (t[26] = y))
      : (y = t[26]),
    y
  );
}
function St(e) {
  return (0, Q.jsx)(
    `li`,
    {
      className: `rounded-lg py-2 hover:bg-surface-secondary`,
      children: (0, Q.jsx)(Ct, { source: e, variant: `bibliography` }),
    },
    e.sourceKey,
  );
}
function Ct(e) {
  let t = (0, Ot.c)(23),
    { source: n, variant: r } = e,
    i = (0, Z.useContext)(ve) === `restricted`,
    a =
      r === `bibliography`
        ? `flex h-5 w-6 shrink-0 items-center justify-center text-secondary tabular-nums`
        : `w-5 shrink-0 text-secondary tabular-nums`,
    o;
  t[0] === n.number
    ? (o = t[1])
    : ((o = (0, Q.jsx)(m, {
        id: `quorum.citations.source.number`,
        defaultMessage: `{number}.`,
        description: `Number identifying a cited source in the clinical bibliography.`,
        values: { number: n.number },
      })),
      (t[0] = n.number),
      (t[1] = o));
  let s;
  t[2] !== a || t[3] !== o
    ? ((s = (0, Q.jsx)(`span`, { className: a, children: o })),
      (t[2] = a),
      (t[3] = o),
      (t[4] = s))
    : (s = t[4]);
  let c =
      r === `bibliography`
        ? `flex min-w-0 flex-1 flex-col gap-1`
        : `flex min-w-0 flex-1 flex-col gap-2`,
    l =
      r === `bibliography`
        ? `line-clamp-2 font-semibold break-words underline decoration-dotted underline-offset-3`
        : `line-clamp-3 font-medium break-words underline decoration-dotted underline-offset-3`,
    u;
  t[5] === n.title
    ? (u = t[6])
    : ((u = Dt(n.title)), (t[5] = n.title), (t[6] = u));
  let d;
  t[7] !== l || t[8] !== u
    ? ((d = (0, Q.jsx)(`span`, { className: l, children: u })),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d))
    : (d = t[9]);
  let f;
  t[10] === n
    ? (f = t[11])
    : ((f = (0, Q.jsx)(wt, { source: n })), (t[10] = n), (t[11] = f));
  let p;
  t[12] !== c || t[13] !== d || t[14] !== f
    ? ((p = (0, Q.jsxs)(`span`, { className: c, children: [d, f] })),
      (t[12] = c),
      (t[13] = d),
      (t[14] = f),
      (t[15] = p))
    : (p = t[15]);
  let h;
  t[16] !== s || t[17] !== p
    ? ((h = (0, Q.jsxs)(Q.Fragment, { children: [s, p] })),
      (t[16] = s),
      (t[17] = p),
      (t[18] = h))
    : (h = t[18]);
  let g = h,
    _;
  return (
    t[19] !== i || t[20] !== g || t[21] !== n.url
      ? ((_ =
          n.url == null
            ? (0, Q.jsx)(`span`, {
                className: `flex min-w-0 gap-1.5 text-sm leading-5 text-default`,
                children: g,
              })
            : (0, Q.jsx)(V, {
                className: `flex min-w-0 gap-1.5 text-sm leading-5 text-default! no-underline!`,
                href: n.url,
                initiator: `markdown_link_click`,
                requiresConfirmation: i,
                children: g,
              })),
        (t[19] = i),
        (t[20] = g),
        (t[21] = n.url),
        (t[22] = _))
      : (_ = t[22]),
    _
  );
}
function wt(e) {
  let t = (0, Ot.c)(12),
    { source: n } = e,
    r;
  t[0] !== n.authors || t[1] !== n.dateDisplay || t[2] !== n.sourceName
    ? ((r = [n.sourceName, n.dateDisplay, n.authors].filter(Tt)),
      (t[0] = n.authors),
      (t[1] = n.dateDisplay),
      (t[2] = n.sourceName),
      (t[3] = r))
    : (r = t[3]);
  let i = r,
    a;
  t[4] === n
    ? (a = t[5])
    : ((a = (0, Q.jsx)(Et, { source: n })), (t[4] = n), (t[5] = a));
  let o;
  t[6] !== i || t[7] !== n.authors
    ? ((o = i.map((e, t) =>
        (0, Q.jsxs)(
          `span`,
          {
            className: `contents`,
            children: [
              t > 0 &&
                (0, Q.jsx)(`span`, { "aria-hidden": `true`, children: `·` }),
              (0, Q.jsx)(`span`, {
                className: e === n.authors ? `italic` : void 0,
                children: e,
              }),
            ],
          },
          t,
        ),
      )),
      (t[6] = i),
      (t[7] = n.authors),
      (t[8] = o))
    : (o = t[8]);
  let s;
  return (
    t[9] !== a || t[10] !== o
      ? ((s = (0, Q.jsxs)(`span`, {
          className: `flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm leading-5 text-secondary`,
          children: [a, o],
        })),
        (t[9] = a),
        (t[10] = o),
        (t[11] = s))
      : (s = t[11]),
    s
  );
}
function Tt(e) {
  return e != null;
}
function Et(e) {
  let t = (0, Ot.c)(5),
    { source: n } = e,
    r = (0, Z.useContext)(mt),
    i = (0, Z.useContext)(ve) === `restricted`,
    a = n.iconUrl ?? n.url,
    o;
  return (
    t[0] !== i || t[1] !== a || t[2] !== r || t[3] !== n.displayLabel
      ? ((o =
          a == null
            ? (0, Q.jsx)(`span`, {
                "aria-hidden": `true`,
                className: `inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-surface-secondary text-xs text-secondary`,
                children: n.displayLabel.slice(0, 1).toUpperCase(),
              })
            : (0, Q.jsx)(R, {
                className: `size-4 shrink-0 overflow-hidden rounded-full`,
                globeSize: 16,
                href: a,
                loadRemote: r ?? !i,
              })),
        (t[0] = i),
        (t[1] = a),
        (t[2] = r),
        (t[3] = n.displayLabel),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function Dt(e) {
  if (typeof document > `u` || !e.includes(`<`)) return e;
  let t = document.createElement(`template`);
  t.innerHTML = e;
  let n = (e) =>
    Array.from(e, (e, t) => {
      if (e.nodeType === 3) return e.textContent;
      if (!(e instanceof Element)) return null;
      let r = n(e.childNodes),
        i = e.tagName.toLowerCase();
      return [`i`, `sup`, `sub`, `scp`].includes(i)
        ? (0, Z.createElement)(
            i === `scp` ? `span` : i,
            { key: t, className: i === `scp` ? `uppercase` : void 0 },
            r,
          )
        : r;
    });
  return n(t.content.childNodes);
}
var Ot, Z, Q;
function kt() {
  return (kt = e(() => {
    ((Ot = k()),
      M(),
      O(),
      (Z = T()),
      g(),
      Le(),
      Se(),
      z(),
      fe(),
      y(),
      I(),
      ft(),
      d(),
      ht(),
      (Q = D()));
  }))();
}
function At(e) {
  let t = (0, jt.c)(12),
    n = x(),
    r = U(),
    i,
    a;
  t[0] !== n || t[1] !== e.attributes || t[2] !== r
    ? ((i = We(e.attributes, r?.contentReferences)),
      (a =
        i == null || r == null
          ? void 0
          : nt(
              n,
              r.contentReferences,
              i.index,
              r.contentReferenceMessageIds,
              r.messageId,
            )),
      (t[0] = n),
      (t[1] = e.attributes),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a))
    : ((i = t[3]), (a = t[4]));
  let o = a;
  if (o != null && r != null && i != null) {
    let e;
    return (
      t[5] !== i || t[6] !== o.isLeading || t[7] !== o.sources || t[8] !== r
        ? ((e = o.isLeading
            ? (0, Mt.jsx)(gt, {
                analyticsContext: {
                  conversationId: r.conversationId,
                  messageId:
                    r.contentReferenceMessageIds == null
                      ? r.messageId
                      : r.contentReferenceMessageIds[i.index],
                },
                sources: o.sources,
              })
            : null),
          (t[5] = i),
          (t[6] = o.isLeading),
          (t[7] = o.sources),
          (t[8] = r),
          (t[9] = e))
        : (e = t[9]),
      e
    );
  }
  let s;
  return (
    t[10] === e
      ? (s = t[11])
      : ((s = (0, Mt.jsx)(qe, { ...e })), (t[10] = e), (t[11] = s)),
    s
  );
}
var jt, Mt;
function Nt() {
  return (Nt = e(() => {
    ((jt = k()), g(), Ge(), Ue(), G(), kt(), tt(), (Mt = D()));
  }))();
}
function Pt(e, { canPreviewSandboxFiles: t = !0 } = {}) {
  let n = new Map(),
    r = new Map();
  return e.flatMap((e, i) => {
    let a = Ft(e, t),
      o = at(e);
    if (a == null || o == null) return [];
    let s = P(e.file_id) ?? P(e.id),
      c = n.get(a) ?? (s == null ? void 0 : r.get(s));
    if (c != null)
      return (
        c.contentReferenceIndexes.push(i),
        n.set(a, c),
        s != null && r.set(s, c),
        []
      );
    let l = {
      contentReferenceIndex: i,
      contentReferenceIndexes: [i],
      fileKey: a,
      fileName: o,
      reference: e,
    };
    return (n.set(a, l), s != null && r.set(s, l), [l]);
  });
}
function Ft(e, t) {
  let n = at(e),
    r = P(e.matched_text),
    i = P(e.sandbox_path),
    a = P(e.cloud_doc_url),
    o = e.codex_file_citation_purpose === `output` && a != null ? ne(a) : null,
    s = o?.workspaceDocument == null ? null : o.nativeFileId;
  return e.type !== `file` ||
    !Pe(e) ||
    n == null ||
    (s == null && !t) ||
    (s == null && i == null && !r?.includes(`sandbox:`)) ||
    e.source_type === `library_folder` ||
    (s == null && !F(n))
    ? null
    : ((s == null ? null : `google:${s}`) ??
        P(e.library_file_id) ??
        P(e.file_id) ??
        P(e.id) ??
        i);
}
function It() {
  return (It = e(() => {
    (u(), N(), rt());
  }))();
}
function Lt(e) {
  let t = (0, Bt.c)(7),
    { contentReferences: n, liveResources: r } = e,
    i = U(),
    a;
  t[0] !== n || t[1] !== i || t[2] !== r
    ? ((a = [
        ...Pt(n, { canPreviewSandboxFiles: Ce({ browserPreview: !0 }) }).map(
          zt,
        ),
        ...(i == null
          ? []
          : (r ?? []).map((e) =>
              (0, Vt.jsx)(
                Y,
                {
                  conversationId: i.conversationId,
                  hostId: i.hostId,
                  resource: e,
                },
                h(e),
              ),
            )),
      ]),
      (t[0] = n),
      (t[1] = i),
      (t[2] = r),
      (t[3] = a))
    : (a = t[3]);
  let o = a;
  if (o.length === 0) return null;
  let s;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Vt.jsx)(m, {
        id: `chatgpt.artifacts.end_resources.toggle.show_less.label`,
        defaultMessage: `Show less`,
        description: `Button label at the bottom of an expanded file-card list under a ChatGPT response. Clicking it collapses the list back to the first three files. This is a short, space-limited label for end users.`,
      })),
      (t[4] = s))
    : (s = t[4]);
  let c;
  return (
    t[5] === o
      ? (c = t[6])
      : ((c = (0, Vt.jsx)(`div`, {
          className: `mt-3 w-full max-w-120`,
          children: (0, Vt.jsx)(X, {
            showLessLabel: s,
            showMoreLabel: Rt,
            variant: `artifact-list`,
            children: o,
          }),
        })),
        (t[5] = o),
        (t[6] = c)),
    c
  );
}
function Rt(e) {
  return (0, Vt.jsx)(m, {
    id: `chatgpt.artifacts.end_resources.toggle.show_more.label`,
    defaultMessage: `{hiddenResourceCount, number} more`,
    description: `Button label at the bottom of a collapsed file-card list under a ChatGPT response. Clicking it reveals the remaining files. Placeholder {hiddenResourceCount} is the number of hidden files and is always a positive integer. This is a short, space-limited label for end users.`,
    values: { hiddenResourceCount: e },
  });
}
function zt(e) {
  let { contentReferenceIndex: t, fileKey: n, reference: r } = e;
  return (0, Vt.jsx)(
    ot,
    { contentReferenceIndex: t, presentation: `artifact-row`, reference: r },
    `file:${n}`,
  );
}
var Bt, Vt;
function Ht() {
  return (Ht = e(() => {
    ((Bt = k()), ce(), g(), q(), J(), It(), it(), G(), _e(), (Vt = D()));
  }))();
}
var Ut, Wt;
function Gt() {
  return (Gt = e(() => {
    ((Ut = T()), (Wt = (0, Ut.createContext)(!0)));
  }))();
}
function Kt(e) {
  let t = (0, qt.c)(10),
    { conversationId: n, handoff: r } = e,
    i = le(a),
    { sharedConversationId: o } = de(),
    s = oe(he, n);
  if (r == null || o != null || s == null) return null;
  let c;
  t[0] !== n ||
  t[1] !== r.browserOwnerConversationId ||
  t[2] !== r.tabId ||
  t[3] !== i
    ? ((c = () => {
        ze(i, n, {
          targetTabId: r.tabId,
          browserOwnerConversationId: r.browserOwnerConversationId,
        });
      }),
      (t[0] = n),
      (t[1] = r.browserOwnerConversationId),
      (t[2] = r.tabId),
      (t[3] = i),
      (t[4] = c))
    : (c = t[4]);
  let l;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Jt.jsx)(Ne, { className: `icon-sm` })), (t[5] = l))
    : (l = t[5]);
  let u, d;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Jt.jsx)(`span`, {
        className: `flex-1 text-start`,
        children: (0, Jt.jsx)(m, {
          id: `chatgptConversations.cloudBrowser.handoff.open`,
          defaultMessage: `Open cloud browser`,
          description: `Action beneath an assistant message that securely opens the specific cloud-browser tab handed off to the user`,
        }),
      })),
      (d = (0, Jt.jsx)(te, { className: `icon-sm` })),
      (t[6] = u),
      (t[7] = d))
    : ((u = t[6]), (d = t[7]));
  let f;
  return (
    t[8] === c
      ? (f = t[9])
      : ((f = (0, Jt.jsxs)(p, {
          className: `mt-2 w-fit max-w-full self-start`,
          color: `secondary`,
          radius: `large`,
          size: `conversationPill`,
          onClick: c,
          children: [l, u, d],
        })),
        (t[8] = c),
        (t[9] = f)),
    f
  );
}
var qt, Jt;
function Yt() {
  return (Yt = e(() => {
    ((qt = k()), O(), g(), ie(), v(), L(), j(), _(), H(), Be(), (Jt = D()));
  }))();
}
function Xt(e, t, { conversationId: n, isTemporaryChat: r, messageId: a }) {
  if (r || !a) return;
  let o = t.ownerDocument,
    s = (r) => {
      let s = o.getSelection();
      if (
        Zt.has(r) ||
        s == null ||
        s.rangeCount === 0 ||
        s.isCollapsed ||
        !t.contains(s.getRangeAt(0).startContainer) ||
        r
          .composedPath()
          .some(
            (e) =>
              e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement,
          )
      )
        return;
      let c = s.toString().length,
        { authLoading: l, authMethod: u } = e.get(S),
        d = e.get(he, n);
      c === 0 ||
        l ||
        u !== `chatgpt` ||
        d == null ||
        e.get(B, n) ||
        (Zt.add(r),
        i
          .safePost(`/conversation/implicit_message_feedback`, {
            requestBody: {
              conversation_id: d,
              message_id: a,
              source: `keyboard`,
              location: `selection`,
              feedback: { feedback_type: `copy`, selected_text_length: c },
            },
          })
          .catch(() => void 0));
    };
  return (
    o.addEventListener(`copy`, s, !0),
    () => o.removeEventListener(`copy`, s, !0)
  );
}
var Zt;
function Qt() {
  return (Qt = e(() => {
    (r(), c(), H(), (Zt = new WeakSet()));
  }))();
}
function $t(e) {
  let t = (0, en.c)(15),
    { items: n } = e,
    [r, i] = (0, tn.useState)(!1),
    a = (0, tn.useRef)(null),
    s = x(),
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = s.formatMessage({
        id: `chatgpt.pythonExecution.viewAnalysis`,
        defaultMessage: `View analysis`,
        description: `Accessible label and tooltip for opening the read-only Python source and output behind an assistant response`,
      })),
      (t[0] = s),
      (t[1] = c));
  let l = c,
    u,
    d;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = () => i(!0)), (d = (0, nn.jsx)(o, {})), (t[2] = u), (t[3] = d))
    : ((u = t[2]), (d = t[3]));
  let f;
  t[4] === l
    ? (f = t[5])
    : ((f = (0, nn.jsx)(p, {
        ref: a,
        "aria-label": l,
        color: `secondary`,
        radius: `full`,
        size: `iconCircleSm`,
        onClick: u,
        children: d,
      })),
      (t[4] = l),
      (t[5] = f));
  let m;
  t[6] !== l || t[7] !== f
    ? ((m = (0, nn.jsx)(re, { tooltipContent: l, children: f })),
      (t[6] = l),
      (t[7] = f),
      (t[8] = m))
    : (m = t[8]);
  let h;
  t[9] !== r || t[10] !== n
    ? ((h = r
        ? (0, nn.jsx)(rn, {
            items: n,
            onClose: () => i(!1),
            onCloseAutoFocus: (e) => {
              (e.preventDefault(), a.current?.focus());
            },
          })
        : null),
      (t[9] = r),
      (t[10] = n),
      (t[11] = h))
    : (h = t[11]);
  let g;
  return (
    t[12] !== m || t[13] !== h
      ? ((g = (0, nn.jsxs)(`span`, {
          className: `inline-flex align-middle`,
          children: [m, h],
        })),
        (t[12] = m),
        (t[13] = h),
        (t[14] = g))
      : (g = t[14]),
    g
  );
}
var en, tn, nn, rn;
function an() {
  return (an = e(() => {
    ((en = k()),
      (tn = T()),
      g(),
      v(),
      fe(),
      A(),
      y(),
      (nn = D()),
      n(),
      (rn = C(
        async () =>
          (
            await ee(
              async () => {
                let { PythonAnalysisDialog: e } = await import(
                  `./analysis-dialog-43f868e44a81.js`
                );
                return { PythonAnalysisDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4]),
              import.meta.url,
            )
          ).PythonAnalysisDialog,
        { propagateLoadError: !0 },
      )));
  }))();
}
function on(e, t) {
  let n = e.ownerDocument,
    r = n.defaultView;
  if (r == null) return () => {};
  let i = !1,
    a = null,
    o = null,
    s = () => {},
    c = () => {
      ((i = !0),
        f.disconnect(),
        n.removeEventListener(`visibilitychange`, l),
        s(),
        a != null && r.cancelAnimationFrame(a),
        o != null && r.cancelAnimationFrame(o));
    },
    l = () => {
      n.hidden && (t.skipFirstPaint(), c());
    },
    u = () => {
      let n = e.querySelector(
        `:scope > [data-markdown-text-style="assistant-message"]`,
      );
      if (n == null) return !1;
      if (n.querySelector(`dil-renderer`) != null)
        return (t.skipFirstPaint(), c(), !1);
      let r = n.textContent?.replace(/\u200B/g, ``).trim() ?? ``;
      return (
        r.length > 0 &&
        n.querySelector(`[role="status"]`)?.textContent?.trim() !== r
      );
    },
    d = () => {
      if (!i) {
        if (t.paintReadiness() === `closed`) {
          c();
          return;
        }
        if (n.hidden) {
          l();
          return;
        }
        t.paintReadiness() === `ready` &&
          a == null &&
          o == null &&
          u() &&
          (a = r.requestAnimationFrame(() => {
            ((a = null),
              (o = r.requestAnimationFrame(() => {
                ((o = null),
                  !i &&
                    e.isConnected &&
                    !n.hidden &&
                    u() &&
                    (t.recordFirstPaint(), c()));
              })));
          }));
      }
    },
    f = new MutationObserver(d);
  return (
    f.observe(e, { characterData: !0, childList: !0, subtree: !0 }),
    n.addEventListener(`visibilitychange`, l),
    (s = t.observePaintReadiness(d)),
    d(),
    c
  );
}
function sn(e) {
  let t = (0, pn.c)(3),
    { conversationId: n } = e,
    r = le(s),
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = (0, hn.jsx)(`span`, {
          ref: (e) => {
            if (e != null) return ke(r, n);
          },
          hidden: !0,
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function cn(e) {
  let t = (0, pn.c)(5),
    { children: n, messages: r } = e;
  if (n == null || r == null || r.length === 0) return n;
  let i;
  t[0] === r
    ? (i = t[1])
    : ((i = Array.from(new Map(r.map(un)).values()).map(ln)),
      (t[0] = r),
      (t[1] = i));
  let a;
  return (
    t[2] !== n || t[3] !== i
      ? ((a = (0, hn.jsxs)(hn.Fragment, { children: [n, i] })),
        (t[2] = n),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
function ln(e) {
  return (0, hn.jsx)(dn, { ...e }, `${e.turnSessionId}:${e.messageId}`);
}
function un(e) {
  return [`${e.turnSessionId}:${e.messageId}`, e];
}
function dn(e) {
  let t = (0, pn.c)(3),
    n = le(s),
    r = (0, mn.useRef)(null),
    i;
  return (
    t[0] !== e || t[1] !== n
      ? ((i = (0, hn.jsx)(`span`, {
          ref: (t) => {
            t == null ||
              !e.completed ||
              (r.current?.turnSessionId === e.turnSessionId &&
                r.current.messageId === e.messageId) ||
              ((r.current = {
                turnSessionId: e.turnSessionId,
                messageId: e.messageId,
              }),
              W(n, e)?.recordRendered());
          },
          hidden: !0,
        })),
        (t[0] = e),
        (t[1] = n),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function fn(e) {
  let t = (0, pn.c)(7),
    n = le(s),
    {
      turnSessionId: r,
      messageId: i,
      firstPaintRenderer: a,
      hasSingleSource: o,
    } = e,
    c = (0, mn.useRef)(null),
    l;
  return (
    t[0] !== a ||
    t[1] !== o ||
    t[2] !== i ||
    t[3] !== e ||
    t[4] !== n ||
    t[5] !== r
      ? ((l = (0, hn.jsx)(`span`, {
          ref: (t) => {
            if (t?.parentElement == null || a == null) return;
            let s = c.current;
            (s == null ||
              s.scope !== n ||
              s.turnSessionId !== r ||
              s.messageId !== i) &&
              ((s = {
                scope: n,
                turnSessionId: r,
                messageId: i,
                observation: W(n, e),
              }),
              (c.current = s));
            let l = s.observation;
            if (l != null) {
              if (!o || a === `dil_v2`) {
                l.skipFirstPaint();
                return;
              }
              return on(t.parentElement, l);
            }
          },
          hidden: !0,
        })),
        (t[0] = a),
        (t[1] = o),
        (t[2] = i),
        (t[3] = e),
        (t[4] = n),
        (t[5] = r),
        (t[6] = l))
      : (l = t[6]),
    l
  );
}
var pn, mn, hn;
function gn() {
  return (gn = e(() => {
    ((pn = k()), O(), (mn = T()), d(), je(), (hn = D()));
  }))();
}
function _n(e) {
  let t = (0, Sn.c)(188),
    {
      feedbackEnabled: n,
      allowClinicalCitations: r,
      item: i,
      browserConversationId: a,
      conversationId: o,
      conversationType: c,
      cwd: l,
      hostId: u,
      imageEngagementContext: d,
      isLatestActorMessage: p,
      isParagen: m,
      isReadOnly: g,
      isTemporaryChat: _,
      shareEnabled: v,
      suppressCopyTurnToClipboardAnalytics: y,
      trackShownImpressions: b,
      renderRestrictedWidgets: ee,
      renderRestrictedImages: te,
      turnId: x,
      markdownDirectives: S,
    } = e,
    C = n !== void 0 && n,
    ne = r !== void 0 && r,
    re = c === void 0 ? `primary` : c,
    ie = p !== void 0 && p,
    ae = m !== void 0 && m,
    T = g !== void 0 && g,
    E = _ !== void 0 && _,
    D = v !== void 0 && v,
    O = b === void 0 || b,
    se = ee !== void 0 && ee,
    ce = te !== void 0 && te,
    ue = le(s),
    de = pe(ne ? Re : null),
    k;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = { name: `browser.in-app` }), (t[0] = k))
    : (k = t[0]);
  let fe = oe(w, k).isCapable,
    A = (0, Cn.useContext)(Wt) && !i.completed,
    j = oe(he, o),
    M = oe(ye, o),
    ge = (0, Cn.useContext)(ve),
    _e = oe(Me, o),
    N = _e || ge === `restricted`,
    P = a === void 0 ? (j ?? o) : a,
    F,
    I,
    L,
    R,
    z,
    xe,
    B,
    Se,
    V,
    H,
    we,
    Te,
    Ee,
    De,
    ke,
    je,
    Ne,
    Pe,
    Fe,
    U,
    Ie,
    W,
    G,
    Le,
    K,
    ze,
    Be,
    Ve,
    q,
    J,
    Y,
    X;
  if (
    t[1] !== de ||
    t[2] !== _e ||
    t[3] !== o ||
    t[4] !== M ||
    t[5] !== re ||
    t[6] !== l ||
    t[7] !== u ||
    t[8] !== d ||
    t[9] !== fe ||
    t[10] !== ie ||
    t[11] !== ae ||
    t[12] !== T ||
    t[13] !== A ||
    t[14] !== E ||
    t[15] !== i.browserHandoff ||
    t[16] !== i.codeBlocks ||
    t[17] !== i.completed ||
    t[18] !== i.content ||
    t[19] !== i.contentReferenceMessageIds ||
    t[20] !== i.contentReferenceMessageStatuses ||
    t[21] !== i.contentReferences ||
    t[22] !== i.copyWritingBlockMessageIds ||
    t[23] !== i.dilSpeechEligibleMessageIds ||
    t[24] !== i.dilViewState ||
    t[25] !== i.fileCitations ||
    t[26] !== i.latestMessageId ||
    t[27] !== i.messageId ||
    t[28] !== i.pythonExecutions ||
    t[29] !== i.renderTelemetryMessages ||
    t[30] !== i.sourceMessageIds ||
    t[31] !== i.turnExchangeId ||
    t[32] !== i.writingBlockIndexes ||
    t[33] !== i.writingBlockMessageIds ||
    t[34] !== i.writingBlockSources ||
    t[35] !== S ||
    t[36] !== ce ||
    t[37] !== se ||
    t[38] !== P ||
    t[39] !== ue ||
    t[40] !== j ||
    t[41] !== D ||
    t[42] !== N ||
    t[43] !== y ||
    t[44] !== O ||
    t[45] !== x
  ) {
    ((R = Ae(i.content, i.browserHandoff)),
      (z = f(i.fileCitations ?? [], `source`).flatMap(xn)));
    let e;
    t[78] !== M ||
    t[79] !== E ||
    t[80] !== i.turnExchangeId ||
    t[81] !== j ||
    t[82] !== O
      ? ((e =
          (M === `tpp` || M === `flora`) &&
          !E &&
          O &&
          j != null &&
          i.turnExchangeId != null
            ? {
                conversationId: j,
                responseId: i.turnExchangeId,
                savedContentBackend:
                  be.CHATGPT_CONTENT_REFERENCE_SAVED_CONTENT_BACKEND_SA_SERVER,
              }
            : void 0),
        (t[78] = M),
        (t[79] = E),
        (t[80] = i.turnExchangeId),
        (t[81] = j),
        (t[82] = O),
        (t[83] = e))
      : (e = t[83]);
    let n = e;
    L = Oe.Provider;
    let r = ce && !_e;
    (t[84] !== o ||
    t[85] !== M ||
    t[86] !== re ||
    t[87] !== u ||
    t[88] !== d ||
    t[89] !== ie ||
    t[90] !== T ||
    t[91] !== A ||
    t[92] !== E ||
    t[93] !== i.codeBlocks ||
    t[94] !== i.contentReferenceMessageIds ||
    t[95] !== i.contentReferenceMessageStatuses ||
    t[96] !== i.contentReferences ||
    t[97] !== i.copyWritingBlockMessageIds ||
    t[98] !== i.dilSpeechEligibleMessageIds ||
    t[99] !== i.dilViewState ||
    t[100] !== i.messageId ||
    t[101] !== i.sourceMessageIds ||
    t[102] !== i.writingBlockIndexes ||
    t[103] !== i.writingBlockMessageIds ||
    t[104] !== i.writingBlockSources ||
    t[105] !== se ||
    t[106] !== P ||
    t[107] !== n ||
    t[108] !== D ||
    t[109] !== N ||
    t[110] !== y ||
    t[111] !== r ||
    t[112] !== O ||
    t[113] !== x
      ? ((X = {
          browserConversationId: P,
          codeBlocks: i.codeBlocks,
          conversationOrigin: M,
          conversationType: re,
          contentReferenceMessageIds: i.contentReferenceMessageIds,
          contentReferenceMessageStatuses: i.contentReferenceMessageStatuses,
          contentReferences: i.contentReferences,
          dilViewState: i.dilViewState,
          dilSpeechEligibleMessageIds: i.dilSpeechEligibleMessageIds,
          conversationId: o,
          hostId: u,
          imageEngagementContext: d,
          isLatestActorMessage: ie,
          isReadOnly: T,
          isStreaming: A,
          isTemporaryChat: E,
          messageId: i.messageId,
          sourceMessageIds: i.sourceMessageIds,
          savedContentResponse: n,
          shouldBlockExternalEgress: N,
          renderRestrictedWidgets: se,
          renderRestrictedImages: r,
          shareEnabled: D,
          suppressCopyTurnToClipboardAnalytics: y,
          trackShownImpressions: O,
          turnId: x,
          writingBlockIndexes: i.writingBlockIndexes,
          writingBlockMessageIds: i.writingBlockMessageIds,
          writingBlockSources: i.writingBlockSources,
          copyWritingBlockMessageIds: i.copyWritingBlockMessageIds,
        }),
        (t[84] = o),
        (t[85] = M),
        (t[86] = re),
        (t[87] = u),
        (t[88] = d),
        (t[89] = ie),
        (t[90] = T),
        (t[91] = A),
        (t[92] = E),
        (t[93] = i.codeBlocks),
        (t[94] = i.contentReferenceMessageIds),
        (t[95] = i.contentReferenceMessageStatuses),
        (t[96] = i.contentReferences),
        (t[97] = i.copyWritingBlockMessageIds),
        (t[98] = i.dilSpeechEligibleMessageIds),
        (t[99] = i.dilViewState),
        (t[100] = i.messageId),
        (t[101] = i.sourceMessageIds),
        (t[102] = i.writingBlockIndexes),
        (t[103] = i.writingBlockMessageIds),
        (t[104] = i.writingBlockSources),
        (t[105] = se),
        (t[106] = P),
        (t[107] = n),
        (t[108] = D),
        (t[109] = N),
        (t[110] = y),
        (t[111] = r),
        (t[112] = O),
        (t[113] = x),
        (t[114] = X))
      : (X = t[114]),
      (I = ve.Provider),
      (Y = N ? `restricted` : `allow`),
      t[115] !== o ||
      t[116] !== E ||
      t[117] !== i.latestMessageId ||
      t[118] !== i.messageId ||
      t[119] !== ue
        ? ((K = (e) =>
            e == null
              ? void 0
              : Xt(ue, e, {
                  conversationId: o,
                  isTemporaryChat: E,
                  messageId: i.latestMessageId ?? i.messageId,
                })),
          (t[115] = o),
          (t[116] = E),
          (t[117] = i.latestMessageId),
          (t[118] = i.messageId),
          (t[119] = ue),
          (t[120] = K))
        : (K = t[120]),
      (ze = `group flex min-w-0 flex-col`),
      (Be = o),
      (Ve =
        !A && (i.sourceMessageIds?.length ?? 1) === 1
          ? (i.sourceMessageIds?.[0] ?? i.messageId)
          : void 0),
      t[121] !== ae ||
      t[122] !== i.renderTelemetryMessages ||
      t[123] !== i.sourceMessageIds
        ? ((q =
            !ae &&
            i.renderTelemetryMessages?.map((e) =>
              (0, $.jsx)(
                fn,
                {
                  ...e,
                  hasSingleSource:
                    i.sourceMessageIds?.length === 1 &&
                    i.sourceMessageIds[0] === e.messageId,
                },
                `${e.turnSessionId}:${e.messageId}`,
              ),
            )),
          (t[121] = ae),
          (t[122] = i.renderTelemetryMessages),
          (t[123] = i.sourceMessageIds),
          (t[124] = q))
        : (q = t[124]),
      t[125] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((J = !1), (t[125] = J))
        : (J = t[125]),
      (F = Je),
      (xe = `[&>*:last-child]:mb-0 [&>ol:first-child]:mt-0 [&>ul:first-child]:mt-0`));
    let a = `${o}:${i.messageId}`;
    (t[126] === a
      ? (B = t[127])
      : ((B = { kind: `adaptive`, streamId: a }), (t[126] = a), (t[127] = B)),
      (Se = S ?? (de ? wn : void 0)),
      t[128] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((V = { kind: `assistant-message` }), (t[128] = V))
        : (V = t[128]),
      (H = P),
      (we = l),
      (Te = u),
      (Ee = x),
      (De = n),
      (ke = !0),
      (je = 16),
      (Ne = 96),
      (Pe = A),
      (Fe = !1),
      (U = fe),
      (Ie = !0),
      (W = !1),
      t[129] !== i.completed || t[130] !== i.pythonExecutions
        ? ((G =
            i.pythonExecutions != null && i.completed
              ? (0, $.jsx)($t, { items: i.pythonExecutions })
              : null),
          (t[129] = i.completed),
          (t[130] = i.pythonExecutions),
          (t[131] = G))
        : (G = t[131]),
      (Le = He(
        R.content,
        A
          ? null
          : {
              defaultCitationPurpose: `source`,
              liveCitationKeys: z.map(h),
              contentReferenceIndexes: Pt(i.contentReferences, {
                canPreviewSandboxFiles: Ce({ browserPreview: !0 }),
              }).flatMap(bn),
              inlineFileContentReferenceIndexes:
                i.contentReferences.flatMap(yn),
              outputDirectiveContentReferenceIndexes:
                i.contentReferences.flatMap(vn),
            },
        me,
      )),
      (t[1] = de),
      (t[2] = _e),
      (t[3] = o),
      (t[4] = M),
      (t[5] = re),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d),
      (t[9] = fe),
      (t[10] = ie),
      (t[11] = ae),
      (t[12] = T),
      (t[13] = A),
      (t[14] = E),
      (t[15] = i.browserHandoff),
      (t[16] = i.codeBlocks),
      (t[17] = i.completed),
      (t[18] = i.content),
      (t[19] = i.contentReferenceMessageIds),
      (t[20] = i.contentReferenceMessageStatuses),
      (t[21] = i.contentReferences),
      (t[22] = i.copyWritingBlockMessageIds),
      (t[23] = i.dilSpeechEligibleMessageIds),
      (t[24] = i.dilViewState),
      (t[25] = i.fileCitations),
      (t[26] = i.latestMessageId),
      (t[27] = i.messageId),
      (t[28] = i.pythonExecutions),
      (t[29] = i.renderTelemetryMessages),
      (t[30] = i.sourceMessageIds),
      (t[31] = i.turnExchangeId),
      (t[32] = i.writingBlockIndexes),
      (t[33] = i.writingBlockMessageIds),
      (t[34] = i.writingBlockSources),
      (t[35] = S),
      (t[36] = ce),
      (t[37] = se),
      (t[38] = P),
      (t[39] = ue),
      (t[40] = j),
      (t[41] = D),
      (t[42] = N),
      (t[43] = y),
      (t[44] = O),
      (t[45] = x),
      (t[46] = F),
      (t[47] = I),
      (t[48] = L),
      (t[49] = R),
      (t[50] = z),
      (t[51] = xe),
      (t[52] = B),
      (t[53] = Se),
      (t[54] = V),
      (t[55] = H),
      (t[56] = we),
      (t[57] = Te),
      (t[58] = Ee),
      (t[59] = De),
      (t[60] = ke),
      (t[61] = je),
      (t[62] = Ne),
      (t[63] = Pe),
      (t[64] = Fe),
      (t[65] = U),
      (t[66] = Ie),
      (t[67] = W),
      (t[68] = G),
      (t[69] = Le),
      (t[70] = K),
      (t[71] = ze),
      (t[72] = Be),
      (t[73] = Ve),
      (t[74] = q),
      (t[75] = J),
      (t[76] = Y),
      (t[77] = X));
  } else
    ((F = t[46]),
      (I = t[47]),
      (L = t[48]),
      (R = t[49]),
      (z = t[50]),
      (xe = t[51]),
      (B = t[52]),
      (Se = t[53]),
      (V = t[54]),
      (H = t[55]),
      (we = t[56]),
      (Te = t[57]),
      (Ee = t[58]),
      (De = t[59]),
      (ke = t[60]),
      (je = t[61]),
      (Ne = t[62]),
      (Pe = t[63]),
      (Fe = t[64]),
      (U = t[65]),
      (Ie = t[66]),
      (W = t[67]),
      (G = t[68]),
      (Le = t[69]),
      (K = t[70]),
      (ze = t[71]),
      (Be = t[72]),
      (Ve = t[73]),
      (q = t[74]),
      (J = t[75]),
      (Y = t[76]),
      (X = t[77]));
  let Ue;
  t[132] !== F ||
  t[133] !== xe ||
  t[134] !== B ||
  t[135] !== Se ||
  t[136] !== V ||
  t[137] !== H ||
  t[138] !== we ||
  t[139] !== Te ||
  t[140] !== Ee ||
  t[141] !== De ||
  t[142] !== ke ||
  t[143] !== je ||
  t[144] !== Ne ||
  t[145] !== Pe ||
  t[146] !== Fe ||
  t[147] !== U ||
  t[148] !== Ie ||
  t[149] !== W ||
  t[150] !== G ||
  t[151] !== Le
    ? ((Ue = (0, $.jsx)(F, {
        className: xe,
        buffering: B,
        directives: Se,
        textStyle: V,
        conversationId: H,
        cwd: we,
        hostId: Te,
        turnId: Ee,
        savedContentResponse: De,
        allowWideBlocks: ke,
        fadeSegmentDelayMs: je,
        fadeSegmentMaxDelayMs: Ne,
        isStreaming: Pe,
        forceCodeBlockWordWrap: Fe,
        isBrowserEnabled: U,
        openFileLinksInSidePanel: Ie,
        renderCodeBlocksAsWritingBlocks: W,
        trailingContent: G,
        children: Le,
      })),
      (t[132] = F),
      (t[133] = xe),
      (t[134] = B),
      (t[135] = Se),
      (t[136] = V),
      (t[137] = H),
      (t[138] = we),
      (t[139] = Te),
      (t[140] = Ee),
      (t[141] = De),
      (t[142] = ke),
      (t[143] = je),
      (t[144] = Ne),
      (t[145] = Pe),
      (t[146] = Fe),
      (t[147] = U),
      (t[148] = Ie),
      (t[149] = W),
      (t[150] = G),
      (t[151] = Le),
      (t[152] = Ue))
    : (Ue = t[152]);
  let We;
  t[153] !== A || t[154] !== i.contentReferences || t[155] !== z
    ? ((We = A
        ? null
        : (0, $.jsx)(Lt, {
            contentReferences: i.contentReferences,
            liveResources: z,
          })),
      (t[153] = A),
      (t[154] = i.contentReferences),
      (t[155] = z),
      (t[156] = We))
    : (We = t[156]);
  let Ge;
  t[157] !== R || t[158] !== o || t[159] !== M || t[160] !== T || t[161] !== N
    ? ((Ge =
        M === `tpp` && !T && !N
          ? (0, $.jsx)(Kt, { conversationId: o, handoff: R.handoff })
          : null),
      (t[157] = R),
      (t[158] = o),
      (t[159] = M),
      (t[160] = T),
      (t[161] = N),
      (t[162] = Ge))
    : (Ge = t[162]);
  let Ke;
  t[163] !== C ||
  t[164] !== u ||
  t[165] !== i.clientMetadata ||
  t[166] !== P ||
  t[167] !== N
    ? ((Ke = (0, $.jsx)(ct, {
        feedbackEnabled: C,
        conversationId: P,
        hostId: u,
        moderationDisclaimers: i.clientMetadata,
        shouldBlockExternalEgress: N,
      })),
      (t[163] = C),
      (t[164] = u),
      (t[165] = i.clientMetadata),
      (t[166] = P),
      (t[167] = N),
      (t[168] = Ke))
    : (Ke = t[168]);
  let qe;
  t[169] !== K ||
  t[170] !== ze ||
  t[171] !== Be ||
  t[172] !== Ve ||
  t[173] !== q ||
  t[174] !== J ||
  t[175] !== Ue ||
  t[176] !== We ||
  t[177] !== Ge ||
  t[178] !== Ke
    ? ((qe = (0, $.jsxs)(`div`, {
        ref: K,
        className: ze,
        "data-chatgpt-selection-conversation-id": Be,
        "data-chatgpt-selection-message-id": Ve,
        children: [q, J, Ue, We, Ge, Ke],
      })),
      (t[169] = K),
      (t[170] = ze),
      (t[171] = Be),
      (t[172] = Ve),
      (t[173] = q),
      (t[174] = J),
      (t[175] = Ue),
      (t[176] = We),
      (t[177] = Ge),
      (t[178] = Ke),
      (t[179] = qe))
    : (qe = t[179]);
  let Ye;
  t[180] !== I || t[181] !== Y || t[182] !== qe
    ? ((Ye = (0, $.jsx)(I, { value: Y, children: qe })),
      (t[180] = I),
      (t[181] = Y),
      (t[182] = qe),
      (t[183] = Ye))
    : (Ye = t[183]);
  let Xe;
  return (
    t[184] !== L || t[185] !== X || t[186] !== Ye
      ? ((Xe = (0, $.jsx)(L, { value: X, children: Ye })),
        (t[184] = L),
        (t[185] = X),
        (t[186] = Ye),
        (t[187] = Xe))
      : (Xe = t[187]),
    Xe
  );
}
function vn(e, t) {
  return e.codex_file_citation_purpose === `output` ? [t] : [];
}
function yn(e, t) {
  return e.type === `file` && e.codex_file_citation_authoritative === !0
    ? [t]
    : [];
}
function bn(e) {
  let { contentReferenceIndexes: t } = e;
  return t;
}
function xn(e) {
  let { target: t } = e;
  return t.type === `artifact-session` ? [t] : [];
}
var Sn, Cn, $, wn;
function Tn() {
  return (Tn = e(() => {
    ((Sn = k()),
      Fe(),
      O(),
      ge(),
      ce(),
      (Cn = T()),
      l(),
      I(),
      we(),
      Ve(),
      De(),
      Nt(),
      d(),
      It(),
      Ht(),
      Gt(),
      Ke(),
      H(),
      G(),
      Te(),
      Yt(),
      Ee(),
      st(),
      Qt(),
      _e(),
      an(),
      gn(),
      ($ = D()),
      (wn = { [xe]: At }));
  }))();
}
export {
  gn as a,
  At as c,
  kt as d,
  mt as f,
  ut as h,
  cn as i,
  Nt as l,
  ft as m,
  Tn as n,
  Wt as o,
  ht as p,
  sn as r,
  Gt as s,
  _n as t,
  xt as u,
};
//# sourceMappingURL=chatgpt-assistant-message-content-f85537112985.js.map
