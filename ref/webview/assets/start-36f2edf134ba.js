const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./hosted-1b3d6d1445cb.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./target-ee6188f9174f.js",
      "./plugin-suggestion-lifecycle-715660ec5c9e.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $ft as n,
  $un as r,
  BPt as i,
  Gq as a,
  MKt as o,
  Qun as s,
  UJt as c,
  Uq as l,
  W$t as u,
  WJt as d,
  ZRt as f,
  Zft as p,
  gHt as m,
  lkt as h,
  mkt as g,
  vV as _,
  vYt as v,
  yV as y,
  zPt as b,
} from "./app-shared-122c56612a72.js";
import {
  Arn as x,
  Fx as S,
  JRt as C,
  KRt as w,
  Px as T,
  Rv as E,
  jrn as D,
  mht as O,
  pht as k,
  qRt as A,
  zv as j,
} from "./app-initial-69cd8dbddec5.js";
import { i as M, n as N, r as P, t as F } from "./target-ee6188f9174f.js";
async function I(e, n, r) {
  let { target: o } = n;
  t(e, m, { feature: `onboarding`, action: `setup_requested` });
  let c = x(n.plugin),
    l = _(n.plugin.plugin.id),
    d = e.get(i).formatMessage(
      {
        id: `plugins.onboarding.prompt`,
        defaultMessage: `Help me set up {plugin} with the {skill} skill`,
        description: `User message sent after choosing plugin setup; plugin and skill are clickable mentions`,
      },
      {
        plugin: a(`@${c}`, l),
        skill: a(
          `${o.type === `chatgpt` ? `@` : `$`}${n.skill.name}`,
          n.skill.path,
        ),
      },
    );
  if (
    !F(e, o) ||
    !e.get(M, o) ||
    (o.account != null &&
      (e.get(p) !== o.account.accountId || e.get(h) !== o.account.userId))
  )
    return {
      status: `failed`,
      message: e.get(i).formatMessage({
        id: `plugins.onboarding.startFailed`,
        defaultMessage: `Couldn’t start setup. Please try again`,
        description: `Error when starting a plugin setup conversation fails`,
      }),
    };
  if (o.type === `chatgpt`) {
    let { startChatGptPluginOnboarding: t } = await s(
      async () => {
        let { startChatGptPluginOnboarding: e } = await import(
          `./hosted-1b3d6d1445cb.js`
        );
        return { startChatGptPluginOnboarding: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
      import.meta.url,
    );
    return t(e, o, d);
  }
  let f = [
    { type: `mention`, name: c, path: l },
    { type: `skill`, name: n.skill.name, path: n.skill.path },
  ];
  if (o.conversationId != null) {
    let t = await O(e, o.hostId, null);
    await L(e, o);
    let n;
    try {
      await j(e, o.hostId, o.conversationId, {
        prompt: d,
        inputItems: f,
        turnTrigger: `plugin_onboarding`,
        serviceTier: t,
      });
    } catch (e) {
      n = u(e);
    }
    return { status: `started`, route: N(o, o.conversationId), message: n };
  }
  let g = (t) =>
      t.status === `failed`
        ? t
        : t.status === `created`
          ? {
              status: `started`,
              route: N(o, t.conversationId),
              message: w(e, t)?.message,
            }
          : { status: `outcome-unknown`, message: w(e, t).message },
    v = !1,
    y,
    b = async (e) => {
      ((y = e), v && (await r?.(g(e))));
    };
  if (o.hostId === `durable`) {
    let t = await C(
      e,
      o.hostId,
      {
        input: [{ type: `text`, text: d, text_elements: [] }, ...f],
        cwd: `~`,
        workspaceRoots: [`~`],
        workspaceKind: `projectless`,
        cloudThreadPrototype: !0,
        collaborationMode: null,
        serviceTier: null,
        useAppServerPermissionDefault: !0,
        turnTrigger: `plugin_onboarding`,
      },
      { onSettled: b },
    );
    return ((v = !0), g(y ?? t));
  }
  let S = await T({
    scope: e,
    additionalUserInput: f,
    model: void 0,
    thinking: void 0,
    prompt: d,
    target: { type: `projectless` },
    turnTrigger: `plugin_onboarding`,
    onSettled: b,
  });
  if (((v = !0), S.kind !== `creation`))
    throw Error(`Plugin setup requires a local conversation`);
  return g(y ?? S.result);
}
async function L(e, t) {
  let n = t.pendingElicitationReply;
  if (n != null)
    try {
      await c(e, t.hostId).replyWithMcpServerElicitationResponse(
        n.conversationId,
        n.requestId,
        n.response,
      );
    } catch {
      throw Error(
        e.get(i).formatMessage({
          id: `plugins.onboarding.installCompletionFailed`,
          defaultMessage: `Couldn’t complete installation. Please try again`,
          description: `Error when continuing after installation or starting setup cannot resume the conversation's pending plugin installation request`,
        }),
      );
    }
}
function R() {
  return (R = e(() => {
    (o(),
      v(),
      D(),
      S(),
      d(),
      E(),
      A(),
      k(),
      n(),
      g(),
      y(),
      l(),
      b(),
      f(),
      P(),
      r());
  }))();
}
export { R as n, I as r, L as t };
//# sourceMappingURL=start-36f2edf134ba.js.map
