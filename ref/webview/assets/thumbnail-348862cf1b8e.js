import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Lun as n,
  Nin as r,
  Oin as i,
  P7t as a,
  _7t as o,
  eln as s,
  f7t as c,
  gSt as l,
  sfn as u,
  xSt as d,
} from "./app-shared-122c56612a72.js";
import {
  Fj as f,
  Ij as p,
  Ont as m,
  _nt as h,
  bnt as g,
  iKt as _,
  rKt as v,
} from "./app-initial-69cd8dbddec5.js";
function y(e) {
  let t = (0, x.c)(4),
    { icon: n, sessionId: r, title: i } = e,
    a = o(w, r),
    s;
  return (
    t[0] !== n || t[1] !== a || t[2] !== i
      ? ((s = a == null ? null : (0, C.jsx)(b, { icon: n, title: i, ...a })),
        (t[0] = n),
        (t[1] = a),
        (t[2] = i),
        (t[3] = s))
      : (s = t[3]),
    s
  );
}
function b(e) {
  let t = (0, x.c)(12),
    { icon: n, title: i, sourceName: a, description: o, status: s } = e,
    c = a.trim() === i.trim() ? null : a;
  if (!c && !o && s == null) return null;
  let l;
  t[0] === s
    ? (l = t[1])
    : ((l = s != null && {
        kind: `text`,
        lines: 2,
        variant: `caption`,
        content: (0, C.jsx)(r, {
          id: `mcpApp.thumbnail.status`,
          defaultMessage: `{status, select, error {App encountered an error} cancelled {Tool call cancelled} other {App paused}}`,
          description: `Status in an MCP app tab preview: a failed widget or tool call, a cancelled tool call, or a suspended widget runtime`,
          values: { status: s },
        }),
      }),
      (t[0] = s),
      (t[1] = l));
  let u;
  t[2] === o
    ? (u = t[3])
    : ((u = !!o && { kind: `text`, content: o, lines: 5 }),
      (t[2] = o),
      (t[3] = u));
  let d;
  t[4] !== l || t[5] !== u
    ? ((d = [l, u]), (t[4] = l), (t[5] = u), (t[6] = d))
    : (d = t[6]);
  let p;
  return (
    t[7] !== n || t[8] !== c || t[9] !== d || t[10] !== i
      ? ((p = (0, C.jsx)(f, { icon: n, title: i, subtitle: c, sections: d })),
        (t[7] = n),
        (t[8] = c),
        (t[9] = d),
        (t[10] = i),
        (t[11] = p))
      : (p = t[11]),
    p
  );
}
var x, S, C, w;
function T() {
  return (T = e(() => {
    ((x = u()),
      (S = t(n(), 1)),
      c(),
      i(),
      p(),
      _(),
      d(),
      h(),
      (C = s()),
      (w = a(
        v,
        (e, { get: t }) => {
          let n = t(m, e);
          if (n == null) return null;
          let r = t(g, n.sourceMcpAppId)?.content;
          return r == null
            ? null
            : {
                sourceName: r.sourceName,
                description: l({
                  invocationResourceUri: r.mcpAppScope.invocationResourceUri,
                  mcpServerStatuses: r.mcpServerStatuses,
                  server: r.server,
                  tool: r.mcpAppScope.originTool,
                })?.description?.trim(),
                status:
                  n.sandboxError == null
                    ? (r.toolCallStatus ??
                      (n.isSuspended ? `suspended` : void 0))
                    : `error`,
              };
        },
        { isEqual: S.default },
      )));
  }))();
}
T();
export { y as RegisteredMcpAppThumbnail };
//# sourceMappingURL=thumbnail-348862cf1b8e.js.map
