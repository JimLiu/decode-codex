import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  Din as n,
  FG as r,
  GMt as i,
  HMt as a,
  Nin as o,
  Oin as s,
  PG as c,
  Uz as l,
  WMt as u,
  Y5t as d,
  Zft as f,
  _7t as p,
  cft as m,
  eln as h,
  f7t as g,
  kDt as _,
  mDt as v,
  n7t as y,
  njt as b,
  pDt as x,
  sfn as S,
  y7t as C,
} from "./app-shared-122c56612a72.js";
import {
  B0t as w,
  B7 as T,
  H7 as E,
  IAn as D,
  RAn as ee,
  Uln as te,
  V7 as ne,
  Vln as O,
  Wxn as k,
  Zkn as A,
  q0t as j,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ff as M,
  If as N,
  my as P,
  py as F,
} from "./app-primary-1a9a7a89414a.js";
function I(e) {
  let t = (0, R.c)(14),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ conversationId: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] !== n || t[4] !== r.children
    ? ((i = (0, z.jsx)(L, {
        conversationId: n,
        exclude: !0,
        children: r.children,
      })),
      (t[3] = n),
      (t[4] = r.children),
      (t[5] = i))
    : (i = t[5]);
  let a;
  t[6] !== r || t[7] !== i
    ? ((a = (0, z.jsx)(ne, { ...r, children: i })),
      (t[6] = r),
      (t[7] = i),
      (t[8] = a))
    : (a = t[8]);
  let o;
  t[9] === r
    ? (o = t[10])
    : ((o = (0, z.jsx)(T, { ...r })), (t[9] = r), (t[10] = o));
  let s;
  return (
    t[11] !== a || t[12] !== o
      ? ((s = (0, z.jsxs)(z.Fragment, { children: [a, o] })),
        (t[11] = a),
        (t[12] = o),
        (t[13] = s))
      : (s = t[13]),
    s
  );
}
function L(e) {
  let t = (0, R.c)(4),
    { children: n, conversationId: r, exclude: i } = e,
    a = i !== void 0 && i,
    o = p(P, r),
    s;
  return (
    t[0] !== n || t[1] !== a || t[2] !== o
      ? ((s = o === a ? null : (0, z.jsx)(z.Fragment, { children: n })),
        (t[0] = n),
        (t[1] = a),
        (t[2] = o),
        (t[3] = s))
      : (s = t[3]),
    s
  );
}
var R, z;
function B() {
  return (B = e(() => {
    ((R = S()), g(), F(), E(), (z = h()));
  }))();
}
function V(e) {
  let t = (0, X.c)(6),
    n = e.placement === `home` ? `empty:hidden` : void 0,
    r = e.placement ?? `thread`,
    i;
  t[0] === e
    ? (i = t[1])
    : ((i = (0, Z.jsx)(H, { ...e })), (t[0] = e), (t[1] = i));
  let a;
  return (
    t[2] !== n || t[3] !== r || t[4] !== i
      ? ((a = (0, Z.jsx)(M, { className: n, placement: r, children: i })),
        (t[2] = n),
        (t[3] = r),
        (t[4] = i),
        (t[5] = a))
      : (a = t[5]),
    a
  );
}
function H(e) {
  let t = (0, X.c)(15),
    {
      conversationId: n,
      hasUserMessage: r,
      isTemporaryChat: i,
      placement: a,
      regulatedConnectorKindOverride: o,
    } = e,
    s = a === void 0 ? `thread` : a,
    { search: c } = y(),
    { data: l } = j(),
    u;
  t[0] !== r || t[1] !== i || t[2] !== s || t[3] !== c
    ? ((u = (i ?? v(c)) && !(r ?? s === `thread`)),
      (t[0] = r),
      (t[1] = i),
      (t[2] = s),
      (t[3] = c),
      (t[4] = u))
    : (u = t[4]);
  let d = u;
  if (l == null) return null;
  if (l.structure === `workspace`) {
    let e;
    return (
      t[5] !== l || t[6] !== n || t[7] !== d
        ? ((e = (0, Z.jsx)(J, {
            account: l,
            conversationId: n,
            isTemporaryChat: d,
          })),
          (t[5] = l),
          (t[6] = n),
          (t[7] = d),
          (t[8] = e))
        : (e = t[8]),
      e
    );
  }
  let f;
  return (
    t[9] !== l.id || t[10] !== n || t[11] !== s || t[12] !== o || t[13] !== d
      ? ((f = (0, Z.jsx)(U, {
          accountId: l.id,
          conversationId: n,
          isTemporaryChat: d,
          placement: s,
          regulatedConnectorKindOverride: o,
        })),
        (t[9] = l.id),
        (t[10] = n),
        (t[11] = s),
        (t[12] = o),
        (t[13] = d),
        (t[14] = f))
      : (f = t[14]),
    f
  );
}
function U(e) {
  let t = (0, X.c)(12),
    {
      accountId: n,
      conversationId: r,
      isTemporaryChat: a,
      placement: o,
      regulatedConnectorKindOverride: s,
    } = e,
    c = u(`1831960162`);
  if (!i(`1831960162`) && !c) {
    let e;
    return (
      t[0] !== n || t[1] !== r || t[2] !== a || t[3] !== o || t[4] !== s
        ? ((e = (0, Z.jsx)(W, {
            accountId: n,
            conversationId: r,
            isTemporaryChat: a,
            placement: o,
            regulatedConnectorKindOverride: s,
          })),
          (t[0] = n),
          (t[1] = r),
          (t[2] = a),
          (t[3] = o),
          (t[4] = s),
          (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  let l;
  return (
    t[6] !== r || t[7] !== a || t[8] !== o || t[9] !== s || t[10] !== c
      ? ((l = (0, Z.jsx)(G, {
          conversationId: r,
          isTemporaryChat: a,
          placement: o,
          regulatedConnectorKindOverride: s,
          showAiServiceDisclaimer: c,
        })),
        (t[6] = r),
        (t[7] = a),
        (t[8] = o),
        (t[9] = s),
        (t[10] = c),
        (t[11] = l))
      : (l = t[11]),
    l
  );
}
function W(e) {
  let t = (0, X.c)(6),
    {
      accountId: n,
      conversationId: i,
      isTemporaryChat: a,
      placement: o,
      regulatedConnectorKindOverride: s,
    } = e,
    { userId: c } = r(),
    l = C(f),
    { data: d } = C(D),
    p = c != null && l === n,
    m = u(p && (d == null || d.age_status === `under_18`) ? `1639821169` : !1);
  if (!p) return null;
  let h;
  return (
    t[0] !== i || t[1] !== a || t[2] !== o || t[3] !== s || t[4] !== m
      ? ((h = (0, Z.jsx)(G, {
          conversationId: i,
          isTemporaryChat: a,
          placement: o,
          regulatedConnectorKindOverride: s,
          showAiServiceDisclaimer: m,
        })),
        (t[0] = i),
        (t[1] = a),
        (t[2] = o),
        (t[3] = s),
        (t[4] = m),
        (t[5] = h))
      : (h = t[5]),
    h
  );
}
function G(e) {
  let t = (0, X.c)(10),
    {
      conversationId: n,
      isTemporaryChat: r,
      placement: i,
      regulatedConnectorKindOverride: a,
      showAiServiceDisclaimer: s,
    } = e,
    c = globalThis.window?.__CODEX_BROWSER_SIDE_CHAT__ === !0;
  if (r) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(o, { ...Q.temporaryChat })), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (s) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(o, { ...Q.aiService })), (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  if (a !== void 0) {
    if (a == null && (c || i === `home`)) return null;
    let e;
    t[2] === a
      ? (e = t[3])
      : ((e = (0, Z.jsx)(q, { regulatedConnectorKind: a })),
        (t[2] = a),
        (t[3] = e));
    let r = e,
      o = a != null || n == null,
      s;
    return (
      t[4] !== n || t[5] !== r || t[6] !== o
        ? ((s = o
            ? r
            : (0, Z.jsx)(I, { browser: !0, conversationId: n, children: r })),
          (t[4] = n),
          (t[5] = r),
          (t[6] = o),
          (t[7] = s))
        : (s = t[7]),
      s
    );
  }
  if (i === `home`) return null;
  let l;
  return (
    t[8] === n
      ? (l = t[9])
      : ((l = (0, Z.jsx)(K, { conversationId: n, isBrowserSideChat: c })),
        (t[8] = n),
        (t[9] = l)),
    l
  );
}
function K(e) {
  let t = (0, X.c)(6),
    { conversationId: n, isBrowserSideChat: r } = e,
    i = p(A, n ?? null);
  if (r && i == null) return null;
  let a;
  t[0] === i
    ? (a = t[1])
    : ((a = (0, Z.jsx)(q, { regulatedConnectorKind: i })),
      (t[0] = i),
      (t[1] = a));
  let o = a,
    s = i != null || n == null,
    c;
  return (
    t[2] !== n || t[3] !== o || t[4] !== s
      ? ((c = s
          ? o
          : (0, Z.jsx)(I, { browser: !0, conversationId: n, children: o })),
        (t[2] = n),
        (t[3] = o),
        (t[4] = s),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
function q(e) {
  let t = (0, X.c)(3),
    { regulatedConnectorKind: n } = e;
  if (n === `finance`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(o, { ...Q.finance })), (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n === `health`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(o, { ...Q.health })), (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let r;
  return (
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Z.jsx)(o, { ...Q.personal })), (t[2] = r))
      : (r = t[2]),
    r
  );
}
function J(e) {
  "use forget";
  let t = (0, X.c)(13),
    { account: n, conversationId: r, isTemporaryChat: i } = e,
    a = globalThis.window?.__CODEX_BROWSER_SIDE_CHAT__ === !0,
    { data: s } = p(b, n.id),
    { data: c } = p(_, n.id);
  if (s == null) return null;
  let l = s.account.workspace_type === `early-access`;
  if (!l && c == null) return null;
  let u = s.account.name ?? n.name,
    d;
  if (c?.beta_settings.training_allowed === !0) {
    let e;
    (t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(o, {
          ...Q.workspaceResearchPartner,
          values: { link: Y },
        })),
        (t[0] = e))
      : (e = t[0]),
      (d = e));
  } else if (l) {
    let e;
    (t[1] === u
      ? (e = t[2])
      : ((e =
          u == null
            ? (0, Z.jsx)(o, { ...Q.earlyAccessWorkspaceWithoutName })
            : (0, Z.jsx)(o, {
                ...Q.earlyAccessWorkspace,
                values: { workspaceName: u },
              })),
        (t[1] = u),
        (t[2] = e)),
      (d = e));
  } else if (i) {
    let e;
    (t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(o, { ...Q.workspaceTemporaryChat })), (t[3] = e))
      : (e = t[3]),
      (d = e));
  } else if (s.account.ekm_config != null) {
    if (n.plan_type === `k12`) {
      let e;
      (t[4] === u
        ? (e = t[5])
        : ((e =
            u == null
              ? (0, Z.jsx)(o, { ...Q.encryptedK12WorkspaceWithoutName })
              : (0, Z.jsx)(o, {
                  ...Q.encryptedK12Workspace,
                  values: { workspaceName: u },
                })),
          (t[4] = u),
          (t[5] = e)),
        (d = e));
    } else {
      let e;
      (t[6] === u
        ? (e = t[7])
        : ((e =
            u == null
              ? (0, Z.jsx)(o, { ...Q.encryptedWorkspaceWithoutName })
              : (0, Z.jsx)(o, {
                  ...Q.encryptedWorkspace,
                  values: { workspaceName: u },
                })),
          (t[6] = u),
          (t[7] = e)),
        (d = e));
    }
  } else if (n.plan_type === `k12`) {
    let e;
    (t[8] === u
      ? (e = t[9])
      : ((e =
          u == null
            ? (0, Z.jsx)(o, { ...Q.k12WorkspaceWithoutName })
            : (0, Z.jsx)(o, {
                ...Q.k12Workspace,
                values: { workspaceName: u },
              })),
        (t[8] = u),
        (t[9] = e)),
      (d = e));
  } else {
    if (a) return null;
    let e;
    if (
      (t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(o, { ...Q.workspace })), (t[10] = e))
        : (e = t[10]),
      (d = e),
      r != null)
    ) {
      let e;
      return (
        t[11] === r
          ? (e = t[12])
          : ((e = (0, Z.jsx)(I, {
              browser: !0,
              conversationId: r,
              children: d,
            })),
            (t[11] = r),
            (t[12] = e)),
        e
      );
    }
  }
  return d;
}
function Y(e) {
  return (0, Z.jsx)(O, {
    className: `cursor-interaction underline underline-offset-2 hover:text-default`,
    href: `https://help.openai.com/articles/20001245`,
    initiator: `open_in_browser_bridge`,
    isBrowserEnabled: !1,
    children: e,
  });
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = S()),
      g(),
      s(),
      d(),
      t(),
      c(),
      l(),
      ee(),
      k(),
      m(),
      x(),
      w(),
      te(),
      B(),
      a(),
      N(),
      (Z = h()),
      (Q = n({
        finance: {
          id: `mattressFinanceDisclaimer.composerDisclaimer`,
          defaultMessage: `ChatGPT can make mistakes and isn’t a licensed investment adviser or authorized to prepare tax returns.`,
          description: `Footer disclaimer shown below the ChatGPT Personal Finance chat composer on web and below the regular Chat composer after a Finance app, connector, or plugin is selected or invoked. Legal/regulatory context: U.S.-specific. ‘Licensed investment adviser’ refers to a regulated, licensed/registered professional (e.g., SEC/state registered). ‘Prepare tax returns’ means preparing and filing tax return documents for tax authorities (not ‘tax refunds’). Keep the tone as a legal disclaimer.`,
        },
        health: {
          id: `potion.footerDisclaimer.medicalDisclaimer`,
          defaultMessage: `ChatGPT can make mistakes and isn't intended for diagnosis or treatment. Consult a doctor for medical advice.`,
          description: `Medical disclaimer under the Health message composer`,
        },
        aiService: {
          id: `codex.composer.browserDisclaimer.aiService`,
          defaultMessage: `ChatGPT is AI and can make mistakes. Check important info.`,
          description: `Compact legal disclosure beside the ChatGPT composer on Home and in conversations for eligible personal-account users. It explicitly identifies ChatGPT as artificial intelligence and reminds users to verify important information. Keep both sentences together; the footer may wrap on narrow screens.`,
        },
        personal: {
          id: `codex.composer.browserDisclaimer`,
          defaultMessage: `ChatGPT can make mistakes. Check important info.`,
          description: `Compact legal disclosure above the browser conversation composer for a personal ChatGPT account, reminding users that AI responses may contain mistakes and important information should be checked.`,
        },
        temporaryChat: {
          id: `codex.composer.browserDisclaimer.temporaryChat`,
          defaultMessage: `For safety, we may keep a copy of this chat for up to 30 days.`,
          description: `Compact privacy disclosure above the browser composer before a personal-account user sends the first message in a temporary ChatGPT conversation, explaining its maximum safety-retention period.`,
        },
        workspace: {
          id: `codex.composer.browserDisclaimer.workspace`,
          defaultMessage: `ChatGPT can make mistakes. Workspace data isn't used to train models.`,
          description: `Compact legal and privacy disclosure above the browser composer for a Business or Enterprise workspace that has not opted in to model training, reassuring workspace members that their data is excluded from training.`,
        },
        workspaceResearchPartner: {
          id: `codex.composer.browserDisclaimer.workspaceResearchPartner`,
          defaultMessage: `ChatGPT can make mistakes. This workspace is opted in to the ChatGPT Business Research Partner Program. <link>Learn more</link>`,
          description: `Legal and privacy disclosure above the browser composer for a Business workspace opted in to sharing its data through the ChatGPT Business Research Partner Program. The <link> tag wraps a clickable Help Center article labeled Learn more.`,
        },
        earlyAccessWorkspace: {
          id: `codex.composer.browserDisclaimer.earlyAccessWorkspace`,
          defaultMessage: `ChatGPT can make mistakes. OpenAI uses {workspaceName} workspace data to train its models.`,
          description: `Legal and privacy disclosure above the browser composer for an early-access workspace whose data is used to train AI models. The {workspaceName} placeholder is the human-readable name of the current workspace.`,
        },
        earlyAccessWorkspaceWithoutName: {
          id: `codex.composer.browserDisclaimer.earlyAccessWorkspaceWithoutName`,
          defaultMessage: `ChatGPT can make mistakes. OpenAI uses your workspace data to train its models.`,
          description: `Legal and privacy disclosure above the browser composer for an early-access workspace whose data is used to train AI models when the workspace has no display name.`,
        },
        workspaceTemporaryChat: {
          id: `codex.composer.browserDisclaimer.workspaceTemporaryChat`,
          defaultMessage: `Workspace data isn't used to train models by default. For safety, we may keep a copy of this chat for up to 30 days.`,
          description: `Privacy disclosure above the browser composer before a workspace member sends the first message in a temporary ChatGPT conversation, explaining that workspace data is not used for model training and may be retained for safety for up to 30 days.`,
        },
        encryptedWorkspace: {
          id: `codex.composer.browserDisclaimer.encryptedWorkspace`,
          defaultMessage: `ChatGPT can make mistakes. OpenAI doesn't use {workspaceName} workspace data to train its models. The content of this workspace is encrypted with your organization managed keys.`,
          description: `Legal and privacy disclosure above the browser composer for a Business or Enterprise workspace protected by organization-managed cryptographic encryption keys. The {workspaceName} placeholder is the human-readable name of the current workspace.`,
        },
        encryptedWorkspaceWithoutName: {
          id: `codex.composer.browserDisclaimer.encryptedWorkspaceWithoutName`,
          defaultMessage: `ChatGPT can make mistakes. OpenAI doesn't use your workspace data to train its models. The content of this workspace is encrypted with your organization managed keys.`,
          description: `Legal and privacy disclosure above the browser composer for a Business or Enterprise workspace protected by organization-managed cryptographic encryption keys when the workspace has no display name.`,
        },
        k12Workspace: {
          id: `codex.composer.browserDisclaimer.k12Workspace`,
          defaultMessage: `ChatGPT for Teachers can make mistakes. OpenAI doesn't use {workspaceName} workspace data to train its models.`,
          description: `Legal and privacy disclosure above the browser composer for a ChatGPT for Teachers workspace, assuring educators that their workspace data is not used to train AI models. The {workspaceName} placeholder is the human-readable name of the school workspace.`,
        },
        k12WorkspaceWithoutName: {
          id: `codex.composer.browserDisclaimer.k12WorkspaceWithoutName`,
          defaultMessage: `ChatGPT for Teachers can make mistakes. OpenAI doesn't use your workspace data to train its models.`,
          description: `Legal and privacy disclosure above the browser composer for a ChatGPT for Teachers workspace without a display name, assuring educators that their workspace data is not used to train AI models.`,
        },
        encryptedK12Workspace: {
          id: `codex.composer.browserDisclaimer.encryptedK12Workspace`,
          defaultMessage: `ChatGPT for Teachers can make mistakes. OpenAI doesn't use {workspaceName} workspace data to train its models. The content of this workspace is encrypted with your organization managed keys.`,
          description: `Legal and privacy disclosure above the browser composer for a ChatGPT for Teachers workspace protected by organization-managed cryptographic encryption keys. The {workspaceName} placeholder is the human-readable name of the school workspace.`,
        },
        encryptedK12WorkspaceWithoutName: {
          id: `codex.composer.browserDisclaimer.encryptedK12WorkspaceWithoutName`,
          defaultMessage: `ChatGPT for Teachers can make mistakes. OpenAI doesn't use your workspace data to train its models. The content of this workspace is encrypted with your organization managed keys.`,
          description: `Legal and privacy disclosure above the browser composer for a ChatGPT for Teachers workspace protected by organization-managed cryptographic encryption keys when the school workspace has no display name.`,
        },
      })));
  }))();
}
export { H as n, $ as r, V as t };
//# sourceMappingURL=browser-composer-disclaimer-a4d189d4b9b7.js.map
