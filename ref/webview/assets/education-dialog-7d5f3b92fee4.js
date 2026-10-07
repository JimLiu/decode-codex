import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  KS as t,
  M3 as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  US as s,
  WS as c,
  YS as l,
  ZS as u,
  _3 as d,
  eC as f,
  eln as p,
  sfn as m,
  tC as h,
  v4 as g,
  vtt as _,
} from "./app-shared-122c56612a72.js";
import {
  JY as v,
  Mg as y,
  Ng as b,
  YY as x,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as S,
  t as C,
} from "./git-summary-branch-changes-row-a401f7f4e2ea.js";
import { n as w, t as T } from "./worktree-creation-row-8b7215b782c4.js";
function E(e) {
  let a = (0, j.c)(35),
    { onClose: o, onShown: l, onTry: p } = e,
    m;
  a[0] === o
    ? (m = a[1])
    : ((m = (e) => {
        (e.preventDefault(), o());
      }),
      (a[0] = o),
      (a[1] = m));
  let h;
  a[2] !== l || a[3] !== m
    ? ((h = {
        "aria-describedby": void 0,
        onOpenAutoFocus: l,
        onEscapeKeyDown: m,
      }),
      (a[2] = l),
      (a[3] = m),
      (a[4] = h))
    : (h = a[4]);
  let _;
  a[5] === o
    ? (_ = a[6])
    : ((_ = (e) => {
        e || o();
      }),
      (a[5] = o),
      (a[6] = _));
  let b;
  a[7] === p
    ? (b = a[8])
    : ((b = (e) => {
        (e.preventDefault(), p());
      }),
      (a[7] = p),
      (a[8] = b));
  let x;
  a[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, M.jsx)(`img`, {
        className: `absolute inset-0 h-full w-full object-cover`,
        alt: ``,
        src: y,
      })),
      (a[9] = x))
    : (x = a[9]);
  let S;
  a[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, M.jsx)(i, {
        id: `composer.worktreePrompt.education.preview.navigation`,
        defaultMessage: `Update navigation`,
        description: `Example name of an existing Git worktree in an illustration of the task summary panel`,
      })),
      (a[10] = S))
    : (S = a[10]);
  let w;
  a[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, M.jsx)(v.Section, {
        mode: `heading`,
        sectionKey: `worktree-education-navigation`,
        title: S,
        children: (0, M.jsx)(C, {
          branchName: `codex/update-navigation`,
          diffStats: { additions: 84, deletions: 16 },
          isDiffStatsLoading: !1,
        }),
      })),
      (a[11] = w))
    : (w = a[11]);
  let E;
  a[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, M.jsx)(i, {
        id: `composer.worktreePrompt.education.preview.tests`,
        defaultMessage: `Add tests`,
        description: `Example name of a second existing Git worktree in an illustration of the task summary panel`,
      })),
      (a[12] = E))
    : (E = a[12]);
  let N;
  a[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, M.jsx)(v.Section, {
        mode: `heading`,
        sectionKey: `worktree-education-tests`,
        title: E,
        children: (0, M.jsx)(C, {
          branchName: `codex/add-tests`,
          diffStats: { additions: 36, deletions: 4 },
          isDiffStatsLoading: !1,
        }),
      })),
      (a[13] = N))
    : (N = a[13]);
  let P;
  a[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, M.jsxs)(`div`, {
        className: `relative w-full shrink-0 overflow-hidden bg-surface px-6 py-5`,
        "aria-hidden": `true`,
        inert: !0,
        children: [
          x,
          (0, M.jsx)(`div`, {
            className: `relative mx-auto w-full max-w-xs`,
            children: (0, M.jsxs)(v.Content, {
              children: [
                w,
                N,
                (0, M.jsx)(v.Section, {
                  mode: `heading`,
                  sectionKey: `worktree-education-edge-cases`,
                  title: (0, M.jsx)(i, {
                    id: `composer.worktreePrompt.education.preview.edgeCases`,
                    defaultMessage: `Fix edge cases`,
                    description: `Example name of a third Git worktree that is still being created in an illustration of the task summary panel`,
                  }),
                  children: (0, M.jsx)(T, { stage: `creating` }),
                }),
              ],
            }),
          }),
        ],
      })),
      (a[14] = P))
    : (P = a[14]);
  let F;
  a[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (0, M.jsx)(t, {
        children: (0, M.jsx)(`div`, {
          className: `text-center`,
          children: (0, M.jsx)(f, {
            className: `heading-dialog font-semibold text-pretty`,
            children: (0, M.jsx)(i, {
              id: `composer.worktreePrompt.education.title`,
              defaultMessage: `Worktrees that just work`,
              description: `Title introducing how Codex manages Git worktrees for a task automatically, without making the user wait`,
            }),
          }),
        }),
      })),
      (a[15] = F))
    : (F = a[15]);
  let I;
  a[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, M.jsx)(d, {})), (a[16] = I))
    : (I = a[16]);
  let L;
  a[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, M.jsx)(A, {
        icon: I,
        children: (0, M.jsx)(i, {
          id: `composer.worktreePrompt.education.benefit.background`,
          defaultMessage: `<strong>Get started right away.</strong> Codex keeps working while your worktrees are created.`,
          description: `Benefit of background Git worktree creation: Codex can immediately start other useful work. The strong tag emphasizes the opening sentence.`,
          values: { strong: k },
        }),
      })),
      (a[17] = L))
    : (L = a[17]);
  let R;
  a[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, M.jsx)(n, {})), (a[18] = R))
    : (R = a[18]);
  let z;
  a[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, M.jsx)(A, {
        icon: R,
        children: (0, M.jsx)(i, {
          id: `composer.worktreePrompt.education.benefit.multiple`,
          defaultMessage: `<strong>Use as many as you need.</strong> Codex adds them to your task summary.`,
          description: `Benefit of allowing Codex to create and attach multiple Git worktrees to one task, where they can be found in its summary panel. The strong tag emphasizes the opening sentence.`,
          values: { strong: O },
        }),
      })),
      (a[19] = z))
    : (z = a[19]);
  let B;
  a[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, M.jsx)(g, {})), (a[20] = B))
    : (B = a[20]);
  let V;
  a[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, M.jsx)(t, {
        spacing: `large`,
        children: (0, M.jsxs)(`ul`, {
          className: `flex flex-col gap-3`,
          children: [
            L,
            z,
            (0, M.jsx)(A, {
              icon: B,
              children: (0, M.jsx)(i, {
                id: `composer.worktreePrompt.education.benefit.cleanup`,
                defaultMessage: `<strong>Cleanup is automatic.</strong> Codex takes care of it when you archive the task.`,
                description: `Benefit of automatic cleanup for Codex-managed Git worktrees when the user archives their task. The strong tag emphasizes the opening sentence.`,
                values: { strong: D },
              }),
            }),
          ],
        }),
      })),
      (a[21] = V))
    : (V = a[21]);
  let H;
  a[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, M.jsx)(i, {
        id: `composer.worktreePrompt.education.close`,
        defaultMessage: `Close`,
        description: `Dismisses the worktree introduction and keeps the native Git worktree selection`,
      })),
      (a[22] = H))
    : (H = a[22]);
  let U;
  a[23] === o
    ? (U = a[24])
    : ((U = (0, M.jsx)(r, { color: `secondary`, onClick: o, children: H })),
      (a[23] = o),
      (a[24] = U));
  let W;
  a[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, M.jsx)(r, {
        type: `submit`,
        children: (0, M.jsx)(i, {
          id: `composer.worktreePrompt.education.try`,
          defaultMessage: `Try it now`,
          description: `Adds the model-driven Git worktree instructions to this composer`,
        }),
      })),
      (a[25] = W))
    : (W = a[25]);
  let G;
  a[26] === U
    ? (G = a[27])
    : ((G = (0, M.jsxs)(s, {
        children: [
          F,
          V,
          (0, M.jsx)(t, {
            spacing: `large`,
            children: (0, M.jsx)(`div`, {
              className: `max-w-full self-center`,
              children: (0, M.jsxs)(c, { children: [U, W] }),
            }),
          }),
        ],
      })),
      (a[26] = U),
      (a[27] = G));
  let K;
  a[28] !== G || a[29] !== b
    ? ((K = (0, M.jsxs)(s, {
        as: `form`,
        className: `select-none`,
        size: `viewport`,
        variant: `chatgpt`,
        onSubmit: b,
        children: [P, G],
      })),
      (a[28] = G),
      (a[29] = b),
      (a[30] = K))
    : (K = a[30]);
  let q;
  return (
    a[31] !== h || a[32] !== K || a[33] !== _
      ? ((q = (0, M.jsx)(u, {
          contentProps: h,
          open: !0,
          onOpenChange: _,
          showDialogClose: !1,
          size: `medium`,
          variant: `promotional`,
          children: K,
        })),
        (a[31] = h),
        (a[32] = K),
        (a[33] = _),
        (a[34] = q))
      : (q = a[34]),
    q
  );
}
function D(e) {
  return (0, M.jsx)(`strong`, { children: e }, `strong`);
}
function O(e) {
  return (0, M.jsx)(`strong`, { children: e }, `strong`);
}
function k(e) {
  return (0, M.jsx)(`strong`, { children: e }, `strong`);
}
function A(e) {
  let t = (0, j.c)(7),
    { children: n, icon: r } = e,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = (0, M.jsx)(`span`, {
        className: `flex items-center justify-center text-secondary`,
        children: r,
      })),
      (t[0] = r),
      (t[1] = i));
  let a;
  t[2] === n
    ? (a = t[3])
    : ((a = (0, M.jsx)(`span`, {
        className: `min-w-0 text-sm leading-5 text-default`,
        children: n,
      })),
      (t[2] = n),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, M.jsxs)(`li`, {
          className: `flex items-center gap-3`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
var j, M;
function N() {
  return (N = e(() => {
    ((j = m()), a(), b(), o(), h(), l(), _(), S(), w(), x(), (M = p()));
  }))();
}
N();
export { E as WorktreePromptEducationDialog };
//# sourceMappingURL=education-dialog-7d5f3b92fee4.js.map
