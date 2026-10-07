import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CZ as t,
  Din as n,
  EJt as r,
  Oin as i,
  SZ as a,
  TZ as o,
  mEt as s,
  wJt as c,
} from "./app-shared-122c56612a72.js";
import {
  a as l,
  l as u,
  n as d,
  s as f,
  t as p,
  u as m,
} from "./skill-exploration-labels-e5c09e8c3d5a.js";
function h(e, t = S) {
  return x(g(e) ?? [v(e) ?? e], t);
}
function g(e) {
  let t = _(e);
  if (t.length < 2) return null;
  let n = [];
  for (let e of t) {
    let t = v(e);
    if (t == null || t.length === 0) return null;
    n.push(t);
  }
  return b(n);
}
function _(e) {
  let t = [],
    n = 0,
    r = !1;
  for (let i = 0; i < e.length; i += 1) {
    let a = e[i];
    if (r) {
      r = !1;
      continue;
    }
    if (a === `\\`) {
      r = !0;
      continue;
    }
    a === `|` && (t.push(e.slice(n, i)), (n = i + 1));
  }
  return t.length === 0 ? [] : (t.push(e.slice(n)), t);
}
function v(e) {
  let t = ``,
    n = !1;
  for (let r of e) {
    if (n) {
      if (y(r)) return null;
      ((t += r), (n = !1));
      continue;
    }
    if (r === `\\`) {
      n = !0;
      continue;
    }
    if (T.has(r)) return null;
    t += r;
  }
  return n ? null : t;
}
function y(e) {
  return /^[A-Za-z0-9]$/.test(e);
}
function b(e) {
  let [t, ...n] = e;
  return t == null ? null : [t, ...n];
}
function x([e, ...t], n) {
  return n([C(e), ...t.map(C)]);
}
function S([e, ...t]) {
  let n = e;
  for (let [e, r] of t.entries()) {
    let i = e === t.length - 1 ? (t.length === 1 ? ` and ` : `, and `) : `, `;
    n += `${i}${r}`;
  }
  return n;
}
function C(e) {
  return `“${w(e)}”`;
}
function w(e) {
  return e.replace(/^["']+/, ``).replace(/["']+$/, ``);
}
var T;
function E() {
  return (E = e(() => {
    T = new Set([
      `.`,
      `*`,
      `+`,
      `?`,
      `^`,
      `$`,
      `{`,
      `}`,
      `(`,
      `)`,
      `|`,
      `[`,
      `]`,
    ]);
  }))();
}
function D({ items: e, threadDetailLevel: t, formatSearchQueryTermList: n }) {
  return (
    O({
      items: e,
      threadDetailLevel: t,
      formatSearchQueryTermList: n,
      inProgressOnly: !0,
    }) ??
    O({
      items: e,
      threadDetailLevel: t,
      formatSearchQueryTermList: n,
      inProgressOnly: !1,
    })
  );
}
function O({
  items: e,
  threadDetailLevel: t,
  formatSearchQueryTermList: n,
  inProgressOnly: r,
}) {
  for (let i = e.length - 1; i >= 0; --i) {
    let a = e[i];
    if (a?.type !== `exec` || (r && !M(a))) continue;
    let o = k({ item: a, threadDetailLevel: t, formatSearchQueryTermList: n });
    if (o != null) return o;
  }
  return null;
}
function k({ item: e, threadDetailLevel: n, formatSearchQueryTermList: r }) {
  let i = e.parsedCmd,
    a = u(e.executionStatus) ? l(i.cmd) : null,
    s = a == null ? null : j(a);
  if (s != null)
    return { activityKey: e.callId, icon: `edit-files`, message: s };
  switch (i.type) {
    case `read`: {
      let n = i.displayLabel ?? c(o(i.path ?? i.name)),
        r = p({ summary: i, cwd: e.cwd }),
        a = r?.isSkillDefinitionFile === !0;
      return r != null && a && t(r)
        ? {
            activityKey: e.callId,
            icon: `internal-knowledge`,
            message: P.readInternalKnowledge,
          }
        : {
            activityKey: e.callId,
            icon: `run-command`,
            message: a ? P.readSkill : P.read,
            values: a ? { skillName: r.skillName } : { target: n },
          };
    }
    case `search`:
      return A({
        activityKey: e.callId,
        path: i.path,
        query: i.query,
        threadDetailLevel: n,
        formatSearchQueryTermList: r,
      });
    case `list_files`:
      return i.path == null
        ? { activityKey: e.callId, icon: `list-files`, message: P.listFiles }
        : {
            activityKey: e.callId,
            icon: `list-files`,
            message: P.listFolder,
            values: { folder: o(i.path) },
          };
    case `format`:
    case `lint`:
    case `noop`:
    case `test`:
    case `unknown`:
      return N(e);
  }
}
function A({
  activityKey: e,
  path: t,
  query: n,
  threadDetailLevel: r,
  formatSearchQueryTermList: i,
}) {
  if (t)
    return {
      activityKey: e,
      icon: `code-searching`,
      message: P.searchFolder,
      values: { folder: o(t) },
    };
  if (n) {
    let t = r === `STEPS_PROSE` ? h(n, i) : n;
    return {
      activityKey: e,
      icon: `code-searching`,
      message: P.searchQuery,
      values: { query: t },
    };
  }
  return { activityKey: e, icon: `code-searching`, message: P.searchFiles };
}
function j(e) {
  switch (e) {
    case `create`:
      return m.activeCreating;
    case `update`:
      return m.activeUpdating;
  }
}
function M(e) {
  return e.executionStatus !== `interrupted` && !e.parsedCmd.isFinished;
}
function N(e) {
  let t;
  t =
    e.executionStatus === `interrupted`
      ? P.commandStopped
      : e.parsedCmd.isFinished
        ? P.commandRan
        : P.commandRunning;
  let n = e.parsedCmd.cmd.trim();
  return n.length === 0
    ? {
        activityKey: e.callId,
        icon: e.executionStatus === `interrupted` ? `stop` : `run-command`,
        message: t,
      }
    : {
        activityKey: e.callId,
        icon: e.executionStatus === `interrupted` ? `stop` : `run-command`,
        message:
          e.executionStatus === `interrupted`
            ? P.commandStoppedWithDetail
            : e.parsedCmd.isFinished
              ? P.commandRanWithDetail
              : P.commandRunningWithDetail,
        values: { command: n },
      };
}
var P;
function F() {
  return (F = e(() => {
    (i(),
      s(),
      r(),
      f(),
      E(),
      d(),
      a(),
      (P = n({
        read: {
          id: `localConversation.toolActivity.active.read`,
          defaultMessage: `<action>Reading</action> <detail>{target}</detail>`,
          description: `Active tool activity summary while Codex is reading a file`,
        },
        readSkill: {
          id: `localConversation.toolActivity.active.readSkill`,
          defaultMessage: `<action>Reading</action> <detail>{skillName} skill</detail>`,
          description: `Active tool activity summary while Codex is reading a skill definition`,
        },
        readInternalKnowledge: {
          id: `localConversation.toolActivity.active.readInternalKnowledge`,
          defaultMessage: `<action>Reading</action> <detail>Internal Knowledge</detail>`,
          description: `Active tool activity summary while Codex is reading the canonical Internal Knowledge skill definition`,
        },
        searchFolder: {
          id: `localConversation.toolActivity.active.search.folder`,
          defaultMessage: `<action>Searching</action> <detail>files in {folder} folder</detail>`,
          description: `Active tool activity summary while Codex is searching files in a folder`,
        },
        searchQuery: {
          id: `localConversation.toolActivity.active.search.query`,
          defaultMessage: `<action>Searching</action> <detail>for {query}</detail>`,
          description: `Active tool activity summary while Codex is searching for a query`,
        },
        searchFiles: {
          id: `localConversation.toolActivity.active.search.files`,
          defaultMessage: `<action>Searching</action> <detail>files</detail>`,
          description: `Active tool activity summary while Codex is searching files`,
        },
        listFiles: {
          id: `localConversation.toolActivity.active.list.files`,
          defaultMessage: `<action>Listing</action> <detail>files</detail>`,
          description: `Active tool activity summary while Codex is listing files`,
        },
        listFolder: {
          id: `localConversation.toolActivity.active.list.folder`,
          defaultMessage: `<action>Listing</action> <detail>files in {folder} folder</detail>`,
          description: `Active tool activity summary while Codex is listing files in a folder`,
        },
        commandStopped: {
          id: `localConversation.toolActivity.active.command.stopped`,
          defaultMessage: `<action>Stopped command</action>`,
          description: `Active tool activity summary after Codex stops a command`,
        },
        commandStoppedWithDetail: {
          id: `localConversation.toolActivity.active.command.stopped.detail`,
          defaultMessage: `<action>Stopped</action> <detail>{command}</detail>`,
          description: `Active tool activity summary after Codex stops a command`,
        },
        commandRan: {
          id: `localConversation.toolActivity.active.command.ran`,
          defaultMessage: `<action>Ran command</action>`,
          description: `Active tool activity summary after Codex runs a command`,
        },
        commandRanWithDetail: {
          id: `localConversation.toolActivity.active.command.ran.detail`,
          defaultMessage: `<action>Ran</action> <detail>{command}</detail>`,
          description: `Active tool activity summary after Codex runs a command`,
        },
        commandRunning: {
          id: `localConversation.toolActivity.active.command.running`,
          defaultMessage: `<action>Running command</action>`,
          description: `Active tool activity summary while Codex runs a command`,
        },
        commandRunningWithDetail: {
          id: `localConversation.toolActivity.active.command.running.detail`,
          defaultMessage: `<action>Running</action> <detail>{command}</detail>`,
          description: `Active tool activity summary while Codex runs a command`,
        },
      })));
  }))();
}
export { F as n, D as t };
//# sourceMappingURL=active-tool-activity-label-a1ae2e3378b6.js.map
