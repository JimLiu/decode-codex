import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $G as n,
  COt as r,
  DOt as i,
  Dqt as a,
  EOt as o,
  GJt as s,
  Gjt as c,
  KJt as l,
  KNt as u,
  KTt as d,
  Nin as f,
  OOt as p,
  Oin as m,
  QG as h,
  SOt as g,
  UPt as _,
  UTt as v,
  Wjt as y,
  XNt as b,
  YPt as x,
  ZNt as S,
  _7t as C,
  _Yt as w,
  cfn as T,
  eln as E,
  f7t as D,
  gYt as O,
  jOt as k,
  kOt as A,
  l$t as ee,
  m7t as te,
  sfn as j,
} from "./app-shared-122c56612a72.js";
import {
  _bn as M,
  obn as N,
  tbn as P,
  vbn as F,
  ybn as I,
} from "./app-initial-69cd8dbddec5.js";
import { C as L, c as R, r as z } from "./plugin-origin-badge-d20a5758e732.js";
import {
  n as B,
  r as V,
  t as H,
} from "./recommended-skill-statsig-overrides-f378fd5e9ef9.js";
function U(e) {
  let t = (0, G.c)(29),
    { hostId: n, loadOnMount: a } = e,
    o = a === void 0 || a,
    s = w(),
    c = V(),
    l;
  t[0] === n
    ? (l = t[1])
    : ((l = r(`recommended-skills`, { hostId: n, refresh: !1 })),
      (t[0] = n),
      (t[1] = l));
  let u = l,
    d;
  t[2] === n
    ? (d = t[3])
    : ((d = { hostId: n, refresh: !1 }), (t[2] = n), (t[3] = d));
  let f;
  t[4] === o
    ? (f = t[5])
    : ((f = { enabled: o, staleTime: y.FIVE_MINUTES }), (t[4] = o), (t[5] = f));
  let m;
  t[6] !== d || t[7] !== f
    ? ((m = { params: d, queryConfig: f }), (t[6] = d), (t[7] = f), (t[8] = m))
    : (m = t[8]);
  let h = i(`recommended-skills`, m),
    _ = h.data?.error ?? (h.error ? (h.error.message ?? h.error) : null),
    v = p(`install-recommended-skill`),
    b;
  t[9] !== n || t[10] !== s || t[11] !== u
    ? ((b = async () => {
        let e = await g(`recommended-skills`, {
          params: { hostId: n, refresh: !0 },
        });
        s.setQueryData(u, e);
      }),
      (t[9] = n),
      (t[10] = s),
      (t[11] = u),
      (t[12] = b))
    : (b = t[12]);
  let x = b,
    S = W,
    C;
  t[13] !== n || t[14] !== h.data?.skills || t[15] !== s || t[16] !== u
    ? ((C = async (e) => {
        let t = S(h.data?.skills ?? [], e);
        if (t) return t;
        let r = await g(`recommended-skills`, {
          params: { hostId: n, refresh: !1 },
        });
        return (s.setQueryData(u, r), S(r.skills, e));
      }),
      (t[13] = n),
      (t[14] = h.data?.skills),
      (t[15] = s),
      (t[16] = u),
      (t[17] = C))
    : (C = t[17]);
  let T = C,
    E;
  t[18] !== n || t[19] !== v || t[20] !== c
    ? ((E = async (e) => {
        let { skill: t, installRoot: r } = e,
          i = r === void 0 ? null : r;
        return v.mutateAsync({
          hostId: n,
          skillId: t.id,
          repoPath: t.repoPath,
          installRoot: i,
          skillStatsigOverride: H(c, t.id),
        });
      }),
      (t[18] = n),
      (t[19] = v),
      (t[20] = c),
      (t[21] = E))
    : (E = t[21]);
  let D = E,
    O;
  return (
    t[22] !== T ||
    t[23] !== _ ||
    t[24] !== D ||
    t[25] !== h.data ||
    t[26] !== h.isLoading ||
    t[27] !== x
      ? ((O = {
          data: h.data,
          errorMessage: _,
          isLoading: h.isLoading,
          refresh: x,
          ensureSkillByName: T,
          installSkill: D,
        }),
        (t[22] = T),
        (t[23] = _),
        (t[24] = D),
        (t[25] = h.data),
        (t[26] = h.isLoading),
        (t[27] = x),
        (t[28] = O))
      : (O = t[28]),
    O
  );
}
function W(e, t) {
  let n = t.toLowerCase();
  return (
    e.find((e) => {
      let t = e.name.toLowerCase(),
        r = e.id.toLowerCase();
      return t === n || r === n;
    }) ?? null
  );
}
var G;
function K() {
  return (K = e(() => {
    ((G = j()), O(), c(), o(), B());
  }))();
}
function q(e) {
  let t = (0, Y.c)(6),
    r = n(e === void 0 ? a : e),
    i = r != null,
    o;
  t[0] === r
    ? (o = t[1])
    : ((o = r == null ? null : X.default.join(r, `vendor_imports`, `skills`)),
      (t[0] = r),
      (t[1] = o));
  let s = r == null ? null : `${r}/skills/.system/skill-creator/SKILL.md`,
    c;
  return (
    t[2] !== i || t[3] !== o || t[4] !== s
      ? ((c = {
          canInstallRecommendedSkills: i,
          defaultRecommendedRepoRoot: o,
          skillCreatorPath: s,
        }),
        (t[2] = i),
        (t[3] = o),
        (t[4] = s),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
function ne(e) {
  let t = (0, Y.c)(28),
    n = e === void 0 ? a : e,
    r = k(),
    [, i] = S(`skills_refresh_nonce`),
    o;
  t[0] === n ? (o = t[1]) : ((o = { hostId: n }), (t[0] = n), (t[1] = o));
  let s = C(d, o),
    c;
  t[2] === s.data?.roots
    ? (c = t[3])
    : ((c = s.data?.roots ?? []), (t[2] = s.data?.roots), (t[3] = c));
  let l = c,
    { skills: u, isFetching: f, isLoading: p, forceReload: m } = I(l, n),
    h;
  t[4] === m
    ? (h = t[5])
    : ((h = async () => {
        await m();
      }),
      (t[4] = m),
      (t[5] = h));
  let g = h,
    _,
    v,
    y,
    b;
  if (t[6] !== g || t[7] !== u) {
    _ = P(u);
    let e;
    (t[12] === u ? (e = t[13]) : ((e = L(u)), (t[12] = u), (t[13] = e)),
      (v = e),
      (y = g),
      (b = z(_)),
      (t[6] = g),
      (t[7] = u),
      (t[8] = _),
      (t[9] = v),
      (t[10] = y),
      (t[11] = b));
  } else ((_ = t[8]), (v = t[9]), (y = t[10]), (b = t[11]));
  let x = s.isFetching || f,
    w = s.isLoading || p,
    T;
  t[14] !== g || t[15] !== r || t[16] !== i
    ? ((T = () => {
        J({
          forceReload: g,
          invalidateQueriesAndBroadcast: r,
          setSkillsRefreshNonce: i,
        });
      }),
      (t[14] = g),
      (t[15] = r),
      (t[16] = i),
      (t[17] = T))
    : (T = t[17]);
  let E;
  return (
    t[18] !== _ ||
    t[19] !== u ||
    t[20] !== v ||
    t[21] !== y ||
    t[22] !== b ||
    t[23] !== x ||
    t[24] !== w ||
    t[25] !== T ||
    t[26] !== l
      ? ((E = {
          forceReloadSkills: y,
          installedSkillMatchKeys: b,
          installedSkillMetadata: u,
          isFetching: x,
          isLoading: w,
          markSkillsUpdated: T,
          skills: _,
          standaloneInstalledSkills: v,
          workspaceRoots: l,
        }),
        (t[18] = _),
        (t[19] = u),
        (t[20] = v),
        (t[21] = y),
        (t[22] = b),
        (t[23] = x),
        (t[24] = w),
        (t[25] = T),
        (t[26] = l),
        (t[27] = E))
      : (E = t[27]),
    E
  );
}
function re(e, t, n) {
  let r = (0, Y.c)(15),
    i;
  r[0] !== t || r[1] !== n
    ? ((i = { hostId: t, loadOnMount: n }), (r[0] = t), (r[1] = n), (r[2] = i))
    : (i = r[2]);
  let { data: a, errorMessage: o, isLoading: s, refresh: c } = U(i),
    l = n ? o : null,
    u = n && s,
    d;
  r[3] !== n || r[4] !== c
    ? ((d = async () => {
        n && (await c());
      }),
      (r[3] = n),
      (r[4] = c),
      (r[5] = d))
    : (d = r[5]);
  let f = n ? (a?.repoRoot ?? e) : null,
    p;
  r[6] !== a?.skills || r[7] !== n
    ? ((p = n ? (a?.skills ?? []) : []),
      (r[6] = a?.skills),
      (r[7] = n),
      (r[8] = p))
    : (p = r[8]);
  let m;
  return (
    r[9] !== l || r[10] !== u || r[11] !== d || r[12] !== f || r[13] !== p
      ? ((m = {
          errorMessage: l,
          isLoading: u,
          refresh: d,
          repoRoot: f,
          skills: p,
        }),
        (r[9] = l),
        (r[10] = u),
        (r[11] = d),
        (r[12] = f),
        (r[13] = p),
        (r[14] = m))
      : (m = r[14]),
    m
  );
}
function ie(e) {
  let t = (0, Y.c)(21),
    { forceReloadSkills: i, hostId: a, onInstalled: o } = e,
    c = te(s),
    l = k(),
    [, u] = S(`skills_refresh_nonce`),
    d = n(a) != null,
    m = V(),
    [h, g] = (0, Z.useState)(null),
    _;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = Symbol()), (t[0] = _))
    : (_ = t[0]);
  let v = (0, Z.useRef)(_),
    y;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = {}), (t[1] = y))
    : (y = t[1]);
  let [b, C] = (0, Z.useState)(y),
    w = p(`install-recommended-skill`),
    T;
  t[2] === a
    ? (T = t[3])
    : ((T = () => {
        ((v.current = Symbol()), g(null), C((e) => ({ ...e, [a]: [] })));
      }),
      (t[2] = a),
      (t[3] = T));
  let E;
  t[4] !== d ||
  t[5] !== i ||
  t[6] !== a ||
  t[7] !== w ||
  t[8] !== l ||
  t[9] !== o ||
  t[10] !== m ||
  t[11] !== c ||
  t[12] !== u
    ? ((E = (e, t) => {
        if (!d) return;
        let n = v.current;
        (g(e.id),
          w.mutate(
            {
              hostId: a,
              skillId: e.id,
              repoPath: e.repoPath,
              installRoot: t,
              skillStatsigOverride: H(m, e.id),
            },
            {
              onSuccess: (t, a) => {
                t.success &&
                  v.current === n &&
                  (C((e) => {
                    let t = e[a.hostId];
                    return t?.includes(a.skillId)
                      ? e
                      : { ...e, [a.hostId]: [...(t ?? []), a.skillId] };
                  }),
                  l(r(`recommended-skills`)),
                  J({
                    forceReload: i,
                    invalidateQueriesAndBroadcast: l,
                    setSkillsRefreshNonce: u,
                  }),
                  o?.(),
                  c.get(x).success(
                    (0, Q.jsx)(f, {
                      id: `skills.recommended.installSuccess`,
                      defaultMessage: `{skillName} skill installed`,
                      description: `Toast shown after successfully installing a recommended skill`,
                      values: {
                        skillName: (0, Q.jsx)(`span`, {
                          className: `font-medium`,
                          children: e.name,
                        }),
                      },
                    }),
                  ));
              },
              onSettled: () => {
                v.current === n && g((t) => (t === e.id ? null : t));
              },
            },
          ));
      }),
      (t[4] = d),
      (t[5] = i),
      (t[6] = a),
      (t[7] = w),
      (t[8] = l),
      (t[9] = o),
      (t[10] = m),
      (t[11] = c),
      (t[12] = u),
      (t[13] = E))
    : (E = t[13]);
  let D = b[a],
    O;
  t[14] === D ? (O = t[15]) : ((O = new Set(D)), (t[14] = D), (t[15] = O));
  let A;
  return (
    t[16] !== h || t[17] !== T || t[18] !== E || t[19] !== O
      ? ((A = {
          clearInstalledRecommendedSkills: T,
          installRecommendedSkill: E,
          installedRecommendedSkillIds: O,
          installingSkillId: h,
        }),
        (t[16] = h),
        (t[17] = T),
        (t[18] = E),
        (t[19] = O),
        (t[20] = A))
      : (A = t[20]),
    A
  );
}
function J({
  forceReload: e,
  invalidateQueriesAndBroadcast: t,
  setSkillsRefreshNonce: n,
}) {
  (t(M), e(), n((e) => (e ?? 0) + 1));
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = j()),
      D(),
      (X = t(ee(), 1)),
      (Z = T()),
      m(),
      _(),
      h(),
      A(),
      l(),
      v(),
      u(),
      b(),
      o(),
      R(),
      N(),
      B(),
      K(),
      F(),
      (Q = E()));
  }))();
}
export { q as a, re as i, ie as n, ne as r, $ as t };
//# sourceMappingURL=use-skills-page-data-1c13d72855c5.js.map
