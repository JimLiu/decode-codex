import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  $ft as n,
  GJt as r,
  HMt as i,
  KJt as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  QT as u,
  US as d,
  WMt as f,
  WS as p,
  XT as m,
  Y5t as h,
  YS as g,
  ZS as _,
  _7t as v,
  _B as y,
  cfn as b,
  eC as x,
  eln as S,
  ept as C,
  f7t as w,
  i7t as T,
  m7t as E,
  qMt as D,
  sfn as O,
  tC as k,
  vB as A,
  y7t as j,
} from "./app-shared-122c56612a72.js";
import { htt as M, mtt as N } from "./app-initial-69cd8dbddec5.js";
import {
  n as P,
  t as F,
} from "./hosted-plugin-creation-actions-49881e8cf4b3.js";
function I(e) {
  let t = (0, R.c)(17),
    { accountId: n, onClose: i } = e,
    a = E(r),
    o = T(),
    s = j(C),
    c = f(`2160578039`),
    l = f(`1663164947`),
    u = v(A, `2513446768`),
    d = D(),
    p = (0, z.useEffectEvent)(i),
    m;
  t[0] !== n || t[1] !== p || t[2] !== a
    ? ((m = () =>
        a.watch((e) => {
          let { get: t } = e;
          t(C) !== n && p();
        })),
      (t[0] = n),
      (t[1] = p),
      (t[2] = a),
      (t[3] = m))
    : (m = t[3]);
  let h;
  if (
    (t[4] !== n || t[5] !== a
      ? ((h = [n, a]), (t[4] = n), (t[5] = a), (t[6] = h))
      : (h = t[6]),
    (0, z.useEffect)(m, h),
    s !== n)
  )
    return null;
  let g;
  t[7] !== l || t[8] !== o || t[9] !== i || t[10] !== u || t[11] !== d
    ? ((g = (e) =>
        (0, B.jsx)(L, {
          canCreatePlugin: e.canCreatePlugin,
          isCreatingPlugin: e.isCreatingPlugin,
          isPluginCreatorEnabled: l,
          isPluginCreatorDisabledByAdmin: e.isPluginCreatorDisabledByAdmin,
          isWorkspacePluginUseDenied: e.isWorkspacePluginUseDenied,
          gptCreationDisabled: u?.get(`disable_gpt_creation`, !1) === !0,
          onClose: i,
          onCreatePlugin: e.onCreatePlugin,
          onCreateGpt: () => {
            d.getDynamicConfig(`2513446768`).get(`disable_gpt_creation`, !1) ||
              (i(), o(N));
          },
        })),
      (t[7] = l),
      (t[8] = o),
      (t[9] = i),
      (t[10] = u),
      (t[11] = d),
      (t[12] = g))
    : (g = t[12]);
  let _;
  return (
    t[13] !== c || t[14] !== i || t[15] !== g
      ? ((_ = (0, B.jsx)(F, {
          enabled: c,
          logSkillCreationEvent: !1,
          mode: `browse`,
          onNavigate: i,
          children: g,
        })),
        (t[13] = c),
        (t[14] = i),
        (t[15] = g),
        (t[16] = _))
      : (_ = t[16]),
    _
  );
}
function L(e) {
  let n = (0, R.c)(45),
    {
      canCreatePlugin: r,
      gptCreationDisabled: i,
      isCreatingPlugin: a,
      isPluginCreatorEnabled: c,
      isPluginCreatorDisabledByAdmin: l,
      isWorkspacePluginUseDenied: u,
      onClose: f,
      onCreatePlugin: h,
      onCreateGpt: g,
    } = e,
    v = a !== void 0 && a,
    y = c === void 0 || c,
    b = l !== void 0 && l,
    S = u !== void 0 && u,
    C;
  if (!y) {
    let e;
    (n[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, B.jsx)(s, {
          id: `chatgptConversations.gpts.create.creatorUnavailableTooltip`,
          defaultMessage: `Plugin Creator is not available for your account yet`,
          description: `Tooltip for the disabled Create plugin button in the GPT transition dialog when Plugin Creator has not been enabled for the account's feature rollout. Applies to personal and workspace accounts; this is not an administrator permission restriction. Complete explanation with no placeholders.`,
        })),
        (n[0] = e))
      : (e = n[0]),
      (C = e));
  } else if (S) {
    let e;
    (n[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, B.jsx)(s, {
          id: `chatgptConversations.gpts.create.workspacePluginUseDeniedTooltip`,
          defaultMessage: `Your workspace must allow you to use plugins to create a plugin. Contact your admin for access.`,
          description: `Tooltip for a disabled Create plugin action when the user lacks the workspace Use plugins permission. Explains the required permission and who can grant access. No placeholders.`,
        })),
        (n[1] = e))
      : (e = n[1]),
      (C = e));
  } else if (b) {
    let e;
    (n[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, B.jsx)(s, {
          id: `chatgptConversations.gpts.create.creatorDisabledByAdminTooltip`,
          defaultMessage: `You do not have permission to create a plugin via conversation. Contact your admin to enable Plugin Creator`,
          description: `Tooltip for a disabled Create plugin action when the workspace administrator has disabled Plugin Creator. Explains why conversation-based plugin creation is unavailable and who can enable it. No placeholders.`,
        })),
        (n[2] = e))
      : (e = n[2]),
      (C = e));
  }
  let w;
  n[3] === f
    ? (w = n[4])
    : ((w = (e) => {
        e || f();
      }),
      (n[3] = f),
      (n[4] = w));
  let T;
  n[5] !== r || n[6] !== h
    ? ((T = (e) => {
        (e.preventDefault(), r && h());
      }),
      (n[5] = r),
      (n[6] = h),
      (n[7] = T))
    : (T = n[7]);
  let E;
  n[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, B.jsx)(x, {
        className: `text-heading-lg leading-7 font-semibold select-none`,
        variant: `promotional`,
        children: (0, B.jsx)(s, {
          id: `chatgptConversations.gpts.create.pluginTitle`,
          defaultMessage: `Create a plugin instead`,
          description: `Heading directing users to create plugins during GPT retirement, including after GPT creation has been disabled`,
        }),
      })),
      (n[8] = E))
    : (E = n[8]);
  let D;
  n[9] !== r || n[10] !== i || n[11] !== v
    ? ((D =
        i &&
        !r &&
        !v &&
        (0, B.jsx)(s, {
          id: `chatgptConversations.gpts.create.unavailableDescription`,
          defaultMessage: `GPT creation is no longer available, and you don’t have access to create plugins`,
          description: `Visible explanation in an open GPT creation dialog when GPT creation has been retired and plugin creation is unavailable, including when access changes while the dialog is open. The Create plugin action is disabled, and the user can close the dialog.`,
        })),
      (n[9] = r),
      (n[10] = i),
      (n[11] = v),
      (n[12] = D))
    : (D = n[12]);
  let O;
  n[13] !== r || n[14] !== i || n[15] !== v
    ? ((O =
        i &&
        (r || v) &&
        (0, B.jsx)(s, {
          id: `chatgptConversations.gpts.create.pluginOnlyDescription`,
          defaultMessage: `You can no longer create GPTs. Plugins are the new home for custom tools.`,
          description: `Body of the plugin creation prompt after GPT creation is disabled. Only plugin creation is offered.`,
        })),
      (n[13] = r),
      (n[14] = i),
      (n[15] = v),
      (n[16] = O))
    : (O = n[16]);
  let k;
  n[17] === i
    ? (k = n[18])
    : ((k =
        !i &&
        (0, B.jsx)(s, {
          id: `chatgptConversations.gpts.create.pluginDescription`,
          defaultMessage: `Plugins are replacing GPTs as the home for custom tools. You can still create a GPT for now, but this option is going away.`,
          description: `Body of the dialog shown when a user starts creating a GPT. Explains that plugins are replacing GPTs, while GPT creation remains temporarily available without specifying a duration. The primary action creates a plugin and the secondary action continues to the GPT editor.`,
        })),
      (n[17] = i),
      (n[18] = k));
  let A;
  n[19] !== k || n[20] !== D || n[21] !== O
    ? ((A = (0, B.jsxs)(`div`, {
        className: `flex flex-col gap-4`,
        children: [
          E,
          (0, B.jsxs)(t, {
            className: `text-onboarding-body text-secondary select-none`,
            "aria-live": `polite`,
            children: [D, O, k],
          }),
        ],
      })),
      (n[19] = k),
      (n[20] = D),
      (n[21] = O),
      (n[22] = A))
    : (A = n[22]);
  let j = !r || void 0,
    M;
  n[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, B.jsx)(s, {
        id: `chatgptConversations.gpts.create.plugin`,
        defaultMessage: `Create plugin`,
        description: `Primary choice in the GPT transition prompt; sets up Plugin Creator and opens an editable, unsent conversation draft for creating a plugin`,
      })),
      (n[23] = M))
    : (M = n[23]);
  let N;
  n[24] !== v || n[25] !== j
    ? ((N = (0, B.jsx)(o, {
        className: `w-full`,
        "aria-disabled": j,
        "aria-busy": v,
        color: `primary`,
        loading: v,
        size: `promotionalAction`,
        type: `submit`,
        children: M,
      })),
      (n[24] = v),
      (n[25] = j),
      (n[26] = N))
    : (N = n[26]);
  let P;
  n[27] !== C || n[28] !== N
    ? ((P = (0, B.jsx)(m, {
        cloneCustomTrigger: !0,
        tooltipContent: C,
        children: N,
      })),
      (n[27] = C),
      (n[28] = N),
      (n[29] = P))
    : (P = n[29]);
  let F;
  n[30] !== i || n[31] !== g
    ? ((F = i
        ? null
        : (0, B.jsx)(o, {
            className: `w-full`,
            color: `ghostSecondary`,
            size: `promotionalLink`,
            type: `button`,
            onClick: g,
            children: (0, B.jsx)(s, {
              id: `chatgptConversations.gpts.create.gpt`,
              defaultMessage: `Create GPT`,
              description: `Secondary choice in the GPT transition prompt; closes the prompt and opens the existing GPT editor`,
            }),
          })),
      (n[30] = i),
      (n[31] = g),
      (n[32] = F))
    : (F = n[32]);
  let I;
  n[33] !== P || n[34] !== F
    ? ((I = (0, B.jsxs)(p, { className: `flex-col`, children: [P, F] })),
      (n[33] = P),
      (n[34] = F),
      (n[35] = I))
    : (I = n[35]);
  let L;
  n[36] !== A || n[37] !== I
    ? ((L = (0, B.jsxs)(`div`, {
        className: `flex flex-col gap-8 p-6 pt-14 text-center sm:p-10`,
        children: [A, I],
      })),
      (n[36] = A),
      (n[37] = I),
      (n[38] = L))
    : (L = n[38]);
  let z;
  n[39] !== L || n[40] !== T
    ? ((z = (0, B.jsx)(d, {
        as: `form`,
        variant: `chatgpt`,
        onSubmit: T,
        children: L,
      })),
      (n[39] = L),
      (n[40] = T),
      (n[41] = z))
    : (z = n[41]);
  let V;
  return (
    n[42] !== z || n[43] !== w
      ? ((V = (0, B.jsx)(_, {
          open: !0,
          variant: `centeredText`,
          size: `feature`,
          onOpenChange: w,
          children: z,
        })),
        (n[42] = z),
        (n[43] = w),
        (n[44] = V))
      : (V = n[44]),
    V
  );
}
var R, z, B;
function V() {
  return (V = e(() => {
    ((R = O()),
      M(),
      w(),
      (z = b()),
      c(),
      h(),
      n(),
      l(),
      k(),
      g(),
      u(),
      P(),
      a(),
      i(),
      y(),
      (B = S()));
  }))();
}
V();
export { I as GptCreatePluginPrompt };
//# sourceMappingURL=gpt-create-plugin-prompt-ff78f8a6727b.js.map
