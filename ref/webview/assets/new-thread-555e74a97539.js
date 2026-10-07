const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chatgpt-mcp-app-new-thread-efa72bc20e69.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./new-thread-toast-f2a7d58c30af.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  ANt as r,
  BPt as i,
  Eln as a,
  KNt as o,
  NNt as s,
  Oln as c,
  Qun as l,
  UJt as u,
  UN as d,
  UTt as f,
  UYt as p,
  WJt as m,
  aFt as h,
  cFt as g,
  cdn as _,
  ckt as v,
  fFt as y,
  ikt as b,
  jln as x,
  kln as S,
  ldn as C,
  mkt as w,
  rFt as T,
  vYt as E,
  zPt as D,
} from "./app-shared-122c56612a72.js";
import {
  Hrt as O,
  Ix as k,
  JRt as A,
  KRt as j,
  K_t as ee,
  Lx as M,
  Odn as N,
  U_t as P,
  V_t as F,
  Vrt as I,
  _8t as L,
  _Zt as R,
  iP as z,
  mRt as B,
  mht as V,
  pRt as H,
  pht as U,
  qRt as W,
  q_t as G,
  vZt as K,
} from "./app-initial-69cd8dbddec5.js";
import { el as q, tl as J } from "./app-primary-1a9a7a89414a.js";
import { n as Y, t as X } from "./new-thread-toast-f2a7d58c30af.js";
async function Z(
  e,
  { context: t, destination: n, sourceName: o, toolOrigin: s, signal: c },
) {
  let d = e.get(v),
    f = e.get(b),
    m = () => !c.aborted && d === e.get(v) && f === e.get(b),
    _ = () => {
      if ((c.throwIfAborted(), !m()))
        throw new DOMException(`The app account changed`, `AbortError`);
    };
  if ((_(), n.kind === `chatgpt`)) {
    let { createChatGptMcpAppThread: r } = await l(
      async () => {
        let { createChatGptMcpAppThread: e } = await import(
          `./chatgpt-mcp-app-new-thread-efa72bc20e69.js`
        );
        return { createChatGptMcpAppThread: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]),
      import.meta.url,
    );
    return r(e, {
      context: t,
      conversationOrigin: n.conversationOrigin,
      sourceName: o,
      toolOrigin: s,
      signal: c,
      isCurrent: m,
      assertCurrent: _,
    });
  }
  if (ee(t).responseItems.length > 0) throw Error(a);
  let { hostId: y } = n,
    x = e.get(i),
    w = x.formatMessage({
      id: `composer.submit.imageInputsUnsupported`,
      defaultMessage: `Remove images or switch models to send this message`,
      description: `Message shown when submit is blocked due to unsupported image inputs`,
    }),
    T = () => {
      if ((_(), y === `local` || y === `durable`)) return;
      let t = e.get(r, y),
        n = null;
      if (
        (t.status === `disconnected` || t.status === `unavailable`
          ? (n = `remote-disconnected`)
          : e.get(g, y)?.code === `login-required` &&
            (n = `remote-login-required`),
        n != null)
      )
        throw Error(
          q({ submitBlockReason: n, intl: x, imageInputUnsupportedReason: w }),
        );
    };
  T();
  let E = `projectless`,
    D = [`~`];
  if (D.length === 0) throw Error(`The new conversation has no workspace`);
  let M = await R(D, { hostId: y, prompt: t.prompt, signal: c });
  if (M.cwd == null) throw Error(`The new conversation has no workspace`);
  let N = await F({
    scope: e,
    context: t,
    prompt: t.prompt,
    ...M,
    cwd: M.cwd,
    hostId: y,
    threadCreationHostId: y,
    agentMode: `auto`,
    shouldSendPermissionOverrides: !1,
    serviceTier: await V(e, y, null),
    collaborationMode: null,
    workspaceKind: E,
  });
  if (
    (T(),
    N.input.some(({ type: e }) => e === `image` || e === `localImage`) ||
      (t.untrustedAppMessage?.imageUrls?.length ?? 0) > 0 ||
      t.mcpAppModelContextAttachments?.some((e) => S(e).length > 0))
  ) {
    let { data: t } = await u(e, y).sendRequest(`model/list`, {
        includeHidden: !0,
        cursor: null,
        limit: 100,
      }),
      n =
        N.collaborationMode?.settings.model ??
        (typeof N.configOverrides?.model == `string`
          ? N.configOverrides.model
          : N.config.model);
    if (
      t
        .find((e) => (n == null ? e.isDefault : e.model === n))
        ?.inputModalities?.includes(`image`) === !1
    )
      throw Error(w);
  }
  let P =
      y === `local`
        ? await k({
            scope: e,
            allowPermissionSelection: !0,
            hostId: y,
            cwd: M.cwd,
            model: null,
            permissionProfileId: void 0,
            workspaceKind: E,
            workspaceRoots: M.workspaceRoots,
            sourcePermissionSelection: null,
            isDelegated: !1,
          })
        : { useAppServerPermissionDefault: !0 },
    I = p(t.prompt) ?? void 0,
    z = async (t, n) => {
      if (n != null)
        try {
          (await u(e, y).setThreadTitle(t, n), O(e, t));
        } catch (e) {
          C.warning(`Created task title update failed`, {
            safe: { conversationId: t },
            sensitive: { error: e },
          });
        }
    },
    B = (0, Q.default)(async (t) => {
      try {
        (await z(t, I), await L(e, null, t));
      } catch (e) {
        C.warning(`Created task metadata failed`, {
          safe: { conversationId: t },
          sensitive: { error: e },
        });
      }
    });
  T();
  let U = await A(
    e,
    y,
    {
      ...H(N),
      permissionsConfig: void 0,
      approvalsReviewer: void 0,
      permissionSelection: void 0,
      useAppServerPermissionDefault: void 0,
      ...P,
      threadSource: `mcp_app_follow_up`,
      turnTrigger: `mcp_app_new_thread`,
      ...(I == null ? {} : { initialTitle: I, skipAutoTitleGeneration: !0 }),
    },
    {
      beforeFirstTurn: T,
      onSettled: async (e) => {
        e.status === `created` && (await B(e.conversationId));
      },
    },
  );
  U.status === `created` && (await B(U.conversationId));
  let W = j(e, U);
  if (W != null) throw W;
  U.status === `created` && Y(e, o, () => h(e, U.conversationId, y));
}
var Q;
function $() {
  return ($ = e(() => {
    ((Q = t(N(), 1)),
      E(),
      x(),
      c(),
      I(),
      T(),
      m(),
      s(),
      y(),
      W(),
      M(),
      U(),
      w(),
      B(),
      G(),
      P(),
      X(),
      J(),
      D(),
      K(),
      d(),
      f(),
      o(),
      z(),
      _(),
      n());
  }))();
}
$();
export { Z as createMcpAppThread };
//# sourceMappingURL=new-thread-555e74a97539.js.map
