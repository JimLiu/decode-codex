const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./xterm-output-panel-261b3212daa2.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./theme-font-family-483011cfdef9.js",
      "./theme-font-face-loader-3c3ae53e2c00.js",
      "./xterm-display-helpers-7a5eb92e7007.js",
      "./xterm-window-zoom-ba964acdd8b5.js",
      "./xterm-window-zoom-241c9f83d2ce.css",
      "./terminal-panel-c0ca9a862516.js",
      "./terminal-panel-d0f289883c52.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Nin as n,
  Oin as r,
  Qun as i,
  TE as a,
  ZA as o,
  _7t as s,
  cfn as c,
  eln as l,
  f7t as u,
  gJt as d,
  hJt as f,
  jM as p,
  sfn as m,
  wE as h,
} from "./app-shared-122c56612a72.js";
function g(e) {
  let t = (0, b.c)(12),
    {
      conversationId: r,
      hostId: i,
      renderSlots: a,
      setTabState: o,
      terminalId: c,
    } = e,
    l = s(p, r),
    u;
  t[0] !== c || t[1] !== l
    ? ((u = y(l, c)), (t[0] = c), (t[1] = l), (t[2] = u))
    : (u = t[2]);
  let d = u,
    f = _(c),
    m = d?.aggregatedOutput ?? f?.buffer ?? ``,
    h;
  if (t[3] !== i || t[4] !== m || t[5] !== a || t[6] !== o) {
    let e;
    (t[8] !== i || t[9] !== m || t[10] !== o
      ? ((e = (0, S.jsx)(`div`, {
          className: `h-full min-h-0 bg-surface`,
          children:
            m.length > 0
              ? (0, S.jsx)(C, {
                  output: m,
                  hostId: i,
                  onRenderedOutputReady: (e) => o({ readOutput: e }),
                })
              : (0, S.jsx)(`div`, {
                  className: `p-4 font-code text-size-code-sm text-codex-description`,
                  children: (0, S.jsx)(n, {
                    id: `codex.localConversation.backgroundTerminalTab.noOutput`,
                    defaultMessage: `No output yet`,
                    description: `Placeholder shown in a background terminal output tab before any terminal output is available`,
                  }),
                }),
        })),
        (t[8] = i),
        (t[9] = m),
        (t[10] = o),
        (t[11] = e))
      : (e = t[11]),
      (h = a({ headerRows: [], content: e })),
      (t[3] = i),
      (t[4] = m),
      (t[5] = a),
      (t[6] = o),
      (t[7] = h));
  } else h = t[7];
  return h;
}
function _(e) {
  let t = (0, b.c)(4),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = (t) => d.subscribeToSessionSnapshot(e, t)), (t[0] = e), (t[1] = n));
  let r;
  return (
    t[2] === e
      ? (r = t[3])
      : ((r = () => d.getSnapshot(e)), (t[2] = e), (t[3] = r)),
    (0, x.useSyncExternalStore)(n, r, v)
  );
}
function v() {
  return null;
}
function y(e, t) {
  if (e == null) return null;
  for (let n = e.length - 1; n >= 0; --n) {
    let r = e[n];
    if (r != null) {
      for (let e of r.items)
        if (e.type === `commandExecution` && e.id === t) return e;
    }
  }
  return null;
}
var b, x, S, C;
function w() {
  return (w = e(() => {
    ((b = m()),
      u(),
      (x = c()),
      r(),
      o(),
      h(),
      f(),
      (S = l()),
      t(),
      (C = a(
        async () => {
          let { XtermOutputPanel: e } = await i(
            async () => {
              let { XtermOutputPanel: e } = await import(
                `./xterm-output-panel-261b3212daa2.js`
              );
              return { XtermOutputPanel: e };
            },
            __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
            import.meta.url,
          );
          return e;
        },
        { propagateLoadError: !0 },
      )));
  }))();
}
w();
export { g as LocalConversationBackgroundTerminalTab };
//# sourceMappingURL=local-conversation-background-terminal-tab-79ac30138cc0.js.map
