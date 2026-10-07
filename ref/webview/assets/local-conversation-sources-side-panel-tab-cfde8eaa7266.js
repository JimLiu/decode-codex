import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Cat as n,
  D$ as r,
  FIt as i,
  Fh as a,
  LE as o,
  Lw as s,
  MKt as c,
  Nin as l,
  Oin as u,
  P$ as d,
  Ph as f,
  RE as p,
  Rin as ee,
  Rw as m,
  Sat as h,
  ZRt as g,
  eln as _,
  f7t as v,
  m7t as te,
  nKt as y,
  sfn as b,
  tKt as x,
  y7t as ne,
} from "./app-shared-122c56612a72.js";
import {
  BO as S,
  DO as C,
  EO as w,
  JY as T,
  MO as E,
  NO as D,
  OLt as re,
  OO as O,
  VO as k,
  Xg as ie,
  YY as A,
  Yg as j,
  c$t as ae,
  eyn as M,
  kLt as N,
  kO as P,
  l$t as F,
  tyn as I,
  vk as L,
  yk as oe,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as R,
  r as z,
  t as se,
} from "./local-conversation-webmcp-tools-model-fb67ed40a1ae.js";
import {
  n as B,
  r as ce,
} from "./use-local-conversation-sources-e81002b5c2be.js";
import { n as le, t as V } from "./mcp-tool-item-content-3131ce5ea11d.js";
import { n as H, t as U } from "./tool-activity-disclosure-4fcbce75f8b3.js";
function W(e) {
  let t = (0, K.c)(6),
    { calls: n } = e,
    r,
    i;
  if (t[0] !== n) {
    let e = z(n);
    ((r = `flex flex-col gap-1`),
      (i = e.map(ue)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i));
  } else ((r = t[1]), (i = t[2]));
  let a;
  return (
    t[3] !== r || t[4] !== i
      ? ((a = (0, q.jsx)(`ul`, { className: r, children: i })),
        (t[3] = r),
        (t[4] = i),
        (t[5] = a))
      : (a = t[5]),
    a
  );
}
function ue(e) {
  let t = e.calls.filter(de);
  return (0, q.jsx)(
    `li`,
    {
      children: (0, q.jsx)(U, {
        icon: null,
        indentContent: !1,
        status: `completed`,
        summary: (0, q.jsx)(`span`, {
          className: `text-sm leading-5 text-secondary`,
          children: (0, q.jsx)(l, {
            id: `codex.localConversation.sources.panel.toolUseCount`,
            defaultMessage: `{name} {count, plural, one {once} other {# times}}`,
            description: `Completed tool activity label and number of uses of a source`,
            values: { count: e.calls.length, name: e.name },
          }),
        }),
        children:
          t.length === 0
            ? null
            : (0, q.jsx)(`ul`, {
                className: `flex flex-col gap-2`,
                children: t.map((t, n) =>
                  (0, q.jsxs)(
                    `li`,
                    {
                      className: `flex min-w-0 flex-col gap-2`,
                      children: [
                        t.kind !== `invokeTool` || t.inputJson == null
                          ? null
                          : (0, q.jsx)(f, {
                              codeContainerClassName: `max-h-48 overflow-auto`,
                              content: G(t.inputJson),
                              language: `json`,
                              showStickyRightContent: !1,
                              title: t.inputTruncated
                                ? (0, q.jsx)(l, {
                                    id: `codex.localConversation.webMcpTools.inputTruncated`,
                                    defaultMessage: `Input (truncated)`,
                                    description: `Title for truncated WebMCP tool input JSON`,
                                  })
                                : (0, q.jsx)(l, {
                                    id: `codex.localConversation.webMcpTools.input`,
                                    defaultMessage: `Input`,
                                    description: `Title for WebMCP tool input JSON`,
                                  }),
                            }),
                        t.outputJson == null
                          ? null
                          : (0, q.jsx)(f, {
                              codeContainerClassName: `max-h-48 overflow-auto`,
                              content: G(t.outputJson),
                              language: `json`,
                              showStickyRightContent: !1,
                              title: t.outputTruncated
                                ? (0, q.jsx)(l, {
                                    id: `codex.localConversation.webMcpTools.resultTruncated`,
                                    defaultMessage: `Result (truncated)`,
                                    description: `Title for truncated WebMCP tool result JSON`,
                                  })
                                : (0, q.jsx)(l, {
                                    id: `codex.localConversation.webMcpTools.result`,
                                    defaultMessage: `Result`,
                                    description: `Title for WebMCP tool result JSON`,
                                  }),
                            }),
                      ],
                    },
                    `${e.name}:${n}`,
                  ),
                ),
              }),
      }),
    },
    e.name,
  );
}
function de(e) {
  return (
    (e.kind === `invokeTool` && e.inputJson != null) || e.outputJson != null
  );
}
function G(e) {
  try {
    return JSON.stringify(JSON.parse(e), null, 2);
  } catch {
    return e;
  }
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = b()), u(), a(), H(), R(), (q = _()));
  }))();
}
function fe(e) {
  let t = (0, Z.c)(17),
    {
      conversationId: n,
      getImagePreviewSrc: r,
      hostId: i,
      onOpenFile: a,
      onOpenImage: o,
      onOpenMcpApp: s,
      renderSlots: c,
    } = e,
    l = ce(n, i),
    u;
  if (
    t[0] !== n ||
    t[1] !== r ||
    t[2] !== i ||
    t[3] !== a ||
    t[4] !== o ||
    t[5] !== s ||
    t[6] !== c ||
    t[7] !== l
  ) {
    let e;
    (t[9] !== n ||
    t[10] !== r ||
    t[11] !== i ||
    t[12] !== a ||
    t[13] !== o ||
    t[14] !== s ||
    t[15] !== l
      ? ((e = (0, Q.jsx)(pe, {
          ...l,
          conversationId: n,
          getImagePreviewSrc: r,
          hostId: i,
          onOpenFile: a,
          onOpenImage: o,
          onOpenMcpApp: s,
        })),
        (t[9] = n),
        (t[10] = r),
        (t[11] = i),
        (t[12] = a),
        (t[13] = o),
        (t[14] = s),
        (t[15] = l),
        (t[16] = e))
      : (e = t[16]),
      (u = c({ headerRows: [], content: e })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u));
  } else u = t[8];
  return u;
}
function pe(e) {
  let n = (0, Z.c)(54),
    {
      conversationId: a,
      externalSources: o,
      fileSources: c,
      getImagePreviewSrc: u,
      hostId: d,
      onOpenFile: f,
      onOpenImage: p,
      onOpenMcpApp: m,
      toolSources: h,
      webMcpCalls: g,
      webSearchSource: _,
    } = e,
    v = te(r),
    b = ee(),
    C = ne(ie),
    E;
  n[0] === b
    ? (E = n[1])
    : ((E = b.formatMessage({
        id: `codex.localConversation.sources.panel.listLabel`,
        defaultMessage: `Sources`,
        description: `Accessible label for the complete source list side panel`,
      })),
      (n[0] = b),
      (n[1] = E));
  let D = E,
    k,
    A,
    j,
    M,
    N,
    P;
  if (
    n[2] !== o ||
    n[3] !== c ||
    n[4] !== u ||
    n[5] !== f ||
    n[6] !== p ||
    n[7] !== v ||
    n[8] !== D ||
    n[9] !== C ||
    n[10] !== g
  ) {
    if (((P = new Map()), C))
      for (let e of g) {
        if (e.sourceHostname == null) continue;
        let t = P.get(e.sourceHostname);
        t == null ? P.set(e.sourceHostname, [e]) : t.push(e);
      }
    if (
      ((A = T.SourcesSidePanel),
      (k = T.SourcesSidePanelList),
      (j = D),
      n[17] !== c || n[18] !== u || n[19] !== f || n[20] !== p)
    ) {
      let e;
      (n[22] !== u || n[23] !== f || n[24] !== p
        ? ((e = (e) => {
            let t = e.fsPath || e.path || e.label,
              n = u?.(t) ?? null,
              r;
            return (
              n != null && p != null
                ? (r = () => p(e, n))
                : f != null && (r = () => f(e)),
              (0, Q.jsx)(
                T.SourceDetails,
                {
                  icon: (0, Q.jsx)(S, {
                    getImagePreviewSrc: u,
                    iconClassName: `icon-sm`,
                    imageClassName: `size-[18px] rounded-[3px] border border-default`,
                    path: t,
                  }),
                  label: e.label,
                  meta: t,
                  onOpen: r,
                  children: (0, Q.jsx)(l, {
                    id: `codex.localConversation.sources.panel.fileAttached`,
                    defaultMessage: `Attached to the conversation`,
                    description: `Explanation of how a file source was used`,
                  }),
                },
                i(e),
              )
            );
          }),
          (n[22] = u),
          (n[23] = f),
          (n[24] = p),
          (n[25] = e))
        : (e = n[25]),
        (M = c.map(e)),
        (n[17] = c),
        (n[18] = u),
        (n[19] = f),
        (n[20] = p),
        (n[21] = M));
    } else M = n[21];
    ((N = o.map((e) => {
      let t = se(e.url),
        n = t == null || e.title !== t ? [] : (P.get(t) ?? []);
      t != null && e.title === t && P.delete(t);
      let r;
      return (
        e.activities.includes(`provided`) ||
          (r = e.provider == null ? e.url : `${e.provider.name} · ${e.url}`),
        (0, Q.jsxs)(
          T.SourceDetails,
          {
            icon: (0, Q.jsx)(w, { resource: e }),
            label: e.title,
            meta: r,
            onOpen: (t) => {
              oe(v, e) ||
                I({ event: t, href: e.url, initiator: e.openInitiator });
            },
            children: [
              (0, Q.jsx)(`ul`, {
                className: `flex flex-col gap-1`,
                children: e.activities.map(Y),
              }),
              n.length === 0 ? null : (0, Q.jsx)(W, { calls: n }),
            ],
          },
          e.key,
        )
      );
    })),
      (n[2] = o),
      (n[3] = c),
      (n[4] = u),
      (n[5] = f),
      (n[6] = p),
      (n[7] = v),
      (n[8] = D),
      (n[9] = C),
      (n[10] = g),
      (n[11] = k),
      (n[12] = A),
      (n[13] = j),
      (n[14] = M),
      (n[15] = N),
      (n[16] = P));
  } else
    ((k = n[11]),
      (A = n[12]),
      (j = n[13]),
      (M = n[14]),
      (N = n[15]),
      (P = n[16]));
  let F;
  n[26] === P
    ? (F = n[27])
    : ((F = Array.from(P, ge)), (n[26] = P), (n[27] = F));
  let L;
  if (n[28] !== a || n[29] !== d || n[30] !== m || n[31] !== v || n[32] !== h) {
    let e;
    (n[34] !== a || n[35] !== d || n[36] !== m || n[37] !== v
      ? ((e = (e) => {
          let n = ve(e),
            r = e.mcpAppId;
          return (0, Q.jsx)(
            T.SourceDetails,
            {
              icon: (0, Q.jsx)(re, {
                alt: ``,
                className: `icon-sm shrink-0 object-contain`,
                fallback: (0, Q.jsx)(ae, { className: `icon-sm shrink-0` }),
                knownAppId: O(e),
                logoDarkUrl: e.logoUrlDark,
                logoUrl: e.logoUrl,
              }),
              label: n,
              onOpen: r == null || m == null ? void 0 : () => m(r),
              children: (0, Q.jsx)(`ul`, {
                className: `flex flex-col gap-1`,
                children: e.activities.flatMap((n) => {
                  if (n.calls.length === 0) return [];
                  let r = (0, Q.jsx)(`span`, {
                      className: `text-sm leading-5 text-secondary`,
                      children: (0, Q.jsx)(l, {
                        id: `codex.localConversation.sources.panel.toolUseCount`,
                        defaultMessage: `{name} {count, plural, one {once} other {# times}}`,
                        description: `Completed tool activity label and number of uses of a source`,
                        values: { count: n.calls.length, name: n.label },
                      }),
                    }),
                    i = () => {
                      t(v, x, {
                        sectionType:
                          y.CODEX_SOURCES_SECTION_TYPE_MCP_TOOL_CALLS,
                        appName: e.trustedAnalyticsAppName,
                        itemCount: n.calls.length,
                      });
                    };
                  return n.calls.length === 1
                    ? n.calls.map((e) =>
                        (0, Q.jsx)(
                          `li`,
                          {
                            children: (0, Q.jsx)(X, {
                              conversationId: a,
                              hostId: d,
                              item: e,
                              onExpand: i,
                              summary: r,
                            }),
                          },
                          e.callId,
                        ),
                      )
                    : [
                        (0, Q.jsx)(
                          `li`,
                          {
                            children: (0, Q.jsx)(U, {
                              icon: null,
                              indentContent: !1,
                              onExpand: i,
                              status: `completed`,
                              summary: r,
                              children: (0, Q.jsx)(`ul`, {
                                className: `flex flex-col gap-1`,
                                children: n.calls.map((e) =>
                                  (0, Q.jsx)(
                                    `li`,
                                    {
                                      children: (0, Q.jsx)(X, {
                                        conversationId: a,
                                        expandedContentOnly: !0,
                                        hostId: d,
                                        item: e,
                                      }),
                                    },
                                    e.callId,
                                  ),
                                ),
                              }),
                            }),
                          },
                          n.label,
                        ),
                      ];
                }),
              }),
            },
            e.id,
          );
        }),
        (n[34] = a),
        (n[35] = d),
        (n[36] = m),
        (n[37] = v),
        (n[38] = e))
      : (e = n[38]),
      (L = h.map(e)),
      (n[28] = a),
      (n[29] = d),
      (n[30] = m),
      (n[31] = v),
      (n[32] = h),
      (n[33] = L));
  } else L = n[33];
  let R;
  n[39] !== b || n[40] !== v || n[41] !== _
    ? ((R =
        _ == null
          ? null
          : (0, Q.jsx)(T.SourceDetails, {
              icon: (0, Q.jsx)(s, {
                "aria-hidden": !0,
                className: `icon-sm shrink-0`,
              }),
              label: b.formatMessage({
                id: `codex.localConversation.sources.webSearch`,
                defaultMessage: `Web search`,
                description: `Label for web search in the thread summary side panel sources section`,
              }),
              children: (0, Q.jsxs)(`ul`, {
                className: `flex flex-col gap-1`,
                children: [
                  _.queryCount > 0
                    ? (0, Q.jsx)(`li`, {
                        children: (0, Q.jsx)(U, {
                          icon: null,
                          indentContent: !1,
                          onExpand: () => {
                            t(v, x, {
                              sectionType:
                                y.CODEX_SOURCES_SECTION_TYPE_WEB_SEARCHES,
                              itemCount: _.queryCount,
                            });
                          },
                          status: `completed`,
                          summary: (0, Q.jsx)(l, {
                            id: `codex.localConversation.sources.panel.webSearchCount`,
                            defaultMessage: `{count, plural, one {Searched once} other {Searched # times}}`,
                            description: `Summary of how many web search queries were sent`,
                            values: { count: _.queryCount },
                          }),
                          children:
                            _.queries.length === 0
                              ? null
                              : (0, Q.jsx)(`ul`, {
                                  className: `flex flex-col gap-1`,
                                  children: _.queries.map(he),
                                }),
                        }),
                      })
                    : null,
                  _.viewedLinks.length > 0
                    ? (0, Q.jsx)(`li`, {
                        children: (0, Q.jsx)(U, {
                          icon: null,
                          indentContent: !1,
                          onExpand: () => {
                            t(v, x, {
                              sectionType:
                                y.CODEX_SOURCES_SECTION_TYPE_WEB_PAGES,
                              itemCount: _.viewedLinks.length,
                            });
                          },
                          status: `completed`,
                          summary: (0, Q.jsx)(l, {
                            id: `codex.localConversation.sources.panel.webPageCount`,
                            defaultMessage: `{count, plural, one {Opened one page} other {Opened # pages}}`,
                            description: `Summary of how many web pages were opened`,
                            values: { count: _.viewedLinks.length },
                          }),
                          children: (0, Q.jsx)(`ul`, {
                            className: `flex flex-col gap-1.5`,
                            children: _.viewedLinks.map(me),
                          }),
                        }),
                      })
                    : null,
                ],
              }),
            })),
      (n[39] = b),
      (n[40] = v),
      (n[41] = _),
      (n[42] = R))
    : (R = n[42]);
  let z;
  n[43] !== k ||
  n[44] !== j ||
  n[45] !== M ||
  n[46] !== N ||
  n[47] !== F ||
  n[48] !== L ||
  n[49] !== R
    ? ((z = (0, Q.jsxs)(k, { label: j, children: [M, N, F, L, R] })),
      (n[43] = k),
      (n[44] = j),
      (n[45] = M),
      (n[46] = N),
      (n[47] = F),
      (n[48] = L),
      (n[49] = R),
      (n[50] = z))
    : (z = n[50]);
  let B;
  return (
    n[51] !== A || n[52] !== z
      ? ((B = (0, Q.jsx)(A, { children: z })),
        (n[51] = A),
        (n[52] = z),
        (n[53] = B))
      : (B = n[53]),
    B
  );
}
function me(e) {
  return (0, Q.jsx)(
    `li`,
    {
      children: (0, Q.jsxs)(`button`, {
        className: `flex min-w-0 cursor-interaction items-center gap-1.5 rounded-sm text-start text-info hover:underline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring`,
        title: e.url,
        type: `button`,
        onClick: (t) => {
          I({
            event: t,
            href: e.url,
            initiator: `browser_use`,
            source: `browser_use`,
          });
        },
        children: [
          (0, Q.jsx)(o, { className: `shrink-0`, asset: n }),
          (0, Q.jsx)(`span`, { className: `truncate`, children: e.label }),
        ],
      }),
    },
    e.url,
  );
}
function he(e) {
  return (0, Q.jsx)(`li`, { className: `break-words`, children: e }, e);
}
function ge(e) {
  let [t, n] = e;
  return (0, Q.jsx)(
    T.SourceDetails,
    {
      icon: (0, Q.jsx)(E, {
        className: `icon-sm shrink-0`,
        href: `https://${t}`,
      }),
      label: t,
      children: (0, Q.jsx)(W, { calls: n }),
    },
    t,
  );
}
function Y(e) {
  return (0, Q.jsx)(`li`, { children: (0, Q.jsx)(_e, { activity: e }) }, e);
}
function X(e) {
  let t = (0, Z.c)(7),
    {
      conversationId: n,
      expandedContentOnly: r,
      hostId: i,
      item: a,
      onExpand: o,
      summary: s,
    } = e,
    c = r !== void 0 && r,
    l;
  return (
    t[0] !== n ||
    t[1] !== c ||
    t[2] !== i ||
    t[3] !== a ||
    t[4] !== o ||
    t[5] !== s
      ? ((l = (0, Q.jsx)(V, {
          conversationId: n,
          expandedContentOnly: c,
          hideTextBlocksWithStructuredContent: !0,
          hostId: i,
          item: a,
          loadRemoteLogos: !1,
          onExpand: o,
          renderMcpApps: !1,
          summary: s,
          summaryIcon: null,
        })),
        (t[0] = n),
        (t[1] = c),
        (t[2] = i),
        (t[3] = a),
        (t[4] = o),
        (t[5] = s),
        (t[6] = l))
      : (l = t[6]),
    l
  );
}
function _e(e) {
  let t = (0, Z.c)(4),
    { activity: n } = e;
  switch (n) {
    case `provided`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(l, {
              id: `codex.localConversation.sources.panel.activity.provided`,
              defaultMessage: `Provided in the conversation`,
              description: `Source activity label for a resource provided by the user`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `read`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(l, {
              id: `codex.localConversation.sources.panel.activity.read`,
              defaultMessage: `Read during the chat`,
              description: `Source activity label for a resource read during the task`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `created`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(l, {
              id: `codex.localConversation.sources.panel.activity.created`,
              defaultMessage: `Created during the chat`,
              description: `Source activity label for a resource created during the task`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `updated`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(l, {
              id: `codex.localConversation.sources.panel.activity.updated`,
              defaultMessage: `Updated during the chat`,
              description: `Source activity label for a resource updated during the task`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
  }
}
function ve(e) {
  return e.name.trim() || e.pluginDisplayNames.join(`, `);
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = b()),
      c(),
      h(),
      v(),
      u(),
      k(),
      j(),
      N(),
      M(),
      D(),
      p(),
      F(),
      m(),
      le(),
      H(),
      L(),
      g(),
      d(),
      C(),
      P(),
      J(),
      R(),
      A(),
      B(),
      (Q = _()));
  }))();
}
$();
export { fe as LocalConversationSourcesSidePanelTab };
//# sourceMappingURL=local-conversation-sources-side-panel-tab-cfde8eaa7266.js.map
