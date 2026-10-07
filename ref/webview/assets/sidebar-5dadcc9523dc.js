import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CEt as n,
  Ctn as r,
  Din as i,
  EEt as a,
  GJt as o,
  KJt as s,
  MEt as c,
  Nin as l,
  Oin as u,
  Q4 as d,
  Rin as ee,
  TNt as f,
  UPt as p,
  Y5t as m,
  YPt as h,
  _7t as g,
  cC as _,
  cfn as v,
  e8 as y,
  eln as b,
  f7t as x,
  fZt as S,
  gsn as te,
  i7t as C,
  jEt as w,
  kAt as T,
  m7t as ne,
  n7t as E,
  oC as D,
  pC as O,
  pZt as k,
  qin as A,
  sfn as j,
  vtt as M,
  wtn as N,
  y7t as P,
} from "./app-shared-122c56612a72.js";
import {
  $J as F,
  A6 as I,
  AGt as L,
  B2t as R,
  Bj as z,
  CJt as B,
  D6 as V,
  DJt as H,
  E6 as U,
  EJt as W,
  FGt as re,
  GFn as G,
  MGt as ie,
  NGt as ae,
  O6 as oe,
  OGt as se,
  OJt as ce,
  PGt as K,
  R2t as le,
  RGt as ue,
  SJt as de,
  Sqt as fe,
  T6 as pe,
  TJt as me,
  TPn as he,
  _Jt as ge,
  aX as _e,
  bJt as ve,
  cY as ye,
  d9 as be,
  eY as xe,
  f9 as Se,
  gJt as Ce,
  gqt as we,
  iU as Te,
  k6 as Ee,
  kGt as De,
  lY as Oe,
  nU as ke,
  oX as Ae,
  pin as je,
  qFn as Me,
  rU as Ne,
  sX as Pe,
  sY as Fe,
  tU as Ie,
  uY as Le,
  v6 as q,
  vJt as Re,
  w6 as ze,
  wJt as Be,
  wPn as Ve,
  xJt as He,
  y6 as Ue,
  yJt as We,
  yqt as Ge,
  z2t as Ke,
  zj as J,
} from "./app-initial-69cd8dbddec5.js";
var qe;
function Y() {
  return (Y = e(() => {
    (u(),
      (qe = i({
        merged: {
          id: `codeReview.sidebar.recentlyMerged`,
          defaultMessage: `Recently merged`,
          description: `Sidebar section containing merged pull requests, with the most recently updated first`,
        },
        recents: {
          id: `codeReview.sidebar.recents`,
          defaultMessage: `Recents`,
          description: `Sidebar section of pull requests the user recently opened`,
        },
        pinned: {
          id: `codeReview.sidebar.pinned`,
          defaultMessage: `Pinned`,
          description: `Sidebar section of pinned pull requests`,
        },
        waiting_for_review: {
          id: `codeReview.sidebar.myPrs`,
          defaultMessage: `Authored by me`,
          description: `Sidebar section containing all of the user's open pull requests, including approved pull requests and drafts`,
        },
        needs_my_review: {
          id: `codeReview.sidebar.needsMyReview`,
          defaultMessage: `Needs my review`,
          description: `Sidebar section of pull requests requesting the user's review directly`,
        },
        needs_my_teams_review: {
          id: `codeReview.sidebar.needsMyTeamsReview`,
          defaultMessage: `Needs my team's review`,
          description: `Sidebar section of pull requests requesting review from one of the user's teams without a direct request to the user`,
        },
      })));
  }))();
}
function Je(e) {
  let t = (0, Ye.c)(46),
    n = ne(o),
    r = ee(),
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = S()), (t[0] = i))
    : (i = t[0]);
  let s = i.sidebarLayout,
    u = w(s),
    d;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = S()), (t[1] = d))
    : (d = t[1]);
  let f = d.sidebarSections,
    p = w(f),
    m = P(de),
    g;
  t[2] === m
    ? (g = t[3])
    : ((g = (e, t) => m.indexOf(e) - m.indexOf(t)), (t[2] = m), (t[3] = g));
  let v = P(Re).toSorted(g),
    b = c(),
    [x, te] = (0, Xe.useState)(!1),
    C;
  t[4] !== r || t[5] !== n
    ? ((C = function (e) {
        (te(!0),
          e
            .catch(() => {
              n.get(h).danger(
                r.formatMessage({
                  id: `codeReview.sidebar.display.preferencesSaveError`,
                  defaultMessage: `Unable to save sidebar preferences`,
                  description: `Error shown when saving Code Review sidebar layout or section visibility fails`,
                }),
                {
                  errorAnalytics: {
                    toastId: `codeReview.sidebar.display.preferencesSaveError`,
                  },
                },
              );
            })
            .finally(() => te(!1)));
      }),
      (t[4] = r),
      (t[5] = n),
      (t[6] = C))
    : (C = t[6]);
  let T = C,
    E = D,
    O = b || x,
    k;
  t[7] === r
    ? (k = t[8])
    : ((k = r.formatMessage({
        id: `codeReview.sidebar.display.options`,
        defaultMessage: `Sidebar display options`,
        description: `Opens layout and section visibility options for the Code Review sidebar`,
      })),
      (t[7] = r),
      (t[8] = k));
  let A = b || x,
    j;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, X.jsx)(y, {})), (t[9] = j))
    : (j = t[9]);
  let M;
  t[10] !== k || t[11] !== A
    ? ((M = (0, X.jsx)(De, {
        "aria-label": k,
        disabled: A,
        uniform: !0,
        children: j,
      })),
      (t[10] = k),
      (t[11] = A),
      (t[12] = M))
    : (M = t[12]);
  let N;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, X.jsx)(_.SectionLabel, {
        children: (0, X.jsx)(l, {
          id: `codeReview.sidebar.display.view`,
          defaultMessage: `View`,
          description: `Heading above the compact and detailed layout choices for the Code Review sidebar`,
        }),
      })),
      (t[13] = N))
    : (N = t[13]);
  let F;
  t[14] !== T || t[15] !== n
    ? ((F = () => T(a(n, s, `compact`))), (t[14] = T), (t[15] = n), (t[16] = F))
    : (F = t[16]);
  let I;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, X.jsx)(l, {
        id: `codeReview.sidebar.display.compact`,
        defaultMessage: `Compact`,
        description: `Pull request sidebar layout with the author avatar, title, and status icons on one line`,
      })),
      (t[17] = I))
    : (I = t[17]);
  let L;
  t[18] === F
    ? (L = t[19])
    : ((L = (0, X.jsx)(_.RadioItem, {
        value: `compact`,
        onSelect: F,
        children: I,
      })),
      (t[18] = F),
      (t[19] = L));
  let R;
  t[20] !== T || t[21] !== n
    ? ((R = () => T(a(n, s, `detailed`))),
      (t[20] = T),
      (t[21] = n),
      (t[22] = R))
    : (R = t[22]);
  let z;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, X.jsx)(l, {
        id: `codeReview.sidebar.display.detailed`,
        defaultMessage: `Detailed`,
        description: `Pull request sidebar layout with up to two title lines, the author avatar and name, and status icons`,
      })),
      (t[23] = z))
    : (z = t[23]);
  let B;
  t[24] === R
    ? (B = t[25])
    : ((B = (0, X.jsx)(_.RadioItem, {
        value: `detailed`,
        onSelect: R,
        children: z,
      })),
      (t[24] = R),
      (t[25] = B));
  let V;
  t[26] !== u || t[27] !== L || t[28] !== B
    ? ((V = (0, X.jsxs)(_.RadioGroup, { value: u, children: [L, B] })),
      (t[26] = u),
      (t[27] = L),
      (t[28] = B),
      (t[29] = V))
    : (V = t[29]);
  let H;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, X.jsx)(_.Separator, {})), (t[30] = H))
    : (H = t[30]);
  let U;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, X.jsx)(_.SectionLabel, {
        children: (0, X.jsx)(l, {
          id: `codeReview.sidebar.display.sections`,
          defaultMessage: `Sections`,
          description: `Heading above the choices for which pull request lists to show in the Code Review sidebar`,
        }),
      })),
      (t[31] = U))
    : (U = t[31]);
  let W;
  t[32] !== x || t[33] !== T || t[34] !== n || t[35] !== p
    ? ((W = (e) =>
        (0, X.jsx)(
          _.CheckboxItem,
          {
            checked: p.includes(e),
            disabled: x,
            onCheckedChange: (t) =>
              T(a(n, f, t === !0 ? [...p, e] : p.filter((t) => t !== e))),
            children: (0, X.jsx)(l, { ...qe[e] }),
          },
          e,
        )),
      (t[32] = x),
      (t[33] = T),
      (t[34] = n),
      (t[35] = p),
      (t[36] = W))
    : (W = t[36]);
  let re = v.map(W),
    G;
  return (
    t[37] !== E ||
    t[38] !== M ||
    t[39] !== N ||
    t[40] !== V ||
    t[41] !== H ||
    t[42] !== U ||
    t[43] !== re ||
    t[44] !== O
      ? ((G = (0, X.jsxs)(E, {
          align: `end`,
          contentWidth: `menu`,
          disabled: O,
          triggerButton: M,
          children: [N, V, H, U, re],
        })),
        (t[37] = E),
        (t[38] = M),
        (t[39] = N),
        (t[40] = V),
        (t[41] = H),
        (t[42] = U),
        (t[43] = re),
        (t[44] = O),
        (t[45] = G))
      : (G = t[45]),
    G
  );
}
var Ye, Xe, X;
function Ze() {
  return (Ze = e(() => {
    ((Ye = j()),
      x(),
      k(),
      (Xe = v()),
      u(),
      O(),
      M(),
      p(),
      s(),
      n(),
      ae(),
      Y(),
      me(),
      (X = b()));
  }))();
}
function Qe(e) {
  let t = (0, et.c)(11),
    { provider: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = S()), (t[0] = r))
    : (r = t[0]);
  let i = w(r.sidebarLayout) === `detailed`,
    a;
  t[1] === n ? (a = t[2]) : ((a = $e(n)), (t[1] = n), (t[2] = a));
  let o;
  t[3] === a
    ? (o = t[4])
    : ((o = (0, Z.jsx)(`span`, { className: `sr-only`, children: a })),
      (t[3] = a),
      (t[4] = o));
  let s;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = [72, 55, 68, 45]), (t[5] = s))
    : (s = t[5]);
  let c;
  t[6] === i
    ? (c = t[7])
    : ((c = (0, Z.jsx)(re, {
        children: s.map((e) =>
          (0, Z.jsx)(
            K,
            {
              className: i ? `pe-2` : `pe-1`,
              "aria-hidden": !0,
              disabled: !0,
              icon: i
                ? void 0
                : (0, Z.jsx)(`span`, {
                    className: `size-4 shrink-0`,
                    children: (0, Z.jsx)(G, { as: `span`, size: `fill` }),
                  }),
              label: (0, Z.jsx)(`span`, {
                className: `flex h-6 items-center gap-2`,
                children: (0, Z.jsx)(G, {
                  className: `inline-block`,
                  as: `span`,
                  widthPercent: e,
                }),
              }),
              labelTrailing: i
                ? void 0
                : (0, Z.jsx)(`span`, {
                    className: `h-3 w-6 shrink-0`,
                    children: (0, Z.jsx)(G, { as: `span`, size: `fill` }),
                  }),
              description: i
                ? (0, Z.jsxs)(Z.Fragment, {
                    children: [
                      (0, Z.jsx)(`span`, {
                        className: `size-4 shrink-0`,
                        children: (0, Z.jsx)(G, { as: `span`, size: `fill` }),
                      }),
                      (0, Z.jsx)(G, {
                        as: `span`,
                        size: `sm`,
                        widthPercent: 25,
                      }),
                      (0, Z.jsx)(G, {
                        as: `span`,
                        size: `sm`,
                        widthPercent: 10,
                      }),
                    ],
                  })
                : void 0,
            },
            e,
          ),
        ),
      })),
      (t[6] = i),
      (t[7] = c));
  let l;
  return (
    t[8] !== o || t[9] !== c
      ? ((l = (0, Z.jsxs)(`div`, {
          "aria-live": `polite`,
          role: `status`,
          children: [o, c],
        })),
        (t[8] = o),
        (t[9] = c),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
function $e(e) {
  switch (e) {
    case `gitlab`:
      return (0, Z.jsx)(l, {
        id: `codeReview.sidebar.gitlab.loading`,
        defaultMessage: `Loading merge requests`,
        description: `Accessible label while GitLab merge requests load in the Code Review sidebar`,
      });
    case `github`:
      return (0, Z.jsx)(l, {
        id: `codeReview.sidebar.loading`,
        defaultMessage: `Loading pull requests`,
        description: `Accessible label for pull requests loading in the sidebar`,
      });
  }
}
var et, Z;
function tt() {
  return (tt = e(() => {
    ((et = j()), k(), u(), Me(), n(), ue(), (Z = b()));
  }))();
}
function nt(e) {
  let t = (0, ot.c)(43),
    {
      query: n,
      provider: r,
      hostId: i,
      scopeKey: a,
      items: s,
      snapshot: c,
    } = e,
    u = ne(o),
    ee = E(),
    f = C(),
    [p, m] = (0, st.useState)(20),
    h,
    g,
    _,
    v,
    y,
    b,
    x,
    S,
    w,
    T;
  if (
    t[0] !== i ||
    t[1] !== s ||
    t[2] !== p ||
    t[3] !== ee ||
    t[4] !== f ||
    t[5] !== r ||
    t[6] !== n ||
    t[7] !== u ||
    t[8] !== a ||
    t[9] !== c
  ) {
    let e = V(n, c?.hostname, r);
    v = c?.search?.query === n ? c.search : void 0;
    let o = s.filter((t) => {
        if (e != null) return I(e, t.url, r);
        let i = [t.title, t.url, t.authorName, t.authorLogin]
          .join(` `)
          .toLowerCase();
        return n
          .toLowerCase()
          .split(/\s+/)
          .every((e) => i.includes(e));
      }),
      l = new Map();
    for (let e of [
      ...o,
      ...(v?.items.map((e) => ({
        ...e,
        providerAccountKey:
          e.providerAccountKey ??
          (c?.provider === `gitlab`
            ? (c.providerAccountKey ?? void 0)
            : void 0),
        scopeKey: a,
        hostId: i,
        server: `code-review`,
      })) ?? []),
    ])
      l.set(JSON.stringify([e.hostId, e.server, e.url.toLowerCase()]), e);
    ((h = [...l.values()]), (g = e == null && (v == null || v.loading)));
    let m;
    (t[20] !== i || t[21] !== n || t[22] !== u || t[23] !== a
      ? ((m = (e) =>
          u.set(ve, i, {
            scopeKey: a,
            query: n,
            action: { id: crypto.randomUUID(), query: n, action: e },
          })),
        (t[20] = i),
        (t[21] = n),
        (t[22] = u),
        (t[23] = a),
        (t[24] = m))
      : (m = t[24]),
      (_ = m),
      (y = `flex min-h-0 flex-col gap-2`),
      (b = g && h.length === 0),
      (x =
        e?.type === `pull_request` && h.length === 0
          ? (0, Q.jsx)(K, {
              icon: (0, Q.jsx)(d, {}),
              label: rt(r, oe(e, r)),
              onClick: () =>
                Ue(
                  u,
                  f,
                  ee,
                  {
                    scopeKey: a,
                    hostId: i,
                    server: `code-review`,
                    url: e.url,
                    title: n,
                  },
                  void 0,
                  `search`,
                ),
            })
          : null),
      (S = (0, Q.jsx)(J, { items: h.slice(0, p), source: `search` })),
      (w = g && h.length === 0 ? (0, Q.jsx)(Qe, { provider: r }) : null),
      (T =
        !g && !v?.failed && h.length === 0 && e?.type !== `pull_request`
          ? (0, Q.jsxs)(`span`, {
              className: `px-[var(--padding-row-cell-x,var(--padding-row-x))] text-start text-base text-secondary`,
              role: `status`,
              children: [
                e?.type === `number` && it(r, oe(e, r)),
                e?.type !== `number` && at(r),
              ],
            })
          : null),
      (t[0] = i),
      (t[1] = s),
      (t[2] = p),
      (t[3] = ee),
      (t[4] = f),
      (t[5] = r),
      (t[6] = n),
      (t[7] = u),
      (t[8] = a),
      (t[9] = c),
      (t[10] = h),
      (t[11] = g),
      (t[12] = _),
      (t[13] = v),
      (t[14] = y),
      (t[15] = b),
      (t[16] = x),
      (t[17] = S),
      (t[18] = w),
      (t[19] = T));
  } else
    ((h = t[10]),
      (g = t[11]),
      (_ = t[12]),
      (v = t[13]),
      (y = t[14]),
      (b = t[15]),
      (x = t[16]),
      (S = t[17]),
      (w = t[18]),
      (T = t[19]));
  let D;
  t[25] !== _ || t[26] !== v?.failed
    ? ((D = v?.failed
        ? (0, Q.jsx)(te, {
            color: `secondary`,
            variant: `ghost`,
            size: `md`,
            pill: !1,
            onClick: () => _(`retry`),
            children: (0, Q.jsx)(l, {
              id: `codeReview.sidebar.retrySearch`,
              defaultMessage: `Search failed. Try again`,
              description: `Retry a failed sidebar pull request search while keeping available results`,
            }),
          })
        : null),
      (t[25] = _),
      (t[26] = v?.failed),
      (t[27] = D))
    : (D = t[27]);
  let O;
  t[28] !== h.length ||
  t[29] !== p ||
  t[30] !== g ||
  t[31] !== _ ||
  t[32] !== v?.hasMore
    ? ((O =
        h.length > p || v?.hasMore
          ? (0, Q.jsx)(Ae, {
              children: (0, Q.jsx)(_e, {
                disabled: g,
                onClick: () => {
                  (m(p + 20), h.length <= p && _(`more`));
                },
                children: (0, Q.jsx)(l, {
                  id: `sidebarElectron.showMore`,
                  defaultMessage: `Show more`,
                  description: `Button label for expanding a task list in the sidebar`,
                }),
              }),
            })
          : null),
      (t[28] = h.length),
      (t[29] = p),
      (t[30] = g),
      (t[31] = _),
      (t[32] = v?.hasMore),
      (t[33] = O))
    : (O = t[33]);
  let k;
  return (
    t[34] !== y ||
    t[35] !== b ||
    t[36] !== x ||
    t[37] !== S ||
    t[38] !== w ||
    t[39] !== T ||
    t[40] !== D ||
    t[41] !== O
      ? ((k = (0, Q.jsxs)(`div`, {
          className: y,
          "aria-busy": b,
          children: [x, S, w, T, D, O],
        })),
        (t[34] = y),
        (t[35] = b),
        (t[36] = x),
        (t[37] = S),
        (t[38] = w),
        (t[39] = T),
        (t[40] = D),
        (t[41] = O),
        (t[42] = k))
      : (k = t[42]),
    k
  );
}
function rt(e, t) {
  switch (e) {
    case `gitlab`:
      return (0, Q.jsx)(l, {
        id: `codeReview.sidebar.gitlab.openMergeRequest`,
        defaultMessage: `Open {pullRequest}`,
        description: `Open a GitLab merge request pasted into sidebar search; pullRequest is its complete formatted reference, such as group/project!123`,
        values: { pullRequest: t },
      });
    case `github`:
      return (0, Q.jsx)(l, {
        id: `codeReview.sidebar.openPullRequest`,
        defaultMessage: `Open {pullRequest}`,
        description: `Open a pull request pasted into sidebar search`,
        values: { pullRequest: t },
      });
  }
}
function it(e, t) {
  switch (e) {
    case `gitlab`:
      return (0, Q.jsx)(l, {
        id: `codeReview.sidebar.gitlab.referenceNeedsRepository`,
        defaultMessage: `Paste an MR link or enter {reference}`,
        description: `Hint when a GitLab merge request number has no sidebar matches; MR means merge request, and reference is an example qualified reference such as group/project!123`,
        values: { reference: t },
      });
    case `github`:
      return (0, Q.jsx)(l, {
        id: `codeReview.sidebar.referenceNeedsRepository`,
        defaultMessage: `Paste a PR link or enter {reference}`,
        description: `Hint when a pull request number has no sidebar matches. The reference is an example qualified reference, such as owner/repo#123 for GitHub or group/project!123 for GitLab.`,
        values: { reference: t },
      });
  }
}
function at(e) {
  switch (e) {
    case `gitlab`:
      return (0, Q.jsx)(l, {
        id: `codeReview.sidebar.gitlab.noSearchResults`,
        defaultMessage: `No merge requests found`,
        description: `No GitLab merge requests match the Code Review sidebar search`,
      });
    case `github`:
      return (0, Q.jsx)(l, {
        id: `codeReview.sidebar.noSearchResults`,
        defaultMessage: `No pull requests found`,
        description: `No pull requests match sidebar search`,
      });
  }
}
var ot, st, Q;
function ct() {
  return (ct = e(() => {
    ((ot = j()),
      A(),
      x(),
      (st = v()),
      u(),
      m(),
      q(),
      z(),
      M(),
      Ee(),
      s(),
      ue(),
      Pe(),
      tt(),
      U(),
      me(),
      (Q = b()));
  }))();
}
function lt(e) {
  let t = (0, Nt.c)(49),
    { sidebarTriggerState: n } = e,
    r = ne(o),
    i = ee(),
    a = C(),
    s = E(),
    c = g(Ce, s),
    u = P(Ke),
    d = P(Ve),
    p = g(B, c),
    m = p?.scopeKey === u ? p : void 0,
    h = g(ve, c),
    _ = h?.scopeKey === u ? (h?.query ?? ``) : ``,
    v;
  t[0] !== c || t[1] !== r || t[2] !== u
    ? ((v = (e) => {
        u != null && r.set(ve, c, { scopeKey: u, query: e });
      }),
      (t[0] = c),
      (t[1] = r),
      (t[2] = u),
      (t[3] = v))
    : (v = t[3]);
  let y = v,
    { pins: b, recents: x } = P(We),
    S = g(le, c),
    {
      pinned: te,
      recentHistory: w,
      recentByUrl: T,
      routedUrl: D,
      selectedUrl: O,
      selectedFallback: k,
      recentScope: A,
    } = pe({
      provider: d,
      scopeKey: u,
      hostId: c,
      snapshot: m,
      savedPins: b,
      savedRecents: x,
      active: S,
      location: s,
    }),
    j = new Set(te.map(Tt)),
    M = O?.toLowerCase(),
    N = s.state?.codeReviewSidebarSelection,
    I = N?.url.toLowerCase() === M ? N : void 0,
    R = [...T.keys()],
    [z, U] = (0, It.useState)({ scope: A, urls: R, limit: Lt }),
    W = z.scope === A ? z : void 0,
    re = W?.limit ?? Lt,
    G = M != null && !j.has(M) ? M : null,
    ae = I == null && D?.toLowerCase() === G ? G : null,
    oe = W?.urls ?? R,
    K = oe.filter((e) => T.has(e) || e === M);
  ae != null && K[0] !== ae
    ? (K = [ae, ...K.filter((e) => e !== ae)])
    : I != null &&
      (I.section == null || I.section === `pinned`) &&
      M != null &&
      !K.includes(M) &&
      K.push(M);
  let ue = K.filter((e) => !j.has(e))
      .filter((e, t) => t < 20 || e === G)
      .flatMap((e) => T.get(e) ?? (e === M ? k : void 0) ?? []),
    me = P(de),
    he = P(ce),
    ge;
  t[4] === he
    ? (ge = t[5])
    : ((ge = (e) => e === `pinned` || he?.includes(e)),
      (t[4] = he),
      (t[5] = ge));
  let _e = me
      .filter(ge)
      .map((e) => {
        if (Ot(e)) return { id: e, items: e === `recents` ? ue : te };
        let t = m?.sections.find((t) => t.id === e);
        if (e === `waiting_for_review` && m != null) {
          let n = m.sections.filter(wt);
          t = {
            id: e,
            items: (0, Pt.default)(
              (0, Ft.default)(n.flatMap(Ct), St),
              [xt, bt],
              [`desc`, `asc`],
            ),
            loading: n.some(yt),
            failed: n.some(vt),
            hasMore: n.some(_t),
          };
        }
        return {
          status: t,
          id: e,
          items:
            u == null
              ? []
              : (t?.items
                  .filter((e) => !j.has(e.url.toLowerCase()))
                  .map((e) => ({
                    ...e,
                    providerAccountKey:
                      e.providerAccountKey ??
                      (m?.provider === `gitlab`
                        ? (m.providerAccountKey ?? void 0)
                        : void 0),
                    scopeKey: u,
                    hostId: c,
                    server: `code-review`,
                  })) ?? []),
        };
      })
      .filter(gt),
    ye = M != null && j.has(M) ? `pinned` : `recents`,
    xe = P(Be),
    Se = _e
      .filter((e) => {
        let { id: t, items: n } = e;
        return !xe.includes(t) && n.some((e) => e.url.toLowerCase() === M);
      })
      .map(ht),
    Ee =
      (I?.section != null && Se.includes(I.section) ? I.section : void 0) ??
      (Se.includes(ye) ? ye : Se[0]),
    De =
      Ee === `recents` &&
      (ae != null || I?.section === `recents` || I?.section === `pinned`)
        ? Math.max(re, ue.findIndex((e) => e.url.toLowerCase() === M) + 1)
        : re;
  (W == null || De !== re || !f(oe, K)) && U({ scope: A, urls: K, limit: De });
  let ke;
  t[6] !== r || t[7] !== u
    ? ((ke = (e) => H(r, u, e)), (t[6] = r), (t[7] = u), (t[8] = ke))
    : (ke = t[8]);
  let Ae = Te({ sectionKeys: _e.map(mt), onSectionOrderChange: ke }),
    je;
  t[9] !== m || t[10] !== he
    ? ((je = he == null || m == null || m.sections.some(pt)),
      (t[9] = m),
      (t[10] = he),
      (t[11] = je))
    : (je = t[11]);
  let Me = Fe,
    Ne;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ne = (0, $.jsx)(ie, {
        children: (0, $.jsx)(l, {
          id: `codeReview.sidebar.title`,
          defaultMessage: `Code Review`,
          description: `Title of the Code Review sidebar`,
        }),
      })),
      (t[12] = Ne))
    : (Ne = t[12]);
  let Pe;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = (0, $.jsx)(Je, {})), (t[13] = Pe))
    : (Pe = t[13]);
  let Ie;
  t[14] === n
    ? (Ie = t[15])
    : ((Ie = (0, $.jsxs)(L, {
        children: [
          Ne,
          (0, $.jsxs)(se, {
            children: [Pe, (0, $.jsx)(Oe, { sidebarTriggerState: n })],
          }),
        ],
      })),
      (t[14] = n),
      (t[15] = Ie));
  let Le;
  t[16] !== i || t[17] !== d
    ? ((Le = kt(i, d)), (t[16] = i), (t[17] = d), (t[18] = Le))
    : (Le = t[18]);
  let q;
  t[19] !== i || t[20] !== d
    ? ((q = At(i, d)), (t[19] = i), (t[20] = d), (t[21] = q))
    : (q = t[21]);
  let Re = u == null,
    He;
  t[22] !== c ||
  t[23] !== s ||
  t[24] !== a ||
  t[25] !== d ||
  t[26] !== r ||
  t[27] !== u ||
  t[28] !== _ ||
  t[29] !== y ||
  t[30] !== m?.hostname
    ? ((He = (e) => {
        if (
          (e.key === `Escape` && y(``),
          e.key !== `Enter` || e.nativeEvent.isComposing || u == null)
        )
          return;
        let t = V(_, m?.hostname, d);
        t?.type === `pull_request` &&
          (e.preventDefault(),
          Ue(
            r,
            a,
            s,
            {
              scopeKey: u,
              hostId: c,
              server: `code-review`,
              url: t.url,
              title: _,
            },
            void 0,
            `search`,
          ));
      }),
      (t[22] = c),
      (t[23] = s),
      (t[24] = a),
      (t[25] = d),
      (t[26] = r),
      (t[27] = u),
      (t[28] = _),
      (t[29] = y),
      (t[30] = m?.hostname),
      (t[31] = He))
    : (He = t[31]);
  let Ge;
  t[32] !== _ ||
  t[33] !== y ||
  t[34] !== Le ||
  t[35] !== q ||
  t[36] !== Re ||
  t[37] !== He
    ? ((Ge = (0, $.jsx)(be, {
        id: `code-review-sidebar-search`,
        className: `mb-2`,
        label: Le,
        placeholder: q,
        variant: `sidebar-header`,
        readOnly: Re,
        maxLength: 256,
        searchQuery: _,
        onSearchQueryChange: y,
        onKeyDown: He,
      })),
      (t[32] = _),
      (t[33] = y),
      (t[34] = Le),
      (t[35] = q),
      (t[36] = Re),
      (t[37] = He),
      (t[38] = Ge))
    : (Ge = t[38]);
  let J;
  t[39] !== Ie || t[40] !== Ge
    ? ((J = (0, $.jsxs)($.Fragment, { children: [Ie, Ge] })),
      (t[39] = Ie),
      (t[40] = Ge),
      (t[41] = J))
    : (J = t[41]);
  let qe =
      m != null && _.trim() && u != null
        ? (0, $.jsx)(`div`, {
            className: `px-row-x`,
            children: (0, $.jsx)(
              nt,
              {
                query: _.trim(),
                provider: d,
                hostId: c,
                scopeKey: u,
                snapshot: m,
                items: [..._e.flatMap(ft), ...w.slice(0, 20)],
              },
              `${u}:${c}:${_.trim()}`,
            ),
          })
        : (0, $.jsx)(F, {
            homeContainerIdByThreadId: new Map(),
            onThreadDrop: dt,
            children: (0, $.jsx)(we, {
              items: Ae.sortableIds,
              strategy: fe,
              children: _e.map((e) =>
                (0, $.jsx)(
                  Et,
                  {
                    provider: d,
                    sectionKey: e.id,
                    sectionReorderDnd: Ae,
                    items: e.items,
                    status: e.status,
                    loading:
                      !Ot(e.id) &&
                      (m == null || e.status == null || e.status.loading),
                    selectedUrl: O,
                    markCurrent: e.id === Ee,
                    recentPagination:
                      e.id === `recents`
                        ? { limit: De, showMore: () => U(ut) }
                        : void 0,
                    onBrowseMore: () => {
                      Ot(e.id) ||
                        ze(r, {
                          provider: d,
                          scopeKey: u,
                          hostId: c,
                          sectionId: e.id,
                          failed: e.status?.failed,
                        });
                    },
                  },
                  `${u}:${c}:${e.id}`,
                ),
              ),
            }),
          }),
    Y;
  t[42] !== Me || t[43] !== J || t[44] !== qe
    ? ((Y = (0, $.jsx)(Me, {
        className: `mb-[var(--sidebar-footer-height)] flex flex-col gap-4 pb-row-x`,
        header: J,
        children: qe,
      })),
      (t[42] = Me),
      (t[43] = J),
      (t[44] = qe),
      (t[45] = Y))
    : (Y = t[45]);
  let Ye;
  return (
    t[46] !== Y || t[47] !== je
      ? ((Ye = (0, $.jsx)(`div`, {
          className: `flex min-h-0 flex-1 flex-col select-none`,
          "aria-busy": je,
          children: Y,
        })),
        (t[46] = Y),
        (t[47] = je),
        (t[48] = Ye))
      : (Ye = t[48]),
    Ye
  );
}
function ut(e) {
  return { ...e, limit: e.limit + Lt };
}
function dt() {}
function ft(e) {
  return e.items;
}
function pt(e) {
  return e.loading && e.items.length === 0;
}
function mt(e) {
  let { id: t } = e;
  return t;
}
function ht(e) {
  let { id: t } = e;
  return t;
}
function gt(e) {
  let { id: t, items: n } = e;
  return !Ot(t) || n.length > 0;
}
function _t(e) {
  return e.hasMore;
}
function vt(e) {
  return e.failed;
}
function yt(e) {
  return e.loading;
}
function bt(e) {
  return e.url.toLowerCase();
}
function xt(e) {
  return e.updatedAt ?? ``;
}
function St(e) {
  return e.url.toLowerCase();
}
function Ct(e) {
  return e.items;
}
function wt(e) {
  return [`waiting_for_review`, `approved`, `drafts`].includes(e.id);
}
function Tt(e) {
  return e.url.toLowerCase();
}
function Et(e) {
  let t = (0, Nt.c)(46),
    {
      provider: n,
      sectionKey: i,
      sectionReorderDnd: a,
      items: s,
      status: c,
      onBrowseMore: u,
      selectedUrl: d,
      loading: f,
      markCurrent: p,
      recentPagination: m,
    } = e,
    h = ne(o),
    _ = P(Ke),
    v = ee(),
    y;
  t[0] !== i || t[1] !== v
    ? ((y = v.formatMessage(qe[i])), (t[0] = i), (t[1] = v), (t[2] = y))
    : (y = t[2]);
  let b = y,
    x = g(He, i),
    [S, te] = (0, It.useState)(!1),
    [C, w] = (0, It.useState)(10),
    T = m?.limit ?? C,
    E;
  t[3] === m?.showMore
    ? (E = t[4])
    : ((E = m?.showMore ?? (() => w(Dt))), (t[3] = m?.showMore), (t[4] = E));
  let D = E,
    O = s.length > T;
  if (c != null && !f && !c.failed) {
    let e = s.length === 0 && !c.hasMore;
    e !== S && te(e);
  }
  let k = x ?? S,
    A = s.findIndex((e) => e.url.toLowerCase() === d?.toLowerCase());
  m == null && A >= T && w(A + 1);
  let j;
  t[5] !== s || t[6] !== T
    ? ((j = s.slice(0, T)), (t[5] = s), (t[6] = T), (t[7] = j))
    : (j = t[7]);
  let M = j,
    N;
  t[8] !== h || t[9] !== _ || t[10] !== i
    ? ((N = (e) => W(h, _, i, e)),
      (t[8] = h),
      (t[9] = _),
      (t[10] = i),
      (t[11] = N))
    : (N = t[11]);
  let F = i === `pinned`,
    I;
  t[12] !== p || t[13] !== i || t[14] !== F || t[15] !== M
    ? ((I = (0, $.jsx)(J, {
        items: M,
        showPinAction: F,
        markCurrent: p,
        sidebarSection: i,
      })),
      (t[12] = p),
      (t[13] = i),
      (t[14] = F),
      (t[15] = M),
      (t[16] = I))
    : (I = t[16]);
  let L;
  t[17] !== s.length || t[18] !== f || t[19] !== n
    ? ((L = f && s.length === 0 ? (0, $.jsx)(Qe, { provider: n }) : null),
      (t[17] = s.length),
      (t[18] = f),
      (t[19] = n),
      (t[20] = L))
    : (L = t[20]);
  let R;
  t[21] !== s.length || t[22] !== f || t[23] !== n || t[24] !== c
    ? ((R =
        c != null && !f && !c.failed && s.length === 0
          ? (0, $.jsx)(`span`, {
              className: `px-[var(--padding-row-cell-x,var(--padding-row-x))] text-start text-base text-tertiary opacity-75`,
              role: `status`,
              children: jt(n),
            })
          : null),
      (t[21] = s.length),
      (t[22] = f),
      (t[23] = n),
      (t[24] = c),
      (t[25] = R))
    : (R = t[25]);
  let z;
  t[26] !== n || t[27] !== c?.failed
    ? ((z = c?.failed
        ? (0, $.jsx)(`span`, {
            role: `status`,
            className: `text-xs text-secondary`,
            children: Mt(n),
          })
        : null),
      (t[26] = n),
      (t[27] = c?.failed),
      (t[28] = z))
    : (z = t[28]);
  let B;
  t[29] !== O ||
  t[30] !== u ||
  t[31] !== D ||
  t[32] !== c?.failed ||
  t[33] !== c?.hasMore
    ? ((B =
        O || c?.hasMore || c?.failed
          ? (0, $.jsx)(Ae, {
              children: (0, $.jsx)(_e, {
                onClick: () => {
                  O ? D() : u();
                },
                children: (0, $.jsx)(l, {
                  id: `sidebarElectron.showMore`,
                  defaultMessage: `Show more`,
                  description: `Button label for expanding a task list in the sidebar`,
                }),
              }),
            })
          : null),
      (t[29] = O),
      (t[30] = u),
      (t[31] = D),
      (t[32] = c?.failed),
      (t[33] = c?.hasMore),
      (t[34] = B))
    : (B = t[34]);
  let V;
  return (
    t[35] !== k ||
    t[36] !== i ||
    t[37] !== a ||
    t[38] !== z ||
    t[39] !== B ||
    t[40] !== N ||
    t[41] !== I ||
    t[42] !== L ||
    t[43] !== R ||
    t[44] !== b
      ? ((V = (0, $.jsx)(r, {
          skipAnimations: !0,
          children: (0, $.jsxs)(Ie, {
            heading: b,
            label: b,
            sectionKey: i,
            sectionReorderDnd: a,
            collapsed: k,
            onCollapsedChange: N,
            children: [I, L, R, z, B],
          }),
        })),
        (t[35] = k),
        (t[36] = i),
        (t[37] = a),
        (t[38] = z),
        (t[39] = B),
        (t[40] = N),
        (t[41] = I),
        (t[42] = L),
        (t[43] = R),
        (t[44] = b),
        (t[45] = V))
      : (V = t[45]),
    V
  );
}
function Dt(e) {
  return e + 10;
}
function Ot(e) {
  return e === `recents` || e === `pinned`;
}
function kt(e, t) {
  switch (t) {
    case `gitlab`:
      return e.formatMessage({
        id: `codeReview.sidebar.gitlab.search`,
        defaultMessage: `Search merge requests`,
        description: `Accessible label for searching GitLab merge requests in the Code Review sidebar`,
      });
    case `github`:
      return e.formatMessage({
        id: `codeReview.sidebar.search`,
        defaultMessage: `Search pull requests`,
        description: `Accessible label for Code Review sidebar search`,
      });
  }
}
function At(e, t) {
  switch (t) {
    case `gitlab`:
      return e.formatMessage({
        id: `codeReview.sidebar.gitlab.searchPlaceholder`,
        defaultMessage: `Search or paste an MR link`,
        description: `Placeholder for searching GitLab merge requests or pasting a merge request link in the Code Review sidebar; MR means merge request`,
      });
    case `github`:
      return e.formatMessage({
        id: `codeReview.sidebar.searchPlaceholder`,
        defaultMessage: `Search or paste a PR link`,
        description: `Placeholder for sidebar pull request search and pasted links`,
      });
  }
}
function jt(e) {
  switch (e) {
    case `gitlab`:
      return (0, $.jsx)(l, {
        id: `codeReview.sidebar.gitlab.emptySection`,
        defaultMessage: `No merge requests`,
        description: `Shown when an expanded Code Review sidebar category has no GitLab merge requests`,
      });
    case `github`:
      return (0, $.jsx)(l, {
        id: `codeReview.sidebar.emptySection`,
        defaultMessage: `No pull requests`,
        description: `Shown when an expanded Code Review sidebar category has no pull requests`,
      });
  }
}
function Mt(e) {
  switch (e) {
    case `gitlab`:
      return (0, $.jsx)(l, {
        id: `codeReview.sidebar.gitlab.unavailable`,
        defaultMessage: `Couldn’t load merge requests`,
        description: `Shown when a Code Review sidebar section of GitLab merge requests fails to load`,
      });
    case `github`:
      return (0, $.jsx)(l, {
        id: `codeReview.sidebar.unavailable`,
        defaultMessage: `Couldn’t load pull requests`,
        description: `Shown when a Code Review sidebar section fails to load`,
      });
  }
}
var Nt, Pt, Ft, It, $, Lt;
function Rt() {
  return (Rt = e(() => {
    ((Nt = j()),
      Ge(),
      N(),
      (Pt = t(je(), 1)),
      (Ft = t(T(), 1)),
      x(),
      (It = v()),
      u(),
      m(),
      q(),
      z(),
      R(),
      he(),
      Se(),
      s(),
      ye(),
      ae(),
      xe(),
      Pe(),
      ke(),
      Ne(),
      Le(),
      Ze(),
      tt(),
      ge(),
      ct(),
      Y(),
      U(),
      me(),
      ($ = b()),
      (Lt = 5));
  }))();
}
Rt();
export { lt as CodeReviewSidebar };
//# sourceMappingURL=sidebar-5dadcc9523dc.js.map
