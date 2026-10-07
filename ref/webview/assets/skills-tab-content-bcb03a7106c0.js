import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Aq as n,
  DZ as r,
  Din as i,
  EZ as a,
  JC as o,
  LE as s,
  ME as c,
  Nin as l,
  Nq as u,
  Oin as d,
  PE as f,
  QT as p,
  RE as m,
  Rin as h,
  Rrt as g,
  XT as _,
  YC as v,
  cfn as y,
  eln as b,
  f7t as x,
  l$t as S,
  sfn as C,
  y7t as w,
  zrt as T,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as E,
  Mqt as D,
  Uz as O,
  Wz as k,
  g$t as A,
  hi as j,
  iO as M,
  jqt as N,
  m$t as P,
  p$t as F,
  rIt as ee,
  rO as I,
  vi as L,
  yi as R,
} from "./app-initial-69cd8dbddec5.js";
import { vu as z, yu as B } from "./app-primary-1a9a7a89414a.js";
import {
  n as V,
  r as H,
} from "./computer-history-suggestion-prompt-7e7eee07d699.js";
import { a as U, n as W } from "./computer-history-suggestions-8f16417229b3.js";
import { n as G, r as te } from "./skills-page-grid-df9fa3ff862f.js";
import {
  D as ne,
  O as re,
  c as ie,
  o as ae,
} from "./plugin-origin-badge-d20a5758e732.js";
import { n as oe, t as se } from "./installed-card-actions-b75ce17c4c6f.js";
import {
  a as ce,
  c as le,
  l as ue,
  n as de,
  o as fe,
  r as pe,
  s as me,
  t as he,
} from "./skill-card-393effe25d44.js";
function ge(e) {
  let t = (0, K.c)(37),
    {
      skill: n,
      canInstall: r,
      hostId: i,
      isHighlighted: o,
      isInstalled: s,
      isInstalling: u,
      repoRoot: d,
      onInstall: f,
    } = e,
    p = o !== void 0 && o,
    m = h(),
    g =
      n.shortDescription && n.shortDescription.length > 0
        ? n.shortDescription
        : n.description,
    v;
  t[0] !== d || t[1] !== n.repoPath
    ? ((v = ve({ repoRoot: d, repoPath: n.repoPath })),
      (t[0] = d),
      (t[1] = n.repoPath),
      (t[2] = v))
    : (v = t[2]);
  let y = v,
    b;
  t[3] === n.name ? (b = t[4]) : ((b = a(n.name)), (t[3] = n.name), (t[4] = b));
  let x = b,
    S = n.iconLarge ? `large` : `small`,
    C;
  t[5] !== n || t[6] !== y || t[7] !== S
    ? ((C = (0, J.jsx)(ye, { skill: n, size: S, basePath: y })),
      (t[5] = n),
      (t[6] = y),
      (t[7] = S),
      (t[8] = C))
    : (C = t[8]);
  let w = C,
    T = s || !r || u,
    E;
  t[9] !== m ||
  t[10] !== T ||
  t[11] !== s ||
  t[12] !== u ||
  t[13] !== f ||
  t[14] !== n
    ? ((E = s
        ? (0, J.jsx)(se, {
            enabledStatusAriaLabel: m.formatMessage(Y.installed),
            isEnabled: !0,
            isUninstalling: !1,
            isUpdating: !1,
          })
        : (0, J.jsx)(_, {
            tooltipContent: (0, J.jsx)(l, { ...Y.installSkill }),
            children: (0, J.jsx)(c, {
              "aria-label": m.formatMessage(Y.installSkill),
              color: `secondary`,
              size: `composer`,
              disabled: T,
              loading: u,
              onClick: (e) => {
                (e.stopPropagation(), !T && f(n, null));
              },
              children: (0, J.jsx)(l, { ...Y.installSkill }),
            }),
          })),
      (t[9] = m),
      (t[10] = T),
      (t[11] = s),
      (t[12] = u),
      (t[13] = f),
      (t[14] = n),
      (t[15] = E))
    : (E = t[15]);
  let D = E,
    O;
  t[16] === x
    ? (O = t[17])
    : ((O = (0, J.jsx)(L, { kind: `Skill`, title: x })),
      (t[16] = x),
      (t[17] = O));
  let k;
  t[18] !== x || t[19] !== i || t[20] !== y
    ? ((k = (e) => {
        let { isOpen: t } = e;
        return (0, J.jsx)(j, {
          hostId: i,
          isOpen: t,
          skillPath: y,
          titleText: x,
        });
      }),
      (t[18] = x),
      (t[19] = i),
      (t[20] = y),
      (t[21] = k))
    : (k = t[21]);
  let A;
  t[22] !== r || t[23] !== s || t[24] !== u || t[25] !== f || t[26] !== n
    ? ((A = (0, J.jsx)(_e, {
        canInstall: r,
        installing: u,
        isInstalled: s,
        onInstall: f,
        skill: n,
      })),
      (t[22] = r),
      (t[23] = s),
      (t[24] = u),
      (t[25] = f),
      (t[26] = n),
      (t[27] = A))
    : (A = t[27]);
  let M;
  return (
    t[28] !== D ||
    t[29] !== g ||
    t[30] !== x ||
    t[31] !== p ||
    t[32] !== w ||
    t[33] !== O ||
    t[34] !== k ||
    t[35] !== A
      ? ((M = (0, J.jsx)(ce, {
          cardIcon: w,
          cardTitle: x,
          cardDescription: g,
          cardActions: D,
          isHighlighted: p,
          modalTitle: O,
          modalTitleText: x,
          modalDescription: g,
          modalBody: k,
          modalFooter: A,
        })),
        (t[28] = D),
        (t[29] = g),
        (t[30] = x),
        (t[31] = p),
        (t[32] = w),
        (t[33] = O),
        (t[34] = k),
        (t[35] = A),
        (t[36] = M))
      : (M = t[36]),
    M
  );
}
function _e(e) {
  let t = (0, K.c)(13),
    {
      canInstall: n,
      installing: r,
      isInstalled: i,
      onInstall: a,
      skill: o,
    } = e,
    u = i || !n || r,
    d;
  t[0] !== a || t[1] !== o
    ? ((d = (e) => {
        (e.stopPropagation(), a(o, null));
      }),
      (t[0] = a),
      (t[1] = o),
      (t[2] = d))
    : (d = t[2]);
  let f;
  t[3] === u
    ? (f = t[4])
    : ((f = u ? null : (0, J.jsx)(s, { "aria-hidden": !1, asset: T })),
      (t[3] = u),
      (t[4] = f));
  let p;
  t[5] === i
    ? (p = t[6])
    : ((p = i
        ? (0, J.jsx)(l, { ...Y.installed })
        : (0, J.jsx)(l, {
            id: `skills.recommended.install`,
            defaultMessage: `Install skill`,
            description: `Button label to install a recommended skill`,
          })),
      (t[5] = i),
      (t[6] = p));
  let m;
  return (
    t[7] !== r || t[8] !== u || t[9] !== d || t[10] !== f || t[11] !== p
      ? ((m = (0, J.jsx)(`div`, {
          className: `flex w-full justify-end`,
          children: (0, J.jsxs)(c, {
            color: `primary`,
            size: `toolbar`,
            disabled: u,
            loading: r,
            onClick: d,
            children: [f, p],
          }),
        })),
        (t[7] = r),
        (t[8] = u),
        (t[9] = d),
        (t[10] = f),
        (t[11] = p),
        (t[12] = m))
      : (m = t[12]),
    m
  );
}
function ve({ repoRoot: e, repoPath: t }) {
  if (!e) return null;
  let n = t.split(`/`).join(q.default.sep),
    r = q.default.join(e, n);
  return r.toLowerCase().endsWith(`.md`) ? r : q.default.join(r, `SKILL.md`);
}
function ye(e) {
  let t = (0, K.c)(16),
    { skill: n, size: r, basePath: i } = e,
    a = r === void 0 ? `small` : r,
    o = !!n.iconLarge,
    s;
  a === `small` ? (s = 24) : o || (s = 20);
  let c, l;
  if (
    t[0] !== i ||
    t[1] !== s ||
    t[2] !== o ||
    t[3] !== a ||
    t[4] !== n.description ||
    t[5] !== n.iconLarge ||
    t[6] !== n.iconSmall ||
    t[7] !== n.name
  ) {
    let e = F(null, {
        size: a,
        fallbackSize: s,
        fallbackClassName: `text-secondary`,
        iconSmall: n.iconSmall,
        iconLarge: n.iconLarge,
        basePath: i,
        alt: n.name,
        fallbackName: n.name,
        fallbackDescription: n.description,
      }),
      r;
    t[10] !== o || t[11] !== a
      ? ((r = pe({
          size: a,
          hasLargeIcon: o,
          largeFallbackClassName: `h-5 w-5`,
        })),
        (t[10] = o),
        (t[11] = a),
        (t[12] = r))
      : (r = t[12]);
    let u = `${r} text-secondary`;
    ((c = e),
      (l = P(e, u, `text-secondary`)),
      (t[0] = i),
      (t[1] = s),
      (t[2] = o),
      (t[3] = a),
      (t[4] = n.description),
      (t[5] = n.iconLarge),
      (t[6] = n.iconSmall),
      (t[7] = n.name),
      (t[8] = c),
      (t[9] = l));
  } else ((c = t[8]), (l = t[9]));
  let u;
  return (
    t[13] !== c || t[14] !== l
      ? ((u = (0, J.jsx)(c, { ...l })), (t[13] = c), (t[14] = l), (t[15] = u))
      : (u = t[15]),
    u
  );
}
var K, q, J, Y;
function be() {
  return (be = e(() => {
    ((K = C()),
      g(),
      (q = t(S(), 1)),
      r(),
      d(),
      f(),
      m(),
      p(),
      oe(),
      A(),
      fe(),
      R(),
      (J = b()),
      (Y = i({
        installSkill: {
          id: `skills.recommended.connectSkill`,
          defaultMessage: `Install skill`,
          description: `Button label for installing a recommended skill`,
        },
        installed: {
          id: `skills.recommended.installed`,
          defaultMessage: `Installed`,
          description: `Label for installed recommended skills`,
        },
      })));
  }))();
}
function xe(e) {
  let t = (0, Se.c)(25),
    { isHighlighted: n, suggestion: r } = e,
    i = n !== void 0 && n,
    a = h(),
    o = ee(),
    s;
  t[0] !== a || t[1] !== o || t[2] !== r
    ? ((s = () => {
        o({
          prefillPrompt: V({
            intl: a,
            memoryFilePath: r.memoryFilePath,
            suggestion: r,
          }),
        });
      }),
      (t[0] = a),
      (t[1] = o),
      (t[2] = r),
      (t[3] = s))
    : (s = t[3]);
  let u = s,
    d;
  t[4] !== r.description || t[5] !== r.name
    ? ((d = (0, Ce.createElement)(
        F(null, { fallbackDescription: r.description, fallbackName: r.name }),
        { className: `icon-sm` },
      )),
      (t[4] = r.description),
      (t[5] = r.name),
      (t[6] = d))
    : (d = t[6]);
  let f = d,
    p;
  t[7] === u
    ? (p = t[8])
    : ((p = (e) => {
        (e.stopPropagation(), u());
      }),
      (t[7] = u),
      (t[8] = p));
  let m;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, X.jsx)(l, {
        id: `skills.computerHistorySuggestions.createSkill`,
        defaultMessage: `Create skill`,
        description: `Button for creating a skill suggested from Computer History`,
      })),
      (t[9] = m))
    : (m = t[9]);
  let g;
  t[10] === p
    ? (g = t[11])
    : ((g = (0, X.jsx)(c, {
        color: `secondary`,
        size: `composer`,
        onClick: p,
        children: m,
      })),
      (t[10] = p),
      (t[11] = g));
  let _;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, X.jsx)(l, {
        id: `skills.computerHistorySuggestions.createSkill`,
        defaultMessage: `Create skill`,
        description: `Button for creating a skill suggested from Computer History`,
      })),
      (t[12] = _))
    : (_ = t[12]);
  let v;
  t[13] === u
    ? (v = t[14])
    : ((v = (0, X.jsx)(`div`, {
        className: `flex w-full justify-end`,
        children: (0, X.jsx)(c, {
          color: `primary`,
          size: `toolbar`,
          onClick: u,
          children: _,
        }),
      })),
      (t[13] = u),
      (t[14] = v));
  let y;
  t[15] === r.name
    ? (y = t[16])
    : ((y = (0, X.jsx)(L, { kind: `Skill`, title: r.name })),
      (t[15] = r.name),
      (t[16] = y));
  let b;
  return (
    t[17] !== i ||
    t[18] !== f ||
    t[19] !== r.description ||
    t[20] !== r.name ||
    t[21] !== g ||
    t[22] !== v ||
    t[23] !== y
      ? ((b = (0, X.jsx)(ce, {
          cardActions: g,
          cardDescription: r.description,
          cardIcon: f,
          cardTitle: r.name,
          isHighlighted: i,
          modalBody: null,
          modalDescription: r.description,
          modalFooter: v,
          modalTitle: y,
          modalTitleText: r.name,
        })),
        (t[17] = i),
        (t[18] = f),
        (t[19] = r.description),
        (t[20] = r.name),
        (t[21] = g),
        (t[22] = v),
        (t[23] = y),
        (t[24] = b))
      : (b = t[24]),
    b
  );
}
var Se, Ce, X;
function we() {
  return (we = e(() => {
    ((Se = C()), (Ce = y()), d(), H(), f(), E(), A(), fe(), R(), (X = b()));
  }))();
}
function Te(e) {
  let t = (0, Q.c)(96),
    {
      canInstallRecommendedSkills: n,
      errorMessage: r,
      installedStateAction: i,
      installedSkillGroups: a,
      installedSkills: o,
      installedSkillsForRecommendedActions: s,
      installedRecommendedSkillIds: c,
      highlightedInstalledSkillPath: u,
      highlightedRecommendedSkillId: d,
      highlightedSuggestedSkillId: f,
      hostId: p,
      installingSkillId: m,
      isLoadingInstalledSkills: g,
      isLoadingRecommendedSkills: _,
      onInstallRecommendedSkill: v,
      onInstalledRecommendedSkillUpdated: y,
      onSelectSection: b,
      onSkillsUpdated: x,
      recommendedRepoRoot: S,
      recommendedSkills: C,
      roots: w,
      selectedSectionId: T,
      suggestedSkills: E,
      searchResultsTitle: D,
      installedSection: k,
      recommendedSection: A,
    } = e,
    j = i === void 0 ? `check` : i,
    M = h(),
    P;
  if (t[0] !== c || t[1] !== s || t[2] !== C) {
    let e;
    (t[4] !== c || t[5] !== s
      ? ((e = (e) => {
          let t = c.has(e.id);
          return {
            installedSkill: t ? ae({ installedSkills: s, skill: e }) : null,
            isInstalled: t,
            skill: e,
          };
        }),
        (t[4] = c),
        (t[5] = s),
        (t[6] = e))
      : (e = t[6]),
      (P = C.map(e)),
      (t[0] = c),
      (t[1] = s),
      (t[2] = C),
      (t[3] = P));
  } else P = t[3];
  let F = P,
    ee = k != null && (a.length > 0 || o.length > 0),
    I = A != null && F.length > 0;
  if (!g && !_ && r == null && !ee && !I && E.length === 0) {
    let e;
    return (
      t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(`div`, {
            className: `flex min-h-0 flex-1 items-center justify-center py-8`,
            children: (0, $.jsx)(N, {
              title: (0, $.jsx)(l, {
                id: `skills.appsPage.empty.skills`,
                defaultMessage: `No skills found`,
                description: `Empty state title when no skills match filters on the Skills & Apps page`,
              }),
            }),
          })),
          (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  if (D != null) {
    let e;
    t[8] !== f || t[9] !== E
      ? ((e = (0, $.jsx)(De, { highlightedSuggestionId: f, suggestions: E })),
        (t[8] = f),
        (t[9] = E),
        (t[10] = e))
      : (e = t[10]);
    let i;
    t[11] !== n ||
    t[12] !== r ||
    t[13] !== u ||
    t[14] !== d ||
    t[15] !== p ||
    t[16] !== o ||
    t[17] !== j ||
    t[18] !== m ||
    t[19] !== g ||
    t[20] !== _ ||
    t[21] !== v ||
    t[22] !== y ||
    t[23] !== x ||
    t[24] !== S ||
    t[25] !== F ||
    t[26] !== w ||
    t[27] !== D
      ? ((i =
          o.length > 0 || F.length > 0
            ? (0, $.jsx)(ne, {
                count: o.length + F.length,
                id: `skills-search-results`,
                title: D,
                children: (0, $.jsxs)(`div`, {
                  className: `flex flex-col gap-3`,
                  children: [
                    o.length > 0
                      ? (0, $.jsx)(Z, {
                          hostId: p,
                          installedStateAction: j,
                          highlightedSkillPath: u,
                          isLoading: g,
                          roots: w,
                          skillEntries: o,
                          onSkillsUpdated: x,
                        })
                      : null,
                    F.length > 0
                      ? (0, $.jsx)(Pe, {
                          canInstall: n,
                          errorMessage: r,
                          highlightInstalledSkills: !1,
                          hostId: p,
                          highlightedSkillId: d,
                          entries: F,
                          installingSkillId: m,
                          isLoading: _,
                          onInstall: v,
                          onSkillsUpdated: y,
                          repoRoot: S,
                          roots: w,
                          showAll: !0,
                        })
                      : null,
                  ],
                }),
              })
            : null),
        (t[11] = n),
        (t[12] = r),
        (t[13] = u),
        (t[14] = d),
        (t[15] = p),
        (t[16] = o),
        (t[17] = j),
        (t[18] = m),
        (t[19] = g),
        (t[20] = _),
        (t[21] = v),
        (t[22] = y),
        (t[23] = x),
        (t[24] = S),
        (t[25] = F),
        (t[26] = w),
        (t[27] = D),
        (t[28] = i))
      : (i = t[28]);
    let a;
    return (
      t[29] !== e || t[30] !== i
        ? ((a = (0, $.jsxs)(`div`, {
            className: `flex flex-1 flex-col gap-8 pb-panel`,
            children: [e, i],
          })),
          (t[29] = e),
          (t[30] = i),
          (t[31] = a))
        : (a = t[31]),
      a
    );
  }
  let L, R, z, B, V;
  if (
    t[32] !== f ||
    t[33] !== p ||
    t[34] !== k ||
    t[35] !== a ||
    t[36] !== o ||
    t[37] !== j ||
    t[38] !== M ||
    t[39] !== g ||
    t[40] !== b ||
    t[41] !== x ||
    t[42] !== A ||
    t[43] !== w ||
    t[44] !== T ||
    t[45] !== E
  ) {
    let e = Be(a, A),
      n;
    if (t[51] !== a || t[52] !== T) {
      let e;
      (t[54] === T
        ? (e = t[55])
        : ((e = (e) => e.id === T), (t[54] = T), (t[55] = e)),
        (n = a.find(e)),
        (t[51] = a),
        (t[52] = T),
        (t[53] = n));
    } else n = t[53];
    ((L = n),
      (R = `flex flex-1 flex-col gap-8 pb-panel`),
      t[56] !== f || t[57] !== E
        ? ((z = (0, $.jsx)(De, { highlightedSuggestionId: f, suggestions: E })),
          (t[56] = f),
          (t[57] = E),
          (t[58] = z))
        : (z = t[58]),
      t[59] !== p ||
      t[60] !== k ||
      t[61] !== o ||
      t[62] !== j ||
      t[63] !== g ||
      t[64] !== x ||
      t[65] !== w
        ? ((B =
            k == null
              ? null
              : (0, $.jsx)(ne, {
                  id: k.id,
                  title: (0, $.jsx)(l, {
                    id: `skills.appsPage.section.installedSkillsOverview`,
                    defaultMessage: `Installed`,
                    description: `Heading for skills installed in Codex`,
                  }),
                  children: (0, $.jsx)(Z, {
                    hostId: p,
                    installedStateAction: j,
                    isLoading: g,
                    maxVisibleSkills: 6,
                    roots: w,
                    skillEntries: o,
                    onSkillsUpdated: x,
                  }),
                })),
          (t[59] = p),
          (t[60] = k),
          (t[61] = o),
          (t[62] = j),
          (t[63] = g),
          (t[64] = x),
          (t[65] = w),
          (t[66] = B))
        : (B = t[66]),
      (V =
        e.length > 0 && T != null
          ? (0, $.jsx)(O, {
              className: `mb-2`,
              variant: `browse`,
              scrollable: !0,
              ariaLabel: M.formatMessage({
                id: `skills.appsPage.skillDirectoryTabs.ariaLabel`,
                defaultMessage: `Skill directory`,
                description: `Accessible label for skill sections on the Skills page`,
              }),
              tabs: e.map(Ee),
              selectedKey: T,
              onSelect: b,
            })
          : null),
      (t[32] = f),
      (t[33] = p),
      (t[34] = k),
      (t[35] = a),
      (t[36] = o),
      (t[37] = j),
      (t[38] = M),
      (t[39] = g),
      (t[40] = b),
      (t[41] = x),
      (t[42] = A),
      (t[43] = w),
      (t[44] = T),
      (t[45] = E),
      (t[46] = L),
      (t[47] = R),
      (t[48] = z),
      (t[49] = B),
      (t[50] = V));
  } else ((L = t[46]), (R = t[47]), (z = t[48]), (B = t[49]), (V = t[50]));
  let H;
  t[67] !== u ||
  t[68] !== p ||
  t[69] !== j ||
  t[70] !== g ||
  t[71] !== x ||
  t[72] !== w ||
  t[73] !== L
    ? ((H =
        L == null
          ? null
          : (0, $.jsx)(Z, {
              hostId: p,
              installedStateAction: j,
              highlightedSkillPath: u,
              isLoading: g,
              maxVisibleSkills: 6,
              onSkillsUpdated: x,
              roots: w,
              skillEntries: L.skillEntries,
            })),
      (t[67] = u),
      (t[68] = p),
      (t[69] = j),
      (t[70] = g),
      (t[71] = x),
      (t[72] = w),
      (t[73] = L),
      (t[74] = H))
    : (H = t[74]);
  let U;
  t[75] !== n ||
  t[76] !== r ||
  t[77] !== d ||
  t[78] !== p ||
  t[79] !== m ||
  t[80] !== _ ||
  t[81] !== v ||
  t[82] !== y ||
  t[83] !== S ||
  t[84] !== A?.id ||
  t[85] !== F ||
  t[86] !== w ||
  t[87] !== T
    ? ((U =
        A?.id === T
          ? (0, $.jsx)(Pe, {
              canInstall: n,
              errorMessage: r,
              highlightInstalledSkills: !0,
              hostId: p,
              highlightedSkillId: d,
              entries: F,
              installingSkillId: m,
              isLoading: _,
              onInstall: v,
              onSkillsUpdated: y,
              repoRoot: S,
              roots: w,
            })
          : null),
      (t[75] = n),
      (t[76] = r),
      (t[77] = d),
      (t[78] = p),
      (t[79] = m),
      (t[80] = _),
      (t[81] = v),
      (t[82] = y),
      (t[83] = S),
      (t[84] = A?.id),
      (t[85] = F),
      (t[86] = w),
      (t[87] = T),
      (t[88] = U))
    : (U = t[88]);
  let W;
  return (
    t[89] !== R ||
    t[90] !== z ||
    t[91] !== B ||
    t[92] !== V ||
    t[93] !== H ||
    t[94] !== U
      ? ((W = (0, $.jsxs)(`div`, { className: R, children: [z, B, V, H, U] })),
        (t[89] = R),
        (t[90] = z),
        (t[91] = B),
        (t[92] = V),
        (t[93] = H),
        (t[94] = U),
        (t[95] = W))
      : (W = t[95]),
    W
  );
}
function Ee(e) {
  let { id: t, label: n } = e;
  return { key: t, name: n };
}
function De(e) {
  let t = (0, Q.c)(24),
    { highlightedSuggestionId: n, suggestions: r } = e,
    { unreadSkillsSuggestions: i } = w(W),
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = () => new Set(i.map(Oe))), (t[0] = i), (t[1] = a));
  let [o] = (0, Ve.useState)(a);
  if (r.length === 0) return null;
  let s;
  if (t[2] !== o || t[3] !== r || t[4] !== i) {
    let e;
    (t[6] !== o || t[7] !== i
      ? ((e = (e) => {
          let { id: t } = e;
          return o.has(t) || i.some((e) => e.id === t);
        }),
        (t[6] = o),
        (t[7] = i),
        (t[8] = e))
      : (e = t[8]),
      (s = r.some(e)),
      (t[2] = o),
      (t[3] = r),
      (t[4] = i),
      (t[5] = s));
  } else s = t[5];
  let c = s,
    u;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, $.jsx)(l, {
        id: `skills.computerHistorySuggestions.sectionTitle`,
        defaultMessage: `Based on your Computer History`,
        description: `Heading for personalized skills suggested from the user's Computer History`,
      })),
      (t[9] = u))
    : (u = t[9]);
  let d;
  t[10] === c
    ? (d = t[11])
    : ((d = c
        ? (0, $.jsx)(`span`, {
            "aria-hidden": !0,
            className: `ms-0.5 size-1.5 shrink-0 rounded-full bg-text-info`,
          })
        : null),
      (t[10] = c),
      (t[11] = d));
  let f;
  t[12] === d
    ? (f = t[13])
    : ((f = (0, $.jsxs)($.Fragment, { children: [u, d] })),
      (t[12] = d),
      (t[13] = f));
  let p;
  if (t[14] !== n || t[15] !== r) {
    let e;
    (t[17] === n
      ? (e = t[18])
      : ((e = (e) =>
          (0, $.jsx)(xe, { isHighlighted: e.id === n, suggestion: e }, e.id)),
        (t[17] = n),
        (t[18] = e)),
      (p = r.map(e)),
      (t[14] = n),
      (t[15] = r),
      (t[16] = p));
  } else p = t[16];
  let m;
  t[19] === p
    ? (m = t[20])
    : ((m = (0, $.jsx)(G, { children: p })), (t[19] = p), (t[20] = m));
  let h;
  return (
    t[21] !== f || t[22] !== m
      ? ((h = (0, $.jsx)(ne, {
          id: `computer-history-suggested-skills`,
          title: f,
          children: m,
        })),
        (t[21] = f),
        (t[22] = m),
        (t[23] = h))
      : (h = t[23]),
    h
  );
}
function Oe(e) {
  let { id: t } = e;
  return t;
}
function Z(e) {
  let t = (0, Q.c)(36),
    {
      gap: n,
      hostId: r,
      highlightedSkillPath: i,
      installedStateAction: a,
      isLoading: o,
      isSingleColumn: s,
      maxVisibleSkills: c,
      roots: u,
      skillEntries: d,
      useCompactEmptyState: f,
      onSkillsUpdated: p,
    } = e,
    m = a === void 0 ? `check` : a,
    h = s !== void 0 && s,
    g = f !== void 0 && f;
  if (o) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(`div`, {
            className: `flex min-h-0 flex-1 items-center justify-center py-8`,
            children: (0, $.jsx)(I, {
              children: (0, $.jsx)(l, {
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
  if (d.length === 0) {
    let e;
    return (
      t[1] === g
        ? (e = t[2])
        : ((e = (0, $.jsx)(`div`, {
            className: `flex min-h-0 flex-1 items-center justify-center py-8`,
            children: g
              ? (0, $.jsx)(`div`, {
                  className: `text-sm text-secondary`,
                  children: (0, $.jsx)(l, {
                    id: `skills.appsPage.empty.skills`,
                    defaultMessage: `No skills found`,
                    description: `Empty state title when no skills match filters on the Skills & Apps page`,
                  }),
                })
              : (0, $.jsx)(N, {
                  title: (0, $.jsx)(l, {
                    id: `skills.appsPage.empty.skills`,
                    defaultMessage: `No skills found`,
                    description: `Empty state title when no skills match filters on the Skills & Apps page`,
                  }),
                }),
          })),
          (t[1] = g),
          (t[2] = e)),
      e
    );
  }
  if (c == null) {
    let e = n ?? `default`,
      a;
    return (
      t[3] !== i ||
      t[4] !== r ||
      t[5] !== m ||
      t[6] !== h ||
      t[7] !== p ||
      t[8] !== u ||
      t[9] !== d ||
      t[10] !== e
        ? ((a = (0, $.jsx)(je, {
            gap: e,
            hostId: r,
            highlightedSkillPath: i,
            installedStateAction: m,
            isSingleColumn: h,
            roots: u,
            skillEntries: d,
            onSkillsUpdated: p,
          })),
          (t[3] = i),
          (t[4] = r),
          (t[5] = m),
          (t[6] = h),
          (t[7] = p),
          (t[8] = u),
          (t[9] = d),
          (t[10] = e),
          (t[11] = a))
        : (a = t[11]),
      a
    );
  }
  let _;
  t[12] !== c || t[13] !== d.length
    ? ((_ = ze({ itemCount: d.length, visibleItemLimit: c })),
      (t[12] = c),
      (t[13] = d.length),
      (t[14] = _))
    : (_ = t[14]);
  let v = _;
  if (v == null) {
    let e = n ?? `default`,
      a;
    return (
      t[15] !== i ||
      t[16] !== r ||
      t[17] !== m ||
      t[18] !== h ||
      t[19] !== p ||
      t[20] !== u ||
      t[21] !== d ||
      t[22] !== e
        ? ((a = (0, $.jsx)(je, {
            gap: e,
            hostId: r,
            highlightedSkillPath: i,
            installedStateAction: m,
            isSingleColumn: h,
            roots: u,
            skillEntries: d,
            onSkillsUpdated: p,
          })),
          (t[15] = i),
          (t[16] = r),
          (t[17] = m),
          (t[18] = h),
          (t[19] = p),
          (t[20] = u),
          (t[21] = d),
          (t[22] = e),
          (t[23] = a))
        : (a = t[23]),
      a
    );
  }
  let y;
  t[24] !== n ||
  t[25] !== i ||
  t[26] !== r ||
  t[27] !== m ||
  t[28] !== h ||
  t[29] !== p ||
  t[30] !== u
    ? ((y = (e) =>
        (0, $.jsx)(je, {
          gap: n ?? `compact`,
          hostId: r,
          highlightedSkillPath: i,
          installedStateAction: m,
          isSingleColumn: h,
          roots: u,
          skillEntries: e,
          onSkillsUpdated: p,
        })),
      (t[24] = n),
      (t[25] = i),
      (t[26] = r),
      (t[27] = m),
      (t[28] = h),
      (t[29] = p),
      (t[30] = u),
      (t[31] = y))
    : (y = t[31]);
  let b;
  return (
    t[32] !== d || t[33] !== y || t[34] !== v
      ? ((b = (0, $.jsx)(le, {
          items: d,
          visibleItemLimit: v,
          renderExpandRow: ke,
          children: y,
        })),
        (t[32] = d),
        (t[33] = y),
        (t[34] = v),
        (t[35] = b))
      : (b = t[35]),
    b
  );
}
function ke(e) {
  let { hiddenItems: t, isExpanded: n, onToggle: r } = e;
  return (0, $.jsx)(Re, { isExpanded: n, skillNames: t.map(Ae), onClick: r });
}
function Ae(e) {
  let { skill: t } = e;
  return n(t);
}
function je(e) {
  let t = (0, Q.c)(17),
    {
      gap: n,
      hostId: r,
      highlightedSkillPath: i,
      installedStateAction: a,
      isSingleColumn: o,
      roots: s,
      skillEntries: c,
      onSkillsUpdated: l,
    } = e,
    u = n === void 0 ? `default` : n,
    d;
  if (
    t[0] !== i ||
    t[1] !== r ||
    t[2] !== a ||
    t[3] !== l ||
    t[4] !== s ||
    t[5] !== c
  ) {
    let e;
    (t[7] !== i || t[8] !== r || t[9] !== a || t[10] !== l || t[11] !== s
      ? ((e = (e) => {
          let { skill: t } = e;
          return (0, $.jsx)(
            Me,
            {
              installedStateAction: a,
              hostId: r,
              isHighlighted: i === t.path,
              onSkillsUpdated: l,
              roots: s,
              skill: t,
            },
            t.path,
          );
        }),
        (t[7] = i),
        (t[8] = r),
        (t[9] = a),
        (t[10] = l),
        (t[11] = s),
        (t[12] = e))
      : (e = t[12]),
      (d = c.map(e)),
      (t[0] = i),
      (t[1] = r),
      (t[2] = a),
      (t[3] = l),
      (t[4] = s),
      (t[5] = c),
      (t[6] = d));
  } else d = t[6];
  let f;
  return (
    t[13] !== u || t[14] !== o || t[15] !== d
      ? ((f = (0, $.jsx)(G, { gap: u, isSingleColumn: o, children: d })),
        (t[13] = u),
        (t[14] = o),
        (t[15] = d),
        (t[16] = f))
      : (f = t[16]),
    f
  );
}
function Me(e) {
  let t = (0, Q.c)(20),
    {
      hostId: r,
      installedStateAction: i,
      isHighlighted: a,
      onSkillsUpdated: o,
      roots: s,
      skill: c,
    } = e,
    l = h(),
    u;
  t[0] !== i || t[1] !== l || t[2] !== s || t[3] !== c
    ? ((u = i === `toggle` ? z({ skill: c, roots: s, intl: l }) : void 0),
      (t[0] = i),
      (t[1] = l),
      (t[2] = s),
      (t[3] = c),
      (t[4] = u))
    : (u = t[4]);
  let d = u,
    f;
  t[5] === i
    ? (f = t[6])
    : ((f = i === `toggle` ? (0, $.jsx)(Ne, {}) : void 0),
      (t[5] = i),
      (t[6] = f));
  let p = i !== `toggle`,
    m;
  t[7] === c ? (m = t[8]) : ((m = n(c)), (t[7] = c), (t[8] = m));
  let g;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = []), (t[9] = g))
    : (g = t[9]);
  let _;
  return (
    t[10] !== d ||
    t[11] !== r ||
    t[12] !== i ||
    t[13] !== a ||
    t[14] !== o ||
    t[15] !== c ||
    t[16] !== f ||
    t[17] !== p ||
    t[18] !== m
      ? ((_ = (0, $.jsx)(he, {
          cardIcon: f,
          cardIconContainer: p,
          actionLabel: d,
          displayName: m,
          hostId: r,
          installedStateAction: i,
          isHighlighted: a,
          onSkillsUpdated: o,
          scopeBadges: g,
          skill: c,
        })),
        (t[10] = d),
        (t[11] = r),
        (t[12] = i),
        (t[13] = a),
        (t[14] = o),
        (t[15] = c),
        (t[16] = f),
        (t[17] = p),
        (t[18] = m),
        (t[19] = _))
      : (_ = t[19]),
    _
  );
}
function Ne() {
  let e = (0, Q.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(`span`, {
          className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-default text-secondary`,
          children: (0, $.jsx)(o, { className: `icon-sm` }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Pe(e) {
  let t = (0, Q.c)(17),
    {
      canInstall: n,
      entries: r,
      errorMessage: i,
      highlightInstalledSkills: a,
      hostId: o,
      highlightedSkillId: s,
      installingSkillId: c,
      isLoading: u,
      onInstall: d,
      onSkillsUpdated: f,
      repoRoot: p,
      roots: m,
      showAll: h,
    } = e,
    g = h !== void 0 && h;
  if (u) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(`div`, {
            className: `flex min-h-0 flex-1 items-center justify-center py-8`,
            children: (0, $.jsx)(I, {
              children: (0, $.jsx)(l, {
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
  if (i) {
    let e;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(l, {
          id: `skills.recommended.error`,
          defaultMessage: `Unable to load recommended skills`,
          description: `Error title when recommended skills fail to load`,
        })),
        (t[1] = e))
      : (e = t[1]);
    let n;
    return (
      t[2] === i
        ? (n = t[3])
        : ((n = (0, $.jsx)(`div`, {
            className: `flex min-h-0 flex-1 items-center justify-center py-8`,
            children: (0, $.jsx)(N, { title: e, description: i }),
          })),
          (t[2] = i),
          (t[3] = n)),
      n
    );
  }
  if (r.length === 0) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(`div`, {
            className: `flex min-h-0 flex-1 items-center justify-center py-8`,
            children: (0, $.jsx)(N, {
              title: (0, $.jsx)(l, {
                id: `skills.appsPage.empty.skills`,
                defaultMessage: `No skills found`,
                description: `Empty state title when no skills match filters on the Skills & Apps page`,
              }),
            }),
          })),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  let _;
  return (
    t[5] !== n ||
    t[6] !== r ||
    t[7] !== a ||
    t[8] !== s ||
    t[9] !== o ||
    t[10] !== c ||
    t[11] !== d ||
    t[12] !== f ||
    t[13] !== p ||
    t[14] !== m ||
    t[15] !== g
      ? ((_ = (0, $.jsx)($.Fragment, {
          children: g
            ? (0, $.jsx)(Le, {
                canInstall: n,
                entries: r,
                highlightInstalledSkills: a,
                hostId: o,
                highlightedSkillId: s,
                installingSkillId: c,
                onInstall: d,
                onSkillsUpdated: f,
                repoRoot: p,
                roots: m,
              })
            : (0, $.jsx)(le, {
                items: r,
                visibleItemLimit:
                  ze({ itemCount: r.length, visibleItemLimit: 6 }) ?? r.length,
                renderExpandRow: Fe,
                children: (e) =>
                  (0, $.jsx)(Le, {
                    canInstall: n,
                    entries: e,
                    highlightInstalledSkills: a,
                    hostId: o,
                    highlightedSkillId: s,
                    installingSkillId: c,
                    onInstall: d,
                    onSkillsUpdated: f,
                    repoRoot: p,
                    roots: m,
                  }),
              }),
        })),
        (t[5] = n),
        (t[6] = r),
        (t[7] = a),
        (t[8] = s),
        (t[9] = o),
        (t[10] = c),
        (t[11] = d),
        (t[12] = f),
        (t[13] = p),
        (t[14] = m),
        (t[15] = g),
        (t[16] = _))
      : (_ = t[16]),
    _
  );
}
function Fe(e) {
  let { hiddenItems: t, isExpanded: n, onToggle: r } = e;
  return (0, $.jsx)(Re, { isExpanded: n, skillNames: t.map(Ie), onClick: r });
}
function Ie(e) {
  let { skill: t } = e;
  return t.name;
}
function Le(e) {
  let t = (0, Q.c)(23),
    {
      canInstall: n,
      entries: r,
      highlightInstalledSkills: i,
      hostId: a,
      highlightedSkillId: o,
      installingSkillId: s,
      onInstall: c,
      onSkillsUpdated: l,
      repoRoot: u,
      roots: d,
    } = e,
    f;
  if (
    t[0] !== n ||
    t[1] !== r ||
    t[2] !== i ||
    t[3] !== o ||
    t[4] !== a ||
    t[5] !== s ||
    t[6] !== c ||
    t[7] !== l ||
    t[8] !== u ||
    t[9] !== d
  ) {
    let e;
    (t[11] !== n ||
    t[12] !== i ||
    t[13] !== o ||
    t[14] !== a ||
    t[15] !== s ||
    t[16] !== c ||
    t[17] !== l ||
    t[18] !== u ||
    t[19] !== d
      ? ((e = (e) => {
          let { installedSkill: t, isInstalled: r, skill: f } = e;
          return t == null
            ? (0, $.jsx)(
                ge,
                {
                  canInstall: n,
                  hostId: a,
                  isHighlighted: r || o === f.id,
                  isInstalled: r,
                  isInstalling: s === f.id,
                  onInstall: c,
                  repoRoot: u,
                  skill: f,
                },
                f.id,
              )
            : (0, $.jsx)(
                Me,
                {
                  hostId: a,
                  installedStateAction: `menu`,
                  isHighlighted: i || o === f.id,
                  onSkillsUpdated: (e) => {
                    e && l();
                  },
                  roots: d,
                  skill: t,
                },
                f.id,
              );
        }),
        (t[11] = n),
        (t[12] = i),
        (t[13] = o),
        (t[14] = a),
        (t[15] = s),
        (t[16] = c),
        (t[17] = l),
        (t[18] = u),
        (t[19] = d),
        (t[20] = e))
      : (e = t[20]),
      (f = r.map(e)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = o),
      (t[4] = a),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d),
      (t[10] = f));
  } else f = t[10];
  let p;
  return (
    t[21] === f
      ? (p = t[22])
      : ((p = (0, $.jsx)(G, { gap: `compact`, children: f })),
        (t[21] = f),
        (t[22] = p)),
    p
  );
}
function Re(e) {
  let t = (0, Q.c)(9),
    { isExpanded: n, skillNames: r, onClick: i } = e,
    a;
  t[0] === r
    ? (a = t[1])
    : ((a = r.slice(0, 2).join(`, `)), (t[0] = r), (t[1] = a));
  let o = Math.max(r.length - 2, 0),
    s;
  t[2] !== a || t[3] !== o
    ? ((s = (0, $.jsx)(l, {
        id: `skills.appsPage.section.seeAllSkillsDescription`,
        defaultMessage: `See {skillNames}{remainingCount, plural, =0 {} one {, and # more} other {, and # more}}`,
        description: `Label for the row that expands a skill section, previewing the next skills and the number of additional skills`,
        values: { skillNames: a, remainingCount: o },
      })),
      (t[2] = a),
      (t[3] = o),
      (t[4] = s))
    : (s = t[4]);
  let c;
  return (
    t[5] !== n || t[6] !== i || t[7] !== s
      ? ((c = (0, $.jsx)(me, { isExpanded: n, onClick: i, children: s })),
        (t[5] = n),
        (t[6] = i),
        (t[7] = s),
        (t[8] = c))
      : (c = t[8]),
    c
  );
}
function ze({ itemCount: e, visibleItemLimit: t }) {
  return e - t >= 3 ? t : void 0;
}
function Be(e, t) {
  let n = [];
  for (let t of e) n.push({ id: t.id, label: t.title });
  return (t != null && n.push({ id: t.id, label: t.title }), n);
}
var Q, Ve, $;
function He() {
  return (He = e(() => {
    ((Q = C()),
      x(),
      (Ve = y()),
      d(),
      U(),
      D(),
      re(),
      k(),
      v(),
      M(),
      B(),
      be(),
      de(),
      u(),
      te(),
      we(),
      ue(),
      ie(),
      ($ = b()));
  }))();
}
export { be as a, ge as i, Te as n, He as r, Z as t };
//# sourceMappingURL=skills-tab-content-bcb03a7106c0.js.map
