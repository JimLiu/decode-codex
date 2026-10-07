import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Din as n,
  GJt as r,
  GS as i,
  KJt as a,
  KS as o,
  ME as s,
  Nin as c,
  Oin as l,
  PE as u,
  US as d,
  WS as f,
  YS as p,
  ZS as m,
  _7t as h,
  cfn as g,
  eC as _,
  eln as v,
  f7t as y,
  m7t as b,
  sfn as x,
  tC as S,
  y7t as C,
} from "./app-shared-122c56612a72.js";
import { avn as w, evn as T, nvn as E } from "./app-initial-69cd8dbddec5.js";
import { On as D, kn as O } from "./app-primary-1a9a7a89414a.js";
function k(e) {
  let n = (0, A.c)(40),
    {
      canDisable: r,
      featureName: a,
      isUpdating: l,
      onOpenChange: u,
      onManage: p,
      onTurnOff: h,
    } = e,
    g;
  n[0] === a
    ? (g = n[1])
    : ((g =
        a == null
          ? (0, j.jsx)(c, { ...M.title })
          : (0, j.jsx)(c, { ...M.blockedTitle, values: { featureName: a } })),
      (n[0] = a),
      (n[1] = g));
  let v = g,
    y;
  n[2] === a
    ? (y = n[3])
    : ((y =
        a == null
          ? (0, j.jsx)(c, { ...M.description })
          : (0, j.jsx)(c, {
              ...M.blockedDescription,
              values: { featureName: a },
            })),
      (n[2] = a),
      (n[3] = y));
  let b = y,
    x = a == null,
    S;
  n[4] === v
    ? (S = n[5])
    : ((S = (0, j.jsx)(_, { className: `sr-only`, children: v })),
      (n[4] = v),
      (n[5] = S));
  let C;
  n[6] === b
    ? (C = n[7])
    : ((C = (0, j.jsx)(t, { className: `sr-only`, children: b })),
      (n[6] = b),
      (n[7] = C));
  let w;
  n[8] === h
    ? (w = n[9])
    : ((w = (e) => {
        (e.preventDefault(), e.stopPropagation(), h());
      }),
      (n[8] = h),
      (n[9] = w));
  let T;
  n[10] !== b || n[11] !== v
    ? ((T = (0, j.jsx)(o, {
        children: (0, j.jsx)(i, { title: v, subtitle: b }),
      })),
      (n[10] = b),
      (n[11] = v),
      (n[12] = T))
    : (T = n[12]);
  let E;
  n[13] !== a || n[14] !== p || n[15] !== u
    ? ((E = a == null ? p : () => u(!1)),
      (n[13] = a),
      (n[14] = p),
      (n[15] = u),
      (n[16] = E))
    : (E = n[16]);
  let D;
  n[17] === a
    ? (D = n[18])
    : ((D =
        a == null
          ? (0, j.jsx)(c, {
              id: `chatgptConversations.lockdown.dialog.manage`,
              defaultMessage: `Manage lockdown`,
              description: `Button that opens Security settings to manage account-wide Lockdown mode`,
            })
          : (0, j.jsx)(c, {
              id: `chatgptConversations.lockdown.dialog.keepOn`,
              defaultMessage: `Keep Lockdown on`,
              description: `Dismiss the blocked-feature explanation without changing Lockdown mode`,
            })),
      (n[17] = a),
      (n[18] = D));
  let O;
  n[19] !== l || n[20] !== E || n[21] !== D
    ? ((O = (0, j.jsx)(s, {
        color: `outline`,
        disabled: l,
        size: `dialogAction`,
        type: `button`,
        onClick: E,
        children: D,
      })),
      (n[19] = l),
      (n[20] = E),
      (n[21] = D),
      (n[22] = O))
    : (O = n[22]);
  let k = !r,
    N;
  n[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, j.jsx)(c, {
        id: `chatgptConversations.lockdown.dialog.turnOff`,
        defaultMessage: `Turn off for this chat`,
        description: `Button that disables Lockdown mode only for the current chat`,
      })),
      (n[23] = N))
    : (N = n[23]);
  let P;
  n[24] !== l || n[25] !== k
    ? ((P = (0, j.jsx)(s, {
        disabled: k,
        loading: l,
        size: `dialogAction`,
        type: `submit`,
        children: N,
      })),
      (n[24] = l),
      (n[25] = k),
      (n[26] = P))
    : (P = n[26]);
  let F;
  n[27] !== O || n[28] !== P
    ? ((F = (0, j.jsx)(o, {
        children: (0, j.jsxs)(f, { className: `flex-wrap`, children: [O, P] }),
      })),
      (n[27] = O),
      (n[28] = P),
      (n[29] = F))
    : (F = n[29]);
  let I;
  n[30] !== F || n[31] !== w || n[32] !== T
    ? ((I = (0, j.jsxs)(d, { as: `form`, onSubmit: w, children: [T, F] })),
      (n[30] = F),
      (n[31] = w),
      (n[32] = T),
      (n[33] = I))
    : (I = n[33]);
  let L;
  return (
    n[34] !== u || n[35] !== I || n[36] !== x || n[37] !== S || n[38] !== C
      ? ((L = (0, j.jsxs)(m, {
          open: !0,
          onOpenChange: u,
          showDialogClose: x,
          size: `compact`,
          children: [S, C, I],
        })),
        (n[34] = u),
        (n[35] = I),
        (n[36] = x),
        (n[37] = S),
        (n[38] = C),
        (n[39] = L))
      : (L = n[39]),
    L
  );
}
var A, j, M;
function N() {
  return (N = e(() => {
    ((A = x()),
      l(),
      u(),
      S(),
      p(),
      (j = v()),
      (M = n({
        blockedDescription: {
          id: `chatgptConversations.lockdown.dialog.blockedDescription`,
          defaultMessage: `Lockdown mode limits features that can connect to the web, external services, or custom tools. Turn it off for this chat to use {featureName}.`,
          description: `Explanation of why a selected feature is blocked and the option to disable Lockdown for this chat only`,
        },
        blockedTitle: {
          id: `chatgptConversations.lockdown.dialog.blockedTitle`,
          defaultMessage: `{featureName} is unavailable in Lockdown mode`,
          description: `Title explaining why the selected feature cannot be used while Lockdown mode is enabled`,
        },
        title: {
          id: `chatgptConversations.lockdown.dialog.title`,
          defaultMessage: `Lockdown mode is on for this chat`,
          description: `Title of the dialog explaining the current chat's Lockdown restrictions`,
        },
        description: {
          id: `chatgptConversations.lockdown.dialog.description`,
          defaultMessage: `Lockdown mode limits features that can connect to the web, external services, or custom tools. If you turn it off for this chat, you can turn it back on anytime from the More menu in the top-right corner.`,
          description: `Explanation of Lockdown mode and how to restore it after disabling it for one chat`,
        },
      })));
  }))();
}
function P(e) {
  let t = (0, F.c)(20),
    {
      canDisable: n,
      conversationId: i,
      featureName: a,
      onClose: o,
      onManage: s,
    } = e,
    c = b(r),
    l = C(T),
    u = h(E, i),
    [d, f] = (0, I.useState)(!1),
    p;
  t[0] !== n ||
  t[1] !== u ||
  t[2] !== i ||
  t[3] !== l ||
  t[4] !== d ||
  t[5] !== o ||
  t[6] !== c
    ? ((p = async () => {
        !d && l && u && n && (f(!0), (await O(c, i, !0)) && o(), f(!1));
      }),
      (t[0] = n),
      (t[1] = u),
      (t[2] = i),
      (t[3] = l),
      (t[4] = d),
      (t[5] = o),
      (t[6] = c),
      (t[7] = p))
    : (p = t[7]);
  let m = p,
    g = l && u && n,
    _ = s ?? o,
    v;
  t[8] !== d || t[9] !== o
    ? ((v = (e) => {
        !e && !d && o();
      }),
      (t[8] = d),
      (t[9] = o),
      (t[10] = v))
    : (v = t[10]);
  let y;
  t[11] === m ? (y = t[12]) : ((y = () => void m()), (t[11] = m), (t[12] = y));
  let x;
  return (
    t[13] !== a ||
    t[14] !== d ||
    t[15] !== g ||
    t[16] !== _ ||
    t[17] !== v ||
    t[18] !== y
      ? ((x = (0, L.jsx)(k, {
          canDisable: g,
          featureName: a,
          isUpdating: d,
          onManage: _,
          onOpenChange: v,
          onTurnOff: y,
        })),
        (t[13] = a),
        (t[14] = d),
        (t[15] = g),
        (t[16] = _),
        (t[17] = v),
        (t[18] = y),
        (t[19] = x))
      : (x = t[19]),
    x
  );
}
var F, I, L;
function R() {
  return (R = e(() => {
    ((F = x()), y(), (I = g()), a(), D(), N(), w(), (L = v()));
  }))();
}
R();
export { P as ChatGptConsumerLockdownDialogController };
//# sourceMappingURL=dialog-controller-daac13b29138.js.map
