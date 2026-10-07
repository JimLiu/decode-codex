import { n as ee } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CEt as e,
  CTt as t,
  D$ as te,
  DM as ne,
  Nin as re,
  Oin as n,
  P$ as r,
  ZA as i,
  ZS as ie,
  _7t as a,
  cfn as o,
  eC as ae,
  eln as s,
  f7t as c,
  j1t as oe,
  jEt as se,
  m7t as ce,
  sfn as l,
  tC as u,
  vYt as d,
  yTt as f,
} from "./app-shared-122c56612a72.js";
import {
  Xht as le,
  Zht as p,
  a2t as m,
  hq as h,
  mq as ue,
  o2t as de,
} from "./app-initial-69cd8dbddec5.js";
import {
  B as g,
  F as fe,
  H as pe,
  I as me,
  K as he,
  L as ge,
  N as _e,
  R as ve,
  V as ye,
  W as be,
  X as xe,
  at as _,
  i as Se,
  it as Ce,
  nt as we,
  r as Te,
  rt as v,
} from "./git-action-new-branch-field-8a28eae34c56.js";
import {
  n as Ee,
  t as De,
} from "./create-pull-request-modal-content-e85dd625b31f.js";
import { n as y, t as Oe } from "./creation-target-query-2682522536b8.js";
function ke(ee) {
  let e = (0, Ae.c)(100),
    { form: n, target: r, onClose: i } = ee,
    o = ce(te),
    { data: s, isPending: c } = a(t, r.hostId),
    { data: l, isSuccess: u, isFetching: d } = a(Oe, r),
    f;
  e[0] === s
    ? (f = e[1])
    : ((f = s == null ? null : ue(s.data, `submit`)), (e[0] = s), (e[1] = f));
  let p = f,
    m;
  e[2] !== p ||
  e[3] !== n.targetBranch ||
  e[4] !== n.targetProjectPath ||
  e[5] !== u ||
  e[6] !== l
    ? ((m =
        p != null &&
        u &&
        l != null &&
        l.projectPath === n.targetProjectPath &&
        l.defaultBranch != null &&
        l.defaultBranch === n.targetBranch
          ? {
              connector: p,
              targetProjectId: l.id,
              targetBranch: l.defaultBranch,
            }
          : void 0),
      (e[2] = p),
      (e[3] = n.targetBranch),
      (e[4] = n.targetProjectPath),
      (e[5] = u),
      (e[6] = l),
      (e[7] = m))
    : (m = e[7]);
  let h = m,
    [g, he] = (0, b.useState)(``),
    [_, Te] = (0, b.useState)(``),
    [v, Ee] = (0, b.useState)(!0),
    [y, ke] = (0, b.useState)(null),
    S = n.headBranch == null,
    C = se(oe.branchPrefix),
    w;
  e[8] !== r.conversationId || e[9] !== r.hostId
    ? ((w =
        r.conversationId == null
          ? null
          : { hostId: r.hostId, threadId: r.conversationId }),
      (e[8] = r.conversationId),
      (e[9] = r.hostId),
      (e[10] = w))
    : (w = e[10]);
  let je = a(ne, w),
    T;
  e[11] !== y || e[12] !== C || e[13] !== je
    ? ((T = y ?? le({ branchPrefix: C, conversationTitle: je })),
      (e[11] = y),
      (e[12] = C),
      (e[13] = je),
      (e[14] = T))
    : (T = e[14]);
  let E = T,
    D;
  e[15] === E ? (D = e[16]) : ((D = E.trim()), (e[15] = E), (e[16] = D));
  let O = D,
    k = de(O, 200),
    A;
  e[17] !== S || e[18] !== k
    ? ((A = S && k.length > 0 && !k.endsWith(`/`)),
      (e[17] = S),
      (e[18] = k),
      (e[19] = A))
    : (A = e[19]);
  let j;
  e[20] !== r.cwd || e[21] !== r.hostConfig
    ? ((j = { cwd: r.cwd, hostConfig: r.hostConfig }),
      (e[20] = r.cwd),
      (e[21] = r.hostConfig),
      (e[22] = j))
    : (j = e[22]);
  let M;
  e[23] !== k || e[24] !== A || e[25] !== j
    ? ((M = {
        branch: k,
        enabled: A,
        operationSource: `create_pull_request_modal`,
        lookup: j,
      }),
      (e[23] = k),
      (e[24] = A),
      (e[25] = j),
      (e[26] = M))
    : (M = e[26]);
  let { data: Me } = a(Ce, M),
    N = k === O && Me === !0,
    P;
  e[27] !== N || e[28] !== S || e[29] !== O
    ? ((P = S && (O.length === 0 || O.endsWith(`/`) || N)),
      (e[27] = N),
      (e[28] = S),
      (e[29] = O),
      (e[30] = P))
    : (P = e[30]);
  let F = P,
    I;
  e[31] === r ? (I = e[32]) : ((I = _e(r)), (e[31] = r), (e[32] = I));
  let L = I,
    Ne = a(ge, L),
    Pe;
  e[33] === r
    ? (Pe = e[34])
    : ((Pe = { ...r, operationSource: `local_conversation_git_actions` }),
      (e[33] = r),
      (e[34] = Pe));
  let R = a(Se, Pe),
    z;
  e[35] === r
    ? (z = e[36])
    : ((z = { ...r, includeUnstaged: !0 }), (e[35] = r), (e[36] = z));
  let B = a(ye, z),
    V = a(be, r),
    H;
  e[37] === r
    ? (H = e[38])
    : ((H = { ...r, operationSource: `local_conversation_git_actions` }),
      (e[37] = r),
      (e[38] = H));
  let Fe = a(we, H),
    U = Fe.type === `success` ? Fe.data : void 0,
    Ie = B == null,
    Le = U != null && (U.commitsAhead > 0 || !U.upstreamRef),
    Re = U?.upstreamRef != null,
    W;
  e[39] !== S || e[40] !== v || e[41] !== Ie || e[42] !== Le || e[43] !== Re
    ? ((W = xe({
        canCommitPushAndCreatePullRequest: Ie,
        canPushAndCreatePullRequest: Le,
        canCreatePullRequest: Re,
        createsBranch: S,
        includeLocalChanges: v,
      })),
      (e[39] = S),
      (e[40] = v),
      (e[41] = Ie),
      (e[42] = Le),
      (e[43] = Re),
      (e[44] = W))
    : (W = e[44]);
  let G = W,
    K;
  e[45] === r
    ? (K = e[46])
    : ((K = { ...r, includeUnstaged: !0 }), (e[45] = r), (e[46] = K));
  let { selectionSummary: ze } = a(pe, K),
    q;
  e[47] !== B ||
  e[48] !== S ||
  e[49] !== c ||
  e[50] !== d ||
  e[51] !== G ||
  e[52] !== V ||
  e[53] !== U?.commitsAhead ||
  e[54] !== U?.upstreamRef ||
  e[55] !== h ||
  e[56] !== r.conversationId
    ? ((q =
        V == null || (S && V === `branch-missing`)
          ? null
          : { kind: `push`, reason: V }),
      S &&
        G === `push-and-create-pr` &&
        (U?.commitsAhead ?? 0) === 0 &&
        (q = { kind: `push`, reason: `nothing-to-push` }),
      G === `commit-push-and-create-pr` &&
        B != null &&
        B !== `no-changes` &&
        (q = { kind: `commit`, reason: B }),
      G === `create-pr` &&
        !U?.upstreamRef &&
        (q = { kind: `create-pr`, reason: `upstream-missing` }),
      (h == null || r.conversationId == null) &&
        (q = {
          kind: `create-pr`,
          reason:
            c || d
              ? `pull-request-source-loading`
              : `pull-request-source-unavailable`,
        }),
      (e[47] = B),
      (e[48] = S),
      (e[49] = c),
      (e[50] = d),
      (e[51] = G),
      (e[52] = V),
      (e[53] = U?.commitsAhead),
      (e[54] = U?.upstreamRef),
      (e[55] = h),
      (e[56] = r.conversationId),
      (e[57] = q))
    : (q = e[57]);
  let J = Ne != null || R.isPending,
    Be;
  e[58] !== q ||
  e[59] !== _ ||
  e[60] !== S ||
  e[61] !== n ||
  e[62] !== L ||
  e[63] !== v ||
  e[64] !== F ||
  e[65] !== J ||
  e[66] !== G ||
  e[67] !== i ||
  e[68] !== o ||
  e[69] !== h ||
  e[70] !== r.conversationId ||
  e[71] !== g ||
  e[72] !== O ||
  e[73] !== R
    ? ((Be = (ee, e) => {
        let t = e !== void 0 && e;
        J ||
          q != null ||
          F ||
          ((t || (h != null && r.conversationId != null)) &&
            (o.set(me, L, g),
            o.set(fe, L, _),
            o.set(ve, L, v),
            i(),
            R.mutate({
              kind: `create-pr`,
              createPullRequestAsDraft: ee,
              gitLabForm: n,
              gitLabSubmission: t ? void 0 : h,
              newBranch: S ? O : void 0,
              nextStep: G,
              openInBrowser: t,
            })));
      }),
      (e[58] = q),
      (e[59] = _),
      (e[60] = S),
      (e[61] = n),
      (e[62] = L),
      (e[63] = v),
      (e[64] = F),
      (e[65] = J),
      (e[66] = G),
      (e[67] = i),
      (e[68] = o),
      (e[69] = h),
      (e[70] = r.conversationId),
      (e[71] = g),
      (e[72] = O),
      (e[73] = R),
      (e[74] = Be))
    : (Be = e[74]);
  let Y = Be,
    Ve;
  e[75] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ve = (0, x.jsx)(ae, {
        className: `sr-only`,
        children: (0, x.jsx)(re, {
          id: `localConversationPage.createPrModal.gitLabTitle`,
          defaultMessage: `Create merge request`,
          description: `Title for the GitLab merge request creation dialog`,
        }),
      })),
      (e[75] = Ve))
    : (Ve = e[75]);
  let He = n.targetProjectPath ?? null,
    Ue = n.targetBranch ?? null,
    We = S ? O : n.headBranch,
    Ge = v ? ze : null,
    X;
  e[76] !== N || e[77] !== E || e[78] !== C || e[79] !== S || e[80] !== F
    ? ((X = S
        ? {
            branchAlreadyExists: N,
            isSelectionBlocked: F,
            placeholder: C?.trim(),
            value: E,
            onChange: ke,
          }
        : void 0),
      (e[76] = N),
      (e[77] = E),
      (e[78] = C),
      (e[79] = S),
      (e[80] = F),
      (e[81] = X))
    : (X = e[81]);
  let Z;
  e[82] === Y ? (Z = e[83]) : ((Z = () => Y(!1, !0)), (e[82] = Y), (e[83] = Z));
  let Q;
  e[84] !== q ||
  e[85] !== _ ||
  e[86] !== Y ||
  e[87] !== v ||
  e[88] !== J ||
  e[89] !== He ||
  e[90] !== Ue ||
  e[91] !== We ||
  e[92] !== Ge ||
  e[93] !== X ||
  e[94] !== Z ||
  e[95] !== g
    ? ((Q = (0, x.jsx)(De, {
        isGitLab: !0,
        repositoryName: He,
        baseBranch: Ue,
        headBranch: We,
        branchSummary: Ge,
        title: g,
        description: _,
        existingPullRequestUrl: null,
        hasOpenPr: !1,
        includeLocalChanges: v,
        blockedStep: q,
        newBranch: X,
        isWorkflowPending: J,
        onTitleChange: he,
        onDescriptionChange: Te,
        onIncludeLocalChangesChange: Ee,
        onCreate: Y,
        onOpenPullRequest: Z,
      })),
      (e[84] = q),
      (e[85] = _),
      (e[86] = Y),
      (e[87] = v),
      (e[88] = J),
      (e[89] = He),
      (e[90] = Ue),
      (e[91] = We),
      (e[92] = Ge),
      (e[93] = X),
      (e[94] = Z),
      (e[95] = g),
      (e[96] = Q))
    : (Q = e[96]);
  let $;
  return (
    e[97] !== i || e[98] !== Q
      ? (($ = (0, x.jsxs)(ie, {
          open: !0,
          showDialogClose: !1,
          unstyledContent: !0,
          onOpenChange: i,
          children: [Ve, Q],
        })),
        (e[97] = i),
        (e[98] = Q),
        (e[99] = $))
      : ($ = e[99]),
    $
  );
}
var Ae, b, x;
function S() {
  return (S = ee(() => {
    ((Ae = l()),
      c(),
      d(),
      (b = o()),
      n(),
      i(),
      u(),
      _(),
      v(),
      h(),
      y(),
      f(),
      r(),
      e(),
      m(),
      he(),
      g(),
      Te(),
      p(),
      Ee(),
      (x = s()));
  }))();
}
S();
export { ke as GitLabMergeRequestFormDialog };
//# sourceMappingURL=gitlab-merge-request-form-dialog-c6139b80c117.js.map
