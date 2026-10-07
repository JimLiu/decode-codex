import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $1 as t,
  DJt as n,
  EJt as r,
  FZ as i,
  LLt as a,
  OJt as o,
  PZ as s,
  RLt as c,
  T0 as l,
  e0 as u,
  i0 as d,
  kJt as f,
  l0t as ee,
  s0 as te,
  vYt as ne,
  w0 as p,
  zLt as m,
} from "./app-shared-122c56612a72.js";
import { Fi as re, Ni as ie } from "./app-initial-69cd8dbddec5.js";
import { t as ae } from "./content-reference-markers-ec5ac6f13567.js";
import {
  a as oe,
  d as se,
  f as ce,
  l as h,
  n as g,
  p as _,
  r as v,
  u as le,
} from "./inline-followup-markdown-ffa089f953f7.js";
import {
  n as ue,
  t as y,
} from "./split-items-into-render-groups-2df6825934b5.js";
function b(e, t) {
  let n = ``;
  for (let r of x(e, 0)) {
    if (n.length + r.length > t.maxChars) {
      let e = Math.max(0, t.maxChars - t.truncationMarker.length),
        i = `${n.slice(0, e)}${r.slice(0, e)}`.slice(0, e);
      return (
        /[\uD800-\uDBFF]$/.test(i) && (i = i.slice(0, -1)),
        { text: `${i}${t.truncationMarker}`, truncated: !0 }
      );
    }
    n += r;
  }
  return { text: n, truncated: !1 };
}
function* x(e, t) {
  if (typeof e == `string`) {
    yield* S(e);
    return;
  }
  if (typeof e != `object` || !e) {
    yield JSON.stringify(e) ?? `null`;
    return;
  }
  let n = `  `.repeat(t);
  if (Array.isArray(e)) {
    yield `[`;
    for (let r = 0; r < e.length; r++)
      (yield `${r === 0 ? `` : `,`}\n${n}  `, yield* x(e[r], t + 1));
    (e.length > 0 && (yield `\n${n}`), yield `]`);
    return;
  }
  yield `{`;
  let r = !0;
  for (let i in e) {
    if (!Object.hasOwn(e, i)) continue;
    let a = Reflect.get(e, i);
    a !== void 0 &&
      typeof a != `function` &&
      typeof a != `symbol` &&
      (yield `${r ? `` : `,`}\n${n}  `,
      yield* S(i),
      yield `: `,
      yield* x(a, t + 1),
      (r = !1));
  }
  (r || (yield `\n${n}`), yield `}`);
}
function* S(e) {
  yield `"`;
  for (let t = 0; t < e.length; ) {
    let n = Math.min(e.length, t + 1024);
    (n < e.length &&
      /[\uD800-\uDBFF]/.test(e[n - 1]) &&
      /[\uDC00-\uDFFF]/.test(e[n]) &&
      n--,
      yield JSON.stringify(e.slice(t, n)).slice(1, -1),
      (t = n));
  }
  yield `"`;
}
function C(e, t) {
  if (t == null || e.length <= t.maxChars) return e;
  let n = new T(t);
  return (n.append(e), n.toString());
}
function w(e, t) {
  let n = new T(t),
    r = 0,
    i = e.length - 1;
  for (; r <= i && e[r].trim().length === 0; ) r++;
  for (; i > r && e[i].trim().length === 0; ) i--;
  if (r > i) return `>`;
  let a = ``,
    o = (e) => {
      (a.length + e.length > 4096 && (n.append(a), (a = ``)),
        e.length >= 4096 ? n.append(e) : (a += e));
    },
    s = !0,
    c = !1,
    l = (e) => {
      let t =
        c &&
        e.startsWith(`
`)
          ? 1
          : 0;
      c = !1;
      let n = /\r\n?|\n/g;
      for (n.lastIndex = t; ; ) {
        let r = n.exec(e),
          i = r?.index ?? e.length;
        if ((t < i && (s && o(`> `), o(e.slice(t, i)), (s = !1)), r == null))
          return;
        (s && o(`>`),
          o(`
`),
          (s = !0),
          (t = i + r[0].length),
          (c = t === e.length && r[0] === `\r`));
      }
    };
  for (let t = r; t <= i; t++) {
    t !== r &&
      l(`

`);
    let n = e[t];
    (t === r && (n = n.trimStart()), t === i && (n = n.trimEnd()), l(n));
  }
  return (n.append(a), n.toString());
}
var T;
function E() {
  return (E = e(() => {
    T = class {
      limit;
      prefix = ``;
      suffix = null;
      constructor(e) {
        this.limit = e;
      }
      get truncated() {
        return this.suffix != null;
      }
      append(e) {
        if (
          this.suffix == null &&
          this.prefix.length + e.length <= this.limit.maxChars
        ) {
          this.prefix += e;
          return;
        }
        let t = Math.max(
            0,
            this.limit.maxChars - this.limit.truncationMarker.length,
          ),
          n = Math.floor(t / 2),
          r = t - n;
        if (t === 0) {
          ((this.prefix = ``), (this.suffix = ``));
          return;
        }
        this.suffix == null
          ? ((this.suffix = `${this.prefix.slice(-r)}${e.slice(-r)}`.slice(-r)),
            (this.prefix = `${this.prefix.slice(0, n)}${e.slice(0, n)}`.slice(
              0,
              n,
            )))
          : (this.suffix = `${this.suffix}${e.slice(-r)}`.slice(-r));
      }
      toString() {
        if (this.suffix == null) return this.prefix;
        let e = /[\uD800-\uDBFF]$/.test(this.prefix)
            ? this.prefix.slice(0, -1)
            : this.prefix,
          t = /^[\uDC00-\uDFFF]/.test(this.suffix)
            ? this.suffix.slice(1)
            : this.suffix;
        return `${e}${this.limit.truncationMarker.slice(0, this.limit.maxChars)}${t}`;
      }
    };
  }))();
}
function de({
  cwd: e = null,
  markdownLimit: t,
  projectlessOutputDirectory: n = null,
  title: r,
  turns: i,
}) {
  let a = fe(r, t),
    o = [a],
    s = t == null ? null : new T(t);
  s?.append(a);
  for (let r of i) {
    let i = pe({
      turn: r,
      cwd: e,
      projectlessOutputDirectory: n,
      markdownLimit: t,
    });
    i != null &&
      (s == null
        ? o.push(i)
        : (s.append(`

`),
          s.append(i)));
  }
  return `${(
    s?.toString() ??
    o.join(`

`)
  ).trimEnd()}\n`;
}
function fe(e, t) {
  return `# ${je(C(e ?? `Codex conversation`, t))}`;
}
function pe({
  turn: e,
  cwd: t,
  projectlessOutputDirectory: n,
  markdownLimit: r,
}) {
  let a = [],
    o = {
      ...V(e.cwd ?? t),
      budget:
        r == null
          ? void 0
          : { limit: r, remainingChars: r.maxChars, truncated: !1 },
    },
    s =
      n == null
        ? void 0
        : (r) =>
            i({
              cwd: e.cwd ?? (t == null ? null : ee(t)),
              projectlessOutputDirectory: n,
              resourcePath: r,
            }),
    c =
      s == null
        ? e.items
        : e.items.map((e) =>
            e.type === `assistant-message`
              ? { ...e, content: p(e.content, s) }
              : e,
          ),
    {
      userItems: l,
      assistantItem: u,
      agentItems: d,
      automationUpdateItems: f,
      toolOutputItems: te,
      postAssistantItems: ne,
      systemEventItem: m,
      remoteTaskCreatedItems: re,
      personalityChangedItems: ie,
      forkedFromConversationItems: ae,
      modelChangedItems: se,
      modelReroutedItems: ce,
      todoListItem: h,
      proposedPlanItem: g,
      planImplementationItem: _,
      mcpServerElicitationItems: v,
      permissionRequestItems: le,
      approvalItem: y,
      userInputItem: b,
    } = ue(c, e.status, `all`),
    x =
      u != null && o.budget != null
        ? Math.min(u.content.length, Math.floor(o.budget.remainingChars / 2))
        : 0;
  o.budget != null && (o.budget.remainingChars -= x);
  let S = l.map((e) => me(e, o));
  o.budget != null && (o.budget.remainingChars += x);
  let w = u == null ? null : _e(u, { pathContext: o });
  for (let e of se) I(a, D(e, o));
  for (let e of S) I(a, e);
  for (let e of ce) I(a, D(e, o));
  let T = [];
  for (let e of oe(d, { includeGeneratedImages: !0 })) I(T, A(e, o));
  for (let e of f) I(T, D(e, o));
  m != null && I(T, D(m, o));
  for (let t of te) e.status !== `in_progress` && I(T, D(t, o));
  (h != null && I(T, D(h, o)),
    g != null && I(T, D(g, o)),
    _ != null && I(T, D(_, o)));
  for (let e of v) I(T, D(e, o));
  for (let e of le) I(T, D(e, o));
  (y != null && I(T, D(y, o)),
    b != null && I(T, D(b, o)),
    T.length > 0 && a.push(Me(Ke(T.length), T, r)),
    I(a, w));
  for (let e of oe(ne)) I(a, A(e, o));
  for (let e of re) I(a, D(e, o));
  for (let e of ie) I(a, D(e, o));
  for (let e of ae) I(a, D(e, o));
  return (
    o.budget?.truncated && a.push(o.budget.limit.truncationMarker),
    a.length === 0
      ? null
      : C(
          a.join(`

`),
          r,
        )
  );
}
function D(e, t) {
  switch (e.type) {
    case `user-message`:
      return he(e, { escapeDetailsTags: !0, pathContext: t });
    case `assistant-message`:
      return _e(e, { escapeDetailsTags: !0, pathContext: t });
    case `reasoning`:
      return null;
    case `proposed-plan`:
      return P(`Plan`, e.content);
    case `todo-list`:
      return xe(e);
    case `exec`:
      return ve(e, t);
    case `patch`:
      return ye(e, t);
    case `turn-diff`:
      return be(e);
    case `web-search`:
      return `Searched the web for ${W(e.query)}`;
    case `generated-image`:
      return we(e.src, e.status);
    case `image-view`:
      return e.imageCount === 1
        ? `Viewed an image`
        : `Viewed ${e.imageCount} images`;
    case `userInput`:
      return F(
        e.completed ? `User input request` : `User input requested`,
        e.questions.map((e) => `- ${e.question}`),
      );
    case `user-input-response`:
      return F(
        `User input response`,
        e.questionsAndAnswers.flatMap((e) => [
          `- ${e.question}`,
          ...e.answers.map((e) => `  - ${e}`),
        ]),
      );
    case `mcp-server-elicitation`:
      return F(`MCP server elicitation`, [
        e.completed ? `Status: completed` : `Status: pending`,
        `Action: ${e.action ?? `none`}`,
      ]);
    case `permission-request`:
      return F(`Permission request`, [
        e.completed ? `Status: completed` : `Status: pending`,
        `Reason: ${e.reason ?? `Not provided`}`,
        `Response: ${e.response == null ? `none` : `granted`}`,
      ]);
    case `mcp-tool-call`:
      return Se(e, t);
    case `external-event`:
      return ``;
    case `automation-update`:
      return F(`Scheduled task update`, [
        `Mode: ${e.result?.mode ?? `pending`}`,
        `Automation ID: ${e.result?.automationId ?? `pending`}`,
      ]);
    case `dynamic-tool-call`:
      return F(`Tool call`, [
        `Tool: ${e.tool}`,
        e.completed ? `Status: completed` : `Status: running`,
      ]);
    case `worktree-init`:
      return F(`Worktree initialization`, [
        `Worktree: created`,
        e.setup == null ? null : `Environment setup: ${e.setup.outcome}`,
      ]);
    case `automatic-approval-review`:
      return O(e);
    case `multi-agent-action`:
      return F(`Subagent action`, [
        `Action: ${e.action}`,
        `Status: ${e.status}`,
        `Receiver threads: ${e.receiverThreads.length}`,
        e.prompt == null ? null : `Prompt: ${e.prompt}`,
      ]);
    case `subagent-activity`:
    case `dil-reasoning`:
      return null;
    case `plan-implementation`:
      return F(`Plan implementation`, [
        e.isCompleted ? `Status: completed` : `Status: running`,
        e.planContent,
      ]);
    case `remote-task-created`:
      return F(`Remote task created`, [`Task ID: ${e.taskId}`]);
    case `context-compaction`:
      return F(`Context compaction`, [
        `Source: ${e.source}`,
        `Status: ${e.status === `inProgress` ? `running` : e.status}`,
      ]);
    case `personality-changed`:
      return F(`Personality changed`, [`Personality: ${e.personality}`]);
    case `forked-from-conversation`:
      return F(`Copied conversation`, [
        `Source conversation: ${e.sourceConversationId}`,
      ]);
    case `model-changed`:
      return F(`Model changed`, [`${e.fromModel} -> ${e.toModel}`]);
    case `model-rerouted`:
      return F(`Model rerouted`, [
        `${e.fromModel} -> ${e.toModel}`,
        `Reason: ${e.reason}`,
      ]);
    case `auto-review-interruption-warning`:
    case `strict-review-notice`:
      return null;
    case `system-error`:
      return P(`System error`, e.content);
    case `stream-error`:
      return F(`Stream error`, [e.content, e.additionalDetails]);
    case `realtime-transcript`:
      return F(
        `Realtime transcript`,
        e.entries.map(({ role: e, text: t }) => `${e}: ${t}`),
      );
    case `steered`:
    case `worked-for`:
      return null;
  }
}
function me(e, t) {
  let n = he(e, { pathContext: t });
  return n == null ? null : t.budget == null ? Ne(n) : w([n], t.budget.limit);
}
function he(e, { escapeDetailsTags: t = !1, pathContext: n = Q } = {}) {
  let r = [],
    i = J(Pe(e.message, n), n).trim();
  i.length > 0 && r.push(i);
  let a = ge(e, n);
  if ((a.length > 0 && r.push(F(`User context`, a)), r.length === 0))
    return null;
  let o = r.join(`

`);
  return t ? U(o) : o;
}
function ge(e, t) {
  let n = [];
  if (e.attachments.length > 0) {
    n.push(`Attachments:`);
    for (let r of e.attachments) n.push(`- ${r.label}: ${z(r.path, t)}`);
  }
  if (e.images.length > 0) {
    n.push(`Images:`);
    for (let r of e.images) n.push(`- ${z(r, t)}`);
  }
  if (e.comments != null && e.comments.length > 0) {
    n.push(`Comments:`);
    for (let r of e.comments) {
      let e =
          r.origin === `browser` && r.browserTargetLabel != null
            ? `browser:${r.browserTargetLabel}`
            : B(r.path, t),
        i = r.lineRange == null ? `` : ` ${W(r.lineRange)}`;
      n.push(
        `- ${e}${i}: ${R(r.body).replaceAll(
          `
`,
          ` `,
        )}`,
      );
    }
  }
  return (
    e.referencesPriorConversation && n.push(`Referenced prior conversation`),
    e.reviewMode && n.push(`Mode: code review`),
    e.pullRequestFixMode && n.push(`Mode: pull request fix`),
    e.autoResolveSync && n.push(`Mode: auto resolve merge`),
    e.pullRequestCheckNames != null &&
      e.pullRequestCheckNames.length > 0 &&
      n.push(`Pull request checks: ${e.pullRequestCheckNames.join(`, `)}`),
    e.pullRequestMergeConflictNumber !== void 0 &&
      n.push(
        e.pullRequestMergeConflictNumber == null
          ? `Pull request merge conflict`
          : `Pull request merge conflict: #${e.pullRequestMergeConflictNumber}`,
      ),
    n
  );
}
function _e(e, { escapeDetailsTags: t = !1, pathContext: n = Q } = {}) {
  let r = J(Pe(m(a(g(e.content))), n), n).trim();
  return r.length === 0 ? null : t ? U(r) : r;
}
function ve(e, t) {
  let n = [],
    r = u(e.cmd);
  n.push(K(`bash`, `$ ${r}`));
  let i = e.output?.aggregatedOutput;
  if (i != null) {
    let e = R(J(i, t));
    e.trim().length > 0 && n.push(K(`text`, e));
  }
  return (
    n.push($e(e)),
    I(n, k(e.automaticApprovalReviews)),
    L(
      `Ran ${G(r)}`,
      n.join(`

`),
    )
  );
}
function ye(e, t) {
  let n = Object.entries(e.changes).flatMap(([e, n]) => {
    let r = n.type === `update` ? n.unified_diff : n.content;
    if (t.budget != null) {
      if (r.length > t.budget.remainingChars)
        return ((t.budget.truncated = !0), []);
      t.budget.remainingChars -= r.length;
    }
    let i = d(e, n);
    if (i == null)
      return [L(`${Ze(n.type)} ${G(e)}`, `Diff too large to preview`)];
    if (i.trim().length === 0) return [];
    let a = Qe(i);
    return [
      L(`${Ze(n.type)} ${G(e)} +${a.additions} -${a.deletions}`, K(`diff`, i)),
    ];
  });
  return (
    I(n, k(e.automaticApprovalReviews)),
    n.length === 0
      ? null
      : n.join(`
`)
  );
}
function be(e) {
  return L(`Diff`, K(`diff`, e.unifiedDiff));
}
function xe(e) {
  let t = [];
  return (
    e.explanation != null &&
      e.explanation.trim().length > 0 &&
      t.push(H(e.explanation).trim()),
    t.push(
      e.plan.map((e) => `- [${Ae(e.status)}] ${H(e.step)}`).join(`
`),
    ),
    L(
      `Plan`,
      t.join(`

`),
    )
  );
}
function Se(e, t) {
  let n = [];
  if (
    (n.push(
      `MCP tool call\n\n${H(`${e.invocation.server}.${e.invocation.tool}`)}`,
    ),
    n.push(K(`json`, q(e.invocation.arguments, t))),
    I(n, k(e.automaticApprovalReviews)),
    e.result == null)
  )
    return (
      n.push(e.completed ? `Result: none` : `Status: running`),
      n.join(`

`)
    );
  if (e.result.type === `error`)
    return (
      n.push(H(`Error: ${J(e.result.error, t)}`)),
      n.join(`

`)
    );
  let r = e.result.content.map((e) => Ce(e, t)).filter((e) => e.length > 0)
    .join(`

`);
  return (
    r.length > 0 && n.push(r),
    e.result.structuredContent != null &&
      n.push(K(`json`, q(e.result.structuredContent, t))),
    n.join(`

`)
  );
}
function Ce(e, t) {
  switch (e.type) {
    case `text`:
      return K(`text`, J(e.text, t));
    case `image`:
      return H(`Image output: ${J(e.mimeType, t)}`);
    case `audio`:
      return H(`Audio output: ${J(e.mimeType, t)}`);
    case `resource_link`:
      return H(
        `Resource: ${J(e.title ?? e.name ?? e.uri, t)} (${J(e.uri, t)})`,
      );
    case `embedded_resource`: {
      let n = J(e.resource.title ?? e.resource.name ?? e.resource.uri, t),
        r = e.resource.text == null ? null : J(e.resource.text, t);
      return r != null && r.trim().length > 0
        ? `${H(`Resource: ${n}`)}\n\n${K(`text`, r)}`
        : H(`Resource: ${n}`);
    }
    case `unknown`:
      return K(`json`, q(e.raw, t));
  }
}
function O(e) {
  return F(`Auto-review`, [
    `Status: ${e.status}`,
    e.riskLevel == null ? null : `Risk: ${e.riskLevel}`,
    e.rationale == null ? null : `Rationale: ${e.rationale}`,
  ]);
}
function k(e) {
  return e == null
    ? null
    : e.map(O).join(`

`);
}
function we(e, t) {
  return e == null
    ? F(`Generated image`, [`Status: ${t}`])
    : `Generated image\n\n![Generated image](${e})`;
}
function A(e, t) {
  if (e.kind === `standalone`) return D(e.item.item, t);
  let n = e.items.map(({ item: e }) => e),
    { renderableAgentItems: r } = _({
      agentItems: n,
      isTurnInProgress: !1,
      isAnyNonAgentItemInProgress: !1,
    }),
    i = r[0];
  if (r.length === 1 && i?.kind === `exploration`) return N(i, t);
  let a = n.filter((e) => e.type === `dynamic-tool-call`).length,
    o = Je(le(e.items).toolActivity),
    s = o === `Tool activity` && a > 0 ? Xe(a) : o,
    c = r.map((e) => Te(e, t)).filter((e) => e != null),
    l = c.join(
      c.every((e) => e.startsWith(`- `))
        ? `
`
        : `

`,
    );
  return l.length === 0 ? s : L(s, l);
}
function Te(e, t) {
  if (e.kind === `exploration`) return N(e, t);
  if (e.item.type !== `exec` && e.item.type !== `patch`) return D(e.item, t);
  let n = Ee(e, t);
  return n.length === 0
    ? null
    : n.map((e) => `- ${e}`).join(`
`);
}
function Ee(e, t) {
  return e.kind === `item`
    ? e.item.type === `exec`
      ? [`Ran ${W(De(e.item))}`, ...j(e.item.automaticApprovalReviews)]
      : e.item.type === `patch`
        ? [...Oe(e.item, t), ...j(e.item.automaticApprovalReviews)]
        : []
    : [];
}
function j(e) {
  return e == null
    ? []
    : e.flatMap((e) => [
        `Auto-review: ${e.status}`,
        ...(e.riskLevel == null ? [] : [`Auto-review risk: ${e.riskLevel}`]),
        ...(e.rationale == null
          ? []
          : [`Auto-review rationale: ${H(e.rationale)}`]),
      ]);
}
function De(e) {
  let t = e.parsedCmd.cmd.trim();
  return t.length === 0 ? u(e.cmd) : t;
}
function Oe(e, t) {
  let n = e.grantRoot == null ? t : V(e.grantRoot);
  return Object.entries(e.changes).flatMap(([e, t]) => {
    let r = d(e, t);
    if (r == null)
      return [`${M(t.type)} ${ze(e, n)} (diff too large to preview)`];
    if (r.trim().length === 0) return [];
    let i = Qe(r);
    return [`${M(t.type)} ${ze(e, n)} (+${i.additions} -${i.deletions})`];
  });
}
function M(e) {
  switch (e) {
    case `add`:
    case `update`:
      return `Wrote`;
    case `delete`:
      return `Deleted`;
  }
}
function N(e, t) {
  let n = e.items
    .map((e) => ke(e, t))
    .filter((e) => e != null)
    .map((e) => `- ${e}`);
  return n.length === 0
    ? null
    : L(
        qe(e.items),
        n.join(`
`),
      );
}
function ke(e, t) {
  if (e.type !== `exec`) return null;
  let n = e.parsedCmd,
    r = e.cwd == null ? t : V(e.cwd);
  switch (n.type) {
    case `read`:
      return `Read ${z(n.path ?? n.name, r)}`;
    case `search`:
      return n.query != null && n.path != null
        ? `Searched for ${W(n.query)} in ${z(n.path, r)}`
        : n.query == null
          ? `Searched for files`
          : `Searched for ${W(n.query)}`;
    case `list_files`:
      return n.path == null
        ? `Listed files`
        : `Listed files in ${z(n.path, r)}`;
    case `format`:
    case `test`:
    case `lint`:
    case `noop`:
    case `unknown`:
      return W(n.cmd);
  }
}
function P(e, t) {
  let n = H(t).trim();
  return n.length === 0 ? null : `${e}\n\n${n}`;
}
function F(e, t) {
  let n = t.flatMap((e) => {
    if (e == null) return [];
    let t = H(e);
    return t.trim().length === 0 ? [] : [t];
  });
  return n.length === 0
    ? e
    : `${e}\n\n${n.join(`
`)}`;
}
function I(e, t) {
  t != null && t.trim().length > 0 && e.push(t);
}
function Ae(e) {
  switch (e) {
    case `completed`:
      return `x`;
    case `in_progress`:
    case `pending`:
      return ` `;
  }
}
function je(e) {
  let t = e.replaceAll(/\s+/g, ` `).trim();
  return t.length === 0 ? `Codex conversation` : t.replaceAll(`#`, `\\#`);
}
function L(e, t) {
  return `<details><summary>${e}</summary>\n\n${R(t).trim()}\n\n</details>`;
}
function Me(e, t, n) {
  return `<details><summary>${e}</summary>\n\n${
    n == null
      ? Ne(
          t.join(`

`),
        )
      : w(t, n)
  }\n</details>`;
}
function Ne(e) {
  return R(e)
    .trim()
    .split(
      `
`,
    )
    .map((e) => (e.length === 0 ? `>` : `> ${e}`)).join(`
`);
}
function R(e) {
  return e.replaceAll(
    /\r\n?/g,
    `
`,
  );
}
function Pe(e, t) {
  return Ie(Fe(R(p(e))), t);
}
function Fe(e) {
  return re(e)
    .split(
      `
`,
    )
    .map((e) => {
      let t = e.replaceAll(et, ``);
      return t.trim().length === 0 ? `` : t.trimEnd();
    })
    .join(
      `
`,
    )
    .replaceAll(
      /\n{3,}/g,
      `

`,
    );
}
function Ie(e, t) {
  return e.replaceAll(tt, (e, n, r) => {
    let i = n.startsWith(`<`) && n.endsWith(`>`),
      a = i ? n.slice(1, -1) : n,
      o = Le(a, t);
    return o === a ? e : `](${Re(o, i)}${r ?? ``})`;
  });
}
function Le(e, t) {
  let { path: r } = Ve(e);
  return n(r) ? B(e, t) : e;
}
function Re(e, t) {
  return t || /[\s()]/.test(e) ? `<${e}>` : e;
}
function z(e, t) {
  return W(B(e, t));
}
function ze(e, t) {
  return W(Be(e, t));
}
function Be(e, t) {
  let r = B(e, t);
  return r === `.` ||
    r === `~` ||
    r.startsWith(`./`) ||
    r.startsWith(`../`) ||
    r.startsWith(`~/`) ||
    n(r)
    ? r
    : `./${r}`;
}
function B(e, t) {
  let { path: n, lineSuffix: r } = Ve(e),
    i = f(n),
    a = He(i, t.cwd, `.`);
  if (a != null) return `${a}${r}`;
  let o = He(i, t.homeDir, `~`);
  return o == null ? `${i}${r}` : `${o}${r}`;
}
function Ve(e) {
  let t = it.exec(e);
  return t?.[1] == null || t[2] == null || !n(t[1])
    ? { lineSuffix: ``, path: e }
    : { lineSuffix: t[2], path: t[1] };
}
function He(e, t, n) {
  if (t == null || t === `/`) return null;
  let r = o(e),
    i = o(t);
  return r === i
    ? n
    : r.startsWith(`${i}/`)
      ? `${n}/${e.slice(t.length + 1)}`
      : null;
}
function V(e) {
  if (e == null) return Q;
  let t = Ue(e);
  return t == null ? Q : { cwd: t, homeDir: We(t) };
}
function Ue(e) {
  let t = f(e).replace(/\/+$/, ``);
  return n(t) ? t : null;
}
function We(e) {
  let t = nt.exec(e);
  if (t != null) return t[0];
  let n = rt.exec(e);
  return n == null ? null : n[0];
}
function H(e) {
  return U(R(e));
}
function U(e) {
  return e.replaceAll(/<\/?details(?=[\s>])[^>]*>/gi, (e) => Z(e));
}
function W(e) {
  let t = "`".repeat(Ge(e) + 1);
  return `${t}${e}${t}`;
}
function G(e) {
  return `<code>${Z(e)}</code>`;
}
function K(e, t) {
  let n = R(t).trimEnd(),
    r = "`".repeat(Math.max(3, Ge(n) + 1));
  return `${r}${e}\n${n}\n${r}`;
}
function Ge(e) {
  let t = 0;
  for (let n of e.matchAll(/`+/g)) t = Math.max(t, n[0].length);
  return t;
}
function q(e, t) {
  let n = t.budget;
  if (n == null) return JSON.stringify(e, null, 2) ?? `null`;
  if (n.remainingChars <= n.limit.truncationMarker.length)
    return ((n.truncated = !0), ``);
  let r = b(e, { ...n.limit, maxChars: n.remainingChars });
  return (
    (n.remainingChars -= r.text.length),
    (n.truncated = n.truncated || r.truncated),
    r.text
  );
}
function J(e, t) {
  let n = t.budget;
  if (n == null) return e;
  if (e.length <= n.remainingChars) return ((n.remainingChars -= e.length), e);
  if (((n.truncated = !0), n.remainingChars <= n.limit.truncationMarker.length))
    return ``;
  let r = C(e, { ...n.limit, maxChars: n.remainingChars });
  return ((n.remainingChars = 0), r);
}
function Ke(e) {
  return `${e} previous ${e === 1 ? `message` : `messages`}`;
}
function qe(e) {
  let t = 0,
    n = 0,
    r = 0;
  for (let i of e)
    if (i.type === `exec`)
      switch (i.parsedCmd.type) {
        case `read`:
          t += 1;
          break;
        case `search`:
          n += 1;
          break;
        case `list_files`:
          r += 1;
      }
  let i = [
    X(t, `file`, `files`),
    X(n, `search`, `searches`),
    X(r, `list`, `lists`),
  ].filter((e) => e != null);
  return i.length === 0 ? `Explored` : `Explored ${i.join(`, `)}`;
}
function Je(e) {
  let t = [];
  (Y(t, e.createdFileCount, `Created`, `created`, `file`, `files`),
    Y(t, e.editedFileCount, `Edited`, `edited`, `file`, `files`),
    Y(t, e.deletedFileCount, `Deleted`, `deleted`, `file`, `files`));
  let n = [
    X(e.exploredFileCount, `file`, `files`),
    X(e.searchCount, `search`, `searches`),
    X(e.listCount, `list`, `lists`),
  ].filter((e) => e != null);
  return (
    n.length > 0 &&
      t.push(`${t.length === 0 ? `Explored` : `explored`} ${n.join(`, `)}`),
    Y(t, e.deniedRequestCount, `Denied`, `denied`, `request`, `requests`),
    Ye(t, e.timedOutRequestCount),
    Y(t, e.commandCount, `Ran`, `ran`, `command`, `commands`),
    Y(t, e.mcpToolCallCount, `Called`, `called`, `tool`, `tools`),
    e.webSearchCount > 0 &&
      t.push(t.length === 0 ? `Searched the web` : `searched the web`),
    t.length === 0 ? `Tool activity` : t.join(`, `)
  );
}
function Y(e, t, n, r, i, a) {
  let o = X(t, i, a);
  o != null && e.push(`${e.length === 0 ? n : r} ${o}`);
}
function Ye(e, t) {
  let n = X(t, `request`, `requests`);
  n != null && e.push(`${n} timed out`);
}
function X(e, t, n) {
  return e === 0 ? null : e === 1 ? `a ${t}` : `${e} ${n}`;
}
function Xe(e) {
  return e === 1 ? `Called a tool` : `Called ${e} tools`;
}
function Ze(e) {
  switch (e) {
    case `add`:
      return `Created`;
    case `delete`:
      return `Deleted`;
    case `update`:
      return `Edited`;
  }
}
function Qe(e) {
  let t = 0,
    n = 0;
  for (let r of R(e).split(`
`)) {
    if (r.startsWith(`+`) && !r.startsWith(`+++`)) {
      t += 1;
      continue;
    }
    r.startsWith(`-`) && !r.startsWith(`---`) && (n += 1);
  }
  return { additions: t, deletions: n };
}
function $e(e) {
  return e.executionStatus === `interrupted`
    ? `Stopped`
    : e.output?.exitCode == null
      ? e.executionStatus === `completed`
        ? `Success`
        : `Running`
      : e.output.exitCode === 0
        ? `Success`
        : `Failed with exit code ${e.output.exitCode}`;
}
function Z(e) {
  return e
    .replaceAll(`&`, `&amp;`)
    .replaceAll(`<`, `&lt;`)
    .replaceAll(`>`, `&gt;`)
    .replaceAll(`"`, `&quot;`);
}
var et, Q, tt, nt, rt, it;
function $() {
  return ($ = e(() => {
    (ne(),
      c(),
      ae(),
      l(),
      r(),
      ie(),
      se(),
      h(),
      v(),
      te(),
      t(),
      E(),
      s(),
      ce(),
      y(),
      (et = /::git-[a-z-]+\{[^}\n]*\}/g),
      (Q = { cwd: null, homeDir: null }),
      (tt =
        /\]\((<[^>\n]+>|[^)\s\n]+)([ \t]+(?:"[^"\n]*"|'[^'\n]*'|\([^)\n]*\)))?\)/g),
      (nt = /^\/(?:Users|home)\/[^/]+(?=\/|$)/),
      (rt = /^[A-Za-z]:\/Users\/[^/]+(?=\/|$)/),
      (it = /^(.*?)(:\d+(?:-\d+)?)$/));
  }))();
}
export { T as a, pe as i, de as n, E as o, fe as r, $ as t };
//# sourceMappingURL=conversation-markdown-6ab3741039be.js.map
