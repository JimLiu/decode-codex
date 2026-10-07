import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  APt as n,
  Din as r,
  E_t as i,
  Gyt as a,
  Jvt as o,
  NPt as s,
  O5t as c,
  Oin as l,
  T_t as u,
  Tun as d,
  U6t as f,
  UJt as p,
  UPt as m,
  Uyt as h,
  V0t as ee,
  WJt as g,
  YPt as _,
  Yvt as v,
  eA as y,
  ebt as b,
  f7t as x,
  ikt as S,
  jyt as C,
  kun as w,
  lkt as T,
  m9t as E,
  mkt as D,
  nTt as te,
  qvt as O,
  rTt as k,
  v8t as A,
  vYt as j,
} from "./app-shared-122c56612a72.js";
import {
  AG as M,
  Bpt as N,
  LG as P,
  VG as F,
  Vpt as I,
  mht as L,
  nzt as R,
  pht as z,
  tzt as ne,
  vyn as B,
  zG as V,
} from "./app-initial-69cd8dbddec5.js";
import { cg as H, lg as U } from "./app-primary-1a9a7a89414a.js";
import { n as W, r as G, t as K } from "./pending-onboarding-54e847de375f.js";
async function q(
  e,
  n,
  {
    name: r,
    githubRepositories: i,
    networkPolicy: a,
    modelSettings: o,
    legacyEnvironmentId: s,
    repositoryNamesById: l,
    initialPrompt: f,
    existingConfig: m,
    onConfigurationCreated: h,
    onConfigurationReady: g,
    onConnected: _,
    onConversationReady: y,
    onOutcomeUnknown: b,
  },
) {
  let x = e.get(S),
    C = e.get(T);
  if (t?.environmentConfigs == null || x == null || C == null)
    throw Error(
      n.formatMessage({
        id: `restricted.environmentSetup.onboarding.unavailable`,
        defaultMessage: `Cloud environment setup is unavailable`,
        description: `Error when the Desktop environment onboarding service or account is unavailable`,
      }),
    );
  let w = Symbol(`service-tier-timeout`),
    D = await B(L(e, u(), o.model), w, Date.now() + 3e4);
  if (D === w)
    throw Error(
      n.formatMessage({
        id: `restricted.environmentSetup.onboarding.connectionTimeout`,
        defaultMessage: `Could not connect to cloud setup. Check your connection and try again`,
        description: `Error when the cloud app-server does not respond before creating an environment or setup task`,
      }),
    );
  Y(e, n, x, C);
  let k = await t.environmentConfigs.request(
    m == null
      ? {
          method: `POST`,
          accountId: x,
          userId: C,
          body:
            s == null
              ? {
                  name: r,
                  repositories: i.map(({ repository: e }) => ({
                    repository_id: e.id,
                    ref: e.default_branch,
                  })),
                  network_policy: a,
                  share_settings: `private`,
                  start_onboarding: !1,
                }
              : { legacy_environment_id: s, start_onboarding: !0 },
        }
      : { method: `GET`, accountId: x, userId: C, configId: m.id },
  );
  if (!k.ok)
    throw Error(
      n.formatMessage(
        {
          id: `restricted.environmentSetup.onboarding.createFailed`,
          defaultMessage: `Could not start cloud environment setup ({reason})`,
          description: `Error when the ASB environment onboarding request fails`,
        },
        { reason: k.status == null ? k.error : `HTTP ${k.status}` },
      ),
    );
  Y(e, n, x, C);
  let A = {
    ...k.config,
    onboarding_skill: k.config.onboarding_skill ?? m?.onboarding_skill,
  };
  h?.(A);
  let j =
      l ??
      Object.fromEntries(
        i.map(({ repository: e }) => [e.id, e.repository_full_name]),
      ),
    N =
      s == null
        ? i.map(({ repository: e }) => ({
            name: e.repository_full_name,
            ref: e.default_branch,
          }))
        : (A.draft ?? A).repositories.map(({ repository_id: e, ref: t }) => ({
            name: j[e] ?? e,
            ref: t,
          })),
    I =
      A.onboarding_skill == null
        ? (f ??
          (A.thread_id == null
            ? J(n, `cloud-environment-onboarding:setup`)
            : J(n)))
        : J(n, A.onboarding_skill),
    R = p(e, u()),
    z = [
      {
        type: `text`,
        text: `${JSON.stringify({ repositories: N })}\n\n${d}`,
        text_elements: [],
      },
      { type: `text`, text: I, text_elements: [] },
    ],
    V = (t) => {
      (Y(e, n, x, C),
        v(e, t, O(e, A.environment_id ?? null)),
        e.get(P, t) ??
          E(e, (e) => {
            (M(e, t, {
              name: A.name,
              repositories: N.map(({ name: e }) => e),
              githubRepository: i?.[0],
            }),
              F(e, t, {
                accountId: x,
                userId: C,
                configId: A.id,
                name: A.name,
                repositoryNamesById: j,
              }));
          }),
        g?.(t, I));
    };
  if (A.thread_id == null) {
    let t = ne(e, u()),
      r = ee(),
      i = await R.startConversation(
        {
          input: z,
          turnTrigger: `environment_onboarding`,
          skipAutoTitleGeneration: !0,
          initialTitle: n.formatMessage(Z.title, { environmentName: A.name }),
          cwd: `/workspace`,
          workspaceRoots: [`/workspace`, `/tmp`],
          collaborationMode: {
            mode: `default`,
            settings: {
              model: o.model,
              reasoning_effort: o.reasoningEffort,
              developer_instructions: null,
            },
          },
          serviceTier: D,
          serviceName: `codex_cloud`,
          mode: `default`,
          cloudThreadPrototype: !0,
          useAppServerPermissionDefault: !0,
        },
        {
          readThreadCreationInputs: async (r, i) => ({
            ...(await t.readCreationInputs(r, i)),
            readEnvironments: async () => (
              Y(e, n, x, C),
              {
                environments: [],
                usesDeferredEnvironment: !0,
                savedEnvironmentConfig: {
                  environmentConfigId: A.id,
                  onboarding: !0,
                  accountId: x,
                  userId: C,
                },
              }
            ),
          }),
          afterConversationCreated: async (e) => {
            ((A = { ...A, thread_id: e }),
              h?.(A),
              V(e),
              await R.setThreadTitle(
                e,
                n.formatMessage(Z.title, { environmentName: A.name }),
              ));
          },
          beforeFirstTurn: ({ conversationId: t }) => {
            (Y(e, n, x, C), _?.(), y?.(t));
          },
          onSettled: r.resolve,
        },
      );
    if (
      (i.status === `outcome-unknown` &&
        (b?.(i.requestId), (i = await r.promise)),
      i.status === `outcome-unknown`)
    )
      return { conversationId: null, config: A };
    if (i.status === `failed`) throw Error(i.message);
    if (
      i.firstTurn.status === `not-started` ||
      i.firstTurn.status === `rejected`
    )
      throw Error(i.firstTurn.message);
    return (Y(e, n, x, C), { conversationId: i.conversationId, config: A });
  }
  if (A.environment_id == null)
    throw Error(
      n.formatMessage({
        id: `restricted.environmentSetup.onboarding.missingTask`,
        defaultMessage: `The server saved the configuration but did not return a setup task`,
        description: `Error when an older ASB does not support environment onboarding`,
      }),
    );
  let H = c(A.thread_id);
  return (
    V(H),
    await R.resumeConversation(
      {
        conversationId: H,
        model: null,
        serviceTier: D,
        reasoningEffort: null,
        workspaceRoots: [`/workspace`, `/tmp`],
        collaborationMode: null,
        useAppServerPermissionDefault: !0,
      },
      { readResumeInputs: te(e, u()) },
    ),
    Y(e, n, x, C),
    _?.(),
    await R.updateThreadSettingsForNextTurn(H, {
      model: o.model,
      effort: o.reasoningEffort,
    }),
    Y(e, n, x, C),
    await R.setThreadTitle(
      H,
      n.formatMessage(Z.title, { environmentName: A.name }),
      { onlyIfUntitled: !0 },
    ),
    Y(e, n, x, C),
    y?.(H),
    await R.startTurn(H, {
      request: {
        turnTrigger: `environment_onboarding`,
        threadId: H,
        input: z,
        serviceTier: D,
      },
    }),
    Y(e, n, x, C),
    { conversationId: H, config: A }
  );
}
function J(e, t) {
  return t == null
    ? e.formatMessage(Z.prompt)
    : e.formatMessage(
        {
          id: `restricted.environmentSetup.onboarding.skillPrompt`,
          defaultMessage: `Use {skill} to set up this cloud environment`,
          description: `First onboarding message explicitly invoking the required setup skill. The skill placeholder is an exact invocation and must not be translated`,
        },
        { skill: `$${t}` },
      );
}
function Y(e, t, n, r) {
  if (e.get(S) !== n || e.get(T) !== r)
    throw Error(
      t.formatMessage({
        id: `restricted.environmentSetup.onboarding.accountChanged`,
        defaultMessage: `Your account changed while creating the environment`,
        description: `Error when the selected account changes during environment creation`,
      }),
    );
}
var X, Z;
function Q() {
  return (Q = e(() => {
    (x(),
      j(),
      w(),
      l(),
      g(),
      R(),
      k(),
      z(),
      D(),
      o(),
      i(),
      y(),
      V(),
      (X = `cloud-environment-onboarding:setup`),
      (Z = r({
        prompt: {
          id: `restricted.environmentSetup.onboarding.prompt`,
          defaultMessage: `First ask me what I want to get running and discuss any needed details with me. Wait for my response before setting up this cloud environment`,
          description: `First user message directing the setup agent to ask what the user wants to run and wait for their response before starting setup`,
        },
        title: {
          id: `restricted.environmentSetup.onboarding.title`,
          defaultMessage: `Set up {environmentName}`,
          description: `Sidebar title for the task that sets up the named cloud environment`,
        },
      })));
  }))();
}
function re(e, t, n) {
  let r = e.get(S),
    i = e.get(T);
  if (n.legacyEnvironmentId != null) {
    for (let [t, o] of e.get(G))
      if (
        o.accountId === r &&
        o.userId === i &&
        o.inputs.legacyEnvironmentId === n.legacyEnvironmentId &&
        e.get(a, t) != null
      )
        return t;
  }
  let o = A(),
    s = {
      hostId: u(),
      prompt: J(t, X),
      title: t.formatMessage(Z.title, { environmentName: n.name }),
      status: `queued`,
    };
  return (
    b(e, o, s),
    e.set(
      G,
      (t) =>
        new Map([
          ...[...t].filter(([t]) => e.get(a, t) != null),
          [
            o,
            {
              accountId: r,
              userId: i,
              name: n.name,
              inputs: { ...n, initialPrompt: s.prompt },
              config: null,
              conversationId: null,
              stage: `creating`,
            },
          ],
        ]),
    ),
    o
  );
}
async function ie(e, t, r, i) {
  let o = e.get(W, i),
    s = e.get(a, i);
  if (
    o == null ||
    s == null ||
    (s.status !== `queued` && s.status !== `failed`)
  )
    return;
  let c = { ...s, status: `creating` };
  E(e, () => {
    (b(e, i, c),
      e.set(G, (e) =>
        new Map(e).set(i, {
          ...o,
          stage: o.config == null ? `creating` : `connecting`,
        }),
      ));
  });
  let l = () =>
    e.get(a, i) === c && e.get(S) === o.accountId && e.get(T) === o.userId;
  function d() {
    e.set(G, (e) => {
      let t = new Map(e);
      return (t.delete(i), t);
    });
  }
  try {
    let a = await q(e, t, {
      ...o.inputs,
      existingConfig: o.config,
      onOutcomeUnknown: (t) => {
        l() &&
          ((c = { ...c, status: `outcome-unknown`, requestId: t }), b(e, i, c));
      },
      onConfigurationCreated: (t) => {
        l() &&
          e.set(G, (e) => {
            let n = e.get(i);
            return n == null ? e : new Map(e).set(i, { ...n, config: t });
          });
      },
      onConfigurationReady: (t, n) => {
        l() &&
          E(e, () => {
            ((c = { ...c, prompt: n }),
              b(e, i, c),
              e.set(G, (e) => {
                let n = e.get(i);
                return n == null
                  ? e
                  : new Map(e).set(i, {
                      ...n,
                      conversationId: t,
                      stage: `connecting`,
                    });
              }));
          });
      },
      onConnected: () => {
        l() &&
          e.set(G, (e) => {
            let t = e.get(i);
            return t == null
              ? e
              : new Map(e).set(i, { ...t, stage: `starting` });
          });
      },
      onConversationReady: (t) => {
        l() &&
          (C(e, { clientThreadId: i, conversationId: t, hostId: u() }),
          d(),
          e.get(n)?.pathname === f(i) && r(N(f(t), u()), { replace: !0 }));
      },
    });
    l() && a.conversationId != null && (b(e, i, null), d());
  } catch (n) {
    if (e.get(a, i) !== c) return;
    if (e.get(S) !== o.accountId || e.get(T) !== o.userId) {
      (b(e, i, null), d());
      return;
    }
    (b(e, i, e.get(G).has(i) ? { ...c, status: `failed` } : null),
      e.get(_).danger(H(n, t), {
        errorAnalytics: {
          toastId: `createDialog.CloudEnvironmentCreateDialog`,
        },
      }));
  }
}
function $() {
  return ($ = e(() => {
    (x(), j(), D(), U(), m(), i(), s(), h(), I(), Q(), K());
  }))();
}
export { re as n, ie as r, $ as t };
//# sourceMappingURL=pending-onboarding-actions-ed80884d5a95.js.map
