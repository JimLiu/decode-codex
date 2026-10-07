import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $ft as n,
  Aq as r,
  B5t as i,
  Dqt as a,
  Fct as o,
  GJt as s,
  Hcn as c,
  JGt as l,
  KF as u,
  KJt as d,
  KNt as f,
  LE as p,
  ME as m,
  MKt as h,
  Nin as g,
  Nq as _,
  Oin as v,
  PE as y,
  Pct as ee,
  RE as b,
  Rin as te,
  Rrt as x,
  SG as ne,
  Ucn as re,
  WF as S,
  Xft as ie,
  Y5t as C,
  ZRt as ae,
  _7t as w,
  aqt as oe,
  cfn as T,
  eln as se,
  f7t as E,
  jR as ce,
  m7t as le,
  n7t as ue,
  rqt as de,
  sfn as D,
  xG as fe,
  y7t as O,
  zrt as pe,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as k,
  A3 as me,
  AYt as A,
  B0t as j,
  EYt as he,
  M3 as ge,
  Mqt as M,
  TYt as _e,
  _on as N,
  a9 as ve,
  aGt as ye,
  d9 as be,
  dj as xe,
  f9 as Se,
  fj as P,
  hj as F,
  iO as I,
  ibn as Ce,
  j3 as L,
  jqt as R,
  k3 as z,
  l_n as we,
  mj as Te,
  nGt as B,
  nbn as Ee,
  obn as De,
  pj as Oe,
  q0t as ke,
  rIt as Ae,
  rO as je,
  rbn as Me,
  s9 as V,
  s_n as Ne,
  von as Pe,
  wYt as H,
} from "./app-initial-69cd8dbddec5.js";
import {
  It as Fe,
  Rt as U,
  _u as Ie,
  gu as Le,
  vu as Re,
  yu as W,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as G,
  r as ze,
  t as K,
} from "./computer-history-suggestions-8f16417229b3.js";
import { r as q, t as Be } from "./document-title-bf42f134362c.js";
import { n as J, r as Y, t as Ve } from "./skills-page-grid-df9fa3ff862f.js";
import { c as X, o as He, s as Ue } from "./plugins-cards-grid-bc298ca7268d.js";
import {
  a as We,
  i as Ge,
  o as Ke,
  r as qe,
  s as Je,
  t as Ye,
} from "./plugins-skills-tabs-56420942aa73.js";
import {
  S as Xe,
  b as Ze,
  c as Qe,
  d as $e,
  g as et,
  m as tt,
  v as nt,
  y as rt,
} from "./plugin-origin-badge-d20a5758e732.js";
import {
  a as it,
  i as at,
  n as ot,
  r as st,
  t as ct,
} from "./use-skills-page-data-1c13d72855c5.js";
import { n as lt, t as ut } from "./skill-card-393effe25d44.js";
import { n as dt, t as ft } from "./settings-host-dropdown-3ea3d982e737.js";
import {
  a as pt,
  i as mt,
  n as ht,
  r as gt,
} from "./skills-tab-content-bcb03a7106c0.js";
function _t(e) {
  let t = (0, yt.c)(6),
    { container: n, target: r } = e,
    i;
  t[0] !== n || t[1] !== r
    ? ((i = (e) => {
        if (!n || !r) return vt;
        let t = () => {
          e();
        };
        n.addEventListener(`scroll`, t, { passive: !0 });
        let i = typeof ResizeObserver > `u` ? null : new ResizeObserver(t);
        return (
          i && (i.observe(n), i.observe(r)),
          () => {
            (n.removeEventListener(`scroll`, t), i && i.disconnect());
          }
        );
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i))
    : (i = t[2]);
  let a = i,
    o;
  t[3] !== n || t[4] !== r
    ? ((o = () => {
        if (!n || !r) return !0;
        let e = n.getBoundingClientRect(),
          t = r.getBoundingClientRect();
        return t.bottom > e.top && t.top < e.bottom;
      }),
      (t[3] = n),
      (t[4] = r),
      (t[5] = o))
    : (o = t[5]);
  let s = o;
  return (0, bt.useSyncExternalStore)(a, s, s);
}
function vt() {}
var yt, bt;
function xt() {
  return (xt = e(() => {
    ((yt = D()), (bt = T()));
  }))();
}
function St(e) {
  let t = (0, At.c)(37),
    { hostId: n } = e,
    r = le(s),
    i = O(u),
    o = te(),
    l = ue(),
    d = O(Pe),
    f;
  t[0] === l.state
    ? (f = t[1])
    : ((f = Ee(l.state)), (t[0] = l.state), (t[1] = f));
  let p = f,
    m;
  t[2] !== l.search || t[3] !== p
    ? ((m = Me(l.search) ?? p.initialSearchQuery ?? ``),
      (t[2] = l.search),
      (t[3] = p),
      (t[4] = m))
    : (m = t[4]);
  let [h, _] = (0, jt.useState)(m),
    [v, y] = (0, jt.useState)(0),
    [ee, b] = (0, jt.useState)(null),
    x = (0, jt.useRef)(null),
    ne = (0, jt.useRef)(null),
    re = n === a,
    S;
  t[5] === re ? (S = t[6]) : ((S = { enabled: re }), (t[5] = re), (t[6] = S));
  let ie = O(ze, S),
    {
      forceReloadSkills: C,
      installedSkillMatchKeys: ae,
      isLoading: w,
      markSkillsUpdated: oe,
      standaloneInstalledSkills: T,
      workspaceRoots: se,
    } = st(n),
    { canInstallRecommendedSkills: E, defaultRecommendedRepoRoot: ce } = it(n),
    { errorMessage: de, isLoading: D, repoRoot: fe, skills: pe } = at(ce, n, E),
    k;
  t[7] !== l.key || t[8] !== r
    ? ((k = () => {
        r.set(Oe, l.key, !0);
      }),
      (t[7] = l.key),
      (t[8] = r),
      (t[9] = k))
    : (k = t[9]);
  let me;
  t[10] !== C || t[11] !== n || t[12] !== k
    ? ((me = { forceReloadSkills: C, hostId: n, onInstalled: k }),
      (t[10] = C),
      (t[11] = n),
      (t[12] = k),
      (t[13] = me))
    : (me = t[13]);
  let {
      clearInstalledRecommendedSkills: A,
      installRecommendedSkill: j,
      installedRecommendedSkillIds: he,
      installingSkillId: ge,
    } = ot(me),
    M = Ce(o, `skills`),
    _e = h.trim().toLowerCase(),
    N = _e.length > 0,
    ye = et({ skills: T, query: _e }),
    be = tt({ query: _e, suggestions: n === `local` ? ie : null }),
    xe = nt({ skills: pe, query: _e }),
    Se = Ze(xe),
    P = Xe({
      installedRecommendedSkillIds: he,
      installedSkillMatchKeys: ae,
      skills: N ? xe : Se,
    }),
    F = rt({ installedSkills: ye, recommendedSkills: P }),
    I = Dt({ intl: o, roots: se, skillEntries: F }),
    L = N ? [...be.map(Et), ...F.map(Tt), ...P.map(wt)] : [],
    R = L.length === 0 ? null : Math.min(v, L.length - 1),
    z = R == null ? null : (L[R] ?? null),
    we = w || I.length > 0 || F.length > 0,
    Te = D || de != null || P.length > 0,
    B = M.sections.at(-1) ?? null,
    De = [...I.map(Ct), ...(Te && B != null ? [B] : [])],
    ke = De.some((e) => e.id === ee) ? ee : (De[0]?.id ?? null),
    Ae = we ? (M.sections[0] ?? null) : null,
    je = Te ? B : null,
    V;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (e) => {
        (_(e), y(0));
      }),
      (t[14] = V))
    : (V = t[14]);
  let Ne = V,
    H = () => {
      window.requestAnimationFrame(() => {
        ne.current
          ?.querySelector(`[data-search-result-active='true']`)
          ?.scrollIntoView({ block: `nearest` });
      });
    },
    Fe = (e) => {
      if (N && L.length !== 0) {
        if (e.key === `ArrowDown`) {
          (e.preventDefault(), y(Math.min((R ?? 0) + 1, L.length - 1)), H());
          return;
        }
        if (e.key === `ArrowUp`) {
          (e.preventDefault(), y(Math.max((R ?? 0) - 1, 0)), H());
          return;
        }
        if (e.key === `Enter`) {
          let t = ne.current?.querySelector(
            `[data-search-result-active='true']`,
          );
          t instanceof HTMLElement && (e.preventDefault(), t.click());
        }
      }
    },
    U;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = () => {
        x.current?.focus();
      }),
      (t[15] = U))
    : (U = t[15]);
  let Ie = (0, jt.useEffectEvent)(U),
    Le;
  t[16] === Ie
    ? (Le = t[17])
    : ((Le = () => {
        let e = (e) => {
          (e.metaKey || e.ctrlKey) &&
            e.key.toLowerCase() === `f` &&
            (kt(e.target) || (e.preventDefault(), Ie()));
        };
        return (
          window.addEventListener(`keydown`, e),
          () => {
            window.removeEventListener(`keydown`, e);
          }
        );
      }),
      (t[16] = Ie),
      (t[17] = Le));
  let Re;
  (t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = []), (t[18] = Re))
    : (Re = t[18]),
    (0, jt.useEffect)(Le, Re));
  let W;
  t[19] === o
    ? (W = t[20])
    : ((W = o.formatMessage({
        id: `skills.appsPage.browseIntro.skillsTitle`,
        defaultMessage: `Skills`,
        description: `Title shown at the top of the skills browse page`,
      })),
      (t[19] = o),
      (t[20] = W));
  let G;
  t[21] === W
    ? (G = t[22])
    : ((G = (0, Z.jsx)(Be, { title: W })), (t[21] = W), (t[22] = G));
  let K;
  t[23] === i
    ? (K = t[24])
    : ((K = i ? (0, Z.jsx)(Ke, { browseTab: `skills`, inline: !0 }) : void 0),
      (t[23] = i),
      (t[24] = K));
  let q;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, Z.jsx)(g, {
        id: `skills.appsPage.browseIntro.skillsTitle`,
        defaultMessage: `Skills`,
        description: `Title shown at the top of the skills browse page`,
      })),
      (t[25] = q))
    : (q = t[25]);
  let J;
  t[26] === d
    ? (J = t[27])
    : ((J =
        d === `codex`
          ? (0, Z.jsx)(g, {
              id: `skills.appsPage.browseIntro.codexSkillsSubtitle`,
              defaultMessage: `Extend Codex with task-specific skills`,
              description: `Subtitle shown at the top of the skills browse page while the Codex product mode is selected`,
            })
          : (0, Z.jsx)(g, {
              id: `skills.appsPage.browseIntro.skillsSubtitle`,
              defaultMessage: `Extend ChatGPT with task-specific skills`,
              description: `Subtitle shown at the top of the skills browse page`,
            })),
      (t[26] = d),
      (t[27] = J));
  let Y = !N && `flex-1`,
    X;
  t[28] === Y
    ? (X = t[29])
    : ((X = c(`flex min-h-0 flex-col gap-8`, Y)), (t[28] = Y), (t[29] = X));
  let He =
      !N || L.length > 0
        ? (0, Z.jsx)(ht, {
            canInstallRecommendedSkills: E,
            errorMessage: de,
            hostId: n,
            highlightedInstalledSkillPath: z?.startsWith(`installed-skill:`)
              ? z.slice(16)
              : null,
            highlightedRecommendedSkillId: z?.startsWith(`recommended-skill:`)
              ? z.slice(18)
              : null,
            highlightedSuggestedSkillId: z?.startsWith(`suggested-skill:`)
              ? z.slice(16)
              : null,
            installedSkillGroups: I,
            installedStateAction: `check`,
            installedSection: Ae,
            installedRecommendedSkillIds: he,
            installedSkills: F,
            installedSkillsForRecommendedActions: T,
            installingSkillId: ge,
            isLoadingInstalledSkills: w,
            isLoadingRecommendedSkills: D,
            onInstallRecommendedSkill: j,
            onInstalledRecommendedSkillUpdated: () => {
              (A(), oe());
            },
            onSelectSection: b,
            onSkillsUpdated: oe,
            recommendedRepoRoot: fe,
            recommendedSection: je,
            recommendedSkills: P,
            roots: se,
            selectedSectionId: ke,
            suggestedSkills: be,
            searchResultsTitle: N
              ? (0, Z.jsx)(g, {
                  id: `skills.appsPage.skillsFilter.all`,
                  defaultMessage: `Skills`,
                  description: `Label for the Skills option in the browse filter dropdown on the Skills & Apps page`,
                })
              : void 0,
          })
        : null,
    Ue;
  t[30] !== N || t[31] !== L
    ? ((Ue =
        N && L.length === 0
          ? (0, Z.jsx)(`div`, {
              className: `text-base text-secondary`,
              children: (0, Z.jsx)(g, {
                id: `skills.appsPage.empty.skills`,
                defaultMessage: `No skills found`,
                description: `Empty state title when no skills match filters on the Skills & Apps page`,
              }),
            })
          : null),
      (t[30] = N),
      (t[31] = L),
      (t[32] = Ue))
    : (Ue = t[32]);
  let We;
  return (
    t[33] !== X || t[34] !== He || t[35] !== Ue
      ? ((We = (0, Z.jsxs)(`div`, { className: X, children: [He, Ue] })),
        (t[33] = X),
        (t[34] = He),
        (t[35] = Ue),
        (t[36] = We))
      : (We = t[36]),
    (0, Z.jsxs)(Ve, {
      className: `flex h-full w-full flex-1 flex-col gap-8`,
      children: [
        G,
        (0, Z.jsx)(ve, {
          animateContentLayout: !1,
          contentClassName: i ? `pt-2` : void 0,
          contentWidth: `medium`,
          headerPlacement: i ? `sticky` : `page`,
          headerVariant: i ? `compact` : `inset`,
          collapseHeaderOnScroll: i,
          expandSearchWhenWrapped: i,
          wrapActionsAtNarrowWidth: i,
          headerAction: K,
          scrollContainerRef: ne,
          title: q,
          subtitle: J,
          search: {
            variant: i ? `toolbar-compact` : `default`,
            id: `plugins-page-search`,
            inputRef: x,
            label: M.searchLabel,
            onKeyDown: Fe,
            onSearchQueryChange: Ne,
            placeholder: M.searchPlaceholder,
            searchQuery: h,
          },
          children: We,
        }),
      ],
    })
  );
}
function Ct(e) {
  return { id: e.id, title: e.title };
}
function wt(e) {
  return `recommended-skill:${e.id}`;
}
function Tt(e) {
  let { skill: t } = e;
  return `installed-skill:${t.path}`;
}
function Et(e) {
  return `suggested-skill:${e.id}`;
}
function Dt({ intl: e, roots: t, skillEntries: n }) {
  let r = new Map();
  for (let i of n) {
    let n = Re({ skill: i.skill, roots: t, intl: e }),
      a = r.get(n);
    if (a == null) {
      r.set(n, {
        id: `skills-installed-${Ot(n)}`,
        title: n,
        skillEntries: [i],
      });
      continue;
    }
    a.skillEntries.push(i);
  }
  return Array.from(r.values());
}
function Ot(e) {
  return e
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, `-`);
}
function kt(e) {
  if (!(e instanceof HTMLElement)) return !1;
  if (e.isContentEditable) return !0;
  let t = e.tagName.toLowerCase();
  return (
    t === `input` ||
    t === `textarea` ||
    t === `select` ||
    e.closest(`[contenteditable='true']`) != null
  );
}
var At, jt, Z;
function Mt() {
  return (Mt = e(() => {
    ((At = D()),
      re(),
      E(),
      (jt = T()),
      v(),
      C(),
      G(),
      V(),
      q(),
      Je(),
      d(),
      f(),
      S(),
      N(),
      W(),
      xe(),
      Qe(),
      De(),
      Y(),
      gt(),
      ct(),
      (Z = se()));
  }))();
}
function Nt(e) {
  let t = (0, It.c)(6),
    { navigation: n } = e,
    r = O(u),
    i;
  t[0] !== r || t[1] !== n
    ? ((i = r
        ? null
        : (0, Lt.jsx)(Ke, { browseTab: `plugins`, navigation: n })),
      (t[0] = r),
      (t[1] = n),
      (t[2] = i))
    : (i = t[2]);
  let a;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Lt.jsx)(Ge, {})), (t[3] = a))
    : (a = t[3]);
  let o;
  return (
    t[4] === i
      ? (o = t[5])
      : ((o = (0, Lt.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = o)),
    o
  );
}
function Pt(e) {
  let t = (0, It.c)(11),
    { hostId: n, navigation: r } = e,
    i = O(u),
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = n === `local` ? (0, Lt.jsx)(Ft, {}) : null),
      (t[0] = n),
      (t[1] = a));
  let o;
  t[2] !== i || t[3] !== r
    ? ((o = i ? null : (0, Lt.jsx)(Ke, { browseTab: `skills`, navigation: r })),
      (t[2] = i),
      (t[3] = r),
      (t[4] = o))
    : (o = t[4]);
  let s;
  t[5] === n
    ? (s = t[6])
    : ((s = (0, Lt.jsx)(St, { hostId: n })), (t[5] = n), (t[6] = s));
  let c;
  return (
    t[7] !== a || t[8] !== o || t[9] !== s
      ? ((c = (0, Lt.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col`,
          children: [a, o, s],
        })),
        (t[7] = a),
        (t[8] = o),
        (t[9] = s),
        (t[10] = c))
      : (c = t[10]),
    c
  );
}
function Ft() {
  return O(K);
}
var It, Lt;
function Rt() {
  return (Rt = e(() => {
    ((It = D()), E(), G(), Je(), We(), f(), S(), Mt(), (Lt = se()));
  }))();
}
function zt() {
  let e = (0, Q.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsxs)($.Fragment, {
          children: [
            null,
            (0, $.jsx)($.Fragment, { children: (0, $.jsx)(Bt, {}) }),
          ],
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Bt() {
  let e = (0, Q.c)(5),
    t = ue(),
    n = Ut(),
    r;
  e[0] === t.search
    ? (r = e[1])
    : ((r = Me(t.search)), (e[0] = t.search), (e[1] = r));
  let i = r;
  if (n) {
    let t;
    return (
      e[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsx)(Vt, {})), (e[2] = t))
        : (t = e[2]),
      t
    );
  }
  let a;
  return (
    e[3] === i
      ? (a = e[4])
      : ((a = (0, $.jsx)(Wt, { initialSearchQuery: i })),
        (e[3] = i),
        (e[4] = a)),
    a
  );
}
function Vt() {
  let e = (0, Q.c)(23),
    t = le(s),
    n = O(u),
    r = ue(),
    i;
  e[0] !== r.search || e[1] !== r.state
    ? ((i = Ee(r.state, r.search)),
      (e[0] = r.search),
      (e[1] = r.state),
      (e[2] = i))
    : (i = e[2]);
  let a = i,
    o = w(F, r.key),
    c = o == null && a.initialTab === `skills` ? `skills` : `plugins`,
    l;
  e[3] !== c || e[4] !== r.key
    ? ((l = { historyKey: r.key, initialTab: c }),
      (e[3] = c),
      (e[4] = r.key),
      (e[5] = l))
    : (l = e[5]);
  let d = w(P, l),
    f = o?.selectedHostId ?? a.initialHostId ?? `local`,
    p;
  e[6] !== f || e[7] !== r.key
    ? ((p = { historyKey: r.key, initialHostId: f }),
      (e[6] = f),
      (e[7] = r.key),
      (e[8] = p))
    : (p = e[8]);
  let m = w(Te, p),
    h = O(we) ?? [],
    g = ge(h),
    _;
  e[9] !== g || e[10] !== m
    ? ((_ = me(m, g)), (e[9] = g), (e[10] = m), (e[11] = _))
    : (_ = e[11]);
  let v = _,
    y = d;
  n && (y = r.pathname === `/skills` ? `skills` : `plugins`);
  let ee;
  e[12] !== y ||
  e[13] !== n ||
  e[14] !== c ||
  e[15] !== r.key ||
  e[16] !== t ||
  e[17] !== v
    ? ((ee = n
        ? void 0
        : (0, $.jsx)(Ye, {
            currentBrowseTab: y,
            hostId: v,
            onBrowseTabSelect: (e) => {
              t.set(P, { historyKey: r.key, initialTab: c }, e);
            },
          })),
      (e[12] = y),
      (e[13] = n),
      (e[14] = c),
      (e[15] = r.key),
      (e[16] = t),
      (e[17] = v),
      (e[18] = ee))
    : (ee = e[18]);
  let b = ee,
    te;
  return (
    e[19] !== y || e[20] !== b || e[21] !== v
      ? ((te =
          y === `skills`
            ? (0, $.jsx)(Pt, { hostId: v, navigation: b }, v)
            : (0, $.jsx)(Nt, { navigation: b }, v)),
        (e[19] = y),
        (e[20] = b),
        (e[21] = v),
        (e[22] = te))
      : (te = e[22]),
    te
  );
}
function Ht() {
  let e = (0, Q.c)(3),
    t = ue(),
    n = Ut(),
    r;
  return (
    e[0] !== t || e[1] !== n
      ? ((r = n
          ? (0, $.jsx)(i, {
              replace: !0,
              to: {
                pathname: `/settings/plugins-settings`,
                search: t.search,
                hash: t.hash,
              },
              state: t.state,
            })
          : (0, $.jsx)(i, { replace: !0, to: `/skills` })),
        (e[0] = t),
        (e[1] = n),
        (e[2] = r))
      : (r = e[2]),
    r
  );
}
function Ut() {
  let e = (0, Q.c)(6),
    t = ue(),
    n;
  e[0] !== t.search || e[1] !== t.state
    ? ((n = Ee(t.state, t.search).initialHostId ?? `local`),
      (e[0] = t.search),
      (e[1] = t.state),
      (e[2] = n))
    : (n = e[2]);
  let r = n;
  O(ie);
  let i;
  return (
    e[3] !== r || e[4] !== !0
      ? ((i = { enabled: !0, hostId: r }), (e[3] = r), (e[4] = !0), (e[5] = i))
      : (i = e[5]),
    ne(i)
  );
}
function Wt(e) {
  let n = (0, Q.c)(97),
    { initialSearchQuery: i } = e,
    o = i === void 0 ? `` : i,
    c = le(s),
    u = te(),
    { data: d } = ke(),
    f = Ae(),
    h = O(we),
    _ = ge(h),
    [v, y] = (0, Qt.useState)(a),
    b;
  n[0] !== _ || n[1] !== v
    ? ((b = me(v, _)), (n[0] = _), (n[1] = v), (n[2] = b))
    : (b = n[2]);
  let x = b,
    [ne, re] = (0, Qt.useState)(null),
    [S, ie] = (0, Qt.useState)(null),
    C;
  n[3] !== S || n[4] !== ne
    ? ((C = { container: ne, target: S }), (n[3] = S), (n[4] = ne), (n[5] = C))
    : (C = n[5]);
  let ae = _t(C),
    [w, oe] = (0, Qt.useState)(o),
    [T, se] = (0, Qt.useState)(!1),
    E = O(Ue) ?? de(`has-opened-skill-creator-prefill-v1`, !1),
    {
      forceReloadSkills: ue,
      installedSkillMatchKeys: D,
      isFetching: fe,
      isLoading: k,
      markSkillsUpdated: A,
      standaloneInstalledSkills: j,
      workspaceRoots: he,
    } = st(x),
    {
      canInstallRecommendedSkills: M,
      defaultRecommendedRepoRoot: _e,
      skillCreatorPath: N,
    } = it(x),
    {
      errorMessage: ve,
      isLoading: ye,
      refresh: xe,
      repoRoot: Se,
      skills: P,
    } = at(_e, x, M),
    F;
  n[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = () => {
        se(!0);
      }),
      (n[6] = F))
    : (F = n[6]);
  let I;
  n[7] !== ue || n[8] !== x
    ? ((I = { forceReloadSkills: ue, hostId: x, onInstalled: F }),
      (n[7] = ue),
      (n[8] = x),
      (n[9] = I))
    : (I = n[9]);
  let { installRecommendedSkill: Ce, installingSkillId: L } = ot(I),
    R;
  n[10] === u
    ? (R = n[11])
    : ((R = Le({ scope: `repo`, intl: u })), (n[10] = u), (n[11] = R));
  let z = R,
    Te = d?.name ?? void 0,
    B;
  n[12] !== u || n[13] !== Te
    ? ((B = Le({ scope: `admin`, intl: u, adminLabel: Te })),
      (n[12] = u),
      (n[13] = Te),
      (n[14] = B))
    : (B = n[14]);
  let Ee = B,
    De;
  n[15] !== u || n[16] !== Ee || n[17] !== z || n[18] !== he
    ? ((De = (e) => {
        let { scope: t, skillPath: n } = e;
        return Le({
          scope: t,
          intl: u,
          repoLabel: Ie({ skillPath: n, roots: he, fallbackLabel: z }),
          adminLabel: Ee,
        });
      }),
      (n[15] = u),
      (n[16] = Ee),
      (n[17] = z),
      (n[18] = he),
      (n[19] = De))
    : (De = n[19]);
  let Oe = De,
    je;
  if (n[20] !== w || n[21] !== j) {
    let e = w.trim().toLowerCase();
    ((je = j.filter((t) => {
      let { skill: n } = t;
      if (e.length === 0) return !0;
      let i = ce(n).toLowerCase(),
        a = r(n).toLowerCase();
      return n.name.toLowerCase().includes(e) || a.includes(e) || i.includes(e);
    })),
      (n[20] = w),
      (n[21] = j),
      (n[22] = je));
  } else je = n[22];
  let Me = je,
    V;
  n[23] !== A || n[24] !== xe
    ? ((V = async () => {
        (A(), await xe(), se(!1));
      }),
      (n[23] = A),
      (n[24] = xe),
      (n[25] = V))
    : (V = n[25]);
  let Ne = V,
    Pe;
  (n[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = []), (n[26] = Pe))
    : (Pe = n[26]),
    (0, Qt.useEffect)(Kt, Pe));
  let H;
  n[27] === ae
    ? (H = n[28])
    : ((H = ae
        ? null
        : (0, $.jsx)(g, {
            id: `skills.page.heading`,
            defaultMessage: `Skills`,
            description: `Header title for the skills page`,
          })),
      (n[27] = ae),
      (n[28] = H));
  let U;
  n[29] !== _ || n[30] !== x
    ? ((U =
        _ != null && _.length > 0
          ? (0, $.jsx)(ft, {
              connectedRemoteConnections: _,
              onSelectHost: y,
              selectedHostId: x,
            })
          : null),
      (n[29] = _),
      (n[30] = x),
      (n[31] = U))
    : (U = n[31]);
  let Re = T ? `secondary` : `ghost`,
    W;
  n[32] === Ne
    ? (W = n[33])
    : ((W = () => {
        Ne();
      }),
      (n[32] = Ne),
      (n[33] = W));
  let G = k || fe,
    ze;
  n[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ze = (0, $.jsx)(p, { "aria-hidden": !1, asset: ee })), (n[34] = ze))
    : (ze = n[34]);
  let K;
  n[35] === T
    ? (K = n[36])
    : ((K = (0, $.jsx)(`span`, {
        className: `hidden lg:inline`,
        children: T
          ? (0, $.jsx)(g, {
              id: `skills.page.refreshSkillsToUseNew`,
              defaultMessage: `Refresh to use new skill(s)`,
              description: `Button label shown when newly installed skills require a refresh before they can be used in the composer`,
            })
          : (0, $.jsx)(g, {
              id: `skills.page.refreshSkills`,
              defaultMessage: `Refresh`,
              description: `Button label for reloading skills list`,
            }),
      })),
      (n[35] = T),
      (n[36] = K));
  let q;
  n[37] !== Re || n[38] !== W || n[39] !== G || n[40] !== K
    ? ((q = (0, $.jsxs)(m, {
        color: Re,
        size: `toolbar`,
        onClick: W,
        disabled: G,
        children: [ze, K],
      })),
      (n[37] = Re),
      (n[38] = W),
      (n[39] = G),
      (n[40] = K),
      (n[41] = q))
    : (q = n[41]);
  let Be;
  n[42] === u
    ? (Be = n[43])
    : ((Be = u.formatMessage({
        id: `skills.page.search.label`,
        defaultMessage: `Search skills`,
        description: `Label for the skills page search input`,
      })),
      (n[42] = u),
      (n[43] = Be));
  let J;
  n[44] === u
    ? (J = n[45])
    : ((J = u.formatMessage({
        id: `skills.page.search`,
        defaultMessage: `Search skills`,
        description: `Placeholder for the skills page search input`,
      })),
      (n[44] = u),
      (n[45] = J));
  let Y;
  n[46] !== w || n[47] !== Be || n[48] !== J
    ? ((Y = (0, $.jsx)(`div`, {
        className: `hidden min-w-[160px] flex-1 lg:flex lg:w-[220px] lg:flex-none`,
        children: (0, $.jsx)(be, {
          id: `skills-search`,
          autoFocus: !0,
          label: Be,
          placeholder: J,
          searchQuery: w,
          onSearchQueryChange: oe,
        }),
      })),
      (n[46] = w),
      (n[47] = Be),
      (n[48] = J),
      (n[49] = Y))
    : (Y = n[49]);
  let X;
  n[50] !== E || n[51] !== c || n[52] !== N || n[53] !== f
    ? ((X = () => {
        if (!N) return;
        t(c, l, {});
        let e = He({ creatorPath: N, includeStarterPrompt: !E, kind: `skill` });
        (E || c.set(Ue, !0), f({ prefillPrompt: e, startInSidebar: !0 }));
      }),
      (n[50] = E),
      (n[51] = c),
      (n[52] = N),
      (n[53] = f),
      (n[54] = X))
    : (X = n[54]);
  let We = !N,
    Ge,
    Ke;
  n[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ge = (0, $.jsx)(p, { "aria-hidden": !1, asset: pe })),
      (Ke = (0, $.jsx)(g, {
        id: `skills.page.createSkill`,
        defaultMessage: `New skill`,
        description: `Button label for creating a new skill`,
      })),
      (n[55] = Ge),
      (n[56] = Ke))
    : ((Ge = n[55]), (Ke = n[56]));
  let qe;
  n[57] !== X || n[58] !== We
    ? ((qe = (0, $.jsxs)(m, {
        color: `primary`,
        size: `toolbar`,
        onClick: X,
        disabled: We,
        children: [Ge, Ke],
      })),
      (n[57] = X),
      (n[58] = We),
      (n[59] = qe))
    : (qe = n[59]);
  let Je;
  n[60] !== U || n[61] !== q || n[62] !== Y || n[63] !== qe
    ? ((Je = (0, $.jsxs)(`div`, {
        className: `flex flex-nowrap items-center gap-1.5`,
        children: [U, q, Y, qe],
      })),
      (n[60] = U),
      (n[61] = q),
      (n[62] = Y),
      (n[63] = qe),
      (n[64] = Je))
    : (Je = n[64]);
  let Ye;
  n[65] !== H || n[66] !== Je
    ? ((Ye = (0, $.jsx)(Fe, { start: H, trailing: Je })),
      (n[65] = H),
      (n[66] = Je),
      (n[67] = Ye))
    : (Ye = n[67]);
  let Xe;
  n[68] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xe = (e) => {
        re(e);
      }),
      (n[68] = Xe))
    : (Xe = n[68]);
  let Ze;
  n[69] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ze = (e) => {
        ie(e);
      }),
      (n[69] = Ze))
    : (Ze = n[69]);
  let Qe;
  n[70] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Qe = (0, $.jsx)(`div`, {
        className: `heading-xl font-normal text-default`,
        children: (0, $.jsx)(g, {
          id: `skills.page.heading`,
          defaultMessage: `Skills`,
          description: `Header title for the skills page`,
        }),
      })),
      (n[70] = Qe))
    : (Qe = n[70]);
  let $e;
  n[71] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($e = (0, $.jsx)(`div`, {
        className: `flex items-end justify-between gap-4`,
        children: (0, $.jsxs)(`div`, {
          className: `flex flex-col gap-1`,
          ref: Ze,
          children: [
            Qe,
            (0, $.jsx)(`div`, {
              className: `text-lg font-normal text-codex-description`,
              children: (0, $.jsx)(g, {
                id: `skills.page.subheading`,
                defaultMessage: `Add reusable workflows with Skills. <link>Learn more</link>`,
                description: `Subheading shown above the skills sections`,
                values: { link: Gt },
              }),
            }),
          ],
        }),
      })),
      (n[71] = $e))
    : ($e = n[71]);
  let et;
  n[72] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((et = (0, $.jsx)(g, {
        id: `skills.section.installed`,
        defaultMessage: `Installed`,
        description: `Heading for the installed skills section`,
      })),
      (n[72] = et))
    : (et = n[72]);
  let tt;
  n[73] !== Me ||
  n[74] !== Oe ||
  n[75] !== k ||
  n[76] !== A ||
  n[77] !== x ||
  n[78] !== j.length
    ? ((tt = (0, $.jsx)(Jt, {
        title: et,
        children: (0, $.jsx)(Yt, {
          hostId: x,
          isLoading: k,
          uniqueSkillCount: j.length,
          filteredSkills: Me,
          getScopeBadgeLabel: Oe,
          onSkillsUpdated: A,
        }),
      })),
      (n[73] = Me),
      (n[74] = Oe),
      (n[75] = k),
      (n[76] = A),
      (n[77] = x),
      (n[78] = j.length),
      (n[79] = tt))
    : (tt = n[79]);
  let nt;
  n[80] !== M ||
  n[81] !== Ce ||
  n[82] !== D ||
  n[83] !== L ||
  n[84] !== ye ||
  n[85] !== Se ||
  n[86] !== P ||
  n[87] !== ve ||
  n[88] !== w ||
  n[89] !== x
    ? ((nt = M
        ? (0, $.jsx)(Jt, {
            title: (0, $.jsx)(g, {
              id: `skills.section.recommended`,
              defaultMessage: `Recommended`,
              description: `Heading for the recommended skills section`,
            }),
            children: (0, $.jsx)(Zt, {
              hostId: x,
              isLoading: ye,
              errorMessage: ve,
              skills: P,
              searchQuery: w,
              canInstall: !0,
              repoRoot: Se,
              onInstall: Ce,
              installedSkillMatchKeys: D,
              installingSkillId: L,
            }),
          })
        : null),
      (n[80] = M),
      (n[81] = Ce),
      (n[82] = D),
      (n[83] = L),
      (n[84] = ye),
      (n[85] = Se),
      (n[86] = P),
      (n[87] = ve),
      (n[88] = w),
      (n[89] = x),
      (n[90] = nt))
    : (nt = n[90]);
  let rt;
  n[91] !== tt || n[92] !== nt
    ? ((rt = (0, $.jsx)(`div`, {
        className: `flex-1 overflow-y-auto p-panel`,
        ref: Xe,
        children: (0, $.jsxs)(Ve, {
          className: `mx-auto flex min-h-full w-full max-w-[var(--thread-content-max-width)] flex-1 flex-col gap-8`,
          children: [
            $e,
            (0, $.jsx)(`div`, {
              className: `flex min-h-0 w-full flex-1`,
              children: (0, $.jsxs)(`div`, {
                className: `flex min-h-0 flex-1 flex-col gap-9 pb-10`,
                children: [tt, nt],
              }),
            }),
          ],
        }),
      })),
      (n[91] = tt),
      (n[92] = nt),
      (n[93] = rt))
    : (rt = n[93]);
  let ct;
  return (
    n[94] !== Ye || n[95] !== rt
      ? ((ct = (0, $.jsxs)(`div`, {
          className: `me-4 flex h-full flex-col text-base`,
          children: [Ye, rt],
        })),
        (n[94] = Ye),
        (n[95] = rt),
        (n[96] = ct))
      : (ct = n[96]),
    ct
  );
}
function Gt(e) {
  return (0, $.jsx)(`a`, {
    href: B,
    target: `_blank`,
    rel: `noopener noreferrer`,
    className: `text-info`,
    children: e,
  });
}
function Kt() {
  return ((document.documentElement.dataset.hideHeaderDivider = `true`), qt);
}
function qt() {
  delete document.documentElement.dataset.hideHeaderDivider;
}
function Jt(e) {
  let t = (0, Q.c)(5),
    { title: n, children: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, $.jsx)(`div`, {
        className: `ps-2 pe-0.5 text-base font-medium text-default opacity-75`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = i));
  let a;
  return (
    t[2] !== r || t[3] !== i
      ? ((a = (0, $.jsxs)(`section`, {
          className: `flex flex-col gap-4`,
          children: [i, r],
        })),
        (t[2] = r),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
function Yt(e) {
  let t = (0, Q.c)(14),
    {
      hostId: n,
      isLoading: i,
      uniqueSkillCount: a,
      filteredSkills: o,
      getScopeBadgeLabel: s,
      onSkillsUpdated: c,
    } = e;
  if (i) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(`div`, {
            className: `flex min-h-0 flex-1 items-center justify-center`,
            children: (0, $.jsx)(je, {
              children: (0, $.jsx)(g, {
                id: `skills.page.loading`,
                defaultMessage: `Loading skills…`,
                description: `Loading label on the skills page`,
              }),
            }),
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (a === 0) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(`div`, {
            className: `flex min-h-0 flex-1 items-center justify-center`,
            children: (0, $.jsx)(R, {
              title: (0, $.jsx)(g, {
                id: `skills.page.empty`,
                defaultMessage: `No skills found`,
                description: `Empty state on the skills page`,
              }),
            }),
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  if (o.length === 0) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(`div`, {
            className: `flex min-h-0 flex-1 items-center justify-center`,
            children: (0, $.jsx)(R, {
              title: (0, $.jsx)(g, {
                id: `skills.page.filteredEmpty`,
                defaultMessage: `No skills match your filters`,
                description: `Empty state when filters hide all skills`,
              }),
              description: (0, $.jsx)(g, {
                id: `skills.page.filteredEmptyDescription`,
                defaultMessage: `Try adjusting your search or scope filters`,
                description: `Description for filtered skills empty state`,
              }),
            }),
          })),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  let l;
  if (t[3] !== o || t[4] !== s || t[5] !== n || t[6] !== c) {
    let e;
    (t[8] !== s || t[9] !== n || t[10] !== c
      ? ((e = (e) => {
          let { skill: t } = e,
            i =
              t.scope === `repo`
                ? [
                    (0, $.jsx)(
                      Xt,
                      { label: s({ scope: `repo`, skillPath: t.path }) },
                      `${t.path}-repo`,
                    ),
                  ]
                : [];
          return (0, $.jsx)(
            ut,
            {
              skill: t,
              displayName: r(t),
              hostId: n,
              scopeBadges: i,
              onSkillsUpdated: c,
            },
            t.path,
          );
        }),
        (t[8] = s),
        (t[9] = n),
        (t[10] = c),
        (t[11] = e))
      : (e = t[11]),
      (l = o.map(e)),
      (t[3] = o),
      (t[4] = s),
      (t[5] = n),
      (t[6] = c),
      (t[7] = l));
  } else l = t[7];
  let u;
  return (
    t[12] === l
      ? (u = t[13])
      : ((u = (0, $.jsx)(J, { children: l })), (t[12] = l), (t[13] = u)),
    u
  );
}
function Xt(e) {
  let t = (0, Q.c)(2),
    { label: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, $.jsx)(`span`, {
          className: `text-codex-description`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Zt(e) {
  let t = (0, Q.c)(31),
    {
      hostId: n,
      isLoading: r,
      errorMessage: i,
      skills: a,
      searchQuery: o,
      canInstall: s,
      repoRoot: c,
      onInstall: l,
      installedSkillMatchKeys: u,
      installingSkillId: d,
    } = e,
    f,
    p,
    m;
  if (
    t[0] !== s ||
    t[1] !== i ||
    t[2] !== n ||
    t[3] !== u ||
    t[4] !== d ||
    t[5] !== r ||
    t[6] !== l ||
    t[7] !== c ||
    t[8] !== o ||
    t[9] !== a
  ) {
    m = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e;
      t[13] === u
        ? (e = t[14])
        : ((e = (e) => !$e({ installedSkillMatchKeys: u, skill: e })),
          (t[13] = u),
          (t[14] = e));
      let h = a.filter(e),
        _ = o.trim().toLowerCase(),
        v = h.filter(
          (e) =>
            _.length === 0 ||
            [e.name, e.description, e.shortDescription ?? ``]
              .join(` `)
              .toLowerCase()
              .includes(_),
        );
      if (r) {
        let e;
        (t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(`div`, {
              className: `flex min-h-0 flex-1 items-center justify-center`,
              children: (0, $.jsx)(je, {
                children: (0, $.jsx)(g, {
                  id: `skills.page.loading`,
                  defaultMessage: `Loading skills…`,
                  description: `Loading label on the skills page`,
                }),
              }),
            })),
            (t[15] = e))
          : (e = t[15]),
          (m = e));
        break bb0;
      }
      if (i) {
        let e;
        t[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(g, {
              id: `skills.recommended.error`,
              defaultMessage: `Unable to load recommended skills`,
              description: `Error title when recommended skills fail to load`,
            })),
            (t[16] = e))
          : (e = t[16]);
        let n;
        (t[17] === i
          ? (n = t[18])
          : ((n = (0, $.jsx)(`div`, {
              className: `flex min-h-0 flex-1 items-center justify-center`,
              children: (0, $.jsx)(R, { title: e, description: i }),
            })),
            (t[17] = i),
            (t[18] = n)),
          (m = n));
        break bb0;
      }
      if (h.length === 0) {
        let e;
        (t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(`div`, {
              className: `flex min-h-0 flex-1 items-center justify-center`,
              children: (0, $.jsx)(R, {
                title: (0, $.jsx)(g, {
                  id: `skills.page.empty`,
                  defaultMessage: `No skills found`,
                  description: `Empty state on the skills page`,
                }),
              }),
            })),
            (t[19] = e))
          : (e = t[19]),
          (m = e));
        break bb0;
      }
      if (v.length === 0) {
        let e;
        (t[20] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(`div`, {
              className: `flex min-h-0 flex-1 items-center justify-center`,
              children: (0, $.jsx)(R, {
                title: (0, $.jsx)(g, {
                  id: `skills.page.filteredEmpty`,
                  defaultMessage: `No skills match your filters`,
                  description: `Empty state when filters hide all skills`,
                }),
                description: (0, $.jsx)(g, {
                  id: `skills.page.filteredEmptyDescription`,
                  defaultMessage: `Try adjusting your search or scope filters`,
                  description: `Description for filtered skills empty state`,
                }),
              }),
            })),
            (t[20] = e))
          : (e = t[20]),
          (m = e));
        break bb0;
      }
      f = J;
      let y;
      (t[21] !== s ||
      t[22] !== n ||
      t[23] !== u ||
      t[24] !== d ||
      t[25] !== l ||
      t[26] !== c
        ? ((y = (e) => {
            let t = $e({ installedSkillMatchKeys: u, skill: e }),
              r = d === e.id;
            return (0, $.jsx)(
              mt,
              {
                skill: e,
                canInstall: s,
                hostId: n,
                isInstalled: t,
                isInstalling: r,
                repoRoot: c,
                onInstall: l,
              },
              e.id,
            );
          }),
          (t[21] = s),
          (t[22] = n),
          (t[23] = u),
          (t[24] = d),
          (t[25] = l),
          (t[26] = c),
          (t[27] = y))
        : (y = t[27]),
        (p = v.map(y)));
    }
    ((t[0] = s),
      (t[1] = i),
      (t[2] = n),
      (t[3] = u),
      (t[4] = d),
      (t[5] = r),
      (t[6] = l),
      (t[7] = c),
      (t[8] = o),
      (t[9] = a),
      (t[10] = f),
      (t[11] = p),
      (t[12] = m));
  } else ((f = t[10]), (p = t[11]), (m = t[12]));
  if (m !== Symbol.for(`react.early_return_sentinel`)) return m;
  let h;
  return (
    t[28] !== f || t[29] !== p
      ? ((h = (0, $.jsx)(f, { children: p })),
        (t[28] = f),
        (t[29] = p),
        (t[30] = h))
      : (h = t[30]),
    h
  );
}
var Q, Qt, $;
function $t() {
  return ($t = e(() => {
    ((Q = D()),
      he(),
      h(),
      o(),
      x(),
      E(),
      (Qt = T()),
      v(),
      C(),
      L(),
      n(),
      j(),
      ye(),
      y(),
      b(),
      M(),
      Se(),
      fe(),
      k(),
      H(),
      ae(),
      Ne(),
      d(),
      dt(),
      z(),
      I(),
      f(),
      S(),
      W(),
      xe(),
      Qe(),
      De(),
      pt(),
      lt(),
      _(),
      Y(),
      ct(),
      U(),
      oe(),
      xt(),
      Rt(),
      X(),
      qe(),
      ($ = se()),
      _e(A));
  }))();
}
export { zt as n, $t as r, Ht as t };
//# sourceMappingURL=skills-page-4c822487e7b4.js.map
