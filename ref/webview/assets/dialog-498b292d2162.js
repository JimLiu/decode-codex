import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  Dqt as n,
  FE as r,
  Hpt as i,
  IE as a,
  KNt as o,
  ME as s,
  Nin as c,
  O$ as l,
  O5t as u,
  Oin as d,
  P$ as f,
  PE as p,
  Rin as m,
  ZS as h,
  _7t as g,
  cfn as _,
  eC as v,
  eln as y,
  f7t as b,
  l1t as x,
  m7t as S,
  sfn as C,
  tC as w,
  vYt as T,
  zpt as E,
} from "./app-shared-122c56612a72.js";
import {
  Mnt as D,
  QN as O,
  ZN as k,
  _nt as A,
  _pt as j,
  cE as M,
  gpt as N,
  sE as P,
} from "./app-initial-69cd8dbddec5.js";
import { r as F, t as I } from "./chatgpt-ecosystem-widget-3680ccf27680.js";
import {
  n as L,
  r as R,
} from "./chatgpt-ecosystem-widget-resource-60da0e38a037.js";
function z(e) {
  let t = (0, V.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, U.jsx)(k, {
          route: W,
          children: (0, U.jsx)(P, { children: (0, U.jsx)(B, { ...e }) }),
        })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function B(e) {
  let i = (0, V.c)(38),
    {
      accountId: a,
      connectorId: o,
      widget: l,
      widgetOwnsCloseButton: d,
      widthHint: f,
      source: p,
      signal: _,
      onClose: y,
    } = e,
    b = d !== void 0 && d,
    C = S(t),
    w = m(),
    [T] = (0, H.useState)(E),
    [O] = (0, H.useState)(x),
    k = g(D, O),
    A = `connectors://${o}`,
    j;
  i[0] !== a || i[1] !== o || i[2] !== O || i[3] !== A || i[4] !== l.template
    ? ((j = {
        mcpAppId: O,
        accountId: a,
        connectorId: o,
        hostId: n,
        appUri: A,
        template: l.template,
      }),
      (i[0] = a),
      (i[1] = o),
      (i[2] = O),
      (i[3] = A),
      (i[4] = l.template),
      (i[5] = j))
    : (j = i[5]);
  let { data: M, isError: P, refetch: F } = g(L, j),
    R;
  i[6] === w
    ? (R = i[7])
    : ((R = w.formatMessage({
        id: `connector.postConnect.widget.title`,
        defaultMessage: `Set up app`,
        description: `Accessible title of the optional app setup dialog shown after connecting an app`,
      })),
      (i[6] = w),
      (i[7] = R));
  let z = R,
    B;
  i[8] !== a || i[9] !== o || i[10] !== y || i[11] !== C || i[12] !== _
    ? ((B = N({
        scope: C,
        appUri: `connectors://${o}`,
        chatGptConversationId: null,
        accountId: a,
        signal: _,
        messageId: null,
        originMetadata: { attribution_id: o },
      })),
      (B.onRequestClose = y),
      (B.displayMode = `modal`),
      (i[8] = a),
      (i[9] = o),
      (i[10] = y),
      (i[11] = C),
      (i[12] = _),
      (i[13] = B))
    : (B = i[13]);
  let W;
  i[14] !== p || i[15] !== l.viewParams
    ? ((W = { ...l.viewParams, onboardingSource: p }),
      (i[14] = p),
      (i[15] = l.viewParams),
      (i[16] = W))
    : (W = i[16]);
  let G = W,
    K = !b || !k,
    q;
  i[17] === y
    ? (q = i[18])
    : ((q = (e) => {
        e || y();
      }),
      (i[17] = y),
      (i[18] = q));
  let J;
  i[19] !== M || i[20] !== z
    ? ((J = M == null && (0, U.jsx)(v, { className: `sr-only`, children: z })),
      (i[19] = M),
      (i[20] = z),
      (i[21] = J))
    : (J = i[21]);
  let Y;
  i[22] !== B ||
  i[23] !== o ||
  i[24] !== T ||
  i[25] !== M ||
  i[26] !== P ||
  i[27] !== O ||
  i[28] !== G ||
  i[29] !== F ||
  i[30] !== l.template
    ? ((Y =
        M == null
          ? (0, U.jsx)(`div`, {
              className: `flex h-full flex-col items-center justify-center gap-3`,
              role: `status`,
              children: P
                ? (0, U.jsxs)(U.Fragment, {
                    children: [
                      (0, U.jsx)(c, {
                        id: `connector.postConnect.loadError`,
                        defaultMessage: `Couldn’t load app setup`,
                        description: `Error shown when the optional setup widget fails to load after connecting an app`,
                      }),
                      (0, U.jsx)(s, {
                        color: `secondary`,
                        onClick: () => void F(),
                        children: (0, U.jsx)(c, {
                          id: `connector.postConnect.retry`,
                          defaultMessage: `Try again`,
                          description: `Retries loading the optional post-connect setup widget`,
                        }),
                      }),
                    ],
                  })
                : (0, U.jsx)(r, {}),
            })
          : (0, U.jsx)(I, {
              inDialog: !0,
              lifetime: `component`,
              conversationId: u(T),
              hostId: n,
              mcpAppId: O,
              result: {
                ...M,
                toolResult: { content: [], structuredContent: G },
                mcpAppHostAdapter: B,
                request: {
                  appUri: `connectors://${o}`,
                  chatGptThreadId: T,
                  template: l.template,
                  toolName: ``,
                  toolInput: {},
                  viewParams: G,
                },
              },
            })),
      (i[22] = B),
      (i[23] = o),
      (i[24] = T),
      (i[25] = M),
      (i[26] = P),
      (i[27] = O),
      (i[28] = G),
      (i[29] = F),
      (i[30] = l.template),
      (i[31] = Y))
    : (Y = i[31]);
  let X;
  return (
    i[32] !== K || i[33] !== q || i[34] !== J || i[35] !== Y || i[36] !== f
      ? ((X = (0, U.jsxs)(h, {
          open: !0,
          size: `editor`,
          widthHint: f,
          shouldIgnoreClickOutside: !0,
          showDialogClose: K,
          onOpenChange: q,
          children: [J, Y],
        })),
        (i[32] = K),
        (i[33] = q),
        (i[34] = J),
        (i[35] = Y),
        (i[36] = f),
        (i[37] = X))
      : (X = i[37]),
    X
  );
}
var V, H, U, W;
function G() {
  return (G = e(() => {
    ((V = C()),
      b(),
      T(),
      (H = _()),
      d(),
      F(),
      R(),
      i(),
      j(),
      p(),
      w(),
      a(),
      A(),
      M(),
      f(),
      O(),
      o(),
      (U = y()),
      (W = l({ pathname: `/plugins`, routeTemplate: `/plugins` })));
  }))();
}
export { G as n, z as t };
//# sourceMappingURL=dialog-498b292d2162.js.map
