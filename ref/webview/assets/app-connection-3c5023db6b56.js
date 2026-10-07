import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bg as t,
  GJt as n,
  K$ as r,
  KJt as i,
  Nin as a,
  Oin as o,
  U$ as s,
  cfn as c,
  eln as l,
  f7t as u,
  ikt as d,
  lkt as f,
  m7t as p,
  mkt as m,
  sfn as h,
  y7t as g,
  zg as _,
} from "./app-shared-122c56612a72.js";
import {
  JB as v,
  YB as y,
  hyn as b,
  myn as x,
  nZt as S,
  tZt as C,
} from "./app-initial-69cd8dbddec5.js";
import { T as w, d as T } from "./query-41763ed4c2a9.js";
import {
  o as E,
  s as D,
  t as O,
} from "./app-connection-actions-36498f4c6a0f.js";
function k(e) {
  let r = (0, A.c)(59),
    {
      agentId: i,
      isPublished: o,
      accountId: c,
      app: l,
      shared: u,
      reauthLinkId: m,
      initialAction: h,
      prepareConnection: _,
      onConnected: y,
      onClose: x,
    } = e,
    S = p(n),
    w = t(),
    E = g(f),
    { markAppConnectOAuthPending: k } = b(),
    N = (0, j.useRef)(h ?? null),
    P = (0, j.useRef)(null),
    F;
  r[0] !== i || r[1] !== l.id || r[2] !== o || r[3] !== m || r[4] !== S
    ? ((F = (e, t) => {
        N.current != null &&
          (D(S, N.current, e, i, o, l.id, m ?? t),
          e !== T.CHATGPT_AGENT_BUILDER_ACTION_RESULT_STARTED &&
            (N.current = null));
      }),
      (r[0] = i),
      (r[1] = l.id),
      (r[2] = o),
      (r[3] = m),
      (r[4] = S),
      (r[5] = F))
    : (F = r[5]);
  let I = F,
    L;
  r[6] !== c ||
  r[7] !== l.id ||
  r[8] !== o ||
  r[9] !== m ||
  r[10] !== u ||
  r[11] !== E
    ? ((L = () => {
        let e = P.current;
        if (e == null || E == null)
          throw Error(`The agent draft was not saved before OAuth`);
        let t = {
          workspaceAgentConnection: {
            accountId: c,
            userId: E,
            agentId: e.agent.id,
            appId: l.id,
            shared: u,
            ...(m == null ? {} : { reauthLinkId: m }),
            draftRevision: e.draft_revision ?? null,
            analytics: N.current,
            isPublished: o,
          },
        };
        return {
          returnTo: s(e.agent.id),
          resumeTarget: {
            kind: `return-to-location-state`,
            successState: t,
            failureState: t,
          },
        };
      }),
      (r[6] = c),
      (r[7] = l.id),
      (r[8] = o),
      (r[9] = m),
      (r[10] = u),
      (r[11] = E),
      (r[12] = L))
    : (L = r[12]);
  let R = L,
    z;
  r[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = []), (r[13] = z))
    : (z = r[13]);
  let B;
  r[14] !== l.description ||
  r[15] !== l.id ||
  r[16] !== l.logoDarkUrl ||
  r[17] !== l.logoUrl ||
  r[18] !== l.name
    ? ((B = {
        id: l.id,
        name: l.name,
        description: l.description,
        logoUrl: l.logoUrl,
        logoUrlDark: l.logoDarkUrl,
        iconAssets: null,
        iconDarkAssets: null,
        distributionChannel: null,
        branding: null,
        appMetadata: null,
        labels: null,
        installUrl: null,
        isAccessible: !1,
        isEnabled: !0,
        pluginDisplayNames: z,
      }),
      (r[14] = l.description),
      (r[15] = l.id),
      (r[16] = l.logoDarkUrl),
      (r[17] = l.logoUrl),
      (r[18] = l.name),
      (r[19] = B))
    : (B = r[19]);
  let V;
  r[20] === l.id
    ? (V = r[21])
    : ((V = { connectorId: l.id, productSku: `HERMES` }),
      (r[20] = l.id),
      (r[21] = V));
  let H;
  r[22] !== c || r[23] !== w || r[24] !== _ || r[25] !== S || r[26] !== E
    ? ((H = async () =>
        E == null || !w() || S.get(d) !== c || S.get(f) !== E
          ? !1
          : ((P.current = await _()), w() && S.get(d) === c && S.get(f) === E)),
      (r[22] = c),
      (r[23] = w),
      (r[24] = _),
      (r[25] = S),
      (r[26] = E),
      (r[27] = H))
    : (H = r[27]);
  let U = m != null,
    W;
  r[28] === u
    ? (W = r[29])
    : ((W = u
        ? (0, M.jsx)(C, {
            type: `warning`,
            content: (0, M.jsx)(a, {
              id: `workspaceAgents.builder.apps.sharedConnectionDisclosure`,
              defaultMessage: `This agent will use your connected account for everyone who can use it. They may be able to view personal data or take actions through this account.`,
              description: `Warning before connecting an app account for shared use by an agent. Everyone with access to the agent can use the connected account through it.`,
            }),
          })
        : null),
      (r[28] = u),
      (r[29] = W));
  let G;
  r[30] !== I || r[31] !== x
    ? ((G = (e) => {
        e || (I(T.CHATGPT_AGENT_BUILDER_ACTION_RESULT_CANCELED), x());
      }),
      (r[30] = I),
      (r[31] = x),
      (r[32] = G))
    : (G = r[32]);
  let K;
  r[33] !== I || r[34] !== m
    ? ((K = () => {
        N.current ??
          ((N.current = O(m != null)),
          I(T.CHATGPT_AGENT_BUILDER_ACTION_RESULT_STARTED));
      }),
      (r[33] = I),
      (r[34] = m),
      (r[35] = K))
    : (K = r[35]);
  let q;
  r[36] === I
    ? (q = r[37])
    : ((q = () => I(T.CHATGPT_AGENT_BUILDER_ACTION_RESULT_FAILED)),
      (r[36] = I),
      (r[37] = q));
  let J;
  r[38] !== I || r[39] !== y || r[40] !== m
    ? ((J = async (e) => {
        (await y(m ?? e),
          I(T.CHATGPT_AGENT_BUILDER_ACTION_RESULT_SUCCEEDED, e));
      }),
      (r[38] = I),
      (r[39] = y),
      (r[40] = m),
      (r[41] = J))
    : (J = r[41]);
  let Y;
  r[42] !== l.id || r[43] !== R || r[44] !== k
    ? ((Y = (e) => {
        k({
          ...e,
          ...R(),
          appConnectOptions: { connectorId: l.id, productSku: `HERMES` },
        });
      }),
      (r[42] = l.id),
      (r[43] = R),
      (r[44] = k),
      (r[45] = Y))
    : (Y = r[45]);
  let X;
  return (
    r[46] !== R ||
    r[47] !== m ||
    r[48] !== K ||
    r[49] !== q ||
    r[50] !== J ||
    r[51] !== Y ||
    r[52] !== B ||
    r[53] !== V ||
    r[54] !== H ||
    r[55] !== U ||
    r[56] !== W ||
    r[57] !== G
      ? ((X = (0, M.jsx)(v, {
          app: B,
          appConnectOptions: V,
          beforeConnect: H,
          isReconnecting: U,
          reauthLinkId: m,
          postConnectSource: null,
          showConnectedToast: !1,
          waitForConnectedHandler: !0,
          connectionDisclosure: W,
          onOpenChange: G,
          onConnectStarted: K,
          onConnectFailed: q,
          onConnected: J,
          getOAuthResumeContext: R,
          onOAuthStarted: Y,
        })),
        (r[46] = R),
        (r[47] = m),
        (r[48] = K),
        (r[49] = q),
        (r[50] = J),
        (r[51] = Y),
        (r[52] = B),
        (r[53] = V),
        (r[54] = H),
        (r[55] = U),
        (r[56] = W),
        (r[57] = G),
        (r[58] = X))
      : (X = r[58]),
    X
  );
}
var A, j, M;
function N() {
  return (N = e(() => {
    ((A = h()),
      w(),
      u(),
      (j = c()),
      o(),
      x(),
      m(),
      S(),
      i(),
      y(),
      _(),
      r(),
      E(),
      (M = l()));
  }))();
}
N();
export { k as WorkspaceAgentAppConnection };
//# sourceMappingURL=app-connection-3c5023db6b56.js.map
