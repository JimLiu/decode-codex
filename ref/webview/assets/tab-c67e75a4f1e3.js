import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  Oin as n,
  P$ as r,
  Rin as i,
  _7t as a,
  cfn as o,
  eln as s,
  f7t as c,
  m7t as l,
  sfn as u,
  y7t as ee,
} from "./app-shared-122c56612a72.js";
import {
  Ak as te,
  D5t as d,
  Dk as f,
  Ek as p,
  G5t as m,
  GL as h,
  Gin as g,
  H5t as _,
  Han as ne,
  Jen as re,
  Ren as v,
  Tk as ie,
  U5t as y,
  UL as ae,
  Uin as b,
  V5t as x,
  W5t as S,
  WL as oe,
  Wan as C,
  Win as w,
  _Ln as T,
  vLn as se,
  zen as E,
} from "./app-initial-69cd8dbddec5.js";
import { i as ce, t as D } from "./metadata-c58f602a5e0b.js";
import { n as O, t as k } from "./editor-40da2737fe7f.js";
import { n as A, t as j } from "./layout-45c9d53bb692.js";
import { n as M, t as N } from "./unhandled-escape-bf158e87d04e.js";
import { n as P, t as F } from "./load-metrics-eb3e95905409.js";
function I(e) {
  let n = (0, R.c)(68),
    r = l(t),
    o = i(),
    s = ee(re),
    c = a(y, e.pageId),
    u = a(x, e.pageId),
    d = a(_, e.pageId),
    f = a(S, c),
    { data: p } = a(m, c),
    h = a(ce, c),
    g;
  n[0] !== e.tabId || n[1] !== r
    ? ((g = w(r, e.tabId)), (n[0] = e.tabId), (n[1] = r), (n[2] = g))
    : (g = n[2]);
  let v = g,
    C = f ?? p?.metadata,
    T;
  n[3] !== o || n[4] !== C || n[5] !== h
    ? ((T = C == null || h === void 0 ? null : oe({ ...C, title: h }, o)),
      (n[3] = o),
      (n[4] = C),
      (n[5] = h),
      (n[6] = T))
    : (T = n[6]);
  let D = T,
    O;
  n[7] !== u || n[8] !== s || n[9] !== c || n[10] !== e.accountId
    ? ((O = s !== e.accountId || (E(c) && u == null)),
      (n[7] = u),
      (n[8] = s),
      (n[9] = c),
      (n[10] = e.accountId),
      (n[11] = O))
    : (O = n[11]);
  let A = O,
    N;
  n[12] !== c || n[13] !== e.isActive || n[14] !== r || n[15] !== A
    ? ((N = (t) => {
        e.isActive && !A && te(r, c, t);
      }),
      (n[12] = c),
      (n[13] = e.isActive),
      (n[14] = r),
      (n[15] = A),
      (n[16] = N))
    : (N = n[16]);
  let P = (0, z.useEffectEvent)(N),
    I;
  n[17] !== e || n[18] !== r || n[19] !== v || n[20] !== A
    ? ((I = (t) => {
        if (
          t.key !== `Escape` ||
          !e.isActive ||
          A ||
          t.isComposing ||
          t.keyCode === 229 ||
          t.repeat ||
          t.altKey ||
          t.ctrlKey ||
          t.metaKey ||
          t.shiftKey ||
          (t.defaultPrevented && !M(t)) ||
          !(t.target instanceof Element) ||
          t.target.closest(`[data-tab-id]`)?.getAttribute(`data-tab-id`) !==
            e.tabId ||
          t.target.closest(`[inert]`) != null ||
          t.target.closest(`[data-page-explorer-panel]`) != null ||
          v == null ||
          (v === `right` && r.get(se)) ||
          r.get(b(v).tabById$, e.tabId)?.isWorkspaceHome ||
          r.get(ne, e.tabId) != null
        )
          return;
        t.preventDefault();
        let n = document.activeElement,
          i = e.tabState.onReturnToParent;
        if ((e.onClose(), i == null || w(r, e.tabId) != null)) return;
        let a = b(v),
          o = r.get(a.activeTab$)?.tabId;
        requestAnimationFrame(() => {
          let t = document.activeElement;
          w(r, e.tabId) != null ||
            r.get(a.activeTab$)?.tabId !== o ||
            (t !== document.body &&
              t !== n &&
              t?.getAttribute(`data-tab-id`) !== o) ||
            i();
        });
      }),
      (n[17] = e),
      (n[18] = r),
      (n[19] = v),
      (n[20] = A),
      (n[21] = I))
    : (I = n[21]);
  let V = (0, z.useEffectEvent)(I),
    H;
  n[22] !== V || n[23] !== e.isActive || n[24] !== A
    ? ((H = () => {
        if (!e.isActive || A) return;
        let t = (e) => V(e);
        return (
          window.addEventListener(`keydown`, t),
          () => window.removeEventListener(`keydown`, t)
        );
      }),
      (n[22] = V),
      (n[23] = e.isActive),
      (n[24] = A),
      (n[25] = H))
    : (H = n[25]);
  let U;
  (n[26] !== e.isActive || n[27] !== A
    ? ((U = [e.isActive, A]), (n[26] = e.isActive), (n[27] = A), (n[28] = U))
    : (U = n[28]),
    (0, z.useEffect)(H, U));
  let W, G;
  (n[29] !== e.tabId || n[30] !== r || n[31] !== v || n[32] !== A
    ? ((W = () => {
        if (!A || v == null) return;
        let t = b(v);
        r.get(t.tabById$, e.tabId)?.isWorkspaceHome
          ? t.closeWorkspaceHomeTab(r, e.tabId)
          : t.closeTab(r, e.tabId);
      }),
      (G = [e.tabId, r, v, A]),
      (n[29] = e.tabId),
      (n[30] = r),
      (n[31] = v),
      (n[32] = A),
      (n[33] = W),
      (n[34] = G))
    : ((W = n[33]), (G = n[34])),
    (0, z.useLayoutEffect)(W, G));
  let K;
  n[35] !== c ||
  n[36] !== e.tabId ||
  n[37] !== r ||
  n[38] !== v ||
  n[39] !== D ||
  n[40] !== P
    ? ((K = () => {
        D != null && v != null && (b(v).updateTab(r, e.tabId, ae(D, c)), P(D));
      }),
      (n[35] = c),
      (n[36] = e.tabId),
      (n[37] = r),
      (n[38] = v),
      (n[39] = D),
      (n[40] = P),
      (n[41] = K))
    : (K = n[41]);
  let q;
  if (
    (n[42] !== c ||
    n[43] !== e.tabId ||
    n[44] !== r ||
    n[45] !== v ||
    n[46] !== D
      ? ((q = [c, e.tabId, r, v, D]),
        (n[42] = c),
        (n[43] = e.tabId),
        (n[44] = r),
        (n[45] = v),
        (n[46] = D),
        (n[47] = q))
      : (q = n[47]),
    (0, z.useLayoutEffect)(K, q),
    A)
  )
    return null;
  let le = e.tabId,
    J = e.isActive ? `${e.accountId}:${d}` : null,
    Y;
  n[48] === c ? (Y = n[49]) : ((Y = E(c)), (n[48] = c), (n[49] = Y));
  let X = !Y,
    Z;
  n[50] !== d || n[51] !== c || n[52] !== e || n[53] !== r || n[54] !== v
    ? ((Z = (t) =>
        (0, B.jsx)(
          k,
          {
            explorer: t ?? void 0,
            loadTabId: ie(r, e.tabId),
            handoff: e.handoff,
            blockId: e.blockId,
            blockNavigationKey: e.blockNavigationKey,
            focusTitle: e.isActive && e.tabState.focusTitle,
            bodyFocusRequest: e.tabState.bodyFocusRequest,
            pagePreview: e.pagePreview,
            isActive: e.isActive,
            isVisible: e.isVisible,
            navigationTarget: e.navigationTarget,
            onOpenPage: e.onOpenPage,
            onClose: e.onClose,
            onTitleFocused: () => e.setTabState(L),
            panelTarget: v,
            pageId: c,
            surface: `side-panel`,
            panelTabId: e.tabId,
          },
          `${e.accountId}:${d}`,
        )),
      (n[50] = d),
      (n[51] = c),
      (n[52] = e),
      (n[53] = r),
      (n[54] = v),
      (n[55] = Z))
    : (Z = n[55]);
  let Q;
  n[56] !== c || n[57] !== e.accountId || n[58] !== e.tabId || n[59] !== Z
    ? ((Q = (0, B.jsx)(
        j,
        { pageId: c, tabId: e.tabId, children: Z },
        e.accountId,
      )),
      (n[56] = c),
      (n[57] = e.accountId),
      (n[58] = e.tabId),
      (n[59] = Z),
      (n[60] = Q))
    : (Q = n[60]);
  let $;
  return (
    n[61] !== c ||
    n[62] !== e.tabId ||
    n[63] !== J ||
    n[64] !== X ||
    n[65] !== Q ||
    n[66] !== v
      ? (($ = (0, B.jsx)(F, {
          tabId: le,
          documentId: c,
          identity: J,
          eligible: X,
          target: v,
          children: Q,
        })),
        (n[61] = c),
        (n[62] = e.tabId),
        (n[63] = J),
        (n[64] = X),
        (n[65] = Q),
        (n[66] = v),
        (n[67] = $))
      : ($ = n[67]),
    $
  );
}
function L(e) {
  return { ...e, focusTitle: !1 };
}
var R, z, B;
function V() {
  return (V = e(() => {
    ((R = u()),
      c(),
      (z = o()),
      n(),
      C(),
      T(),
      r(),
      g(),
      v(),
      O(),
      D(),
      N(),
      A(),
      f(),
      p(),
      d(),
      P(),
      h(),
      (B = s()));
  }))();
}
V();
export { I as SpacePageSidePanelTab };
//# sourceMappingURL=tab-c67e75a4f1e3.js.map
