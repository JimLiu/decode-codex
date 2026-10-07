import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AOt as t,
  BC as n,
  CEt as r,
  COt as i,
  Din as a,
  EEt as o,
  EOt as s,
  Ey as c,
  FK as l,
  Fy as u,
  GJt as d,
  HMt as f,
  KJt as p,
  ME as m,
  Mst as h,
  Nin as g,
  Nst as _,
  Ny as v,
  Oin as y,
  PE as b,
  QJt as x,
  RK as S,
  Rin as ee,
  Ty as te,
  UPt as C,
  VC as w,
  WMt as T,
  YPt as E,
  YXt as D,
  ZJt as O,
  _E as k,
  cfn as A,
  eln as j,
  f7t as M,
  gC as N,
  j1t as P,
  jEt as F,
  kOt as I,
  m7t as ne,
  mC as re,
  mE as L,
  sfn as R,
  vYt as z,
} from "./app-shared-122c56612a72.js";
import {
  GD as B,
  Jln as V,
  Ju as H,
  WD as ie,
  XS as U,
  Yln as W,
  ZS as G,
  aO as ae,
  aUt as oe,
  nUt as se,
  qln as ce,
  qu as le,
  sO as ue,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as de,
  o as fe,
} from "./pull-request-fix-automation-9e4192364c9d.js";
function pe(e) {
  let t = (0, he.c)(45),
    {
      ariaLabel: n,
      children: r,
      onSaved: i,
      placeholder: a,
      rows: o,
      savedValue: s,
      save: c,
      saveScope: l,
      subtitle: u,
      title: f,
    } = e,
    p = o === void 0 ? 6 : o,
    m = ne(d),
    h = ee(),
    [g, _] = (0, K.useState)(null),
    [v, y] = (0, K.useState)(!1),
    b = (0, K.useRef)(null),
    S = (0, K.useRef)(null),
    te = (0, K.useRef)(null),
    C = (0, K.useRef)(null),
    w = `autosaving-instructions-${l}`,
    T;
  t[0] === w ? (T = t[1]) : ((T = { id: w }), (t[0] = w), (t[1] = T));
  let D;
  t[2] === c
    ? (D = t[3])
    : ((D = (e) => {
        let { value: t } = e;
        return c(t);
      }),
      (t[2] = c),
      (t[3] = D));
  let O;
  t[4] === i
    ? (O = t[5])
    : ((O = (e, t) => {
        (b.current === t && (b.current = null),
          _((e) => (e === t ? null : e)),
          y(!0),
          i?.(t.value),
          C.current != null && window.clearTimeout(C.current),
          (C.current = window.setTimeout(() => {
            ((C.current = null), y(!1));
          }, _e)));
      }),
      (t[4] = i),
      (t[5] = O));
  let k;
  t[6] !== h || t[7] !== m
    ? ((k = (e, t) => {
        ((te.current = t),
          m.get(E).danger(
            h.formatMessage({
              id: `settings.git.instructions.autoSave.error`,
              defaultMessage: `Failed to save instructions`,
              description: `Error shown when automatically saving custom instructions fails`,
            }),
            {
              errorAnalytics: {
                toastId: `settings.git.instructions.autoSave.error`,
              },
            },
          ));
      }),
      (t[6] = h),
      (t[7] = m),
      (t[8] = k))
    : (k = t[8]);
  let A;
  t[9] !== T || t[10] !== D || t[11] !== O || t[12] !== k
    ? ((A = { scope: T, mutationFn: D, onSuccess: O, onError: k }),
      (t[9] = T),
      (t[10] = D),
      (t[11] = O),
      (t[12] = k),
      (t[13] = A))
    : (A = t[13]);
  let j = x(A),
    M = g?.value ?? s,
    N = g != null,
    P;
  t[14] === j
    ? (P = t[15])
    : ((P = () => {
        b.current != null &&
          b.current !== S.current &&
          b.current !== te.current &&
          ((S.current = b.current), j.mutate(b.current));
      }),
      (t[14] = j),
      (t[15] = P));
  let F = (0, K.useEffectEvent)(P),
    I;
  t[16] !== g || t[17] !== F
    ? ((I = () => {
        if (g == null) return;
        let e = window.setTimeout(() => F(), ge);
        return () => window.clearTimeout(e);
      }),
      (t[16] = g),
      (t[17] = F),
      (t[18] = I))
    : (I = t[18]);
  let re;
  (t[19] === g ? (re = t[20]) : ((re = [g]), (t[19] = g), (t[20] = re)),
    (0, K.useEffect)(I, re));
  let L;
  t[21] === F
    ? (L = t[22])
    : ((L = () => () => {
        (C.current != null && window.clearTimeout(C.current), F());
      }),
      (t[21] = F),
      (t[22] = L));
  let R;
  (t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = []), (t[23] = R))
    : (R = t[23]),
    (0, K.useEffect)(L, R));
  let z;
  t[24] === j
    ? (z = t[25])
    : ((z = () => {
        b.current != null &&
          !j.isPending &&
          ((te.current = null), (S.current = b.current), j.mutate(b.current));
      }),
      (t[24] = j),
      (t[25] = z));
  let B = z,
    V = N && !j.isPending,
    H;
  t[26] === B
    ? (H = t[27])
    : ((H = (e) => {
        (e.preventDefault(), B());
      }),
      (t[26] = B),
      (t[27] = H));
  let ie;
  (t[28] !== V || t[29] !== H
    ? ((ie = { accelerator: `CmdOrCtrl+S`, enabled: V, onKeyDown: H }),
      (t[28] = V),
      (t[29] = H),
      (t[30] = ie))
    : (ie = t[30]),
    oe(ie));
  let U = `idle`;
  j.isPending ? (U = `saving`) : N ? (U = `dirty`) : v && (U = `saved`);
  let W;
  t[31] !== j.isPending || t[32] !== s
    ? ((W = (e) => {
        (y(!1),
          C.current != null &&
            (window.clearTimeout(C.current), (C.current = null)),
          (te.current = null),
          (b.current = e === s && !j.isPending ? null : { value: e }),
          _(b.current));
      }),
      (t[31] = j.isPending),
      (t[32] = s),
      (t[33] = W))
    : (W = t[33]);
  let G;
  return (
    t[34] !== U ||
    t[35] !== n ||
    t[36] !== r ||
    t[37] !== M ||
    t[38] !== a ||
    t[39] !== p ||
    t[40] !== B ||
    t[41] !== u ||
    t[42] !== W ||
    t[43] !== f
      ? ((G = (0, q.jsx)(me, {
          actionState: U,
          ariaLabel: n,
          currentValue: M,
          onChange: W,
          onSave: B,
          placeholder: a,
          rows: p,
          subtitle: u,
          title: f,
          children: r,
        })),
        (t[34] = U),
        (t[35] = n),
        (t[36] = r),
        (t[37] = M),
        (t[38] = a),
        (t[39] = p),
        (t[40] = B),
        (t[41] = u),
        (t[42] = W),
        (t[43] = f),
        (t[44] = G))
      : (G = t[44]),
    G
  );
}
function me(e) {
  let t = (0, he.c)(24),
    {
      actionState: r,
      ariaLabel: i,
      children: a,
      currentValue: o,
      onChange: s,
      onSave: c,
      placeholder: l,
      rows: u,
      subtitle: d,
      title: f,
    } = e,
    p = u === void 0 ? 6 : u,
    _ = null;
  if (r === `dirty` || r === `saving`) {
    let e = r === `saving`,
      n = r === `saving`,
      i;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, q.jsx)(g, {
          id: `settings.git.instructions.autoSave.save`,
          defaultMessage: `Save`,
          description: `Button that immediately saves pending custom instruction changes`,
        })),
        (t[0] = i))
      : (i = t[0]);
    let a;
    (t[1] !== c || t[2] !== e || t[3] !== n
      ? ((a = (0, q.jsx)(m, {
          color: `secondary`,
          disabled: e,
          loading: n,
          onClick: c,
          size: `toolbar`,
          children: i,
        })),
        (t[1] = c),
        (t[2] = e),
        (t[3] = n),
        (t[4] = a))
      : (a = t[4]),
      (_ = a));
  } else if (r === `saved`) {
    let e;
    (t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, q.jsxs)(`span`, {
          className: `flex items-center gap-2 text-xs text-secondary`,
          "aria-live": `polite`,
          children: [
            (0, q.jsx)(L, {
              "aria-hidden": !1,
              legacyIcon: n,
              asset16: h,
              legacyClassName: `icon-2xs`,
            }),
            (0, q.jsx)(g, {
              id: `settings.git.instructions.autoSave.saved`,
              defaultMessage: `Saved`,
              description: `Status shown after custom instruction changes are automatically saved`,
            }),
          ],
        })),
        (t[5] = e))
      : (e = t[5]),
      (_ = e));
  }
  let v;
  t[6] !== _ || t[7] !== d || t[8] !== f
    ? ((v = (0, q.jsx)(U.Header, { title: f, subtitle: d, actions: _ })),
      (t[6] = _),
      (t[7] = d),
      (t[8] = f),
      (t[9] = v))
    : (v = t[9]);
  let y;
  t[10] === s
    ? (y = t[11])
    : ((y = (e) => {
        s(e.target.value);
      }),
      (t[10] = s),
      (t[11] = y));
  let b;
  t[12] !== i || t[13] !== o || t[14] !== l || t[15] !== p || t[16] !== y
    ? ((b = (0, q.jsx)(V, {
        value: o,
        onChange: y,
        placeholder: l,
        "aria-label": i,
        rows: p,
      })),
      (t[12] = i),
      (t[13] = o),
      (t[14] = l),
      (t[15] = p),
      (t[16] = y),
      (t[17] = b))
    : (b = t[17]);
  let x;
  t[18] !== a || t[19] !== b
    ? ((x = (0, q.jsxs)(U.Content, { children: [a, b] })),
      (t[18] = a),
      (t[19] = b),
      (t[20] = x))
    : (x = t[20]);
  let S;
  return (
    t[21] !== v || t[22] !== x
      ? ((S = (0, q.jsxs)(U, { children: [v, x] })),
        (t[21] = v),
        (t[22] = x),
        (t[23] = S))
      : (S = t[23]),
    S
  );
}
var he, K, q, ge, _e;
function ve() {
  return (ve = e(() => {
    ((he = R()),
      _(),
      O(),
      M(),
      (K = A()),
      y(),
      b(),
      k(),
      W(),
      C(),
      w(),
      se(),
      p(),
      G(),
      (q = j()),
      (ge = 3e3),
      (_e = 3e3));
  }))();
}
function ye(e) {
  let t = (0, be.c)(11),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ setting: r, ...n } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i = ne(d),
    a = F(r),
    s;
  t[3] !== i || t[4] !== r
    ? ((s = (e) => o(i, r, e)), (t[3] = i), (t[4] = r), (t[5] = s))
    : (s = t[5]);
  let c;
  return (
    t[6] !== n || t[7] !== a || t[8] !== r.key || t[9] !== s
      ? ((c = (0, xe.jsx)(pe, {
          ...n,
          savedValue: a,
          save: s,
          saveScope: r.key,
        })),
        (t[6] = n),
        (t[7] = a),
        (t[8] = r.key),
        (t[9] = s),
        (t[10] = c))
      : (c = t[10]),
    c
  );
}
var be, xe;
function J() {
  return (J = e(() => {
    ((be = R()), M(), p(), r(), ve(), (xe = j()));
  }))();
}
function Se() {
  let e = (0, Ce.c)(10),
    t = ne(d),
    n = ee(),
    r = T(l),
    i = F(P.reviewMode);
  if (!r) return null;
  let a, s;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Y.jsx)(g, {
        id: `settings.git.reviewMode.label`,
        defaultMessage: `Disable Git-based diffs`,
        description: `Label for the setting that limits the Changes tab to last-turn diffs`,
      })),
      (s = (0, Y.jsx)(g, {
        id: `settings.git.reviewMode.description`,
        defaultMessage: `Only show "Last Turn" in the Changes panel and disable Unstaged/Staged/Branch to avoid git operations`,
        description: `Description for the setting that limits the Changes tab to last-turn diffs`,
      })),
      (e[0] = a),
      (e[1] = s))
    : ((a = e[0]), (s = e[1]));
  let c;
  e[2] === n
    ? (c = e[3])
    : ((c = n.formatMessage({
        id: `settings.git.reviewMode.ariaLabel`,
        defaultMessage: `Disable Git-based diffs`,
        description: `Accessible label for the toggle that limits the Changes tab to last-turn diffs`,
      })),
      (e[2] = n),
      (e[3] = c));
  let u = i === `last-turn-only`,
    f;
  e[4] === t
    ? (f = e[5])
    : ((f = (e) => {
        o(t, P.reviewMode, e ? `last-turn-only` : `full`);
      }),
      (e[4] = t),
      (e[5] = f));
  let p;
  return (
    e[6] !== c || e[7] !== u || e[8] !== f
      ? ((p = (0, Y.jsx)(v, {
          label: a,
          description: s,
          control: (0, Y.jsx)(re, { ariaLabel: c, checked: u, onChange: f }),
        })),
        (e[6] = c),
        (e[7] = u),
        (e[8] = f),
        (e[9] = p))
      : (p = e[9]),
    p
  );
}
var Ce, Y;
function we() {
  return (we = e(() => {
    ((Ce = R()), M(), z(), y(), N(), S(), p(), r(), u(), f(), (Y = j()));
  }))();
}
var X;
function Te() {
  return (Te = e(() => {
    (y(),
      (X = a({
        branchPrefix: {
          id: `settings.git.branchPrefix.label`,
          defaultMessage: `Branch prefix`,
          description: `Label for git branch prefix setting`,
        },
        alwaysForcePush: {
          id: `settings.git.forcePush.label`,
          defaultMessage: `Always force push`,
          description: `Label for a Git setting that makes ChatGPT use --force-with-lease when pushing`,
        },
        createDraftPullRequests: {
          id: `settings.git.createDraftPullRequest.label`,
          defaultMessage: `Create draft pull requests`,
          description: `Label for create draft pull requests toggle`,
        },
        pullRequestMergeMethod: {
          id: `settings.git.pullRequestMergeMethod.label`,
          defaultMessage: `Pull request merge method`,
          description: `Label for the setting that chooses between GitHub merge-commit and squash-merge strategies`,
        },
        merge: {
          id: `settings.git.pullRequestMergeMethod.merge`,
          defaultMessage: `Merge`,
          description: `Option selecting GitHub's merge-commit strategy, which preserves the pull request's commits and creates a merge commit`,
        },
        squash: {
          id: `settings.git.pullRequestMergeMethod.squash`,
          defaultMessage: `Squash`,
          description: `Option selecting GitHub's squash-merge strategy, which combines the pull request's commits into one commit`,
        },
        commitInstructions: {
          id: `settings.git.commitInstructions.label`,
          defaultMessage: `Commit instructions`,
          description: `Heading for guidance that shapes the Git commit messages generated by ChatGPT`,
        },
        pullRequestInstructions: {
          id: `settings.git.prInstructions.label`,
          defaultMessage: `Pull request instructions`,
          description: `Label for pull request instructions`,
        },
      })));
  }))();
}
function Ee() {
  let e = (0, De.c)(49),
    n = ne(d),
    r = ee(),
    a = F(P.pullRequestWatchAutoMerge),
    s = F(P.pullRequestWatchInstructions),
    c;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { id: `pull-request-watch-preferences` }), (e[0] = c))
    : (c = e[0]);
  let l;
  e[1] === n
    ? (l = e[2])
    : ((l = async (e) => {
        (await fe(e), await t(n.queryClient, i(`list-automations`)));
      }),
      (e[1] = n),
      (e[2] = l));
  let u;
  e[3] !== r || e[4] !== n
    ? ((u = () => {
        n.get(E).danger(
          r.formatMessage({
            id: `settings.git.pullRequestWatch.updateActive.error`,
            defaultMessage: `Failed to update active pull request watchers`,
            description: `Toast shown when saved pull request watch preferences cannot be applied to active watchers`,
          }),
          {
            errorAnalytics: {
              toastId: `settings.git.pullRequestWatch.updateActive.error`,
            },
          },
        );
      }),
      (e[3] = r),
      (e[4] = n),
      (e[5] = u))
    : (u = e[5]);
  let f;
  e[6] !== l || e[7] !== u
    ? ((f = { scope: c, mutationFn: l, onError: u }),
      (e[6] = l),
      (e[7] = u),
      (e[8] = f))
    : (f = e[8]);
  let p = x(f),
    m;
  e[9] === p
    ? (m = e[10])
    : ((m = (e) => {
        p.mutate(e);
      }),
      (e[9] = p),
      (e[10] = m));
  let h = m,
    _;
  e[11] === n
    ? (_ = e[12])
    : ((_ = (e) => o(n, P.pullRequestWatchAutoMerge, e)),
      (e[11] = n),
      (e[12] = _));
  let y;
  e[13] !== s || e[14] !== r || e[15] !== n || e[16] !== h
    ? ((y = (e, t) => {
        (h({ autoMerge: t, instructions: s }),
          n.get(E).success(
            t
              ? r.formatMessage({
                  id: `settings.git.pullRequestWatch.autoMerge.enabled`,
                  defaultMessage: `Automatic PR merging enabled`,
                  description: `Toast shown when automatic merging for watched pull requests is enabled`,
                })
              : r.formatMessage({
                  id: `settings.git.pullRequestWatch.autoMerge.disabled`,
                  defaultMessage: `Automatic PR merging disabled`,
                  description: `Toast shown when automatic merging for watched pull requests is disabled`,
                }),
          ));
      }),
      (e[13] = s),
      (e[14] = r),
      (e[15] = n),
      (e[16] = h),
      (e[17] = y))
    : (y = e[17]);
  let b;
  e[18] !== r || e[19] !== n
    ? ((b = () => {
        n.get(E).danger(
          r.formatMessage({
            id: `settings.git.pullRequestWatch.autoMerge.error`,
            defaultMessage: `Failed to save automatic PR merging`,
            description: `Toast shown when automatic merging for watched pull requests cannot be saved`,
          }),
          {
            errorAnalytics: {
              toastId: `settings.git.pullRequestWatch.autoMerge.error`,
            },
          },
        );
      }),
      (e[18] = r),
      (e[19] = n),
      (e[20] = b))
    : (b = e[20]);
  let S;
  e[21] !== _ || e[22] !== y || e[23] !== b
    ? ((S = { mutationFn: _, onSuccess: y, onError: b }),
      (e[21] = _),
      (e[22] = y),
      (e[23] = b),
      (e[24] = S))
    : (S = e[24]);
  let C = x(S),
    w;
  e[25] !== a || e[26] !== h
    ? ((w = (e) => {
        h({ autoMerge: a, instructions: e });
      }),
      (e[25] = a),
      (e[26] = h),
      (e[27] = w))
    : (w = e[27]);
  let T;
  e[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Z.jsx)(g, {
        id: `settings.git.pullRequestWatch.title`,
        defaultMessage: `Watch and fix pull requests`,
        description: `Title for settings that control watching and automatically fixing pull requests`,
      })),
      (e[28] = T))
    : (T = e[28]);
  let D;
  e[29] === r
    ? (D = e[30])
    : ((D = r.formatMessage({
        id: `settings.git.pullRequestWatch.instructions.placeholder`,
        defaultMessage: `For example: Comment /merge after checks pass and approve unrelated Chromatic changes…`,
        description: `Placeholder example for custom instructions that control pull request monitoring and merging`,
      })),
      (e[29] = r),
      (e[30] = D));
  let O;
  e[31] === r
    ? (O = e[32])
    : ((O = r.formatMessage({
        id: `settings.git.pullRequestWatch.instructions.ariaLabel`,
        defaultMessage: `Pull request watch instructions`,
        description: `Accessible label for custom instructions that control pull request monitoring`,
      })),
      (e[31] = r),
      (e[32] = O));
  let k, A;
  e[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Z.jsx)(g, {
        id: `settings.git.pullRequestWatch.autoMerge.label`,
        defaultMessage: `Auto-merge when ready`,
        description: `Label for automatically merging watched pull requests after all merge requirements pass`,
      })),
      (A = (0, Z.jsx)(g, {
        id: `settings.git.pullRequestWatch.autoMerge.description`,
        defaultMessage: `Continue watching until the pull request is merged`,
        description: `Description explaining that automatic pull request monitoring continues until the pull request merges`,
      })),
      (e[33] = k),
      (e[34] = A))
    : ((k = e[33]), (A = e[34]));
  let j = C.isPending,
    M;
  e[35] === C
    ? (M = e[36])
    : ((M = (e) => C.mutate(e)), (e[35] = C), (e[36] = M));
  let N;
  e[37] === r
    ? (N = e[38])
    : ((N = r.formatMessage({
        id: `settings.git.pullRequestWatch.autoMerge.ariaLabel`,
        defaultMessage: `Auto-merge when ready`,
        description: `Accessible label for automatically merging watched pull requests`,
      })),
      (e[37] = r),
      (e[38] = N));
  let I;
  e[39] !== a || e[40] !== C.isPending || e[41] !== M || e[42] !== N
    ? ((I = (0, Z.jsx)(te, {
        children: (0, Z.jsx)(v, {
          label: k,
          description: A,
          control: (0, Z.jsx)(re, {
            checked: a,
            disabled: j,
            onChange: M,
            ariaLabel: N,
          }),
        }),
      })),
      (e[39] = a),
      (e[40] = C.isPending),
      (e[41] = M),
      (e[42] = N),
      (e[43] = I))
    : (I = e[43]);
  let L;
  return (
    e[44] !== D || e[45] !== O || e[46] !== I || e[47] !== w
      ? ((L = (0, Z.jsx)(ye, {
          onSaved: w,
          setting: P.pullRequestWatchInstructions,
          title: T,
          placeholder: D,
          ariaLabel: O,
          rows: 5,
          children: I,
        })),
        (e[44] = D),
        (e[45] = O),
        (e[46] = I),
        (e[47] = w),
        (e[48] = L))
      : (L = e[48]),
    L
  );
}
var De, Z;
function Oe() {
  return (Oe = e(() => {
    ((De = R()),
      O(),
      M(),
      z(),
      y(),
      C(),
      N(),
      de(),
      I(),
      p(),
      r(),
      J(),
      u(),
      c(),
      s(),
      (Z = j()));
  }))();
}
function ke() {
  let e = (0, Ae.c)(21),
    t = ne(d),
    n = ee(),
    r = F(D.reviewDelivery),
    i,
    a;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Q.jsx)(g, {
        id: `settings.general.reviewDelivery.label`,
        defaultMessage: `Review delivery`,
        description: `Label for choosing whether a requested code review appears in the current chat or in a separate review chat`,
      })),
      (a = (0, Q.jsx)(g, {
        id: `settings.general.reviewDelivery.description`,
        defaultMessage: `Start /review in the current chat when possible or launch a separate review chat`,
        description: `Explains that the setting chooses between starting /review in the current chat and opening a separate review chat`,
      })),
      (e[0] = i),
      (e[1] = a))
    : ((i = e[0]), (a = e[1]));
  let s = r ?? `inline`,
    c;
  e[2] === t
    ? (c = e[3])
    : ((c = (e) => {
        o(t, D.reviewDelivery, e);
      }),
      (e[2] = t),
      (e[3] = c));
  let l;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Q.jsx)(g, { ...je.inline })), (e[4] = l))
    : (l = e[4]);
  let u;
  e[5] === n
    ? (u = e[6])
    : ((u = n.formatMessage(je.inline)), (e[5] = n), (e[6] = u));
  let f;
  e[7] === u
    ? (f = e[8])
    : ((f = { id: `inline`, label: l, ariaLabel: u }), (e[7] = u), (e[8] = f));
  let p;
  e[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Q.jsx)(g, { ...je.detached })), (e[9] = p))
    : (p = e[9]);
  let m;
  e[10] === n
    ? (m = e[11])
    : ((m = n.formatMessage(je.detached)), (e[10] = n), (e[11] = m));
  let h;
  e[12] === m
    ? (h = e[13])
    : ((h = { id: `detached`, label: p, ariaLabel: m }),
      (e[12] = m),
      (e[13] = h));
  let _;
  e[14] !== f || e[15] !== h
    ? ((_ = [f, h]), (e[14] = f), (e[15] = h), (e[16] = _))
    : (_ = e[16]);
  let y;
  return (
    e[17] !== _ || e[18] !== s || e[19] !== c
      ? ((y = (0, Q.jsx)(v, {
          label: i,
          description: a,
          control: (0, Q.jsx)(le, { selectedId: s, onSelect: c, options: _ }),
        })),
        (e[17] = _),
        (e[18] = s),
        (e[19] = c),
        (e[20] = y))
      : (y = e[20]),
    y
  );
}
var Ae, Q, je;
function Me() {
  return (Me = e(() => {
    ((Ae = R()),
      M(),
      z(),
      y(),
      H(),
      p(),
      r(),
      u(),
      (Q = j()),
      (je = a({
        inline: {
          id: `settings.general.reviewDelivery.inline`,
          defaultMessage: `Inline`,
          description: `Option label for starting a requested code review in the current chat when possible`,
        },
        detached: {
          id: `settings.general.reviewDelivery.detached`,
          defaultMessage: `Detached`,
          description: `Option label for opening a requested code review in a separate review chat instead of the current chat`,
        },
      })));
  }))();
}
function Ne() {
  let e = (0, Pe.c)(153),
    t = ne(d),
    n = ee(),
    [r, i] = (0, Fe.useState)(null),
    a = F(P.branchPrefix),
    s = F(P.alwaysForcePush),
    c = F(P.createPullRequestAsDraft),
    l = F(P.pullRequestMergeMethod),
    u;
  e[0] === t
    ? (u = e[1])
    : ((u = (e) => o(t, P.branchPrefix, e)), (e[0] = t), (e[1] = u));
  let f, p;
  e[2] !== n || e[3] !== t
    ? ((f = () => {
        (i(null),
          t.get(E).success(
            n.formatMessage({
              id: `settings.git.branchPrefix.save.success`,
              defaultMessage: `Saved branch prefix`,
              description: `Toast shown when git branch prefix is saved`,
            }),
          ));
      }),
      (p = () => {
        t.get(E).danger(
          n.formatMessage({
            id: `settings.git.branchPrefix.save.error`,
            defaultMessage: `Failed to save branch prefix`,
            description: `Toast shown when git branch prefix save fails`,
          }),
          {
            errorAnalytics: { toastId: `settings.git.branchPrefix.save.error` },
          },
        );
      }),
      (e[2] = n),
      (e[3] = t),
      (e[4] = f),
      (e[5] = p))
    : ((f = e[4]), (p = e[5]));
  let m;
  e[6] !== u || e[7] !== f || e[8] !== p
    ? ((m = { mutationFn: u, onSuccess: f, onError: p }),
      (e[6] = u),
      (e[7] = f),
      (e[8] = p),
      (e[9] = m))
    : (m = e[9]);
  let h = x(m),
    _;
  e[10] === t
    ? (_ = e[11])
    : ((_ = (e) => o(t, P.alwaysForcePush, e)), (e[10] = t), (e[11] = _));
  let y, b;
  e[12] !== n || e[13] !== t
    ? ((y = (e, r) => {
        r
          ? t.get(E).success(
              n.formatMessage({
                id: `settings.git.forcePush.save.enabled`,
                defaultMessage: `Always force push enabled`,
                description: `Toast shown when the always force push toggle is enabled`,
              }),
            )
          : t.get(E).success(
              n.formatMessage({
                id: `settings.git.forcePush.save.disabled`,
                defaultMessage: `Always force push disabled`,
                description: `Toast shown when the always force push toggle is disabled`,
              }),
            );
      }),
      (b = () => {
        t.get(E).danger(
          n.formatMessage({
            id: `settings.git.forcePush.save.error`,
            defaultMessage: `Failed to save force push setting`,
            description: `Toast shown when saving the always force push toggle fails`,
          }),
          { errorAnalytics: { toastId: `settings.git.forcePush.save.error` } },
        );
      }),
      (e[12] = n),
      (e[13] = t),
      (e[14] = y),
      (e[15] = b))
    : ((y = e[14]), (b = e[15]));
  let S;
  e[16] !== _ || e[17] !== y || e[18] !== b
    ? ((S = { mutationFn: _, onSuccess: y, onError: b }),
      (e[16] = _),
      (e[17] = y),
      (e[18] = b),
      (e[19] = S))
    : (S = e[19]);
  let C = x(S),
    w;
  e[20] === t
    ? (w = e[21])
    : ((w = (e) => o(t, P.pullRequestMergeMethod, e)),
      (e[20] = t),
      (e[21] = w));
  let T, D;
  e[22] !== n || e[23] !== t
    ? ((D = () => {
        t.get(E).success(
          n.formatMessage({
            id: `settings.git.pullRequestMergeMethod.save.success`,
            defaultMessage: `Saved pull request merge method`,
            description: `Toast shown when the pull request merge method setting is saved`,
          }),
        );
      }),
      (T = () => {
        t.get(E).danger(
          n.formatMessage({
            id: `settings.git.pullRequestMergeMethod.save.error`,
            defaultMessage: `Failed to save pull request merge method`,
            description: `Toast shown when saving the pull request merge method setting fails`,
          }),
          {
            errorAnalytics: {
              toastId: `settings.git.pullRequestMergeMethod.save.error`,
            },
          },
        );
      }),
      (e[22] = n),
      (e[23] = t),
      (e[24] = T),
      (e[25] = D))
    : ((T = e[24]), (D = e[25]));
  let O;
  e[26] !== T || e[27] !== w || e[28] !== D
    ? ((O = { mutationFn: w, onSuccess: D, onError: T }),
      (e[26] = T),
      (e[27] = w),
      (e[28] = D),
      (e[29] = O))
    : (O = e[29]);
  let k = x(O),
    A;
  e[30] === t
    ? (A = e[31])
    : ((A = (e) => o(t, P.createPullRequestAsDraft, e)),
      (e[30] = t),
      (e[31] = A));
  let j, M;
  e[32] !== n || e[33] !== t
    ? ((j = (e, r) => {
        r
          ? t.get(E).success(
              n.formatMessage({
                id: `settings.git.createDraftPullRequest.save.enabled`,
                defaultMessage: `Create draft pull requests enabled`,
                description: `Toast shown when the draft pull request toggle is enabled`,
              }),
            )
          : t.get(E).success(
              n.formatMessage({
                id: `settings.git.createDraftPullRequest.save.disabled`,
                defaultMessage: `Create draft pull requests disabled`,
                description: `Toast shown when the draft pull request toggle is disabled`,
              }),
            );
      }),
      (M = () => {
        t.get(E).danger(
          n.formatMessage({
            id: `settings.git.createDraftPullRequest.save.error`,
            defaultMessage: `Failed to save draft pull request setting`,
            description: `Toast shown when saving the draft pull request toggle fails`,
          }),
          {
            errorAnalytics: {
              toastId: `settings.git.createDraftPullRequest.save.error`,
            },
          },
        );
      }),
      (e[32] = n),
      (e[33] = t),
      (e[34] = j),
      (e[35] = M))
    : ((j = e[34]), (M = e[35]));
  let N;
  e[36] !== A || e[37] !== j || e[38] !== M
    ? ((N = { mutationFn: A, onSuccess: j, onError: M }),
      (e[36] = A),
      (e[37] = j),
      (e[38] = M),
      (e[39] = N))
    : (N = e[39]);
  let I = x(N),
    L = a,
    R = r ?? L,
    z = r != null && r !== L,
    B = h.isPending,
    V = C.isPending,
    H = I.isPending,
    W = k.isPending,
    G;
  e[40] !== R || e[41] !== B || e[42] !== z || e[43] !== h
    ? ((G = () => {
        z && !B && h.mutate(R);
      }),
      (e[40] = R),
      (e[41] = B),
      (e[42] = z),
      (e[43] = h),
      (e[44] = G))
    : (G = e[44]);
  let se = G,
    ue;
  e[45] !== C || e[46] !== V
    ? ((ue = (e) => {
        V || C.mutate(e);
      }),
      (e[45] = C),
      (e[46] = V),
      (e[47] = ue))
    : (ue = e[47]);
  let de = ue,
    fe;
  e[48] !== I || e[49] !== H
    ? ((fe = (e) => {
        H || I.mutate(e);
      }),
      (e[48] = I),
      (e[49] = H),
      (e[50] = fe))
    : (fe = e[50]);
  let pe = fe,
    me;
  e[51] !== W || e[52] !== l || e[53] !== k
    ? ((me = (e) => {
        W || (e !== l && k.mutate(e));
      }),
      (e[51] = W),
      (e[52] = l),
      (e[53] = k),
      (e[54] = me))
    : (me = e[54]);
  let he = me,
    K = z && !B,
    q;
  e[55] === se
    ? (q = e[56])
    : ((q = (e) => {
        (e.preventDefault(), se());
      }),
      (e[55] = se),
      (e[56] = q));
  let ge;
  (e[57] !== K || e[58] !== q
    ? ((ge = { accelerator: `CmdOrCtrl+S`, enabled: K, onKeyDown: q }),
      (e[57] = K),
      (e[58] = q),
      (e[59] = ge))
    : (ge = e[59]),
    oe(ge));
  let _e;
  e[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = (0, $.jsx)(ie, { slug: `git-settings` })), (e[60] = _e))
    : (_e = e[60]);
  let ve;
  e[61] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ve = (0, $.jsx)(Se, {})), (e[61] = ve))
    : (ve = e[61]);
  let be, xe;
  e[62] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = (0, $.jsx)(g, { ...X.branchPrefix })),
      (xe = (0, $.jsx)(g, {
        id: `settings.git.branchPrefix.description`,
        defaultMessage: `Prefix used when ChatGPT creates new branches`,
        description: `Description for git branch prefix setting`,
      })),
      (e[62] = be),
      (e[63] = xe))
    : ((be = e[62]), (xe = e[63]));
  let J;
  e[64] !== B || e[65] !== L
    ? ((J = (e) => {
        if (B) return;
        let t = e.target.value;
        i(t === L ? null : t);
      }),
      (e[64] = B),
      (e[65] = L),
      (e[66] = J))
    : (J = e[66]);
  let Ce;
  e[67] === n
    ? (Ce = e[68])
    : ((Ce = n.formatMessage({
        id: `settings.git.branchPrefix.placeholder`,
        defaultMessage: `codex/`,
        description: `Placeholder for git branch prefix input`,
      })),
      (e[67] = n),
      (e[68] = Ce));
  let Y;
  e[69] === n
    ? (Y = e[70])
    : ((Y = n.formatMessage({
        id: `settings.git.branchPrefix.ariaLabel`,
        defaultMessage: `Branch prefix`,
        description: `Aria label for git branch prefix input`,
      })),
      (e[69] = n),
      (e[70] = Y));
  let we;
  e[71] !== R ||
  e[72] !== se ||
  e[73] !== B ||
  e[74] !== J ||
  e[75] !== Ce ||
  e[76] !== Y
    ? ((we = (0, $.jsx)(v, {
        label: be,
        description: xe,
        control: (0, $.jsx)(`div`, {
          className: `w-56 max-w-full`,
          children: (0, $.jsx)(ce, {
            value: R,
            onChange: J,
            onBlur: se,
            placeholder: Ce,
            "aria-label": Y,
            disabled: B,
          }),
        }),
      })),
      (e[71] = R),
      (e[72] = se),
      (e[73] = B),
      (e[74] = J),
      (e[75] = Ce),
      (e[76] = Y),
      (e[77] = we))
    : (we = e[77]);
  let Te, De;
  e[78] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = (0, $.jsx)(g, { ...X.pullRequestMergeMethod })),
      (De = (0, $.jsx)(g, {
        id: `settings.git.pullRequestMergeMethod.description`,
        defaultMessage: `Choose how ChatGPT merges pull requests`,
        description: `Supporting text for the setting that controls which GitHub merge strategy ChatGPT uses for pull requests`,
      })),
      (e[78] = Te),
      (e[79] = De))
    : ((Te = e[78]), (De = e[79]));
  let Z;
  e[80] === n
    ? (Z = e[81])
    : ((Z = n.formatMessage({
        id: `settings.git.pullRequestMergeMethod.ariaLabel`,
        defaultMessage: `Pull request merge method`,
        description: `Accessible label for pull request merge method selector`,
      })),
      (e[80] = n),
      (e[81] = Z));
  let Oe;
  e[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Oe = (0, $.jsx)(g, { ...X.merge })), (e[82] = Oe))
    : (Oe = e[82]);
  let Ae;
  e[83] === n
    ? (Ae = e[84])
    : ((Ae = n.formatMessage(X.merge)), (e[83] = n), (e[84] = Ae));
  let Q;
  e[85] !== W || e[86] !== Ae
    ? ((Q = { id: `merge`, label: Oe, ariaLabel: Ae, disabled: W }),
      (e[85] = W),
      (e[86] = Ae),
      (e[87] = Q))
    : (Q = e[87]);
  let je;
  e[88] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = (0, $.jsx)(g, { ...X.squash })), (e[88] = je))
    : (je = e[88]);
  let Me;
  e[89] === n
    ? (Me = e[90])
    : ((Me = n.formatMessage(X.squash)), (e[89] = n), (e[90] = Me));
  let Ne;
  e[91] !== W || e[92] !== Me
    ? ((Ne = { id: `squash`, label: je, ariaLabel: Me, disabled: W }),
      (e[91] = W),
      (e[92] = Me),
      (e[93] = Ne))
    : (Ne = e[93]);
  let Ie;
  e[94] !== Q || e[95] !== Ne
    ? ((Ie = [Q, Ne]), (e[94] = Q), (e[95] = Ne), (e[96] = Ie))
    : (Ie = e[96]);
  let Le;
  e[97] !== he || e[98] !== l || e[99] !== Z || e[100] !== Ie
    ? ((Le = (0, $.jsx)(v, {
        label: Te,
        description: De,
        control: (0, $.jsx)(le, {
          ariaLabel: Z,
          selectedId: l,
          onSelect: he,
          options: Ie,
        }),
      })),
      (e[97] = he),
      (e[98] = l),
      (e[99] = Z),
      (e[100] = Ie),
      (e[101] = Le))
    : (Le = e[101]);
  let Re, ze;
  e[102] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = (0, $.jsx)(g, { ...X.alwaysForcePush })),
      (ze = (0, $.jsx)(g, {
        id: `settings.git.forcePush.description`,
        defaultMessage: `Use --force-with-lease when pushing from ChatGPT`,
        description: `Explains that enabling this Git setting makes ChatGPT use --force-with-lease when it pushes`,
      })),
      (e[102] = Re),
      (e[103] = ze))
    : ((Re = e[102]), (ze = e[103]));
  let Be;
  e[104] === de
    ? (Be = e[105])
    : ((Be = (e) => {
        de(e);
      }),
      (e[104] = de),
      (e[105] = Be));
  let Ve;
  e[106] === n
    ? (Ve = e[107])
    : ((Ve = n.formatMessage({
        id: `settings.git.forcePush.ariaLabel`,
        defaultMessage: `Always force push`,
        description: `Accessible label for toggling whether ChatGPT uses --force-with-lease for Git pushes`,
      })),
      (e[106] = n),
      (e[107] = Ve));
  let He;
  e[108] !== s || e[109] !== V || e[110] !== Be || e[111] !== Ve
    ? ((He = (0, $.jsx)(v, {
        label: Re,
        description: ze,
        control: (0, $.jsx)(re, {
          checked: s,
          disabled: V,
          onChange: Be,
          ariaLabel: Ve,
        }),
      })),
      (e[108] = s),
      (e[109] = V),
      (e[110] = Be),
      (e[111] = Ve),
      (e[112] = He))
    : (He = e[112]);
  let Ue, We;
  e[113] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ue = (0, $.jsx)(g, { ...X.createDraftPullRequests })),
      (We = (0, $.jsx)(g, {
        id: `settings.git.createDraftPullRequest.description`,
        defaultMessage: `Use draft pull requests by default when creating PRs from ChatGPT`,
        description: `Description for create draft pull requests toggle`,
      })),
      (e[113] = Ue),
      (e[114] = We))
    : ((Ue = e[113]), (We = e[114]));
  let Ge;
  e[115] === pe
    ? (Ge = e[116])
    : ((Ge = (e) => {
        pe(e);
      }),
      (e[115] = pe),
      (e[116] = Ge));
  let Ke;
  e[117] === n
    ? (Ke = e[118])
    : ((Ke = n.formatMessage({
        id: `settings.git.createDraftPullRequest.ariaLabel`,
        defaultMessage: `Create draft pull requests`,
        description: `Aria label for create draft pull requests toggle`,
      })),
      (e[117] = n),
      (e[118] = Ke));
  let qe;
  e[119] !== c || e[120] !== H || e[121] !== Ge || e[122] !== Ke
    ? ((qe = (0, $.jsx)(v, {
        label: Ue,
        description: We,
        control: (0, $.jsx)(re, {
          checked: c,
          disabled: H,
          onChange: Ge,
          ariaLabel: Ke,
        }),
      })),
      (e[119] = c),
      (e[120] = H),
      (e[121] = Ge),
      (e[122] = Ke),
      (e[123] = qe))
    : (qe = e[123]);
  let Je;
  e[124] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Je = (0, $.jsx)($.Fragment, { children: (0, $.jsx)(ke, {}) })),
      (e[124] = Je))
    : (Je = e[124]);
  let Ye;
  e[125] !== we || e[126] !== Le || e[127] !== He || e[128] !== qe
    ? ((Ye = (0, $.jsx)(U, {
        children: (0, $.jsx)(U.Content, {
          children: (0, $.jsxs)(te, { children: [ve, we, Le, He, qe, Je] }),
        }),
      })),
      (e[125] = we),
      (e[126] = Le),
      (e[127] = He),
      (e[128] = qe),
      (e[129] = Ye))
    : (Ye = e[129]);
  let Xe;
  e[130] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xe = (0, $.jsx)($.Fragment, { children: (0, $.jsx)(Ee, {}) })),
      (e[130] = Xe))
    : (Xe = e[130]);
  let Ze, Qe;
  e[131] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ze = (0, $.jsx)(g, { ...X.commitInstructions })),
      (Qe = (0, $.jsx)(g, {
        id: `settings.git.commitInstructions.description`,
        defaultMessage: `Added to commit message generation prompts`,
        description: `Description for commit instructions`,
      })),
      (e[131] = Ze),
      (e[132] = Qe))
    : ((Ze = e[131]), (Qe = e[132]));
  let $e;
  e[133] === n
    ? ($e = e[134])
    : (($e = n.formatMessage({
        id: `settings.git.commitInstructions.placeholder`,
        defaultMessage: `Add commit message guidance…`,
        description: `Placeholder for commit instructions textarea`,
      })),
      (e[133] = n),
      (e[134] = $e));
  let et;
  e[135] === n
    ? (et = e[136])
    : ((et = n.formatMessage({
        id: `settings.git.commitInstructions.ariaLabel`,
        defaultMessage: `Commit instructions`,
        description: `Aria label for commit instructions textarea`,
      })),
      (e[135] = n),
      (e[136] = et));
  let tt;
  e[137] !== $e || e[138] !== et
    ? ((tt = (0, $.jsx)(ye, {
        setting: P.commitInstructions,
        title: Ze,
        subtitle: Qe,
        placeholder: $e,
        ariaLabel: et,
      })),
      (e[137] = $e),
      (e[138] = et),
      (e[139] = tt))
    : (tt = e[139]);
  let nt, rt;
  e[140] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((nt = (0, $.jsx)(g, { ...X.pullRequestInstructions })),
      (rt = (0, $.jsx)(g, {
        id: `settings.git.prInstructions.description`,
        defaultMessage: `Added to PR title/description generation prompts`,
        description: `Description for pull request instructions`,
      })),
      (e[140] = nt),
      (e[141] = rt))
    : ((nt = e[140]), (rt = e[141]));
  let it;
  e[142] === n
    ? (it = e[143])
    : ((it = n.formatMessage({
        id: `settings.git.prInstructions.placeholder`,
        defaultMessage: `Add pull request guidance…`,
        description: `Placeholder for pull request instructions textarea`,
      })),
      (e[142] = n),
      (e[143] = it));
  let at;
  e[144] === n
    ? (at = e[145])
    : ((at = n.formatMessage({
        id: `settings.git.prInstructions.ariaLabel`,
        defaultMessage: `Pull request instructions`,
        description: `Aria label for pull request instructions textarea`,
      })),
      (e[144] = n),
      (e[145] = at));
  let ot;
  e[146] !== it || e[147] !== at
    ? ((ot = (0, $.jsx)(ye, {
        setting: P.pullRequestInstructions,
        title: nt,
        subtitle: rt,
        placeholder: it,
        ariaLabel: at,
      })),
      (e[146] = it),
      (e[147] = at),
      (e[148] = ot))
    : (ot = e[148]);
  let st;
  return (
    e[149] !== Ye || e[150] !== tt || e[151] !== ot
      ? ((st = (0, $.jsxs)(ae, { title: _e, children: [Ye, Xe, tt, ot] })),
        (e[149] = Ye),
        (e[150] = tt),
        (e[151] = ot),
        (e[152] = st))
      : (st = e[152]),
    st
  );
}
var Pe, Fe, $;
function Ie() {
  return (Ie = e(() => {
    ((Pe = R()),
      O(),
      M(),
      z(),
      (Fe = A()),
      y(),
      H(),
      W(),
      C(),
      N(),
      se(),
      p(),
      r(),
      ue(),
      J(),
      we(),
      Te(),
      Oe(),
      Me(),
      G(),
      u(),
      B(),
      c(),
      ($ = j()));
  }))();
}
Ie();
export { Ne as GitSettings };
//# sourceMappingURL=git-settings-894342f364c1.js.map
