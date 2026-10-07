import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  SG as i,
  YH as a,
  _7t as o,
  bE as s,
  bR as c,
  cfn as l,
  dR as ee,
  eU as te,
  eln as u,
  f7t as d,
  m7t as f,
  sfn as p,
  xE as ne,
  xG as m,
  y7t as h,
} from "./app-shared-122c56612a72.js";
import {
  $In as g,
  A1t as _,
  CS as re,
  Cbt as ie,
  F2t as v,
  HIn as ae,
  M1t as y,
  P2t as oe,
  Sbt as b,
  iIn as se,
  j1t as x,
  k1t as ce,
  oIn as S,
  wbt as C,
  xS as w,
} from "./app-initial-69cd8dbddec5.js";
import { Hr as le, Ur as T } from "./app-primary-1a9a7a89414a.js";
import { i as E, t as ue } from "./hosted-template-catalog-f7b775a076c7.js";
import {
  a as de,
  i as D,
  o as O,
  r as fe,
  s as pe,
} from "./policy-7a95f76d2f92.js";
import {
  a as k,
  c as me,
  d as he,
  n as A,
  s as ge,
  u as _e,
} from "./state-e2a682c3e7b0.js";
import { n as j, r as M, t as N } from "./composer-state-214f6f6fb645.js";
import { n as P, r as F } from "./mention-appearance-a51ed1c5c12e.js";
import { i as I, n as L, r as R, t as ve } from "./skill-icon-7e9e3531369e.js";
function z(e, t, n) {
  if (e.isDestroyed) return;
  let r = e.state.tr;
  (e.state.doc.descendants((e, i) => {
    if (
      e.type.name !== `browserSkillMention` ||
      typeof e.attrs.path != `string`
    )
      return;
    let a = y(e.attrs.path);
    if (
      a == null ||
      a.accountId !== t.accountId ||
      a.userId !== (t.userId ?? null)
    )
      return;
    let o = n.get(a.id);
    o == null ||
      (e.attrs.displayName === o.displayName &&
        e.attrs.skillIcon === o.skillIcon) ||
      r.setNodeMarkup(i, void 0, { ...e.attrs, ...o });
  }),
    r.docChanged && e.dispatch(r.setMeta(`addToHistory`, !1)));
}
function B() {
  return (B = e(() => {
    x();
  }))();
}
function V(e) {
  let n = (0, U.c)(58),
    { surface: a } = e,
    s = f(ae),
    c = r(),
    l = ie(),
    u = ne(),
    d = h(ge),
    p = h(me),
    m = h(M),
    g = h(he),
    _ = h(k),
    v = h(N),
    b = C(l, be, `document`),
    x;
  n[0] === v ? (x = n[1]) : ((x = { hostId: v }), (n[0] = v), (n[1] = x));
  let S = i(x) && b.length > 0,
    w;
  n[2] !== v || n[3] !== S
    ? ((w = { hostId: v, roots: void 0, enabled: S }),
      (n[2] = v),
      (n[3] = S),
      (n[4] = w))
    : (w = n[4]);
  let { data: T } = te(w),
    E,
    O;
  (n[5] !== l || n[6] !== c || n[7] !== b || n[8] !== T
    ? ((E = () => {
        T !== void 0 &&
          b.length > 0 &&
          l.syncMentionMetadata({
            skills: [],
            plugins: T,
            pluginMentionLabels: ee(c),
          });
      }),
      (O = [l, T, b, c]),
      (n[5] = l),
      (n[6] = c),
      (n[7] = b),
      (n[8] = T),
      (n[9] = E),
      (n[10] = O))
    : ((E = n[9]), (O = n[10])),
    (0, W.useLayoutEffect)(E, O));
  let A = C(l, ye, `document`),
    j;
  if (n[11] !== g?.accountId || n[12] !== g?.userId || n[13] !== A) {
    let e;
    (n[15] !== g?.accountId || n[16] !== g?.userId
      ? ((e = (e) => {
          let t = y(e);
          return t != null &&
            t.accountId === g?.accountId &&
            t.userId === (g?.userId ?? null)
            ? [t.id]
            : [];
        }),
        (n[15] = g?.accountId),
        (n[16] = g?.userId),
        (n[17] = e))
      : (e = n[17]),
      (j = A.split(`\0`).flatMap(e)),
      (n[11] = g?.accountId),
      (n[12] = g?.userId),
      (n[13] = A),
      (n[14] = j));
  } else j = n[14];
  let F = j,
    I;
  n[18] !== v || n[19] !== F
    ? ((I = { ids: F, hostId: v }), (n[18] = v), (n[19] = F), (n[20] = I))
    : (I = n[20]);
  let L = o(P, I),
    B;
  n[21] !== L || n[22] !== l.view || n[23] !== g
    ? ((B = () => {
        g != null && z(l.view, g, L);
      }),
      (n[21] = L),
      (n[22] = l.view),
      (n[23] = g),
      (n[24] = B))
    : (B = n[24]);
  let V;
  (n[25] !== L || n[26] !== l || n[27] !== g || n[28] !== A
    ? ((V = [l, g, L, A]),
      (n[25] = L),
      (n[26] = l),
      (n[27] = g),
      (n[28] = A),
      (n[29] = V))
    : (V = n[29]),
    (0, W.useLayoutEffect)(B, V));
  let { data: H } = o(_e, `installed`),
    K;
  n[30] !== p || n[31] !== _ || n[32] !== a
    ? ((K = (e) => pe(e, a) && fe(e, p) && de(e, _) == null),
      (n[30] = p),
      (n[31] = _),
      (n[32] = a),
      (n[33] = K))
    : (K = n[33]);
  let q = (H ?? []).filter(K),
    J;
  n[34] !== l.view || n[35] !== g
    ? ((J = () => {
        if (g == null || l.view.isDestroyed) return;
        let e = l.view.state.tr;
        (e.doc.descendants((t, n) => {
          if (t.type.name !== `browserSkillMention`) return;
          let r = typeof t.attrs.path == `string` ? y(t.attrs.path) : null;
          (r?.accountId !== g.accountId || r?.userId !== (g.userId ?? null)) &&
            e.delete(e.mapping.map(n), e.mapping.map(n + t.nodeSize));
        }),
          e.docChanged && l.view.dispatch(e));
      }),
      (n[34] = l.view),
      (n[35] = g),
      (n[36] = J))
    : (J = n[36]);
  let Y;
  (n[37] !== l || n[38] !== g || n[39] !== A
    ? ((Y = [l, g, A]), (n[37] = l), (n[38] = g), (n[39] = A), (n[40] = Y))
    : (Y = n[40]),
    (0, W.useLayoutEffect)(J, Y));
  let X;
  n[41] !== l.view || n[42] !== g || n[43] !== H || n[44] !== u
    ? ((X = () => {
        let e = () => {
          if (g == null || l.view.isDestroyed) return;
          let e = l.view.state.tr;
          (e.doc.descendants((t, n) => {
            if (t.type.name !== `browserSkillMention`) return;
            let r = typeof t.attrs.path == `string` ? y(t.attrs.path) : null;
            if (
              r?.accountId !== g.accountId ||
              r?.userId !== (g.userId ?? null)
            )
              return;
            let i = H?.find((e) => e.id === r.id);
            if (i == null) return;
            let a = R(i, u);
            t.attrs.iconSmall !== a &&
              e.setNodeMarkup(n, void 0, { ...t.attrs, iconSmall: a });
          }),
            e.docChanged && l.view.dispatch(e.setMeta(`addToHistory`, !1)));
        };
        return (
          e(),
          oe(l.view, (t) => {
            t && e();
          })
        );
      }),
      (n[41] = l.view),
      (n[42] = g),
      (n[43] = H),
      (n[44] = u),
      (n[45] = X))
    : (X = n[45]);
  let Z;
  (n[46] !== l || n[47] !== g || n[48] !== H || n[49] !== u
    ? ((Z = [l, g, H, u]),
      (n[46] = l),
      (n[47] = g),
      (n[48] = H),
      (n[49] = u),
      (n[50] = Z))
    : (Z = n[50]),
    (0, W.useLayoutEffect)(X, Z));
  let Q;
  if (
    (n[51] !== l || n[52] !== g || n[53] !== c || n[54] !== u || n[55] !== q
      ? ((Q = [g, q, l, u, c]),
        (n[51] = l),
        (n[52] = g),
        (n[53] = c),
        (n[54] = u),
        (n[55] = q),
        (n[56] = Q))
      : (Q = n[56]),
    re(
      d === !0
        ? q.map((e) => ({
            id: `browser-skill-${e.id}`,
            title: D(e),
            description: e.short_description?.trim() || e.description,
            searchAliases: [e.name],
            triggers: [`@`, `/`],
            requiresEmptyComposer: !1,
            group: c.formatMessage({
              id: `browserSkills.commandGroup`,
              defaultMessage: `Skills`,
              description: `Skills group in composer command suggestions`,
            }),
            leftAccessory: (0, G.jsx)(ve, { skill: e, variant: `menu` }),
            onSelect: async () => {
              g != null &&
                (s.set(M, !1),
                l.insertMentionAtSelection({
                  kind: `browser-skill`,
                  name: D(e),
                  ...ue(e),
                  path: ce(e.id, g),
                  description: e.description,
                  iconSmall: R(e, u),
                }),
                l.focus());
            },
          }))
        : [],
      Q,
    ),
    !m)
  )
    return null;
  let $;
  return (
    n[57] === Symbol.for(`react.memo_cache_sentinel`)
      ? (($ = (0, G.jsx)(se.Attachments, {
          hasVisibleAttachments: !0,
          children: (0, G.jsx)(`span`, {
            role: `alert`,
            children: (0, G.jsx)(t, { ...le.submissionFailed }),
          }),
        })),
        (n[57] = $))
      : ($ = n[57]),
    $
  );
}
function ye(e) {
  return _(e.getPlainText()).map(H).join(`\0`);
}
function H(e) {
  return e.path;
}
function be(e) {
  return e.getMentionedPluginIdsKey({ includeRepeated: !0 });
}
var U, W, G;
function K() {
  return (K = e(() => {
    ((U = p()),
      d(),
      (W = l()),
      n(),
      E(),
      x(),
      S(),
      c(),
      B(),
      v(),
      b(),
      w(),
      m(),
      a(),
      g(),
      s(),
      T(),
      j(),
      F(),
      O(),
      L(),
      I(),
      A(),
      (G = u()));
  }))();
}
K();
export { V as BrowserSkillsComposer };
//# sourceMappingURL=composer-5e7f31eb5b12.js.map
