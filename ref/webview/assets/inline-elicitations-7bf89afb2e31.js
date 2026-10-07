import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  _7t as t,
  eln as n,
  f7t as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import { Cd as a, Sd as o } from "./app-initial-69cd8dbddec5.js";
import {
  n as s,
  t as c,
} from "./pending-mcp-server-elicitation-signals-4b3a9d911d64.js";
import {
  n as l,
  t as u,
} from "./mcp-server-elicitation-request-panel-7fcbf2788494.js";
var d;
function f() {
  return (f = e(() => {
    d = [`👍`, `❤️`, `🙌`, `😂`, `😢`, `😮`];
  }))();
}
function p(e) {
  let n = (0, m.c)(8),
    r;
  n[0] !== e.hostId || n[1] !== e.requestId || n[2] !== e.threadId
    ? ((r = { hostId: e.hostId, threadId: e.threadId, requestId: e.requestId }),
      (n[0] = e.hostId),
      (n[1] = e.requestId),
      (n[2] = e.threadId),
      (n[3] = r))
    : (r = n[3]);
  let i = t(s, r);
  if (i == null) return null;
  let a;
  return (
    n[4] !== i || n[5] !== e.hostId || n[6] !== e.threadId
      ? ((a = (0, h.jsx)(o.Provider, {
          value: !1,
          children: (0, h.jsx)(u, {
            conversationId: e.threadId,
            hostId: e.hostId,
            pendingRequest: i,
          }),
        })),
        (n[4] = i),
        (n[5] = e.hostId),
        (n[6] = e.threadId),
        (n[7] = a))
      : (a = n[7]),
    a
  );
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = i()), r(), c(), a(), l(), (h = n()));
  }))();
}
export { f as i, g as n, d as r, p as t };
//# sourceMappingURL=inline-elicitations-7bf89afb2e31.js.map
