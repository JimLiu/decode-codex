import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $y as t,
  Din as n,
  Hcn as r,
  Ja as i,
  LE as a,
  ME as o,
  MS as s,
  NS as c,
  Nin as l,
  Oin as u,
  PE as d,
  QT as f,
  Qy as p,
  RE as m,
  Rin as h,
  Ucn as g,
  XT as _,
  _E as v,
  cfn as y,
  eln as b,
  gC as x,
  l0t as S,
  mC as C,
  mE as w,
  qa as T,
  sfn as E,
  vYt as D,
  win as O,
} from "./app-shared-122c56612a72.js";
import { Azt as k, jzt as A } from "./app-initial-69cd8dbddec5.js";
import { m as j, o as M, p as N } from "./hooks-settings-model-f200bbc1bcb6.js";
import { a as P, n as F, r as I } from "./hooks-settings-copy-8f7f0c0e45ad.js";
import { n as L, t as R } from "./shield-check-bbabe850bc96.js";
function z(e) {
  let n = (0, W.c)(26),
    {
      eventName: c,
      hostId: u,
      isRemoteHost: d,
      hooks: f,
      projectRoot: p,
      onToggleHookEnabled: m,
      onTrustHook: g,
    } = e,
    v = h(),
    [y, b] = (0, G.useState)(null),
    x,
    T,
    E;
  if (
    n[0] !== c ||
    n[1] !== y ||
    n[2] !== f ||
    n[3] !== u ||
    n[4] !== v ||
    n[5] !== d ||
    n[6] !== m ||
    n[7] !== g ||
    n[8] !== p
  ) {
    let e = M(f, c);
    ((E = `border-t border-default px-3`),
      (x = `divide-y-[0.5px] divide-border`));
    let h;
    (n[12] !== y ||
    n[13] !== u ||
    n[14] !== v ||
    n[15] !== d ||
    n[16] !== m ||
    n[17] !== g ||
    n[18] !== p
      ? ((h = (e, n) => {
          let c = j(e),
            f = !d && !e.isManaged,
            h = y === e.key,
            x = (0, K.jsx)(C, {
              "aria-hidden": c || void 0,
              ariaLabel: I(e, n, v),
              checked: e.enabled && !c,
              className: c ? `pointer-events-none` : ``,
              disabled: c,
              onChange: (t) => {
                m(e, t);
              },
            });
          return (0, K.jsxs)(
            `div`,
            {
              className: r(h && `pb-2`),
              children: [
                (0, K.jsxs)(`div`, {
                  className: `-mx-3 flex items-center gap-2 px-3 hover:bg-primary-ghost-hover`,
                  children: [
                    (0, K.jsxs)(`div`, {
                      className: `relative flex min-w-0 flex-1`,
                      children: [
                        (0, K.jsx)(`button`, {
                          type: `button`,
                          "aria-expanded": h,
                          className: r(
                            `flex min-w-0 flex-1 cursor-interaction appearance-none items-center border-0 bg-transparent py-2 ps-7 text-start text-sm text-inherit [font:inherit] focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
                            f ? `pe-12` : `pe-6`,
                          ),
                          onClick: () => {
                            b(h ? null : e.key);
                          },
                          children: (0, K.jsx)(`span`, {
                            className: `min-w-0 break-words text-default`,
                            children: I(e, n, v),
                          }),
                        }),
                        f
                          ? (0, K.jsx)(_, {
                              triggerAsChild: !0,
                              tooltipContent: (0, K.jsx)(l, {
                                ...q.openConfigFile,
                              }),
                              children: (0, K.jsx)(`button`, {
                                type: `button`,
                                "aria-label": v.formatMessage(q.openConfigFile),
                                className: `absolute top-1/2 right-6 inline-flex size-5 -translate-y-1/2 cursor-interaction items-center justify-center rounded-md text-tertiary hover:bg-primary-ghost-hover hover:text-default focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`,
                                onClick: () => {
                                  A({
                                    cwd: e.source === `project` ? S(p) : null,
                                    hostId: u,
                                    path: e.sourcePath,
                                  });
                                },
                                children: (0, K.jsx)(a, {
                                  asset: t,
                                  "aria-hidden": !0,
                                }),
                              }),
                            })
                          : null,
                        (0, K.jsx)(s, {
                          "aria-hidden": !0,
                          className: r(
                            `icon-2xs pointer-events-none absolute top-1/2 right-1 -translate-y-1/2 text-secondary`,
                            h && `rotate-180`,
                          ),
                        }),
                      ],
                    }),
                    (0, K.jsxs)(`div`, {
                      className: `flex shrink-0 items-center gap-2`,
                      children: [
                        c
                          ? (0, K.jsx)(_, {
                              tooltipContent:
                                e.trustStatus === `modified`
                                  ? (0, K.jsx)(l, {
                                      id: `settings.hooks.event.changedReviewReason`,
                                      defaultMessage: `Hook changed since last trusted`,
                                      description: `Tooltip shown for changed hooks awaiting review`,
                                    })
                                  : (0, K.jsx)(l, {
                                      id: `settings.hooks.event.untrustedReviewReason`,
                                      defaultMessage: `New hook`,
                                      description: `Tooltip shown for hooks awaiting first review`,
                                    }),
                              children: (0, K.jsxs)(o, {
                                color: `outline`,
                                size: `composerSm`,
                                onClick: () => {
                                  g(e);
                                },
                                children: [
                                  (0, K.jsx)(w, {
                                    "aria-hidden": !1,
                                    legacyIcon: R,
                                    asset16: i,
                                    legacyClassName: `icon-2xs`,
                                  }),
                                  (0, K.jsx)(l, {
                                    id: `settings.hooks.event.trust`,
                                    defaultMessage: `Trust`,
                                    description: `Button label to trust a hook`,
                                  }),
                                ],
                              }),
                            })
                          : null,
                        e.isManaged
                          ? (0, K.jsx)(_, {
                              tooltipContent: (0, K.jsx)(l, {
                                id: `settings.hooks.event.managedTooltip`,
                                defaultMessage: `Managed hooks are always on`,
                                description: `Tooltip shown for admin-managed hooks`,
                              }),
                              children: (0, K.jsx)(`span`, {
                                "aria-checked": `true`,
                                "aria-disabled": `true`,
                                "aria-label": I(e, n, v),
                                className: `inline-flex cursor-not-allowed rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
                                role: `switch`,
                                tabIndex: 0,
                                children: (0, K.jsx)(C, {
                                  "aria-hidden": `true`,
                                  ariaLabel: I(e, n, v),
                                  checked: !0,
                                  className: `pointer-events-none`,
                                  disabled: !0,
                                  onChange: B,
                                }),
                              }),
                            })
                          : (0, K.jsx)(_, {
                              tooltipContent: c
                                ? (0, K.jsx)(l, {
                                    id: `settings.hooks.event.disabledUntilTrustedTooltip`,
                                    defaultMessage: `Disabled until hook is trusted`,
                                    description: `Tooltip shown for review-needed hooks whose toggle cannot be enabled yet`,
                                  })
                                : null,
                              children: c
                                ? (0, K.jsx)(`span`, {
                                    "aria-checked": `false`,
                                    "aria-disabled": `true`,
                                    "aria-label": I(e, n, v),
                                    className: `inline-flex cursor-not-allowed rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
                                    role: `switch`,
                                    tabIndex: 0,
                                    children: x,
                                  })
                                : x,
                            }),
                      ],
                    }),
                  ],
                }),
                h
                  ? (0, K.jsx)(`div`, {
                      className: `ps-7`,
                      children: (0, K.jsx)(V, { hook: e }),
                    })
                  : null,
              ],
            },
            e.key,
          );
        }),
        (n[12] = y),
        (n[13] = u),
        (n[14] = v),
        (n[15] = d),
        (n[16] = m),
        (n[17] = g),
        (n[18] = p),
        (n[19] = h))
      : (h = n[19]),
      (T = e.map(h)),
      (n[0] = c),
      (n[1] = y),
      (n[2] = f),
      (n[3] = u),
      (n[4] = v),
      (n[5] = d),
      (n[6] = m),
      (n[7] = g),
      (n[8] = p),
      (n[9] = x),
      (n[10] = T),
      (n[11] = E));
  } else ((x = n[9]), (T = n[10]), (E = n[11]));
  let D;
  n[20] !== x || n[21] !== T
    ? ((D = (0, K.jsx)(`div`, { className: x, children: T })),
      (n[20] = x),
      (n[21] = T),
      (n[22] = D))
    : (D = n[22]);
  let O;
  return (
    n[23] !== E || n[24] !== D
      ? ((O = (0, K.jsx)(`div`, { className: E, children: D })),
        (n[23] = E),
        (n[24] = D),
        (n[25] = O))
      : (O = n[25]),
    O
  );
}
function B() {}
function V(e) {
  let t = (0, W.c)(38),
    { hook: n, source: i, variant: a } = e,
    o = a === void 0 ? `default` : a,
    s = h(),
    c = o === "default" && `mt-2 rounded-md border border-default`,
    u;
  t[0] === c
    ? (u = t[1])
    : ((u = r(`overflow-hidden text-sm`, c)), (t[0] = c), (t[1] = u));
  let d = o === "default" && `py-3`,
    f;
  t[2] === d
    ? (f = t[3])
    : ((f = r(`grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 px-3`, d)),
      (t[2] = d),
      (t[3] = f));
  let p;
  t[4] === i
    ? (p = t[5])
    : ((p =
        i == null
          ? null
          : (0, K.jsx)(H, {
              label: (0, K.jsx)(l, {
                id: `settings.hooks.event.source`,
                defaultMessage: `Source`,
                description: `Label for the project, plugin, or configuration that defines a hook`,
              }),
              children: i,
            })),
      (t[4] = i),
      (t[5] = p));
  let m;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, K.jsx)(l, {
        id: `settings.hooks.event.hookType`,
        defaultMessage: `Hook type`,
        description: `Label for the lifecycle event that triggers a hook, such as SessionStart or Stop`,
      })),
      (t[6] = m))
    : (m = t[6]);
  let g;
  t[7] !== n.eventName || t[8] !== s
    ? ((g = F(n.eventName, s)), (t[7] = n.eventName), (t[8] = s), (t[9] = g))
    : (g = t[9]);
  let _;
  t[10] === g
    ? (_ = t[11])
    : ((_ = (0, K.jsx)(H, { label: m, children: g })),
      (t[10] = g),
      (t[11] = _));
  let v;
  t[12] === n.handlerType
    ? (v = t[13])
    : ((v =
        n.handlerType === `prompt` || n.handlerType === `agent`
          ? (0, K.jsx)(H, {
              label: (0, K.jsx)(l, {
                id: `settings.hooks.event.handler`,
                defaultMessage: `Handler`,
                description: `Label for the handler type of a configured hook`,
              }),
              children: (0, K.jsx)(U, { handlerType: n.handlerType }),
            })
          : null),
      (t[12] = n.handlerType),
      (t[13] = v));
  let y;
  t[14] !== n.command || t[15] !== n.handlerType
    ? ((y =
        n.handlerType === `command`
          ? (0, K.jsx)(H, {
              label: (0, K.jsx)(l, {
                id: `settings.hooks.event.command`,
                defaultMessage: `Command`,
                description: `Label for the command executed by a hook`,
              }),
              children: (0, K.jsx)(`code`, {
                className: `block font-mono text-xs break-all whitespace-pre-wrap`,
                children: n.command,
              }),
            })
          : null),
      (t[14] = n.command),
      (t[15] = n.handlerType),
      (t[16] = y))
    : (y = t[16]);
  let b;
  t[17] !== n.handlerType || t[18] !== n.server || t[19] !== n.tool
    ? ((b =
        n.handlerType === `mcpTool`
          ? (0, K.jsxs)(K.Fragment, {
              children: [
                (0, K.jsx)(H, {
                  label: (0, K.jsx)(l, {
                    id: `settings.hooks.event.server`,
                    defaultMessage: `MCP server`,
                    description: `Label for the MCP server called by a hook`,
                  }),
                  children: (0, K.jsx)(`code`, {
                    className: `font-mono text-xs break-all`,
                    children: n.server,
                  }),
                }),
                (0, K.jsx)(H, {
                  label: (0, K.jsx)(l, {
                    id: `settings.hooks.event.tool`,
                    defaultMessage: `Tool`,
                    description: `Label for the MCP tool called by a hook`,
                  }),
                  children: (0, K.jsx)(`code`, {
                    className: `font-mono text-xs break-all`,
                    children: n.tool,
                  }),
                }),
              ],
            })
          : null),
      (t[17] = n.handlerType),
      (t[18] = n.server),
      (t[19] = n.tool),
      (t[20] = b))
    : (b = t[20]);
  let x;
  t[21] === n.matcher
    ? (x = t[22])
    : ((x =
        n.matcher == null
          ? null
          : (0, K.jsx)(H, {
              label: (0, K.jsx)(l, {
                id: `settings.hooks.event.matcher`,
                defaultMessage: `Matcher`,
                description: `Label for the matcher configured for a hook`,
              }),
              children: (0, K.jsx)(`code`, {
                className: `font-mono text-xs break-all`,
                children: n.matcher,
              }),
            })),
      (t[21] = n.matcher),
      (t[22] = x));
  let S;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, K.jsx)(l, {
        id: `settings.hooks.event.timeout`,
        defaultMessage: `Timeout`,
        description: `Label for a hook execution timeout`,
      })),
      (t[23] = S))
    : (S = t[23]);
  let C;
  t[24] === n.timeoutSec
    ? (C = t[25])
    : ((C = (0, K.jsx)(H, {
        label: S,
        children: (0, K.jsx)(O, {
          value: n.timeoutSec,
          style: `unit`,
          unit: `second`,
          unitDisplay: `narrow`,
        }),
      })),
      (t[24] = n.timeoutSec),
      (t[25] = C));
  let w;
  t[26] !== v ||
  t[27] !== y ||
  t[28] !== b ||
  t[29] !== x ||
  t[30] !== C ||
  t[31] !== f ||
  t[32] !== p ||
  t[33] !== _
    ? ((w = (0, K.jsxs)(`dl`, {
        className: f,
        children: [p, _, v, y, b, x, C],
      })),
      (t[26] = v),
      (t[27] = y),
      (t[28] = b),
      (t[29] = x),
      (t[30] = C),
      (t[31] = f),
      (t[32] = p),
      (t[33] = _),
      (t[34] = w))
    : (w = t[34]);
  let T;
  return (
    t[35] !== w || t[36] !== u
      ? ((T = (0, K.jsx)(`div`, { className: u, children: w })),
        (t[35] = w),
        (t[36] = u),
        (t[37] = T))
      : (T = t[37]),
    T
  );
}
function H(e) {
  let t = (0, W.c)(7),
    { label: n, children: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, K.jsx)(`dt`, { className: `text-secondary`, children: n })),
      (t[0] = n),
      (t[1] = i));
  let a;
  t[2] === r
    ? (a = t[3])
    : ((a = (0, K.jsx)(`dd`, {
        className: `min-w-0 text-default`,
        children: r,
      })),
      (t[2] = r),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, K.jsxs)(K.Fragment, { children: [i, a] })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function U(e) {
  let t = (0, W.c)(2),
    { handlerType: n } = e;
  switch (n) {
    case `prompt`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, K.jsx)(l, {
              id: `settings.hooks.event.promptHandler`,
              defaultMessage: `Prompt`,
              description: `Label for a prompt hook handler type`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `agent`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, K.jsx)(l, {
              id: `settings.hooks.event.agentHandler`,
              defaultMessage: `Agent`,
              description: `Label for an agent hook handler type`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
  }
}
var W, G, K, q;
function J() {
  return (J = e(() => {
    ((W = E()),
      p(),
      T(),
      g(),
      D(),
      (G = y()),
      u(),
      d(),
      m(),
      v(),
      x(),
      f(),
      k(),
      c(),
      L(),
      P(),
      N(),
      (K = b()),
      (q = n({
        openConfigFile: {
          id: `settings.hooks.event.openConfigFile`,
          defaultMessage: `Open config file`,
          description: `Button label for opening the config file that defines a hook`,
        },
      })));
  }))();
}
function Y(e) {
  let t = (0, X.c)(6),
    { source: n } = e;
  switch (n) {
    case `plugin`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(l, {
              id: `settings.hooks.source.plugin`,
              defaultMessage: `Plugin`,
              description: `Source label for plugin hooks`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `user`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(l, {
              id: `settings.hooks.source.userConfig`,
              defaultMessage: `User config`,
              description: `Source label for user hooks`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `admin`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(l, {
              id: `settings.hooks.source.adminConfig`,
              defaultMessage: `Admin config`,
              description: `Source label for admin-managed hooks`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `project`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(l, {
              id: `settings.hooks.source.projectConfig`,
              defaultMessage: `Project config`,
              description: `Source label for project hooks`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `sessionFlags`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(l, {
              id: `settings.hooks.source.sessionFlags`,
              defaultMessage: `Session flags`,
              description: `Source label for session flag hooks`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `unknown`: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(l, {
              id: `settings.hooks.source.unknown`,
              defaultMessage: `Unknown source`,
              description: `Source label for hooks with unknown provenance`,
            })),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
  }
}
var X, Z;
function Q() {
  return (Q = e(() => {
    ((X = E()), u(), (Z = b()));
  }))();
}
export { J as a, z as i, Q as n, V as r, Y as t };
//# sourceMappingURL=hooks-settings-source-label-9a3af527e780.js.map
