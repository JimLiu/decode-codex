import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  Nin as n,
  Oin as r,
  P$ as i,
  Rin as a,
  V7 as o,
  ZA as s,
  _7t as c,
  eln as l,
  f7t as u,
  m7t as d,
  rj as f,
  sfn as p,
  vtt as m,
  y7t as h,
} from "./app-shared-122c56612a72.js";
import {
  Gin as g,
  JY as _,
  Oqt as v,
  Tqt as y,
  Win as b,
  YY as x,
  cXt as S,
  ck as C,
  ik as w,
  lgn as T,
  sXt as E,
  ugn as D,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as O,
  r as k,
  t as A,
} from "./open-thread-pull-request-side-panel-tab-adeac519037c.js";
import {
  n as j,
  t as M,
} from "./local-conversation-summary-panel-artifacts-section-49e1815489c6.js";
import { n as N, t as P } from "./model-515e1dda54d9.js";
import {
  n as F,
  t as I,
} from "./local-conversation-heartbeat-automation-235b412e8e64.js";
function L() {
  let e = (0, z.c)(9),
    r = d(t),
    i = r.value.routeKind === `local-thread` ? r.value.conversationId : null,
    a = c(w, i),
    o = c(f, i);
  if (a == null || (a.length === 0 && o !== !0)) {
    let t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, B.jsx)(_.Item, {
            tone: `muted`,
            role: `status`,
            children: (0, B.jsx)(_.ItemLabel, {
              children: (0, B.jsx)(n, {
                id: `restricted.aeon.summary.pluginsLoading`,
                defaultMessage: `Loading plugins…`,
                description: `Loading status for the list of plugins used by the dot`,
              }),
            }),
          })),
          (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  let s, l, u;
  if (e[1] !== a) {
    let t = P(a);
    ((s = _.ItemGroup),
      (l = `select-none`),
      (u =
        t.length === 0
          ? (0, B.jsx)(_.Item, {
              tone: `muted`,
              children: (0, B.jsx)(_.ItemLabel, {
                children: (0, B.jsx)(n, {
                  id: `restricted.aeon.summary.pluginsEmpty`,
                  defaultMessage: `No plugins used yet`,
                  description: `Empty state when the dot has not used any plugins`,
                }),
              }),
            })
          : t.map(R)),
      (e[1] = a),
      (e[2] = s),
      (e[3] = l),
      (e[4] = u));
  } else ((s = e[2]), (l = e[3]), (u = e[4]));
  let p;
  return (
    e[5] !== s || e[6] !== l || e[7] !== u
      ? ((p = (0, B.jsx)(s, { className: l, children: u })),
        (e[5] = s),
        (e[6] = l),
        (e[7] = u),
        (e[8] = p))
      : (p = e[8]),
    p
  );
}
function R(e) {
  return (0, B.jsxs)(
    _.Item,
    {
      title: e.id,
      children: [
        (0, B.jsx)(_.ItemLeading, {
          variant: `custom`,
          children: (0, B.jsx)(o, {}),
        }),
        (0, B.jsx)(_.ItemLabel, { children: e.name }),
      ],
    },
    e.id,
  );
}
var z, B;
function V() {
  return (V = e(() => {
    ((z = p()), u(), r(), s(), m(), i(), C(), x(), N(), (B = l()));
  }))();
}
function H(e) {
  let r = (0, G.c)(27),
    { kind: i, onClose: o } = e,
    s = d(t),
    c = a(),
    l;
  r[0] === c
    ? (l = r[1])
    : ((l = c.formatMessage({
        id: `restricted.aeon.summary.closePlugins`,
        defaultMessage: `Close plugins`,
        description: `Accessible label for closing the dot's plugins list side panel`,
      })),
      (r[0] = c),
      (r[1] = l));
  let u;
  r[2] === c
    ? (u = r[3])
    : ((u = c.formatMessage({
        id: `restricted.aeon.summary.closeReminders`,
        defaultMessage: `Close reminders`,
        description: `Accessible label for closing the dot's reminders list side panel`,
      })),
      (r[2] = c),
      (r[3] = u));
  let f;
  r[4] === c
    ? (f = r[5])
    : ((f = c.formatMessage({
        id: `restricted.aeon.summary.closeOutputs`,
        defaultMessage: `Close outputs`,
        description: `Accessible label for closing the dot's outputs list side panel`,
      })),
      (r[4] = c),
      (r[5] = f));
  let p;
  r[6] !== l || r[7] !== u || r[8] !== f
    ? ((p = { plugins: l, reminders: u, outputs: f }),
      (r[6] = l),
      (r[7] = u),
      (r[8] = f),
      (r[9] = p))
    : (p = r[9]);
  let m = p[i],
    h;
  r[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = {
        plugins: (0, K.jsx)(n, {
          id: `restricted.aeon.summary.pluginsTitle`,
          defaultMessage: `Plugins`,
          description: `Title of the side panel listing plugins used by the dot`,
        }),
        reminders: (0, K.jsx)(n, {
          id: `restricted.aeon.summary.remindersTitle`,
          defaultMessage: `Reminders`,
          description: `Title of the side panel listing reminders attached to the dot`,
        }),
        outputs: (0, K.jsx)(n, {
          id: `codex.localConversation.outputs.title.v2`,
          defaultMessage: `Outputs`,
          description: `Title for files, documents, links, and other results produced by Codex. 'Outputs' means produced results or artifacts, not exits or audio/video ports.`,
        }),
      }),
      (r[10] = h))
    : (h = r[10]);
  let g = h[i],
    _;
  r[11] === i
    ? (_ = r[12])
    : ((_ = i === `plugins` ? (0, K.jsx)(L, {}) : null),
      (r[11] = i),
      (r[12] = _));
  let v;
  r[13] === i
    ? (v = r[14])
    : ((v = i === `reminders` ? (0, K.jsx)(U, {}) : null),
      (r[13] = i),
      (r[14] = v));
  let x;
  r[15] !== i || r[16] !== s
    ? ((x =
        i === `outputs`
          ? (0, K.jsx)(M, {
              isVisible: !0,
              presentation: `list`,
              onOpenPullRequestSidePanel: (e) => {
                let t = b(s, `aeon-summary-outputs`) ?? `right`;
                e.kind === `canonical`
                  ? O(s, e, {
                      insertPosition: {
                        type: `after`,
                        tabId: `aeon-summary-outputs`,
                      },
                      target: t,
                    })
                  : k(s, e, !0, t, {
                      insertPosition: {
                        type: `after`,
                        tabId: `aeon-summary-outputs`,
                      },
                    });
              },
            })
          : null),
      (r[15] = i),
      (r[16] = s),
      (r[17] = x))
    : (x = r[17]);
  let S;
  r[18] !== x || r[19] !== _ || r[20] !== v
    ? ((S = (0, K.jsxs)(`div`, {
        className: `min-h-0 flex-1 overflow-y-auto p-panel`,
        children: [_, v, x],
      })),
      (r[18] = x),
      (r[19] = _),
      (r[20] = v),
      (r[21] = S))
    : (S = r[21]);
  let C;
  return (
    r[22] !== o || r[23] !== S || r[24] !== m || r[25] !== g
      ? ((C = (0, K.jsx)(y, {
          closeLabel: m,
          leading: g,
          onClose: o,
          children: S,
        })),
        (r[22] = o),
        (r[23] = S),
        (r[24] = m),
        (r[25] = g),
        (r[26] = C))
      : (C = r[26]),
    C
  );
}
function U() {
  let e = (0, G.c)(13),
    r = d(t),
    { data: i, isError: a } = h(D);
  if (i == null) {
    let t;
    return (
      e[0] !== a || e[1] !== r
        ? ((t = a
            ? (0, K.jsx)(_.ItemButton, {
                onClick: () => void r.query.invalidate(D),
                children: (0, K.jsx)(_.ItemLabel, {
                  children: (0, K.jsx)(n, {
                    id: `restricted.aeon.summary.remindersLoadError`,
                    defaultMessage: `Could not load reminders. Try again`,
                    description: `Error and retry button for loading the dot's reminders list`,
                  }),
                }),
              })
            : (0, K.jsx)(_.Item, {
                tone: `muted`,
                role: `status`,
                children: (0, K.jsx)(_.ItemLabel, {
                  children: (0, K.jsx)(n, {
                    id: `restricted.aeon.summary.remindersLoading`,
                    defaultMessage: `Loading reminders…`,
                    description: `Loading status for the dot's reminders list`,
                  }),
                }),
              })),
          (e[0] = a),
          (e[1] = r),
          (e[2] = t))
        : (t = e[2]),
      t
    );
  }
  let o, s, c;
  if (
    e[3] !== i.items ||
    e[4] !== r.value.conversationId ||
    e[5] !== r.value.routeKind
  ) {
    let t = E({
      automations: i.items,
      conversationId:
        r.value.routeKind === `local-thread` ? r.value.conversationId : null,
      includePausedAutomations: !0,
    });
    ((o = _.ItemGroup),
      (s = `select-none`),
      (c =
        t.length === 0
          ? (0, K.jsx)(_.Item, {
              tone: `muted`,
              children: (0, K.jsx)(_.ItemLabel, {
                children: (0, K.jsx)(n, {
                  id: `restricted.aeon.summary.remindersEmpty`,
                  defaultMessage: `No reminders yet`,
                  description: `Empty state when the dot has no attached reminders`,
                }),
              }),
            })
          : t.map(W)),
      (e[3] = i.items),
      (e[4] = r.value.conversationId),
      (e[5] = r.value.routeKind),
      (e[6] = o),
      (e[7] = s),
      (e[8] = c));
  } else ((o = e[6]), (s = e[7]), (c = e[8]));
  let l;
  return (
    e[9] !== o || e[10] !== s || e[11] !== c
      ? ((l = (0, K.jsx)(o, { className: s, children: c })),
        (e[9] = o),
        (e[10] = s),
        (e[11] = c),
        (e[12] = l))
      : (l = e[12]),
    l
  );
}
function W(e) {
  return (0, K.jsx)(I, { automation: e }, e.id);
}
var G, K;
function q() {
  return (q = e(() => {
    ((G = p()),
      u(),
      r(),
      v(),
      T(),
      S(),
      i(),
      A(),
      g(),
      F(),
      j(),
      x(),
      V(),
      (K = l()));
  }))();
}
q();
export { H as SummaryStatsPanel };
//# sourceMappingURL=panel-ba6e4b3e42d3.js.map
