import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  EA as n,
  NA as r,
  UJt as i,
  WJt as a,
  ZA as o,
  rj as s,
  vA as c,
  xj as l,
  zPt as u,
} from "./app-shared-122c56612a72.js";
import {
  GI as d,
  HI as f,
  UI as p,
  VI as m,
  WI as h,
  ban as g,
  gan as _,
  van as v,
} from "./app-initial-69cd8dbddec5.js";
import { n as y, t as b } from "./verify-descendant-d3b68582ee5f.js";
async function x(
  e,
  {
    revealAndFocus: a = !0,
    hostId: o,
    insertPosition: u,
    openOverviewWhenSelectionUnavailable: d = !1,
    parentConversationId: f,
    selectedConversationId: m = null,
    selectedDisplayName: _ = null,
    tabId: b,
  },
) {
  let C = b ?? h(f),
    w = !0;
  if (
    m != null &&
    ((w = y(e, {
      hostId: o,
      hydrateMissingAncestors: d,
      parentConversationId: f,
      selectedConversationId: m,
    })),
    w === !1)
  )
    return d
      ? x(e, {
          revealAndFocus: a,
          hostId: o,
          insertPosition: u,
          parentConversationId: f,
          tabId: C,
        })
      : null;
  let T = m != null && e.get(s, f) === !1,
    E = typeof w != `boolean` || T,
    D = {
      durableRoute: {
        kind: p,
        params: { selectedConversationId: m },
        payloadVersion: 1,
      },
      id: C,
      insertPosition: u,
      title: e.get(t).formatMessage({
        id: `localConversation.subagentsPanel.title`,
        defaultMessage: `Subagents`,
        description: `Title for the subagents right side panel tab`,
      }),
      props: {
        hostId: o,
        isLoading: E,
        parentConversationId: f,
        requestedConversationId: m,
        requestedDisplayName: _,
        onSelect: (t, n) => {
          x(e, {
            hostId: o,
            parentConversationId: f,
            selectedConversationId: t,
            selectedDisplayName: n,
            tabId: C,
          });
        },
      },
    },
    O = v(e, S, { ...D, revealAndFocus: a });
  if (m == null) return O;
  let k = await w,
    A = e.get(g.tabById$, O);
  if (A == null) return null;
  if (
    !(`requestedConversationId` in A.props) ||
    A.props.requestedConversationId !== m
  )
    return O;
  if (!k)
    return (
      v(e, S, {
        ...D,
        durableRoute: {
          kind: p,
          params: { selectedConversationId: null },
          payloadVersion: 1,
        },
        props: {
          ...D.props,
          isLoading: !1,
          requestedConversationId: null,
          requestedDisplayName: null,
        },
        revealAndFocus: !1,
      }),
      O
    );
  let j = [],
    M = e.get(c, o)?.getConversation(m);
  T &&
    M?.forkedFromId !== null &&
    j.push(i(e, o).hydrateBackgroundThreads([f], { includeTurns: !0 }));
  let N = e.get(l, m),
    P = e.get(r, m),
    F = N?.turnStartedAtMs != null && P != null && N.turnStartedAtMs > P,
    I =
      N?.turnStartedAtMs === P &&
      N?.turnId != null &&
      e.get(s, f) === !0 &&
      e.get(n, f)?.some((e) => e.turnId === N.turnId) === !1,
    L =
      (F || I) &&
      N?.items.some(
        (e) => e.type === `agentMessage` && e.text.trim().length > 0,
      ) === !0;
  if (
    (!e.get(s, m) &&
      !L &&
      j.push(
        i(e, o)
          .loadBackgroundThreadHistoryPage(m)
          .then(
            () => void 0,
            () => void 0,
          ),
      ),
    await Promise.all(j),
    E)
  ) {
    let t = e.get(g.tabById$, O);
    if (t == null) return null;
    if (
      !(`requestedConversationId` in t.props) ||
      t.props.requestedConversationId !== m
    )
      return O;
    v(e, S, { ...D, props: { ...D.props, isLoading: !1 }, revealAndFocus: !1 });
  }
  return O;
}
var S;
function C() {
  return (C = e(() => {
    (a(), o(), _(), u(), m(), d(), b(), (S = f({ open: x })));
  }))();
}
export { x as n, C as t };
//# sourceMappingURL=open-local-conversation-subagents-panel-5e96735cfbf7.js.map
