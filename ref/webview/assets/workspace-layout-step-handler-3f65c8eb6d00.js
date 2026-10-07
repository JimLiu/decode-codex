import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C$ as t,
  D$ as n,
  F$ as r,
  HE as i,
  Oin as a,
  P$ as o,
  Qcn as s,
  R7t as c,
  Rin as ee,
  S$ as l,
  VE as u,
  _7t as d,
  f7t as f,
  m7t as p,
  sfn as m,
  y$ as te,
  y7t as h,
} from "./app-shared-122c56612a72.js";
import {
  $nt as g,
  ALn as _,
  Ain as v,
  Cin as y,
  DFn as b,
  EFn as x,
  ELn as S,
  Fin as ne,
  GPn as C,
  Gin as w,
  HPn as re,
  Jan as T,
  KAn as E,
  KPn as D,
  Pin as O,
  Qin as ie,
  Sin as ae,
  Tin as k,
  Uin as A,
  Zan as j,
  _Gt as M,
  _Ln as N,
  ban as P,
  cLn as F,
  dLn as I,
  ert as oe,
  gGt as L,
  gan as R,
  iFn as z,
  qAn as B,
  ran as V,
  trt as H,
  wFn as U,
  xin as W,
} from "./app-initial-69cd8dbddec5.js";
import { n as G, t as K } from "./panel-visibility-ba347a4f2711.js";
import {
  i as se,
  r as ce,
  t as q,
} from "./view-control-labels-43d33e8f1343.js";
function J() {
  let e = (0, Y.c)(40),
    t = p(n),
    r = ee(),
    i;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = { name: `browser.in-app` }), (e[0] = i))
    : (i = e[0]);
  let a = d(u, i).isCapable,
    o = h(I),
    s = h(x),
    c = h(b),
    f = h(Z),
    m = h(k),
    g = h(Q),
    y = h(se),
    w = h(ce),
    T = y;
  if (m === `full`) {
    let t;
    (e[1] !== g || e[2] !== r
      ? ((t = g
          ? r.formatMessage({
              id: `threadWorkspace.layout.focusPreviousTab`,
              defaultMessage: `Focus previous tab`,
              description: `Command that returns from Chat to the previously selected content tab while preserving full view`,
            })
          : r.formatMessage({
              id: `threadWorkspace.layout.focusChat`,
              defaultMessage: `Focus Chat`,
              description: `Command that selects the Chat tab and focuses its composer while preserving full view`,
            })),
        (e[1] = g),
        (e[2] = r),
        (e[3] = t))
      : (t = e[3]),
      (T = t));
  }
  let E;
  e[4] === t
    ? (E = e[5])
    : ((E = () => M(t, `layout_command`, () => le(t))), (e[4] = t), (e[5] = E));
  let O = s && (o ? f : a),
    N;
  e[6] !== o || e[7] !== r || e[8] !== c
    ? ((N = o
        ? {
            title: r.formatMessage({
              id: `codex.command.stepWorkspaceLayout`,
              defaultMessage: `Cycle workspace layout`,
              description: `Command menu item that cycles between full, split, and hidden tabs`,
            }),
            description: c
              ? r.formatMessage({
                  id: `codex.commandDescription.stepPersistentWorkspaceLayout`,
                  defaultMessage: `Switch between full and split view`,
                  description: `Description for the layout command in a workspace whose tabs always stay visible`,
                })
              : r.formatMessage({
                  id: `codex.commandDescription.stepWorkspaceLayout`,
                  defaultMessage: `Step from full view to split view, hide tabs, or show tabs beside Chat`,
                  description: `Description for the command that steps down through workspace layouts and restores split view from hidden tabs`,
                }),
          }
        : {
            title: r.formatMessage({
              id: `codex.command.toggleBrowserPanel`,
              defaultMessage: `Toggle browser panel`,
              description: `Title for the command that shows or hides the browser panel`,
            }),
            description: r.formatMessage({
              id: `codex.commandDescription.toggleBrowserPanel`,
              defaultMessage: `Show or hide the browser panel`,
              description: `Description for the command that toggles the browser panel`,
            }),
          }),
      (e[6] = o),
      (e[7] = r),
      (e[8] = c),
      (e[9] = N))
    : (N = e[9]);
  let F;
  (e[10] !== O || e[11] !== N
    ? ((F = { enabled: O, menuItem: N }), (e[10] = O), (e[11] = N), (e[12] = F))
    : (F = e[12]),
    B(`stepWorkspaceLayout`, E, F));
  let L;
  e[13] === t
    ? (L = e[14])
    : ((L = () => {
        if (t.get(Z)) {
          if (t.get(k) === `full`) {
            if (t.get(b) && !t.get(j)) return;
            if (t.get(Q)) {
              (0, X.flushSync)(() => ne(t, { restoreFocus: !0 }));
              return;
            }
            ((0, X.flushSync)(() => {
              (ae(t),
                t.get(P.tabs$).length === 1 &&
                  t.get(P.activeTab$)?.onDiscardIfEmpty?.(t));
            }),
              requestAnimationFrame(() => {
                (t.get(_) === `full` || t.get(P.tabs$).length === 0) &&
                  t.get(v) === `chat` &&
                  ie();
              }));
            return;
          }
          M(t, `layout_command`, () => H(t));
        }
      }),
      (e[13] = t),
      (e[14] = L));
  let R;
  e[15] === t
    ? (R = e[16])
    : ((R = () => t.get(S) != null), (e[15] = t), (e[16] = R));
  let z;
  e[17] !== r || e[18] !== c
    ? ((z = c
        ? r.formatMessage({
            id: `codex.commandDescription.togglePersistentWorkspaceTabs`,
            defaultMessage: `Switch between Chat and content in full view, or enter full view from split view`,
            description: `Description for the command that changes the selected workspace surface while keeping its tab strip visible`,
          })
        : r.formatMessage({
            id: `codex.commandDescription.toggleWorkspaceTabs`,
            defaultMessage: `Switch between Chat and tabs in full view, or show or hide tabs in split view`,
            description: `Description for the command that switches between Chat and the previous content tab in full view or toggles workspace tab visibility in split view`,
          })),
      (e[17] = r),
      (e[18] = c),
      (e[19] = z))
    : (z = e[19]);
  let V;
  e[20] !== z || e[21] !== T
    ? ((V = { title: T, description: z }),
      (e[20] = z),
      (e[21] = T),
      (e[22] = V))
    : (V = e[22]);
  let U;
  (e[23] !== o || e[24] !== R || e[25] !== V
    ? ((U = { enabled: o, isActive: R, menuItem: V }),
      (e[23] = o),
      (e[24] = R),
      (e[25] = V),
      (e[26] = U))
    : (U = e[26]),
    B(`toggleSidePanel`, L, U));
  let W;
  e[27] === t
    ? (W = e[28])
    : ((W = () => M(t, `layout_command`, () => oe(t, `full`))),
      (e[27] = t),
      (e[28] = W));
  let G;
  e[29] === t
    ? (G = e[30])
    : ((G = (e) => {
        if (t.get(S) == null) return !1;
        if (e?.originBrowserTab == null) return !0;
        let { originBrowserTab: n, originPanel: r } = e;
        return r == null || n.conversationId !== te(t)
          ? !1
          : (r === `right` ? t.get(C) && t.get(D) : t.get(re)) &&
              l(t.get(A(r).activeTab$)) === n.browserTabId;
      }),
      (e[29] = t),
      (e[30] = G));
  let K;
  e[31] === r
    ? (K = e[32])
    : ((K = r.formatMessage({
        id: `codex.commandDescription.showWorkspaceTabView`,
        defaultMessage: `Enter or exit full view`,
        description: `Description for the command that toggles full view for the workspace`,
      })),
      (e[31] = r),
      (e[32] = K));
  let q;
  e[33] !== w || e[34] !== K
    ? ((q = { title: w, description: K }),
      (e[33] = w),
      (e[34] = K),
      (e[35] = q))
    : (q = e[35]);
  let J;
  return (
    e[36] !== f || e[37] !== G || e[38] !== q
      ? ((J = { enabled: f, isActive: G, menuItem: q }),
        (e[36] = f),
        (e[37] = G),
        (e[38] = q),
        (e[39] = J))
      : (J = e[39]),
    B(`showWorkspaceTabView`, W, J),
    null
  );
}
function le(e) {
  if (!e.get(x)) return;
  let t = e.get(u, { name: `browser.in-app` }).isCapable;
  if (e.get(S) == null) {
    t && G(e, { initiator: `toggle_browser_command`, source: `manual` });
    return;
  }
  H(e);
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = m()),
      f(),
      (X = s()),
      a(),
      i(),
      N(),
      R(),
      z(),
      K(),
      t(),
      E(),
      V(),
      o(),
      w(),
      O(),
      L(),
      T(),
      U(),
      y(),
      W(),
      g(),
      q(),
      (Z = c(
        n,
        ({ get: e }) =>
          e(I) &&
          e(x) &&
          !e(r) &&
          (e(k) === `full` ||
            e(P.tabs$).length > 0 ||
            (e(F) && e(u, { name: `browser.in-app` }).isCapable)),
      )),
      (Q = c(
        n,
        ({ get: e }) =>
          e(k) === `full` && e(v) === `chat` && e(P.tabs$).length > 0,
      )));
  }))();
}
$();
export { J as WorkspaceLayoutStepHandler };
//# sourceMappingURL=workspace-layout-step-handler-3f65c8eb6d00.js.map
