import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Ah as n,
  CEt as r,
  D$ as i,
  DTt as a,
  FE as ee,
  IE as o,
  LE as te,
  ME as ne,
  MKt as s,
  Nin as c,
  Oin as l,
  P$ as u,
  PE as d,
  RE as f,
  RK as p,
  Rin as re,
  UPt as m,
  YPt as ie,
  YXt as ae,
  ZRt as h,
  cdn as g,
  dGt as oe,
  eln as _,
  f7t as v,
  jEt as se,
  jh as y,
  ldn as b,
  m5 as ce,
  m7t as le,
  p5 as ue,
  sfn as x,
  vYt as S,
  vtt as C,
  xht as de,
  y7t as fe,
  yTt as w,
  z3t as pe,
  zK as me,
} from "./app-shared-122c56612a72.js";
import {
  ALn as he,
  Cdt as ge,
  Ddt as T,
  Dft as _e,
  Hpt as ve,
  ILt as E,
  Qdt as ye,
  SS as be,
  Vpt as xe,
  _Ln as D,
  ban as Se,
  gan as O,
  pk as Ce,
  uk as k,
  vLn as we,
  wft as A,
  xS as j,
  zLt as Te,
} from "./app-initial-69cd8dbddec5.js";
import { Mg as Ee, Ng as De } from "./app-primary-1a9a7a89414a.js";
import { r as Oe, t as M } from "./code-review-ccb4cbdbecf1.js";
import {
  i as ke,
  n as Ae,
  r as N,
  t as P,
} from "./use-git-recent-branches-5c8b29b30f7f.js";
function je({ currentBranch: e, defaultTargetBranch: t, recentBranches: n }) {
  let r = [],
    i = [t ?? F],
    a = new Set();
  return (
    e && a.add(e),
    n != null && i.push(...n),
    i.forEach((e) => {
      e && !a.has(e) && (r.push(e), a.add(e));
    }),
    r
  );
}
var F;
function I() {
  return (I = e(() => {
    F = `main`;
  }))();
}
function L(e) {
  let r = (0, Ne.c)(143),
    {
      conversationId: o,
      cwd: s,
      gitRoot: l,
      hostConfig: u,
      reviewSubmissionLock: d,
    } = e,
    f = le(i),
    p = re(),
    m = ve(),
    h;
  r[0] !== o || r[1] !== s || r[2] !== u.id
    ? ((h = { conversationId: o, cwdOverride: s, hostId: u.id }),
      (r[0] = o),
      (r[1] = s),
      (r[2] = u.id),
      (r[3] = h))
    : (h = r[3]);
  let {
      agentMode: g,
      approvalsReviewerOverride: _,
      isAgentModeLoading: v,
      isAgentModePending: y,
      permissionProfileId: x,
    } = Te(h),
    S;
  r[4] === u.id
    ? (S = r[5])
    : ((S = { hostId: u.id }), (r[4] = u.id), (r[5] = S));
  let { data: C } = a(s, S),
    w;
  if (
    r[6] !== g ||
    r[7] !== _ ||
    r[8] !== C?.config ||
    r[9] !== l ||
    r[10] !== x
  ) {
    if (((w = pe(g, [l], C?.config)), x != null)) {
      let e;
      (r[12] === x
        ? (e = r[13])
        : ((e = { id: x, extends: null }), (r[12] = x), (r[13] = e)),
        (w.activePermissionProfile = e));
      let t;
      (r[14] === l ? (t = r[15]) : ((t = [l]), (r[14] = l), (r[15] = t)),
        (w.runtimeWorkspaceRoots = t));
    }
    (_ != null && (w.approvalsReviewer = _),
      (r[6] = g),
      (r[7] = _),
      (r[8] = C?.config),
      (r[9] = l),
      (r[10] = x),
      (r[11] = w));
  } else w = r[11];
  let T = v || y,
    E = fe(me),
    xe;
  r[16] === E
    ? (xe = r[17])
    : ((xe = { retainRepoWatch: E }), (r[16] = E), (r[17] = xe));
  let {
      data: D,
      error: O,
      isFetching: k,
      isLoading: A,
      refetch: j,
    } = De(l, u, `review_mode_content`, xe),
    Ee;
  r[18] === E
    ? (Ee = r[19])
    : ((Ee = { retainRepoWatch: E }), (r[18] = E), (r[19] = Ee));
  let {
      data: M,
      isLoading: N,
      isError: P,
      refetch: F,
    } = ke(l, u, `review_mode_content`, Ee),
    I;
  r[20] === E
    ? (I = r[21])
    : ((I = { retainRepoWatch: E }), (r[20] = E), (r[21] = I));
  let {
      data: L,
      isLoading: z,
      isError: B,
      refetch: Pe,
    } = Ae(l, u, `review_mode_content`, I),
    V = se(ae.reviewDelivery),
    H;
  r[22] !== p || r[23] !== d || r[24] !== f
    ? ((H = (e) => {
        (d.release(),
          b.error(`Failed to start code review`, {
            safe: {},
            sensitive: { error: e },
          }),
          f.get(ie).danger(
            p.formatMessage({
              id: `composer.reviewMode.quickReviewError`,
              defaultMessage: `Failed to start code review`,
              description: `Toast shown when quick review action fails`,
            }),
            {
              errorAnalytics: {
                toastId: `composer.reviewMode.quickReviewError`,
              },
            },
          ));
      }),
      (r[22] = p),
      (r[23] = d),
      (r[24] = f),
      (r[25] = H))
    : (H = r[25]);
  let U;
  r[26] !== o || r[27] !== m || r[28] !== d || r[29] !== f
    ? ((U = (e) => {
        if ((d.release(), _e(f, e.diffFilter), e.delivery === `detached`)) {
          (ye(f, e.conversationId, e.baseBranch), m(e.conversationId));
          return;
        }
        ye(f, o, e.baseBranch);
        let t = f.get(Se.activeTab$)?.tabId;
        (Ce(f, !t?.startsWith(`sidechat:`)), f.set(he, `split`), f.set(we, !1));
      }),
      (r[26] = o),
      (r[27] = m),
      (r[28] = d),
      (r[29] = f),
      (r[30] = U))
    : (U = r[30]);
  let Fe;
  r[31] !== u.id || r[32] !== w || r[33] !== H || r[34] !== U
    ? ((Fe = { hostId: u.id, permissions: w, onError: H, onSuccess: U }),
      (r[31] = u.id),
      (r[32] = w),
      (r[33] = H),
      (r[34] = U),
      (r[35] = Fe))
    : (Fe = r[35]);
  let { mutate: W, isPending: G, variables: K } = Oe(Fe),
    Ie = G && K?.context.mode === `uncommitted`,
    Le = G && K?.context.mode === `base-branch` ? K.context.baseBranch : null,
    q,
    J,
    Y,
    X,
    Re,
    Z,
    Q;
  if (
    r[36] !== M ||
    r[37] !== o ||
    r[38] !== D ||
    r[39] !== O ||
    r[40] !== s ||
    r[41] !== l ||
    r[42] !== p ||
    r[43] !== P ||
    r[44] !== N ||
    r[45] !== k ||
    r[46] !== A ||
    r[47] !== T ||
    r[48] !== B ||
    r[49] !== z ||
    r[50] !== Ie ||
    r[51] !== G ||
    r[52] !== L ||
    r[53] !== F ||
    r[54] !== j ||
    r[55] !== Pe ||
    r[56] !== V ||
    r[57] !== d ||
    r[58] !== f ||
    r[59] !== W ||
    r[60] !== Le
  ) {
    let e = je({
        currentBranch: D,
        defaultTargetBranch: ge(M ?? null),
        recentBranches: L,
      }),
      i = A || N || z,
      a = P || B,
      u;
    r[68] !== F || r[69] !== Pe
      ? ((u = () => {
          Promise.all([F(), Pe()]);
        }),
        (r[68] = F),
        (r[69] = Pe),
        (r[70] = u))
      : (u = r[70]);
    let re = u,
      m;
    r[71] !== o ||
    r[72] !== D ||
    r[73] !== s ||
    r[74] !== l ||
    r[75] !== T ||
    r[76] !== V ||
    r[77] !== d ||
    r[78] !== f ||
    r[79] !== W
      ? ((m = (e) => {
          T ||
            (d.acquire() &&
              (t(f, oe, { target: `unstaged` }),
              W(
                {
                  conversationId: o,
                  context: {
                    mode: `uncommitted`,
                    sourceBranch: D ?? `HEAD`,
                    gitRoot: l,
                    cwd: s,
                  },
                  delivery: V ?? `inline`,
                },
                { onSuccess: e },
              )));
        }),
        (r[71] = o),
        (r[72] = D),
        (r[73] = s),
        (r[74] = l),
        (r[75] = T),
        (r[76] = V),
        (r[77] = d),
        (r[78] = f),
        (r[79] = W),
        (r[80] = m))
      : (m = r[80]);
    let ie = m,
      ae;
    r[81] !== o ||
    r[82] !== D ||
    r[83] !== s ||
    r[84] !== l ||
    r[85] !== T ||
    r[86] !== V ||
    r[87] !== d ||
    r[88] !== f ||
    r[89] !== W
      ? ((ae = (e, n) => {
          T ||
            (d.acquire() &&
              (t(f, oe, { target: `base_branch` }),
              W(
                {
                  conversationId: o,
                  context: {
                    mode: `base-branch`,
                    sourceBranch: D ?? `HEAD`,
                    baseBranch: e,
                    gitRoot: l,
                    cwd: s,
                  },
                  delivery: V ?? `inline`,
                },
                { onSuccess: n },
              )));
        }),
        (r[81] = o),
        (r[82] = D),
        (r[83] = s),
        (r[84] = l),
        (r[85] = T),
        (r[86] = V),
        (r[87] = d),
        (r[88] = f),
        (r[89] = W),
        (r[90] = ae))
      : (ae = r[90]);
    let h = ae,
      g;
    if (i) {
      let e;
      (r[91] === p
        ? (e = r[92])
        : ((e = p.formatMessage({
            id: `composer.reviewMode.branches.loading`,
            defaultMessage: `Loading branches…`,
            description: `Loading message while review mode branches load`,
          })),
          (r[91] = p),
          (r[92] = e)),
        (g = e));
    } else if (a) {
      let e;
      r[93] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, R.jsx)(`span`, {
            className: `text-center text-xs text-text/70`,
            children: (0, R.jsx)(c, {
              id: `composer.reviewMode.branches.error`,
              defaultMessage: `Unable to load branches`,
              description: `Error message when branch list could not be loaded`,
            }),
          })),
          (r[93] = e))
        : (e = r[93]);
      let t;
      r[94] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, R.jsx)(c, {
            id: `composer.reviewMode.branches.retry`,
            defaultMessage: `Retry`,
            description: `Retry button for branch list error`,
          })),
          (r[94] = t))
        : (t = r[94]);
      let n;
      (r[95] === re
        ? (n = r[96])
        : ((n = (0, R.jsxs)(`div`, {
            className: `flex flex-col gap-2`,
            children: [
              e,
              (0, R.jsx)(`button`, {
                type: `button`,
                className: `text-xs font-medium text-info`,
                onClick: re,
                children: t,
              }),
            ],
          })),
          (r[95] = re),
          (r[96] = n)),
        (g = n));
    }
    let _ = de(O),
      v;
    r[97] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((v = (0, R.jsx)(te, {
          className: `shrink-0 text-chart-red`,
          "aria-hidden": !1,
          asset: n,
        })),
        (r[97] = v))
      : (v = r[97]);
    let se;
    r[98] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((se = (0, R.jsx)(`span`, {
          className: `font-medium text-default`,
          children: (0, R.jsx)(c, {
            id: `composer.reviewMode.xcodeLicenseRequired.title`,
            defaultMessage: `Review the Xcode license to use Git`,
            description: `Title shown when Git cannot run until the user accepts the Xcode license`,
          }),
        })),
        (r[98] = se))
      : (se = r[98]);
    let y;
    r[99] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((y = (0, R.jsxs)(`div`, {
          className: `flex min-w-0 flex-1 flex-col gap-0.5`,
          children: [
            se,
            (0, R.jsx)(`span`, {
              className: `text-codex-description`,
              children: (0, R.jsx)(c, {
                id: `composer.reviewMode.xcodeLicenseRequired.detail`,
                defaultMessage: `In your terminal, run <command>sudo xcodebuild -license</command>, follow the prompts, and try again`,
                description: `Instructions shown when Git cannot run until the user accepts the Xcode license`,
                values: { command: Me },
              }),
            }),
          ],
        })),
        (r[99] = y))
      : (y = r[99]);
    let b;
    r[100] === j
      ? (b = r[101])
      : ((b = () => {
          j();
        }),
        (r[100] = j),
        (r[101] = b));
    let le;
    r[102] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((le = (0, R.jsx)(c, {
          id: `composer.reviewMode.xcodeLicenseRequired.retry`,
          defaultMessage: `Try again`,
          description: `Button label for retrying Git after accepting the Xcode license`,
        })),
        (r[102] = le))
      : (le = r[102]);
    let x;
    r[103] !== k || r[104] !== b
      ? ((x = (0, R.jsxs)(`div`, {
          className: `flex items-center gap-2 text-sm`,
          role: `alert`,
          children: [
            v,
            y,
            (0, R.jsx)(ne, {
              className: `shrink-0`,
              loading: k,
              onClick: b,
              size: `composerSm`,
              children: le,
            }),
          ],
        })),
        (r[103] = k),
        (r[104] = b),
        (r[105] = x))
      : (x = r[105]);
    let S = x;
    ((Re = be),
      (Q = `review-mode`),
      r[106] === p
        ? (q = r[107])
        : ((q = p.formatMessage({
            id: `composer.reviewMode.title`,
            defaultMessage: `Code review`,
            description: `Title for the review mode slash command`,
          })),
          (r[106] = p),
          (r[107] = q)),
      r[108] === p
        ? (J = r[109])
        : ((J = p.formatMessage({
            id: `composer.reviewMode.description`,
            defaultMessage: `Review uncommitted changes or compare against a branch`,
            description: `Description for the review mode slash command`,
          })),
          (r[108] = p),
          (r[109] = J)),
      (Y = !0),
      r[110] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((X = { 16: ue, 20: ce }), (r[110] = X))
        : (X = r[110]),
      (Z = {
        sections: _
          ? [
              {
                id: `review-mode-xcode-license`,
                isLoading: k,
                emptyState: S,
                items: [],
              },
            ]
          : [
              {
                id: `review-mode-uncommitted`,
                isLoading: G || T,
                items: [
                  {
                    id: `review-mode-uncommitted`,
                    title: p.formatMessage({
                      id: `composer.reviewMode.option.unstaged.simple`,
                      defaultMessage: `Review uncommitted changes`,
                      description: `Button label for reviewing unstaged changes`,
                    }),
                    disabled: G || A || T,
                    RightIcon: A || T || Ie ? ee : void 0,
                    keepOpenOnSelect: !0,
                    onSelect: (e) => {
                      let { close: t } = e;
                      return ie(t);
                    },
                  },
                ],
              },
              {
                id: `review-mode-base-branches`,
                title: (0, R.jsx)(c, {
                  id: `composer.reviewMode.option.baseBranch.simple`,
                  defaultMessage: `Review against a base branch`,
                  description: `Section label for reviewing against a base branch`,
                }),
                showTitle: !0,
                isLoading: i || G || T,
                emptyState: g,
                items:
                  i || a
                    ? []
                    : e.map((e) => ({
                        id: `review-mode-base-branch:${e}`,
                        title: e,
                        disabled: G || T,
                        RightIcon: Le === e ? ee : void 0,
                        keepOpenOnSelect: !0,
                        onSelect: (t) => {
                          let { close: n } = t;
                          return h(e, n);
                        },
                      })),
              },
            ],
      }),
      (r[36] = M),
      (r[37] = o),
      (r[38] = D),
      (r[39] = O),
      (r[40] = s),
      (r[41] = l),
      (r[42] = p),
      (r[43] = P),
      (r[44] = N),
      (r[45] = k),
      (r[46] = A),
      (r[47] = T),
      (r[48] = B),
      (r[49] = z),
      (r[50] = Ie),
      (r[51] = G),
      (r[52] = L),
      (r[53] = F),
      (r[54] = j),
      (r[55] = Pe),
      (r[56] = V),
      (r[57] = d),
      (r[58] = f),
      (r[59] = W),
      (r[60] = Le),
      (r[61] = q),
      (r[62] = J),
      (r[63] = Y),
      (r[64] = X),
      (r[65] = Re),
      (r[66] = Z),
      (r[67] = Q));
  } else
    ((q = r[61]),
      (J = r[62]),
      (Y = r[63]),
      (X = r[64]),
      (Re = r[65]),
      (Z = r[66]),
      (Q = r[67]));
  let $;
  r[111] !== g ||
  r[112] !== _ ||
  r[113] !== M ||
  r[114] !== o ||
  r[115] !== D ||
  r[116] !== O ||
  r[117] !== s ||
  r[118] !== C ||
  r[119] !== l ||
  r[120] !== u.id ||
  r[121] !== v ||
  r[122] !== y ||
  r[123] !== P ||
  r[124] !== N ||
  r[125] !== k ||
  r[126] !== A ||
  r[127] !== B ||
  r[128] !== z ||
  r[129] !== G ||
  r[130] !== x ||
  r[131] !== L ||
  r[132] !== V ||
  r[133] !== K
    ? (($ = [
        g,
        _,
        M,
        o,
        D,
        O,
        s,
        C,
        l,
        u.id,
        P,
        N,
        k,
        A,
        v,
        y,
        B,
        z,
        G,
        x,
        L,
        V,
        K,
      ]),
      (r[111] = g),
      (r[112] = _),
      (r[113] = M),
      (r[114] = o),
      (r[115] = D),
      (r[116] = O),
      (r[117] = s),
      (r[118] = C),
      (r[119] = l),
      (r[120] = u.id),
      (r[121] = v),
      (r[122] = y),
      (r[123] = P),
      (r[124] = N),
      (r[125] = k),
      (r[126] = A),
      (r[127] = B),
      (r[128] = z),
      (r[129] = G),
      (r[130] = x),
      (r[131] = L),
      (r[132] = V),
      (r[133] = K),
      (r[134] = $))
    : ($ = r[134]);
  let ze;
  return (
    r[135] !== q ||
    r[136] !== J ||
    r[137] !== Y ||
    r[138] !== X ||
    r[139] !== Z ||
    r[140] !== $ ||
    r[141] !== Q
      ? ((ze = {
          id: Q,
          title: q,
          description: J,
          requiresEmptyComposer: Y,
          Icon: X,
          submenu: Z,
          dependencies: $,
        }),
        (r[135] = q),
        (r[136] = J),
        (r[137] = Y),
        (r[138] = X),
        (r[139] = Z),
        (r[140] = $),
        (r[141] = Q),
        (r[142] = ze))
      : (ze = r[142]),
    Re(ze),
    null
  );
}
function Me(e) {
  return (0, R.jsx)(`code`, { className: `font-mono`, children: e }, `command`);
}
var Ne, R;
function z() {
  return (z = e(() => {
    ((Ne = x()),
      s(),
      y(),
      v(),
      S(),
      l(),
      D(),
      O(),
      M(),
      d(),
      f(),
      C(),
      o(),
      m(),
      N(),
      Ee(),
      P(),
      h(),
      w(),
      A(),
      p(),
      T(),
      u(),
      r(),
      k(),
      g(),
      xe(),
      j(),
      E(),
      I(),
      (R = _()));
  }))();
}
z();
export { L as ReviewSlashCommandSubmenuRegistration };
//# sourceMappingURL=review-slash-command-submenu-registration-a5b4131eaa05.js.map
