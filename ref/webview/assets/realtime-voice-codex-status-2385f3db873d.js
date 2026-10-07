import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Z1 as t,
  a2 as n,
  d2 as r,
  o2 as i,
  oCt as a,
  sCt as o,
  u2 as s,
} from "./app-shared-122c56612a72.js";
import { l4 as c, s4 as l } from "./app-initial-69cd8dbddec5.js";
import { a as u, t as d } from "./mcp-tool-activity-label-4ef22769737d.js";
function f({ intl: e, resolvedApps: t, status: n }) {
  let r;
  switch (n.type) {
    case `thinking`:
      r =
        n.reasoningSummaryLine ??
        e.formatMessage({
          id: `realtimeVoice.codexStatus.thinking`,
          defaultMessage: `Thinking`,
          description: `Status shown below the realtime voice transcript while Codex works`,
        });
      break;
    case `tool`:
      switch (n.tool.type) {
        case `command`:
          r = e.formatMessage({
            id: `realtimeVoice.codexStatus.runningCommand`,
            defaultMessage: `Running command`,
            description: `Live Codex activity shown while a command is running`,
          });
          break;
        case `file-change`:
          r = e.formatMessage(
            {
              id: `realtimeVoice.codexStatus.editingFiles`,
              defaultMessage: `Editing {count, plural, =0 {files} one {a file} other {# files}}`,
              description: `Live Codex activity shown while files are being edited`,
            },
            { count: n.tool.fileCount },
          );
          break;
        case `mcp`:
          if (t == null && n.tool.appContext == null) return null;
          r = d({
            appContext: n.tool.appContext,
            completed: !1,
            intl: e,
            matchingApp:
              t == null
                ? null
                : s({
                    appContext: n.tool.appContext,
                    apps: t,
                    functionName: n.tool.functionName,
                    serverName: n.tool.invocation.server,
                    toolName: n.tool.invocation.tool,
                  }),
            serverName: n.tool.invocation.server,
            source: n.tool.source,
            toolArguments: n.tool.invocation.arguments,
            toolName: n.tool.invocation.tool,
          });
          break;
        case `dynamic`:
          r =
            n.tool.tool === `wait_threads`
              ? e.formatMessage({
                  id: `realtimeVoice.codexStatus.waitingForThread`,
                  defaultMessage: `Waiting for thread`,
                  description: `Live Codex activity shown while waiting for another thread to make progress`,
                })
              : a(n.tool.tool, { style: `sentence` });
          break;
        case `web-search`:
          r = n.tool.query.trim()
            ? e.formatMessage(
                {
                  id: `realtimeVoice.codexStatus.searchingWebFor`,
                  defaultMessage: `Searching the web for {query}`,
                  description: `Live Codex activity shown while searching the web for a query`,
                },
                { query: n.tool.query },
              )
            : e.formatMessage({
                id: `realtimeVoice.codexStatus.searchingWeb`,
                defaultMessage: `Searching the web`,
                description: `Live Codex activity shown while searching the web`,
              });
      }
  }
  let i = n.type === `tool` ? n.activeToolCount - 1 : 0;
  return {
    additionalToolsLabel:
      i > 0
        ? e.formatMessage(
            {
              id: `realtimeVoice.codexStatus.additionalTools`,
              defaultMessage: `+{count} more`,
              description: `Count of additional tools running alongside the visible live Codex activity`,
            },
            { count: i },
          )
        : null,
    label: r,
  };
}
function p() {
  return (p = e(() => {
    (o(), u(), r());
  }))();
}
function m(e, { hideWhileResponding: n = !0 } = {}) {
  if (e?.status !== `inProgress`) return null;
  let r = e.items.at(-1),
    i = e.items.filter(h);
  r?.type === `webSearch` && i.push(r);
  let a = i.at(-1);
  if (a != null) return { type: `tool`, activeToolCount: i.length, tool: g(a) };
  if (n && r?.type === `agentMessage` && r.text.trim().length > 0) return null;
  for (let n = e.items.length - 1; n >= 0; --n) {
    let r = e.items[n];
    if (r?.type !== `reasoning`) continue;
    let i = l(t(r.summary));
    if (i != null) return { type: `thinking`, reasoningSummaryLine: i };
  }
  return { type: `thinking`, reasoningSummaryLine: null };
}
function h(e) {
  return (
    (e.type === `commandExecution` ||
      e.type === `fileChange` ||
      e.type === `mcpToolCall` ||
      e.type === `dynamicToolCall`) &&
    e.status === `inProgress`
  );
}
function g(e) {
  switch (e.type) {
    case `commandExecution`:
      return { type: `command` };
    case `fileChange`:
      return { type: `file-change`, fileCount: e.changes.length };
    case `mcpToolCall`:
      return e.server === `codex_app`
        ? { type: `dynamic`, tool: e.tool }
        : {
            type: `mcp`,
            appContext: e.appContext,
            functionName: `${e.server}__${e.tool}`,
            invocation: {
              arguments: e.arguments,
              server: e.server,
              tool: e.tool,
            },
            source: n({
              resultMeta: e.result?._meta ?? null,
              serverName: e.server,
            }),
          };
    case `dynamicToolCall`:
      return { type: `dynamic`, tool: e.tool };
    case `webSearch`:
      return { type: `web-search`, query: e.query };
  }
}
function _() {
  return (_ = e(() => {
    (c(), i());
  }))();
}
export { p as i, _ as n, f as r, m as t };
//# sourceMappingURL=realtime-voice-codex-status-2385f3db873d.js.map
