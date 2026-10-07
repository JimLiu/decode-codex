import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bdn as t,
  Bvt as n,
  D$ as r,
  FG as i,
  Gkt as a,
  Gvt as o,
  Hdn as s,
  ME as c,
  Nin as l,
  Oin as u,
  P$ as d,
  PE as f,
  PG as p,
  Pkt as m,
  Rin as h,
  UPt as g,
  X5t as _,
  Y5t as v,
  YPt as y,
  _7t as b,
  cE as x,
  cdn as S,
  cfn as C,
  eln as w,
  f7t as T,
  jdn as E,
  lE as D,
  ldn as O,
  m7t as k,
  sfn as A,
  udn as j,
} from "./app-shared-122c56612a72.js";
import { r as M } from "./index-DLeZi4d7-813a79aef71a.js";
import { t as N } from "./dist-dc688cfe54f1.js";
import {
  Akn as P,
  JTn as ee,
  Kkn as te,
  Wxn as F,
  YTn as I,
  _Sn as ne,
} from "./app-initial-69cd8dbddec5.js";
import { o as L, u as R } from "./file-d8670f11d150.js";
import { n as re, r as z, t as B } from "./preview-5ba30c394bc7.js";
import { n as V, r as H, t as U } from "./widget-share-870641ac86cb.js";
function ie({
  accountId: e,
  conversationId: t,
  messageId: r,
  widgetRefId: i,
  sharedPostId: a,
  initialState: o,
  onShare: s,
  onError: c,
  onConfirmedState: l,
  beforeVote: u,
  afterVote: d,
}) {
  let f,
    p,
    m = o,
    h = !1,
    g = !1,
    _ = JSON.stringify(o),
    v = new AbortController();
  function y(e) {
    ((h = !0), f?.setState(e), (h = !1), (m = f?.getState() ?? e));
  }
  function b(e) {
    (p?.(),
      (f = e),
      v.signal.aborted && (v = new AbortController()),
      y(m),
      (p = f.subscribe((e) => {
        h || g || e.action_pending === !0 || (m = e);
      })));
  }
  return {
    connect: b,
    activate() {
      f && v.signal.aborted && b(f);
    },
    hydrate(e) {
      if (g) return;
      let t = JSON.stringify(e);
      t === _ ||
        (m.lifecycle === `published` && e.lifecycle === `draft`) ||
        ((_ = t), y(e));
    },
    async onAction(o) {
      if (v.signal.aborted || !f || g || m.is_unfurl_preview === !0) return;
      if (o.type === `share`) {
        s(m);
        return;
      }
      if (!G.has(o.type)) return;
      let p = v.signal,
        h = m;
      ((g = !0), f.setState({ action_pending: !0 }));
      try {
        if (a != null && o.type !== `interactive_poll_vote`)
          throw Error(`Only voting is available on shared polls`);
        (o.type === `interactive_poll_vote` && (await u()), p.throwIfAborted());
        let s = W.parse(o.payload ?? {}),
          c;
        if (a != null)
          c = await n.safePost(`/widget_server_action/public`, {
            signal: p,
            requestBody: {
              action_type: o.type,
              payload: s,
              ref_id: i,
              public_action_context: {
                surface_type: `shared_post`,
                surface_id: a,
              },
            },
          });
        else {
          if (e == null)
            throw Error(
              `Authenticated account is required for private poll actions`,
            );
          c = await n.safePost(`/widget_server_action`, {
            additionalHeaders: { "ChatGPT-Account-ID": e },
            signal: p,
            requestBody: {
              action_type: o.type,
              payload: s,
              conversation_id: t,
              message_id: r,
              ref_id: i,
            },
          });
        }
        if ((p.throwIfAborted(), c.status !== `success`))
          throw Error(c.status_message ?? `Poll action failed`);
        let d = c.data;
        (y({
          ...(h.lifecycle === `draft` &&
          d?.lifecycle !== `published` &&
          o.type !== `interactive_poll_publish`
            ? { is_creator: d?.is_creator ?? h.is_creator, role_loading: !1 }
            : d),
          action_pending: !1,
        }),
          l(m));
      } catch (e) {
        p.aborted || (y({ ...h, action_pending: !1, role_loading: !1 }), c(e));
      } finally {
        ((g = !1),
          !p.aborted && o.type === `interactive_poll_vote` && (await d()));
      }
    },
    dispose() {
      (v.abort(), p?.());
    },
  };
}
var W, G;
function K() {
  return (K = e(() => {
    (j(),
      o(),
      (W = t(s(), E())),
      (G = new Set([
        `interactive_poll_initialize`,
        `interactive_poll_publish`,
        `interactive_poll_vote`,
        `interactive_poll_refresh`,
      ])));
  }))();
}
function q(e) {
  let t = (0, X.c)(9),
    n = k(r),
    a = i(),
    o = b(P, e.turn.conversationId),
    s;
  t[0] === n.value.pathname
    ? (s = t[1])
    : ((s = _(`/s/:postId`, n.value.pathname)?.params.postId),
      (t[0] = n.value.pathname),
      (t[1] = s));
  let c = s;
  if (a.isLoading || (o == null && c == null)) {
    let n;
    return (
      t[2] === e.state
        ? (n = t[3])
        : ((n = (0, Q.jsx)(B, { state: e.state })),
          (t[2] = e.state),
          (t[3] = n)),
      n
    );
  }
  let l = `${a.userId}:${a.accountId}:${o}:${c}`,
    u;
  return (
    t[4] !== e || t[5] !== o || t[6] !== c || t[7] !== l
      ? ((u = (0, Q.jsx)(J, { ...e, serverId: o, sharedPostId: c }, l)),
        (t[4] = e),
        (t[5] = o),
        (t[6] = c),
        (t[7] = l),
        (t[8] = u))
      : (u = t[8]),
    u
  );
}
function J(e) {
  let t = (0, X.c)(57),
    {
      widget: n,
      state: o,
      widgetRefId: s,
      messageId: u,
      turn: d,
      theme: f,
      customCss: p,
      serverId: m,
      sharedPostId: g,
    } = e,
    _ = k(r),
    v = i(),
    b = h(),
    x;
  t[0] === s
    ? (x = t[1])
    : ((x = s.match(/:(\d+)$/)?.[1]), (t[0] = s), (t[1] = x));
  let S = x,
    C = S == null ? -1 : Number(S),
    w;
  t[2] !== C ||
  t[3] !== u ||
  t[4] !== _.value.pathname ||
  t[5] !== m ||
  t[6] !== d
    ? ((w = U(d, {
        serverId: m,
        pathname: _.value.pathname,
        messageId: u,
        contentReferenceIndex: C,
      })),
      (t[2] = C),
      (t[3] = u),
      (t[4] = _.value.pathname),
      (t[5] = m),
      (t[6] = d),
      (t[7] = w))
    : (w = t[7]);
  let T = w,
    E;
  t[8] !== b || t[9] !== _
    ? ((E = function (e) {
        (O.warning(`Interactive poll action failed`, {
          safe: {},
          sensitive: { error: e },
        }),
          _.get(y).danger(
            b.formatMessage({
              id: `chatgptConversations.interactivePoll.actionFailed`,
              defaultMessage: `Your poll change couldn’t be saved. Please try again`,
              description: `Error after publishing, saving, or voting on an interactive poll fails`,
            }),
            {
              errorAnalytics: {
                toastId: `chatgptConversations.interactivePoll.actionFailed`,
              },
            },
          ));
      }),
      (t[8] = b),
      (t[9] = _),
      (t[10] = E))
    : (E = t[10]);
  let A = E,
    j;
  t[11] !== C ||
  t[12] !== u ||
  t[13] !== _ ||
  t[14] !== f ||
  t[15] !== d ||
  t[16] !== n
    ? ((j = (e) => {
        e.lifecycle === `published` &&
          H(_, d, {
            messageId: u,
            contentReferenceIndex: C,
            metadata: {
              widgetType: `dil`,
              widgetName: `create_interactive_poll`,
            },
            preview: (0, Q.jsx)(re, { theme: f, state: e, widget: n }),
            title: typeof e.question == `string` ? e.question : null,
          });
      }),
      (t[11] = C),
      (t[12] = u),
      (t[13] = _),
      (t[14] = f),
      (t[15] = d),
      (t[16] = n),
      (t[17] = j))
    : (j = t[17]);
  let N = D(j),
    P;
  t[18] !== v ||
  t[19] !== N ||
  t[20] !== u ||
  t[21] !== A ||
  t[22] !== _ ||
  t[23] !== m ||
  t[24] !== g ||
  t[25] !== o ||
  t[26] !== d.conversationId ||
  t[27] !== s
    ? ((P = () =>
        ie({
          accountId: v.accountId,
          conversationId: m,
          messageId: u,
          widgetRefId: s,
          sharedPostId: g,
          initialState: o,
          onError: A,
          onShare: N,
          onConfirmedState: (e) => {
            if (g != null) return;
            let t = _.get(te, d.conversationId)?.[u]?.message;
            if (t == null) return;
            let n = ee(t.metadata);
            ne(_, d.conversationId, {
              ...t,
              metadata: {
                ...t.metadata,
                view_state: { ...n, widgets: { ...n?.widgets, [s]: e } },
              },
            });
          },
          beforeVote: async () => {
            g != null && (await _.query.cancel(R, v));
          },
          afterVote: async () => {
            g != null && (await _.query.invalidate(R, v));
          },
        })),
      (t[18] = v),
      (t[19] = N),
      (t[20] = u),
      (t[21] = A),
      (t[22] = _),
      (t[23] = m),
      (t[24] = g),
      (t[25] = o),
      (t[26] = d.conversationId),
      (t[27] = s),
      (t[28] = P))
    : (P = t[28]);
  let [F] = (0, Z.useState)(P),
    I,
    L;
  (t[29] !== F || t[30] !== o
    ? ((I = () => {
        F.hydrate(o);
      }),
      (L = [F, o]),
      (t[29] = F),
      (t[30] = o),
      (t[31] = I),
      (t[32] = L))
    : ((I = t[31]), (L = t[32])),
    (0, Z.useLayoutEffect)(I, L));
  let z, B;
  (t[33] === F
    ? ((z = t[34]), (B = t[35]))
    : ((z = () => (
        F.activate(),
        () => {
          F.dispose();
        }
      )),
      (B = [F]),
      (t[33] = F),
      (t[34] = z),
      (t[35] = B)),
    (0, Z.useEffect)(z, B));
  let V;
  t[36] === T
    ? (V = t[37])
    : ((V = T ? [`share`] : []), (t[36] = T), (t[37] = V));
  let W = d.isStreaming,
    G;
  t[38] === n ? (G = t[39]) : ((G = Y(n)), (t[38] = n), (t[39] = G));
  let K = G,
    q;
  t[40] !== F.connect ||
  t[41] !== F.onAction ||
  t[42] !== p ||
  t[43] !== A ||
  t[44] !== o ||
  t[45] !== V ||
  t[46] !== K ||
  t[47] !== f ||
  t[48] !== d.isStreaming
    ? ((q = (0, Q.jsx)(M, {
        theme: f,
        customCss: p,
        initialState: o,
        supportedClientActions: V,
        streaming: W,
        widget: K,
        onLoad: F.connect,
        onAction: F.onAction,
        onError: A,
      })),
      (t[40] = F.connect),
      (t[41] = F.onAction),
      (t[42] = p),
      (t[43] = A),
      (t[44] = o),
      (t[45] = V),
      (t[46] = K),
      (t[47] = f),
      (t[48] = d.isStreaming),
      (t[49] = q))
    : (q = t[49]);
  let J;
  t[50] !== v.authMethod || t[51] !== g || t[52] !== o
    ? ((J =
        g != null && v.authMethod !== `chatgpt` && o.can_vote !== !0
          ? (0, Q.jsx)(c, {
              onClick: a,
              children: (0, Q.jsx)(l, {
                id: `chatgptConversations.interactivePoll.login`,
                defaultMessage: `Log in to vote`,
                description: `Button to log in before voting in a shared poll when anonymous voting is unavailable`,
              }),
            })
          : null),
      (t[50] = v.authMethod),
      (t[51] = g),
      (t[52] = o),
      (t[53] = J))
    : (J = t[53]);
  let $;
  return (
    t[54] !== q || t[55] !== J
      ? (($ = (0, Q.jsxs)(`div`, {
          className: `my-3 flex w-full flex-col gap-3`,
          "data-testid": `interactive-poll`,
          children: [q, J],
        })),
        (t[54] = q),
        (t[55] = J),
        (t[56] = $))
      : ($ = t[56]),
    $
  );
}
function Y(e) {
  let t = e.onClickAction;
  return e.type === `Button` &&
    typeof t == `object` &&
    t &&
    `type` in t &&
    t.type === `share`
    ? { type: `Show`, $when: `supportsClientAction("share")`, children: [e] }
    : Array.isArray(e.children)
      ? {
          ...e,
          children: e.children.map((e) =>
            typeof e == `object` &&
            e &&
            `type` in e &&
            typeof e.type == `string`
              ? Y({ ...e, type: e.type })
              : e,
          ),
        }
      : e;
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = A()),
      N(),
      T(),
      (Z = C()),
      u(),
      v(),
      m(),
      p(),
      f(),
      g(),
      d(),
      S(),
      x(),
      I(),
      F(),
      L(),
      V(),
      K(),
      z(),
      (Q = w()));
  }))();
}
$();
export { q as InteractivePoll };
//# sourceMappingURL=renderer-f0c94f9eb25d.js.map
