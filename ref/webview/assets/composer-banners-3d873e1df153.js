const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./task-announcement-candidates-3ec692dd68e2.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./workspace-renewal-payment-d17da5ff2ad7.js",
      "./state-e7bcd7b88868.js",
      "./state-ad95ae934717.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  DCt as n,
  GJt as r,
  IG as i,
  IKt as a,
  KA as o,
  KJt as s,
  Nin as c,
  OCt as l,
  Oin as u,
  PG as d,
  Qun as f,
  RKt as p,
  TE as m,
  Y5t as h,
  ZA as g,
  _7t as _,
  cfn as v,
  eln as y,
  f7t as b,
  i7t as x,
  l0t as S,
  m7t as C,
  sfn as w,
  vYt as T,
  wE as E,
  y7t as D,
} from "./app-shared-122c56612a72.js";
import {
  $In as O,
  $Yt as k,
  Dhn as A,
  Ehn as j,
  FBt as M,
  HIn as N,
  Jht as P,
  NBt as F,
  OQt as I,
  Wht as L,
  XIn as ee,
  ZYt as te,
  cHt as ne,
  lHt as re,
  nZt as ie,
  n_n as R,
  qQt as ae,
  qht as oe,
  r_n as z,
  tZt as se,
  zQt as ce,
} from "./app-initial-69cd8dbddec5.js";
import {
  Bg as le,
  Cy as ue,
  Gg as de,
  Hg as fe,
  Ig as pe,
  Jg as me,
  Kg as he,
  Mg as ge,
  Ng as _e,
  O_ as ve,
  Rg as ye,
  Sy as B,
  Ug as be,
  Wg as xe,
  Xg as Se,
  Yg as Ce,
  _y as we,
  by as V,
  dg as Te,
  gy as Ee,
  k_ as De,
  ug as Oe,
  vg as ke,
  xy as Ae,
  yg as je,
} from "./app-primary-1a9a7a89414a.js";
import { n as Me, t as Ne } from "./usage-c45acdb60b9f.js";
function Pe(e) {
  let t = (0, H.c)(16),
    { conversationId: n, model: a } = e,
    o = C(r),
    s = z(n),
    l = i(s.hostId),
    u;
  t[0] === s.hostId
    ? (u = t[1])
    : ((u = { hostId: s.hostId }), (t[0] = s.hostId), (t[1] = u));
  let { data: d } = M(u),
    f;
  t[2] !== s.cwd || t[3] !== s.hostId
    ? ((f = { cwd: s.cwd, hostId: s.hostId }),
      (t[2] = s.cwd),
      (t[3] = s.hostId),
      (t[4] = f))
    : (f = t[4]);
  let { data: p } = _(ne, f),
    m = D(W),
    h;
  t[5] !== d?.models || t[6] !== a
    ? ((h = he(d?.models, a).some(Fe)),
      (t[5] = d?.models),
      (t[6] = a),
      (t[7] = h))
    : (h = t[7]);
  let g = h,
    v;
  t[8] !== l?.authMethod || t[9] !== p || t[10] !== g
    ? ((v = g ? xe({ authMethod: l?.authMethod, config: p }) : void 0),
      (t[8] = l?.authMethod),
      (t[9] = p),
      (t[10] = g),
      (t[11] = v))
    : (v = t[11]);
  let y = v,
    b;
  return (
    t[12] !== m || t[13] !== y || t[14] !== o
      ? ((b =
          y == null || m !== !1
            ? null
            : (0, U.jsx)(se, {
                ariaLive: `polite`,
                content: (0, U.jsx)(c, {
                  id: `composer.intelligenceDropdown.ultraAgentUsageWarning`,
                  defaultMessage: `Ultra with up to {count} agents can use your usage limits quickly`,
                  description: `Warning above the composer when a ChatGPT-authenticated user has configured many agents and selected Ultra reasoning`,
                  values: { count: y },
                }),
                Icon: Ee,
                onSecondaryCtaClick: () => {
                  o.set(W, !0);
                },
                role: `status`,
                secondaryCtaText: (0, U.jsx)(c, {
                  id: `composer.intelligenceDropdown.ultraAgentUsageWarning.dismiss`,
                  defaultMessage: `Dismiss`,
                  description: `Button to permanently dismiss the Ultra reasoning and high agent count usage warning`,
                }),
                type: `warning`,
              })),
        (t[12] = m),
        (t[13] = y),
        (t[14] = o),
        (t[15] = b))
      : (b = t[15]),
    b
  );
}
function Fe(e) {
  let { reasoningEffort: t } = e;
  return t === `ultra`;
}
var H, U, W;
function G() {
  return (G = e(() => {
    ((H = w()),
      b(),
      u(),
      re(),
      d(),
      me(),
      de(),
      ie(),
      R(),
      we(),
      F(),
      s(),
      n(),
      (U = y()),
      (W = l(`ultra-agent-usage-warning-dismissed`, !1)));
  }))();
}
function Ie(e) {
  let t = (0, K.c)(29),
    { state: n } = e,
    r = C(N),
    i;
  t[0] === r ? (i = t[1]) : ((i = ee(r)), (t[0] = r), (t[1] = i));
  let a = i,
    s = x(),
    c = z(a),
    l = n.kind === `handoff` && c.cwd != null,
    u;
  t[2] === l ? (u = t[3]) : ((u = { enabled: l }), (t[2] = l), (t[3] = u));
  let { data: d } = _e(c.cwd, c.hostConfig, `local_remote_dropdown`, u),
    f = P(a),
    m = ye(f),
    { openOperation: h } = oe(),
    g = _(o, a),
    v = _(A, a);
  if (
    n.kind === `hidden` ||
    a == null ||
    (n.kind === `handoff` &&
      m != null &&
      !le({
        destinationHostId: n.project.hostId,
        destinationWorkspaceRoot: n.project.remotePath,
        operation: m,
      }))
  )
    return null;
  let y;
  t[4] === r
    ? (y = t[5])
    : ((y = () => {
        r.set(ae, `composer`);
      }),
      (t[4] = r),
      (t[5] = y));
  let b;
  t[6] !== n.hostId || t[7] !== n.kind
    ? ((b = () => {
        k({ hostId: n.kind === `createProject` ? n.hostId : void 0 });
      }),
      (t[6] = n.hostId),
      (t[7] = n.kind),
      (t[8] = b))
    : (b = t[8]);
  let w;
  t[9] !== a ||
  t[10] !== v ||
  t[11] !== d ||
  t[12] !== c.cwd ||
  t[13] !== m ||
  t[14] !== h ||
  t[15] !== r ||
  t[16] !== n.destinationLabel ||
  t[17] !== n.kind ||
  t[18] !== n.project ||
  t[19] !== g
    ? ((w = () => {
        n.kind === `handoff` &&
          c.cwd != null &&
          (p(r, ke, {
            conversationId: a,
            composerViewState: r.get(I),
            conversationTitle: v,
            currentBranch: d ?? pe(m, a) ?? g ?? ``,
            cwd: S(c.cwd),
            destinationHostId: n.project.hostId,
            destinationWorkspaceRoot: S(n.project.remotePath),
            destinationLabel: n.destinationLabel,
          }),
          m != null && h(m.id));
      }),
      (t[9] = a),
      (t[10] = v),
      (t[11] = d),
      (t[12] = c.cwd),
      (t[13] = m),
      (t[14] = h),
      (t[15] = r),
      (t[16] = n.destinationLabel),
      (t[17] = n.kind),
      (t[18] = n.project),
      (t[19] = g),
      (t[20] = w))
    : (w = t[20]);
  let T;
  t[21] === s
    ? (T = t[22])
    : ((T = () => {
        s(`/settings/connections/wsl`);
      }),
      (t[21] = s),
      (t[22] = T));
  let E;
  return (
    t[23] !== n || t[24] !== y || t[25] !== b || t[26] !== w || t[27] !== T
      ? ((E = (0, q.jsx)(fe, {
          state: n,
          onChooseProject: y,
          onCreateProject: b,
          onHandoff: w,
          onOpenConnections: T,
        })),
        (t[23] = n),
        (t[24] = y),
        (t[25] = b),
        (t[26] = w),
        (t[27] = T),
        (t[28] = E))
      : (E = t[28]),
    E
  );
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = w()),
      b(),
      T(),
      h(),
      g(),
      ce(),
      be(),
      a(),
      ge(),
      R(),
      j(),
      je(),
      L(),
      te(),
      O(),
      (q = y()));
  }))();
}
function Le(e) {
  let t = (0, Y.c)(47),
    {
      conversationId: n,
      environmentBanners: r,
      hostId: i,
      homeComposerBanners: a,
      latestTurnId: o,
      misalignmentPolicyViolationBanner: s,
      safetyBufferingBanner: c,
      safetyEvent: l,
      onDismissSafetyEvent: u,
      showUltraWarning: d,
      ultraWarningModel: f,
      usageBannerProps: p,
    } = e,
    m;
  t[0] !== i || t[1] !== p
    ? ((m = { ...p, hostId: i }), (t[0] = i), (t[1] = p), (t[2] = m))
    : (m = t[2]);
  let h = Me(m),
    g;
  t[3] === r?.legacyWslState
    ? (g = t[4])
    : ((g = r?.legacyWslState ?? { kind: `hidden` }),
      (t[3] = r?.legacyWslState),
      (t[4] = g));
  let _;
  t[5] === g ? (_ = t[6]) : ((_ = { state: g }), (t[5] = g), (t[6] = _));
  let v = Ie(_),
    y = f ?? ``,
    b;
  t[7] !== n || t[8] !== y
    ? ((b = { conversationId: n, model: y }),
      (t[7] = n),
      (t[8] = y),
      (t[9] = b))
    : (b = t[9]);
  let x = Pe(b),
    S = r?.windowsSandboxWarnings,
    C;
  t[10] === S
    ? (C = t[11])
    : ((C = B(`windows-sandbox`, S)), (t[10] = S), (t[11] = C));
  let w;
  t[12] === v
    ? (w = t[13])
    : ((w = B(`wsl-migration`, v)), (t[12] = v), (t[13] = w));
  let T;
  t[14] === r?.showFullAccessWarning
    ? (T = t[15])
    : ((T = r?.showFullAccessWarning ? (0, Z.jsx)(Ce, {}) : null),
      (t[14] = r?.showFullAccessWarning),
      (t[15] = T));
  let E;
  t[16] === T
    ? (E = t[17])
    : ((E = B(`full-access`, T)), (t[16] = T), (t[17] = E));
  let D;
  t[18] !== u || t[19] !== l
    ? ((D = l == null ? null : (0, Z.jsx)(Oe, { event: l, onDismiss: u })),
      (t[18] = u),
      (t[19] = l),
      (t[20] = D))
    : (D = t[20]);
  let O;
  t[21] === D
    ? (O = t[22])
    : ((O = B(`cyber-safety`, D)), (t[21] = D), (t[22] = O));
  let k;
  t[23] === h
    ? (k = t[24])
    : ((k = B(`codex-usage`, h)), (t[23] = h), (t[24] = k));
  let A = d && f != null ? x : null,
    j;
  t[25] === A
    ? (j = t[26])
    : ((j = B(`ultra-usage`, A)), (t[25] = A), (t[26] = j));
  let M;
  t[27] === s
    ? (M = t[28])
    : ((M = B(`misalignment-policy`, s)), (t[27] = s), (t[28] = M));
  let N;
  t[29] === c
    ? (N = t[30])
    : ((N = B(`safety-buffering`, c)), (t[29] = c), (t[30] = N));
  let P;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = B(`dictation-first-use`, (0, Z.jsx)(ve, {}))), (t[31] = P))
    : (P = t[31]);
  let F;
  t[32] !== E ||
  t[33] !== O ||
  t[34] !== k ||
  t[35] !== j ||
  t[36] !== M ||
  t[37] !== N ||
  t[38] !== C ||
  t[39] !== w
    ? ((F = [C, w, E, O, k, j, M, N, P]),
      (t[32] = E),
      (t[33] = O),
      (t[34] = k),
      (t[35] = j),
      (t[36] = M),
      (t[37] = N),
      (t[38] = C),
      (t[39] = w),
      (t[40] = F))
    : (F = t[40]);
  let I = F,
    L;
  return (
    t[41] !== I || t[42] !== n || t[43] !== a || t[44] !== i || t[45] !== o
      ? ((L =
          n == null
            ? (0, Z.jsx)(V, { area: `home`, candidates: I, homeCandidates: a })
            : (0, Z.jsx)(X.Suspense, {
                fallback: (0, Z.jsx)(V, {
                  area: `task`,
                  candidates: [
                    ...I,
                    {
                      id: `workspace-renewal-payment`,
                      isEligible: !1,
                      isLoading: !0,
                      content: null,
                    },
                  ],
                }),
                children: (0, Z.jsx)(Q, {
                  conversationId: n,
                  hostId: i,
                  turnId: o,
                  candidates: I,
                }),
              })),
        (t[41] = I),
        (t[42] = n),
        (t[43] = a),
        (t[44] = i),
        (t[45] = o),
        (t[46] = L))
      : (L = t[46]),
    L
  );
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = w()),
      (X = v()),
      Se(),
      G(),
      Ne(),
      J(),
      ue(),
      Ae(),
      Te(),
      De(),
      E(),
      (Z = y()),
      t(),
      (Q = m(
        async () =>
          (
            await f(
              async () => {
                let { TaskAnnouncementCandidates: e } = await import(
                  `./task-announcement-candidates-3ec692dd68e2.js`
                );
                return { TaskAnnouncementCandidates: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
              import.meta.url,
            )
          ).TaskAnnouncementCandidates,
        { suspendToParent: !0, propagateLoadError: !0 },
      )));
  }))();
}
$();
export { Le as ComposerBanners };
//# sourceMappingURL=composer-banners-3d873e1df153.js.map
