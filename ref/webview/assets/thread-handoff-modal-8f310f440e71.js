import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $G as t,
  CEt as n,
  Cht as r,
  Cst as i,
  Cy as a,
  Dlt as o,
  EJt as s,
  Elt as c,
  Fmt as l,
  GJt as u,
  Imt as d,
  KA as f,
  KI as ee,
  KJt as p,
  KNt as m,
  LE as te,
  Lmt as h,
  ME as ne,
  Mst as re,
  Nin as g,
  Nst as _,
  OJt as v,
  Oin as y,
  PE as b,
  QG as x,
  RE as S,
  RK as C,
  Rin as ie,
  Sht as ae,
  Sst as oe,
  Tgt as se,
  UPt as ce,
  UTt as w,
  VI as le,
  Vj as ue,
  YPt as de,
  ZA as T,
  ZS as fe,
  _7t as pe,
  bJt as me,
  cC as E,
  cfn as D,
  d4 as O,
  dQt as he,
  dYt as k,
  eK as A,
  eln as j,
  f7t as M,
  ij as N,
  j1t as ge,
  jEt as _e,
  kmt as ve,
  l0t as ye,
  m7t as be,
  mQt as P,
  oC as xe,
  pC as F,
  qNt as Se,
  qTt as Ce,
  sfn as I,
  tC as L,
  u4 as we,
  u4t as R,
  uYt as z,
  vYt as B,
  wy as V,
  y7t as Te,
  ygt as Ee,
  zK as H,
} from "./app-shared-122c56612a72.js";
import {
  $8t as U,
  $Xt as De,
  Eq as Oe,
  Ght as W,
  Jht as ke,
  Mv as G,
  Tq as Ae,
  Wht as K,
  Xht as je,
  Yht as Me,
  Yln as Ne,
  Zht as Pe,
  bvt as Fe,
  c5t as q,
  eZt as J,
  jv as Ie,
  l5t as Le,
  qht as Re,
  qln as ze,
  s5t as Be,
  t5t as Ve,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ag as He,
  Cg as Ue,
  Ft as We,
  Ig as Ge,
  Lg as Ke,
  Mg as qe,
  Ng as Je,
  Og as Ye,
  Pt as Y,
  Rg as Xe,
  Sg as Ze,
  bg as X,
  jg as Qe,
  kg as $e,
  lh as et,
  uh as tt,
  xg as nt,
} from "./app-primary-1a9a7a89414a.js";
import { n as rt, t as it } from "./use-codex-worktrees-c8780d364ca5.js";
import { c as at, s as ot } from "./git-branch-switcher-5f293be111c5.js";
import { a as st, i as ct } from "./git-branch-switcher-state-ff8df93405e4.js";
function lt(e, t, n, r) {
  let i = (0, dt.c)(9),
    a;
  i[0] === r
    ? (a = i[1])
    : ((a = r === void 0 ? {} : r), (i[0] = r), (i[1] = a));
  let o = a,
    s = e ?? ``,
    c;
  i[2] === s ? (c = i[3]) : ((c = ye(s)), (i[2] = s), (i[3] = c));
  let u;
  i[4] !== n || i[5] !== c
    ? ((u = { cwd: c, operationSource: n }), (i[4] = n), (i[5] = c), (i[6] = u))
    : (u = i[6]);
  let d;
  return (
    i[7] === o
      ? (d = i[8])
      : ((d = { liveQuery: ut, staleTime: 1 / 0, ...o }),
        (i[7] = o),
        (i[8] = d)),
    l(e, t, `list-worktrees`, u, n, d)
  );
}
function ut(e) {
  return { method: `list-worktrees`, params: e };
}
var dt;
function ft() {
  return (ft = e(() => {
    ((dt = I()), B(), ve());
  }))();
}
function pt(e) {
  let n = (0, bt.c)(66),
    {
      open: r,
      onOpenChange: i,
      conversationId: a,
      composerViewState: o,
      conversationTitle: s,
      currentBranch: c,
      cwd: l,
    } = e,
    u = ie(),
    d = nt(a),
    [f, ee] = (0, xt.useState)(null),
    [p, m] = (0, xt.useState)(null),
    te = _e(ge.branchPrefix),
    ne = je({ branchPrefix: te ?? void 0, conversationTitle: s }),
    re = p ?? (c || ne),
    g = re.trim(),
    _ = pe(ue, a),
    y = Se(_),
    b;
  n[0] !== l || n[1] !== y
    ? ((b = { cwd: l, hostConfig: y }), (n[0] = l), (n[1] = y), (n[2] = b))
    : (b = n[2]);
  let { data: x } = h(b, `move_to_local_dialog`),
    S = x?.root ?? null,
    C = S ?? l,
    ae = v(C),
    {
      data: oe,
      isLoading: se,
      isFetching: ce,
    } = lt(S ?? l, y, `move_to_local_dialog`),
    { data: w } = rt(y, `move_to_local_dialog`),
    le = t(y.id),
    { data: de } = Te(Ce),
    T = oe?.worktrees,
    fe;
  n[3] === w?.worktrees
    ? (fe = n[4])
    : ((fe = new Set((w?.worktrees ?? []).map(mt))),
      (n[3] = w?.worktrees),
      (n[4] = fe));
  let me = fe,
    E;
  n[5] !== le || n[6] !== me
    ? ((E = (e) => me.has(v(e)) || he(e, le)),
      (n[5] = le),
      (n[6] = me),
      (n[7] = E))
    : (E = n[7]);
  let D = E,
    O,
    k,
    A,
    j,
    M,
    N;
  if (
    n[8] !== l ||
    n[9] !== D ||
    n[10] !== T ||
    n[11] !== f ||
    n[12] !== C ||
    n[13] !== de?.labels
  ) {
    let e;
    (n[20] === D
      ? (e = n[21])
      : ((e = (e) => !D(e.root)), (n[20] = D), (n[21] = e)),
      (k = Ie({
        cwd: l,
        sourceWorktreeRoot: C,
        repoWorktreeEntries: (T ?? []).filter(e),
      })));
    let t;
    (n[22] === de?.labels
      ? (t = n[23])
      : ((t = de?.labels ?? {}), (n[22] = de?.labels), (n[23] = t)),
      (N = t),
      (j = k.find((e) => e.gitRoot === f) ?? k[0] ?? null));
    let r = j?.workspaceRoot ?? null;
    ((A = r == null ? null : ye(r)),
      (O = j?.gitRoot ?? null),
      (M = O ? v(O) : null),
      (n[8] = l),
      (n[9] = D),
      (n[10] = T),
      (n[11] = f),
      (n[12] = C),
      (n[13] = de?.labels),
      (n[14] = O),
      (n[15] = k),
      (n[16] = A),
      (n[17] = j),
      (n[18] = M),
      (n[19] = N));
  } else
    ((O = n[14]),
      (k = n[15]),
      (A = n[16]),
      (j = n[17]),
      (M = n[18]),
      (N = n[19]));
  let ve = M,
    be = r && O != null,
    P;
  n[24] === be
    ? (P = n[25])
    : ((P = { enabled: be }), (n[24] = be), (n[25] = P));
  let {
      data: xe,
      isLoading: F,
      isFetching: I,
    } = Je(O, y, `move_to_local_dialog`, P),
    L = r && O != null,
    we;
  n[26] === L
    ? (we = n[27])
    : ((we = { enabled: L }), (n[26] = L), (n[27] = we));
  let {
      data: R,
      isLoading: z,
      isFetching: B,
    } = st(O, y, `move_to_local_dialog`, we),
    V = (T ?? []).some((e) => {
      let t = v(e.root);
      return !(
        D(e.root) ||
        e.headRef.type !== `branch` ||
        e.headRef.string !== g ||
        (ve && t === ve) ||
        t === ae
      );
    }),
    Ee =
      R?.type === `success` &&
      R.stagedCount + R.unstagedCount + (R.untrackedCount ?? 0) > 0,
    H =
      se ||
      ce ||
      (O != null &&
        (F ||
          I ||
          z ||
          B ||
          (!Ee && R?.type === `success` && R.untrackedCount == null))),
    U = null;
  if (d != null) U = d;
  else if (se || ce) {
    let e;
    (n[28] === u
      ? (e = n[29])
      : ((e = u.formatMessage({
          id: `localConversation.moveToLocal.disabled.loading`,
          defaultMessage: `Checking available local workspaces…`,
          description: `Tooltip shown when the move to local button is disabled while local worktrees are loading`,
        })),
        (n[28] = u),
        (n[29] = e)),
      (U = e));
  } else if (j == null || A == null) {
    let e;
    (n[30] === u
      ? (e = n[31])
      : ((e = u.formatMessage({
          id: `localConversation.moveToLocal.disabled.noWorkspace`,
          defaultMessage: `No local workspace found for this worktree`,
          description: `Tooltip shown when the move to local button is disabled because no local workspace is available`,
        })),
        (n[30] = u),
        (n[31] = e)),
      (U = e));
  } else if (g.length === 0) {
    let e;
    (n[32] === u
      ? (e = n[33])
      : ((e = u.formatMessage({
          id: `localConversation.moveToLocal.confirm.branchRequired`,
          defaultMessage: `Enter a branch name`,
          description: `Tooltip shown when the move to local button is disabled because no local branch name was entered`,
        })),
        (n[32] = u),
        (n[33] = e)),
      (U = e));
  } else if (g.endsWith(`/`)) {
    let e;
    (n[34] === u
      ? (e = n[35])
      : ((e = u.formatMessage({
          id: `localConversation.moveToLocal.confirm.trailingSlashError`,
          defaultMessage: `Branch name cannot end with “/”`,
          description: `Tooltip shown when the move to local button is disabled because the local branch name ends with a slash`,
        })),
        (n[34] = u),
        (n[35] = e)),
      (U = e));
  } else if (V) {
    let e;
    (n[36] === u
      ? (e = n[37])
      : ((e = u.formatMessage({
          id: `localConversation.moveToLocal.disabled.branchCheckedOut`,
          defaultMessage: `Branch is already checked out in another worktree`,
          description: `Tooltip shown when the move to local button is disabled because the branch is checked out elsewhere`,
        })),
        (n[36] = u),
        (n[37] = e)),
      (U = e));
  } else if (S == null) {
    let e;
    (n[38] === u
      ? (e = n[39])
      : ((e = u.formatMessage({
          id: `localConversation.moveToLocal.confirm.missingWorktreeRoot`,
          defaultMessage: `Unable to resolve the current worktree`,
          description: `Tooltip shown when the move to local button is disabled because the source worktree root is unavailable`,
        })),
        (n[38] = u),
        (n[39] = e)),
      (U = e));
  } else if (O != null && (F || I || z || B)) {
    let e;
    (n[40] === u
      ? (e = n[41])
      : ((e = u.formatMessage({
          id: `localConversation.moveToLocal.confirm.loadingStatus`,
          defaultMessage: `Checking local workspace status…`,
          description: `Tooltip shown when the move to local button is disabled while git status is loading`,
        })),
        (n[40] = u),
        (n[41] = e)),
      (U = e));
  } else if (xe == null) {
    let e;
    (n[42] === u
      ? (e = n[43])
      : ((e = u.formatMessage({
          id: `localConversation.moveToLocal.confirm.missingLocalBranch`,
          defaultMessage: `Unable to determine the current local branch`,
          description: `Tooltip shown when the move to local button is disabled because the current local branch is unavailable`,
        })),
        (n[42] = u),
        (n[43] = e)),
      (U = e));
  } else if (R?.type !== `success`) {
    let e;
    (n[44] === u
      ? (e = n[45])
      : ((e = u.formatMessage({
          id: `localConversation.moveToLocal.confirm.localStatusError`,
          defaultMessage: `Unable to determine whether the local workspace is clean`,
          description: `Tooltip shown when the move to local button is disabled because the local git status check failed`,
        })),
        (n[44] = u),
        (n[45] = e)),
      (U = e));
  } else if (Ee) {
    let e;
    (n[46] === u
      ? (e = n[47])
      : ((e = u.formatMessage({
          id: `localConversation.moveToLocal.confirm.localChangesBlocked`,
          defaultMessage: `Stash or commit your local changes to hand off`,
          description: `Tooltip shown when the move-to-local button is disabled because the destination workspace has local changes; Stash means the Git stash operation, as distinct from staging files`,
        })),
        (n[46] = u),
        (n[47] = e)),
      (U = e));
  }
  let De = y.kind === `local` ? `local` : `remote`,
    Oe;
  n[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Oe = () => {
        m(null);
      }),
      (n[48] = Oe))
    : (Oe = n[48]);
  let W;
  return (
    n[49] !== o ||
    n[50] !== U ||
    n[51] !== a ||
    n[52] !== l ||
    n[53] !== H ||
    n[54] !== re ||
    n[55] !== O ||
    n[56] !== k ||
    n[57] !== A ||
    n[58] !== i ||
    n[59] !== r ||
    n[60] !== j ||
    n[61] !== De ||
    n[62] !== g ||
    n[63] !== N ||
    n[64] !== S
      ? ((W = (0, Z.jsx)(ht, {
          open: r,
          onOpenChange: i,
          conversationId: a,
          composerViewState: o,
          localBranch: re,
          trimmedLocalBranch: g,
          onChangeLocalBranch: m,
          cwd: l,
          localTargets: k,
          selectedLocalTarget: j,
          onChangeLocalTarget: ee,
          workspaceRootLabels: N,
          isLoadingBlocked: H,
          confirmDisabledReason: U,
          localGitRoot: O,
          localWorkspaceCwd: A,
          worktreeRoot: S,
          destinationLabel: De,
          onResetLocalBranch: Oe,
        })),
        (n[49] = o),
        (n[50] = U),
        (n[51] = a),
        (n[52] = l),
        (n[53] = H),
        (n[54] = re),
        (n[55] = O),
        (n[56] = k),
        (n[57] = A),
        (n[58] = i),
        (n[59] = r),
        (n[60] = j),
        (n[61] = De),
        (n[62] = g),
        (n[63] = N),
        (n[64] = S),
        (n[65] = W))
      : (W = n[65]),
    W
  );
}
function mt(e) {
  return v(e.dir);
}
function ht(e) {
  let t = (0, bt.c)(197),
    {
      open: n,
      onOpenChange: r,
      conversationId: i,
      composerViewState: o,
      localBranch: s,
      trimmedLocalBranch: c,
      onChangeLocalBranch: l,
      cwd: u,
      localTargets: d,
      selectedLocalTarget: f,
      onChangeLocalTarget: ee,
      workspaceRootLabels: p,
      isLoadingBlocked: m,
      confirmDisabledReason: h,
      localGitRoot: _,
      localWorkspaceCwd: v,
      worktreeRoot: y,
      destinationLabel: b,
      onResetLocalBranch: x,
    } = e,
    S = ie(),
    [C, ae] = (0, xt.useState)(``),
    [se, ce] = (0, xt.useState)(null),
    w;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (e) => {
        ce(e?.closest(`.codex-dialog`) ?? null);
      }),
      (t[0] = w))
    : (w = t[0]);
  let le = w,
    ue = pe(N, i) ?? !1,
    { activeOperationId: de } = Me(),
    T = ke(i),
    {
      addToLocalOperation: me,
      closeActiveOperation: D,
      removeOperation: O,
      openOperation: he,
      updateOperation: k,
    } = Re(),
    A = de === T?.id,
    j = n || A,
    M = h != null || _ == null || v == null || y == null,
    ge;
  t[1] === b
    ? (ge = t[2])
    : ((ge =
        b === `local`
          ? (0, Z.jsx)(g, {
              id: `localConversation.moveToLocal.modal.bringChangesBack`,
              defaultMessage: `Bring changes back`,
              description: `Primary action that brings worktree changes back to a local checkout`,
            })
          : (0, Z.jsx)(g, {
              id: `localConversation.moveToLocal.modal.continue`,
              defaultMessage: `Hand off`,
              description: `Primary action in the move-to-local modal`,
            })),
      (t[1] = b),
      (t[2] = ge));
  let _e = ge,
    ve,
    ye,
    be,
    P,
    F,
    Se,
    Ce,
    I,
    L,
    we,
    R,
    z,
    B,
    V,
    Te,
    Ee,
    H,
    U,
    Oe,
    W,
    G,
    Ae,
    K,
    je,
    Ne,
    Pe,
    Fe,
    q,
    J,
    Ie;
  if (
    t[3] !== me ||
    t[4] !== D ||
    t[5] !== o ||
    t[6] !== i ||
    t[7] !== u ||
    t[8] !== b ||
    t[9] !== j ||
    t[10] !== S ||
    t[11] !== A ||
    t[12] !== M ||
    t[13] !== s ||
    t[14] !== _ ||
    t[15] !== C ||
    t[16] !== d ||
    t[17] !== v ||
    t[18] !== l ||
    t[19] !== ee ||
    t[20] !== r ||
    t[21] !== x ||
    t[22] !== n ||
    t[23] !== he ||
    t[24] !== T ||
    t[25] !== se ||
    t[26] !== O ||
    t[27] !== f ||
    t[28] !== c ||
    t[29] !== k ||
    t[30] !== p ||
    t[31] !== y
  ) {
    K = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e =
          f == null
            ? null
            : yt({ workspaceRoot: f.workspaceRoot, workspaceRootLabels: p }),
        m = f == null || d.length <= 1,
        h;
      (t[62] === p
        ? (h = t[63])
        : ((h = (e) => ({
            target: e,
            label: yt({
              workspaceRoot: e.workspaceRoot,
              workspaceRootLabels: p,
            }),
          })),
          (t[62] = p),
          (t[63] = h)),
        (F = We(d.map(h), C, vt)));
      let ne;
      t[64] === S
        ? (ne = t[65])
        : ((ne = S.formatMessage({
            id: `localConversation.moveToLocal.modal.projectSearch`,
            defaultMessage: `Search workspaces`,
            description: `Accessible label and placeholder for searching handoff workspace targets`,
          })),
          (t[64] = S),
          (t[65] = ne));
      let ie = ne,
        ce;
      t[66] !== me ||
      t[67] !== o ||
      t[68] !== i ||
      t[69] !== u ||
      t[70] !== M ||
      t[71] !== _ ||
      t[72] !== v ||
      t[73] !== r ||
      t[74] !== x ||
      t[75] !== c ||
      t[76] !== y
        ? ((ce = () => {
            M ||
              (me({
                sourceConversationId: i,
                sourceBranch: c,
                localBranch: c,
                request: {
                  cwd: u,
                  localGitRoot: _,
                  localWorkspaceRoot: v,
                  worktreeRoot: y,
                },
                stepIds: [
                  `stash-source-changes`,
                  `detach-worktree-branch`,
                  `checkout-local-branch`,
                  `apply-changes-to-local`,
                  `switching-thread`,
                ],
                composerViewState: o,
              }),
              ae(``),
              r(!1),
              x());
          }),
          (t[66] = me),
          (t[67] = o),
          (t[68] = i),
          (t[69] = u),
          (t[70] = M),
          (t[71] = _),
          (t[72] = v),
          (t[73] = r),
          (t[74] = x),
          (t[75] = c),
          (t[76] = y),
          (t[77] = ce))
        : (ce = t[77]);
      let w = ce,
        ue;
      t[78] !== D ||
      t[79] !== A ||
      t[80] !== r ||
      t[81] !== x ||
      t[82] !== T ||
      t[83] !== O
        ? ((ue = (e) => {
            if ((e || ae(``), !e && A)) {
              if (T?.status === `success` || T?.status === `error`) {
                (O(T.id), r(!1));
                return;
              }
              if (T?.status === `warning`) {
                (O(T.id), r(!1));
                return;
              }
              (D(), r(!1));
              return;
            }
            (e || x(), r(e));
          }),
          (t[78] = D),
          (t[79] = A),
          (t[80] = r),
          (t[81] = x),
          (t[82] = T),
          (t[83] = O),
          (t[84] = ue))
        : (ue = t[84]);
      let de = ue;
      if (A && T != null) {
        let e;
        t[85] !== D || t[86] !== T.id || t[87] !== T.status || t[88] !== O
          ? ((e = () => {
              if (T.status === `success` || T.status === `error`) {
                O(T.id);
                return;
              }
              if (T.status === `warning`) {
                O(T.id);
                return;
              }
              D();
            }),
            (t[85] = D),
            (t[86] = T.id),
            (t[87] = T.status),
            (t[88] = O),
            (t[89] = e))
          : (e = t[89]);
        let n;
        t[90] !== he || t[91] !== T.id || t[92] !== k
          ? ((n = () => {
              (k(T.id, _t), he(T.id));
            }),
            (t[90] = he),
            (t[91] = T.id),
            (t[92] = k),
            (t[93] = n))
          : (n = t[93]);
        let r;
        t[94] !== T || t[95] !== e || t[96] !== n
          ? ((r = (0, Z.jsx)(Ze, { operation: T, onClose: e, onRetry: n })),
            (t[94] = T),
            (t[95] = e),
            (t[96] = n),
            (t[97] = r))
          : (r = t[97]);
        let i;
        (t[98] !== j || t[99] !== de || t[100] !== r
          ? ((i = (0, Z.jsx)(fe, {
              size: `compact`,
              open: j,
              onOpenChange: de,
              children: r,
            })),
            (t[98] = j),
            (t[99] = de),
            (t[100] = r),
            (t[101] = i))
          : (i = t[101]),
          (K = i));
        break bb0;
      }
      ((P = fe),
        (Oe = `compact`),
        (W = `visible`),
        (G = n),
        (Ae = de),
        (be = He.Root),
        (Te = `form`),
        (Ee = `gap-5`),
        t[102] === w
          ? (H = t[103])
          : ((H = (e) => {
              (e.preventDefault(), w());
            }),
            (t[102] = w),
            (t[103] = H)),
        t[104] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((U = (0, Z.jsx)(He.Header, {
              icon: (0, Z.jsx)(te, {
                className: `rotate-90 text-default`,
                "aria-hidden": !1,
                asset: a,
              }),
            })),
            (t[104] = U))
          : (U = t[104]),
        (B = `flex flex-col gap-5`));
      let pe;
      t[105] === b
        ? (pe = t[106])
        : ((pe = (0, Z.jsx)(He.Title, {
            children: (0, Z.jsx)(g, {
              id: `localConversation.moveToLocal.modal.titleByDestination`,
              defaultMessage: `{destinationLabel, select, local {Bring changes back to local checkout} remote {Hand off chat to remote} other {Hand off chat to remote}}`,
              description: `Title for the move-to-local confirmation modal`,
              values: { destinationLabel: b },
            }),
          })),
          (t[105] = b),
          (t[106] = pe));
      let N;
      t[107] !== S || t[108] !== s || t[109] !== l
        ? ((N = () =>
            (0, Z.jsx)(`input`, {
              className: `mx-1 inline-flex h-8 w-48 rounded-lg bg-text/5 px-2 py-0.5 align-middle text-base leading-6 text-default outline-none`,
              autoFocus: !0,
              value: s,
              onChange: (e) => {
                l($e(e.target.value));
              },
              "aria-label": S.formatMessage({
                id: `localConversation.moveToLocal.modal.branchAriaLabel`,
                defaultMessage: `Local branch name`,
                description: `Aria label for the branch name input in the move-to-local modal`,
              }),
            })),
          (t[107] = S),
          (t[108] = s),
          (t[109] = l),
          (t[110] = N))
        : (N = t[110]);
      let ge;
      (t[111] !== b || t[112] !== N
        ? ((ge = (0, Z.jsx)(`p`, {
            className: `text-base leading-6 tracking-[-0.13px] text-codex-description`,
            children: (0, Z.jsx)(g, {
              id: `localConversation.moveToLocal.modal.subtitleWithBranchControl`,
              defaultMessage: `{destinationLabel, select, local {Check out branch <branchControl></branchControl> in a local workspace and detach it from worktree.} remote {Check out branch <branchControl></branchControl> in a remote workspace and detach it from worktree.} other {Check out branch <branchControl></branchControl> in a remote workspace and detach it from worktree.}}`,
              description: `Subtitle containing the editable branch name control in the move-to-local confirmation modal`,
              values: { destinationLabel: b, branchControl: N },
            }),
          })),
          (t[111] = b),
          (t[112] = N),
          (t[113] = ge))
        : (ge = t[113]),
        t[114] !== pe || t[115] !== ge
          ? ((V = (0, Z.jsxs)(`div`, {
              className: `flex flex-col gap-3`,
              children: [pe, ge],
            })),
            (t[114] = pe),
            (t[115] = ge),
            (t[116] = V))
          : (V = t[116]),
        (R = `flex flex-col items-start gap-2 text-base leading-6 tracking-[-0.13px]`),
        t[117] === b
          ? (z = t[118])
          : ((z = (0, Z.jsx)(`span`, {
              className: `text-codex-description`,
              children: (0, Z.jsx)(g, {
                id: `localConversation.moveToLocal.modal.projectPrefixByDestination`,
                defaultMessage: `{destinationLabel, select, local {Bringing changes back to local checkout} remote {Handing off to remote workspace} other {Handing off to remote workspace}}`,
                description: `Text shown before the project selector in the move-to-local modal`,
                values: { destinationLabel: b },
              }),
            })),
            (t[117] = b),
            (t[118] = z)),
        (L = le),
        (we = `w-full`),
        (ye = xe),
        (Pe = `center`),
        (Fe = `list`),
        (q = `w-[var(--radix-dropdown-menu-trigger-width)] overflow-hidden`),
        (J = `opaque`),
        t[119] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ie = (e) => {
              e || ae(``);
            }),
            (t[119] = Ie))
          : (Ie = t[119]),
        (Se = se));
      let _e =
          f == null
            ? void 0
            : S.formatMessage(
                {
                  id: `localConversation.moveToLocal.modal.projectSelectorAriaLabelWithPath`,
                  defaultMessage: `{destinationLabel, select, local {Local workspace: {workspaceLabel}, {workspacePath}} remote {Remote workspace: {workspaceLabel}, {workspacePath}} other {Remote workspace: {workspaceLabel}, {workspacePath}}}`,
                  description: `Accessible label for the workspace selector in the move-to-local modal`,
                },
                {
                  destinationLabel: b,
                  workspaceLabel: e,
                  workspacePath: f.workspaceRoot,
                },
              ),
        De;
      (t[120] === e
        ? (De = t[121])
        : ((De =
            e == null
              ? (0, Z.jsx)(`span`, {
                  className: `min-w-0 flex-1 truncate text-start text-codex-description`,
                  children: (0, Z.jsx)(g, {
                    id: `localConversation.moveToLocal.modal.projectPlaceholder`,
                    defaultMessage: `No local workspace found`,
                    description: `Placeholder shown when the move-to-local modal cannot find a local workspace target`,
                  }),
                })
              : (0, Z.jsxs)(`span`, {
                  className: `flex min-w-0 items-center gap-1.5`,
                  children: [
                    (0, Z.jsx)(`span`, {
                      className: `w-full min-w-0 truncate text-end text-default [direction:rtl]`,
                      children: (0, Z.jsx)(`span`, {
                        className: `block w-full text-start [direction:ltr] [unicode-bidi:plaintext]`,
                        children: e,
                      }),
                    }),
                    (0, Z.jsx)(te, {
                      className: `shrink-0 text-codex-description`,
                      "aria-hidden": !1,
                      asset: oe,
                    }),
                  ],
                })),
          (t[120] = e),
          (t[121] = De)),
        t[122] !== m || t[123] !== _e || t[124] !== De
          ? ((Ce = (0, Z.jsx)(`button`, {
              type: `button`,
              className: `flex w-full min-w-0 items-center gap-1.5 rounded-lg bg-text/5 px-2 py-0.5 text-base leading-6 font-medium tracking-[-0.13px] text-default`,
              "aria-label": _e,
              disabled: m,
              children: De,
            })),
            (t[122] = m),
            (t[123] = _e),
            (t[124] = De),
            (t[125] = Ce))
          : (Ce = t[125]));
      let ke;
      (t[126] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ke = (e) => {
            ae(e.target.value);
          }),
          (t[126] = ke))
        : (ke = t[126]),
        t[127] !== C || t[128] !== ie
          ? ((I = (0, Z.jsx)(E.SearchInput, {
              "aria-label": ie,
              className: `shrink-0`,
              inputClassName: `font-medium`,
              placeholder: ie,
              variant: `inset`,
              value: C,
              onChange: ke,
              onKeyDown: gt,
            })),
            (t[127] = C),
            (t[128] = ie),
            (t[129] = I))
          : (I = t[129]),
        (ve = E.Section),
        (je = `min-h-0 flex-1 overflow-y-auto`));
      let Me;
      (t[130] !== ee || t[131] !== f?.gitRoot
        ? ((Me = (e) => {
            let { target: t, label: n } = e,
              r = t.gitRoot === f?.gitRoot;
            return (0, Z.jsx)(
              E.Item,
              {
                "aria-current": r ? `true` : void 0,
                rightIconAsset: r ? re : void 0,
                tooltipText: t.workspaceRoot,
                tooltipAlign: `start`,
                SubText: (0, Z.jsx)(`span`, {
                  className: `text-xs text-codex-description`,
                  children: t.workspaceRoot,
                }),
                onSelect: () => {
                  ee(t.gitRoot);
                },
                children: (0, Z.jsx)(`span`, {
                  className: `block truncate font-medium`,
                  children: n,
                }),
              },
              t.gitRoot,
            );
          }),
          (t[130] = ee),
          (t[131] = f?.gitRoot),
          (t[132] = Me))
        : (Me = t[132]),
        (Ne = F.map(Me)));
    }
    ((t[3] = me),
      (t[4] = D),
      (t[5] = o),
      (t[6] = i),
      (t[7] = u),
      (t[8] = b),
      (t[9] = j),
      (t[10] = S),
      (t[11] = A),
      (t[12] = M),
      (t[13] = s),
      (t[14] = _),
      (t[15] = C),
      (t[16] = d),
      (t[17] = v),
      (t[18] = l),
      (t[19] = ee),
      (t[20] = r),
      (t[21] = x),
      (t[22] = n),
      (t[23] = he),
      (t[24] = T),
      (t[25] = se),
      (t[26] = O),
      (t[27] = f),
      (t[28] = c),
      (t[29] = k),
      (t[30] = p),
      (t[31] = y),
      (t[32] = ve),
      (t[33] = ye),
      (t[34] = be),
      (t[35] = P),
      (t[36] = F),
      (t[37] = Se),
      (t[38] = Ce),
      (t[39] = I),
      (t[40] = L),
      (t[41] = we),
      (t[42] = R),
      (t[43] = z),
      (t[44] = B),
      (t[45] = V),
      (t[46] = Te),
      (t[47] = Ee),
      (t[48] = H),
      (t[49] = U),
      (t[50] = Oe),
      (t[51] = W),
      (t[52] = G),
      (t[53] = Ae),
      (t[54] = K),
      (t[55] = je),
      (t[56] = Ne),
      (t[57] = Pe),
      (t[58] = Fe),
      (t[59] = q),
      (t[60] = J),
      (t[61] = Ie));
  } else
    ((ve = t[32]),
      (ye = t[33]),
      (be = t[34]),
      (P = t[35]),
      (F = t[36]),
      (Se = t[37]),
      (Ce = t[38]),
      (I = t[39]),
      (L = t[40]),
      (we = t[41]),
      (R = t[42]),
      (z = t[43]),
      (B = t[44]),
      (V = t[45]),
      (Te = t[46]),
      (Ee = t[47]),
      (H = t[48]),
      (U = t[49]),
      (Oe = t[50]),
      (W = t[51]),
      (G = t[52]),
      (Ae = t[53]),
      (K = t[54]),
      (je = t[55]),
      (Ne = t[56]),
      (Pe = t[57]),
      (Fe = t[58]),
      (q = t[59]),
      (J = t[60]),
      (Ie = t[61]));
  if (K !== Symbol.for(`react.early_return_sentinel`)) return K;
  let Le;
  t[133] === F.length
    ? (Le = t[134])
    : ((Le =
        F.length === 0
          ? (0, Z.jsx)(E.Message, {
              centered: !0,
              children: (0, Z.jsx)(g, {
                id: `localConversation.moveToLocal.modal.noProjectsFound`,
                defaultMessage: `No workspaces found`,
                description: `Shown when searching handoff workspace targets returns no results`,
              }),
            })
          : null),
      (t[133] = F.length),
      (t[134] = Le));
  let ze;
  t[135] !== ve || t[136] !== Le || t[137] !== je || t[138] !== Ne
    ? ((ze = (0, Z.jsxs)(ve, { className: je, children: [Ne, Le] })),
      (t[135] = ve),
      (t[136] = Le),
      (t[137] = je),
      (t[138] = Ne),
      (t[139] = ze))
    : (ze = t[139]);
  let Be;
  t[140] !== ye ||
  t[141] !== Se ||
  t[142] !== Ce ||
  t[143] !== I ||
  t[144] !== ze ||
  t[145] !== Pe ||
  t[146] !== Fe ||
  t[147] !== q ||
  t[148] !== J ||
  t[149] !== Ie
    ? ((Be = (0, Z.jsxs)(ye, {
        align: Pe,
        contentMaxHeight: Fe,
        contentClassName: q,
        surface: J,
        onOpenChange: Ie,
        portalContainer: Se,
        triggerButton: Ce,
        children: [I, ze],
      })),
      (t[140] = ye),
      (t[141] = Se),
      (t[142] = Ce),
      (t[143] = I),
      (t[144] = ze),
      (t[145] = Pe),
      (t[146] = Fe),
      (t[147] = q),
      (t[148] = J),
      (t[149] = Ie),
      (t[150] = Be))
    : (Be = t[150]);
  let Ve;
  t[151] === f
    ? (Ve = t[152])
    : ((Ve =
        f == null
          ? null
          : (0, Z.jsx)(`p`, {
              className: `mt-2 max-h-20 overflow-y-auto text-xs leading-5 break-all text-codex-description select-text`,
              children: f.workspaceRoot,
            })),
      (t[151] = f),
      (t[152] = Ve));
  let Ue;
  t[153] !== L || t[154] !== we || t[155] !== Be || t[156] !== Ve
    ? ((Ue = (0, Z.jsxs)(`div`, { ref: L, className: we, children: [Be, Ve] })),
      (t[153] = L),
      (t[154] = we),
      (t[155] = Be),
      (t[156] = Ve),
      (t[157] = Ue))
    : (Ue = t[157]);
  let Ge;
  t[158] !== R || t[159] !== z || t[160] !== Ue
    ? ((Ge = (0, Z.jsxs)(`div`, { className: R, children: [z, Ue] })),
      (t[158] = R),
      (t[159] = z),
      (t[160] = Ue),
      (t[161] = Ge))
    : (Ge = t[161]);
  let Ke;
  t[162] !== B || t[163] !== V || t[164] !== Ge
    ? ((Ke = (0, Z.jsxs)(`div`, { className: B, children: [V, Ge] })),
      (t[162] = B),
      (t[163] = V),
      (t[164] = Ge),
      (t[165] = Ke))
    : (Ke = t[165]);
  let qe;
  t[166] === ue
    ? (qe = t[167])
    : ((qe = ue
        ? (0, Z.jsxs)(`div`, {
            className: `flex items-start gap-2 text-base leading-6 tracking-[-0.13px] text-default`,
            children: [
              (0, Z.jsx)(De, {
                className: `icon-sm mt-1 shrink-0 text-warning`,
              }),
              (0, Z.jsx)(g, {
                id: `localConversation.threadHandoff.runningWarning`,
                defaultMessage: `This chat is running, so handing it off will interrupt the current response`,
                description: `Warning shown in task handoff confirmation dialogs when the source task is still running`,
              }),
            ],
          })
        : null),
      (t[166] = ue),
      (t[167] = qe));
  let Je;
  t[168] !== _e || t[169] !== m
    ? ((Je = m
        ? (0, Z.jsx)(g, {
            id: `localConversation.moveToLocal.modal.loading`,
            defaultMessage: `Checking for ability to hand off…`,
            description: `Button label shown while move-to-local is waiting on required data before it can continue`,
          })
        : _e),
      (t[168] = _e),
      (t[169] = m),
      (t[170] = Je))
    : (Je = t[170]);
  let Ye;
  t[171] !== M || t[172] !== m || t[173] !== Je
    ? ((Ye = (0, Z.jsx)(ne, {
        className: `h-11 w-full justify-center rounded-full px-4 text-base font-medium`,
        color: `primary`,
        disabled: M,
        loading: m,
        type: `submit`,
        children: Je,
      })),
      (t[171] = M),
      (t[172] = m),
      (t[173] = Je),
      (t[174] = Ye))
    : (Ye = t[174]);
  let Y;
  t[175] !== h || t[176] !== m
    ? ((Y =
        h != null && !m
          ? (0, Z.jsx)(`p`, {
              className: `text-center text-base leading-6 tracking-[-0.13px] text-danger`,
              children: h,
            })
          : null),
      (t[175] = h),
      (t[176] = m),
      (t[177] = Y))
    : (Y = t[177]);
  let Xe;
  t[178] !== qe || t[179] !== Ye || t[180] !== Y
    ? ((Xe = (0, Z.jsx)(He.Footer, {
        className: `flex-col items-stretch gap-3`,
        right: (0, Z.jsxs)(`div`, {
          className: `flex w-full flex-col gap-3`,
          children: [qe, Ye, Y],
        }),
      })),
      (t[178] = qe),
      (t[179] = Ye),
      (t[180] = Y),
      (t[181] = Xe))
    : (Xe = t[181]);
  let X;
  t[182] !== be ||
  t[183] !== Te ||
  t[184] !== Ee ||
  t[185] !== H ||
  t[186] !== U ||
  t[187] !== Ke ||
  t[188] !== Xe
    ? ((X = (0, Z.jsxs)(be, {
        as: Te,
        className: Ee,
        onSubmit: H,
        children: [U, Ke, Xe],
      })),
      (t[182] = be),
      (t[183] = Te),
      (t[184] = Ee),
      (t[185] = H),
      (t[186] = U),
      (t[187] = Ke),
      (t[188] = Xe),
      (t[189] = X))
    : (X = t[189]);
  let Qe;
  return (
    t[190] !== P ||
    t[191] !== Oe ||
    t[192] !== W ||
    t[193] !== G ||
    t[194] !== Ae ||
    t[195] !== X
      ? ((Qe = (0, Z.jsx)(P, {
          size: Oe,
          contentOverflow: W,
          open: G,
          onOpenChange: Ae,
          children: X,
        })),
        (t[190] = P),
        (t[191] = Oe),
        (t[192] = W),
        (t[193] = G),
        (t[194] = Ae),
        (t[195] = X),
        (t[196] = Qe))
      : (Qe = t[196]),
    Qe
  );
}
function gt(e) {
  e.key === `Enter` && !e.nativeEvent.isComposing && e.preventDefault();
}
function _t(e) {
  Object.assign(e, W(e));
}
function vt(e) {
  let { target: t, label: n } = e;
  return [n, t.gitRoot, t.workspaceRoot];
}
function yt({ workspaceRoot: e, workspaceRootLabels: t }) {
  let n = v(e);
  return (
    (t[e]?.trim() ?? t[n]?.trim() ?? ``) ||
    e
      .split(/[/\\]+/)
      .filter(Boolean)
      .at(-1) ||
    e
  );
}
var bt, xt, Z;
function St() {
  return (St = e(() => {
    ((bt = I()),
      V(),
      _(),
      i(),
      M(),
      B(),
      (xt = D()),
      y(),
      T(),
      b(),
      L(),
      F(),
      S(),
      it(),
      qe(),
      d(),
      ct(),
      ft(),
      x(),
      J(),
      Y(),
      Qe(),
      w(),
      n(),
      m(),
      s(),
      Ye(),
      Pe(),
      G(),
      Ue(),
      K(),
      X(),
      (Z = j()));
  }))();
}
function Ct(e) {
  let t = (0, Mt.c)(117),
    {
      open: n,
      onOpenChange: i,
      conversationId: o,
      composerViewState: s,
      conversationTitle: l,
      currentBranch: d,
      cwd: f,
      getActiveWorkspaceRoots: ee,
    } = e,
    p = be(u),
    m = ie(),
    re = nt(o),
    _ = pe(N, o) ?? !1,
    v = pe(ue, o),
    y = Se(v),
    [b, x] = (0, Nt.useState)(null),
    [S, C] = (0, Nt.useState)(null),
    [ae, ce] = (0, Nt.useState)(null),
    [w, T] = (0, Nt.useState)(null),
    { activeOperationId: D } = Me(),
    O = ke(o),
    {
      addToWorktreeOperation: he,
      closeActiveOperation: j,
      removeOperation: M,
      openOperation: ve,
      updateOperation: P,
    } = Re(),
    F = D === O?.id,
    Ce = n || F,
    { data: I } = tt(f, y, `move_to_worktree_dialog`),
    L;
  t[0] !== f || t[1] !== y
    ? ((L = { cwd: f, hostConfig: y }), (t[0] = f), (t[1] = y), (t[2] = L))
    : (L = t[2]);
  let R = n && y.id === `local`,
    z;
  t[3] === R ? (z = t[4]) : ((z = { enabled: R }), (t[3] = R), (t[4] = z));
  let { data: B } = h(L, `move_to_worktree_dialog`, z),
    V = n && y.id === `local`,
    Te;
  t[5] === V ? (Te = t[6]) : ((Te = { enabled: V }), (t[5] = V), (t[6] = Te));
  let { data: Ee } = lt(f, y, `move_to_worktree_dialog`, Te),
    H = n && y.id === `local`,
    U;
  t[7] === H ? (U = t[8]) : ((U = { enabled: H }), (t[7] = H), (t[8] = U));
  let { data: W } = A(y.id, U),
    G = W?.worktreesSegment ?? null,
    Ae = _e(ge.branchPrefix),
    K;
  t[9] === n ? (K = t[10]) : ((K = { enabled: n }), (t[9] = n), (t[10] = K));
  let {
      data: Ne,
      isLoading: Pe,
      isFetching: Fe,
    } = Je(f, y, `move_to_worktree_dialog`, K),
    q;
  t[11] !== o || t[12] !== f || t[13] !== G
    ? ((q = [`move-thread`, `to-worktree`, `resolve-owned-worktree`, o, f, G]),
      (t[11] = o),
      (t[12] = f),
      (t[13] = G),
      (t[14] = q))
    : (q = t[14]);
  let J;
  t[15] !== o || t[16] !== f || t[17] !== y || t[18] !== G
    ? ((J = () =>
        r(`git`).request({
          method: `resolve-worktree-for-thread`,
          params: {
            cwd: f,
            conversationId: o,
            hostConfig: y,
            operationSource: `move_to_worktree_dialog`,
            worktreesRoot: G,
          },
        })),
      (t[15] = o),
      (t[16] = f),
      (t[17] = y),
      (t[18] = G),
      (t[19] = J))
    : (J = t[19]);
  let Ue = n && G != null,
    We;
  t[20] !== J || t[21] !== Ue || t[22] !== q
    ? ((We = { queryKey: q, queryFn: J, enabled: Ue, staleTime: 0 }),
      (t[20] = J),
      (t[21] = Ue),
      (t[22] = q),
      (t[23] = We))
    : (We = t[23]);
  let { data: Ge, isLoading: Ke } = k(We),
    qe =
      B?.root == null || G == null
        ? []
        : (Ee?.worktrees.filter((e) =>
            kt({
              managedWorktreesRoot: G,
              ownedWorktreeRoot: Ge?.worktreeGitRoot,
              sourceRoot: B.root,
              worktree: e,
            }),
          ) ?? []),
    Ye;
  t[24] === w
    ? (Ye = t[25])
    : ((Ye = (e) => e.root === w), (t[24] = w), (t[25] = Ye));
  let Y = qe.find(Ye),
    Xe = Ne != null && Ne === d,
    X = I != null && d === I,
    Qe = Xe && !X,
    $e = Pe || Fe,
    et = n && Qe,
    rt;
  t[26] === et
    ? (rt = t[27])
    : ((rt = { enabled: et }), (t[26] = et), (t[27] = rt));
  let {
      data: it,
      isLoading: ot,
      isFetching: st,
      isError: ct,
      refetch: ut,
    } = at(f, y, `move_to_worktree_dialog`, rt),
    dt = it === void 0 ? [] : it,
    ft = n && X,
    pt;
  t[28] === ft
    ? (pt = t[29])
    : ((pt = { enabled: ft }), (t[28] = ft), (t[29] = pt));
  let { data: mt } = at(f, y, `move_to_worktree_dialog`, pt),
    ht = mt === void 0 ? [] : mt,
    gt = Ge?.worktreeGitRoot != null && Ge?.worktreeWorkspaceRoot != null,
    _t;
  t[30] === d
    ? (_t = t[31])
    : ((_t = (e) => !d || e !== d), (t[30] = d), (t[31] = _t));
  let vt = jt({ branches: dt, defaultBranch: I ?? null }).filter(_t),
    yt = ot || st,
    bt = je({ branchPrefix: Ae ?? void 0, conversationTitle: l }),
    xt = Qe && b && vt.includes(b) ? b : Qe ? (vt[0] ?? null) : null,
    Z = X ? (ae ?? bt) : d,
    St = Z.trim(),
    Ct = St.length === 0,
    At = St.endsWith(`/`),
    Pt = I != null && St === I,
    Ft = X && St.length > 0 && ht.includes(St),
    It = Y == null && ($e || Ke || (Qe && yt)),
    $ = null;
  if (re != null) $ = re;
  else if (Y != null) {
    if (_) {
      let e;
      (t[32] === m
        ? (e = t[33])
        : ((e = m.formatMessage({
            id: `localConversation.moveToWorktree.modal.existingWorktreeRunning`,
            defaultMessage: `Wait for the current response to finish before moving this chat`,
            description: `Reason an existing-worktree handoff is disabled while the current chat is still running`,
          })),
          (t[32] = m),
          (t[33] = e)),
        ($ = e));
    }
  } else if (It) {
    let e;
    (t[34] === m
      ? (e = t[35])
      : ((e = m.formatMessage({
          id: `localConversation.moveToWorktree.modal.loading`,
          defaultMessage: `Checking for ability to hand off…`,
          description: `Button label shown while move-to-worktree is waiting on required data before it can continue`,
        })),
        (t[34] = m),
        (t[35] = e)),
      ($ = e));
  } else if (X && Ct) {
    let e;
    (t[36] === m
      ? (e = t[37])
      : ((e = m.formatMessage({
          id: `localConversation.moveToWorktree.modal.worktreeBranchRequired`,
          defaultMessage: `Enter a worktree branch name.`,
          description: `Inline validation message shown above the move-to-worktree CTA when the worktree branch name is empty`,
        })),
        (t[36] = m),
        (t[37] = e)),
      ($ = e));
  } else if (At) {
    let e;
    (t[38] === m
      ? (e = t[39])
      : ((e = m.formatMessage({
          id: `localConversation.moveToWorktree.modal.trailingSlashError`,
          defaultMessage: `Branch name cannot end with “/”.`,
          description: `Validation message shown when the worktree branch name ends with a slash`,
        })),
        (t[38] = m),
        (t[39] = e)),
      ($ = e));
  } else if (Pt) {
    let e;
    (t[40] === m
      ? (e = t[41])
      : ((e = m.formatMessage({
          id: `localConversation.moveToWorktree.modal.defaultBranchError`,
          defaultMessage: `Worktree branch must be different from the default branch.`,
          description: `Validation message shown when the entered worktree branch equals the default branch`,
        })),
        (t[40] = m),
        (t[41] = e)),
      ($ = e));
  } else if (Ft) {
    let e;
    (t[42] === m
      ? (e = t[43])
      : ((e = m.formatMessage({
          id: `localConversation.moveToWorktree.modal.branchAlreadyExistsError`,
          defaultMessage: `Branch already exists.`,
          description: `Validation message shown when the entered worktree branch already exists`,
        })),
        (t[42] = m),
        (t[43] = e)),
      ($ = e));
  } else if (Qe && xt == null) {
    let e;
    (t[44] !== m || t[45] !== ct
      ? ((e = ct
          ? m.formatMessage({
              id: `localConversation.moveToWorktree.modal.branchesError`,
              defaultMessage: `Unable to load branches`,
              description: `Error shown in the move-to-worktree modal when branch list fails to load`,
            })
          : m.formatMessage({
              id: `localConversation.moveToWorktree.modal.noTargetBranch`,
              defaultMessage: `No other local branches are available`,
              description: `Message shown when no local branch can be selected for checkout before moving to a worktree`,
            })),
        (t[44] = m),
        (t[45] = ct),
        (t[46] = e))
      : (e = t[46]),
      ($ = e));
  }
  let Lt = $ != null,
    Rt;
  t[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Rt = () => {
        (x(null), ce(null), T(null));
      }),
      (t[47] = Rt))
    : (Rt = t[47]);
  let zt = Rt,
    Bt;
  t[48] !== j || t[49] !== F || t[50] !== i || t[51] !== O || t[52] !== M
    ? ((Bt = (e) => {
        if (!e && F) {
          if (O?.status === `success` || O?.status === `error`) {
            (M(O.id), i(!1));
            return;
          }
          if (O?.status === `warning`) {
            (M(O.id), i(!1));
            return;
          }
          (j(), i(!1));
          return;
        }
        (e || zt(), i(e));
      }),
      (t[48] = j),
      (t[49] = F),
      (t[50] = i),
      (t[51] = O),
      (t[52] = M),
      (t[53] = Bt))
    : (Bt = t[53]);
  let Vt = Bt,
    Ht = () => {
      if (Y == null && Ft) {
        p.get(de).warning(
          m.formatMessage({
            id: `localConversation.moveToWorktree.modal.branchAlreadyExists`,
            defaultMessage: `Branch already exists`,
            description: `Toast shown when moving to worktree with an existing branch name`,
          }),
        );
        return;
      }
      if (!Lt) {
        if (Y != null && B?.root != null) {
          let {
              allProjectGroups: e,
              allSidebarItems: t,
              threadProjectAssignments: n,
            } = p.get(
              p.get(Ve, {
                canStartProjectlessChat: p.get(Be),
                localProjectActionsEnabled: p.get(Le),
                sidebarMode: `codex`,
              }),
            ),
            r = n?.[o]?.projectId,
            a = le(o),
            s = e.find((e) =>
              r == null ? e.threadKeys.includes(a) : e.projectId === r,
            );
          if (s?.projectKind !== `local`) return;
          let [c] = Ie({
            cwd: f,
            sourceWorktreeRoot: ye(B.root),
            repoWorktreeEntries: [Y],
          });
          if (c == null) return;
          let l = ee().filter(Ot),
            u = p.get(se, o),
            d = u?.pending ?? u?.applied,
            m = d == null ? null : me(d.runtimeWorkspaceRoots, f),
            te = m == null ? null : (d?.projectSources[m] ?? null),
            h = me(l.map(Dt), f),
            ne = te ?? (h == null ? void 0 : l[h]?.sourcePath);
          if (ne == null && s.rootPaths != null && s.rootPaths.length > 1)
            return;
          (i(!1),
            zt(),
            Oe(
              p,
              {
                threadId: o,
                sourceContainerId: `project:${s.projectId}`,
                targetContainerId: `project:${s.projectId}`,
                beforeThreadId: null,
                useDefaultOrder: !0,
              },
              {
                allProjectGroups: e,
                allSidebarItems: t,
                sourceProjectWorkspaceRoot: ne,
                targetWorktreeWorkspaceRoot: c.workspaceRoot,
                worktreesSegment: W?.worktreesSegment,
              },
            ));
          return;
        }
        (he({
          sourceConversationId: o,
          sourceBranch: d,
          localBranch: xt,
          worktreeBranch: St,
          request: {
            cwd: f,
            defaultBranch: I ?? null,
            existingWorktreeGitRoot: Ge?.worktreeGitRoot ?? null,
            existingWorktreeWorkspaceRoot: Ge?.worktreeWorkspaceRoot ?? null,
            targetHasUncommittedChanges: Ge?.hasUncommittedChanges ?? !1,
          },
          stepIds: [
            gt ? `reuse-existing-worktree` : `create-new-worktree`,
            `stash-source-changes`,
            `checkout-local-branch`,
            `stash-target-worktree-changes`,
            `checkout-worktree-branch`,
            `apply-changes-to-worktree`,
            `switching-thread`,
          ],
          composerViewState: s,
        }),
          i(!1),
          zt());
      }
    };
  if (F && O != null) {
    let e;
    t[54] !== j || t[55] !== O.id || t[56] !== O.status || t[57] !== M
      ? ((e = () => {
          if (O.status === `success` || O.status === `error`) {
            M(O.id);
            return;
          }
          if (O.status === `warning`) {
            M(O.id);
            return;
          }
          j();
        }),
        (t[54] = j),
        (t[55] = O.id),
        (t[56] = O.status),
        (t[57] = M),
        (t[58] = e))
      : (e = t[58]);
    let n;
    t[59] !== ve || t[60] !== O.id || t[61] !== P
      ? ((n = () => {
          (P(O.id, Et), ve(O.id));
        }),
        (t[59] = ve),
        (t[60] = O.id),
        (t[61] = P),
        (t[62] = n))
      : (n = t[62]);
    let r;
    t[63] !== O || t[64] !== e || t[65] !== n
      ? ((r = (0, Q.jsx)(Ze, { operation: O, onClose: e, onRetry: n })),
        (t[63] = O),
        (t[64] = e),
        (t[65] = n),
        (t[66] = r))
      : (r = t[66]);
    let i;
    return (
      t[67] !== Ce || t[68] !== Vt || t[69] !== r
        ? ((i = (0, Q.jsx)(fe, {
            size: `compact`,
            open: Ce,
            onOpenChange: Vt,
            children: r,
          })),
          (t[67] = Ce),
          (t[68] = Vt),
          (t[69] = r),
          (t[70] = i))
        : (i = t[70]),
      i
    );
  }
  let Ut = fe,
    Wt = He,
    Gt;
  t[71] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Gt = (0, Q.jsx)(He.Header, {
        icon: (0, Q.jsx)(te, {
          className: `rotate-90 text-default`,
          "aria-hidden": !1,
          asset: a,
        }),
      })),
      (t[71] = Gt))
    : (Gt = t[71]);
  let Kt;
  t[72] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Kt = (0, Q.jsx)(He.Title, {
        children: (0, Q.jsx)(g, {
          id: `localConversation.moveToWorktree.modal.title`,
          defaultMessage: `Hand off chat to worktree`,
          description: `Title for the move-to-worktree modal`,
        }),
      })),
      (t[72] = Kt))
    : (Kt = t[72]);
  let qt =
      Y == null
        ? `text-base leading-6 tracking-[-0.13px] text-codex-description`
        : `hidden`,
    Jt = X
      ? gt
        ? (0, Q.jsx)(g, {
            id: `localConversation.moveToWorktree.modal.subtitle.defaultBranchExistingWorktree`,
            defaultMessage: `Create and check out a branch in an existing worktree to continue working in parallel.`,
            description: `Subtitle for the move-to-worktree modal when the source branch is the default branch and an existing worktree will be reused`,
          })
        : (0, Q.jsx)(g, {
            id: `localConversation.moveToWorktree.modal.subtitle.defaultBranchNewWorktree`,
            defaultMessage: `Create and check out a branch in a new worktree to continue working in parallel.`,
            description: `Subtitle for the move-to-worktree modal when the source branch is the default branch and a new worktree will be created`,
          })
      : gt
        ? (0, Q.jsx)(g, {
            id: `localConversation.moveToWorktree.modal.subtitle.namedBranchExistingWorktree`,
            defaultMessage: `Check out branch <branch>{branchName}</branch> in an existing worktree to continue working in parallel.`,
            description: `Subtitle for the move-to-worktree modal when a named branch will be checked out in an existing worktree`,
            values: { branchName: St, branch: Tt },
          })
        : (0, Q.jsx)(g, {
            id: `localConversation.moveToWorktree.modal.subtitle.namedBranchNewWorktree`,
            defaultMessage: `Check out branch <branch>{branchName}</branch> in a new worktree to continue working in parallel.`,
            description: `Subtitle for the move-to-worktree modal when a named branch will be checked out in a new worktree`,
            values: { branchName: St, branch: wt },
          }),
    Yt;
  t[73] !== qt || t[74] !== Jt
    ? ((Yt = (0, Q.jsx)(`p`, { className: qt, children: Jt })),
      (t[73] = qt),
      (t[74] = Jt),
      (t[75] = Yt))
    : (Yt = t[75]);
  let Xt =
      Y == null
        ? null
        : (0, Q.jsx)(`p`, {
            className: `text-base leading-6 tracking-[-0.13px] text-codex-description`,
            children: (0, Q.jsx)(g, {
              id: `localConversation.moveToWorktree.modal.subtitle.selectedExistingWorktree`,
              defaultMessage: `Continue this chat in the selected worktree without changing its branch`,
              description: `Subtitle when the current chat will move to an existing worktree without changing Git branches`,
            }),
          }),
    Zt;
  t[76] !== Yt || t[77] !== Xt
    ? ((Zt = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-3`,
        children: [Kt, Yt, Xt],
      })),
      (t[76] = Yt),
      (t[77] = Xt),
      (t[78] = Zt))
    : (Zt = t[78]);
  let Qt =
      qe.length > 0
        ? (0, Q.jsxs)(`div`, {
            className: `flex flex-wrap items-center gap-2 text-base leading-6 tracking-[-0.13px]`,
            children: [
              (0, Q.jsx)(`span`, {
                className: `text-codex-description`,
                children: (0, Q.jsx)(g, {
                  id: `localConversation.moveToWorktree.modal.existingWorktreeLabel`,
                  defaultMessage: `Worktree`,
                  description: `Label for the selector that lets a chat move to an existing linked Git worktree`,
                }),
              }),
              (0, Q.jsxs)(xe, {
                align: `end`,
                contentMaxHeight: `list`,
                contentWidth: `menuBounded`,
                triggerButton: (0, Q.jsxs)(`button`, {
                  type: `button`,
                  className: `flex min-w-0 items-center gap-1.5 rounded-lg bg-text/5 px-2 py-0.5 text-base leading-6 font-medium tracking-[-0.13px] text-default`,
                  children: [
                    Y?.headRef.type === `branch`
                      ? Y.headRef.string
                      : (0, Q.jsx)(g, {
                          id: `localConversation.moveToWorktree.modal.createWorktreeOption`,
                          defaultMessage: `Create a new worktree`,
                          description: `Worktree selector option that keeps the existing create-and-handoff behavior`,
                        }),
                    (0, Q.jsx)(te, {
                      className: `shrink-0 text-codex-description`,
                      "aria-hidden": !1,
                      asset: oe,
                    }),
                  ],
                }),
                children: [
                  (0, Q.jsx)(E.Item, {
                    leftIconAsset: c,
                    onSelect: () => T(null),
                    children: (0, Q.jsx)(g, {
                      id: `localConversation.moveToWorktree.modal.createWorktreeOption`,
                      defaultMessage: `Create a new worktree`,
                      description: `Worktree selector option that keeps the existing create-and-handoff behavior`,
                    }),
                  }),
                  qe.map((e) =>
                    (0, Q.jsx)(
                      E.Item,
                      {
                        leftIconAsset: c,
                        onSelect: () => T(e.root),
                        children:
                          e.headRef.type === `branch`
                            ? e.headRef.string
                            : e.root,
                      },
                      e.root,
                    ),
                  ),
                ],
              }),
            ],
          })
        : null,
    $t =
      Y == null && Qe
        ? (0, Q.jsxs)(`div`, {
            className: `flex flex-wrap items-center gap-2 text-base leading-6 tracking-[-0.13px]`,
            children: [
              (0, Q.jsx)(`span`, {
                className: `text-codex-description`,
                children: (0, Q.jsx)(g, {
                  id: `localConversation.moveToWorktree.modal.localCheckoutLabel`,
                  defaultMessage: `Local workspace will switch to`,
                  description: `Label for the local workspace branch switch; the branch selector is shown immediately after this text`,
                }),
              }),
              (0, Q.jsx)(`div`, {
                ref: (e) => {
                  if (typeof document > `u`) {
                    C(null);
                    return;
                  }
                  let t = e?.closest(`.codex-dialog`) ?? document.body;
                  C(t);
                },
                children: (0, Q.jsx)(xe, {
                  align: `end`,
                  contentMaxHeight: `list`,
                  contentWidth: `menuBounded`,
                  portalContainer: S,
                  triggerButton: (0, Q.jsx)(`button`, {
                    type: `button`,
                    className: `flex min-w-0 items-center gap-1.5 rounded-lg bg-text/5 px-2 py-0.5 text-base leading-6 font-medium tracking-[-0.13px] text-default disabled:opacity-50`,
                    disabled: yt || ct,
                    children: xt
                      ? (0, Q.jsxs)(`span`, {
                          className: `flex min-w-0 items-center gap-1.5`,
                          children: [
                            (0, Q.jsx)(`span`, {
                              className: `w-full min-w-0 truncate text-end text-default [direction:rtl]`,
                              children: (0, Q.jsx)(`span`, {
                                className: `block w-full text-start [direction:ltr] [unicode-bidi:plaintext]`,
                                children: xt,
                              }),
                            }),
                            (0, Q.jsx)(te, {
                              className: `shrink-0 text-codex-description`,
                              "aria-hidden": !1,
                              asset: oe,
                            }),
                          ],
                        })
                      : (0, Q.jsx)(`span`, {
                          className: `min-w-0 flex-1 truncate text-start text-codex-description`,
                          children: (0, Q.jsx)(g, {
                            id: `localConversation.moveToWorktree.modal.localBranchPlaceholder`,
                            defaultMessage: `Select local checkout branch`,
                            description: `Placeholder shown in the move-to-worktree modal branch selector`,
                          }),
                        }),
                  }),
                  children: yt
                    ? (0, Q.jsx)(E.Item, {
                        disabled: !0,
                        children: (0, Q.jsx)(g, {
                          id: `localConversation.moveToWorktree.modal.branchesLoading`,
                          defaultMessage: `Loading branches…`,
                          description: `Label shown while loading branches in the move-to-worktree modal`,
                        }),
                      })
                    : ct
                      ? (0, Q.jsxs)(E.Section, {
                          className: `flex flex-col gap-1`,
                          children: [
                            (0, Q.jsx)(E.SectionLabel, {
                              children: (0, Q.jsx)(g, {
                                id: `localConversation.moveToWorktree.modal.branchesError`,
                                defaultMessage: `Unable to load branches`,
                                description: `Error shown in the move-to-worktree modal when branch list fails to load`,
                              }),
                            }),
                            (0, Q.jsx)(E.Item, {
                              onSelect: () => {
                                ut();
                              },
                              children: (0, Q.jsx)(g, {
                                id: `localConversation.moveToWorktree.modal.branchesRetry`,
                                defaultMessage: `Retry`,
                                description: `Retry button for branch loading errors in the move-to-worktree modal`,
                              }),
                            }),
                          ],
                        })
                      : vt.length === 0
                        ? (0, Q.jsx)(E.Item, {
                            disabled: !0,
                            children: (0, Q.jsx)(g, {
                              id: `localConversation.moveToWorktree.modal.noTargetBranch`,
                              defaultMessage: `No other local branches are available`,
                              description: `Message shown when no local branch can be selected for checkout before moving to a worktree`,
                            }),
                          })
                        : (0, Q.jsx)(E.Section, {
                            className: `flex max-h-40 flex-col overflow-y-auto`,
                            children: vt.map((e) =>
                              (0, Q.jsx)(
                                E.Item,
                                {
                                  className: `[direction:rtl] [&_.min-w-0]:text-end`,
                                  onSelect: () => {
                                    x(e);
                                  },
                                  children: (0, Q.jsxs)(`span`, {
                                    className: `flex min-w-0 items-center gap-1.5`,
                                    children: [
                                      (0, Q.jsx)(we, {
                                        className: `icon-sm shrink-0 text-default`,
                                      }),
                                      (0, Q.jsx)(`span`, {
                                        className: `[direction:ltr] [unicode-bidi:plaintext]`,
                                        children: e,
                                      }),
                                    ],
                                  }),
                                },
                                e,
                              ),
                            ),
                          }),
                }),
              }),
            ],
          })
        : null,
    en;
  t[79] !== Ht || t[80] !== m || t[81] !== X || t[82] !== Y || t[83] !== Z
    ? ((en =
        Y == null && X
          ? (0, Q.jsxs)(`div`, {
              className: `flex flex-col gap-2`,
              children: [
                (0, Q.jsx)(`span`, {
                  className: `text-base leading-6 font-medium tracking-[-0.13px] text-default`,
                  children: (0, Q.jsx)(g, {
                    id: `localConversation.moveToWorktree.modal.worktreeBranchLabel`,
                    defaultMessage: `Branch name`,
                    description: `Label for the target worktree branch when moving from the default branch`,
                  }),
                }),
                (0, Q.jsx)(ze, {
                  autoFocus: !0,
                  value: Z,
                  onChange: (e) => {
                    ce(e.target.value);
                  },
                  onKeyDown: (e) => {
                    e.key === `Enter` && (e.preventDefault(), Ht());
                  },
                  placeholder: m.formatMessage({
                    id: `localConversation.moveToWorktree.modal.worktreeBranchPlaceholder`,
                    defaultMessage: `new-branch`,
                    description: `Placeholder for worktree branch name input when moving from the default branch`,
                  }),
                  "aria-label": m.formatMessage({
                    id: `localConversation.moveToWorktree.modal.worktreeBranchAriaLabel`,
                    defaultMessage: `Worktree branch name`,
                    description: `Aria label for worktree branch name input when moving from the default branch`,
                  }),
                }),
              ],
            })
          : null),
      (t[79] = Ht),
      (t[80] = m),
      (t[81] = X),
      (t[82] = Y),
      (t[83] = Z),
      (t[84] = en))
    : (en = t[84]);
  let tn;
  t[85] !== Zt || t[86] !== Qt || t[87] !== $t || t[88] !== en
    ? ((tn = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-5`,
        children: [Zt, Qt, $t, en],
      })),
      (t[85] = Zt),
      (t[86] = Qt),
      (t[87] = $t),
      (t[88] = en),
      (t[89] = tn))
    : (tn = t[89]);
  let nn;
  t[90] !== _ || t[91] !== Y
    ? ((nn =
        _ && Y == null
          ? (0, Q.jsxs)(`div`, {
              className: `flex items-start gap-2 text-base leading-6 tracking-[-0.13px] text-default`,
              children: [
                (0, Q.jsx)(De, {
                  className: `icon-sm mt-1 shrink-0 text-warning`,
                }),
                (0, Q.jsx)(g, {
                  id: `localConversation.threadHandoff.runningWarning`,
                  defaultMessage: `This chat is running, so handing it off will interrupt the current response`,
                  description: `Warning shown in task handoff confirmation dialogs when the source task is still running`,
                }),
              ],
            })
          : null),
      (t[90] = _),
      (t[91] = Y),
      (t[92] = nn))
    : (nn = t[92]);
  let rn;
  t[93] === It
    ? (rn = t[94])
    : ((rn = It
        ? (0, Q.jsx)(g, {
            id: `localConversation.moveToWorktree.modal.loading`,
            defaultMessage: `Checking for ability to hand off…`,
            description: `Button label shown while move-to-worktree is waiting on required data before it can continue`,
          })
        : (0, Q.jsx)(g, {
            id: `localConversation.moveToWorktree.modal.continue`,
            defaultMessage: `Hand off`,
            description: `Primary action in the move-to-worktree modal`,
          })),
      (t[93] = It),
      (t[94] = rn));
  let an;
  t[95] !== Ht || t[96] !== Lt || t[97] !== It || t[98] !== rn
    ? ((an = (0, Q.jsx)(ne, {
        className: `h-11 w-full justify-center rounded-full px-4 text-base font-medium`,
        color: `primary`,
        disabled: Lt,
        loading: It,
        onClick: Ht,
        children: rn,
      })),
      (t[95] = Ht),
      (t[96] = Lt),
      (t[97] = It),
      (t[98] = rn),
      (t[99] = an))
    : (an = t[99]);
  let on;
  t[100] !== $ || t[101] !== It
    ? ((on =
        $ != null && !It
          ? (0, Q.jsx)(`p`, {
              className: `text-center text-base leading-6 tracking-[-0.13px] text-danger`,
              children: $,
            })
          : null),
      (t[100] = $),
      (t[101] = It),
      (t[102] = on))
    : (on = t[102]);
  let sn;
  t[103] !== nn || t[104] !== an || t[105] !== on
    ? ((sn = (0, Q.jsx)(He.Footer, {
        className: `flex-col items-stretch gap-3`,
        right: (0, Q.jsxs)(`div`, {
          className: `flex w-full flex-col gap-3`,
          children: [nn, an, on],
        }),
      })),
      (t[103] = nn),
      (t[104] = an),
      (t[105] = on),
      (t[106] = sn))
    : (sn = t[106]);
  let cn;
  t[107] !== Wt.Root || t[108] !== Gt || t[109] !== tn || t[110] !== sn
    ? ((cn = (0, Q.jsxs)(Wt.Root, {
        className: `gap-5`,
        children: [Gt, tn, sn],
      })),
      (t[107] = Wt.Root),
      (t[108] = Gt),
      (t[109] = tn),
      (t[110] = sn),
      (t[111] = cn))
    : (cn = t[111]);
  let ln;
  return (
    t[112] !== Ut || t[113] !== Vt || t[114] !== n || t[115] !== cn
      ? ((ln = (0, Q.jsx)(Ut, {
          size: `compact`,
          open: n,
          onOpenChange: Vt,
          children: cn,
        })),
        (t[112] = Ut),
        (t[113] = Vt),
        (t[114] = n),
        (t[115] = cn),
        (t[116] = ln))
      : (ln = t[116]),
    ln
  );
}
function wt(e) {
  return (0, Q.jsx)(At, { children: e });
}
function Tt(e) {
  return (0, Q.jsx)(At, { children: e });
}
function Et(e) {
  Object.assign(e, W(e));
}
function Dt(e) {
  let { resolvedPath: t } = e;
  return t;
}
function Ot(e) {
  let { sourcePath: t } = e;
  return t != null;
}
function kt({
  managedWorktreesRoot: e,
  ownedWorktreeRoot: t,
  sourceRoot: n,
  worktree: r,
}) {
  if (r.headRef.type !== `branch` || r.locked || r.prunable) return !1;
  let i = R(r.root);
  return i === R(n)
    ? !1
    : !P({ cwd: r.root, worktreesRoot: e }) || (t != null && i === R(t));
}
function At(e) {
  let t = (0, Mt.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Q.jsx)(`span`, {
          className: `mx-1 inline-flex max-w-full items-center rounded-lg bg-text/5 px-2 py-0.5 align-middle text-base leading-6 tracking-[-0.13px] text-default`,
          children: (0, Q.jsx)(`span`, { className: `truncate`, children: n }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function jt({ branches: e, defaultBranch: t }) {
  return t == null || !e.includes(t) || e[0] === t
    ? e
    : [t, ...e.filter((e) => e !== t)];
}
var Mt, Nt, Q;
function Pt() {
  return (Pt = e(() => {
    ((Mt = I()),
      o(),
      V(),
      i(),
      z(),
      M(),
      B(),
      (Nt = D()),
      y(),
      T(),
      b(),
      L(),
      F(),
      S(),
      Ne(),
      ce(),
      ot(),
      qe(),
      et(),
      d(),
      ft(),
      x(),
      O(),
      J(),
      Qe(),
      p(),
      n(),
      m(),
      U(),
      q(),
      Ae(),
      ee(),
      Ee(),
      s(),
      ae(),
      Fe(),
      Pe(),
      G(),
      Ue(),
      K(),
      X(),
      (Q = j()));
  }))();
}
function Ft(e) {
  let t = (0, It.c)(19),
    {
      onClose: n,
      conversationId: r,
      composerViewState: i,
      executionTarget: a,
      getActiveWorkspaceRoots: o,
      gitRoot: s,
      threadHandoff: c,
      isLocalModeRemote: l,
      showCrossHostHandoff: u,
    } = e,
    { data: d } = A(),
    ee = Te(H),
    p;
  t[0] === ee
    ? (p = t[1])
    : ((p = { retainRepoWatch: ee }), (t[0] = ee), (t[1] = p));
  let { data: m } = Je(s, a.hostConfig, `local_remote_dropdown`, p),
    te = ke(r),
    h = Xe(te),
    ne = pe(f, r),
    re = he(l ? null : a.activeWorkspaceRoot, d?.codexHome),
    g = Ke({ codexWorktree: re, operation: h, threadHandoff: c }),
    _;
  t[2] !== r || t[3] !== m || t[4] !== te || t[5] !== u || t[6] !== ne
    ? ((_ = m ?? Ge(te, r) ?? (u ? ne : null)),
      (t[2] = r),
      (t[3] = m),
      (t[4] = te),
      (t[5] = u),
      (t[6] = ne),
      (t[7] = _))
    : (_ = t[7]);
  let v = _,
    y;
  t[8] === n
    ? (y = t[9])
    : ((y = (e) => {
        e || n();
      }),
      (t[8] = n),
      (t[9] = y));
  let b = y,
    x;
  return (
    t[10] !== i ||
    t[11] !== r ||
    t[12] !== o ||
    t[13] !== b ||
    t[14] !== v ||
    t[15] !== g ||
    t[16] !== c.conversationTitle ||
    t[17] !== c.cwd
      ? ((x =
          g === `to-local`
            ? (0, $.jsx)(pt, {
                open: !0,
                onOpenChange: b,
                conversationId: r,
                composerViewState: i,
                conversationTitle: c.conversationTitle,
                currentBranch: v ?? ``,
                cwd: c.cwd,
              })
            : (0, $.jsx)(Ct, {
                open: !0,
                onOpenChange: b,
                conversationId: r,
                composerViewState: i,
                conversationTitle: c.conversationTitle,
                currentBranch: v ?? ``,
                cwd: c.cwd,
                getActiveWorkspaceRoots: o,
              })),
        (t[10] = i),
        (t[11] = r),
        (t[12] = o),
        (t[13] = b),
        (t[14] = v),
        (t[15] = g),
        (t[16] = c.conversationTitle),
        (t[17] = c.cwd),
        (t[18] = x))
      : (x = t[18]),
    x
  );
}
var It, $;
function Lt() {
  return (Lt = e(() => {
    ((It = I()), M(), B(), T(), qe(), x(), C(), St(), Pt(), K(), ($ = j()));
  }))();
}
export { Lt as n, Ft as t };
//# sourceMappingURL=thread-handoff-modal-8f310f440e71.js.map
