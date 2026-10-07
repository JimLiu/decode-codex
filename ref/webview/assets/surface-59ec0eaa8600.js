import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  Hcn as n,
  IE as r,
  LE as i,
  ME as a,
  Oin as o,
  PE as s,
  RE as c,
  Rin as l,
  Ucn as u,
  Y5t as d,
  cfn as f,
  eln as p,
  hlt as m,
  i7t as h,
  mlt as g,
  n7t as _,
  sfn as v,
} from "./app-shared-122c56612a72.js";
import { CGt as y, wGt as b } from "./app-initial-69cd8dbddec5.js";
import {
  n as x,
  t as S,
} from "./authenticated-chatgpt-webview-spinner-caede6dfe511.js";
function C(e) {
  let r = (0, w.c)(28),
    {
      isLoading: o,
      loadingContent: s,
      partition: c,
      showBackButton: u,
      src: d,
      webviewRef: f,
    } = e,
    p = u === void 0 || u,
    m = l(),
    v = _().state ?? null,
    y = h(),
    x = b(),
    C;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = new WeakSet()), (r[0] = C))
    : (C = r[0]);
  let D = (0, T.useRef)(C),
    O;
  r[1] === f
    ? (O = r[2])
    : ((O = (e) => {
        if ((f(e), e != null))
          return () => {
            (f(null),
              !D.current.has(e) &&
                (D.current.add(e),
                queueMicrotask(() => {
                  (D.current.delete(e),
                    !e.isConnected && (e.remove(), e.destroy?.()));
                })));
          };
      }),
      (r[1] = f),
      (r[2] = O));
  let k = O,
    A;
  r[3] !== m || r[4] !== p
    ? ((A = p
        ? m.formatMessage({
            id: `checkout.webview.backToChatGpt`,
            defaultMessage: `Back to ChatGPT`,
            description: `Button label in an authenticated ChatGPT webview toolbar that returns the user to ChatGPT in the Codex app`,
          })
        : null),
      (r[3] = m),
      (r[4] = p),
      (r[5] = A))
    : (A = r[5]);
  let j = A,
    M;
  r[6] !== j || r[7] !== y || r[8] !== v?.returnPath || r[9] !== x
    ? ((M =
        j == null
          ? null
          : (0, E.jsx)(`header`, {
              className: `flex h-toolbar w-full shrink-0 items-center border-b border-default pe-2 draggable`,
              style: { paddingInlineStart: Math.max(x.left, 8) },
              children: (0, E.jsxs)(a, {
                "aria-label": j,
                className: `ms-3`,
                color: `ghost`,
                size: `toolbar`,
                onClick: () => {
                  y(v?.returnPath ?? `/`, { replace: !0 });
                },
                children: [(0, E.jsx)(i, { "aria-hidden": !1, asset: g }), j],
              }),
            })),
      (r[6] = j),
      (r[7] = y),
      (r[8] = v?.returnPath),
      (r[9] = x),
      (r[10] = M))
    : (M = r[10]);
  let N;
  r[11] !== o || r[12] !== s
    ? ((N = o
        ? (0, E.jsx)(`div`, {
            className: `absolute inset-0 z-10 flex items-center justify-center bg-surface`,
            children: s ?? (0, E.jsx)(t, { Icon: S }),
          })
        : null),
      (r[11] = o),
      (r[12] = s),
      (r[13] = N))
    : (N = r[13]);
  let P = o && `opacity-0`,
    F;
  r[14] === P
    ? (F = r[15])
    : ((F = n(`flex h-full w-full bg-surface`, P)), (r[14] = P), (r[15] = F));
  let I;
  r[16] !== k || r[17] !== o || r[18] !== c || r[19] !== d || r[20] !== F
    ? ((I = (0, E.jsx)(`webview`, {
        ref: k,
        className: F,
        "aria-hidden": o,
        inert: o,
        partition: c,
        src: d,
      })),
      (r[16] = k),
      (r[17] = o),
      (r[18] = c),
      (r[19] = d),
      (r[20] = F),
      (r[21] = I))
    : (I = r[21]);
  let L;
  r[22] !== N || r[23] !== I
    ? ((L = (0, E.jsxs)(`div`, {
        className: `relative min-h-0 min-w-0 flex-1 overflow-hidden`,
        children: [N, I],
      })),
      (r[22] = N),
      (r[23] = I),
      (r[24] = L))
    : (L = r[24]);
  let R;
  return (
    r[25] !== L || r[26] !== M
      ? ((R = (0, E.jsxs)(`main`, {
          className: `flex h-full min-h-0 flex-col overflow-hidden bg-surface no-drag`,
          children: [M, L],
        })),
        (r[25] = L),
        (r[26] = M),
        (r[27] = R))
      : (R = r[27]),
    R
  );
}
var w, T, E;
function D() {
  return (D = e(() => {
    ((w = v()),
      m(),
      u(),
      (T = f()),
      o(),
      d(),
      y(),
      s(),
      c(),
      r(),
      x(),
      (E = p()));
  }))();
}
export { D as n, C as t };
//# sourceMappingURL=surface-59ec0eaa8600.js.map
