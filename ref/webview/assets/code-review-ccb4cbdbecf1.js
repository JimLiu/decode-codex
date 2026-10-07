import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  EOt as t,
  G3t as n,
  GJt as r,
  KJt as i,
  NNt as a,
  Oin as o,
  QJt as s,
  Rin as c,
  SOt as l,
  Tun as u,
  Vj as d,
  W3t as f,
  WFt as p,
  ZA as m,
  ZJt as h,
  cdn as g,
  f7t as _,
  jNt as v,
  kun as y,
  ldn as b,
  m7t as x,
  sfn as S,
  vYt as C,
  zFt as w,
} from "./app-shared-122c56612a72.js";
import {
  JRt as T,
  KRt as E,
  Kjt as D,
  Ujt as O,
  mht as k,
  pht as A,
  qRt as j,
} from "./app-initial-69cd8dbddec5.js";
var M;
function N() {
  return (N = e(() => {
    M = `# Review Guidelines

You are acting as a reviewer for a proposed code change made by another engineer.

Review the change and respond in normal Markdown. Do not return JSON, XML, a findings object, or any structured review schema.

When feedback should be attached directly to a changed line, emit one \`::code-comment{...}\` directive for that issue. The directive creates an inline code comment in the review UI; keep the visible response as normal Markdown. Emit no directives when there are no actionable inline comments.

Required \`code-comment\` attributes: \`title\`, \`body\`, and \`file\`. Optional attributes: \`start\`, \`end\`, and \`priority\`. Use the shortest useful line range. \`file\` should be an absolute path or include the workspace folder segment.

Focus on discrete, actionable issues the original author would likely fix if they knew about them. Prefer no issues over speculative or low-signal feedback.

General guidelines for whether to call out an issue:

1. It meaningfully impacts correctness, performance, security, or maintainability.
2. It is discrete and actionable.
3. It was introduced by the change under review.
4. The author would likely fix it once aware.
5. It does not rely on unstated assumptions about intent.
6. It identifies the affected behavior clearly rather than speculating broadly.

## Repository Rule Attribution

Use the root and scoped project instruction files applicable to changed files, respecting normal project-document precedence (\`AGENTS.override.md\`, \`AGENTS.md\`, then configured fallback filenames) and selecting at most one file per directory. Guidance may use headings, checklists, bullets, tables, or concise prose; do not require formal IDs or schemas. More-specific guidance wins on conflict, and user instructions about review scope or style take precedence.

Review the diff independently and deduplicate findings by changed location and defect/remedy. A finding is rule-supported only when applicable guidance materially contributes repository-specific scope, an invariant, remedy, convention, or confirmation behavior beyond generic correctness advice. Preserve and union rule support when candidates merge, then check every final candidate against the applicable rules. Do not omit ordinary findings or invent findings solely because a rule file exists.

When collaboration is available, use at most one focused investigator per applicable rule. For each rule-supported finding, verify the applicable project instruction file that supplies the rule and its smallest supporting line range, then include one compact Markdown or local-file reference in the visible comment body. Do not fabricate citations or add hidden metadata.

When you call out an issue, include the relevant file and line or function in prose, explain the scenario where it matters, and keep the explanation concise. Use priority labels such as \`[P1]\` or \`[P2]\` only when helpful to communicate severity.

If there are no actionable issues, say that directly and briefly.
`;
  }))();
}
function P({ reviewInstructions: e, requestMessage: t }) {
  return [w, M.trim(), e.trim(), u, t].join(`
`);
}
async function F({ context: e, hostId: t, intl: n }) {
  if (e.mode === `uncommitted`) {
    let e = n.formatMessage({
      id: `quickAction.request.codeReview.uncommitted`,
      defaultMessage: `Please review my uncommitted changes`,
      description: `User message used when reviewing uncommitted changes`,
    });
    return {
      diffFilter: `unstaged`,
      prompt: P({ reviewInstructions: z, requestMessage: e }),
      baseBranch: null,
    };
  }
  let r = await l(`git-merge-base`, {
    source: `review_model`,
    params: { gitRoot: e.gitRoot, baseBranch: e.baseBranch, hostId: t },
  });
  if (!r.mergeBaseSha)
    throw Error(
      `Failed to resolve a merge base between HEAD and ${e.baseBranch}.`,
    );
  let i = n.formatMessage(
    {
      id: `quickAction.request.codeReview.branches`,
      defaultMessage: `Please review changes on {from} against {to}`,
      description: `User message used when reviewing against a selected base branch`,
    },
    { from: e.sourceBranch, to: e.baseBranch },
  );
  return {
    diffFilter: `branch`,
    prompt: P({
      reviewInstructions: R.replaceAll(`{baseBranch}`, e.baseBranch).replaceAll(
        `{mergeBaseSha}`,
        r.mergeBaseSha.trim(),
      ),
      requestMessage: i,
    }),
    baseBranch: e.baseBranch,
  };
}
function I(e) {
  let t = (0, L.c)(15),
    { hostId: i, permissions: a, onError: o, onSuccess: l } = e,
    u = x(r),
    p = c(),
    m;
  t[0] !== i || t[1] !== p || t[2] !== a || t[3] !== u
    ? ((m = async (e) => {
        let { context: t, conversationId: r, delivery: o } = e,
          { gitRoot: s, cwd: c } = t,
          l = await F({ context: t, hostId: i, intl: p }),
          m = r == null ? null : u.get(d, r);
        if (o === `inline` && r != null && m === i) {
          if (u.get(v, i) == null)
            throw Error(`Code review host is unavailable`);
          return (
            await D(u, i, r, {
              request: {
                turnTrigger: `code_review`,
                threadId: r,
                cwd: c,
                input: [{ type: `text`, text: l.prompt, text_elements: [] }],
                approvalsReviewer: a.approvalsReviewer,
                ...n(a),
                ...(a.activePermissionProfile == null
                  ? {}
                  : { runtimeWorkspaceRoots: f(a) }),
                collaborationMode: null,
                serviceTier: await k(u, i, null),
              },
              context: { inheritThreadSettings: !1 },
            }),
            {
              delivery: `inline`,
              diffFilter: l.diffFilter,
              baseBranch: l.baseBranch,
            }
          );
        }
        let h = await T(u, i, {
          threadSource: `code_review`,
          turnTrigger: `code_review`,
          input: [{ type: `text`, text: l.prompt, text_elements: [] }],
          cwd: c,
          workspaceRoots: [s],
          collaborationMode: null,
          serviceTier: await k(u, i, null),
          permissionsConfig: a,
          approvalsReviewer: a.approvalsReviewer,
        });
        if (h.status !== `created`) throw E(u, h);
        return {
          baseBranch: l.baseBranch,
          conversationId: h.conversationId,
          creation: h,
          delivery: `detached`,
          diffFilter: l.diffFilter,
        };
      }),
      (t[0] = i),
      (t[1] = p),
      (t[2] = a),
      (t[3] = u),
      (t[4] = m))
    : (m = t[4]);
  let h;
  t[5] !== o || t[6] !== l || t[7] !== u
    ? ((h = (e) => {
        if ((l(e), e.delivery === `detached` && e.creation != null)) {
          let t = E(u, e.creation);
          t != null && o(t);
        }
      }),
      (t[5] = o),
      (t[6] = l),
      (t[7] = u),
      (t[8] = h))
    : (h = t[8]);
  let g;
  t[9] === o
    ? (g = t[10])
    : ((g = (e) => {
        (b.error(`Failed to start quick review conversation`, {
          safe: {},
          sensitive: { error: e },
        }),
          o(e));
      }),
      (t[9] = o),
      (t[10] = g));
  let _;
  return (
    t[11] !== m || t[12] !== h || t[13] !== g
      ? ((_ = { mutationFn: m, onSuccess: h, onError: g }),
        (t[11] = m),
        (t[12] = h),
        (t[13] = g),
        (t[14] = _))
      : (_ = t[14]),
    s(_)
  );
}
var L, R, z;
function B() {
  return (B = e(() => {
    ((L = S()),
      h(),
      _(),
      C(),
      y(),
      p(),
      o(),
      a(),
      m(),
      j(),
      O(),
      A(),
      N(),
      i(),
      g(),
      t(),
      (R =
        "Review the code changes against the base branch '{baseBranch}'. The merge base commit for this comparison is {mergeBaseSha}. Run `git diff {mergeBaseSha}` to inspect the changes relative to {baseBranch}. Provide concise, actionable feedback in a normal Markdown response."),
      (z = `Review the current code changes (staged, unstaged, and untracked files) and provide concise, actionable feedback in a normal Markdown response.`));
  }))();
}
export { F as n, I as r, B as t };
//# sourceMappingURL=code-review-ccb4cbdbecf1.js.map
