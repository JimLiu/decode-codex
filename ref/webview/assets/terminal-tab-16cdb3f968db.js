const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./terminal-panel-a9f4a9caf6f8.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./theme-font-family-483011cfdef9.js",
      "./theme-font-face-loader-3c3ae53e2c00.js",
      "./xterm-display-helpers-7a5eb92e7007.js",
      "./renderer-780f9391e3f7.js",
      "./xterm-window-zoom-ba964acdd8b5.js",
      "./xterm-window-zoom-241c9f83d2ce.css",
      "./terminal-panel-c0ca9a862516.js",
      "./terminal-panel-d0f289883c52.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Ayt as n,
  D$ as r,
  DG as i,
  EJt as a,
  F7t as o,
  GJt as s,
  Hcn as c,
  KJt as l,
  ME as u,
  Nin as d,
  OA as f,
  OG as p,
  Oin as m,
  P$ as h,
  PE as g,
  QK as _,
  QT as v,
  Qun as y,
  R7t as b,
  RTt as x,
  Rin as S,
  TE as C,
  UTt as w,
  Ucn as T,
  Uyt as E,
  XK as D,
  XT as O,
  ZA as k,
  ZK as A,
  _7t as j,
  cE as M,
  cfn as ee,
  eln as N,
  f7t as P,
  gJt as F,
  hJt as I,
  l4t as te,
  lE as L,
  m7t as ne,
  sfn as R,
  vYt as re,
  wE as ie,
  wJt as ae,
  y7t as z,
} from "./app-shared-122c56612a72.js";
import {
  Ggn as oe,
  Hut as se,
  Mqt as ce,
  Uut as le,
  Wut as B,
  Ygn as V,
  Yzt as ue,
  Zzt as de,
  e_n as fe,
  eft as pe,
  jqt as me,
  nZt as he,
  qgn as ge,
  tZt as _e,
  tft as ve,
} from "./app-initial-69cd8dbddec5.js";
import { _y as ye, gy as be } from "./app-primary-1a9a7a89414a.js";
import { n as xe, t as Se } from "./shell-label-2bae677fee96.js";
function Ce(e) {
  let t = (0, H.c)(4),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = (t) => F.subscribeToSessionSnapshot(e, t)), (t[0] = e), (t[1] = n));
  let r;
  return (
    t[2] === e
      ? (r = t[3])
      : ((r = () => F.getWorkspaceBinding(e)), (t[2] = e), (t[3] = r)),
    (0, U.useSyncExternalStore)(n, r, we)
  );
}
function we() {
  return null;
}
function Te(e) {
  let t = (0, H.c)(4),
    { conversationId: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = (e) => (n == null ? De : F.subscribeToConversation(n, e))),
      (t[0] = n),
      (t[1] = r));
  let i;
  return (
    t[2] === n
      ? (i = t[3])
      : ((i = () => (n == null ? null : F.getConversationSnapshot(n))),
        (t[2] = n),
        (t[3] = i)),
    (0, U.useSyncExternalStore)(r, i, Ee)
  );
}
function Ee() {
  return null;
}
function De() {}
var H, U;
function W() {
  return (W = e(() => {
    ((H = R()), (U = ee()), I());
  }))();
}
function Oe(e) {
  let t = (0, ke.c)(22),
    { kind: n, error: r, onNewTerminal: i, onRestart: a } = e,
    o = null,
    s = r;
  if (n === `reconnecting`) {
    let e;
    (t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, G.jsx)(d, {
          id: `cloudTerminal.reconnecting`,
          defaultMessage: `Reconnecting…`,
          description: `Quiet status while restoring a Cloud terminal connection after an interruption`,
        })),
        (t[0] = e))
      : (e = t[0]),
      (o = e));
    let n;
    (t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, G.jsx)(d, {
          id: `cloudTerminal.reconnectingDescription`,
          defaultMessage: `Opening a fresh shell. Previous commands won’t be rerun`,
          description: `Explains that automatic terminal recovery does not restore the interrupted shell process`,
        })),
        (t[1] = n))
      : (n = t[1]),
      (s = n));
  } else if (n === `opening` || n === `disconnected`) {
    let e;
    (t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, G.jsx)(d, {
          id: `cloudTerminal.waitingForConnection`,
          defaultMessage: `Connecting…`,
          description: `Quiet status while a Cloud terminal waits for its environment and shell to connect`,
        })),
        (t[2] = e))
      : (e = t[2]),
      (o = e));
  } else if (n === `environment-changed`) {
    let e;
    (t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, G.jsx)(d, {
          id: `cloudTerminal.environmentChangedShort`,
          defaultMessage: `Environment changed`,
          description: `Quiet status when a Cloud terminal still belongs to the chat's previous environment`,
        })),
        (t[3] = e))
      : (e = t[3]),
      (o = e));
  } else if (n === `input-error`) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, G.jsx)(d, {
          id: `cloudTerminal.inputInterrupted`,
          defaultMessage: `Input may be incomplete`,
          description: `Quiet warning that some typed input may not have reached the Cloud terminal; the shell remains running and the user should check their input before continuing`,
        })),
        (t[4] = e))
      : (e = t[4]),
      (o = e));
  } else if (n === `stopped`) {
    let e;
    (t[5] === r
      ? (e = t[6])
      : ((e =
          r == null
            ? (0, G.jsx)(d, {
                id: `cloudTerminal.shellExited`,
                defaultMessage: `Shell exited`,
                description: `Quiet status after the user exits their Cloud terminal shell`,
              })
            : (0, G.jsx)(d, {
                id: `cloudTerminal.connectionFailed`,
                defaultMessage: `Couldn’t reconnect`,
                description: `Quiet status when automatic Cloud terminal recovery has exhausted its retries`,
              })),
        (t[5] = r),
        (t[6] = e)),
      (o = e));
  }
  let c;
  t[7] === o
    ? (c = t[8])
    : ((c = (0, G.jsx)(`span`, { className: `min-w-0 truncate`, children: o })),
      (t[7] = o),
      (t[8] = c));
  let l;
  t[9] !== c || t[10] !== s
    ? ((l = (0, G.jsx)(O, { tooltipContent: s, children: c })),
      (t[9] = c),
      (t[10] = s),
      (t[11] = l))
    : (l = t[11]);
  let f;
  t[12] !== n || t[13] !== i
    ? ((f =
        n === `environment-changed` &&
        (0, G.jsx)(u, {
          color: `ghostSecondary`,
          size: `compact`,
          onClick: i,
          children: (0, G.jsx)(d, {
            id: `cloudTerminal.openNew`,
            defaultMessage: `New terminal`,
            description: `Button that opens a terminal for the chat's current Cloud environment`,
          }),
        })),
      (t[12] = n),
      (t[13] = i),
      (t[14] = f))
    : (f = t[14]);
  let p;
  t[15] !== n || t[16] !== a
    ? ((p =
        n === `stopped` &&
        (0, G.jsx)(u, {
          color: `ghostSecondary`,
          size: `compact`,
          onClick: a,
          children: (0, G.jsx)(d, {
            id: `cloudTerminal.retry`,
            defaultMessage: `Retry`,
            description: `Button that opens a fresh shell in the same Cloud terminal tab after recovery fails or the shell exits`,
          }),
        })),
      (t[15] = n),
      (t[16] = a),
      (t[17] = p))
    : (p = t[17]);
  let m;
  return (
    t[18] !== l || t[19] !== f || t[20] !== p
      ? ((m = (0, G.jsxs)(`div`, {
          className: `flex h-6 shrink-0 items-center gap-2 px-2 text-xs text-secondary select-none`,
          role: `status`,
          children: [l, f, p],
        })),
        (t[18] = l),
        (t[19] = f),
        (t[20] = p),
        (t[21] = m))
      : (m = t[21]),
    m
  );
}
var ke, G;
function Ae() {
  return (Ae = e(() => {
    ((ke = R()), m(), g(), v(), (G = N()));
  }))();
}
function je(e) {
  let t = (0, q.c)(29),
    n = ne(r),
    i = Ce(e.sessionId),
    a = z(V),
    o = a?.hostId === e.hostId ? a.environmentId : null,
    s = i?.environmentId ?? o,
    c = i != null && o != null && i.environmentId !== o,
    l = j(
      f,
      n.value.routeKind === `local-thread` ? n.value.conversationId : null,
    ),
    u = s != null && l != null && !l.includes(s),
    d = e.cwd;
  i ?? (d = a?.hostId === e.hostId ? a.cwd : null);
  let p;
  t[0] !== e || t[1] !== n
    ? ((p = () => e.onNewTerminalTab(n)), (t[0] = e), (t[1] = n), (t[2] = p))
    : (p = t[2]);
  let m = L(p),
    {
      error: h,
      inputError: g,
      exitCode: _,
      isAttached: v,
      hasOutput: y,
      reconnecting: b,
    } = j(Pe, e.sessionId),
    x = h != null || _ !== void 0,
    S = null;
  if (
    (c
      ? (S = `environment-changed`)
      : b
        ? (S = `reconnecting`)
        : x
          ? (S = `stopped`)
          : g == null
            ? u && !v
              ? (S = `disconnected`)
              : !v && y && (S = `opening`)
            : (S = `input-error`),
    s == null)
  ) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(K, { waitingForEnvironment: !0 })), (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  let C;
  t[4] !== y || t[5] !== v || t[6] !== b || t[7] !== x
    ? ((C = !x && !b && !v && !y ? (0, J.jsx)(K, {}) : null),
      (t[4] = y),
      (t[5] = v),
      (t[6] = b),
      (t[7] = x),
      (t[8] = C))
    : (C = t[8]);
  let w;
  t[9] !== d ||
  t[10] !== s ||
  t[11] !== m ||
  t[12] !== e.conversationId ||
  t[13] !== e.conversationTitle ||
  t[14] !== e.hostId ||
  t[15] !== e.sessionId ||
  t[16] !== C
    ? ((w = (0, J.jsx)(`div`, {
        className: `min-h-0 flex-1`,
        children: (0, J.jsx)(Ne, {
          conversationId: e.conversationId,
          conversationTitle: e.conversationTitle,
          cwd: d,
          environmentId: s,
          hostId: e.hostId,
          sessionId: e.sessionId,
          workspaceRoot: null,
          loadingOverlay: C,
          onNewTerminalTab: m,
        }),
      })),
      (t[9] = d),
      (t[10] = s),
      (t[11] = m),
      (t[12] = e.conversationId),
      (t[13] = e.conversationTitle),
      (t[14] = e.hostId),
      (t[15] = e.sessionId),
      (t[16] = C),
      (t[17] = w))
    : (w = t[17]);
  let T = S === `input-error` ? g : h,
    E;
  t[18] !== e.conversationTitle || t[19] !== e.sessionId
    ? ((E = () => {
        F.restart(e.sessionId, e.conversationTitle);
      }),
      (t[18] = e.conversationTitle),
      (t[19] = e.sessionId),
      (t[20] = E))
    : (E = t[20]);
  let D;
  t[21] !== S || t[22] !== m || t[23] !== T || t[24] !== E
    ? ((D = (0, J.jsx)(Oe, {
        kind: S,
        error: T,
        onNewTerminal: m,
        onRestart: E,
      })),
      (t[21] = S),
      (t[22] = m),
      (t[23] = T),
      (t[24] = E),
      (t[25] = D))
    : (D = t[25]);
  let O;
  return (
    t[26] !== w || t[27] !== D
      ? ((O = (0, J.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col`,
          children: [w, D],
        })),
        (t[26] = w),
        (t[27] = D),
        (t[28] = O))
      : (O = t[28]),
    O
  );
}
function Me(e) {
  let t = F.getSnapshot(e);
  return {
    error: t?.error,
    inputError: t?.inputError,
    exitCode: t?.exit?.code,
    hasOutput: !!t?.buffer,
    isAttached: F.isSessionAttached(e),
    reconnecting: t?.reconnecting ?? !1,
  };
}
function K(e) {
  let t = (0, q.c)(6),
    { waitingForEnvironment: n } = e,
    r = n !== void 0 && n,
    i,
    a;
  t[0] === r
    ? ((i = t[1]), (a = t[2]))
    : ((i = r
        ? (0, J.jsx)(d, {
            id: `cloudTerminal.waitingForEnvironmentTitle`,
            defaultMessage: `Waiting for environment…`,
            description: `Status while a Cloud terminal waits for its task to have an executor`,
          })
        : (0, J.jsx)(d, {
            id: `cloudTerminal.opening`,
            defaultMessage: `Opening terminal…`,
            description: `Status while the Cloud terminal UI loads and its shell session starts`,
          })),
      (a = r
        ? (0, J.jsx)(d, {
            id: `cloudTerminal.waitingForEnvironment`,
            defaultMessage: `The terminal will start when the task has an environment`,
            description: `Explains that a terminal opened before a Cloud executor is selected will start automatically`,
          })
        : null),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a));
  let o;
  return (
    t[3] !== i || t[4] !== a
      ? ((o = (0, J.jsx)(`div`, {
          className: `select-none`,
          role: `status`,
          children: (0, J.jsx)(me, { title: i, description: a }),
        })),
        (t[3] = i),
        (t[4] = a),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
var q, J, Ne, Pe;
function Fe() {
  return (Fe = e(() => {
    ((q = R()),
      P(),
      m(),
      k(),
      ce(),
      ie(),
      l(),
      h(),
      oe(),
      I(),
      W(),
      M(),
      Ae(),
      (J = N()),
      t(),
      (Ne = C(
        async () => {
          let { TerminalPanel: e } = await y(
            async () => {
              let { TerminalPanel: e } = await import(
                `./terminal-panel-a9f4a9caf6f8.js`
              );
              return { TerminalPanel: e };
            },
            __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]),
            import.meta.url,
          );
          return e;
        },
        { fallback: (0, J.jsx)(K, {}), propagateLoadError: !0 },
      )),
      (Pe = o(
        s,
        Me,
        (e, { set: t }) => {
          let n = () => t(Me(e));
          return (n(), F.subscribeToSessionSnapshot(e, n));
        },
        {
          isEqual: (e, t) =>
            e.error === t.error &&
            e.inputError === t.inputError &&
            e.exitCode === t.exitCode &&
            e.reconnecting === t.reconnecting &&
            e.isAttached === t.isAttached &&
            e.hasOutput === t.hasOutput,
        },
      )));
  }))();
}
function Ie(e) {
  let t = (0, Le.c)(10),
    { onDismiss: n, onOpenNewTerminal: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Y.jsx)(d, {
        id: `terminal.workspaceWarning.message`,
        defaultMessage: `This terminal is outside this chat's workspaces`,
        description: `Warning shown when a terminal is not in a workspace associated with its chat`,
      })),
      (t[0] = i))
    : (i = t[0]);
  let a;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Y.jsx)(d, {
        id: `terminal.workspaceWarning.dismiss`,
        defaultMessage: `Dismiss`,
        description: `Button that dismisses the transferred terminal workspace warning`,
      })),
      (t[1] = a))
    : (a = t[1]);
  let o;
  t[2] === n
    ? (o = t[3])
    : ((o = (0, Y.jsx)(u, {
        color: `ghostActive`,
        size: `composerSm`,
        onClick: n,
        children: a,
      })),
      (t[2] = n),
      (t[3] = o));
  let s;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Y.jsx)(d, {
        id: `terminal.workspaceWarning.openNewTerminal`,
        defaultMessage: `Open new terminal`,
        description: `Button that opens a new terminal in the chat's current worktree`,
      })),
      (t[4] = s))
    : (s = t[4]);
  let c;
  t[5] === r
    ? (c = t[6])
    : ((c = (0, Y.jsx)(u, {
        color: `primary`,
        size: `composerSm`,
        onClick: r,
        children: s,
      })),
      (t[5] = r),
      (t[6] = c));
  let l;
  return (
    t[7] !== o || t[8] !== c
      ? ((l = (0, Y.jsx)(_e, {
          type: `warning`,
          Icon: be,
          stackOnNarrow: !0,
          role: `status`,
          content: i,
          customCtas: (0, Y.jsxs)(Y.Fragment, { children: [o, c] }),
        })),
        (t[7] = o),
        (t[8] = c),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
var Le, Y;
function Re() {
  return (Re = e(() => {
    ((Le = R()), m(), he(), g(), ye(), (Y = N()));
  }))();
}
function ze(e, t) {
  let n = Se(t);
  return n === `powershell`
    ? `Set-Location -LiteralPath '${e.replaceAll(`'`, `''`)}'\r`
    : n === `cmd` || t.toLowerCase() === `command prompt`
      ? /[%!]/.test(e)
        ? null
        : `cd /d "${e}"\r`
      : `cd -- '${e.replaceAll(`'`, `'\\''`)}'\r`;
}
function Be() {
  return (Be = e(() => {
    xe();
  }))();
}
function Ve(e) {
  let t = (0, Ue.c)(23),
    {
      currentWorkspaceRoot: n,
      onSelectWorkspaceRoot: r,
      sessionId: i,
      workspaceRoots: a,
    } = e,
    o = S(),
    { platform: s } = p(),
    l = j(We, i);
  if (a.length < 2 || l) return null;
  let u;
  t[0] !== n || t[1] !== a
    ? ((u = n == null ? 0 : a.findIndex((e) => te(e, n))),
      (t[0] = n),
      (t[1] = a),
      (t[2] = u))
    : (u = t[2]);
  let f = u,
    m;
  t[3] === o
    ? (m = t[4])
    : ((m = o.formatMessage({
        id: `codex.terminal.workspaceRootPromptHint.label`,
        defaultMessage: `Terminal source directories`,
        description: `Accessible label for a list of source directories that can change the terminal's working directory`,
      })),
      (t[3] = o),
      (t[4] = m));
  let h;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, X.jsx)(d, {
        id: `codex.terminal.workspaceRootPromptHint.title`,
        defaultMessage: `Source directories`,
        description: `Heading above source directory shortcuts shown inside a terminal`,
      })),
      (t[5] = h))
    : (h = t[5]);
  let g;
  if (t[6] !== o || t[7] !== r || t[8] !== f || t[9] !== a) {
    let e;
    (t[11] !== o || t[12] !== r || t[13] !== f
      ? ((e = (e, t) => {
          let n = ae(e) || e,
            i = t === f;
          return (0, X.jsx)(
            O,
            {
              tooltipContent: e,
              children: (0, X.jsxs)(`button`, {
                type: `button`,
                "aria-label": o.formatMessage(
                  {
                    id: `codex.terminal.workspaceRootPromptHint.folderLabel`,
                    defaultMessage: `{number} {folderName}`,
                    description: `Accessible label for a numbered source folder in the terminal directory picker`,
                  },
                  { folderName: n, number: t + 1 },
                ),
                "aria-current": i ? `location` : void 0,
                className: c(
                  `flex w-fit max-w-full min-w-0 cursor-interaction items-baseline gap-3 border-0 bg-transparent p-0 text-start text-inherit underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring`,
                  i ? `underline` : `hover:underline`,
                ),
                onClick: () => {
                  r(e);
                },
                onMouseDown: He,
                children: [
                  (0, X.jsx)(`span`, {
                    className: `w-4 shrink-0 text-end tabular-nums`,
                    children: t + 1,
                  }),
                  (0, X.jsx)(`span`, {
                    className: `min-w-0 truncate`,
                    children: n,
                  }),
                ],
              }),
            },
            e,
          );
        }),
        (t[11] = o),
        (t[12] = r),
        (t[13] = f),
        (t[14] = e))
      : (e = t[14]),
      (g = a.map(e)),
      (t[6] = o),
      (t[7] = r),
      (t[8] = f),
      (t[9] = a),
      (t[10] = g));
  } else g = t[10];
  let _;
  t[15] === g
    ? (_ = t[16])
    : ((_ = (0, X.jsx)(`div`, {
        className: `flex flex-col gap-1`,
        children: g,
      })),
      (t[15] = g),
      (t[16] = _));
  let v;
  t[17] === s
    ? (v = t[18])
    : ((v =
        s === `macOS`
          ? (0, X.jsx)(d, {
              id: `codex.terminal.workspaceRootPromptHint.instructions.macOS`,
              defaultMessage: `Press ⌥ Opt + Number to change directory`,
              description: `Instructions below terminal source directories on macOS`,
            })
          : (0, X.jsx)(d, {
              id: `codex.terminal.workspaceRootPromptHint.instructions.otherPlatforms`,
              defaultMessage: `Press Alt + Number to change directory`,
              description: `Instructions below terminal source directories on Windows and Linux`,
            })),
      (t[17] = s),
      (t[18] = v));
  let y;
  return (
    t[19] !== m || t[20] !== _ || t[21] !== v
      ? ((y = (0, X.jsxs)(`div`, {
          role: `group`,
          "aria-label": m,
          className: `flex w-fit max-w-full flex-col gap-3 text-sm leading-5 text-secondary select-none`,
          children: [h, _, v],
        })),
        (t[19] = m),
        (t[20] = _),
        (t[21] = v),
        (t[22] = y))
      : (y = t[22]),
    y
  );
}
function He(e) {
  e.preventDefault();
}
var Ue, X, We;
function Ge() {
  return (Ge = e(() => {
    ((Ue = R()),
      T(),
      P(),
      m(),
      v(),
      i(),
      E(),
      I(),
      a(),
      (X = N()),
      (We = o(
        n,
        (e) => F.hasUserInteraction(e),
        (e, { set: t }) => {
          let n = () => {
            t(F.hasUserInteraction(e));
          };
          return (n(), F.subscribeToSessionSnapshot(e, n));
        },
      )));
  }))();
}
function Ke(e) {
  let t = (0, Z.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = e.renderSlots({
          headerRows: [],
          content:
            e.hostId === `durable`
              ? (0, Q.jsx)(je, { ...e })
              : (0, Q.jsx)(qe, { ...e }),
        })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function qe(e) {
  let t = (0, Z.c)(28),
    {
      conversationId: n,
      conversationTitle: i,
      cwd: a,
      hostId: o,
      onNewTerminalTab: s,
      sessionId: c,
    } = e,
    l = ne(r),
    u = z(x),
    d = z(ue),
    f = z(ve),
    p = z(V),
    m = { hostId: z(fe), workspaceRoot: z(ge) },
    h = j(B, c),
    g = Ce(c),
    _;
  t[0] === n
    ? (_ = t[1])
    : ((_ = { conversationId: n }), (t[0] = n), (t[1] = _));
  let v = Te(_),
    y = v?.cwdBySessionId[c] || g?.workspaceRoot || a,
    b =
      z(Je) &&
      !(u && m.workspaceRoot == null) &&
      le({
        binding: g,
        currentTarget: m,
        currentWorkspaces: [
          ...d.map((e) => ({ hostId: m.hostId, workspaceRoot: e })),
          ...f.flatMap((e) => {
            let { cwd: t, gitRoot: n } = e;
            return [t, n].map((e) => ({
              hostId: p?.hostId ?? m.hostId,
              workspaceRoot: e,
            }));
          }),
        ],
        dismissedTarget: h,
      }),
    S;
  t[2] !== s || t[3] !== l
    ? ((S = () => {
        s(l);
      }),
      (t[2] = s),
      (t[3] = l),
      (t[4] = S))
    : (S = t[4]);
  let C = L(S),
    w;
  t[5] === c
    ? (w = t[6])
    : ((w = (e) => {
        let t = F.getSnapshot(c)?.shell;
        t != null &&
          t !== `unknown` &&
          F.getShellCwd(c, e).then((e) => {
            if (e == null) return;
            let n = ze(e, t);
            n != null && F.write(c, n, `user`);
          });
      }),
      (t[5] = c),
      (t[6] = w));
  let T = L(w),
    E;
  t[7] !== T || t[8] !== c || t[9] !== d
    ? ((E = (e) => {
        if (
          d.length < 2 ||
          F.hasUserInteraction(c) ||
          e.type !== `keydown` ||
          !e.altKey ||
          e.ctrlKey ||
          e.metaKey ||
          e.shiftKey
        )
          return !0;
        let t = /^Digit([1-9])$/.exec(e.code),
          n = t == null ? null : (d[Number(t[1]) - 1] ?? null);
        return n == null || (e.preventDefault(), e.stopPropagation(), T(n), !1);
      }),
      (t[7] = T),
      (t[8] = c),
      (t[9] = d),
      (t[10] = E))
    : (E = t[10]);
  let D = L(E);
  if (!v?.sessionIds.includes(c)) return null;
  let O = b
      ? (0, Q.jsx)(`div`, {
          className: `shrink-0 p-2`,
          children: (0, Q.jsx)(Ie, {
            onDismiss: () => {
              l.set(B, c, m);
            },
            onOpenNewTerminal: C,
          }),
        })
      : null,
    k;
  t[11] !== y || t[12] !== T || t[13] !== c || t[14] !== d
    ? ((k = (0, Q.jsx)(Ve, {
        currentWorkspaceRoot: y,
        onSelectWorkspaceRoot: T,
        sessionId: c,
        workspaceRoots: d,
      })),
      (t[11] = y),
      (t[12] = T),
      (t[13] = c),
      (t[14] = d),
      (t[15] = k))
    : (k = t[15]);
  let A;
  t[16] !== n ||
  t[17] !== i ||
  t[18] !== a ||
  t[19] !== D ||
  t[20] !== o ||
  t[21] !== C ||
  t[22] !== c ||
  t[23] !== k
    ? ((A = (0, Q.jsx)(`div`, {
        className: `min-h-0 flex-1`,
        children: (0, Q.jsx)($, {
          conversationId: n,
          conversationTitle: i,
          cwd: a,
          hostId: o,
          initialPromptHint: k,
          onKeyEvent: D,
          sessionId: c,
          workspaceRoot: a,
          onNewTerminalTab: C,
        }),
      })),
      (t[16] = n),
      (t[17] = i),
      (t[18] = a),
      (t[19] = D),
      (t[20] = o),
      (t[21] = C),
      (t[22] = c),
      (t[23] = k),
      (t[24] = A))
    : (A = t[24]);
  let M;
  return (
    t[25] !== O || t[26] !== A
      ? ((M = (0, Q.jsxs)(`div`, {
          className: `flex h-full min-h-0 flex-col`,
          children: [O, A],
        })),
        (t[25] = O),
        (t[26] = A),
        (t[27] = M))
      : (M = t[27]),
    M
  );
}
var Z, Q, Je, $;
function Ye() {
  return (Ye = e(() => {
    ((Z = R()),
      P(),
      re(),
      D(),
      ie(),
      Fe(),
      de(),
      h(),
      oe(),
      w(),
      I(),
      Re(),
      se(),
      W(),
      Be(),
      Ge(),
      pe(),
      M(),
      (Q = N()),
      t(),
      (Je = b(r, ({ get: e, scope: t }) => {
        if (t.value.routeKind !== `local-thread`) return !0;
        let n = e(V)?.hostId ?? e(fe);
        if (!e(_, n)) return !0;
        let { data: r, isError: i } = e(A, {
          conversationId: t.value.conversationId,
          hostId: n,
        });
        return r !== void 0 && !i;
      })),
      ($ = C(
        async () => {
          let { TerminalPanel: e } = await y(
            async () => {
              let { TerminalPanel: e } = await import(
                `./terminal-panel-a9f4a9caf6f8.js`
              );
              return { TerminalPanel: e };
            },
            __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]),
            import.meta.url,
          );
          return e;
        },
        { propagateLoadError: !0 },
      )),
      (Ke.prefetch = () => $.prefetch()));
  }))();
}
Ye();
export { Ke as TerminalTab };
//# sourceMappingURL=terminal-tab-16cdb3f968db.js.map
