import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AJt as n,
  EJt as r,
  Hlt as i,
  Oen as a,
  Qxt as o,
  SSt as s,
  TZ as c,
  Umt as l,
  Wmt as u,
  d2 as d,
  eSt as f,
  fMt as p,
  i0 as ee,
  jen as te,
  l2 as ne,
  n2 as re,
  o2 as m,
  pMt as h,
  r2 as g,
  s0 as ie,
  s2 as _,
  uun as ae,
  vYt as oe,
  x5t as v,
  xSt as se,
} from "./app-shared-122c56612a72.js";
import { l as y, u as b } from "./mcp-tool-activity-label-4ef22769737d.js";
import {
  a as ce,
  l as le,
  n as x,
  r as S,
  s as C,
} from "./skill-exploration-labels-e5c09e8c3d5a.js";
import { t as w } from "./assert-never-a6e685100dc6.js";
import {
  a as ue,
  g as de,
  h as fe,
  m as pe,
  n as T,
  r as E,
  s as me,
  t as he,
} from "./agent-activity-item-110615244d49.js";
import { n as ge, t as _e } from "./patch-diff-stats-54921ab828f8.js";
function D(e, t = []) {
  let n = ne({ apps: t, sourceName: e.sourceKey });
  return n == null
    ? {
        key: `external-event:${e.sourceKey}`,
        connectorId: null,
        logoUrl: null,
        logoUrlDark: null,
        name: e.sourceLabel,
        nativeAppReference: null,
      }
    : {
        key: `app:${n.id}`,
        connectorId: n.id,
        logoUrl: n.logoUrl ?? null,
        logoUrlDark: n.logoUrlDark ?? null,
        name: n.name,
        nativeAppReference: null,
      };
}
function ve(e) {
  return e.subscriptionEnded
    ? null
    : JSON.stringify([`external-event`, e.sourceKey, e.sourceLabel]);
}
function O() {
  return (O = e(() => {
    d();
  }))();
}
function ye(
  e,
  {
    mcpServerStatuses: t,
    resolvedApps: n = [],
    shouldKeepMcpAppToolCallsExpandedByDefault: r,
    modelProvider: i = null,
    isTurnCancelled: a = !1,
  } = {},
) {
  if (e.type === `external-event`)
    return { type: `mcp-tool-call`, isInProgress: !1, source: D(e, n) };
  if (e.type === `patch`)
    return { ...Ce(e, a), ...A(e.automaticApprovalReviews) };
  if (e.type === `exec`) {
    if (
      be(e, i) ||
      (e.parsedCmd.type === `read` &&
        !e.parsedCmd.isFinished &&
        S({ summary: e.parsedCmd, cwd: e.cwd }))
    )
      return { type: `other` };
    let t = !e.parsedCmd.isFinished,
      n = e.parsedCmd.type === `unknown` ? e.parsedCmd.cmd : null,
      r = n != null && /^\s*mkdir(?:\s|$)/.test(n),
      a = n != null && le(e.executionStatus) && ce(n),
      o = n != null && k(n),
      s = A(e.automaticApprovalReviews);
    return a
      ? { type: `exec`, isInProgress: t, visualizationActivityKind: a, ...s }
      : r
        ? { type: `exec`, isInProgress: t, createsFolder: !0, ...s }
        : o && (t || e.output?.exitCode === 0)
          ? { type: `exec`, isInProgress: t, searchesWeb: !0, ...s }
          : { type: `exec`, isInProgress: t, ...s };
  }
  if (e.type === `mcp-tool-call`)
    return pe({ item: e, mcpServerStatuses: t }) ||
      (r === !0 && de({ item: e, mcpServerStatuses: t }))
      ? { type: `other` }
      : {
          type: `mcp-tool-call`,
          isInProgress: !e.completed,
          source: g({
            appContext: e.appContext,
            functionName: e.functionName,
            invocation: e.invocation,
            resolvedApps: n,
            source: e.source,
          }),
          ...A(e.automaticApprovalReviews),
        };
  if (e.type === `automatic-approval-review`)
    switch (e.status) {
      case `denied`:
      case `timedOut`:
        return {
          type: `automatic-approval-review`,
          id: e.id,
          status: e.status,
        };
      case `aborted`:
      case `approved`:
      case `inProgress`:
        return { type: `other` };
    }
  return e.type === `web-search`
    ? { type: `web-search`, count: 1, runningCount: +!e.completed }
    : e.type === `reasoning` ||
        e.type === `todo-list` ||
        e.type === `worked-for` ||
        e.type === `multi-agent-action` ||
        e.type === `proposed-plan` ||
        e.type === `realtime-transcript` ||
        e.type === `user-message` ||
        e.type === `userInput` ||
        e.type === `user-input-response` ||
        e.type === `mcp-server-elicitation` ||
        e.type === `permission-request` ||
        e.type === `turn-diff` ||
        e.type === `plan-implementation` ||
        e.type === `system-error` ||
        e.type === `steered` ||
        e.type === `stream-error` ||
        e.type === `subagent-activity` ||
        e.type === `remote-task-created` ||
        e.type === `context-compaction` ||
        e.type === `personality-changed` ||
        e.type === `forked-from-conversation` ||
        e.type === `model-changed` ||
        e.type === `model-rerouted` ||
        e.type === `auto-review-interruption-warning` ||
        e.type === `strict-review-notice` ||
        e.type === `assistant-message` ||
        e.type === `dil-reasoning` ||
        e.type === `generated-image` ||
        e.type === `image-view` ||
        e.type === `automation-update` ||
        e.type === `dynamic-tool-call` ||
        e.type === `worktree-init`
      ? { type: `other` }
      : w(e);
}
function be(e, t) {
  return !1;
}
function k(e) {
  if (!/^\s*curl(?:\s|$)/.test(e) || j.test(e) || M.test(e) || N.test(e))
    return !1;
  let t = e.match(/\bhttps?:\/\/[^\s'"<>]+/gi);
  return t != null && t.some(xe);
}
function xe(e) {
  try {
    let t = new URL(e).hostname.toLowerCase();
    return t !== `localhost` && !t.startsWith(`127.`);
  } catch {
    return !1;
  }
}
function A(e) {
  let t = [];
  for (let n of e ?? [])
    switch (n.status) {
      case `denied`:
      case `timedOut`:
        t.push({ id: n.id, status: n.status });
    }
  return t.length === 0 ? {} : { automaticApprovalReviewFailures: t };
}
function Se(e) {
  let t = [],
    n = [],
    r = [],
    i = [],
    a = [],
    o = 0,
    s = 0,
    c = 0,
    l = 0;
  for (let u of e.items)
    if (u.type === `exec`) {
      if (
        (t.push(...(u.automaticApprovalReviews ?? [])),
        u.parsedCmd.type === `search`)
      ) {
        ((o += 1), u.parsedCmd.isFinished || (s += 1));
        continue;
      }
      if (u.parsedCmd.type === `list_files`) {
        ((c += 1), u.parsedCmd.isFinished || (l += 1));
        continue;
      }
      if (u.parsedCmd.type === `read`) {
        let e = we(u.parsedCmd.path ?? u.parsedCmd.name, u.cwd);
        if (S({ summary: u.parsedCmd, cwd: u.cwd })) {
          (i.push(e), u.parsedCmd.isFinished || a.push(e));
          continue;
        }
        (n.push(e), u.parsedCmd.isFinished || r.push(e));
      }
    }
  return {
    type: `exploration`,
    readPaths: n,
    runningReadPaths: r,
    loadedToolPaths: i,
    runningLoadedToolPaths: a,
    searchCount: o,
    runningSearchCount: s,
    listCount: c,
    runningListCount: l,
    ...A(t),
  };
}
function Ce(e, t) {
  if (
    Object.keys(e.changes).length === 0 &&
    e.visualizationActivities != null &&
    (e.success === !1 || (e.success == null && t))
  )
    return { type: `other` };
  let n = [],
    r = [],
    i = [],
    a = 0,
    o = 0,
    s = [],
    l = [],
    u = [],
    d = [];
  for (let [c, f] of Object.entries(e.changes)) {
    let p = _e(ee(c, f), c);
    if (((o += (p?.added ?? 0) + (p?.deleted ?? 0)), f.type === `add`)) {
      (n.push(c),
        e.success == null && t
          ? i.push(c)
          : (e.success ?? (r.push(c), (a += Te(f.content)))));
      continue;
    }
    if (f.type === `delete`) {
      (u.push(c), e.success ?? d.push(c));
      continue;
    }
    (s.push(c), e.success ?? l.push(c));
  }
  let f =
    e.visualizationActivities == null ||
    e.success === !1 ||
    (e.success == null && t)
      ? void 0
      : {
          activities: e.visualizationActivities.map(({ path: e, kind: t }) => ({
            path: c(e),
            kind: t,
          })),
          isInProgress: e.success == null,
        };
  return {
    type: `patch`,
    createdPaths: n,
    runningCreatedPaths: r,
    stoppedCreatedPaths: i,
    runningCreatedLineCount: a,
    changedLineCount: o,
    editedPaths: s,
    runningEditedPaths: l,
    deletedPaths: u,
    runningDeletedPaths: d,
    visualizationActivity: f,
  };
}
function we(e, t) {
  let r = c(e);
  return t == null ? r : c(n(t, r));
}
function Te(e) {
  let t =
    e.length === 0 ||
    e.endsWith(`
`)
      ? 0
      : 1;
  for (
    let n = e.indexOf(`
`);
    n !== -1;
    n = e.indexOf(
      `
`,
      n + 1,
    )
  )
    t += 1;
  return t;
}
var j, M, N;
function P() {
  return (P = e(() => {
    (O(),
      r(),
      C(),
      ie(),
      ge(),
      fe(),
      m(),
      x(),
      (j = /(?:^|\s)(?:-X\s*|--request(?:=|\s+))(?:POST|PUT|PATCH|DELETE)\b/i),
      (M =
        /(?:^|\s)(?:--data(?:-[^\s=]+)?|--json|--form|--upload-file)(?:=|\s|$)/),
      (N = /(?:^|\s)-(?:d|F|T)(?:=|\s|$)/));
  }))();
}
function Ee(e, t = !1) {
  return F(
    e.map((e, t) => ({ activityItem: e, sourceIndex: t, startsGroup: !1 })),
    t,
  );
}
function De(e) {
  let t = e.length === 1 ? e[0]?.item : void 0;
  return t?.type === `web-search` ? t.title : void 0;
}
function F(e, t = !1) {
  let n = [],
    r = [],
    i = 0,
    a = null,
    o = () => {
      let e = r[0];
      e != null &&
        (a == null
          ? ((a = {
              kind: `group`,
              key: `agent-activity-group:${I(e, i)}`,
              items: [e, ...r.slice(1)],
            }),
            n.push(a))
          : a.items.push(...r),
        (r = []));
    };
  for (let { activityItem: s, sourceIndex: c, startsGroup: l } of e) {
    if ((l && (o(), (a = null)), s.grouping === `groupable`)) {
      (r.length === 0 && (i = c), r.push(s));
      continue;
    }
    (o(), (!t || s.item.type !== `subagent-activity`) && (a = null));
    let e = n.at(-1);
    (s.item.type !== `strict-review-notice` ||
      e?.kind !== `standalone` ||
      e.item.item.type !== `strict-review-notice`) &&
      n.push({
        kind: `standalone`,
        key: `agent-activity-standalone:${I(s, c)}`,
        item: s,
      });
  }
  return (o(), n);
}
function I(e, t) {
  let n = e.item;
  return n.type === `assistant-message` && n.searchItemId != null
    ? n.searchItemId
    : `id` in n && typeof n.id == `string`
      ? n.id
      : `callId` in n && typeof n.callId == `string`
        ? n.callId
        : `requestId` in n && typeof n.requestId == `string`
          ? n.requestId
          : `handoffId` in n && typeof n.handoffId == `string`
            ? n.handoffId
            : `${n.type}:${t}`;
}
function L() {
  return (L = e(() => {}))();
}
function R(e) {
  switch (e.parsedCmd.type) {
    case `read`:
    case `search`:
    case `list_files`:
      return !0;
    case `format`:
    case `lint`:
    case `noop`:
    case `test`:
    case `unknown`:
      return !1;
  }
}
function z() {
  return (z = e(() => {}))();
}
function Oe({ items: e, toolActivity: t, resolvedApps: n }) {
  let r = De(e),
    i =
      r == null
        ? ke(
            t,
            Ae({ items: e, sources: t.mcpToolCallSources, resolvedApps: n }),
            je(e, n),
          )
        : [{ kind: `web-search`, title: r }];
  return {
    summaryParts: i,
    iconItem: Me({ firstPart: i[0], items: e, resolvedApps: n }),
  };
}
function ke(e, t, n) {
  let r = [];
  (t.length > 0 && r.push({ kind: `mcp-sources`, sources: t }),
    B(r, { kind: `loaded-tools`, count: e.loadedToolCount }));
  let i = e.mcpToolCallSources.reduce((e, t) => e + t.count, 0);
  (B(r, { kind: `unnamed-mcp-calls`, count: e.mcpToolCallCount - i }),
    B(r, {
      kind: `file-changes`,
      count:
        e.createdFileCount +
        e.editedFileCount +
        e.deletedFileCount -
        e.stoppedCreatedFileCount,
    }),
    B(r, { kind: `stopped-file-creation`, count: e.stoppedCreatedFileCount }),
    (e.exploredFileCount > 0 || e.searchCount > 0 || e.listCount > 0) &&
      r.push({ kind: `exploration` }),
    e.visualizationActivity != null &&
      r.push({ kind: `visualization`, activity: e.visualizationActivity }));
  let a = e.mcpToolCallSources.reduce(
      (e, t) => e + (_(t.key) ? t.count : 0),
      0,
    ),
    o = e.completedWebSearchCommandCount + e.runningWebSearchCommandCount;
  return (
    B(r, {
      kind: `commands`,
      count:
        e.commandCount -
        e.completedVisualizationCommandCount -
        e.runningVisualizationCommandCount +
        a -
        o,
    }),
    (e.webSearchCount > 0 || o > 0) && r.push({ kind: `web-search` }),
    r.push(...n),
    r
  );
}
function B(e, t) {
  t.count > 0 && e.push(t);
}
function Ae({ items: e, sources: t, resolvedApps: n }) {
  let r = new Set();
  for (let { item: t } of e) {
    if (t.type === `external-event`) {
      let e = D(t, n);
      H(e) && r.add(e.key);
      continue;
    }
    if (t.type !== `mcp-tool-call`) continue;
    let e = U(t, n);
    e != null && !_(e.key) && V(t, n) && r.add(e.key);
  }
  let i = t.filter((e) => !_(e.key));
  return [...i.filter((e) => r.has(e.key)), ...i.filter((e) => !r.has(e.key))];
}
function V(e, t) {
  if (e.pluginId != null && !h(e.invocation.server)) return !0;
  let n = U(e, t);
  return n != null && H(n);
}
function H(e) {
  return (
    e.logoUrl != null || e.logoUrlDark != null || e.nativeAppReference != null
  );
}
function U(e, t) {
  return g({
    appContext: e.appContext,
    functionName: e.functionName,
    invocation: e.invocation,
    resolvedApps: t,
    source: e.source,
  });
}
function je(e, t) {
  let n = [],
    r = new Set();
  for (let { item: i } of e) {
    if (i.type === `mcp-tool-call`) {
      let e = y(i, t);
      e != null &&
        !r.has(e.key) &&
        (r.add(e.key),
        n.push({ kind: `codex-tool-call`, item: i, presentation: e }));
      continue;
    }
    if (i.type !== `dynamic-tool-call`) continue;
    let e = ue(i);
    r.has(e) ||
      (r.add(e), n.push({ kind: `dynamic-tool-call`, item: i, key: e }));
  }
  return n;
}
function Me({ firstPart: e, items: t, resolvedApps: n }) {
  if (e == null) return null;
  switch (e.kind) {
    case `mcp-sources`: {
      let r = e.sources[0]?.key;
      return r == null
        ? null
        : (t.find(
            ({ item: e }) =>
              e.type === `mcp-tool-call` && U(e, n)?.key === r && V(e, n),
          ) ??
            t.find(
              ({ item: e }) =>
                e.type === `mcp-tool-call` &&
                U(e, n)?.key === r &&
                e.source?.kind === `browserUse` &&
                e.result?.type === `success` &&
                re(e.result.raw._meta) != null,
            ) ??
            t.find(
              ({ item: e }) => e.type === `mcp-tool-call` && U(e, n)?.key === r,
            ) ??
            t.find(
              ({ item: e }) => e.type === `external-event` && D(e, n).key === r,
            ) ??
            null);
    }
    case `unnamed-mcp-calls`:
      return (
        t.find(
          ({ item: e }) =>
            e.type === `mcp-tool-call` &&
            !v(e.invocation.server) &&
            U(e, n) == null,
        ) ?? null
      );
    case `loaded-tools`:
      return t.find(({ item: e }) => G(e)) ?? null;
    case `file-changes`:
    case `stopped-file-creation`:
      return t.find(({ item: e }) => e.type === `patch`) ?? null;
    case `exploration`:
      return (
        t.find(({ item: e }) => e.type === `exec` && R(e) && !G(e)) ?? null
      );
    case `visualization`:
      return t.find(({ item: e }) => W(e)) ?? null;
    case `commands`:
      return t.find(({ item: e }) => Ne(e)) ?? null;
    case `web-search`:
      return t.find(({ item: e }) => K(e)) ?? null;
    case `codex-tool-call`:
    case `dynamic-tool-call`:
      return t.find(({ item: t }) => t === e.item) ?? null;
  }
}
function W(e) {
  return e.type === `patch`
    ? o(e.visualizationActivities) != null
    : e.type === `exec` && le(e.executionStatus) && ce(e.parsedCmd.cmd) != null;
}
function Ne(e) {
  return e.type === `mcp-tool-call`
    ? v(e.invocation.server)
    : e.type === `exec` && !R(e) && !W(e) && !K(e);
}
function G(e) {
  return (
    e.type === `exec` &&
    e.parsedCmd.type === `read` &&
    S({ summary: e.parsedCmd, cwd: e.cwd })
  );
}
function K(e) {
  return e.type === `web-search`
    ? !0
    : e.type !== `exec` || !k(e.parsedCmd.cmd)
      ? !1
      : !e.parsedCmd.isFinished || e.output?.exitCode === 0;
}
function q() {
  return (q = e(() => {
    (oe(), p(), O(), C(), f(), P(), b(), me(), m(), x());
  }))();
}
function J(e) {
  if (!e) return !1;
  switch (e.type) {
    case `user-message`:
    case `external-event`:
    case `realtime-transcript`:
    case `turn-diff`:
    case `system-error`:
    case `stream-error`:
    case `steered`:
    case `remote-task-created`:
    case `personality-changed`:
    case `forked-from-conversation`:
    case `model-changed`:
    case `model-rerouted`:
    case `auto-review-interruption-warning`:
    case `strict-review-notice`:
    case `automation-update`:
    case `plan-implementation`:
    case `worked-for`:
    case `generated-image`:
    case `worktree-init`:
    case `subagent-activity`:
    case `image-view`:
      return !1;
    case `context-compaction`:
      return e.status === `inProgress`;
    case `dil-reasoning`:
    case `assistant-message`:
    case `proposed-plan`:
    case `reasoning`:
      return !e.completed;
    case `exec`:
      return !e.parsedCmd.isFinished;
    case `patch`:
      return e.success == null;
    case `mcp-tool-call`:
    case `dynamic-tool-call`:
      return !e.completed;
    case `automatic-approval-review`:
      return e.status === `inProgress`;
    case `multi-agent-action`:
      return e.status === `inProgress`;
    case `web-search`:
      return !e.completed;
    case `todo-list`:
      return e.plan.some((e) => e.status !== `completed`);
    case `userInput`:
      return !e.completed;
    case `user-input-response`:
    case `mcp-server-elicitation`:
    case `permission-request`:
      return !e.completed;
  }
}
function Y() {
  return (Y = e(() => {}))();
}
function X({
  agentItems: e,
  isTurnInProgress: t,
  isAnyNonAgentItemInProgress: n,
}) {
  let r = [],
    i = null,
    a = !1,
    o = !1,
    s = (e) => {
      (i &&
        i.length > 0 &&
        r.push({ kind: `exploration`, items: i, status: e }),
        (i = null));
    };
  for (let [t, n] of e.entries())
    if (!E(n, e[t + 1])) {
      if (Pe(n)) {
        if (i) {
          i.push(n);
          continue;
        }
        i = [n];
        continue;
      }
      if (n.type === `reasoning`) {
        i && i.push(n);
        continue;
      }
      (i && s(`explored`), r.push({ kind: `item`, item: n }));
    }
  if (i) {
    let e = i.some((e) => J(e));
    ((a = t && (!n || e)), s(a ? `exploring` : `explored`));
  } else {
    let e = (0, Fe.default)(r);
    e?.kind === `item` &&
      ((o = J(e.item)),
      e.item.type === `reasoning` && e.item.completed === !1 && (o = !1));
  }
  return {
    renderableAgentItems: r,
    isExploring: a,
    isAnyNonExploringAgentItemInProgress: o,
  };
}
function Pe(e) {
  return !(
    e.type !== `exec` ||
    !R(e) ||
    (e.parsedCmd.type === `read` &&
      !e.parsedCmd.isFinished &&
      S({ summary: e.parsedCmd, cwd: e.cwd }))
  );
}
var Fe;
function Z() {
  return (Z = e(() => {
    ((Fe = t(ae(), 1)), T(), x());
  }))();
}
function Ie(e) {
  let t = Re();
  for (let n of e) Le(n) && ze(t, n);
  return Be(t);
}
function Le(e) {
  return e.type === `other`
    ? !1
    : e.type === `exploration` ||
        e.type === `patch` ||
        e.type === `exec` ||
        e.type === `mcp-tool-call` ||
        e.type === `automatic-approval-review` ||
        e.type === `web-search` ||
        w(e);
}
function Re() {
  return {
    createdPaths: new Set(),
    runningCreatedPaths: new Set(),
    stoppedCreatedPaths: new Set(),
    runningCreatedLineCount: 0,
    changedLineCount: 0,
    editedPaths: new Set(),
    runningEditedPaths: new Set(),
    deletedPaths: new Set(),
    runningDeletedPaths: new Set(),
    visualizationActivitiesByPath: new Map(),
    visualizationCommandKind: null,
    exploredPaths: new Set(),
    runningExploredPaths: new Set(),
    loadedToolPaths: new Set(),
    runningLoadedToolPaths: new Set(),
    searchCount: 0,
    runningSearchCount: 0,
    listCount: 0,
    runningListCount: 0,
    automaticApprovalReviewFailureIds: new Set(),
    deniedRequestCount: 0,
    timedOutRequestCount: 0,
    commandCount: 0,
    runningCommandCount: 0,
    completedWebSearchCommandCount: 0,
    runningFolderCreationCommandCount: 0,
    completedVisualizationCommandCount: 0,
    runningVisualizationCommandCount: 0,
    runningWebSearchCommandCount: 0,
    mcpToolCallCount: 0,
    mcpToolCallSources: new Map(),
    webSearchCount: 0,
    runningWebSearchCount: 0,
  };
}
function ze(e, t) {
  if (t.type === `exploration`) {
    Q(e, t.automaticApprovalReviewFailures);
    for (let n of t.readPaths) e.exploredPaths.add(n);
    for (let n of t.runningReadPaths) e.runningExploredPaths.add(n);
    for (let n of t.loadedToolPaths) e.loadedToolPaths.add(n);
    for (let n of t.runningLoadedToolPaths) e.runningLoadedToolPaths.add(n);
    ((e.searchCount += t.searchCount),
      (e.runningSearchCount += t.runningSearchCount),
      (e.listCount += t.listCount),
      (e.runningListCount += t.runningListCount));
    return;
  }
  if (t.type === `patch`) {
    Q(e, t.automaticApprovalReviewFailures);
    for (let n of t.createdPaths) e.createdPaths.add(n);
    for (let n of t.runningCreatedPaths) e.runningCreatedPaths.add(n);
    for (let n of t.stoppedCreatedPaths) e.stoppedCreatedPaths.add(n);
    ((e.runningCreatedLineCount += t.runningCreatedLineCount),
      (e.changedLineCount += t.changedLineCount));
    for (let n of t.editedPaths) e.editedPaths.add(n);
    for (let n of t.runningEditedPaths) e.runningEditedPaths.add(n);
    for (let n of t.deletedPaths) e.deletedPaths.add(n);
    for (let n of t.runningDeletedPaths) e.runningDeletedPaths.add(n);
    if (t.visualizationActivity != null)
      for (let n of t.visualizationActivity.activities) {
        let r = e.visualizationActivitiesByPath.get(n.path);
        e.visualizationActivitiesByPath.set(n.path, {
          kind:
            r?.kind === `create` || n.kind === `create` ? `create` : `update`,
          isInProgress:
            r?.isInProgress === !0 || t.visualizationActivity.isInProgress,
        });
      }
    return;
  }
  if (t.type === `exec`) {
    if (
      (Q(e, t.automaticApprovalReviewFailures),
      (e.commandCount += 1),
      t.visualizationActivityKind != null &&
        ((e.visualizationCommandKind =
          e.visualizationCommandKind === `create` ||
          t.visualizationActivityKind === `create`
            ? `create`
            : `update`),
        t.isInProgress
          ? (e.runningVisualizationCommandCount += 1)
          : (e.completedVisualizationCommandCount += 1)),
      t.isInProgress)
    ) {
      ((e.runningCommandCount += 1),
        t.createsFolder === !0 && (e.runningFolderCreationCommandCount += 1),
        t.searchesWeb === !0 && (e.runningWebSearchCommandCount += 1));
      return;
    }
    t.searchesWeb === !0 && (e.completedWebSearchCommandCount += 1);
    return;
  }
  if (t.type === `automatic-approval-review`) {
    Ve(e, t);
    return;
  }
  if (t.type === `mcp-tool-call`) {
    if (
      (Q(e, t.automaticApprovalReviewFailures),
      (e.mcpToolCallCount += 1),
      t.source != null)
    ) {
      let n = e.mcpToolCallSources.get(t.source.key);
      e.mcpToolCallSources.set(t.source.key, {
        ...t.source,
        count: (n?.count ?? 0) + 1,
        runningCount: (n?.runningCount ?? 0) + +!!t.isInProgress,
      });
    }
    return;
  }
  if (t.type === `web-search`) {
    ((e.webSearchCount += t.count),
      (e.runningWebSearchCount += t.runningCount));
    return;
  }
  return w(t);
}
function Be(e) {
  let t = [...e.visualizationActivitiesByPath.values()],
    n =
      e.visualizationCommandKind != null || t.length > 0
        ? {
            kind:
              e.visualizationCommandKind === `create` ||
              t.some(({ kind: e }) => e === `create`)
                ? `create`
                : `update`,
            isInProgress:
              e.runningVisualizationCommandCount > 0 ||
              t.some(({ isInProgress: e }) => e),
          }
        : void 0;
  return {
    createdFileCount: e.createdPaths.size,
    runningCreatedFileCount: e.runningCreatedPaths.size,
    stoppedCreatedFileCount: e.stoppedCreatedPaths.size,
    runningCreatedLineCount: e.runningCreatedLineCount,
    changedLineCount: e.changedLineCount,
    editedFileCount: e.editedPaths.size,
    runningEditedFileCount: e.runningEditedPaths.size,
    deletedFileCount: e.deletedPaths.size,
    runningDeletedFileCount: e.runningDeletedPaths.size,
    exploredFileCount: e.exploredPaths.size,
    runningExploredFileCount: e.runningExploredPaths.size,
    loadedToolCount: e.loadedToolPaths.size,
    runningLoadedToolCount: e.runningLoadedToolPaths.size,
    searchCount: e.searchCount,
    runningSearchCount: e.runningSearchCount,
    listCount: e.listCount,
    runningListCount: e.runningListCount,
    deniedRequestCount: e.deniedRequestCount,
    timedOutRequestCount: e.timedOutRequestCount,
    commandCount: e.commandCount,
    runningCommandCount: e.runningCommandCount,
    completedWebSearchCommandCount: e.completedWebSearchCommandCount,
    runningFolderCreationCommandCount: e.runningFolderCreationCommandCount,
    visualizationActivity: n,
    completedVisualizationCommandCount: e.completedVisualizationCommandCount,
    runningVisualizationCommandCount: e.runningVisualizationCommandCount,
    runningWebSearchCommandCount: e.runningWebSearchCommandCount,
    mcpToolCallCount: e.mcpToolCallCount,
    mcpToolCallSources: [...e.mcpToolCallSources.values()],
    webSearchCount: e.webSearchCount,
    runningWebSearchCount: e.runningWebSearchCount,
  };
}
function Q(e, t) {
  for (let n of t ?? []) Ve(e, n);
}
function Ve(e, t) {
  if (!e.automaticApprovalReviewFailureIds.has(t.id))
    switch ((e.automaticApprovalReviewFailureIds.add(t.id), t.status)) {
      case `denied`:
        e.deniedRequestCount += 1;
        return;
      case `timedOut`:
        e.timedOutRequestCount += 1;
        return;
    }
}
function He() {
  return (He = e(() => {}))();
}
function Ue(
  e,
  {
    mcpServerStatuses: t,
    resolvedApps: n = [],
    modelProvider: r,
    isTurnCancelled: i = !1,
  } = {},
) {
  let { renderableAgentItems: a } = X({
      agentItems: e.map(({ item: e }) => e),
      isTurnInProgress: !1,
      isAnyNonAgentItemInProgress: !1,
    }),
    o = {
      mcpServerStatuses: t,
      resolvedApps: n,
      modelProvider: r,
      isTurnCancelled: i,
    },
    s = a.map((e) => ({
      unit: e.kind === `exploration` ? Se(e) : ye(e.item, o),
      hasCodexLabel:
        e.kind !== `exploration` &&
        e.item.type === `mcp-tool-call` &&
        y(e.item, n) != null,
    }));
  return {
    toolActivity: Ie(s.map(({ unit: e }) => e)),
    completedHeader: Oe({
      items: e,
      toolActivity: Ie(
        s.filter(({ hasCodexLabel: e }) => !e).map(({ unit: e }) => e),
      ),
      resolvedApps: n,
    }),
  };
}
function We() {
  return (We = e(() => {
    (q(), P(), b(), Z(), He());
  }))();
}
function Ge(
  e,
  {
    includeGeneratedImages: t = !1,
    mcpServerStatuses: n,
    groupStartItems: r,
    groupAcrossSubagentActivity: i = !1,
  } = {},
) {
  return F(
    e.flatMap((i, a) => {
      if (E(i, e[a + 1])) return [];
      let o = he(i, { includeGeneratedImages: t, mcpServerStatuses: n });
      return o == null
        ? []
        : [{ activityItem: o, sourceIndex: a, startsGroup: r?.has(i) === !0 }];
    }),
    i,
  );
}
function Ke(e, t) {
  let n = e.findLastIndex(
    (e) =>
      e.kind !== `standalone` ||
      e.item.item.type !== `assistant-message` ||
      i(e.item.item),
  );
  return e.filter(
    (e, r) => e.kind !== `group` || (t && r === n) || e.items.some($),
  );
}
function qe(e, t) {
  let n = [],
    r = null;
  for (let i of e) {
    let { item: e } = i,
      a = null;
    i.grouping === `groupable` && e.type === `external-event`
      ? (a = ve(e))
      : i.grouping === `groupable` &&
        e.type === `mcp-tool-call` &&
        e.completed &&
        e.source == null &&
        e.invocation.server !== `computer-use` &&
        e.result?.type === `success` &&
        !e.automaticApprovalReviews?.length &&
        !s({ isCodexAppsServer: h(e.invocation.server), result: e.result }) &&
        (a = JSON.stringify([
          e.invocation.server,
          e.invocation.tool,
          e.functionName,
          e.pluginId,
          e.appContext?.connectorId,
          e.appContext?.linkId,
          e.invocationResourceUri,
          t(e),
        ]));
    let o = n.at(-1);
    (a != null && a === r && o != null ? o.push(i) : n.push([i]), (r = a));
  }
  return n;
}
function Je(e, t) {
  let n = e.items[0];
  return t.kind !== `summary` ||
    e.items.length !== 1 ||
    $(n) ||
    (n.item.type === `patch` &&
      (Object.keys(n.item.changes).length !== 1 ||
        (n.item.visualizationActivities?.length ?? 0) > 0))
    ? e
    : { kind: `standalone`, key: e.key, item: n };
}
function Ye({
  unit: e,
  isLatestVisibleUnit: t,
  isTurnInProgress: n,
  isActivitySliceClosed: r,
  isExploring: i,
}) {
  if (!(t && n && !r)) return { kind: `summary` };
  if (i) {
    let t = Xe(e);
    if (t != null) return { kind: `active`, item: t };
  }
  for (let t = e.items.length - 1; t >= 0; --t) {
    let n = e.items[t];
    if (n != null && $(n))
      return n.item.type === `automatic-approval-review`
        ? { kind: `thinking` }
        : { kind: `active`, item: n };
  }
  return { kind: `thinking` };
}
function Xe(e) {
  let t = null;
  for (let n = e.items.length - 1; n >= 0; --n) {
    let r = e.items[n];
    if (r?.item.type !== `exec` || !R(r.item)) {
      if (t != null) break;
      continue;
    }
    if (((t ??= r), $(r))) return r;
  }
  return t;
}
function $(e) {
  switch (e.item.type) {
    case `exec`:
      return (
        e.item.executionStatus !== `interrupted` && !e.item.parsedCmd.isFinished
      );
    case `automatic-approval-review`:
      return e.item.status === `inProgress`;
    case `dynamic-tool-call`:
    case `mcp-tool-call`:
    case `web-search`:
      return !e.item.completed;
    case `patch`:
      return e.item.success == null;
    case `dil-reasoning`:
    case `assistant-message`:
    case `auto-review-interruption-warning`:
    case `context-compaction`:
    case `external-event`:
    case `generated-image`:
    case `image-view`:
    case `mcp-server-elicitation`:
    case `multi-agent-action`:
    case `realtime-transcript`:
    case `stream-error`:
    case `strict-review-notice`:
    case `subagent-activity`:
    case `system-error`:
    case `user-input-response`:
    case `user-message`:
    case `worked-for`:
    case `worktree-init`:
      return J(e.item);
  }
}
function Ze() {
  return (Ze = e(() => {
    (p(), O(), T(), se());
  }))();
}
function Qe(e) {
  if (!e.includes(`:codex-followup[`)) return e;
  let t = ``,
    n = 0,
    r = 0,
    i = new WeakSet();
  return (
    a(u(e, void 0), (o) => {
      if (i.has(o)) return;
      if (o.type === `code` || o.type === `codespan`) {
        let t = e.indexOf(o.raw, r);
        t !== -1 && (r = t + o.raw.length);
        return;
      }
      if (
        o.type !== `codexDirective` ||
        !(`name` in o) ||
        o.name !== `codex-followup` ||
        !(`text` in o) ||
        typeof o.text != `string`
      )
        return;
      let s = e.indexOf(o.raw, r);
      s !== -1 &&
        ((t += e.slice(n, s) + o.text),
        (n = s + o.raw.length),
        (r = n),
        `tokens` in o &&
          Array.isArray(o.tokens) &&
          a(o.tokens, (e) => {
            i.add(e);
          }));
    }),
    t + e.slice(n)
  );
}
var $e;
function et() {
  return (et = e(() => {
    (te(), l(), ($e = `codex-followup`));
  }))();
}
export {
  D as C,
  k as S,
  R as _,
  Ge as a,
  L as b,
  Ke as c,
  We as d,
  Z as f,
  z as g,
  J as h,
  Ye as i,
  Ze as l,
  Y as m,
  Qe as n,
  Je as o,
  X as p,
  et as r,
  qe as s,
  $e as t,
  Ue as u,
  I as v,
  O as w,
  P as x,
  Ee as y,
};
//# sourceMappingURL=inline-followup-markdown-ffa089f953f7.js.map
