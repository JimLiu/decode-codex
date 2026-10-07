import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  Fh as n,
  GJt as r,
  GS as i,
  H7 as a,
  IE as o,
  Iet as s,
  K$ as c,
  K9 as l,
  KJt as u,
  KS as d,
  L$ as f,
  ME as p,
  Nin as m,
  Oin as h,
  PE as g,
  Ph as _,
  Rin as v,
  Sin as y,
  T8 as b,
  U$ as x,
  US as S,
  Y5t as C,
  YS as w,
  ZS as T,
  _7t as ee,
  cC as te,
  cfn as E,
  dDt as D,
  dYt as O,
  eC as ne,
  eln as k,
  f7t as A,
  i7t as re,
  ikt as j,
  m7t as M,
  mkt as N,
  nv as P,
  oC as F,
  pC as I,
  pDt as L,
  sfn as R,
  tC as ie,
  tv as z,
  uYt as B,
  vtt as V,
  y7t as H,
} from "./app-shared-122c56612a72.js";
import {
  $d as U,
  Ju as W,
  OLt as G,
  Q7 as K,
  XFt as q,
  YFt as ae,
  ao as J,
  bHt as oe,
  dO as Y,
  ef as X,
  io as Z,
  kLt as se,
  qu as ce,
  t9 as le,
  uO as ue,
  xHt as de,
} from "./app-initial-69cd8dbddec5.js";
import { n as fe, t as pe } from "./home-suggestion-list-1430a2a96a06.js";
import { i as me, n as he, r as ge } from "./surface-741f49179d52.js";
import { n as _e, t as ve } from "./card-tile-51d14c645725.js";
import { n as ye, r as be } from "./detail-page-735dfc7cca0c.js";
import { n as xe, t as Se } from "./detail-section-state-29c2010a2f69.js";
import { i as Ce, o as we, t as Te } from "./apps-query-c58684db6f80.js";
import {
  a as Ee,
  i as De,
  n as Oe,
  o as ke,
  r as Ae,
  t as je,
} from "./workspace-agent-detail-query-681e725e96bc.js";
import { n as Me, t as Ne } from "./section-a6b923b8e253.js";
import { n as Pe, t as Fe } from "./workspace-agent-icon-aeb2c0f118ea.js";
import { n as Ie, t as Le } from "./read-error-4f7c435c8492.js";
import { n as Re, t as ze } from "./agent-menu-f28f3c42172d.js";
function Be(e) {
  let n = (0, qe.c)(40),
    { agentId: r, canViewConfig: a, version: o } = e,
    c = We(o),
    l = a && c.length > 1,
    [u, f] = (0, Je.useState)(null),
    [h, g] = (0, Je.useState)(null),
    _ = (a ? c.find((e) => Ge(e) === u) : void 0) ?? c[0],
    {
      data: v,
      error: y,
      isFetching: x,
      isPending: C,
      refetch: w,
    } = ee(ke, { agentId: r, channel: _ }),
    E,
    D;
  if (
    n[0] !== v ||
    n[1] !== y ||
    n[2] !== x ||
    n[3] !== C ||
    n[4] !== w ||
    n[5] !== h ||
    n[6] !== g
  ) {
    let e = v?.nodes.find((e) => e.id === v.root_node_id),
      r = Ke(e?.children ?? v?.nodes ?? []);
    if (
      ((D =
        y == null
          ? r.find((e) => {
              let { node: t } = e;
              return t.id === h;
            })
          : void 0),
      C && v == null)
    ) {
      let e;
      (n[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(`div`, {
            className: `flex items-center justify-center py-8`,
            children: (0, Q.jsx)(t, {}),
          })),
          (n[9] = e))
        : (e = n[9]),
        (E = e));
    } else if (y != null) {
      let e;
      n[10] === w
        ? (e = n[11])
        : ((e = () => void w()), (n[10] = w), (n[11] = e));
      let t;
      n[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Q.jsx)(m, {
            id: `workspaceAgents.detail.memory.readError`,
            defaultMessage: `Could not load memory files`,
            description: `Error shown when a Workspace Agent memory file list cannot load`,
          })),
          (n[12] = t))
        : (t = n[12]);
      let r;
      (n[13] !== x || n[14] !== e
        ? ((r = (0, Q.jsx)(Le, { loading: x, onRetry: e, children: t })),
          (n[13] = x),
          (n[14] = e),
          (n[15] = r))
        : (r = n[15]),
        (E = r));
    } else if (r.length === 0) {
      let e;
      (n[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(z, {
            icon: (0, Q.jsx)(b, {}),
            title: (0, Q.jsx)(m, {
              id: `workspaceAgents.detail.memory.emptyTitle`,
              defaultMessage: `No memory yet`,
              description: `Title shown when a Workspace Agent has no saved memory`,
            }),
            description: (0, Q.jsx)(m, {
              id: `workspaceAgents.detail.memory.emptyDescription`,
              defaultMessage: `When this agent saves notes and files, they will show up here.`,
              description: `Description shown when a Workspace Agent has no saved memory`,
            }),
          })),
          (n[16] = e))
        : (e = n[16]),
        (E = e));
    } else {
      let e;
      (n[17] !== h || n[18] !== g
        ? ((e = (e) =>
            (0, Q.jsx)(
              K,
              {
                density: `compact`,
                icon: (0, Q.jsx)(s, { className: `text-secondary` }),
                isSelected: e.node.id === h,
                title: e.displayPath,
                onSelect: () => g(e.node.id),
              },
              e.node.id,
            )),
          (n[17] = h),
          (n[18] = g),
          (n[19] = e))
        : (e = n[19]),
        (E = (0, Q.jsx)(`div`, {
          className: `flex flex-col`,
          children: r.map(e),
        })));
    }
    ((n[0] = v),
      (n[1] = y),
      (n[2] = x),
      (n[3] = C),
      (n[4] = w),
      (n[5] = h),
      (n[6] = g),
      (n[7] = E),
      (n[8] = D));
  } else ((E = n[7]), (D = n[8]));
  let O = l
      ? (0, Q.jsx)(F, {
          align: `start`,
          contentWidth: `xs`,
          triggerButton: (0, Q.jsx)(p, {
            color: `outline`,
            size: `toolbar`,
            children: (0, Q.jsx)(He, { channel: _ }),
          }),
          children: c.map((e) =>
            (0, Q.jsx)(
              te.Item,
              {
                onSelect: () => {
                  (f(Ge(e)), g(null));
                },
                children: (0, Q.jsx)(He, { channel: e }),
              },
              Ge(e),
            ),
          ),
        })
      : null,
    k = D != null,
    A;
  n[20] === g
    ? (A = n[21])
    : ((A = (e) => {
        e || g(null);
      }),
      (n[20] = g),
      (n[21] = A));
  let re = D?.node.name,
    j;
  n[22] === re
    ? (j = n[23])
    : ((j = (0, Q.jsx)(d, {
        children: (0, Q.jsx)(i, { title: (0, Q.jsx)(ne, { children: re }) }),
      })),
      (n[22] = re),
      (n[23] = j));
  let M;
  n[24] !== r || n[25] !== D
    ? ((M = D == null ? null : (0, Q.jsx)(Ve, { agentId: r, node: D.node })),
      (n[24] = r),
      (n[25] = D),
      (n[26] = M))
    : (M = n[26]);
  let N;
  n[27] === M
    ? (N = n[28])
    : ((N = (0, Q.jsx)(d, {
        className: `min-h-0 flex-1 overflow-y-auto`,
        children: M,
      })),
      (n[27] = M),
      (n[28] = N));
  let P;
  n[29] !== j || n[30] !== N
    ? ((P = (0, Q.jsxs)(S, { size: `tall`, children: [j, N] })),
      (n[29] = j),
      (n[30] = N),
      (n[31] = P))
    : (P = n[31]);
  let I;
  n[32] !== k || n[33] !== A || n[34] !== P
    ? ((I = (0, Q.jsx)(T, {
        open: k,
        size: `wide`,
        onOpenChange: A,
        children: P,
      })),
      (n[32] = k),
      (n[33] = A),
      (n[34] = P),
      (n[35] = I))
    : (I = n[35]);
  let L;
  return (
    n[36] !== E || n[37] !== I || n[38] !== O
      ? ((L = (0, Q.jsxs)(`div`, {
          className: `flex min-h-0 flex-col gap-2`,
          children: [O, E, I],
        })),
        (n[36] = E),
        (n[37] = I),
        (n[38] = O),
        (n[39] = L))
      : (L = n[39]),
    L
  );
}
function Ve(e) {
  let n = (0, qe.c)(25),
    { agentId: i, node: a } = e,
    o = M(r),
    s = H(J),
    c = a.file_id,
    l = a.mime_type ?? null,
    u = a.size_bytes ?? null,
    d;
  n[0] !== i ||
  n[1] !== c ||
  n[2] !== a.name ||
  n[3] !== a.updated_at ||
  n[4] !== l ||
  n[5] !== u
    ? ((d = {
        agentId: i,
        fileId: c,
        fileName: a.name,
        mimeType: l,
        sizeBytes: u,
        updatedAt: a.updated_at,
      }),
      (n[0] = i),
      (n[1] = c),
      (n[2] = a.name),
      (n[3] = a.updated_at),
      (n[4] = l),
      (n[5] = u),
      (n[6] = d))
    : (d = n[6]);
  let { data: f, error: p, isPending: h, refetch: g } = ee(Ee, d);
  if (c == null) {
    let e;
    return (
      n[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(Ue, {})), (n[7] = e))
        : (e = n[7]),
      e
    );
  }
  if (h) {
    let e;
    return (
      n[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(`div`, {
            className: `flex h-full items-center justify-center`,
            children: (0, Q.jsx)(t, {}),
          })),
          (n[8] = e))
        : (e = n[8]),
      e
    );
  }
  if (p != null || f == null) {
    let e;
    return (
      n[9] === g
        ? (e = n[10])
        : ((e = (0, Q.jsx)(Ue, { onRetry: () => void g() })),
          (n[9] = g),
          (n[10] = e)),
      e
    );
  }
  if (f.kind === `unsupported`) {
    let e;
    return (
      n[11] === f.reason
        ? (e = n[12])
        : ((e = (0, Q.jsx)(U, {
            align: `start`,
            children:
              f.reason === `too-large`
                ? (0, Q.jsx)(m, {
                    id: `workspaceAgents.detail.memory.fileTooLarge`,
                    defaultMessage: `This file is too large to preview`,
                    description: `State shown when a Workspace Agent memory file exceeds the preview size limit`,
                  })
                : (0, Q.jsx)(m, {
                    id: `workspaceAgents.detail.memory.fileUnsupported`,
                    defaultMessage: `This file type can't be previewed`,
                    description: `State shown when a Workspace Agent memory file is not a text file`,
                  }),
          })),
          (n[11] = f.reason),
          (n[12] = e)),
      e
    );
  }
  if (f.content.length === 0) {
    let e;
    return (
      n[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(U, {
            align: `start`,
            children: (0, Q.jsx)(m, {
              id: `workspaceAgents.detail.memory.fileEmpty`,
              defaultMessage: `This file is empty`,
              description: `Empty state for a file in Workspace Agent memory`,
            }),
          })),
          (n[13] = e))
        : (e = n[13]),
      e
    );
  }
  let v;
  n[14] === f.truncated
    ? (v = n[15])
    : ((v = f.truncated
        ? (0, Q.jsx)(`div`, {
            className: `pb-3 text-xs text-tertiary`,
            children: (0, Q.jsx)(m, {
              id: `workspaceAgents.detail.memory.fileTruncated`,
              defaultMessage: `This preview is truncated`,
              description: `State shown when a Workspace Agent memory file preview reaches its size limit`,
            }),
          })
        : null),
      (n[14] = f.truncated),
      (n[15] = v));
  let y;
  n[16] !== f.content ||
  n[17] !== a.mime_type ||
  n[18] !== a.name ||
  n[19] !== o ||
  n[20] !== s
    ? ((y =
        a.mime_type === `text/markdown` || a.name.toLowerCase().endsWith(`.md`)
          ? (0, Q.jsx)(he, {
              background: `normal`,
              overflow: `auto`,
              children: (0, Q.jsx)(ge, { markdown: f.content }),
            })
          : (0, Q.jsx)(_, {
              content: f.content,
              language: `text`,
              shouldWrapCode: s,
              onToggleWrapCode: () => o.set(J, !s),
            })),
      (n[16] = f.content),
      (n[17] = a.mime_type),
      (n[18] = a.name),
      (n[19] = o),
      (n[20] = s),
      (n[21] = y))
    : (y = n[21]);
  let b;
  return (
    n[22] !== v || n[23] !== y
      ? ((b = (0, Q.jsxs)(Q.Fragment, { children: [v, y] })),
        (n[22] = v),
        (n[23] = y),
        (n[24] = b))
      : (b = n[24]),
    b
  );
}
function He(e) {
  let t = (0, qe.c)(4),
    { channel: n } = e;
  switch (n.type) {
    case `chatgpt`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(m, {
              id: `workspaceAgents.detail.memory.chatGpt`,
              defaultMessage: `ChatGPT`,
              description: `Name of the private ChatGPT memory channel for a Workspace Agent`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `api`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(m, {
              id: `workspaceAgents.detail.memory.api`,
              defaultMessage: `API`,
              description: `Name of the API memory channel for a Workspace Agent`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `slack`: {
      let e = n.channelName ?? n.channelId,
        r;
      return (
        t[2] === e
          ? (r = t[3])
          : ((r = (0, Q.jsx)(Q.Fragment, { children: e })),
            (t[2] = e),
            (t[3] = r)),
        r
      );
    }
  }
}
function Ue(e) {
  let t = (0, qe.c)(3),
    { onRetry: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, Q.jsx)(m, {
        id: `workspaceAgents.detail.memory.fileError`,
        defaultMessage: `Could not read this memory file`,
        description: `Error shown when a Workspace Agent memory file cannot load`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  return (
    t[1] === n
      ? (i = t[2])
      : ((i = (0, Q.jsx)(Le, { onRetry: n, children: r })),
        (t[1] = n),
        (t[2] = i)),
    i
  );
}
function We(e) {
  let t = e.config?.deployments,
    n = t?.api?.some((e) => e.pending_deletion !== !0),
    r = (t?.slack ?? []).flatMap((e) => {
      let t = e.slack_trigger.params,
        n = t?.channel_id,
        r = t?.channel_name,
        i = e.slack_trigger.link.id;
      return e.pending_deletion === !0 ||
        e.slack_trigger.enabled === !1 ||
        typeof n != `string` ||
        n.length === 0 ||
        i.length === 0
        ? []
        : [
            {
              type: `slack`,
              channelId: n,
              channelName: typeof r == `string` ? r : null,
              linkId: i,
            },
          ];
    });
  return [{ type: `chatgpt` }, ...(n ? [{ type: `api` }] : []), ...r];
}
function Ge(e) {
  switch (e.type) {
    case `chatgpt`:
    case `api`:
      return e.type;
    case `slack`:
      return `${e.type}:${e.linkId}:${e.channelId}`;
  }
}
function Ke(e, t = []) {
  let n = [];
  for (let r of e) {
    let e = [...t, r.name];
    if (r.kind === `file`) {
      n.push({ displayPath: e.join(`/`), node: r });
      continue;
    }
    n.push(...Ke(r.children ?? [], e));
  }
  return n;
}
var qe, Je, Q;
function Ye() {
  return (Ye = e(() => {
    ((qe = R()),
      A(),
      (Je = E()),
      h(),
      g(),
      n(),
      P(),
      ie(),
      w(),
      I(),
      V(),
      X(),
      le(),
      o(),
      Z(),
      me(),
      u(),
      Ie(),
      je(),
      (Q = k()));
  }))();
}
function Xe(e) {
  let t = (0, ut.c)(82),
    { composer: n, agentId: r, onStarterPromptSelect: i } = e,
    a = v(),
    o = re(),
    { data: s } = ee(De, r),
    [c, u] = (0, dt.useState)(!1),
    d = s?.latest_published_version,
    h = s?.agent,
    g;
  t[0] === d?.config?.tools.connectors
    ? (g = t[1])
    : ((g = d?.config?.tools.connectors ?? []),
      (t[0] = d?.config?.tools.connectors),
      (t[1] = g));
  let _ = g,
    y = d?.config?.persistent_folder === `per_user`,
    b;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = {
        id: `activity`,
        label: (0, $.jsx)(m, {
          id: `workspaceAgents.detail.tabs.activity`,
          defaultMessage: `Activity`,
          description: `Tab on a Workspace Agent page that lists its recent activity`,
        }),
      }),
      (t[2] = b))
    : (b = t[2]);
  let S;
  t[3] === _.length
    ? (S = t[4])
    : ((S =
        _.length === 0
          ? []
          : [
              {
                id: `apps`,
                label: (0, $.jsx)(m, {
                  id: `workspaceAgents.detail.tabs.apps`,
                  defaultMessage: `Apps`,
                  description: `Tab on a Workspace Agent page that lists its connected apps`,
                }),
              },
            ]),
      (t[3] = _.length),
      (t[4] = S));
  let C;
  t[5] === y
    ? (C = t[6])
    : ((C = y
        ? [
            {
              id: `memory`,
              label: (0, $.jsx)(m, {
                id: `workspaceAgents.detail.tabs.memory`,
                defaultMessage: `Memory`,
                description: `Tab on a Workspace Agent page that lists files saved in its memory`,
              }),
            },
          ]
        : []),
      (t[5] = y),
      (t[6] = C));
  let w;
  t[7] !== S || t[8] !== C
    ? ((w = [b, ...S, ...C]), (t[7] = S), (t[8] = C), (t[9] = w))
    : (w = t[9]);
  let T = w,
    [te, E] = (0, dt.useState)(`activity`),
    D;
  t[10] !== te || t[11] !== T
    ? ((D = T.some((e) => {
        let { id: t } = e;
        return t === te;
      })
        ? te
        : `activity`),
      (t[10] = te),
      (t[11] = T),
      (t[12] = D))
    : (D = t[12]);
  let O = D,
    ne = h?.viewer_capability,
    k = ne === `hermes_write` || ne === `hermes_admin`,
    A = ne === `hermes_read_config`,
    j;
  t[13] !== r || t[14] !== d?.name
    ? ((j = d?.name.trim() || r), (t[13] = r), (t[14] = d?.name), (t[15] = j))
    : (j = t[15]);
  let M = j,
    N;
  t[16] !== r || t[17] !== k || t[18] !== A || t[19] !== d
    ? ((N =
        d == null
          ? (0, $.jsx)(ct, {})
          : (0, $.jsx)(Be, { agentId: r, canViewConfig: k || A, version: d })),
      (t[16] = r),
      (t[17] = k),
      (t[18] = A),
      (t[19] = d),
      (t[20] = N))
    : (N = t[20]);
  let P = N;
  if (O === `activity`) {
    let e;
    (t[21] === r
      ? (e = t[22])
      : ((e = (0, $.jsx)(Ze, { agentId: r })), (t[21] = r), (t[22] = e)),
      (P = e));
  } else if (O === `apps`) {
    let e;
    (t[23] === _
      ? (e = t[24])
      : ((e = (0, $.jsx)(nt, { connectors: _ })), (t[23] = _), (t[24] = e)),
      (P = e));
  }
  let F;
  t[25] === r
    ? (F = t[26])
    : ((F = (0, $.jsx)(Ne, { agentId: r }, r)), (t[25] = r), (t[26] = F));
  let I;
  t[27] !== r || t[28] !== k || t[29] !== A || t[30] !== o
    ? ((I =
        k || A
          ? (0, $.jsx)(p, {
              color: `ghost`,
              size: `toolbar`,
              onClick: () => {
                o(x(r));
              },
              children: k
                ? (0, $.jsx)(m, {
                    id: `workspaceAgents.detail.edit`,
                    defaultMessage: `Edit agent`,
                    description: `Button that opens a Workspace Agent in the native draft editor`,
                  })
                : (0, $.jsx)(m, {
                    id: `workspaceAgents.detail.view`,
                    defaultMessage: `View agent`,
                    description: `Button that opens an agent's configuration in the native read-only editor`,
                  }),
            })
          : null),
      (t[27] = r),
      (t[28] = k),
      (t[29] = A),
      (t[30] = o),
      (t[31] = I))
    : (I = t[31]);
  let L;
  t[32] !== r || t[33] !== M || t[34] !== o || t[35] !== d
    ? ((L =
        d == null
          ? null
          : (0, $.jsx)(ze, {
              agent: { id: r, name: M, icon: d.icon },
              isPublished: !0,
              onPinError: u,
              onDeleted: () => {
                o(f, { replace: !0 });
              },
            })),
      (t[32] = r),
      (t[33] = M),
      (t[34] = o),
      (t[35] = d),
      (t[36] = L))
    : (L = t[36]);
  let R;
  t[37] !== I || t[38] !== L || t[39] !== F
    ? ((R = (0, $.jsx)(oe.HeaderAction, {
        actionId: `workspace-agent-actions`,
        align: `end`,
        order: 80,
        children: (0, $.jsxs)($.Fragment, { children: [F, I, L] }),
      })),
      (t[37] = I),
      (t[38] = L),
      (t[39] = F),
      (t[40] = R))
    : (R = t[40]);
  let ie = d?.icon,
    z;
  t[41] === ie
    ? (z = t[42])
    : ((z = (0, $.jsx)(Fe, { icon: ie, size: 48 })), (t[41] = ie), (t[42] = z));
  let B;
  t[43] === h?.is_private_to_creator
    ? (B = t[44])
    : ((B =
        h?.is_private_to_creator === !0
          ? (0, $.jsx)(ae, {
              variant: `outline`,
              children: (0, $.jsx)(m, {
                id: `workspaceAgents.detail.private`,
                defaultMessage: `Private to you`,
                description: `Badge on a Workspace Agent page when only its creator can access it`,
              }),
            })
          : null),
      (t[43] = h?.is_private_to_creator),
      (t[44] = B));
  let V;
  t[45] !== M || t[46] !== B
    ? ((V = (0, $.jsxs)(`span`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [M, B],
      })),
      (t[45] = M),
      (t[46] = B),
      (t[47] = V))
    : (V = t[47]);
  let H;
  t[48] === h
    ? (H = t[49])
    : ((H =
        h?.creator_name != null && !h.is_private_to_creator
          ? (0, $.jsx)(`p`, {
              children: (0, $.jsx)(m, {
                id: `workspaceAgents.detail.creator`,
                defaultMessage: `By {creatorName}`,
                description: `Creator attribution on a Workspace Agent page`,
                values: { creatorName: h.creator_name },
              }),
            })
          : null),
      (t[48] = h),
      (t[49] = H));
  let U;
  t[50] === d
    ? (U = t[51])
    : ((U = d?.tagline.trim()
        ? (0, $.jsx)(`p`, { children: d.tagline })
        : null),
      (t[50] = d),
      (t[51] = U));
  let W;
  t[52] !== H || t[53] !== U
    ? ((W = (0, $.jsxs)($.Fragment, { children: [H, U] })),
      (t[52] = H),
      (t[53] = U),
      (t[54] = W))
    : (W = t[54]);
  let G;
  t[55] !== z || t[56] !== V || t[57] !== W
    ? ((G = (0, $.jsx)(ue, { asset: z, title: V, subtitle: W })),
      (t[55] = z),
      (t[56] = V),
      (t[57] = W),
      (t[58] = G))
    : (G = t[58]);
  let K;
  t[59] === c
    ? (K = t[60])
    : ((K = c
        ? (0, $.jsx)(Se, {
            role: `alert`,
            tone: `danger`,
            children: (0, $.jsx)(m, {
              id: `workspaceAgents.detail.pinError`,
              defaultMessage: `Couldn't update the sidebar`,
              description: `Error shown when pinning or unpinning a Workspace Agent fails`,
            }),
          })
        : null),
      (t[59] = c),
      (t[60] = K));
  let q;
  t[61] !== i || t[62] !== d
    ? ((q =
        d == null || d.starter_prompts.length === 0
          ? null
          : (0, $.jsx)(pe, {
              composerMode: `chat`,
              disableWhileModelPickerOpen: !0,
              placement: `above-composer`,
              items: d.starter_prompts.slice(0, 4).map((e) => ({
                id: e.prompt,
                label: e.title,
                tooltipContent: e.short_description || e.prompt,
                icon: (0, $.jsx)(l, {}),
                disabled: i == null,
                onClick: () => i?.(e.prompt),
              })),
            })),
      (t[61] = i),
      (t[62] = d),
      (t[63] = q))
    : (q = t[63]);
  let J;
  t[64] === a
    ? (J = t[65])
    : ((J = a.formatMessage({
        id: `workspaceAgents.detail.tabs.label`,
        defaultMessage: `Agent details tabs`,
        description: `Accessible label for tabs on a Workspace Agent page`,
      })),
      (t[64] = a),
      (t[65] = J));
  let Y;
  t[66] !== O || t[67] !== J || t[68] !== T
    ? ((Y = (0, $.jsx)(ce, {
        ariaLabel: J,
        selectedId: O,
        options: T,
        onSelect: E,
      })),
      (t[66] = O),
      (t[67] = J),
      (t[68] = T),
      (t[69] = Y))
    : (Y = t[69]);
  let X;
  t[70] !== P || t[71] !== Y
    ? ((X = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-4`,
        children: [Y, P],
      })),
      (t[70] = P),
      (t[71] = Y),
      (t[72] = X))
    : (X = t[72]);
  let Z;
  t[73] !== n || t[74] !== G || t[75] !== K || t[76] !== q || t[77] !== X
    ? ((Z = (0, $.jsx)(`div`, {
        className: `mx-auto flex w-full max-w-[var(--thread-content-max-width)] flex-col gap-6 px-panel py-panel`,
        children: (0, $.jsxs)(ye, { children: [G, K, q, n, X] }),
      })),
      (t[73] = n),
      (t[74] = G),
      (t[75] = K),
      (t[76] = q),
      (t[77] = X),
      (t[78] = Z))
    : (Z = t[78]);
  let se;
  return (
    t[79] !== R || t[80] !== Z
      ? ((se = (0, $.jsxs)(`div`, {
          className: `relative h-full min-h-0 flex-1 [scrollbar-gutter:stable] overflow-x-hidden overflow-y-auto`,
          children: [R, Z],
        })),
        (t[79] = R),
        (t[80] = Z),
        (t[81] = se))
      : (se = t[81]),
    se
  );
}
function Ze(e) {
  let t = (0, ut.c)(32),
    { agentId: n } = e,
    {
      data: r,
      error: i,
      fetchNextPage: a,
      hasNextPage: o,
      isFetchingNextPage: s,
      isFetchNextPageError: c,
      isPending: l,
      refetch: u,
    } = ee(Oe, n),
    d,
    f,
    h,
    g;
  if (
    t[0] !== r?.pages ||
    t[1] !== i ||
    t[2] !== a ||
    t[3] !== o ||
    t[4] !== c ||
    t[5] !== s ||
    t[6] !== l ||
    t[7] !== u
  ) {
    g = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = r?.pages.flatMap($e);
      if (l) {
        let e;
        (t[12] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(ct, {})), (t[12] = e))
          : (e = t[12]),
          (g = e));
        break bb0;
      }
      if (i != null && (e == null || e.length === 0)) {
        let e;
        (t[13] === u
          ? (e = t[14])
          : ((e = (0, $.jsx)(Le, { onRetry: () => void u() })),
            (t[13] = u),
            (t[14] = e)),
          (g = e));
        break bb0;
      }
      if (e == null || e.length === 0) {
        let e;
        (t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(Se, {
              children: (0, $.jsx)(m, {
                id: `workspaceAgents.detail.activity.empty`,
                defaultMessage: `No activity yet. Conversations and automation runs will show up here.`,
                description: `Message shown when a Workspace Agent has no activity`,
              }),
            })),
            (t[15] = e))
          : (e = t[15]),
          (g = e));
        break bb0;
      }
      if (((d = null), c)) {
        let e;
        t[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(m, {
              id: `workspaceAgents.detail.activity.loadMoreError`,
              defaultMessage: `Unable to load more activity`,
              description: `Error shown when another page of Workspace Agent activity cannot be loaded`,
            })),
            (t[16] = e))
          : (e = t[16]);
        let n;
        t[17] === a
          ? (n = t[18])
          : ((n = () => {
              a();
            }),
            (t[17] = a),
            (t[18] = n));
        let r;
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((r = (0, $.jsx)(m, {
              id: `workspaceAgents.detail.activity.retry`,
              defaultMessage: `Try again`,
              description: `Button that retries loading Workspace Agent activity`,
            })),
            (t[19] = r))
          : (r = t[19]);
        let i;
        (t[20] === n
          ? (i = t[21])
          : ((i = (0, $.jsxs)(Se, {
              role: `alert`,
              tone: `danger`,
              children: [
                e,
                (0, $.jsx)(p, {
                  color: `secondary`,
                  size: `toolbar`,
                  onClick: n,
                  children: r,
                }),
              ],
            })),
            (t[20] = n),
            (t[21] = i)),
          (d = i));
      } else if (o) {
        let e;
        t[22] === a
          ? (e = t[23])
          : ((e = () => {
              a();
            }),
            (t[22] = a),
            (t[23] = e));
        let n;
        t[24] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((n = (0, $.jsx)(m, {
              id: `workspaceAgents.detail.activity.loadMore`,
              defaultMessage: `Load more`,
              description: `Button that loads more Workspace Agent activity`,
            })),
            (t[24] = n))
          : (n = t[24]);
        let r;
        (t[25] !== s || t[26] !== e
          ? ((r = (0, $.jsx)(`div`, {
              className: `flex justify-center pt-2`,
              children: (0, $.jsx)(p, {
                color: `secondary`,
                loading: s,
                size: `medium`,
                onClick: e,
                children: n,
              }),
            })),
            (t[25] = s),
            (t[26] = e),
            (t[27] = r))
          : (r = t[27]),
          (d = r));
      }
      ((f = `flex flex-col`), (h = e.map(Qe)));
    }
    ((t[0] = r?.pages),
      (t[1] = i),
      (t[2] = a),
      (t[3] = o),
      (t[4] = c),
      (t[5] = s),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d),
      (t[9] = f),
      (t[10] = h),
      (t[11] = g));
  } else ((d = t[8]), (f = t[9]), (h = t[10]), (g = t[11]));
  if (g !== Symbol.for(`react.early_return_sentinel`)) return g;
  let _;
  return (
    t[28] !== d || t[29] !== f || t[30] !== h
      ? ((_ = (0, $.jsxs)(`div`, { className: f, children: [h, d] })),
        (t[28] = d),
        (t[29] = f),
        (t[30] = h),
        (t[31] = _))
      : (_ = t[31]),
    _
  );
}
function Qe(e) {
  return (0, $.jsx)(et, { conversation: e }, e.id);
}
function $e(e) {
  return e.items;
}
function et(e) {
  let t = (0, ut.c)(21),
    { conversation: n } = e,
    r = re(),
    i;
  t[0] === n ? (i = t[1]) : ((i = lt(n)), (t[0] = n), (t[1] = i));
  let a = i,
    o;
  t[2] !== n.id || t[3] !== r
    ? ((o = () => {
        r(D(n.id));
      }),
      (t[2] = n.id),
      (t[3] = r),
      (t[4] = o))
    : (o = t[4]);
  let s;
  t[5] === n.title
    ? (s = t[6])
    : ((s =
        n.title?.trim() ||
        (0, $.jsx)(m, {
          id: `workspaceAgents.detail.activity.newChat`,
          defaultMessage: `New chat`,
          description: `Fallback title for a Workspace Agent conversation`,
        })),
      (t[5] = n.title),
      (t[6] = s));
  let c;
  t[7] === a
    ? (c = t[8])
    : ((c =
        a == null
          ? null
          : (0, $.jsx)(m, {
              id: `workspaceAgents.detail.activity.channel`,
              defaultMessage: `{channel} · `,
              description: `Channel name shown before a Workspace Agent run status`,
              values: { channel: a },
            })),
      (t[7] = a),
      (t[8] = c));
  let l;
  t[9] === n
    ? (l = t[10])
    : ((l = (0, $.jsx)(tt, { conversation: n })), (t[9] = n), (t[10] = l));
  let u;
  t[11] !== c || t[12] !== l
    ? ((u = (0, $.jsxs)($.Fragment, { children: [c, l] })),
      (t[11] = c),
      (t[12] = l),
      (t[13] = u))
    : (u = t[13]);
  let d;
  t[14] === n.last_used_at
    ? (d = t[15])
    : ((d = (0, $.jsx)(y, {
        value: n.last_used_at,
        day: `numeric`,
        month: `short`,
      })),
      (t[14] = n.last_used_at),
      (t[15] = d));
  let f;
  return (
    t[16] !== o || t[17] !== s || t[18] !== u || t[19] !== d
      ? ((f = (0, $.jsx)(K, {
          density: `compact`,
          isSelected: !1,
          onSelect: o,
          title: s,
          secondaryTitle: u,
          rightText: d,
        })),
        (t[16] = o),
        (t[17] = s),
        (t[18] = u),
        (t[19] = d),
        (t[20] = f))
      : (f = t[20]),
    f
  );
}
function tt(e) {
  let t = (0, ut.c)(6),
    { conversation: n } = e;
  switch (n.fiber_is_responding ? `in_progress` : n.fiber_status) {
    case `pending`:
    case `in_progress`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(m, {
              id: `workspaceAgents.detail.activity.running`,
              defaultMessage: `Running`,
              description: `Status of a Workspace Agent run that is in progress`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `completed`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(m, {
              id: `workspaceAgents.detail.activity.completed`,
              defaultMessage: `Task completed`,
              description: `Status of a completed Workspace Agent run`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `blocked`:
    case `timed_out_waiting_on_tool`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(m, {
              id: `workspaceAgents.detail.activity.blocked`,
              defaultMessage: `Needs your attention`,
              description: `Status of a Workspace Agent run blocked on user input`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `failed`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(m, {
              id: `workspaceAgents.detail.activity.failed`,
              defaultMessage: `Could not complete task`,
              description: `Status of a failed Workspace Agent run`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `aborted`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(m, {
              id: `workspaceAgents.detail.activity.aborted`,
              defaultMessage: `Run stopped`,
              description: `Status of a stopped Workspace Agent run`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case null:
    case void 0: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(m, {
              id: `workspaceAgents.detail.activity.unknown`,
              defaultMessage: `Unknown status`,
              description: `Fallback status for a Workspace Agent run`,
            })),
            (t[5] = e))
          : (e = t[5]),
        e
      );
    }
  }
}
function nt(e) {
  let t = (0, ut.c)(31),
    { connectors: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = n.flatMap(ot)), (t[0] = n), (t[1] = r));
  let i = r,
    { data: a, error: o, isPending: s, refetch: c } = ee(Ae, i),
    l = H(j),
    u = l ?? `signed-out`,
    d = l != null && i.length > 0,
    f;
  t[2] !== u || t[3] !== d
    ? ((f = Te(u, d)), (t[2] = u), (t[3] = d), (t[4] = f))
    : (f = t[4]);
  let { data: p, error: h, refetch: g } = O(f),
    _;
  t[5] !== c || t[6] !== g
    ? ((_ = () => {
        Promise.all([c(), g()]);
      }),
      (t[5] = c),
      (t[6] = g),
      (t[7] = _))
    : (_ = t[7]);
  let v = _;
  if (n.length === 0) {
    let e;
    return (
      t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Se, {
            children: (0, $.jsx)(m, {
              id: `workspaceAgents.detail.apps.empty`,
              defaultMessage: `No connected apps yet.`,
              description: `Empty state shown when a Workspace Agent has no connected apps`,
            }),
          })),
          (t[8] = e))
        : (e = t[8]),
      e
    );
  }
  if (i.length > 0 && s) {
    let e;
    return (
      t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(ct, {})), (t[9] = e))
        : (e = t[9]),
      e
    );
  }
  let y, b, x, S;
  if (
    t[10] !== p ||
    t[11] !== h ||
    t[12] !== n ||
    t[13] !== a?.apps ||
    t[14] !== o ||
    t[15] !== v
  ) {
    S = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = new Map(a?.apps.map(at)),
        r = new Map(p?.map(it)),
        i = n.flatMap((t) => {
          let n = Ce(t),
            i = n == null ? null : (e.get(n) ?? null),
            a = n == null ? null : r.get(n),
            o = i?.name ?? a?.name ?? t.server_label?.trim();
          return o == null || o.length === 0
            ? []
            : [{ app: i, catalogApp: a, connector: t, name: o }];
        });
      if ((o != null || h != null) && i.length === 0) {
        let e;
        (t[20] === v
          ? (e = t[21])
          : ((e = (0, $.jsx)(Le, { onRetry: v })), (t[20] = v), (t[21] = e)),
          (S = e));
        break bb0;
      }
      if (i.length === 0) {
        let e;
        (t[22] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(Se, {
              children: (0, $.jsx)(m, {
                id: `workspaceAgents.detail.apps.unavailable`,
                defaultMessage: `App details aren't available`,
                description: `State shown when app details for a Workspace Agent cannot be read`,
              }),
            })),
            (t[22] = e))
          : (e = t[22]),
          (S = e));
        break bb0;
      }
      ((y = `flex flex-col`),
        t[23] !== h || t[24] !== o || t[25] !== v
          ? ((b = (o != null || h != null) && (0, $.jsx)(Le, { onRetry: v })),
            (t[23] = h),
            (t[24] = o),
            (t[25] = v),
            (t[26] = b))
          : (b = t[26]),
        (x = i.map(rt)));
    }
    ((t[10] = p),
      (t[11] = h),
      (t[12] = n),
      (t[13] = a?.apps),
      (t[14] = o),
      (t[15] = v),
      (t[16] = y),
      (t[17] = b),
      (t[18] = x),
      (t[19] = S));
  } else ((y = t[16]), (b = t[17]), (x = t[18]), (S = t[19]));
  if (S !== Symbol.for(`react.early_return_sentinel`)) return S;
  let C;
  return (
    t[27] !== y || t[28] !== b || t[29] !== x
      ? ((C = (0, $.jsxs)(`div`, { className: y, children: [b, x] })),
        (t[27] = y),
        (t[28] = b),
        (t[29] = x),
        (t[30] = C))
      : (C = t[30]),
    C
  );
}
function rt(e) {
  let { app: t, catalogApp: n, connector: r, name: i } = e;
  return (0, $.jsx)(
    ve,
    {
      description: t?.description ?? n?.description,
      descriptionClassName: `line-clamp-1`,
      icon: (0, $.jsx)(G, {
        alt: i,
        className: `size-full object-contain`,
        fallback: (0, $.jsx)(a, { className: `text-secondary` }),
        knownAppId: t?.id,
        logoDarkUrl: t?.logoDarkUrl ?? n?.logoDarkUrl,
        logoUrl: t?.logoUrl ?? n?.logoUrl,
      }),
      presentation: `row`,
      title: i,
    },
    st(r),
  );
}
function it(e) {
  return [e.id, e];
}
function at(e) {
  return [e.id, e];
}
function ot(e) {
  let t = Ce(e);
  return t == null ? [] : [t];
}
function st(e) {
  let t = e.connector_identifier;
  return t.type === `CONNECTOR_ID` ? t.connector_id : t.server_url;
}
function ct() {
  let e = (0, ut.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(Se, {
          children: (0, $.jsx)(m, {
            id: `workspaceAgents.detail.loading`,
            defaultMessage: `Loading…`,
            description: `Loading state for Workspace Agent detail tabs`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function lt(e) {
  switch (e.invocation.type) {
    case `chatgpt`:
      return `ChatGPT`;
    case `api`:
      return `API`;
    case `slack`:
      return e.invocation.channel_name == null
        ? null
        : `#${e.invocation.channel_name}`;
  }
}
var ut, dt, $;
function ft() {
  return (ft = e(() => {
    ((ut = R()),
      B(),
      A(),
      (dt = E()),
      h(),
      C(),
      fe(),
      de(),
      N(),
      L(),
      se(),
      q(),
      g(),
      be(),
      xe(),
      V(),
      Y(),
      W(),
      le(),
      _e(),
      Re(),
      we(),
      Ie(),
      c(),
      Me(),
      je(),
      Pe(),
      Ye(),
      ($ = k()));
  }))();
}
ft();
export { Xe as WorkspaceAgentLanding };
//# sourceMappingURL=workspace-agent-landing-8f2251952c1b.js.map
